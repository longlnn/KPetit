import { invoke } from '@tauri-apps/api/core';
import { apiGet } from '@/utils/backendApi';
import { isTauri } from '@/utils/paths';
import type { NoteEvent } from './types';
import { VIETNAM_SONGS } from './vietnamLibrary';

/** 公开曲库的网页入口，用于在导入面板中提供出处链接。 */
export const BUGU_LIBRARY_SITE_URL = 'https://bugu-tunes.yixiaojiu.top/';

export type BuguInstrument = 'recorder' | 'guitar' | 'music_tiles';
export type BuguSongSource = 'builtin' | 'community' | 'vietnam';

export interface BuguSong {
  id: string;
  title: string;
  bpm: number;
  sheet: string;
  instrument: BuguInstrument;
  source?: BuguSongSource;
  subtitle?: string;
  author?: string;
  notes?: string;
  tags: string[];
  difficulty?: 1 | 2 | 3;
}

export interface BuguCatalog {
  songs: BuguSong[];
  generatedAt: string | null;
}

export type BuguLibraryErrorCode = 'requestFailed' | 'invalidCatalog' | 'emptyCatalog';

export class BuguLibraryError extends Error {
  readonly code: BuguLibraryErrorCode;

  constructor(code: BuguLibraryErrorCode, message: string) {
    super(message);
    this.name = 'BuguLibraryError';
    this.code = code;
  }
}

export type BuguSheetErrorCode = 'empty' | 'invalid' | 'tooLong';

export class BuguSheetError extends Error {
  readonly code: BuguSheetErrorCode;

  constructor(code: BuguSheetErrorCode, message: string) {
    super(message);
    this.name = 'BuguSheetError';
    this.code = code;
  }
}

const KEY_TO_MIDI: Record<string, number> = {
  A: 60, S: 62, D: 64, F: 65, J: 67, K: 69, L: 71,
};

const DEGREE_TO_KEY: Record<string, string> = {
  '1': 'A', '2': 'S', '3': 'D', '4': 'F', '5': 'J', '6': 'K', '7': 'L',
};

