import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ apiGet: vi.fn() }));

vi.mock('@/utils/hostClient', () => mocks);

import {
  BUGU_LIBRARY_SITE_URL,
  BuguLibraryError,
  BuguSheetError,
  buguKeyToMidi,
  loadBuguCatalog,
  parseBuguCatalog,
  parseBuguSheet,
} from '@/features/mini-games/music/core/buguLibrary';
import {
  localizeBuguSong,
  normalizeViSearchText,
  translateBuguTitleToVi,
} from '@/features/mini-games/music/core/buguViTranslations';

const rawSong = {
  id: '  twinkle  ',
  title: '  小星星  ',
  bpm: 120,
  sheet: 'A S D F J K L',
  instrument: 'recorder',
  subtitle: '  Twinkle Twinkle  ',
  author: '  佚名  ',
  notes: '  入门曲  ',
  tags: [' 儿歌 ', '', 42, ' 练习 '],
  difficulty: 1,
};

const sheetError = (run: () => unknown): BuguSheetError => {
  try {
    run();
  } catch (error) {
    expect(error).toBeInstanceOf(BuguSheetError);
    return error as BuguSheetError;
  }
  throw new Error('Expected parseBuguSheet to throw');
};

const catalogError = (run: () => unknown): BuguLibraryError => {
  try {
    run();
  } catch (error) {
    expect(error).toBeInstanceOf(BuguLibraryError);
    return error as BuguLibraryError;
  }
  throw new Error('Expected parseBuguCatalog to throw');
};

beforeEach(() => {
  mocks.apiGet.mockReset();
});

describe('Bugu library note names', () => {
  it('maps letter keys and numbered notation to the C-major recorder range', () => {
    expect(Array.from('ASDFJKL', buguKeyToMidi)).toEqual([60, 62, 64, 65, 67, 69, 71]);
    expect(Array.from('asdfjkl', buguKeyToMidi)).toEqual([60, 62, 64, 65, 67, 69, 71]);
    expect(Array.from('1234567', buguKeyToMidi)).toEqual([60, 62, 64, 65, 67, 69, 71]);
    expect(buguKeyToMidi('0')).toBeNull();
    expect(buguKeyToMidi('-')).toBeNull();
    expect(buguKeyToMidi('H')).toBeNull();
    expect(buguKeyToMidi("1'")).toBe(72);
    expect(buguKeyToMidi("1''")).toBe(84);
    expect(buguKeyToMidi('5,')).toBe(55);
    expect(buguKeyToMidi("A'")).toBe(72);
    expect(buguKeyToMidi('J,')).toBe(55);
    expect(buguKeyToMidi("1',")).toBeNull();
    expect(buguKeyToMidi("1''''''")).toBeNull();
    expect(BUGU_LIBRARY_SITE_URL).toBe('https://bugu-tunes.yixiaojiu.top/');
  });
});

