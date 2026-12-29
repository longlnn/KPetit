"""Zero-dependency Vietnamese (vi-VN) OCR normalization to KPetit's canonical keywords.

Designed for PaddleOCR Vietnamese recognition (`PP-OCRv6-small-rec-vi`), which reads
all 134 Vietnamese diacritic letters alongside Chinese/English/Japanese and can
occasionally drop spaces between words in multi-word UI lines.

Design goals:
- Keep raw `OCRHit.text` intact for diagnostics, UIDs, English text, and custom names.
- Normalize recognized Vietnamese Petit Planet UI phrases and official item/fish/crop/
  dish/creature/NPC names (bundled in `resource/data/vi_names.json`, sourced from
  gameta.gg/petit-planet/vi) into KPetit's canonical Simplified Chinese keywords during
  text matching.
- Never alter Chinese strings, UIDs, or generic English UI strings.
"""
from __future__ import annotations

from functools import lru_cache
import json
from pathlib import Path
import re
import unicodedata

from kpetit.paths import app_root

_CJK_RE = re.compile(r"[\u3400-\u9fff]")
_PUNCT_SPACE_RE = re.compile(r"[\s.,!?:;·•()\[\]「」【】\-_/\"'“”‘’~`…]+")
_VI_DIACRITIC_RE = re.compile(
    r"[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ"
    r"ĂÂĐÊÔƠƯÁÀẢÃẠẤẦẨẪẬẮẰẲẴẶÉÈẺẼẸẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌỐỒỔỖỘỚỜỞỠỢÚÙỦŨỤỨỪỬỮỰÝỲỶỸỴ]"
)


def vi_compact(text: str) -> str:
    """Unicode NFC, lowercase, strip spaces & common UI punctuation (keeps Vietnamese accents)."""
    if not text:
        return ""
    return _PUNCT_SPACE_RE.sub("", unicodedata.normalize("NFC", text).casefold())


def vi_fold_ascii(text: str) -> str:
    """Fold Vietnamese text to compact lowercase ASCII (accent- and space-insensitive)."""
    if not text:
        return ""
    replaced = unicodedata.normalize("NFC", text).replace("đ", "d").replace("Đ", "d")
    decomposed = unicodedata.normalize("NFD", replaced)
    stripped = "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")
    return _PUNCT_SPACE_RE.sub("", stripped.casefold())


# Exact / button-level Vietnamese UI aliases (Vietnamese -> canonical Simplified Chinese).
# Includes short single-word button labels that are safe for exact match (not substring replacement).
VI_EXACT_UI_ALIASES: dict[str, str] = {
    # Buttons & generic actions
    "xác nhận": "确认",
    "đồng ý": "确认",
    "hủy": "取消",
    "huỷ": "取消",
    "hủy bỏ": "取消",
    "huỷ bỏ": "取消",
    "bỏ qua": "跳过",
    "nhận": "领取",
    "đã nhận": "已领取",
    "đổi": "兑换",
    "mua": "购买",
    "bán": "出售",
    "nhặt": "拾取",
    "thu hoạch": "采摘",
    "hái": "采摘",
    "mở": "打开",
    "đóng": "关闭",
    "thư": "飞件箱",
    "cài đặt": "设置",
    "tài khoản": "账号",
    "nấu": "烹饪",
    "nấu ăn": "烹饪",
    "đã hiểu": "学会了",
    "đã học": "学会了",
    "thịt": "肉",
    "trứng": "蛋",
    "sữa": "牛奶",
    # Main HUD / Phone single-word or short labels
    "điện thoại": "手机",
    "túi đồ": "背包",
    "ba lô": "背包",
    "bản đồ": "地图",
    "sự kiện": "活动中心",
    "ghi chú": "备忘录",
    "máy ảnh": "相机",
    "biển sao": "星海唤舟",
    "vịnh sao": "星湾",
    "kỳ vật": "奇物商城",
    "nhà nhỏ": "小栖地",
    "thông báo": "提示",
}

