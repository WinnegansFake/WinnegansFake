import { describe, it, expect } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execSync } from 'child_process';
import {
  getWork,
  getAllWorks,
  getBookAndChapterInfo,
  getPageFilePath,
  COUNT_ZERO,
  MONA_LISA_OVERDRIVE,
  COUNT_ZERO_REGISTERS,
  MONA_LISA_OVERDRIVE_REGISTERS,
} from '../packages/core/src/index.js';
import {
  EpubArchive,
  TitledChapterMapper,
  CountZeroChapterMapper,
  MonaLisaOverdriveChapterMapper,
  COUNT_ZERO_CHAPTER_TITLES,
  MONA_LISA_OVERDRIVE_CHAPTER_TITLES,
  getMapperForWork,
} from '../packages/epub-reader/src/index.js';
import { validatePageBoundaries } from '../packages/validator/src/index.js';

const REPO_ROOT = path.resolve(__dirname, '..');

// Chapter-unit indexing (mirrors Inferno's canto model): page_number is
// the titled chapter, line_number a synthetic coordinate within it.
const WORKS = [
  {
    work: COUNT_ZERO,
    registers: COUNT_ZERO_REGISTERS,
    titles: COUNT_ZERO_CHAPTER_TITLES,
    id: 'count-zero',
    chapters: 36,
    citation: 'CZ {page}.{line}',
    firstTitle: 'Smooth-Running Gun',
    lastTitle: 'The Squirrel Wood',
    registerIds: [
      'cyberspace-matrix',
      'corporate-zaibatsu-power',
      'body-modification-cybernetics',
      'sprawl-cyberpunk-slang',
      'hardboiled-noir-intertext',
      'loa-and-vodou',
      'art-and-boxes',
      'extraction-and-mercenaries',
    ],
  },
  {
    work: MONA_LISA_OVERDRIVE,
    registers: MONA_LISA_OVERDRIVE_REGISTERS,
    titles: MONA_LISA_OVERDRIVE_CHAPTER_TITLES,
    id: 'mona-lisa-overdrive',
    chapters: 45,
    citation: 'MLO {page}.{line}',
    firstTitle: 'The Smoke',
    lastTitle: 'Smooth Stone Beyond',
    registerIds: [
      'cyberspace-matrix',
      'corporate-zaibatsu-power',
      'body-modification-cybernetics',
      'sprawl-cyberpunk-slang',
      'ai-consciousness-pantheon',
      'loa-and-vodou',
      'simstim-and-celebrity',
      'aleph-and-transcendence',
    ],
  },
];

