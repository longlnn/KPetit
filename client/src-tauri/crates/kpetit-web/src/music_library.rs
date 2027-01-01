//! 公开曲库代理。
//!
//! 曲库服务的浏览器跨域策略只允许其自己的站点，因此由本机后端代为读取。
//! 请求目标固定，不接受前端传入 URL，也不会读取或上传任何本地文件。

use std::collections::HashSet;
use std::sync::OnceLock;
use std::time::Duration;

use serde_json::Value;

const BUILTIN_SONGS_URLS: &[&str] = &[
    "https://bugu-tunes.yixiaojiu.top/api/v3/builtin-songs",
    "https://bugu-tunes.yixiaojiu.top/client/v3/songs.json",
    "https://bugu-tunes.yixiaojiu.top/api/v2/builtin-songs",
];
const COMMUNITY_SONGS_URLS: &[&str] = &[
    "https://bugu-tunes.yixiaojiu.top/api/v3/songs",
    "https://bugu-tunes.yixiaojiu.top/api/v2/songs",
];
const MAX_RESPONSE_BYTES: usize = 8 * 1024 * 1024;
const MAX_TOTAL_SONGS: usize = 20_000;
const REQUEST_TIMEOUT: Duration = Duration::from_secs(20);
const CONNECT_TIMEOUT: Duration = Duration::from_secs(8);

static SHARED_CLIENT: OnceLock<Result<reqwest::Client, String>> = OnceLock::new();

fn shared_client() -> Result<&'static reqwest::Client, String> {
    SHARED_CLIENT
        .get_or_init(|| {
            reqwest::Client::builder()
                .connect_timeout(CONNECT_TIMEOUT)
                .timeout(REQUEST_TIMEOUT)
                .redirect(reqwest::redirect::Policy::none())
                .build()
                .map_err(|error| {
                    log::warn!("Could not initialize online song catalog client: {error}");
                    "Không thể kết nối dịch vụ thư viện nhạc, vui lòng thử lại sau".to_string()
                })
        })
        .as_ref()
        .map_err(Clone::clone)
}

fn parse_catalog_feed(bytes: &[u8]) -> Result<Value, String> {
    let catalog: Value = serde_json::from_slice(bytes)
        .map_err(|_| "Dữ liệu thư viện nhạc trả về không đúng định dạng".to_string())?;
    let songs = catalog
        .get("songs")
        .and_then(Value::as_array)
        .ok_or_else(|| "Dữ liệu thư viện nhạc thiếu danh sách bài hát".to_string())?;
    if songs.len() > MAX_TOTAL_SONGS {
        return Err("Dữ liệu thư viện nhạc vượt quá kích thước cho phép".to_string());
    }
    Ok(catalog)
}

#[cfg(test)]
fn parse_catalog(bytes: &[u8]) -> Result<Value, String> {
    let catalog = parse_catalog_feed(bytes)?;
    let songs = catalog
        .get("songs")
        .and_then(Value::as_array)
        .ok_or_else(|| "Dữ liệu thư viện nhạc thiếu danh sách bài hát".to_string())?;
    if songs.is_empty() {
        return Err("Thư viện hiện chưa có bài nhạc nào khả dụng".to_string());
    }
    Ok(catalog)
}