# Multi-word Vietnamese UI phrases safe for both exact and substring matching.
# Ordered longest-first when compiled.
VI_PHRASE_UI_ALIASES: dict[str, str] = {
    # Start game / Title screen / Update / Restart / Login
    "nhấn vào màn hình để vào trò chơi": "点击屏幕进入游戏",
    "nhấn vào màn hình để vào game": "点击屏幕进入游戏",
    "chạm vào màn hình để vào trò chơi": "点击屏幕进入游戏",
    "chạm vào màn hình để vào game": "点击屏幕进入游戏",
    "nhấn để vào trò chơi": "点击进入游戏",
    "nhấn để vào game": "点击进入游戏",
    "chạm để vào trò chơi": "点击进入游戏",
    "chạm để vào game": "点击进入游戏",
    "nhấn để bắt đầu trò chơi": "点击开始游戏",
    "nhấn để bắt đầu game": "点击开始游戏",
    "bắt đầu trò chơi": "开始游戏",
    "bắt đầu game": "开始游戏",
    "vào trò chơi": "进入游戏",
    "vào game": "进入游戏",
    "đăng nhập lại": "重新登录",
    "vui lòng đăng nhập lại": "请重新登录",
    "đăng nhập bằng mật khẩu": "密码登录",
    "đăng nhập bằng mã qr": "扫码登录",
    "quay lại đăng nhập": "返回登录",
    "đăng nhập": "登录",
    "đang tải tài nguyên": "加载中",
    "đang vào trò chơi": "正在进入",
    "đang vào game": "正在进入",
    "đang tải": "加载中",
    "phát hiện phiên bản mới": "发现新版本",
    "phiên bản mới": "发现新版本",
    "cập nhật tài nguyên": "资源更新",
    "tải bản cập nhật": "下载更新",
    "cập nhật ngay": "立即更新",
    "bắt đầu tải": "开始下载",
    "cập nhật hoàn tất": "更新完成",
    "vui lòng khởi động lại": "请重启",
    "khởi động lại trò chơi": "重启游戏",
    "khởi động lại game": "重启游戏",
    "khởi động lại": "重新启动",
    # Continue / Claim / Reward overlays
    "nhấn vào chỗ bất kỳ để nhận thưởng": "点击任意处领取奖励",
    "chạm vào chỗ bất kỳ để nhận thưởng": "点击任意处领取奖励",
    "nhấn vào nơi bất kỳ để nhận thưởng": "点击任意处领取奖励",
    "nhấn bất kỳ đâu để nhận thưởng": "点击任意处领取奖励",
    "nhấn vào chỗ bất kỳ để nhận": "点击任意处领取",
    "chạm vào chỗ bất kỳ để nhận": "点击任意处领取",
    "nhấn vào chỗ bất kỳ để tiếp tục": "点击屏幕继续",
    "chạm vào chỗ bất kỳ để tiếp tục": "点击屏幕继续",
    "nhấn vào nơi bất kỳ để tiếp tục": "点击屏幕继续",
    "nhấn bất kỳ đâu để tiếp tục": "点击屏幕继续",
    "nhấn màn hình để tiếp tục": "点击屏幕继续",
    "nhấn để tiếp tục": "点击继续",
    "chạm để tiếp tục": "点击继续",
    "nhấn vào chỗ bất kỳ để đóng": "点击空白处关闭",
    "chạm vào chỗ bất kỳ để đóng": "点击空白处关闭",
    "nhận thưởng hôm nay": "领取今日奖励",
    "nhận được vật phẩm": "获得物品",
    "vật phẩm nhận được": "获得物品",
    "nhận vật phẩm": "获得物品",
    "nhận thưởng": "领取奖励",
    "phúc lợi hằng ngày thẻ tháng": "种星月卡每日福利",
    "phúc lợi ngày thẻ tháng": "种星月卡每日福利",
    "quà hằng ngày thẻ mùa": "季卡每日赠礼",
    "quà ngày thẻ mùa": "季卡每日赠礼",
    "thẻ tháng trồng sao": "种星月卡",
    "thẻ tháng": "月卡",
    # Main HUD & Phone Apps
    "hiển thị con trỏ chuột": "显示鼠标",
    "hiển thị chuột": "显示鼠标",
    "trung tâm sự kiện": "活动中心",
    "dấu chân loomix": "络米足迹",
    "dấu chân lomi": "络米足迹",
    "vạn tượng sưu tập": "万象收藏",
    "bộ sưu tập": "万象收藏",
    "đơn hàng sao": "星订单",
    "hộp thư": "飞件箱",
    "phi kiện hộp": "飞件箱",
    "hướng dẫn chợ ngân hà": "街市导览",
    "chợ ngân hà": "星空街市",
    "cửa hàng kỳ vật": "奇物商城",
    "tiệm của glenn": "格连商店",
    "cửa hàng glenn": "格连商店",
    "gọi thuyền biển sao": "星海唤舟",
    "góc phố nhỏ": "小街角",
    # Mail / Claims / Bazaar / Redeem
    "nhận tất cả": "一键领取",
    "nhận hết": "一键领取",
    "nhận nhanh": "一键领取",
    "xóa thư đã đọc": "删除已读",
    "xoá thư đã đọc": "删除已读",
    "xóa đã đọc": "删除已读",
    "xoá đã đọc": "删除已读",
    "thư hằng ngày": "日常飞件",
    "thư hàng ngày": "日常飞件",
    "thư hệ thống": "系统飞件",
    "giao lưu hằng ngày": "每日交游",
    "giao lưu hàng ngày": "每日交游",
    "đổi mã quà tặng": "兑换码",
    "mã đổi thưởng": "兑换码",
    "mã quà tặng": "兑换码",
    "đổi mã": "兑换码",
    "đổi thành công": "兑换成功",
    "mã đã hết hạn": "已过期",
    "mã không hợp lệ": "无效",
    "đã sử dụng": "已使用",
    # Network & system prompts
    "mất kết nối với máy chủ": "与服务器断开",
    "mất kết nối máy chủ": "与服务器断开",
    "lỗi kết nối máy chủ": "服务器连接失败",
    "mất kết nối mạng": "网络连接已断开",
    "lỗi kết nối mạng": "网络连接异常",
    "mạng bất thường": "网络异常",
    "lỗi mạng": "网络错误",
    "kiểm tra kết nối mạng": "请检查网络",
    "hết thời gian kết nối": "连接超时",
    "quá thời gian kết nối": "连接超时",
    "kết nối lại": "重新连接",
    "thoát trò chơi": "退出游戏",
    "thoát game": "退出游戏",
    "nạp tiền": "充值",
    # Pickup / Cooking / Fishing / NPC / Stamina / Visit
    "nhặt bóng tuyết": "拾取雪球",
    "chuyển sang tự do nấu ăn": "切换至自由烹饪",
    "chuyển sang nấu tự do": "切换至自由烹饪",
    "thoát tự do nấu ăn": "退出自由烹饪",
    "thoát nấu tự do": "退出自由烹饪",
    "tự do nấu ăn": "自由烹饪",
    "khám phá món ăn": "探索菜肴",
    "khám phá công thức": "探索菜肴",
    "kỹ năng nấu ăn": "烹饪能力",
    "đã thành thạo": "已掌握",
    "chờ khám phá": "待探索",
    "tỏa sáng mới": "焕发了新光彩",
    "toả sáng mới": "焕发了新光彩",
    "cá thể rực rỡ": "焕彩个体",
    "rực rỡ": "焕彩",
    "lần đầu câu được": "第一次钓到了",
    "lần đầu bắt được": "第一次捕到了",
    "không đủ thể lực": "没有力气时无法使用工具",
    "không thể tăng thể lực": "无法增加体力",
    "tổng kết tương tác bạn bè": "好友互动总结",
    "trở thành bạn thân": "结成挚友",
    "đi chợ ngân hà": "去星空街市",
    "tặng quà": "送份礼物",
    "không có gì": "没什么事",
    "có việc tìm bạn": "有事找你",
    "trò chuyện": "找你聊天",
    "đối phương đã tắt quyền ghé thăm": "对方已关闭访问权限",
    "mã sao không hợp lệ": "星空码无效",
    "hết điểm sinh khí trực tuyến": "联机生机值已耗尽",
    "sinh khí trực tuyến đã cạn": "联机生机值已耗尽",
}