describe('Bugu ordered sheet parser', () => {
  it('expands beats, cross-beat sustain, rests and bracketed subdivisions', () => {
    const parsed = parseBuguSheet('A S | D - - 0 | [FJ] —', 120);
    expect(parsed.totalBeats).toBe(8);
    expect(parsed.durationSeconds).toBe(4);
    expect(parsed.notes.map(({ midi, start, end }) => ({ midi, start, end }))).toEqual([
      { midi: 60, start: 0, end: 0.5 },
      { midi: 62, start: 0.5, end: 1 },
      { midi: 64, start: 1, end: 2.5 },
      { midi: 65, start: 3, end: 3.25 },
      { midi: 67, start: 3.25, end: 4 },
    ]);
    for (const note of parsed.notes) {
      expect(note.confidence).toBe(1);
      expect(note.frequency).toBeCloseTo(440 * 2 ** ((note.midi - 69) / 12), 8);
    }
  });

  it('plays bracket contents in order and ignores a leading sustain before any note', () => {
    const parsed = parseBuguSheet('[-KAD] [S--L]', 60);
    expect(parsed.totalBeats).toBe(2);
    expect(parsed.notes.map(({ midi, start, end }) => ({ midi, start, end }))).toEqual([
      { midi: 69, start: 0.25, end: 0.5 },
      { midi: 60, start: 0.5, end: 0.75 },
      { midi: 64, start: 0.75, end: 1 },
      { midi: 62, start: 1, end: 1.75 },
      { midi: 71, start: 1.75, end: 2 },
    ]);
  });

  it('does not let sustain revive a note across a rest', () => {
    const parsed = parseBuguSheet('A 0 - S', 60);
    expect(parsed.totalBeats).toBe(4);
    expect(parsed.notes.map(({ midi, start, end }) => ({ midi, start, end }))).toEqual([
      { midi: 60, start: 0, end: 1 },
      { midi: 62, start: 3, end: 4 },
    ]);
  });

  it('supports multi-beat sustain and single note brackets', () => {
    const parsed = parseBuguSheet('A - | - [S]', 60);
    expect(parsed.totalBeats).toBe(4);
    expect(parsed.notes.map(({ midi, start, end }) => ({ midi, start, end }))).toEqual([
      { midi: 60, start: 0, end: 3 },
      { midi: 62, start: 3, end: 4 },
    ]);
  });

  it('supports v3 octave modifiers, simultaneous music tile pairs, and subdivisions', () => {
    const parsed = parseBuguSheet("[71'] (15) - | [(1'5)03-] 5,", 60);
    expect(parsed.totalBeats).toBe(5);
    expect(parsed.notes.map(({ midi, start, end }) => ({ midi, start, end }))).toEqual([
      { midi: 71, start: 0, end: 0.5 },
      { midi: 72, start: 0.5, end: 1 },
      { midi: 60, start: 1, end: 3 },
      { midi: 67, start: 1, end: 3 },
      { midi: 72, start: 3, end: 3.25 },
      { midi: 67, start: 3, end: 3.25 },
      { midi: 64, start: 3.5, end: 4 },
      { midi: 55, start: 4, end: 5 },
    ]);
  });

  it.each([
    ['', 'empty'],
    ['   |  | ', 'empty'],
    ['0 - —', 'empty'],
    ['[AS', 'invalid'],
    ['AS]', 'invalid'],
    ['[]', 'invalid'],
    ['A H', 'invalid'],
    ['[A1?]', 'invalid'],
    ['(15', 'invalid'],
    ['15)', 'invalid'],
    ['()', 'invalid'],
    ['(0)', 'invalid'],
    ['(1-)', 'invalid'],
    ["1',", 'invalid'],
    ['((15))', 'invalid'],
  ] as const)('rejects unusable or malformed sheet %j', (sheet, code) => {
    expect(sheetError(() => parseBuguSheet(sheet, 120)).code).toBe(code);
  });

  it.each([0, -1, 400.01, Infinity, NaN])('rejects invalid tempo %s', (bpm) => {
    expect(sheetError(() => parseBuguSheet('A', bpm)).code).toBe('invalid');
  });

  it('accepts the tempo boundary and rejects oversized sheets and note runs', () => {
    expect(parseBuguSheet('A', 400).durationSeconds).toBeCloseTo(0.15, 10);
    expect(sheetError(() => parseBuguSheet('A'.repeat(100_001), 120)).code).toBe('tooLong');
    expect(sheetError(() => parseBuguSheet('A '.repeat(30_001), 120)).code).toBe('tooLong');
  });
});