fn merge_catalogs(feeds: Vec<(&str, Value)>) -> Result<Value, String> {
    let mut seen_ids = HashSet::new();
    let mut merged_songs = Vec::new();
    let mut generated_at: Option<String> = None;

    for (source, catalog) in feeds {
        if let Some(ts) = catalog
            .get("generated_at")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|value| !value.is_empty())
        {
            match generated_at.as_deref() {
                None => generated_at = Some(ts.to_string()),
                Some(prev) if ts > prev => generated_at = Some(ts.to_string()),
                _ => {}
            }
        }

        let Some(songs) = catalog.get("songs").and_then(Value::as_array) else {
            continue;
        };
        for song in songs {
            if let Some(obj) = song.as_object() {
                if let Some(id) = obj
                    .get("id")
                    .and_then(Value::as_str)
                    .map(str::trim)
                    .filter(|value| !value.is_empty())
                {
                    if !seen_ids.insert(id.to_string()) {
                        continue;
                    }
                }
                let mut cloned = obj.clone();
                cloned
                    .entry("source".to_string())
                    .or_insert_with(|| Value::String(source.to_string()));
                merged_songs.push(Value::Object(cloned));
            } else {
                merged_songs.push(song.clone());
            }

            if merged_songs.len() > MAX_TOTAL_SONGS {
                return Err("Dữ liệu thư viện nhạc vượt quá kích thước cho phép".to_string());
            }
        }
    }

    if merged_songs.is_empty() {
        return Err("Thư viện hiện chưa có bài nhạc nào khả dụng".to_string());
    }

    Ok(serde_json::json!({
        "songs": merged_songs,
        "generated_at": generated_at,
    }))
}

async fn fetch_feed_bytes(client: &reqwest::Client, url: &str) -> Result<Vec<u8>, String> {
    let mut response = client
        .get(url)
        .header(reqwest::header::ACCEPT, "application/json")
        .header(reqwest::header::USER_AGENT, "KPetit")
        .send()
        .await
        .map_err(|error| {
            log::warn!("Online song catalog request failed ({url}): {error}");
            "Dịch vụ thư viện nhạc tạm thời không truy cập được, vui lòng kiểm tra mạng".to_string()
        })?;

    if !response.status().is_success() {
        log::warn!(
            "Online song catalog ({url}) returned HTTP {}",
            response.status()
        );
        return Err(format!(
            "Dịch vụ thư viện nhạc tạm thời không khả dụng (HTTP {}), vui lòng thử lại sau",
            response.status().as_u16()
        ));
    }
    if response
        .content_length()
        .is_some_and(|length| length > MAX_RESPONSE_BYTES as u64)
    {
        return Err("Dữ liệu thư viện nhạc vượt quá kích thước cho phép".to_string());
    }

    let mut bytes = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|error| {
        log::warn!("Online song catalog stream failed ({url}): {error}");
        "Tải thư viện nhạc bị gián đoạn, vui lòng kiểm tra mạng và thử lại".to_string()
    })? {
        if bytes.len().saturating_add(chunk.len()) > MAX_RESPONSE_BYTES {
            return Err("Dữ liệu thư viện nhạc vượt quá kích thước cho phép".to_string());
        }
        bytes.extend_from_slice(&chunk);
    }
    Ok(bytes)
}

async fn fetch_with_fallback(client: &reqwest::Client, urls: &[&str]) -> Result<Value, String> {
    let mut last_error =
        "Dịch vụ thư viện nhạc tạm thời không truy cập được, vui lòng kiểm tra mạng".to_string();
    for url in urls {
        match fetch_feed_bytes(client, url).await {
            Ok(bytes) => match parse_catalog_feed(&bytes) {
                Ok(catalog) => return Ok(catalog),
                Err(error) => {
                    log::warn!("Invalid Bugu Tunes catalog payload from {url}: {error}");
                    last_error = error;
                }
            },
            Err(error) => {
                last_error = error;
            }
        }
    }
    Err(last_error)
}

/// 读取布谷小调公开曲库（内置精选曲库 + 社区投稿曲库，v3 优先并自动兼容 v2）。
/// 目标地址固定；限制超时、重定向和响应大小。
pub async fn get_bugu_tunes_songs_impl() -> Result<Value, String> {
    let client = shared_client()?;

    let (builtin_res, community_res) = tokio::join!(
        fetch_with_fallback(client, BUILTIN_SONGS_URLS),
        fetch_with_fallback(client, COMMUNITY_SONGS_URLS),
    );

    let mut feeds = Vec::new();
    let mut first_error = None;

    match builtin_res {
        Ok(catalog) => feeds.push(("builtin", catalog)),
        Err(error) => first_error = Some(error),
    }
    match community_res {
        Ok(catalog) => feeds.push(("community", catalog)),
        Err(error) => {
            if first_error.is_none() {
                first_error = Some(error);
            }
        }
    }

    if feeds.is_empty() {
        return Err(first_error.unwrap_or_else(|| {
            "Dịch vụ thư viện nhạc tạm thời không truy cập được, vui lòng kiểm tra mạng".to_string()
        }));
    }

    merge_catalogs(feeds)
}

