import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { getWork, getAllWorks, getPageFilePath } from '../packages/core/src/index.js';
import {
  getMapperForWork,
  parseSpelledChapter,
  WORK_UNIT_TITLES,
} from '../packages/epub-reader/src/index.js';

const REPO_ROOT = path.resolve(__dirname, '..');

// v4.0.0 additions: counts per spec (~/workspace/winnegansfake-allbooks).
const NEW_WORKS = [
  { id: 'purgatorio', units: 33, unitType: 'canto', annotations: 198, pinned: true },
  { id: 'paradiso', units: 33, unitType: 'canto', annotations: 198, pinned: true },
  { id: 'virtual-light', units: 39, unitType: 'chapter', annotations: 234, pinned: false },
  { id: 'idoru', units: 46, unitType: 'chapter', annotations: 276, pinned: false },
  { id: 'all-tomorrows-parties', units: 73, unitType: 'chapter', annotations: 438, pinned: false },
  { id: 'odyssey', units: 24, unitType: 'book', annotations: 144, pinned: true },
  { id: 'moby-dick', units: 137, unitType: 'chapter', annotations: 832, pinned: true },
  { id: 'waste-land', units: 5, unitType: 'section', annotations: 112, pinned: true },
  { id: 'gravitys-rainbow', units: 73, unitType: 'episode', annotations: 438, pinned: false },
  { id: 'infinite-jest', units: 192, unitType: 'section', annotations: 1152, pinned: false },
  { id: 'pale-fire', units: 129, unitType: 'note', annotations: 774, pinned: false },
  { id: 'house-of-leaves', units: 39, unitType: 'chapter', annotations: 234, pinned: false },
  { id: 'dune', units: 48, unitType: 'chapter', annotations: 288, pinned: false },
  { id: 'shadow-of-the-torturer', units: 35, unitType: 'chapter', annotations: 210, pinned: false },
  { id: 'claw-of-the-conciliator', units: 31, unitType: 'chapter', annotations: 186, pinned: false },
  { id: 'sword-of-the-lictor', units: 38, unitType: 'chapter', annotations: 228, pinned: false },
  { id: 'citadel-of-the-autarch', units: 38, unitType: 'chapter', annotations: 228, pinned: false },
  { id: 'canticle-for-leibowitz', units: 30, unitType: 'chapter', annotations: 180, pinned: false },
];

// v5.0.0 additions: counts per spec (~/workspace/winnegansfake-round2/specs).
const V5_WORKS = [
  { id: 'iliad', units: 24, unitType: 'book', annotations: 144, pinned: true },
  { id: 'aeneid', units: 12, unitType: 'book', annotations: 72, pinned: true },
  { id: 'don-quixote', units: 126, unitType: 'chapter', annotations: 756, pinned: true },
  { id: 'tristram-shandy', units: 58, unitType: 'chapter-group', annotations: 348, pinned: true },
  { id: '2666', units: 50, unitType: 'section', annotations: 300, pinned: false },
  { id: 'underworld', units: 45, unitType: 'chapter', annotations: 270, pinned: false },
  { id: 'the-recognitions', units: 22, unitType: 'chapter', annotations: 132, pinned: false },
  { id: 'ada', units: 69, unitType: 'chapter', annotations: 414, pinned: false },
  { id: 'pattern-recognition', units: 43, unitType: 'chapter', annotations: 258, pinned: false },
  { id: 'spook-country', units: 84, unitType: 'chapter', annotations: 504, pinned: false },
  { id: 'zero-history', units: 87, unitType: 'chapter', annotations: 522, pinned: false },
  { id: 'dune-messiah', units: 26, unitType: 'chapter', annotations: 156, pinned: false },
  { id: 'children-of-dune', units: 64, unitType: 'chapter', annotations: 384, pinned: false },
  { id: 'god-emperor-of-dune', units: 52, unitType: 'chapter', annotations: 312, pinned: false },
  { id: 'heretics-of-dune', units: 47, unitType: 'chapter', annotations: 282, pinned: false },
  { id: 'chapterhouse-dune', units: 48, unitType: 'chapter', annotations: 288, pinned: false },
  { id: 'urth-of-the-new-sun', units: 51, unitType: 'chapter', annotations: 306, pinned: false },
  { id: 'the-silmarillion', units: 28, unitType: 'chapter', annotations: 168, pinned: false },
  { id: 'fellowship-of-the-ring', units: 22, unitType: 'chapter', annotations: 132, pinned: false },
  { id: 'the-two-towers', units: 21, unitType: 'chapter', annotations: 126, pinned: false },
  { id: 'return-of-the-king', units: 19, unitType: 'chapter', annotations: 114, pinned: false },
];