def _build_lookup_tables(
    mapping: dict[str, str],
) -> tuple[dict[str, str], dict[str, str]]:
    compact_map: dict[str, str] = {}
    ascii_map: dict[str, str] = {}
    for vi_key, zh_val in mapping.items():
        ck = vi_compact(vi_key)
        if ck:
            compact_map.setdefault(ck, zh_val)
        fk = vi_fold_ascii(vi_key)
        # Only register accent-folded ASCII lookup for multi-word or distinctive Vietnamese keys
        # (avoid short ambiguous ASCII words colliding with English strings).
        if fk and (len(fk) >= 6 or _VI_DIACRITIC_RE.search(vi_key) and len(fk) >= 4):
            ascii_map.setdefault(fk, zh_val)
    return compact_map, ascii_map


_EXACT_COMPACT, _EXACT_ASCII = _build_lookup_tables({**VI_EXACT_UI_ALIASES, **VI_PHRASE_UI_ALIASES})

# Phrases sorted longest-first for substring normalization.
_PHRASE_COMPACT_ITEMS: tuple[tuple[str, str], ...] = tuple(
    sorted(
        ((vi_compact(k), v) for k, v in VI_PHRASE_UI_ALIASES.items() if vi_compact(k)),
        key=lambda item: len(item[0]),
        reverse=True,
    )
)
_PHRASE_ASCII_ITEMS: tuple[tuple[str, str], ...] = tuple(
    sorted(
        (
            (vi_fold_ascii(k), v)
            for k, v in VI_PHRASE_UI_ALIASES.items()
            if len(vi_fold_ascii(k)) >= 7
        ),
        key=lambda item: len(item[0]),
        reverse=True,
    )
)