const NOTE_TOKEN_RE = /^([1-7ASDFJKL])('+|,+)?$/i;
const NOTE_HEAD_RE = /^[1-7ASDFJKL]$/i;

const MAX_SHEET_LENGTH = 100_000;
const MAX_NOTES = 30_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function optionalText(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function parseSong(raw: unknown): BuguSong | null {
  if (!isRecord(raw)) return null;
  const id = optionalText(raw.id);
  const title = optionalText(raw.title);
  const sheet = typeof raw.sheet === 'string' ? raw.sheet : '';
  const bpm = typeof raw.bpm === 'number' ? raw.bpm : Number.NaN;
  // Built-in Bugu Tunes recorder songs may omit `instrument`, defaulting to 'recorder'.
  const instrument = raw.instrument === undefined || raw.instrument === null ? 'recorder' : raw.instrument;
  if (!id || !title || !sheet.trim() || !Number.isFinite(bpm) || bpm < 20 || bpm > 400) return null;
  if (instrument !== 'recorder' && instrument !== 'guitar' && instrument !== 'music_tiles') return null;

  const difficulty = raw.difficulty === 1 || raw.difficulty === 2 || raw.difficulty === 3
    ? raw.difficulty
    : undefined;
  const source =
    raw.source === 'builtin' || raw.source === 'community' || raw.source === 'vietnam'
      ? raw.source
      : undefined;
  const song: BuguSong = {
    id, title, sheet, bpm, instrument,
    tags: Array.isArray(raw.tags)
      ? raw.tags.filter((tag): tag is string => typeof tag === 'string' && Boolean(tag.trim())).map((tag) => tag.trim())
      : [],
  };
  const subtitle = optionalText(raw.subtitle);
  const author = optionalText(raw.author);
  const notes = optionalText(raw.notes);
  if (source !== undefined) song.source = source;
  if (difficulty !== undefined) song.difficulty = difficulty;
  if (subtitle !== undefined) song.subtitle = subtitle;
  if (author !== undefined) song.author = author;
  if (notes !== undefined) song.notes = notes;
  return song;
}

/** 校验后端返回的目录。单条异常数据会被忽略，不影响其他曲目。 */
export function parseBuguCatalog(payload: unknown): BuguCatalog {
  if (!isRecord(payload) || !Array.isArray(payload.songs)) {
    throw new BuguLibraryError('invalidCatalog', '曲库返回的数据格式不正确');
  }
  const songs = payload.songs.map(parseSong).filter((song): song is BuguSong => song !== null);
  if (songs.length === 0) {
    throw new BuguLibraryError('emptyCatalog', '曲库没有可用的曲目');
  }
  return {
    songs,
    generatedAt: optionalText(payload.generated_at) ?? null,
  };
}

/** 经桌面后端（或浏览器同源 API）读取公开曲库。 */
export async function loadBuguCatalog(): Promise<BuguCatalog> {
  let payload: unknown;
  try {
    payload = isTauri()
      ? await invoke<unknown>('get_bugu_tunes_songs')
      : await apiGet<unknown>('/music/bugu-tunes/songs');
  } catch (error) {
    throw new BuguLibraryError('requestFailed', error instanceof Error ? error.message : String(error));
  }
  return parseBuguCatalog(payload);
}

/** Gộp kho nhạc Việt Nam tích hợp sẵn cùng danh sách Bugu Tunes trực tuyến, khử trùng theo id. */
export function mergeVietnamLibrary(
  remoteSongs: readonly BuguSong[],
  prioritizeVietnam = false,
): BuguSong[] {
  const ordered = prioritizeVietnam
    ? [...VIETNAM_SONGS, ...remoteSongs]
    : [...remoteSongs, ...VIETNAM_SONGS];
  const seen = new Set<string>();
  const merged: BuguSong[] = [];
  for (const song of ordered) {
    if (seen.has(song.id)) continue;
    seen.add(song.id);
    merged.push(song);
  }
  return merged;
}

export interface BuguSheet {
  notes: NoteEvent[];
  totalBeats: number;
  durationSeconds: number;
}

/** 把简谱 key 或数字唱名（含升/降八度标记 ' / ,）解析为 MIDI 音高；不是音符时返回 null。 */
export function buguKeyToMidi(token: string): number | null {
  const match = NOTE_TOKEN_RE.exec(token);
  if (!match) return null;
  const upper = match[1].toUpperCase();
  const key = DEGREE_TO_KEY[upper] ?? upper;
  const baseMidi = KEY_TO_MIDI[key];
  if (baseMidi === undefined) return null;
  const modifier = match[2] ?? '';
  const octaveOffset = modifier.startsWith("'")
    ? modifier.length * 12
    : modifier.startsWith(',')
      ? -modifier.length * 12
      : 0;
  const midi = baseMidi + octaveOffset;
  return midi >= 0 && midi <= 127 ? midi : null;
}

/** 将单拍文本拆分为完整记号单元（支持八度修饰 `1'`/`5,` 与同拍并排砖 `(15)`/`(1'5)`）。 */
function tokenizeBeatUnits(raw: string): string[] | null {
  const units: string[] = [];
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    if (ch === '(') {
      const close = raw.indexOf(')', i + 1);
      if (close === -1 || close === i + 1) return null;
      const inner = raw.slice(i + 1, close);
      if (inner.includes('(') || inner.includes('[') || inner.includes(']')) return null;
      units.push(raw.slice(i, close + 1));
      i = close + 1;
    } else if (ch === ')' || ch === '[' || ch === ']') {
      return null;
    } else if (ch === '0' || ch === '-' || ch === '—') {
      units.push(ch);
      i += 1;
    } else if (NOTE_HEAD_RE.test(ch)) {
      let end = i + 1;
      if (end < raw.length && (raw[end] === "'" || raw[end] === ',')) {
        const mod = raw[end];
        while (end < raw.length && raw[end] === mod) end += 1;
      }
      units.push(raw.slice(i, end));
      i = end;
    } else {
      return null;
    }
  }
  return units;
}

function parseChordUnit(unit: string): number[] | null {
  const inner = unit.slice(1, -1);
  const subUnits = tokenizeBeatUnits(inner);
  if (!subUnits || subUnits.length === 0) return null;
  const midis: number[] = [];
  for (const sub of subUnits) {
    if (sub.startsWith('(') || sub === '0' || sub === '-' || sub === '—') return null;
    const midi = buguKeyToMidi(sub);
    if (midi === null) return null;
    midis.push(midi);
  }
  return midis;
}

/**
 * 解析布谷小调曲谱（兼容 v2 字母谱与 v3 数字谱 / 音乐地砖谱）。
 *
 * 空格分隔的每个普通记号占一拍；`|` 只分小节，不占拍。
 * `[S--L]`、`[71']` 表示把一拍等分给括号内的完整记号（含八度标记 `'`/`,` 与并排砖 `(15)`）。
 * `-` / `—` 延长前一个仍在响的音符（或同拍双音），可以跨小节；休止 `0` 之后没有可延长的音符。
 */
export function parseBuguSheet(sheet: string, bpm: number): BuguSheet {
  if (!Number.isFinite(bpm) || bpm <= 0 || bpm > 400) {
    throw new BuguSheetError('invalid', '曲目速度无效');
  }
  if (sheet.length > MAX_SHEET_LENGTH) {
    throw new BuguSheetError('tooLong', '曲谱过长');
  }
  const tokens = sheet.replace(/\|/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) throw new BuguSheetError('empty', '曲谱为空');

  interface Draft { midi: number; startBeat: number; durationBeats: number }
  const drafts: Draft[] = [];
  let beat = 0;
  let heldIndices: number[] = [];

  for (const token of tokens) {
    let content = token;
    if (token.startsWith('[') || token.endsWith(']')) {
      if (!token.startsWith('[') || !token.endsWith(']') || token.length < 3) {
        throw new BuguSheetError('invalid', '方括号没有成对闭合');
      }
      content = token.slice(1, -1);
    }
    const units = tokenizeBeatUnits(content);
    if (!units || units.length === 0) {
      throw new BuguSheetError('invalid', `无法识别的记谱片段：${token}`);
    }
    const step = 1 / units.length;
    for (const unit of units) {
      if (unit === '0') {
        heldIndices = [];
      } else if (unit === '-' || unit === '—') {
        for (const index of heldIndices) drafts[index].durationBeats += step;
      } else if (unit.startsWith('(')) {
        const midis = parseChordUnit(unit);
        if (!midis) {
          throw new BuguSheetError('invalid', `无法识别的和弦记号：${unit}`);
        }
        const nextHeld: number[] = [];
        for (const midi of midis) {
          drafts.push({ midi, startBeat: beat, durationBeats: step });
          nextHeld.push(drafts.length - 1);
          if (drafts.length > MAX_NOTES) throw new BuguSheetError('tooLong', '曲目音符过多');
        }
        heldIndices = nextHeld;
      } else {
        const midi = buguKeyToMidi(unit);
        if (midi === null) {
          throw new BuguSheetError('invalid', `无法识别的记谱字符：${unit}`);
        }
        drafts.push({ midi, startBeat: beat, durationBeats: step });
        heldIndices = [drafts.length - 1];
        if (drafts.length > MAX_NOTES) throw new BuguSheetError('tooLong', '曲目音符过多');
      }
      beat += step;
    }
  }
  if (drafts.length === 0) throw new BuguSheetError('empty', '曲谱中没有音符');

  const secondsPerBeat = 60 / bpm;
  const notes: NoteEvent[] = drafts.map(({ midi, startBeat, durationBeats }) => ({
    start: startBeat * secondsPerBeat,
    end: (startBeat + durationBeats) * secondsPerBeat,
    midi,
    frequency: 440 * 2 ** ((midi - 69) / 12),
    confidence: 1,
  }));
  return { notes, totalBeats: beat, durationSeconds: beat * secondsPerBeat };
}