describe('Bugu catalog validation', () => {
  it('normalizes metadata, keeps optional fields and drops malformed songs individually', () => {
    const catalog = parseBuguCatalog({
      songs: [
        rawSong,
        { ...rawSong, id: 'guitar', instrument: 'guitar', difficulty: undefined, tags: undefined },
        { ...rawSong, id: 'bad-bpm-low', bpm: 19.9 },
        { ...rawSong, id: 'bad-bpm-high', bpm: 400.1 },
        { ...rawSong, id: 'bad-bpm-type', bpm: '120' },
        { ...rawSong, id: 'bad-instrument', instrument: 'piano' },
        { ...rawSong, id: ' ', title: 'missing id' },
        { ...rawSong, id: 'missing-title', title: '   ' },
        { ...rawSong, id: 'missing-sheet', sheet: '   ' },
        null,
        'not a song',
      ],
      generated_at: '  2026-12-22T05:16:39.483Z  ',
    });
    expect(catalog.generatedAt).toBe('2026-12-22T05:16:39.483Z');
    expect(catalog.songs).toEqual([
      {
        id: 'twinkle',
        title: '小星星',
        bpm: 120,
        sheet: 'A S D F J K L',
        instrument: 'recorder',
        subtitle: 'Twinkle Twinkle',
        author: '佚名',
        notes: '入门曲',
        tags: ['儿歌', '练习'],
        difficulty: 1,
      },
      {
        id: 'guitar',
        title: '小星星',
        bpm: 120,
        sheet: 'A S D F J K L',
        instrument: 'guitar',
        subtitle: 'Twinkle Twinkle',
        author: '佚名',
        notes: '入门曲',
        tags: [],
      },
    ]);
  });

  it('supports omitted recorder instrument, music_tiles, and optional source metadata', () => {
    const catalog = parseBuguCatalog({
      songs: [
        { id: 'badapple', title: 'Bad Apple', bpm: 138, sheet: '6 6 [56]', source: 'builtin' },
        { id: 'tiles001', title: 'Cruel Angel Tiles', bpm: 128, sheet: "(15) 1' [71']", instrument: 'music_tiles', source: 'community' },
      ],
    });
    expect(catalog.songs[0]).toMatchObject({ id: 'badapple', instrument: 'recorder', source: 'builtin' });
    expect(catalog.songs[1]).toMatchObject({ id: 'tiles001', instrument: 'music_tiles', source: 'community' });
  });

  it('omits optional fields that are blank or have an unrecognized difficulty', () => {
    const [{ difficulty, subtitle, author, notes, ...song }] = parseBuguCatalog({
      songs: [{ ...rawSong, difficulty: 4, subtitle: ' ', author: '', notes: 42 }],
    }).songs;
    expect({ difficulty, subtitle, author, notes }).toEqual({
      difficulty: undefined, subtitle: undefined, author: undefined, notes: undefined,
    });
    expect(Object.hasOwn(song, 'difficulty')).toBe(false);
  });

  it('treats an invalid timestamp as absent and preserves a raw sheet verbatim', () => {
    const parsed = parseBuguCatalog({ songs: [rawSong], generated_at: 123 });
    expect(parsed.generatedAt).toBeNull();
    expect(parsed.songs[0].sheet).toBe(rawSong.sheet);
    expect(Object.hasOwn(parsed.songs[0], 'score')).toBe(false);
  });

  it.each([null, [], {}, { songs: 'twinkle' }, 'songs'])('rejects invalid catalog payload %j', (payload) => {
    expect(catalogError(() => parseBuguCatalog(payload)).code).toBe('invalidCatalog');
  });

  it('reports empty and entirely invalid catalogs as empty', () => {
    expect(catalogError(() => parseBuguCatalog({ songs: [] })).code).toBe('emptyCatalog');
    expect(catalogError(() => parseBuguCatalog({ songs: [{ ...rawSong, bpm: 500 }] })).code)
      .toBe('emptyCatalog');
  });
});

describe('Bugu catalog loading', () => {
  it('asks the host for it', async () => {
    mocks.apiGet.mockResolvedValue({ songs: [rawSong] });
    const catalog = await loadBuguCatalog();
    expect(mocks.apiGet).toHaveBeenCalledWith('/music/bugu-tunes/songs');
    expect(catalog.songs[0].title).toBe('小星星');
  });

  it('wraps transport errors and lets catalog validation errors through', async () => {
    mocks.apiGet.mockRejectedValueOnce(new Error('offline'));
    await expect(loadBuguCatalog()).rejects.toMatchObject({
      name: 'BuguLibraryError', code: 'requestFailed', message: 'offline',
    });
    mocks.apiGet.mockRejectedValueOnce('network unavailable');
    await expect(loadBuguCatalog()).rejects.toMatchObject({
      code: 'requestFailed', message: 'network unavailable',
    });
    mocks.apiGet.mockResolvedValueOnce({ songs: [] });
    await expect(loadBuguCatalog()).rejects.toMatchObject({ code: 'emptyCatalog' });
  });
});

