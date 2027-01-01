import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  getWork,
  getAllWorks,
  getBookAndChapterInfo,
  getPageFilePath,
  INFERNO,
  INFERNO_REGISTERS,
} from '../packages/core/src/index.js';
import { InfernoCantoMapper, getMapperForWork } from '../packages/epub-reader/src/index.js';

const REPO_ROOT = path.resolve(__dirname, '..');

// Canto = page unit: page_number is the canto (1-34), line_number is the
// verse line. Line counts per canto, Longfellow lineation (4,720 total).
const CANTO_LINES = [
  136, 142, 136, 151, 142, 115, 130, 130, 133, 136, 115, 139, 151, 142,
  124, 136, 136, 136, 133, 130, 139, 151, 148, 151, 151, 142, 136, 142,
  139, 148, 145, 139, 157, 139,
];

describe("Dante's Inferno work definition", () => {
  it('registers inferno as the fourth work with a consistent id', () => {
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
    expect(getWork('inferno').id).toBe('inferno');
    // No inf/dante aliases: reader annotation loading keys on the canonical id.
    expect(getWork('inf').id).toBe('finnegans-wake');
    expect(INFERNO.title).toBe("Dante's Inferno");
    expect(INFERNO.author).toBe('Dante Alighieri');
    expect(INFERNO.isPublicDomain).toBe(true);
    expect(INFERNO.totalPages).toBe(34);
    expect(INFERNO.startPage).toBe(1);
    expect(INFERNO.divisionType).toBe('canto');
    expect(INFERNO.citationFormat).toBe('Inf. {page}.{line}');
    expect(INFERNO.annotationsPath).toBe('annotations/inferno');
  });

  it('has 34 canto divisions, page = canto, with verified line counts', () => {
    expect(INFERNO.divisions.length).toBe(34);
    let total = 0;
    INFERNO.divisions.forEach((div, i) => {
      expect(div.number).toBe(i + 1);
      expect(div.startPage).toBe(i + 1);
      expect(div.endPage).toBe(i + 1);
      expect(Number(div.schemaDetails?.lines)).toBe(CANTO_LINES[i]);
      total += CANTO_LINES[i];
    });
    expect(total).toBe(4720);
  });

  it('has 8 inferno registers', () => {
    expect(INFERNO_REGISTERS.length).toBe(8);
    const ids = INFERNO_REGISTERS.map((r) => r.id);
    expect(ids).toContain('infernal-topography');
    expect(ids).toContain('contrapasso');
    expect(ids).toContain('classical-mythology');
    expect(ids).toContain('theology-scholastic');
    expect(ids).toContain('florentine-politics');
    expect(ids).toContain('virgil-and-guidance');
    expect(ids).toContain('vernacular-poetics');
    expect(ids).toContain('sinners-and-encounters');
  });

  it('resolves canto info and annotation paths', () => {
    const info = getBookAndChapterInfo(5, 'inferno');
    expect(info.chapter).toBe(5);
    expect(info.chapterTitle).toContain('Canto V');
    expect(getPageFilePath(5, INFERNO)).toBe(
      'annotations/inferno/canto_05/page_005.json'
    );
    expect(getPageFilePath(34, INFERNO)).toBe(
      'annotations/inferno/canto_34/page_034.json'
    );
  });

  it('uses the canto mapper for inferno EPUBs', () => {
    expect(getMapperForWork('inferno')).toBeInstanceOf(InfernoCantoMapper);
  });
});

describe("Dante's Inferno annotation corpus", () => {
  it('covers all 34 cantos with valid canto.line annotations', () => {
    const registerIds = new Set(INFERNO_REGISTERS.map((r) => r.id));
    let total = 0;
    for (let canto = 1; canto <= 34; canto++) {
      const file = path.join(
        REPO_ROOT,
        'annotations/inferno',
        `canto_${String(canto).padStart(2, '0')}`,
        `page_${String(canto).padStart(3, '0')}.json`
      );
      expect(fs.existsSync(file), file).toBe(true);
      const data = JSON.parse(fs.readFileSync(file, 'utf8'));
      expect(data.work).toBe('inferno');
      expect(data.canto).toBe(canto);
      expect(data.page_number).toBe(canto);
      expect(data.annotations.length).toBeGreaterThanOrEqual(4);
      let prev = 0;
      for (const ann of data.annotations) {
        total++;
        expect(ann.line_number).toBeGreaterThanOrEqual(1);
        expect(ann.line_number).toBeLessThanOrEqual(CANTO_LINES[canto - 1]);
        expect(ann.line_number).toBeGreaterThanOrEqual(prev);
        prev = ann.line_number;
        const prefix = `${String(canto).padStart(3, '0')}.${String(
          ann.line_number
        ).padStart(2, '0')}`;
        expect(ann.id.startsWith(prefix)).toBe(true);
        expect(ann.target_phrase.length).toBeLessThanOrEqual(150);
        for (const cat of ann.categories) {
          expect(registerIds.has(cat), `${ann.id} category ${cat}`).toBe(true);
        }
      }
    }
    expect(total).toBeGreaterThanOrEqual(150);
  });

  it('has metadata matching the registry', () => {
    const meta = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, 'metadata/inferno.json'), 'utf8')
    );
    expect(meta.id).toBe('inferno');
    expect(meta.cantos.length).toBe(34);
    expect(meta.cantos.reduce((n: number, c: any) => n + c.lines, 0)).toBe(4720);
  });
});