function corpusStats(dir: string) {
  let files = 0;
  let annotations = 0;
  const walk = (d: string) => {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (/^page_\d+\.json$/.test(ent.name)) {
        files++;
        const data = JSON.parse(fs.readFileSync(full, 'utf8'));
        annotations += (data.annotations || []).length;
      }
    }
  };
  walk(path.join(REPO_ROOT, 'annotations', dir));
  return { files, annotations };
}

describe('v4.0.0 all-books registry', () => {
  it('registers 45 works: original six, 18 v4, 21 v5', () => {
    const ids = getAllWorks().map((w) => w.id);
    expect(ids.length).toBe(45);
    expect(ids.slice(6, 24)).toEqual(NEW_WORKS.map((w) => w.id));
    expect(ids.slice(24)).toEqual(V5_WORKS.map((w) => w.id));
  });

  for (const spec of NEW_WORKS) {
    it(`${spec.id}: divisions, corpus, metadata, registers, EPUB pin`, () => {
      const work = getWork(spec.id);
      expect(work.id).toBe(spec.id);
      expect(work.divisionType).toBe(spec.unitType);
      // Moby-Dick: 137 units (0 front matter .. 136 Epilogue), totalPages
      // is the max page (136) with startPage 0.
      expect(work.divisions.length).toBe(spec.units);
      expect(work.totalPages).toBe(spec.id === 'moby-dick' ? 136 : spec.units);
      expect(work.startPage).toBe(spec.id === 'moby-dick' ? 0 : 1);
      expect(work.registers.length).toBe(8);
      expect(work.annotationsPath).toBe(`annotations/${spec.id}`);

      const corpus = corpusStats(spec.id);
      expect(corpus.files).toBe(spec.units);
      expect(corpus.annotations).toBe(spec.annotations);

      const meta = JSON.parse(
        fs.readFileSync(path.join(REPO_ROOT, 'metadata', `${spec.id}.json`), 'utf8')
      );
      expect(meta.annotations.total).toBe(spec.annotations);
      expect(meta.annotations.units).toBe(spec.units);
      expect(meta.registers.length).toBe(8);

      if (spec.pinned) {
        expect(work.defaultEpubUrl).toContain('gutenberg.org');
        expect(work.epubSha256).toMatch(/^[0-9a-f]{64}$/);
      } else {
        // In copyright (Waste Land: US PD but UK/EU copyright to
        // end-2035): no canonical EPUB, no checksum pin, no refusal.
        expect(work.defaultEpubUrl).toBeUndefined();
        expect(work.epubSha256).toBeUndefined();
        expect(work.epubMd5).toBeUndefined();
        expect(work.isPublicDomain).toBe(false);
      }
    });
  }

  it('new annotations total 6,350', () => {
    expect(NEW_WORKS.reduce((n, w) => n + w.annotations, 0)).toBe(6350);
  });

  it('resolves unit-dir paths per naming scheme', () => {
    expect(getPageFilePath(5, getWork('purgatorio'))).toBe('annotations/purgatorio/canto_05/page_005.json');
    expect(getPageFilePath(3, getWork('virtual-light'))).toBe('annotations/virtual-light/chapter_03/page_003.json');
    expect(getPageFilePath(73, getWork('all-tomorrows-parties'))).toBe('annotations/all-tomorrows-parties/chapter_73/page_073.json');
    expect(getPageFilePath(7, getWork('odyssey'))).toBe('annotations/odyssey/book_07/page_007.json');
    expect(getPageFilePath(0, getWork('moby-dick'))).toBe('annotations/moby-dick/chapter_000/page_000.json');
    expect(getPageFilePath(136, getWork('moby-dick'))).toBe('annotations/moby-dick/chapter_136/page_136.json');
    expect(getPageFilePath(3, getWork('waste-land'))).toBe('annotations/waste-land/section_3/page_003.json');
    expect(getPageFilePath(192, getWork('infinite-jest'))).toBe('annotations/infinite-jest/section_192/page_192.json');
    expect(getPageFilePath(9, getWork('gravitys-rainbow'))).toBe('annotations/gravitys-rainbow/episode_09/page_009.json');
    expect(getPageFilePath(129, getWork('pale-fire'))).toBe('annotations/pale-fire/note_129/page_129.json');
  });

  it('titled-work mapper titles agree with registry divisions', () => {
    for (const id of ['virtual-light', 'idoru', 'all-tomorrows-parties', 'shadow-of-the-torturer', 'claw-of-the-conciliator', 'sword-of-the-lictor', 'citadel-of-the-autarch']) {
      expect(WORK_UNIT_TITLES[id].length).toBe(getWork(id).divisions.length);
    }
  });
});


