import { describe, it, expect } from 'vitest';
import {
  getAllSeries,
  getSeriesForWork,
  getSeriesNeighbors,
  migrateLibraryState,
  normalizeBookmarks,
  loadLibraryState,
  saveLibraryState,
  withBookmarks,
  withProgress,
  LIBRARY_STATE_KEY,
  LEGACY_BOOKMARKS_KEY,
} from '../packages/core/src/index.js';
import {
  getMapperForWork,
  WORK_UNIT_TITLES,
} from '../packages/epub-reader/src/index.js';

// Synthetic EPUB fixtures for the v5.0.0 mapper modes: titled-chapter
// (Blue Ant / Urth / Tolkien), epigraph-sequential Dune sequels,
// sequential (2666 / Underworld), Gutenberg heading splits (Iliad /
// Aeneid books, Don Quixote chapters, Tristram Shandy chapter groups).

function archiveOf(docs: string[]) {
  const map = new Map(docs.map((html, i) => [`doc${i}.xhtml`, html]));
  return {
    getSpine: () => [...map.keys()],
    getText: async (href: string) => map.get(href) || '',
  };
}

const body = (marker: string) =>
  `<p>${marker} ${'lorem ipsum dolor sit amet consectetur adipiscing elit '.repeat(4)}</p>`;

