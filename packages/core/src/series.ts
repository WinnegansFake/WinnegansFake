/**
 * series.ts
 * Series definitions across the 45-work library: reading-order volume
 * lists used for library grouping and reader prev/next-volume navigation.
 */
import { WorkDefinition, getWork } from './works.js';

export interface SeriesDefinition {
  id: string;
  title: string;
  author: string;
  description: string;
  workIds: string[];
}

export const SERIES: SeriesDefinition[] = [
  { id: 'sprawl', title: 'Sprawl Trilogy', author: 'William Gibson', description: 'Neuromancer, Count Zero and Mona Lisa Overdrive: cyberspace, the loa and the aleph.', workIds: ['neuromancer', 'count-zero', 'mona-lisa-overdrive'] },
  { id: 'bridge', title: 'Bridge Trilogy', author: 'William Gibson', description: 'Virtual Light, Idoru and All Tomorrow\'s Parties: the Bridge, Rei Toei and nodal points.', workIds: ['virtual-light', 'idoru', 'all-tomorrows-parties'] },
  { id: 'blue-ant', title: 'Blue Ant Trilogy', author: 'William Gibson', description: 'Pattern Recognition, Spook Country and Zero History: footage, locative art and the secret brand.', workIds: ['pattern-recognition', 'spook-country', 'zero-history'] },
  { id: 'divine-comedy', title: 'Divine Comedy', author: 'Dante Alighieri', description: 'Inferno, Purgatorio and Paradiso in Longfellow\'s translation, canto by canto.', workIds: ['inferno', 'purgatorio', 'paradiso'] },
  { id: 'new-sun', title: 'Book of the New Sun + Urth', author: 'Gene Wolfe', description: 'The four New Sun volumes and their coda, The Urth of the New Sun.', workIds: ['shadow-of-the-torturer', 'claw-of-the-conciliator', 'sword-of-the-lictor', 'citadel-of-the-autarch', 'urth-of-the-new-sun'] },
  { id: 'dune', title: 'Dune Chronicles', author: 'Frank Herbert', description: 'All six Herbert Dune novels, from Paul\'s gom jabbar to Chapterhouse.', workIds: ['dune', 'dune-messiah', 'children-of-dune', 'god-emperor-of-dune', 'heretics-of-dune', 'chapterhouse-dune'] },
  { id: 'middle-earth', title: 'The Lord of the Rings + The Silmarillion', author: 'J. R. R. Tolkien', description: 'The Silmarillion first, then the three Lord of the Rings volumes in reading order.', workIds: ['the-silmarillion', 'fellowship-of-the-ring', 'the-two-towers', 'return-of-the-king'] },
  { id: 'epics', title: 'Classical Epics', author: 'Homer & Virgil', description: 'The Iliad and Odyssey in Butler\'s prose and the Aeneid in Mackail\'s: wrath, homecoming, empire.', workIds: ['iliad', 'odyssey', 'aeneid'] },
];

export function getAllSeries(): SeriesDefinition[] {
  return SERIES;
}

export function getSeriesForWork(workId?: string): SeriesDefinition | undefined {
  if (!workId) return undefined;
  const norm = workId.toLowerCase().trim();
  return SERIES.find((s) => s.workIds.includes(norm));
}

export interface SeriesNeighbors {
  series: SeriesDefinition;
  index: number;
  total: number;
  previous?: WorkDefinition;
  next?: WorkDefinition;
}

/** Previous/next volume of a work within its series, if it has one. */
export function getSeriesNeighbors(workId?: string): SeriesNeighbors | undefined {
  const series = getSeriesForWork(workId);
  if (!series || !workId) return undefined;
  const index = series.workIds.indexOf(workId.toLowerCase().trim());
  if (index < 0) return undefined;
  return {
    series,
    index,
    total: series.workIds.length,
    previous: index > 0 ? getWork(series.workIds[index - 1]) : undefined,
    next: index < series.workIds.length - 1 ? getWork(series.workIds[index + 1]) : undefined,
  };
}