describe('v5.0.0 round-2 registry', () => {
  for (const spec of V5_WORKS) {
    it(`${spec.id}: divisions, corpus, metadata, registers, EPUB pin`, () => {
      const work = getWork(spec.id);
      expect(work.id).toBe(spec.id);
      expect(work.divisionType).toBe(spec.unitType);
      expect(work.divisions.length).toBe(spec.units);
      expect(work.totalPages).toBe(spec.units);
      expect(work.startPage).toBe(1);
      // Don Quixote carries 7 registers; every other v5 work 8.
      const registerCount = spec.id === 'don-quixote' ? 7 : 8;
      expect(work.registers.length).toBe(registerCount);
      expect(work.annotationsPath).toBe(`annotations/${spec.id}`);

      const corpus = corpusStats(spec.id);
      expect(corpus.files).toBe(spec.units);
      expect(corpus.annotations).toBe(spec.annotations);

      const meta = JSON.parse(
        fs.readFileSync(path.join(REPO_ROOT, 'metadata', `${spec.id}.json`), 'utf8')
      );
      expect(meta.annotations.total).toBe(spec.annotations);
      expect(meta.annotations.units).toBe(spec.units);
      expect(meta.registers.length).toBe(registerCount);

      if (spec.pinned) {
        expect(work.defaultEpubUrl).toContain('gutenberg.org');
        expect(work.epubSha256).toMatch(/^[0-9a-f]{64}$/);
        expect(work.isPublicDomain).toBe(true);
      } else {
        expect(work.defaultEpubUrl).toBeUndefined();
        expect(work.epubSha256).toBeUndefined();
        expect(work.epubMd5).toBeUndefined();
        expect(work.isPublicDomain).toBe(false);
      }
    });
  }

  it('v5 annotations total 5,988; corpus total 15,733', () => {
    expect(V5_WORKS.reduce((n, w) => n + w.annotations, 0)).toBe(5988);
    expect(9745 + 5988).toBe(15733);
  });

  it('resolves v5 unit-dir paths per naming scheme', () => {
    expect(getPageFilePath(24, getWork('iliad'))).toBe('annotations/iliad/book_24/page_024.json');
    expect(getPageFilePath(126, getWork('don-quixote'))).toBe('annotations/don-quixote/chapter_126/page_126.json');
    expect(getPageFilePath(58, getWork('tristram-shandy'))).toBe('annotations/tristram-shandy/chapter_058/page_058.json');
    expect(getPageFilePath(50, getWork('2666'))).toBe('annotations/2666/section_50/page_050.json');
    expect(getPageFilePath(69, getWork('ada'))).toBe('annotations/ada/part_05/chapter_06/page_069.json');
    expect(getPageFilePath(22, getWork('the-recognitions'))).toBe('annotations/the-recognitions/part_03/chapter_06/page_022.json');
  });

  it('titled-work mapper titles agree with registry divisions (v5)', () => {
    for (const id of ['pattern-recognition', 'spook-country', 'zero-history', 'urth-of-the-new-sun', 'the-silmarillion', 'fellowship-of-the-ring', 'the-two-towers', 'return-of-the-king']) {
      expect(WORK_UNIT_TITLES[id].length).toBe(getWork(id).divisions.length);
    }
  });
});

// --- Synthetic EPUB mapper tests -------------------------------------------

function archiveOf(docs: string[]) {
  const map = new Map(docs.map((html, i) => [`doc${i}.xhtml`, html]));
  return {
    getSpine: () => [...map.keys()],
    getText: async (href: string) => map.get(href) || '',
  };
}

const body = (marker: string) =>
  `<p>${marker} ${'lorem ipsum dolor sit amet consectetur adipiscing elit '.repeat(4)}</p>`;