function roman(n: number): string {
  const table: Array<[number, string]> = [
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'],
    [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let out = '';
  for (const [value, glyph] of table) {
    while (n >= value) {
      out += glyph;
      n -= value;
    }
  }
  return out;
}

describe('v5 titled-chapter mappers', () => {
  it('Pattern Recognition: 43 titled chapters in reading order', async () => {
    const titles = WORK_UNIT_TITLES['pattern-recognition'];
    const doc = titles.map((t, i) => `<h2>${t}</h2>${body(`PRCH${i + 1}`)}`).join('');
    const map = await getMapperForWork('pattern-recognition').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(43);
    expect(map.get(1)?.text).toContain('PRCH1');
    expect(map.get(43)?.text).toContain('PRCH43');
  });

  it('Fellowship: 22 titled chapters, front matter skipped', async () => {
    const titles = WORK_UNIT_TITLES['fellowship-of-the-ring'];
    const front = `<h2>Prologue</h2>${body('CONCERNINGHOBBITS')}`;
    const doc = front + titles.map((t, i) => `<h2>${t}</h2>${body(`FOTRCH${i + 1}`)}`).join('');
    const map = await getMapperForWork('fellowship-of-the-ring').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(22);
    expect(map.get(1)?.text).toContain('FOTRCH1');
    expect(map.get(22)?.text).toContain('FOTRCH22');
    for (const v of map.values()) expect(v.text).not.toContain('CONCERNINGHOBBITS');
  });
});

describe('v5 epigraph-sequential Dune sequels', () => {
  it('Dune Messiah: 26 epigraph chapters', async () => {
    const chapter = (n: number) =>
      `<h2></h2><blockquote><p>Epigraph for chapter ${n}.</p></blockquote>${body(`MESSIAHCH${n}`)}`;
    const doc = Array.from({ length: 26 }, (_, i) => chapter(i + 1)).join('');
    const map = await getMapperForWork('dune-messiah').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(26);
    expect(map.get(1)?.text).toContain('MESSIAHCH1');
    expect(map.get(26)?.text).toContain('MESSIAHCH26');
  });

  it('Chapterhouse: 48 epigraph chapters, short non-epigraph segments append', async () => {
    const chapter = (n: number) =>
      `<h2></h2><blockquote><p>Epigraph ${n}.</p></blockquote>${body(`CHHOUSECH${n}`)}`;
    const parts = Array.from({ length: 48 }, (_, i) => chapter(i + 1));
    parts.splice(10, 0, '<h3></h3><p>SHORTINTERLUDE</p>');
    const map = await getMapperForWork('chapterhouse-dune').mapPages(archiveOf([parts.join('')]) as any);
    expect(map.size).toBe(48);
    expect(map.get(10)?.text).toContain('SHORTINTERLUDE');
    expect(map.get(48)?.text).toContain('CHHOUSECH48');
  });
});

describe('v5 sequential mappers', () => {
  it('2666: 50 sections with part resets at 10/14/21/37', async () => {
    const part = (title: string, from: number, count: number) =>
      `<h1>${title}</h1>${body(`S2666SEC${from}`)}` +
      Array.from({ length: count - 1 }, (_, i) => `<hr/>${body(`S2666SEC${from + 1 + i}`)}`).join('');
    const doc = [
      part('The Part About the Critics', 1, 9),
      part('The Part About Amalfitano', 10, 4),
      part('The Part About Fate', 14, 7),
      part('The Part About the Crimes', 21, 16),
      part('The Part About Archimboldi', 37, 14),
    ].join('<hr/>');
    const map = await getMapperForWork('2666').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(50);
    expect(map.get(1)?.text).toContain('S2666SEC1');
    expect(map.get(10)?.text).toContain('S2666SEC10');
    expect(map.get(21)?.text).toContain('S2666SEC21');
    expect(map.get(37)?.text).toContain('S2666SEC37');
    expect(map.get(50)?.text).toContain('S2666SEC50');
  });

  it('Underworld: 45 sequential units', async () => {
    const doc = Array.from({ length: 45 }, (_, i) => body(`UWUNIT${i + 1}`)).join('<hr/>');
    const map = await getMapperForWork('underworld').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(45);
    expect(map.get(45)?.text).toContain('UWUNIT45');
  });
});

describe('v5 Gutenberg heading splits', () => {
  it('Iliad: BOOK I-XXIV heading split', async () => {
    const doc = Array.from({ length: 24 }, (_, i) =>
      `<h2>BOOK ${roman(i + 1)}</h2>${body(`ILIADBOOK${i + 1}`)}`).join('');
    const map = await getMapperForWork('iliad').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(24);
    expect(map.get(1)?.text).toContain('ILIADBOOK1');
    expect(map.get(24)?.text).toContain('ILIADBOOK24');
  });

  it('Aeneid: BOOK I-XII heading split', async () => {
    const doc = Array.from({ length: 12 }, (_, i) =>
      `<h2>BOOK ${roman(i + 1)}</h2>${body(`AENEIDBOOK${i + 1}`)}`).join('');
    const map = await getMapperForWork('aeneid').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(12);
    expect(map.get(12)?.text).toContain('AENEIDBOOK12');
  });

  it('Don Quixote: 126 chapters counted sequentially across the Part II restart', async () => {
    const part = (count: number, offset: number) =>
      Array.from({ length: count }, (_, i) =>
        `<h2>CHAPTER ${roman(i + 1)}</h2>${body(`DQCH${offset + i + 1}`)}`).join('');
    const doc = part(52, 0) + part(74, 52);
    const map = await getMapperForWork('don-quixote').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(126);
    expect(map.get(52)?.text).toContain('DQCH52');
    expect(map.get(53)?.text).toContain('DQCH53');
    expect(map.get(126)?.text).toContain('DQCH126');
  });

  it('Tristram Shandy: volume/chapter headings land in their chapter groups', async () => {
    const volumeOne = Array.from({ length: 25 }, (_, i) =>
      `<h2>CHAPTER ${roman(i + 1)}</h2>${body(`TSV1CH${i + 1}`)}`).join('');
    const doc =
      `<h1>VOLUME I</h1>${volumeOne}` +
      `<h1>VOLUME IV</h1><h2>Slawkenbergius's Tale</h2>${body('SLAWKEN')}` +
      `<h1>VOLUME IX</h1><h2>CHAPTER XXXIII</h2>${body('TSLAST')}`;
    const map = await getMapperForWork('tristram-shandy').mapPages(archiveOf([doc]) as any);
    // Group 1 = Vol I ch I-VII, group 7 = Vol I ch XXII-XXV,
    // group 22 = Slawkenbergius, group 58 = Vol IX ch XXXI-XXXIII.
    expect(map.get(1)?.text).toContain('TSV1CH1');
    expect(map.get(1)?.text).toContain('TSV1CH7');
    expect(map.get(7)?.text).toContain('TSV1CH25');
    expect(map.get(22)?.text).toContain('SLAWKEN');
    expect(map.get(58)?.text).toContain('TSLAST');
  });
});

describe('v5 series definitions', () => {
  it('defines eight series in reading order', () => {
    const series = getAllSeries();
    expect(series.length).toBe(8);
    expect(series.map((s) => s.id)).toEqual([
      'sprawl', 'bridge', 'blue-ant', 'divine-comedy',
      'new-sun', 'dune', 'middle-earth', 'epics',
    ]);
    expect(getSeriesForWork('dune')?.workIds).toEqual([
      'dune', 'dune-messiah', 'children-of-dune', 'god-emperor-of-dune',
      'heretics-of-dune', 'chapterhouse-dune',
    ]);
    expect(getSeriesForWork('odyssey')?.workIds).toEqual(['iliad', 'odyssey', 'aeneid']);
    expect(getSeriesForWork('finnegans-wake')).toBeUndefined();
  });

  it('neighbors at boundaries and middle; non-series work has none', () => {
    const first = getSeriesNeighbors('pattern-recognition');
    expect(first?.index).toBe(0);
    expect(first?.previous).toBeUndefined();
    expect(first?.next?.id).toBe('spook-country');

    const middle = getSeriesNeighbors('the-two-towers');
    expect(middle?.index).toBe(2);
    expect(middle?.total).toBe(4);
    expect(middle?.previous?.id).toBe('fellowship-of-the-ring');
    expect(middle?.next?.id).toBe('return-of-the-king');

    const last = getSeriesNeighbors('urth-of-the-new-sun');
    expect(last?.next).toBeUndefined();
    expect(last?.previous?.id).toBe('citadel-of-the-autarch');

    expect(getSeriesNeighbors('moby-dick')).toBeUndefined();
  });
});

describe('v5 unified bookmarks/progress migration', () => {
  it('legacy bookmarks without workId become Finnegans Wake; duplicates deduped', () => {
    const out = normalizeBookmarks([
      { id: 'a', page: 3, line: 1 },
      { id: 'b', page: 3, line: 1 },
      { id: 'c', workId: 'dune', page: 3, line: 1 },
    ]);
    expect(out.length).toBe(2);
    expect(out[0].workId).toBe('finnegans-wake');
    expect(out[1].workId).toBe('dune');
  });

  it('merges legacy bookmarks/progress with unified state without loss', () => {
    const merged = migrateLibraryState({
      unified: {
        version: 2,
        bookmarks: [{ id: 'u', workId: 'iliad', page: 1, line: 1 }],
        progress: { iliad: { readPages: [1, 2] } },
      },
      legacyBookmarks: [{ id: 'l', page: 10, line: 2 }],
      legacyProgress: { iliad: [2, 3], dune: [1] },
    });
    expect(merged.bookmarks.map((b) => b.id).sort()).toEqual(['l', 'u']);
    expect(merged.progress.iliad.readPages).toEqual([1, 2, 3]);
    expect(merged.progress.dune.readPages).toEqual([1]);
  });

  it('load folds legacy storage keys in; save mirrors them back', () => {
    const store = new Map<string, string>([
      [LEGACY_BOOKMARKS_KEY, JSON.stringify([{ id: 'old', page: 5, line: 1 }])],
      ['wf_read_pages_dune', JSON.stringify([1, 2])],
    ]);
    const storage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => { store.set(k, v); },
      removeItem: (k: string) => { store.delete(k); },
      key: (i: number) => [...store.keys()][i] ?? null,
      get length() { return store.size; },
    } as unknown as Storage;

    const loaded = loadLibraryState(storage);
    expect(loaded.bookmarks[0].workId).toBe('finnegans-wake');
    expect(loaded.progress.dune.readPages).toEqual([1, 2]);

    const next = withProgress(
      withBookmarks(loaded, [{ id: 'n', workId: 'ada', page: 69, line: 1 }]),
      'ada', [1, 69], 69
    );
    saveLibraryState(storage, next);
    expect(JSON.parse(store.get(LIBRARY_STATE_KEY)!).progress.ada.lastPage).toBe(69);
    // Downgrade compatibility: legacy keys still written.
    expect(JSON.parse(store.get(LEGACY_BOOKMARKS_KEY)!)[0].workId).toBe('ada');
    expect(JSON.parse(store.get('wf_read_pages_ada')!)).toEqual([1, 69]);
  });
});