/// Web API adapter. The browser client reaches this through `/api/music/bugu-tunes/songs`.
pub async fn get_bugu_tunes_songs() -> Result<axum::Json<Value>, (axum::http::StatusCode, String)> {
    get_bugu_tunes_songs_impl()
        .await
        .map(axum::Json)
        .map_err(|error| {
            log::warn!("Could not read Bugu Tunes catalog: {error}");
            (axum::http::StatusCode::BAD_GATEWAY, error)
        })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_minimal_catalog() {
        let catalog = parse_catalog(
            br#"{"songs":[{"id":"a","title":"t","sheet":"A"}],"generated_at":"now"}"#,
        )
        .expect("valid catalog");
        assert_eq!(catalog["songs"][0]["id"], "a");
        assert_eq!(catalog["generated_at"], "now");
    }

    #[test]
    fn rejects_unexpected_upstream_payloads() {
        assert!(parse_catalog(b"<html>gateway error</html>").is_err());
        assert!(parse_catalog(br#"{"songs":[]}"#).is_err());
        assert!(parse_catalog(br#"{"songs":{}}"#).is_err());
        assert!(parse_catalog(b"{}").is_err());
    }

    #[test]
    fn merges_and_deduplicates_builtin_and_community_catalogs() {
        let builtin = parse_catalog_feed(
            br#"{"songs":[{"id":"b1","title":"Bad Apple","sheet":"6 6 [56]"},{"id":"dup","title":"Builtin Dup","sheet":"1 2 3"}],"generated_at":"2026-12-20T00:00:00Z"}"#,
        )
        .expect("valid builtin feed");
        let community = parse_catalog_feed(
            br#"{"songs":[{"id":"dup","title":"Community Dup","sheet":"1 2 3"},{"id":"c1","title":"Tiles Song","instrument":"music_tiles","sheet":"(15) 1'"}],"generated_at":"2026-12-26T12:00:00Z"}"#,
        )
        .expect("valid community feed");

        let merged = merge_catalogs(vec![("builtin", builtin), ("community", community)])
            .expect("merged catalog");
        let songs = merged["songs"].as_array().expect("songs array");
        assert_eq!(songs.len(), 3);
        assert_eq!(songs[0]["id"], "b1");
        assert_eq!(songs[0]["source"], "builtin");
        assert_eq!(songs[1]["id"], "dup");
        assert_eq!(songs[1]["source"], "builtin");
        assert_eq!(songs[2]["id"], "c1");
        assert_eq!(songs[2]["instrument"], "music_tiles");
        assert_eq!(songs[2]["source"], "community");
        assert_eq!(merged["generated_at"], "2026-12-26T12:00:00Z");
    }

    #[test]
    fn merge_succeeds_when_one_feed_is_empty() {
        let builtin = parse_catalog_feed(
            br#"{"songs":[{"id":"b1","title":"Twinkle","sheet":"1 1 5 5"}]}"#,
        )
        .expect("valid builtin");
        let empty = parse_catalog_feed(br#"{"songs":[]}"#).expect("valid empty feed");

        let merged = merge_catalogs(vec![("builtin", builtin), ("community", empty)])
            .expect("merged catalog");
        assert_eq!(merged["songs"].as_array().expect("songs").len(), 1);
    }

    #[test]
    fn merge_rejects_when_all_feeds_are_empty() {
        let empty_a = parse_catalog_feed(br#"{"songs":[]}"#).expect("valid empty");
        let empty_b = parse_catalog_feed(br#"{"songs":[]}"#).expect("valid empty");
        assert!(merge_catalogs(vec![("builtin", empty_a), ("community", empty_b)]).is_err());
    }
}