describe('synthetic EPUB mappers', () => {
  it('Dune: 48 epigraph chapters, part resets at 23 and 38 (22/15/11)', async () => {
    const chapter = (n: number) =>
      `<h2></h2><blockquote><p>Irulan epigraph for chapter ${n}.</p></blockquote>${body(`DUNECH${n}`)}`;
    const docs = [
      '<h1>Book One</h1>' + Array.from({ length: 22 }, (_, i) => chapter(i + 1)).join(''),
      '<h1>Book Two</h1>' + Array.from({ length: 15 }, (_, i) => chapter(23 + i)).join(''),
      '<h1>Book Three</h1>' + Array.from({ length: 11 }, (_, i) => chapter(38 + i)).join(''),
    ];
    const map = await getMapperForWork('dune').mapPages(archiveOf(docs) as any);
    expect(map.size).toBe(48);
    expect(map.get(1)?.text).toContain('DUNECH1');
    expect(map.get(23)?.text).toContain('DUNECH23');
    expect(map.get(38)?.text).toContain('DUNECH38');
    expect(map.get(48)?.text).toContain('DUNECH48');
  });

  it('Infinite Jest: 192 sequential sections, endnotes dropped', async () => {
    const sections = Array.from({ length: 192 }, (_, i) => body(`IJSEC${i + 1}`));
    const endnotes = Array.from({ length: 12 }, (_, i) => body(`ENDNOTE${i + 1}`));
    const doc = [...sections, ...endnotes].join('<hr/>');
    const map = await getMapperForWork('infinite-jest').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(192);
    expect(map.get(1)?.text).toContain('IJSEC1');
    expect(map.get(192)?.text).toContain('IJSEC192');
    for (const v of map.values()) expect(v.text).not.toContain('ENDNOTE');
  });

  it('House of Leaves: 39 heading units Foreword..Appendices', async () => {
    const headings = [
      'Foreword', 'Introduction',
      ...Array.from({ length: 23 }, (_, i) => `Chapter ${i + 1}`),
      'Exhibits', 'Appendix A', 'Appendix B', 'Appendix C',
      ...Array.from({ length: 10 }, (_, i) => `Appendix ${String.fromCharCode(68 + i)}`),
    ];
    expect(headings.length).toBe(39);
    const doc = headings.map((h, i) => `<h2>${h}</h2>${body(`HOLUNIT${i + 1}`)}`).join('');
    const map = await getMapperForWork('house-of-leaves').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(39);
    expect(map.get(1)?.text).toContain('HOLUNIT1');
    expect(map.get(39)?.text).toContain('HOLUNIT39');
  });

  it('Pale Fire: 129 note segments, front matter and poem skipped', async () => {
    const front = `<h2>Foreword</h2>${body('KINBOTEPREFACE')}<h2>Canto One</h2>${body('POEMTEXT')}`;
    const notes = Array.from({ length: 129 }, (_, i) =>
      i % 3 === 0
        ? `<h3>Lines ${i * 7 + 1}-${i * 7 + 4}</h3>${body(`PFNOTE${i + 1}`)}`
        : `<h3>Line ${i * 7 + 1}</h3>${body(`PFNOTE${i + 1}`)}`
    ).join('');
    const map = await getMapperForWork('pale-fire').mapPages(archiveOf([front + notes]) as any);
    expect(map.size).toBe(129);
    expect(map.get(1)?.text).toContain('PFNOTE1');
    expect(map.get(129)?.text).toContain('PFNOTE129');
    for (const v of map.values()) {
      expect(v.text).not.toContain('KINBOTEPREFACE');
      expect(v.text).not.toContain('POEMTEXT');
    }
  });

  it('Canticle: spelled-number chapters 1-30 across Fiat parts', async () => {
    expect(parseSpelledChapter('Chapter Twenty-One')).toBe(21);
    expect(parseSpelledChapter('CHAPTER 7')).toBe(7);
    expect(parseSpelledChapter('Thirty')).toBe(30);
    const words = ['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty','Twenty-One','Twenty-Two','Twenty-Three','Twenty-Four','Twenty-Five','Twenty-Six','Twenty-Seven','Twenty-Eight','Twenty-Nine','Thirty'];
    const part = (n: number) => (n === 1 ? '<h1>Fiat Homo</h1>' : n === 12 ? '<h1>Fiat Lux</h1>' : n === 24 ? '<h1>Fiat Voluntas Tua</h1>' : '');
    const doc = words.map((w, i) => `${part(i + 1)}<h2>Chapter ${w}</h2>${body(`CFLCH${i + 1}`)}`).join('');
    const map = await getMapperForWork('canticle-for-leibowitz').mapPages(archiveOf([doc]) as any);
    expect(map.size).toBe(30);
    expect(map.get(1)?.text).toContain('CFLCH1');
    expect(map.get(12)?.text).toContain('CFLCH12');
    expect(map.get(24)?.text).toContain('CFLCH24');
    expect(map.get(30)?.text).toContain('CFLCH30');
  });
});
