import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const REPO_ROOT = path.resolve(__dirname, '..');

/**
 * Corpus, committed search indexes, and tests must agree. The committed
 * per-work indexes are generated from annotations/, so every indexed page
 * must exist in the corpus and the entry count must equal the annotation
 * count. (Issue #6 claimed whole chapters were missing; at HEAD 397f669
 * corpus and indexes in fact agree exactly — this test keeps it that way
 * and fails loudly if files are ever deleted without regenerating indexes.)
 */
const WORKS = [
  { dir: 'finneganswake', index: 'search_index_finneganswake.json' },
  { dir: 'neuromancer', index: 'search_index_neuromancer.json' },
  { dir: 'ulysses', index: 'search_index_ulysses.json' },
  { dir: 'inferno', index: 'search_index_inferno.json' },
  { dir: 'count-zero', index: 'search_index_count-zero.json' },
  { dir: 'mona-lisa-overdrive', index: 'search_index_mona-lisa-overdrive.json' },
];

function corpusStats(dir: string) {
  const pages = new Set<number>();
  let annotations = 0;
  const walk = (d: string) => {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (/^page_\d+\.json$/.test(ent.name)) {
        const data = JSON.parse(fs.readFileSync(full, 'utf8'));
        pages.add(data.page_number);
        annotations += (data.annotations || []).length;
      }
    }
  };
  walk(path.join(REPO_ROOT, 'annotations', dir));
  return { pages, annotations };
}

describe('corpus / committed search index consistency', () => {
  for (const { dir, index } of WORKS) {
    it(`${dir}: every indexed page exists in the corpus, counts match`, () => {
      const { pages, annotations } = corpusStats(dir);
      const items = JSON.parse(
        fs.readFileSync(path.join(REPO_ROOT, 'web', 'public', index), 'utf8')
      );
      expect(Array.isArray(items)).toBe(true);
      expect(items.length).toBe(annotations);
      for (const item of items) {
        expect(pages.has(item.page)).toBe(true);
      }
    });
  }
});