@lru_cache(maxsize=1)
def _load_vi_game_names() -> tuple[dict[str, str], dict[str, str], tuple[tuple[str, str], ...]]:
    """Load official Vietnamese -> Simplified Chinese item/creature/dish/NPC/set names."""
    candidates = (
        app_root() / "resource" / "data" / "vi_names.json",
        Path(__file__).resolve().parents[3] / "resource" / "data" / "vi_names.json",
    )
    data: dict[str, object] = {}
    for path in candidates:
        if path.is_file():
            try:
                loaded = json.loads(path.read_text(encoding="utf-8"))
                if isinstance(loaded, dict):
                    data = loaded
                    break
            except (OSError, ValueError):
                continue

    compact_map: dict[str, str] = {}
    ascii_map: dict[str, str] = {}
    for section in ("names", "album_sets"):
        table = data.get(section)
        if not isinstance(table, dict):
            continue
        for zh_name, vi_name in table.items():
            if not isinstance(zh_name, str) or not isinstance(vi_name, str):
                continue
            ck = vi_compact(vi_name)
            if ck and ck not in compact_map:
                compact_map[ck] = zh_name
            fk = vi_fold_ascii(vi_name)
            # Keep ASCII-folded names only for Vietnamese-accented or multi-word / proper NPC names >= 5 chars
            if fk and len(fk) >= 5 and fk not in ascii_map:
                ascii_map[fk] = zh_name

    # Longest-first compact entries for substring extraction (e.g. catch dialogues / toasts)
    substring_items = tuple(
        sorted(
            ((k, v) for k, v in compact_map.items() if len(k) >= 5),
            key=lambda item: len(item[0]),
            reverse=True,
        )
    )
    return compact_map, ascii_map, substring_items


def normalize_vi_game_name(text: str) -> str:
    """Map an official Vietnamese item/fish/crop/dish/creature/NPC/set name to Simplified Chinese."""
    if not text or _CJK_RE.search(text):
        return text
    compact_map, ascii_map, _ = _load_vi_game_names()
    ck = vi_compact(text)
    if not ck:
        return text
    hit = compact_map.get(ck)
    if hit is not None:
        return hit
    fk = vi_fold_ascii(text)
    hit = ascii_map.get(fk)
    if hit is not None:
        return hit
    return text


def normalize_vi_ocr(text: str) -> str:
    """Normalize recognized Vietnamese game UI text to canonical Simplified Chinese.

    Returns `text` unchanged for Chinese text, UIDs, and generic English strings.
    """
    if not text or _CJK_RE.search(text):
        return text

    ck = vi_compact(text)
    if not ck:
        return text

    # 1. Exact UI / button / phrase match (handles dropped spaces like "Nhậntấtcả")
    exact = _EXACT_COMPACT.get(ck)
    if exact is not None:
        return exact

    # 2. Exact official Vietnamese game name (fish, crop, dish, creature, NPC, album set)
    compact_names, ascii_names, substring_names = _load_vi_game_names()
    name_hit = compact_names.get(ck)
    if name_hit is not None:
        return name_hit

    # 3. Accent-folded exact match for multi-word / distinctive Vietnamese phrases or names
    fk = vi_fold_ascii(text)
    has_vi_accent = bool(_VI_DIACRITIC_RE.search(text))
    if fk:
        exact_ascii = _EXACT_ASCII.get(fk)
        if exact_ascii is not None:
            return exact_ascii
        name_ascii = ascii_names.get(fk)
        if name_ascii is not None:
            return name_ascii

    # 4. Substring phrase normalization for sentences / toasts / modals
    #    (e.g. "Đổi thành công! Vui lòng vào hộp thư để nhận" or "Mất kết nối mạng (2001/4)")
    matched_parts: list[str] = []
    remaining_ck = ck
    for vi_ck, zh_val in _PHRASE_COMPACT_ITEMS:
        if vi_ck in remaining_ck:
            matched_parts.append(zh_val)
            remaining_ck = remaining_ck.replace(vi_ck, " ")

    if not matched_parts and fk:
        remaining_fk = fk
        for vi_fk, zh_val in _PHRASE_ASCII_ITEMS:
            if vi_fk in remaining_fk:
                matched_parts.append(zh_val)
                remaining_fk = remaining_fk.replace(vi_fk, " ")

    # Also extract any embedded official Vietnamese item/fish/creature/dish name in Vietnamese sentences
    if has_vi_accent or matched_parts:
        for vi_ck, zh_name in substring_names:
            if vi_ck in remaining_ck:
                matched_parts.append(zh_name)
                remaining_ck = remaining_ck.replace(vi_ck, " ")
                break

    if matched_parts:
        return " ".join(matched_parts)

    return text
