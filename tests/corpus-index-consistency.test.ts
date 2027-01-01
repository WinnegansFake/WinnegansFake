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
  { dir: 'purgatorio', index: 'search_index_purgatorio.json' },
  { dir: 'paradiso', index: 'search_index_paradiso.json' },
  { dir: 'virtual-light', index: 'search_index_virtual-light.json' },
  { dir: 'idoru', index: 'search_index_idoru.json' },
  { dir: 'all-tomorrows-parties', index: 'search_index_all-tomorrows-parties.json' },
  { dir: 'odyssey', index: 'search_index_odyssey.json' },
  { dir: 'moby-dick', index: 'search_index_moby-dick.json' },
  { dir: 'waste-land', index: 'search_index_waste-land.json' },
  { dir: 'gravitys-rainbow', index: 'search_index_gravitys-rainbow.json' },
  { dir: 'infinite-jest', index: 'search_index_infinite-jest.json' },
  { dir: 'pale-fire', index: 'search_index_pale-fire.json' },
  { dir: 'house-of-leaves', index: 'search_index_house-of-leaves.json' },
  { dir: 'dune', index: 'search_index_dune.json' },
  { dir: 'shadow-of-the-torturer', index: 'search_index_shadow-of-the-torturer.json' },
  { dir: 'claw-of-the-conciliator', index: 'search_index_claw-of-the-conciliator.json' },
  { dir: 'sword-of-the-lictor', index: 'search_index_sword-of-the-lictor.json' },
  { dir: 'citadel-of-the-autarch', index: 'search_index_citadel-of-the-autarch.json' },
  { dir: 'canticle-for-leibowitz', index: 'search_index_canticle-for-leibowitz.json' },
  { dir: 'iliad', index: 'search_index_iliad.json' },
  { dir: 'aeneid', index: 'search_index_aeneid.json' },
  { dir: 'don-quixote', index: 'search_index_don-quixote.json' },
  { dir: 'tristram-shandy', index: 'search_index_tristram-shandy.json' },
  { dir: '2666', index: 'search_index_2666.json' },
  { dir: 'underworld', index: 'search_index_underworld.json' },
  { dir: 'the-recognitions', index: 'search_index_the-recognitions.json' },
  { dir: 'ada', index: 'search_index_ada.json' },
  { dir: 'pattern-recognition', index: 'search_index_pattern-recognition.json' },
  { dir: 'spook-country', index: 'search_index_spook-country.json' },
  { dir: 'zero-history', index: 'search_index_zero-history.json' },
  { dir: 'dune-messiah', index: 'search_index_dune-messiah.json' },
  { dir: 'children-of-dune', index: 'search_index_children-of-dune.json' },
  { dir: 'god-emperor-of-dune', index: 'search_index_god-emperor-of-dune.json' },
  { dir: 'heretics-of-dune', index: 'search_index_heretics-of-dune.json' },
  { dir: 'chapterhouse-dune', index: 'search_index_chapterhouse-dune.json' },
  { dir: 'urth-of-the-new-sun', index: 'search_index_urth-of-the-new-sun.json' },
  { dir: 'the-silmarillion', index: 'search_index_the-silmarillion.json' },
  { dir: 'fellowship-of-the-ring', index: 'search_index_fellowship-of-the-ring.json' },
  { dir: 'the-two-towers', index: 'search_index_the-two-towers.json' },
  { dir: 'return-of-the-king', index: 'search_index_return-of-the-king.json' },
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