describe('Bugu sheet C4 anchor lock (no-A-key regression)', () => {
  it('preserves exact S/D/F/J keys without transposition when anchored at C4 (60)', async () => {
    const { buildTilePlan } = await import('@/features/mini-games/music/core/tileMapping');
    const { buildInstrumentPlayback } = await import('@/features/mini-games/music/core/instrumentPlayback');
    const sheet = parseBuguSheet('S D F J', 120);
    // Locking anchorMidi = 60 (C4) keeps S/D/F/J un-transposed even when A (Do) never appears.
    const plan = buildTilePlan(sheet.notes, { anchorMidi: 60 });
    expect(plan).not.toBeNull();
    expect(plan!.anchorMidi).toBe(60);
    const playback = buildInstrumentPlayback(plan!, { instrument: 'recorder' });
    expect(playback.events.map((e) => e.keys)).toEqual([['S'], ['D'], ['F'], ['J']]);
  });

  it('maps v3 high-Do and simultaneous music tile chords onto Do↑ and two-tile steps', async () => {
    const { buildTilePlan } = await import('@/features/mini-games/music/core/tileMapping');
    const sheet = parseBuguSheet("(15) 1'", 120);
    const plan = buildTilePlan(sheet.notes, { anchorMidi: 60 });
    expect(plan).not.toBeNull();
    expect(plan!.steps.map((step) => step.tiles.map((hit) => hit.tileId))).toEqual([
      ['do', 'sol'],
      ['doHigh'],
    ]);
    expect(plan!.foldedCount).toBe(0);
  });
});

describe('Bugu Tunes Vietnamese title localization', () => {
  it('translates curated built-in songs, tags, and Bugu Tunes author into Vietnamese', () => {
    const view = localizeBuguSong(
      {
        id: 'd4ng0fam',
        title: '团子大家族',
        subtitle: 'だんご大家族 · 《CLANNAD》· 作曲 麻枝准',
        author: '布谷小调',
        bpm: 120,
        sheet: '1 2 3',
        instrument: 'recorder',
        tags: ['动漫', '治愈'],
      },
      'vi-VN',
    );
    expect(view.title).toBe('Đại Gia Đình Dango (Dango Daikazoku)');
    expect(view.originalTitle).toBe('团子大家族');
    expect(view.subtitle).toBe('CLANNAD · Jun Maeda');
    expect(view.author).toBe('Bugu Tunes');
    expect(view.tags).toEqual(['Anime', 'Chữa lành']);
  });

  it('translates community titles with version suffixes and keeps non-Vietnamese locales untouched', () => {
    expect(translateBuguTitleToVi('青花瓷（完整版）')).toBe('Sứ Thanh Hoa (Bản đầy đủ)');
    expect(translateBuguTitleToVi('起风了（吉他伴奏）')).toBe('Gió Nổi Rồi (Đệm Guitar)');
    expect(translateBuguTitleToVi('晴天（部分）')).toBe('Ngày Nắng (Một phần)');
    expect(translateBuguTitleToVi('大鱼（节选）')).toBe('Đại Ngư (Cá Lớn) (Trích đoạn)');
    expect(
      localizeBuguSong(
        { id: 'd4ng0fam', title: '团子大家族', bpm: 120, sheet: '1', instrument: 'recorder', tags: ['动漫'] },
        'zh-CN',
      ).title,
    ).toBe('团子大家族');
  });

  it('translates curated community songs, compound tags, and normalizes Vietnamese search text', () => {
    const view = localizeBuguSong(
      {
        id: 'tdd67cql',
        title: '花之塔',
        subtitle: '花の塔 · 《莉可丽丝》片尾曲 · 作词/作曲 さユり',
        author: '佚名',
        bpm: 120,
        sheet: '1 2 3',
        instrument: 'recorder',
        source: 'community',
        tags: ['动漫', '治愈；久石让；宫崎骏电影', '进阶', '无'],
      },
      'vi-VN',
    );
    expect(view.title).toBe('Tháp Hoa (Hana no Tou)');
    expect(view.originalTitle).toBe('花之塔');
    expect(view.subtitle).toBe('Lycoris Recoil ED · Sayuri');
    expect(view.author).toBe('Khuyết danh');
    expect(view.tags).toEqual(['Anime', 'Chữa lành', 'Joe Hisaishi', 'Phim Miyazaki', 'Nâng cao']);
    expect(normalizeViSearchText('Đóa Hoa Ngày Ấy · Gió Nổi Rồi')).toBe('doa hoa ngay ay · gio noi roi');
  });
});