describe('Sprawl trilogy completion: Count Zero + Mona Lisa Overdrive', () => {
  it('registers both works after Inferno, with aliases', () => {
    expect(getAllWorks().map((w) => w.id)).toEqual([
      'finnegans-wake',
      'ulysses',
      'neuromancer',
      'inferno',
      'count-zero',
      'mona-lisa-overdrive',
      'purgatorio',
      'paradiso',
      'virtual-light',
      'idoru',
      'all-tomorrows-parties',
      'odyssey',
      'moby-dick',
      'waste-land',
      'gravitys-rainbow',
      'infinite-jest',
      'pale-fire',
      'house-of-leaves',
      'dune',
      'shadow-of-the-torturer',
      'claw-of-the-conciliator',
      'sword-of-the-lictor',
      'citadel-of-the-autarch',
      'canticle-for-leibowitz',
      'iliad',
      'aeneid',
      'don-quixote',
      'tristram-shandy',
      '2666',
      'underworld',
      'the-recognitions',
      'ada',
      'pattern-recognition',
      'spook-country',
      'zero-history',
      'dune-messiah',
      'children-of-dune',
      'god-emperor-of-dune',
      'heretics-of-dune',
      'chapterhouse-dune',
      'urth-of-the-new-sun',
      'the-silmarillion',
      'fellowship-of-the-ring',
      'the-two-towers',
      'return-of-the-king',
    ]);
    expect(getWork('count-zero').id).toBe('count-zero');
    expect(getWork('cz').id).toBe('count-zero');
    expect(getWork('mona-lisa-overdrive').id).toBe('mona-lisa-overdrive');
    expect(getWork('mlo').id).toBe('mona-lisa-overdrive');
  });

  for (const spec of WORKS) {
    it(`${spec.id}: chapter-unit definition, titles, registers, no pin`, () => {
      const { work } = spec;
      expect(work.author).toBe('William Gibson');
      expect(work.isPublicDomain).toBe(false);
      expect(work.totalPages).toBe(spec.chapters);
      expect(work.startPage).toBe(1);
      expect(work.divisionType).toBe('chapter');
      expect(work.citationFormat).toBe(spec.citation);
      expect(work.annotationsPath).toBe(`annotations/${spec.id}`);
      // Reader-supplied EPUB only: no canonical download, no checksum
      // pin, so no file can be hash-refused for these works.
      expect(work.defaultEpubUrl).toBeUndefined();
      expect(work.epubSha256).toBeUndefined();
      expect(work.epubMd5).toBeUndefined();

      expect(work.divisions.length).toBe(spec.chapters);
      work.divisions.forEach((div, i) => {
        expect(div.number).toBe(i + 1);
        expect(div.startPage).toBe(i + 1);
        expect(div.endPage).toBe(i + 1);
        expect(div.subtitle).toBe(spec.titles[i]);
        expect(div.title).toBe(`Chapter ${i + 1}: ${spec.titles[i]}`);
      });
      expect(spec.titles[0]).toBe(spec.firstTitle);
      expect(spec.titles[spec.chapters - 1]).toBe(spec.lastTitle);

      expect(spec.registers.map((r) => r.id)).toEqual(spec.registerIds);
      expect(work.registers).toBe(spec.registers);

      // Metadata chapter list agrees with the registry.
      const meta = JSON.parse(
        fs.readFileSync(path.join(REPO_ROOT, 'metadata', `${spec.id}.json`), 'utf8')
      );
      expect(meta.id).toBe(spec.id);
      expect(meta.chapters.length).toBe(spec.chapters);
      expect(meta.chapters.map((c: any) => c.title)).toEqual(spec.titles);
      expect(meta.epub.sha256).toBeUndefined();
    });

    it(`${spec.id}: annotation corpus follows the chapter contract`, () => {
      const registerIds = new Set(spec.registerIds);
      let total = 0;
      for (let chapter = 1; chapter <= spec.chapters; chapter++) {
        const file = path.join(
          REPO_ROOT,
          'annotations',
          spec.id,
          `chapter_${String(chapter).padStart(2, '0')}`,
          `page_${String(chapter).padStart(3, '0')}.json`
        );
        expect(fs.existsSync(file), file).toBe(true);
        const data = JSON.parse(fs.readFileSync(file, 'utf8'));
        expect(data.schema_version).toBe('1.0.0');
        expect(data.work).toBe(spec.id);
        expect(data.chapter).toBe(chapter);
        expect(data.page_number).toBe(chapter);
        expect(data.annotations.length).toBe(10);
        let prev = 0;
        for (const ann of data.annotations) {
          total++;
          expect(ann.line_number).toBeGreaterThanOrEqual(1);
          expect(ann.line_number).toBeLessThanOrEqual(200);
          expect(ann.line_number).toBeGreaterThanOrEqual(prev);
          prev = ann.line_number;
          const prefix = `${String(chapter).padStart(3, '0')}.${String(
            ann.line_number
          ).padStart(2, '0')}`;
          expect(ann.id.startsWith(prefix), ann.id).toBe(true);
          expect(ann.target_phrase.length).toBeLessThanOrEqual(150);
          for (const cat of ann.categories) {
            expect(registerIds.has(cat), `${ann.id} category ${cat}`).toBe(true);
          }
          for (const ref of ann.cross_references || []) {
            expect(ref).toMatch(/^\d{3}\.\d{2,3}$/);
          }
        }
      }
      expect(total).toBe(spec.chapters * 10);
    });
  }

  it('resolves chapter info and annotation paths', () => {
    expect(getBookAndChapterInfo(1, 'count-zero').chapterTitle).toBe(
      'Chapter 1: Smooth-Running Gun'
    );
    expect(getBookAndChapterInfo(45, 'mona-lisa-overdrive').chapter).toBe(45);
    expect(getBookAndChapterInfo(45, 'mona-lisa-overdrive').chapterTitle).toBe(
      'Chapter 45: Smooth Stone Beyond'
    );
    expect(getPageFilePath(3, COUNT_ZERO)).toBe(
      'annotations/count-zero/chapter_03/page_003.json'
    );
    expect(getPageFilePath(45, MONA_LISA_OVERDRIVE)).toBe(
      'annotations/mona-lisa-overdrive/chapter_45/page_045.json'
    );
  });

  it('validator enforces chapter bounds 36/45 and generous line bound', () => {
    const ok = {
      work: 'count-zero',
      chapter: 36,
      page_number: 36,
      annotations: [{ line_number: 91 }],
    };
    expect(validatePageBoundaries(ok)).toEqual([]);
    expect(
      validatePageBoundaries({ ...ok, chapter: 37, page_number: 37 }).length
    ).toBeGreaterThan(0);
    expect(
      validatePageBoundaries({ ...ok, page_number: 35 }).length
    ).toBeGreaterThan(0);
    const mlo = {
      work: 'mona-lisa-overdrive',
      chapter: 45,
      page_number: 45,
      annotations: [{ line_number: 201 }],
    };
    expect(validatePageBoundaries(mlo).length).toBeGreaterThan(0);
    expect(
      validatePageBoundaries({ ...mlo, annotations: [{ line_number: 91 }] })
    ).toEqual([]);
  });

  it('uses titled-chapter mappers for both works', () => {
    expect(getMapperForWork('count-zero')).toBeInstanceOf(CountZeroChapterMapper);
    expect(getMapperForWork('mona-lisa-overdrive')).toBeInstanceOf(
      MonaLisaOverdriveChapterMapper
    );
    expect(getMapperForWork('count-zero')).toBeInstanceOf(TitledChapterMapper);
  });
});

describe('TitledChapterMapper on a synthetic chapter-headed EPUB', () => {
  it('maps Count Zero chapters by heading, in order, duplicates included', async () => {
    // Build a synthetic EPUB: front matter + a contents page listing
    // every title (must not match), then one spine doc per chapter
    // with varied heading shapes. Chapters 17 and 36 share the title
    // "The Squirrel Wood"; chapter 12's heading drops the accent.
    const filler =
      'Synthetic chapter prose for mapping tests. '.repeat(12);
    const docs: Array<[string, string]> = [
      [
        'front.xhtml',
        `<html><head><title>Count Zero</title></head><body><h1>Count Zero</h1><p>${filler}</p></body></html>`,
      ],
      [
        'toc.xhtml',
        `<html><head><title>Contents</title></head><body><h1>Contents</h1>${COUNT_ZERO_CHAPTER_TITLES.map(
          (t) => `<p><a href="#">${t}</a></p>`
        ).join('')}</body></html>`,
      ],
    ];
    COUNT_ZERO_CHAPTER_TITLES.forEach((title, i) => {
      const n = i + 1;
      let heading: string;
      if (n === 1) heading = `<h2>1</h2><h2>SMOOTH-RUNNING GUN</h2>`;
      else if (n === 12) heading = `<h2>12. CAFE BLANC</h2>`;
      else if (n === 17 || n === 36) heading = `<h2>THE SQUIRREL WOOD</h2>`;
      else heading = `<h2>${n} ${title.toUpperCase()}</h2>`;
      docs.push([
        `ch${String(n).padStart(2, '0')}.xhtml`,
        `<html><head><title>${title}</title></head><body>${heading}<p>Chapter ${n} marker. ${filler}</p><p>${filler}</p></body></html>`,
      ]);
    });
    // Back matter with a heading that is not a chapter title.
    docs.push([
      'afterword.xhtml',
      `<html><head><title>Afterword</title></head><body><h2>Afterword</h2><p>${filler}</p></body></html>`,
    ]);

    const manifest = docs
      .map(
        ([href], i) =>
          `<item id="doc${i}" href="${href}" media-type="application/xhtml+xml"/>`
      )
      .join('');
    const spine = docs.map((_, i) => `<itemref idref="doc${i}"/>`).join('');
    const opf = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="id" version="3.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>Count Zero (synthetic fixture)</dc:title>
    <dc:creator>Test</dc:creator><dc:language>en</dc:language>
    <dc:identifier id="id">synthetic-count-zero</dc:identifier>
  </metadata>
  <manifest>${manifest}</manifest>
  <spine>${spine}</spine>
</package>`;
    const container = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>`;

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cz-fixture-'));
    const epubPath = path.join(tmpDir, 'count-zero-synthetic.epub');
    const payload = JSON.stringify({
      epubPath,
      container,
      opf,
      docs: docs.map(([href, html]) => [`OEBPS/${href}`, html]),
    });
    execSync(
      `python3 -c '
import zipfile, json, sys
data = json.loads(sys.stdin.read())
with zipfile.ZipFile(data["epubPath"], "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("mimetype", "application/epub+zip", compress_type=zipfile.ZIP_STORED)
    z.writestr("META-INF/container.xml", data["container"])
    z.writestr("OEBPS/content.opf", data["opf"])
    for href, html in data["docs"]:
        z.writestr(href, html)
'`,
      { input: payload }
    );

    const archive = await EpubArchive.fromBuffer(fs.readFileSync(epubPath));
    const pageMap = await getMapperForWork('count-zero').mapPages(archive);
    expect(pageMap.size).toBe(36);
    for (let n = 1; n <= 36; n++) {
      expect(pageMap.get(n)?.text, `chapter ${n}`).toContain(
        `Chapter ${n} marker.`
      );
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('splits combined documents and repeats duplicate titles in order (MLO)', async () => {
    // One spine document carrying chapters 29-32 (Winter Journey
    // twice), fed through a minimal archive-shaped fixture.
    const filler = 'Synthetic prose. '.repeat(20);
    const combined = `<html><body>
      <h2>29 WINTER JOURNEY</h2><p>Marker twenty-nine. ${filler}</p>
      <h2>30 THE RIP</h2><p>Marker thirty. ${filler}</p>
      <h2>31 3JANE</h2><p>Marker thirty-one. ${filler}</p>
      <h2>32 WINTER JOURNEY</h2><p>Marker thirty-two. ${filler}</p>
    </body></html>`;
    // Pre-assign chapters 1-28 as ordinary docs so the heading path
    // (not the sequential fallback) is what maps 29-32.
    const docs = new Map<string, string>();
    for (let n = 1; n <= 28; n++) {
      docs.set(
        `ch${n}.xhtml`,
        `<html><body><h2>${n} ${MONA_LISA_OVERDRIVE_CHAPTER_TITLES[n - 1].toUpperCase()}</h2><p>Marker ${n}. ${filler}</p></body></html>`
      );
    }
    docs.set('combined.xhtml', combined);
    for (let n = 33; n <= 45; n++) {
      docs.set(
        `ch${n}.xhtml`,
        `<html><body><h2>${n} ${MONA_LISA_OVERDRIVE_CHAPTER_TITLES[n - 1].toUpperCase()}</h2><p>Marker ${n}. ${filler}</p></body></html>`
      );
    }
    const archive = {
      getSpine: () => Array.from(docs.keys()),
      getText: async (href: string) => docs.get(href) || '',
    };
    const pageMap = await getMapperForWork('mona-lisa-overdrive').mapPages(
      archive as any
    );
    expect(pageMap.size).toBe(45);
    expect(pageMap.get(29)?.text).toContain('Marker twenty-nine.');
    expect(pageMap.get(31)?.text).toContain('Marker thirty-one.');
    expect(pageMap.get(32)?.text).toContain('Marker thirty-two.');
    // The Factory War also repeats (35/38).
    expect(pageMap.get(35)?.text).toContain('Marker 35.');
    expect(pageMap.get(38)?.text).toContain('Marker 38.');
    expect(pageMap.get(45)?.text).toContain('Marker 45.');
  });
});
