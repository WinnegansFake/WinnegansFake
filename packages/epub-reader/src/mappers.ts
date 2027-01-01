/**
 * mappers.ts
 * Page calibration and mapping strategies for EPUB archives.
 */

import { EpubPageMapper } from './types.js';

/**
 * Extract the full plain text of an EPUB page document: the text of every
 * <p> block (bare or classed), tags stripped and entities decoded. Falls
 * back to stripping tags from the whole document when it has no <p> blocks.
 * Previously only the first bare <p> was read, so later paragraphs were
 * unsearchable and unrendered, and pages using <p class="..."> were skipped.
 */
function extractPageText(html: string): string {
  const blocks: string[] = [];
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    blocks.push(m[1]);
  }
  const combined = blocks.length > 0 ? blocks.join(' ') : html;
  return combined
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')  // &amp; last: avoid double-decode
    .replace(/\s+/g, ' ')
    .trim();
}


/** Roman numeral (I..XXXIV) to integer, or NaN. */
function romanToInt(roman: string): number {
  const vals: Record<string, number> = { I: 1, V: 5, X: 10, L: 50 };
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const cur = vals[roman[i]] || 0;
    const next = vals[roman[i + 1]] || 0;
    total += cur < next ? -cur : cur;
  }
  return total || NaN;
}

/**
 * Canto number from a spine document's <title>/<h1>/<h2> heading
 * (Gutenberg #1001: <title>Inferno: Canto XVII</title> and
 * <h2>Inferno: Canto XVII</h2>). Headings only: the front-matter
 * document lists every canto in its Contents links, and
 * extractPageText() drops <h2> text entirely, which is why splitting
 * the extracted text on "Canto <roman>" never fired.
 */
function cantoNumberFromHeadings(html: string): number {
  const headings = html.match(/<(?:title|h1|h2)\b[^>]*>[\s\S]*?<\/(?:title|h1|h2)>/gi) || [];
  for (const h of headings) {
    const text = h.replace(/<[^>]+>/g, ' ');
    const m = text.match(/\bCanto\s+([IVXL]+)\b/i);
    if (m) return romanToInt(m[1].toUpperCase());
  }
  return NaN;
}

/**
 * Verse lines of a canto document: each tercet is a <p> whose lines are
 * separated by <br/>. Preserving the breaks keeps rendered line N equal
 * to verse line N instead of a character-proportional approximation.
 */
function extractVerseLines(html: string): string[] {
  const lines: string[] = [];
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    for (const part of m[1].split(/<br\s*\/?>/i)) {
      const text = part
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')  // &amp; last: avoid double-decode
        .replace(/\s+/g, ' ')
        .trim();
      if (text) lines.push(text);
    }
  }
  return lines;
}

/**
 * Generic mapper: Maps each spine item in reading order to consecutive page numbers (1..N).
 */
export class SequentialSpineMapper implements EpubPageMapper {
  public readonly name = 'sequential-spine';

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();
    let pageNum = 1;

    for (const href of spine) {
      try {
        const text = await archive.getText(href);
        if (text.trim().length > 30) {
          pageMap.set(pageNum++, { href, text: text.trim() });
        }
      } catch {
        continue;
      }
    }

    return pageMap;
  }
}

/**
 * Generic mapper: Scans spine documents for printed page numbers at the end of paragraphs.
 * Ideal for books digitized from print facsimiles.
 */
export class CalibratedNumberMapper implements EpubPageMapper {
  public readonly name = 'calibrated-number';
  private maxPages: number;

  constructor(maxPages = 2000) {
    this.maxPages = maxPages;
  }

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();
    const candidatePages: Array<{ href: string; text: string; explicitNum?: number }> = [];

    for (const href of spine) {
      try {
        const textContent = await archive.getText(href);
        if (textContent.length < 100) continue;

        const endMatch = textContent.match(/\b([1-9]\d{0,3})\s*$/);
        const explicitNum = endMatch ? parseInt(endMatch[1], 10) : undefined;
        candidatePages.push({ href, text: textContent, explicitNum });
      } catch {
        continue;
      }
    }

    let curr = 1;
    for (const item of candidatePages) {
      if (item.explicitNum !== undefined && Math.abs(item.explicitNum - curr) <= 4) {
        curr = item.explicitNum;
      }
      if (curr > this.maxPages) break;
      pageMap.set(curr++, { href: item.href, text: item.text });
    }

    return pageMap;
  }
}

/**
 * Specialized Joycean Page Mapper for Finnegans Wake (1939 Faber / Archive.org edition).
 * Handles the unique frontispiece offset and 17 chapter division boundaries.
 */
export class JoyceanPageMapper implements EpubPageMapper {
  public readonly name = 'joycean-wake';

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();

    // 1. Front Matter (pages 1 and 2)
    pageMap.set(1, {
      href: 'page_7.html',
      text: 'FINNEGANS WAKE',
    });

    pageMap.set(2, {
      href: 'page_8.html',
      text: '[Page 2: Frontispiece / Facing Page: Blank]',
    });

    // 2. Standard text starting at page 3 (page_17.html)
    const spine = archive.getSpine();
    const p17Idx = spine.findIndex((s: string) => s.includes('page_17.html'));
    const startIdx = p17Idx >= 0 ? p17Idx : 0;
    const textPages: Array<{ href: string; text: string; explicitNum?: number }> = [];

    for (let i = startIdx; i < spine.length; i++) {
      const href = spine[i];
      try {
        const textContent = await archive.getText(href);

        if (
          textContent.length < 300 ||
          textContent.includes('only 0.00% accurate') ||
          textContent.includes('only 9.00% accurate') ||
          textContent.includes('only 10.00% accurate')
        ) {
          continue;
        }

        // Extract the full page text from every paragraph, not just the
        // first bare <p>: later paragraphs were unsearchable and unrendered,
        // and pages using <p class="..."> were skipped entirely.
        const rawP = extractPageText(textContent);
        if (rawP.length < 100) continue;

        const endMatch = rawP.match(/\b([3-9]|[1-5][0-9]{2}|6[0-2][0-9])\s*$/);
        const explicitNum = endMatch ? parseInt(endMatch[1], 10) : undefined;

        textPages.push({ href, text: rawP, explicitNum });
      } catch {
        continue;
      }
    }

    let curr = 3;
    for (const item of textPages) {
      if (item.explicitNum !== undefined && Math.abs(item.explicitNum - curr) <= 4) {
        curr = item.explicitNum;
      }

      if (curr > 628) break;

      pageMap.set(curr, {
        href: item.href,
        text: item.text,
      });

      curr++;
    }

    return pageMap;
  }

  public getBookAndChapter(page: number): { book: number; chapter: number } {
    if (page >= 1 && page <= 29) return { book: 1, chapter: 1 };
    if (page >= 30 && page <= 47) return { book: 1, chapter: 2 };
    if (page >= 48 && page <= 74) return { book: 1, chapter: 3 };
    if (page >= 75 && page <= 103) return { book: 1, chapter: 4 };
    if (page >= 104 && page <= 125) return { book: 1, chapter: 5 };
    if (page >= 126 && page <= 168) return { book: 1, chapter: 6 };
    if (page >= 169 && page <= 195) return { book: 1, chapter: 7 };
    if (page >= 196 && page <= 216) return { book: 1, chapter: 8 };

    if (page >= 217 && page <= 259) return { book: 2, chapter: 1 };
    if (page >= 260 && page <= 308) return { book: 2, chapter: 2 };
    if (page >= 309 && page <= 382) return { book: 2, chapter: 3 };
    if (page >= 383 && page <= 399) return { book: 2, chapter: 4 };

    if (page >= 400 && page <= 428) return { book: 3, chapter: 1 };
    if (page >= 429 && page <= 473) return { book: 3, chapter: 2 };
    if (page >= 474 && page <= 554) return { book: 3, chapter: 3 };
    if (page >= 555 && page <= 590) return { book: 3, chapter: 4 };

    return { book: 4, chapter: 1 };
  }
}

/**
 * Specialized Joycean Page Mapper for Ulysses (1922 Shakespeare & Co. / Standard Ebooks edition).
 * Maps spine entries or pagination to 18 episodes across 3 parts.
 */
export class UlyssesEpisodeMapper implements EpubPageMapper {
  public readonly name = 'joycean-ulysses';

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();

    // 1. Check if archive is Internet Archive 1922 scan format (starts at page_25.html)
    const p25Idx = spine.findIndex((s: string) => s.includes('page_25.html'));
    if (p25Idx >= 0) {
      let bookPage = 1;
      for (let i = p25Idx; i < spine.length && bookPage <= 732; i++) {
        const href = spine[i];
        try {
          const text = await archive.getText(href);
          pageMap.set(bookPage++, { href, text: text.trim() });
        } catch {
          continue;
        }
      }
      if (pageMap.size > 0) return pageMap;
    }

    // 2. Generic fallback: filter boilerplate and map spine items sequentially
    let pageNum = 1;
    for (const href of spine) {
      try {
        const text = await archive.getText(href);
        if (text.length > 200 && !href.includes('toc') && !href.includes('colophon')) {
          pageMap.set(pageNum++, { href, text: text.trim() });
        }
      } catch {
        continue;
      }
    }

    if (pageMap.size === 0) {
      pageNum = 1;
      for (const href of spine) {
        try {
          const text = await archive.getText(href);
          pageMap.set(pageNum++, { href, text: text.trim() });
        } catch {
          continue;
        }
      }
    }

    return pageMap;
  }

  public getEpisodeInfo(page: number): { part: number; episode: number; title: string } {
    const episodes = [
      { part: 1, episode: 1, title: 'Telemachus', startPage: 1, endPage: 27 },
      { part: 1, episode: 2, title: 'Nestor', startPage: 28, endPage: 37 },
      { part: 1, episode: 3, title: 'Proteus', startPage: 38, endPage: 52 },
      { part: 2, episode: 4, title: 'Calypso', startPage: 53, endPage: 94 },
      { part: 2, episode: 5, title: 'Lotus Eaters', startPage: 95, endPage: 116 },
      { part: 2, episode: 6, title: 'Hades', startPage: 117, endPage: 152 },
      { part: 2, episode: 7, title: 'Aeolus', startPage: 153, endPage: 198 },
      { part: 2, episode: 8, title: 'Lestrygonians', startPage: 199, endPage: 242 },
      { part: 2, episode: 9, title: 'Scylla and Charybdis', startPage: 243, endPage: 282 },
      { part: 2, episode: 10, title: 'Wandering Rocks', startPage: 283, endPage: 328 },
      { part: 2, episode: 11, title: 'Sirens', startPage: 329, endPage: 372 },
      { part: 2, episode: 12, title: 'Cyclops', startPage: 373, endPage: 444 },
      { part: 2, episode: 13, title: 'Nausicaa', startPage: 445, endPage: 486 },
      { part: 2, episode: 14, title: 'Oxen of the Sun', startPage: 487, endPage: 538 },
      { part: 2, episode: 15, title: 'Circe', startPage: 539, endPage: 658 },
      { part: 3, episode: 16, title: 'Eumaeus', startPage: 659, endPage: 702 },
      { part: 3, episode: 17, title: 'Ithaca', startPage: 703, endPage: 720 },
      { part: 3, episode: 18, title: 'Penelope', startPage: 721, endPage: 732 },
    ];
    const match = episodes.find((ep) => page >= ep.startPage && page <= ep.endPage);
    if (match) return { part: match.part, episode: match.episode, title: match.title };
    return { part: 1, episode: 1, title: 'Telemachus' };
  }
}

export interface RegexPaginationMapperOptions {
  name?: string;
  /** Regex with first capture group representing the extracted page number */
  pagePattern?: RegExp;
  /** Skip href filter (e.g. toc, colophon, cover, titlepage) */
  skipFilter?: (href: string, text: string) => boolean;
  /** Minimum character length of extracted text to be considered a page */
  minTextLength?: number;
  /** Page number to start counting from if explicit numbers aren't found */
  startPage?: number;
  /** Max pages to extract */
  maxPages?: number;
  /** Strategy for unnumbered spine items: 'sequential' increments, 'skip' ignores */
  unmatchedStrategy?: 'sequential' | 'skip';
}

/**
 * Highly configurable pagination mapper using regular expressions.
 * Ideal for third-party works digitized with custom HTML tags, page break spans, or anchors.
 */
export class RegexPaginationMapper implements EpubPageMapper {
  public readonly name: string;
  private options: Required<RegexPaginationMapperOptions>;

  constructor(options: RegexPaginationMapperOptions = {}) {
    this.name = options.name || 'regex-pagination';
    this.options = {
      name: this.name,
      pagePattern: options.pagePattern || /\b(?:page|p\.?)\s*([0-9]{1,4})\b/i,
      skipFilter: options.skipFilter || ((href: string) => /toc|colophon|cover|titlepage/i.test(href)),
      minTextLength: options.minTextLength ?? 80,
      startPage: options.startPage ?? 1,
      maxPages: options.maxPages ?? 2000,
      unmatchedStrategy: options.unmatchedStrategy ?? 'sequential',
    };
  }

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();
    let currentSeqPage = this.options.startPage;

    for (const href of spine) {
      try {
        const text = await archive.getText(href);
        const trimmed = text.trim();
        if (trimmed.length < this.options.minTextLength) continue;
        if (this.options.skipFilter(href, trimmed)) continue;

        let targetPage: number | null = null;
        const match = trimmed.match(this.options.pagePattern);
        if (match && match[1]) {
          const parsed = parseInt(match[1], 10);
          if (!isNaN(parsed) && parsed > 0 && parsed <= this.options.maxPages) {
            targetPage = parsed;
          }
        }

        if (targetPage === null) {
          if (this.options.unmatchedStrategy === 'sequential') {
            targetPage = currentSeqPage;
          } else {
            continue;
          }
        }

        if (targetPage > this.options.maxPages) break;
        pageMap.set(targetPage, { href, text: trimmed });
        currentSeqPage = targetPage + 1;
      } catch {
        continue;
      }
    }

    return pageMap;
  }
}

export interface CustomOffsetMapperOptions {
  name?: string;
  startSpineIndex: number;
  endSpineIndex?: number;
  startPage?: number;
  maxPages?: number;
  minTextLength?: number;
}

/**
 * Maps a slice of spine items directly by index offset.
 */
export class CustomOffsetMapper implements EpubPageMapper {
  public readonly name: string;
  private options: CustomOffsetMapperOptions;

  constructor(options: CustomOffsetMapperOptions) {
    this.name = options.name || 'custom-offset';
    this.options = {
      startPage: 1,
      maxPages: 2000,
      minTextLength: 50,
      ...options,
    };
  }

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();
    const startIndex = Math.max(0, this.options.startSpineIndex);
    const endIndex =
      this.options.endSpineIndex !== undefined
        ? Math.min(spine.length, this.options.endSpineIndex)
        : spine.length;

    let currPage = this.options.startPage ?? 1;
    for (let i = startIndex; i < endIndex && currPage <= (this.options.maxPages ?? 2000); i++) {
      const href = spine[i];
      try {
        const text = await archive.getText(href);
        const trimmed = text.trim();
        if (trimmed.length < (this.options.minTextLength ?? 50)) continue;
        pageMap.set(currPage++, { href, text: trimmed });
      } catch {
        continue;
      }
    }

    return pageMap;
  }
}

/**
 * Page Mapper for William Gibson's Neuromancer (1984).
 * Parses exact page anchors (<a id="p(\d+)">) from Calibre/EPUB spine documents.
 */
export class NeuromancerPageMapper implements EpubPageMapper {
  public readonly name = 'neuromancer-anchor';

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();

    for (const href of spine) {
      try {
        const rawHtml = await archive.getText(href);
        if (!rawHtml || !rawHtml.includes('id="p')) continue;

        // Split HTML by page anchors: <a id="p<PAGE>"></a>
        const chunks = rawHtml.split(/<a\s+id=["']p(\d+)["'][^>]*><\/a>/i);
        // chunks[0] is preamble before first anchor
        // chunks[1] = pageNum, chunks[2] = page text, chunks[3] = next pageNum...
        for (let i = 1; i < chunks.length; i += 2) {
          const pageNum = parseInt(chunks[i], 10);
          const chunkHtml = chunks[i + 1] || '';
          const cleanText = chunkHtml
            .replace(/<[^>]+>/g, ' ')
            .replace(/&nbsp;/g, ' ')
            .replace(/&quot;/g, '"')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')  // &amp; last: avoid double-decode
            .replace(/\s+/g, ' ')
            .trim();

          if (!isNaN(pageNum) && pageNum > 0 && pageNum <= 320) {
            pageMap.set(pageNum, {
              href,
              text: cleanText,
            });
          }
        }
      } catch {
        continue;
      }
    }

    return pageMap;
  }
}

/**
 * Page Mapper for Dante's Inferno (Longfellow translation).
 * Canto = page unit (1-34): split combined spine text on canto headings
 * when present, else map substantial spine items sequentially.
 */
export class InfernoCantoMapper implements EpubPageMapper {
  public readonly name: string;
  private readonly cantos: number;
  constructor(cantos = 34, name = 'inferno-canto') {
    this.cantos = cantos;
    this.name = name;
  }

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();
    const items: Array<{ href: string; text: string }> = [];
    for (const href of spine) {
      if (/toc|colophon|cover/i.test(href)) continue;
      try {
        const rawHtml = await archive.getText(href);
        const text = rawHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (text.length > 200) items.push({ href, text });
      } catch { continue; }
    }
    // Primary: one spine document per canto, identified by its heading.
    // Splitting the combined stripped text also split on the Contents
    // summaries in the front matter, shifting every canto by two.
    for (const href of spine) {
      if (/toc|colophon|cover/i.test(href)) continue;
      try {
        const rawHtml = await archive.getText(href);
        const canto = cantoNumberFromHeadings(rawHtml);
        if (!(canto >= 1 && canto <= this.cantos)) continue;
        const verseLines = extractVerseLines(rawHtml);
        if (verseLines.length >= 50) {
          pageMap.set(canto, { href, text: verseLines.join('\n') });
        }
      } catch { continue; }
    }
    if (pageMap.size >= Math.ceil(this.cantos * 0.85)) return pageMap;
    pageMap.clear();
    const combined = items.map((i) => i.text).join(' ');
    const parts = combined.split(/\bCanto\s+(?:I{1,3}|IV|V|VI{1,3}|IX|X{1,3}(?:I{1,3}|IV|V|VI{1,3}|IX)?)\b/i)
      .map((t) => t.trim()).filter((t) => t.length > 200);
    if (parts.length >= Math.ceil(this.cantos * 0.85)) {
      parts.slice(0, this.cantos).forEach((text, idx) => pageMap.set(idx + 1, { href: items[0]?.href || '', text }));
    } else {
      items.slice(0, this.cantos).forEach((item, idx) => pageMap.set(idx + 1, { href: item.href, text: item.text }));
    }
    return pageMap;
  }
}

/**
 * Titled chapter lists for the chapter-unit Sprawl works. These mirror
 * the divisions in @winnegans/core's works registry (this package is
 * zero-dependency, so the titles are duplicated here; a test asserts
 * the two lists agree). Note the repeated titles (Count Zero ch. 17/36
 * "The Squirrel Wood"; Mona Lisa Overdrive ch. 29/32 "Winter Journey",
 * ch. 35/38 "The Factory War") — heading matching is therefore
 * sequence-aware, never title-only.
 */
export const COUNT_ZERO_CHAPTER_TITLES: string[] = [
  "Smooth-Running Gun", "Marly", "Bobby Pulls a Wilson", "Clocking In",
  "The Job", "Barrytown", "The Mall", "Paris",
  "Up the Projects", "Alain", "On Site", "Café Blanc",
  "With Both Hands", "Night Flight", "Box", "Legba",
  "The Squirrel Wood", "Names of the Dead", "Hypermart", "Orly Flight",
  "Highway Time", "Jammer's", "Closer", "Run Straight Down",
  "Kasual/Gothick", "The Wig", "Stations of the Breath", "Jaylene Slide",
  "Boxmaker", "Hired Man", "Voices", "Count Zero",
  "Wrack and Whirl", "A Chain 'Bout Nine Miles Long", "Tally Isham", "The Squirrel Wood",
];

export const MONA_LISA_OVERDRIVE_CHAPTER_TITLES: string[] = [
  "The Smoke", "Kid Afrika", "Malibu", "Squat",
  "Portobello", "Morning Light", "No There, There", "Texas Radio",
  "Underground", "The Shape", "Down on the Drag", "Antarctica Starts Here",
  "Catwalk", "Toys", "The Silver Walks", "Filament in Strata",
  "Jump City", "Jail-Time", "Under the Knife", "Hilton Swift",
  "The Aleph", "Ghosts and Empties", "Mirror Mirror", "In a Lonely Place",
  "Back East", "Kuromaku", "Bad Lady", "Company",
  "Winter Journey", "The Rip", "3Jane", "Winter Journey",
  "Star", "Margate Road", "The Factory War", "Soul-Catcher",
  "Cranes", "The Factory War", "Too Much", "Pink Satin",
  "Mr. Yanaka", "Factory Floor", "Judge", "Red Leather",
  "Smooth Stone Beyond",
];

/** Normalize a heading/title for comparison: case, accents, punctuation
 * and a leading chapter number ("1", "Chapter 1:", "1.") are ignored. */
export function normalizeChapterHeading(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&amp;/g, '&')
    .replace(/^(?:chapter\s+)?\d{1,3}\s*[.:\-\u2013\u2014]?\s+/, '')
    .replace(/^chapter\s+[ivxl]+\s*[.:\-\u2013\u2014]?\s+/, '')
    .replace(/^[ivxl]+\s*[.:\-\u2013\u2014·]\s+/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function headingTexts(html: string): string[] {
  const headings = html.match(/<(?:title|h1|h2|h3)\b[^>]*>[\s\S]*?<\/(?:title|h1|h2|h3)>/gi) || [];
  return headings.map((h) =>
    h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  ).filter(Boolean);
}

/** Paragraph text of a chapter segment, one paragraph per line. */
function extractParagraphLines(html: string): string[] {
  const lines: string[] = [];
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const text = m[1]
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&quot;/g, '"')
      .replace(/&#0?39;|&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')  // &amp; last: avoid double-decode
      .replace(/\s+/g, ' ')
      .trim();
    if (text) lines.push(text);
  }
  return lines;
}

/**
 * Page mapper for chapter-unit works with titled chapters (Count Zero,
 * Mona Lisa Overdrive): chapter = page unit. Generalizes the Inferno
 * canto heading split: spine documents (or heading-delimited segments
 * within one large document) are matched to chapters by their titled
 * headings, in reading order, so repeated titles land on successive
 * chapters. Front/back matter with no chapter heading is skipped.
 * Falls back to sequential substantial spine items when headings do
 * not identify most chapters (e.g. untitled chapter breaks).
 */
export class TitledChapterMapper implements EpubPageMapper {
  public readonly name: string;
  private readonly titles: string[];
  private readonly normalizedTitles: string[];

  constructor(titles: string[], name = 'titled-chapter') {
    this.titles = titles;
    this.normalizedTitles = titles.map(normalizeChapterHeading);
    this.name = name;
  }

  /**
   * Earliest unassigned chapter whose title matches a heading, or 0.
   * Sequence guard: a match far ahead of the next unassigned chapter
   * is rejected — a title page headed "Count Zero" must not steal
   * chapter 32 ("Count Zero") before chapter 1 is seen. A small slack
   * tolerates a few unheaded chapters in a row.
   */
  private matchChapter(headings: string[], assigned: Set<number>): number {
    let nextUnassigned = 1;
    while (assigned.has(nextUnassigned)) nextUnassigned++;
    const normalized = headings.map(normalizeChapterHeading).filter(Boolean);
    for (const heading of normalized) {
      for (let i = 0; i < this.normalizedTitles.length; i++) {
        if (assigned.has(i + 1)) continue;
        const title = this.normalizedTitles[i];
        if (heading === title || heading.endsWith(' ' + title)) {
          if (i + 1 <= nextUnassigned + 3) return i + 1;
          break;
        }
      }
    }
    return 0;
  }

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const spine = archive.getSpine();
    const items: Array<{ href: string; text: string }> = [];
    const assigned = new Set<number>();

    for (const href of spine) {
      if (/toc|colophon|cover|nav|titlepage|title-page|frontmatter|front-matter/i.test(href)) continue;
      let rawHtml: string;
      try {
        rawHtml = await archive.getText(href);
      } catch { continue; }
      if (!rawHtml) continue;
      const docText = extractPageText(rawHtml);
      if (docText.length > 200) items.push({ href, text: docText });

      // Split the document on h1-h3 headings: one segment per chapter
      // when several chapters share a spine document, one segment for
      // the usual one-chapter-per-document layout. A bare chapter
      // number heading ("1") followed by the title heading ("THE
      // SMOKE") yields an empty first segment, which is skipped, and
      // the title segment carries the chapter.
      const segments = rawHtml.split(/(?=<h[1-3]\b)/i);
      for (const segment of segments) {
        const chapter = this.matchChapter(headingTexts(segment), assigned);
        if (!chapter) continue;
        const lines = extractParagraphLines(segment);
        const text = lines.length > 0 ? lines.join('\n') : extractPageText(segment);
        if (text.length < 50) continue;
        assigned.add(chapter);
        pageMap.set(chapter, { href, text });
      }
    }

    if (pageMap.size >= Math.ceil(this.titles.length * 0.6)) return pageMap;
    pageMap.clear();
    items.slice(0, this.titles.length).forEach((item, idx) => {
      pageMap.set(idx + 1, { href: item.href, text: item.text });
    });
    return pageMap;
  }
}

export class CountZeroChapterMapper extends TitledChapterMapper {
  constructor() {
    super(COUNT_ZERO_CHAPTER_TITLES, 'count-zero-chapter');
  }
}

export class MonaLisaOverdriveChapterMapper extends TitledChapterMapper {
  constructor() {
    super(MONA_LISA_OVERDRIVE_CHAPTER_TITLES, 'mona-lisa-overdrive-chapter');
  }
}


/**
 * Titled unit lists for the v4.0.0/v5.0.0 titled-chapter works (Bridge and
 * Blue Ant trilogies, Book of the New Sun + Urth, Tolkien). Mirror the core registry divisions; a test
 * asserts agreement. Roman-numeral prefixes are stripped here and by
 * normalizeChapterHeading, so "XIII · The Claw of the Conciliator" and
 * "The Claw of the Conciliator" both match.
 */
export const WORK_UNIT_TITLES: Record<string, string[]> = {
  "virtual-light": [
    "The luminous flesh of giants",
    "Cruising with gunhead",
    "Not a nice party",
    "Career opportunities",
    "Hay problemas",
    "The bridge",
    "See you do okay",
    "Morning after",
    "When diplomacy fails",
    "The modern dance",
    "Pulling tags",
    "Eye movement",
    "Tweaking",
    "Loveless",
    "In 1015",
    "Sunflower",
    "The trap",
    "Capacitor",
    "Superball",
    "The big empty",
    "Cognitive dissidents",
    "Rub-a-dub",
    "Gone and done it",
    "Song of the central pier",
    "Without a paddle",
    "Colored people",
    "After the storm",
    "RV",
    "Dead mall",
    "Carnival of souls",
    "Driver side",
    "Fallonville",
    "Notebook",
    "Punching out of paradise",
    "The republic of desire",
    "Notebook (z)",
    "Century city",
    "Miracle mile",
    "Celebration on a gray day"
  ],
  "idoru": [
    "Death Cube K",
    "Lo Rez Skyline",
    "Almost a civilian",
    "Venice Decompressed",
    "Nodal Points",
    "DESH",
    "The Wet, Warm Life in Alison Shires",
    "Narita",
    "Out of Control",
    "Whiskey Clone",
    "Collapse of New Buildings",
    "Mitsuko",
    "Character Recognition",
    "Tokyo Chapter",
    "Akihabara",
    "Zona",
    "The Walls of Fame",
    "The Otaku",
    "Arleigh",
    "Monkey Boxing",
    "Standover Man",
    "Gomi Boy",
    "Here at the Western World",
    "Hotel Di",
    "The Idoru",
    "Hak Nam",
    "That Physical Thing",
    "A Matter of Credit",
    "Her Bad Side",
    "The Etruscan",
    "The Way Things Work",
    "The Uninvited",
    "Topology",
    "Casino",
    "The Testbed of Futurity",
    "Maryalice",
    "Work Experience",
    "Star",
    "Trans",
    "The Business",
    "Candlelight and Tears",
    "Checking Out",
    "Toecutter's Breakfast",
    "La Purissima",
    "Lucky",
    "Fables of the Reconstruction"
  ],
  "all-tomorrows-parties": [
    "CARDBOARD CITY",
    "LUCKY DRAGON",
    "DEEP IN",
    "FORMAL ABSENCES OF PRECIOUS THINGS",
    "MARIACHI STATIC",
    "SILENCIO",
    "SHAREHOUSE",
    "THE HOLE",
    "SWEEP SECOND",
    "AMERICAN ACROPOLIS",
    "OTHER GUY",
    "EL PRIMERO",
    "SECONDHAND DAYLIGHT",
    "BREAKFAST, COOKING",
    "BACK UP HERE",
    "SUB-ROUTINES",
    "ZODIAC",
    "SELWYN TONG",
    "INTERSTITIAL",
    "BOOMZILLA",
    "PARAGON ASIA",
    "VEXED",
    "RUSSIAN HILL",
    "TWO LIGHTS ON BEHIND",
    "SUIT",
    "BAD SECTOR",
    "BED-AND-BREAKFAST",
    "FOLSOM STREET",
    "VICIOUS CYCLE",
    "ANOTHER ONE",
    "VIEW FROM A HELLWARD STANCHION",
    "LOWER COMPANIONS",
    "DURIUS",
    "MARKET DISCONTINUITIES",
    "ON AUTOMATIC",
    "FAMOUS ASPECT",
    "A LITTLE SHIT MONEY",
    "VINCENT BLACK LIGHTNING",
    "PANOPTICON",
    "YELLOW RIBBON",
    "TRANSAM",
    "RED GHOSTS OF EUROPEAN TIME",
    "LIBIA & PACO",
    "JUST WHEN YOU THINK",
    "JACK MOVE",
    "PINE BOX",
    "SAI SHING ROAD",
    "IN THE MOMENT",
    "RADON SHADOW",
    "'MORE TROUBLE'",
    "THE REASON OF LIFE",
    "MY BOYFRIEND'S BACK",
    "(YOU KNOW I CAN'T LET YOU) SLIDE THROUGH MY HANDS",
    "SOME THINGS NEVER HAPPEN",
    "BRIGHT YOUNG THINGS",
    "KOMBINAT PIECE",
    "EYE",
    "SMALL BLUE ABSENCE",
    "THE BIRDS ARE ON FIRE",
    "RATS KNOW",
    "FUTUREMATIC",
    "LOS PROJECTOS",
    "FUNICULAR",
    "TAG",
    "OPEN AIR",
    "BULKLIFT",
    "SILVER CASTLE",
    "THE ABSOLUTE AT LARGE",
    "EVERYTHING TAKES FOREVER",
    "COURTESY CALL",
    "YAMAZAKI",
    "FONTAINE",
    "SILENCIO"
  ],
  "shadow-of-the-torturer": [
    "Resurrection and Death",
    "Severian",
    "The Autarch's Face",
    "Triskele",
    "The Picture-Cleaner and Others",
    "The Master of the Curators",
    "The Traitress",
    "The Conversationalist",
    "The House Azure",
    "The Last Year",
    "The Feast",
    "The Traitor",
    "The Lictor of Thrax",
    "Terminus Est",
    "Baldanders",
    "The Rag Shop",
    "The Challenge",
    "The Destruction of the Altar",
    "The Botanic Gardens",
    "Father Inire's Mirrors",
    "The Hut in the Jungle",
    "Dorcas",
    "Hildegrin",
    "The Flower of Dissolution",
    "The Inn of Lost Loves",
    "Sennet",
    "Is He Dead?",
    "Carnifex",
    "Agilus",
    "Night",
    "The Shadow of the Torturer",
    "The Play",
    "Five Legs",
    "Morning",
    "Hethor"
  ],
  "claw-of-the-conciliator": [
    "The Village of Saltus",
    "The Man in the Dark",
    "The Showman's Tent",
    "The Bouquet",
    "The Bourne",
    "Blue Light",
    "The Assassins",
    "The Cultellarii",
    "The Liege of Leaves",
    "Thea",
    "Thecla",
    "The Notules",
    "The Claw of the Conciliator",
    "The Antechamber",
    "Fool's Fire",
    "Jonas",
    "The Tale of the Student and His Son",
    "Mirrors",
    "Closets",
    "Pictures",
    "Hydromancy",
    "Personifications",
    "Jolenta",
    "Dr. Talos's Play: Eschatology and Genesis",
    "The Attack on the Hierodules",
    "Parting",
    "Toward Thrax",
    "The Odalisque of Abaia",
    "The Herdsmen",
    "The Badger Again",
    "The Cleansing"
  ],
  "sword-of-the-lictor": [
    "Master of the House of Chains",
    "Upon the Cataract",
    "Outside the Jacal",
    "In the Bartizan of the Vincula",
    "Cyriaca",
    "The Library of the Citadel",
    "Attractions",
    "Upon the Cliff",
    "The Salamander",
    "Lead",
    "The Hand of the Past",
    "Following the Flood",
    "Into the Mountains",
    "The Widow's House",
    "He Is Ahead of You!",
    "The Alzabo",
    "The Sword of the Lictor",
    "Severian and Severian",
    "The Tale of the Boy Called Frog",
    "The Circle of the Sorcerers",
    "The Duel of Magic",
    "The Skirts of the Mountain",
    "The Cursed Town",
    "The Corpse",
    "Typhon and Piaton",
    "The Eyes of the World",
    "On High Paths",
    "The Hetman's Dinner",
    "The Hetman's Boat",
    "Natrium",
    "The People of the Lake",
    "To the Castle",
    "Ossipago, Barbatus, and Famulimus",
    "Masks",
    "The Signal",
    "The Fight in the Bailey",
    "Terminus Est",
    "The Claw"
  ],
  "citadel-of-the-autarch": [
    "The Dead Soldier",
    "The Living Soldier",
    "Through Dust",
    "Fever",
    "The Lazaret",
    "Miles, Foila, Melito, and Hallvard",
    "Hallvard's Story—The Two Sealers",
    "The Pelerine",
    "Melito's Story—The Cock, the Angel, and the Eagle",
    "Ava",
    "Loyal to the Group of Seventeen's Story—The Just Man",
    "Winnoc",
    "Foila's Story—The Armiger's Daughter",
    "Mannea",
    "The Last House",
    "The Anchorite",
    "Ragnarok—The Final Winter",
    "Foila's Request",
    "Guasacht",
    "Patrol",
    "Deployment",
    "Battle",
    "The Pelagic Argosy Sights Land",
    "The Flier",
    "The Mercy of Agia",
    "Above the Jungle",
    "Before Vodalus",
    "On the March",
    "Autarch of the Commonwealth",
    "The Corridors of Time",
    "The Sand Garden",
    "The Samru",
    "The Citadel of the Autarch",
    "The Key to the Universe",
    "Father Inire's Letter",
    "Of Bad Gold and Burning",
    "Across the River Again",
    "Resurrection"
  ],
  "pattern-recognition": [
    "THE WEBSITE OF DREADFUL NIGHT",
    "BITCH",
    "THE ATTACHMENT",
    "MATH GRENADES",
    "WHAT THEY DESERVE",
    "THE MATCH FACTORY",
    "THE PROPOSITION",
    "WATERMARK",
    "TRANS",
    "JACK MOVES, JANE FACES",
    "BOONE CHU",
    "APOPHENIA",
    "LITTLE BOAT",
    "THE GAIJIN FACE OF BIKKLE",
    "SINGULARITY",
    "GOING MOBILE",
    "MAKING MAYHEM",
    "HONGO",
    "INTO THE MYSTIC",
    "UBER-BONES",
    "THE DEAD REMEMBER",
    "TARN",
    "DICKHEADS",
    "CYPRUS",
    "SIGIL",
    "SIGINT",
    "THE SHAPE OF THE ENTHUSIAST",
    "WITHIN THE MEANING",
    "PROTOCOL",
    ".RU",
    "THE PROTOTYPE",
    "PARTICIPATION MYSTIQUE",
    "BOT",
    "ZAMOSKVARECH",
    "KDOEMN",
    "THE DIG",
    "KINO",
    "PUPPENKOPF",
    "RED DUST",
    "THE DREAM ACADEMY",
    "A TOAST TO MR. POLLARD",
    "HIS MISSINGNESS",
    "MAIL"
  ],
  "spook-country": [
    "WHITE LEGO",
    "ANTS IN THE WATER",
    "VOLAPUK",
    "INTO THE LOCATIVE",
    "TWO KINDS OF EMPTY",
    "RIZE",
    "BUENOS AIRES",
    "CREEPING HER OUT",
    "A COLD CIVIL WAR",
    "NEW DEVONIAN",
    "BOBBYLAND",
    "THE SOURCE",
    "BOXES",
    "JUANA",
    "SPIV",
    "KNOWN EXITS",
    "PIRATES AND TEAMS",
    "ELEGGUA'S WINDOW",
    "FISH",
    "TULPA",
    "SALT OF SOFIA",
    "DRUM AND BASS",
    "TWO MOORS",
    "POPPIES",
    "SUNSET PARK",
    "GRAY'S PAPAYA",
    "THE INTERNATIONAL CURRENCY OF BAD SHIT",
    "BROTHERMAN",
    "INSULATION",
    "FOOTPRINT",
    "PURO",
    "MR. SIPPEE",
    "COUNTERPANE",
    "SPOOK COUNTRY",
    "GUERREROS",
    "SPECTACLES, TESTICLES, WALLET, AND WATCH",
    "FREERUNNERS",
    "TUBAL",
    "TOOLMAKER",
    "DANCING",
    "HOUDINI",
    "GOING AWAY",
    "PONG",
    "EXIT STRATEGY",
    "BREAKBULK",
    "VIP",
    "N STREET",
    "MONTAUK",
    "ROTCH",
    "WHISPERING GALLERY",
    "CESSNA",
    "SCHOOL CLOTHES",
    "TO GIVE THEM THE PLEASURE",
    "ICE",
    "PHANTOM GUN SYNDROME",
    "HENRY AND RICHARD",
    "POPCORN",
    "ALPHABET TALK",
    "BLACK ZODIAC",
    "ROLLING THE CODES",
    "THE PELICAN CASE",
    "SISTER",
    "SURVIVAL, EVASION, RESISTANCE, AND ESCAPE",
    "GLOCKING",
    "EAST VAN HALEN",
    "PING",
    "WARDRIVING",
    "SNAP",
    "MAGNETS",
    "PHO",
    "HARD TO BE ONE",
    "EVENT HORIZON",
    "SPECIAL FORCES",
    "AS DIRECTED",
    "HEY, BUDDY",
    "LOCATION SHOOT",
    "SLACK ROPE",
    "THEIR DIFFERENT DRUMMER",
    "ARTIST AND REPERTOIRE",
    "MONGOLIAN DEATH WORM",
    "IN BETWEEN EVERYTHING",
    "BEENIE'S",
    "STRATHCONA",
    "THE MAN WHO SHOT WALT DISNEY"
  ],
  "zero-history": [
    "Cabinet",
    "Edge City",
    "Slut's Wool",
    "Paradoxical Antagonist",
    "Thin on the Ground",
    "After the Gyratory",
    "A Herf Gun in Frith Street",
    "Curettage",
    "Fuckstick",
    "Eigenblich",
    "Unpacking",
    "Compliance Tool",
    "Muskrat",
    "Yellow Helmet",
    "The Drop",
    "Honor Bar",
    "Homunculi",
    "140",
    "Presences",
    "Augmented",
    "Minus One",
    "Foley",
    "Meredith",
    "Hunch",
    "Tinfoil",
    "Mother Russia",
    "Japanese Baseball",
    "White Pear Tea",
    "Shiver",
    "Sighting",
    "Secret Machineries",
    "Post-Acute",
    "Burj",
    "The Order Flow",
    "Dongle",
    "Vinegar and Brown Paper",
    "Ajay",
    "Getting Hotter",
    "The Number",
    "Enigma Rotors",
    "Gear-Queer",
    "Elvis, Graceland",
    "Ichinomiya",
    "The Verbals",
    "Shrapnel, Supersonic",
    "Tortoiseshell and Pinstripes",
    "In the Cuisinart Atrium",
    "Shotgun",
    "Great Marlborough",
    "Bank-Monument",
    "Someone",
    "The Matter in Greater Detail",
    "Cricket",
    "Air Glow",
    "Mr. Wilson",
    "Always is Genius",
    "Something off the Shelf",
    "Douche Baggage",
    "The Art of the Thing",
    "Ray",
    "Facial Recognition",
    "Walking",
    "Curly Stays, Slow Food",
    "Threat Management",
    "Leopard Skin in Miniature",
    "Zip",
    "A Crushed Mouse",
    "Hand-Eye",
    "The Gifting Suite",
    "Dazzle",
    "The Ugly T-Shirt",
    "Smithfield",
    "The Patchwork Boyfriend",
    "Map, Territory",
    "Down the Darknets",
    "Gone-Away Girl",
    "Green Screen",
    "El Lissitzky",
    "Dungeon Master",
    "Figures in a Landscape",
    "On Site",
    "London Eye",
    "Please Go",
    "New One",
    "To Get a Handle on it",
    "Doilies",
    "The Other Side"
  ],
  "urth-of-the-new-sun": [
    "The Mainmast",
    "The Fifth Sailor",
    "The Cabin",
    "The Citizens of the Sails",
    "The Hero and the Hierodules",
    "A Death and the Dark",
    "A Death in the Light",
    "The Empty Sleeve",
    "The Empty Air",
    "Interlude",
    "Skirmish",
    "The Semblance",
    "The Battles",
    "The End of the Universe",
    "Yesod",
    "The Epitome",
    "The Isle",
    "The Examination",
    "Silence",
    "The Coiled Room",
    "Tzadkiel",
    "Descent",
    "The Ship",
    "The Captain",
    "Passion and the Passageway",
    "Gunnie and Burgundofara",
    "The Return to Urth",
    "The Village Beside the Stream",
    "Among the Villagers",
    "Ceryx",
    "Zama",
    "To the Alcyone",
    "Aboard the Alcyone",
    "Saltus Again",
    "Nessus Again",
    "The Citadel Again",
    "The Book of the New Sun",
    "To the Tomb of the Monarch",
    "The Claw of the Conciliator Again",
    "The Brook Beyond Briah",
    "Severian from His Cenotaph",
    "Ding, Dong, Ding!",
    "The Evening Tide",
    "The Morning Tide",
    "The Boat",
    "The Runaway",
    "The Sunken City",
    "Old Lands and New",
    "Apu-Punchau",
    "Darkness in the House of Day",
    "The Urth of the New Sun"
  ],
  "the-silmarillion": [
    "Ainulindalë",
    "Valaquenta",
    "Of the Beginning of Days",
    "Of Aulë and Yavanna",
    "Of the Coming of the Elves and the Captivity of Melkor",
    "Of Thingol and Melian",
    "Of Eldamar and the Princes of the Eldalië",
    "Of Fëanor and the Unchaining of Melkor",
    "Of the Silmarils and the Unrest of the Noldor",
    "Of the Darkening of Valinor",
    "Of the Flight of the Noldor",
    "Of the Sindar",
    "Of the Sun and Moon and the Hiding of Valinor",
    "Of Men",
    "Of the Return of the Noldor",
    "Of Beleriand and Its Realms",
    "Of the Noldor in Beleriand",
    "Of Maeglin",
    "Of the Coming of Men into the West",
    "Of the Ruin of Beleriand and the Fall of Fingolfin",
    "Of Beren and Lúthien",
    "Of the Fifth Battle: Nirnaeth Arnoediad",
    "Of Túrin Turambar",
    "Of the Ruin of Doriath",
    "Of Tuor and the Fall of Gondolin",
    "Of the Voyage of Eärendil and the War of Wrath",
    "Akallabêth",
    "Of the Rings of Power and the Third Age"
  ],
  "fellowship-of-the-ring": [
    "A Long-expected Party",
    "The Shadow of the Past",
    "Three is Company",
    "A Short Cut to Mushrooms",
    "A Conspiracy Unmasked",
    "The Old Forest",
    "In the House of Tom Bombadil",
    "Fog on the Barrow-downs",
    "At the Sign of The Prancing Pony",
    "Strider",
    "A Knife in the Dark",
    "Flight to the Ford",
    "Many Meetings",
    "The Council of Elrond",
    "The Ring Goes South",
    "A Journey in the Dark",
    "The Bridge of Khazad-dûm",
    "Lothlórien",
    "The Mirror of Galadriel",
    "Farewell to Lórien",
    "The Great River",
    "The Breaking of the Fellowship"
  ],
  "the-two-towers": [
    "The Departure of Boromir",
    "The Riders of Rohan",
    "The Uruk-hai",
    "Treebeard",
    "The White Rider",
    "The King of the Golden Hall",
    "Helm's Deep",
    "The Road to Isengard",
    "Flotsam and Jetsam",
    "The Voice of Saruman",
    "The Palantír",
    "The Taming of Sméagol",
    "The Passage of the Marshes",
    "The Black Gate is Closed",
    "Of Herbs and Stewed Rabbit",
    "The Window on the West",
    "The Forbidden Pool",
    "Journey to the Cross-roads",
    "The Stairs of Cirith Ungol",
    "Shelob's Lair",
    "The Choices of Master Samwise"
  ],
  "return-of-the-king": [
    "Minas Tirith",
    "The Passing of the Grey Company",
    "The Muster of Rohan",
    "The Siege of Gondor",
    "The Ride of the Rohirrim",
    "The Battle of the Pelennor Fields",
    "The Pyre of Denethor",
    "The Houses of Healing",
    "The Last Debate",
    "The Black Gate Opens",
    "The Tower of Cirith Ungol",
    "The Land of Shadow",
    "Mount Doom",
    "The Field of Cormallen",
    "The Steward and the King",
    "Many Partings",
    "Homeward Bound",
    "The Scouring of the Shire",
    "The Grey Havens"
  ]
};

/** Split a spine document into heading/hr-delimited segments. */
function splitSegments(html: string): Array<{ heading: string; html: string; text: string }> {
  const parts = html.split(/(?=<h[1-3]\b)|<hr\b[^>]*\/?>/i);
  return parts.map((part) => {
    const headings = headingTexts(part);
    const lines = extractParagraphLines(part);
    return {
      heading: headings[0] || '',
      html: part,
      text: lines.length > 0 ? lines.join('\n') : extractPageText(part),
    };
  }).filter((s) => s.text.length > 0 || s.heading.length > 0);
}

const FRONT_MATTER_HEADING = /^(contents|table of contents|copyright|title page|dedication|acknowledg|about the author|also by|preface to|introduction to the|list of|colophon)/i;

export interface SequentialUnitMapperOptions {
  name: string;
  total: number;
  start?: number;
  minChars?: number;
  /** Only segments whose heading matches start a new unit; others append. */
  headingPattern?: RegExp;
  /** Part headings that reset the counter (validates part sizes). */
  partResets?: Array<{ pattern: RegExp; unit: number }>;
  /** Segment must carry an epigraph fingerprint (blockquote/cite) or be long. */
  epigraph?: boolean;
}

/**
 * Sequential unit mapper for works whose units are unnumbered/untitled
 * in the EPUB: Dune (48 epigraph chapters, part resets validate
 * 22/15/11), Infinite Jest (192 Carlisle sections separated by breaks;
 * endnotes after unit 192 are dropped), House of Leaves (39 units),
 * Gravity's Rainbow (73 episodes; part resets validate 21/8/32/12 —
 * episode separator squares may vanish in conversion, so hr/heading
 * segments plus part resets carry the count), Pale Fire (129 Kinbote
 * note segments headed by poem-line references).
 */
export class SequentialUnitMapper implements EpubPageMapper {
  public readonly name: string;
  private readonly opts: Required<Omit<SequentialUnitMapperOptions, 'headingPattern' | 'partResets'>> &
    Pick<SequentialUnitMapperOptions, 'headingPattern' | 'partResets'>;

  constructor(opts: SequentialUnitMapperOptions) {
    this.name = opts.name;
    this.opts = { start: 1, minChars: 50, epigraph: false, ...opts };
  }

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const { total, start, minChars, headingPattern, partResets, epigraph } = this.opts;
    let counter = start;
    let started = false;

    for (const href of archive.getSpine()) {
      if (/toc|colophon|cover|nav|titlepage|title-page/i.test(href)) continue;
      let rawHtml: string;
      try { rawHtml = await archive.getText(href); } catch { continue; }
      if (!rawHtml) continue;

      for (const seg of splitSegments(rawHtml)) {
        if (counter > start + total - 1) return pageMap;
        const heading = seg.heading.trim();

        const reset = partResets?.find((r) => r.pattern.test(heading));
        if (reset && heading.length < 80) {
          // Part heading: jump the counter (only forward, small slack).
          if (reset.unit >= counter - 2 && reset.unit > start) counter = reset.unit;
          started = true;
          if (seg.text.length < minChars) continue;
        }

        if (!started) {
          if (FRONT_MATTER_HEADING.test(heading)) continue;
          if (headingPattern && !headingPattern.test(heading)) continue;
          if (seg.text.length < minChars) continue;
          started = true;
        } else if (headingPattern && !headingPattern.test(heading)) {
          // Continuation of the previous unit.
          const prev = pageMap.get(counter - 1);
          if (prev && seg.text.length >= 20) prev.text += '\n' + seg.text;
          continue;
        }

        if (epigraph && seg.text.length < 400 &&
            !/<blockquote|<cite|epigraph/i.test(seg.html) && pageMap.size > 0) {
          const prev = pageMap.get(counter - 1);
          if (prev) { prev.text += '\n' + seg.text; continue; }
        }
        if (seg.text.length < minChars && !headingPattern) continue;
        pageMap.set(counter, { href, text: seg.text });
        counter++;
      }
    }
    return pageMap;
  }
}

const SPELLED: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14,
  fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  twenty: 20, thirty: 30,
};

/** Parse "Chapter Twenty-One" / "CHAPTER 21" / "Twenty-One" to a number. */
export function parseSpelledChapter(heading: string): number {
  const h = heading.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').trim();
  const digit = h.match(/^(?:chapter\s+)?(\d{1,3})$/);
  if (digit) return parseInt(digit[1], 10);
  const m = h.match(/^(?:chapter\s+)?([a-z]+)(?:[\s-]([a-z]+))?$/);
  if (!m) return NaN;
  const tens = SPELLED[m[1]];
  if (tens === undefined) return NaN;
  if (m[2]) {
    const ones = SPELLED[m[2]];
    if (ones === undefined || ones >= 10 || tens < 20) return NaN;
    return tens + ones;
  }
  return tens;
}

export interface NumberedUnitMapperOptions {
  name: string;
  min: number;
  max: number;
  verse?: boolean;
  parseHeading: (heading: string) => number;
}

/**
 * Numbered-heading mapper for Gutenberg splits and spelled-number
 * chapters: Odyssey (BOOK I-XXIV, paragraph lines), Moby-Dick
 * (ETYMOLOGY = unit 0, CHAPTER 1-135, EPILOGUE = 136), Waste Land
 * (sections I-V, verse lines), Canticle (spelled-number chapters
 * 1-30 across Fiat Homo/Lux/Voluntas Tua). Segments whose heading
 * parses to a unit start that unit; others append to the current one.
 * Falls back to sequential substantial segments if headings identify
 * fewer than 60% of units.
 */
export class NumberedUnitMapper implements EpubPageMapper {
  public readonly name: string;
  private readonly opts: NumberedUnitMapperOptions;
  constructor(opts: NumberedUnitMapperOptions) {
    this.name = opts.name;
    this.opts = opts;
  }

  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    const items: Array<{ href: string; text: string }> = [];
    let current = NaN;

    for (const href of archive.getSpine()) {
      if (/toc|colophon|cover|nav|titlepage|title-page/i.test(href)) continue;
      let rawHtml: string;
      try { rawHtml = await archive.getText(href); } catch { continue; }
      if (!rawHtml) continue;
      const docText = extractPageText(rawHtml);
      if (docText.length > 200) items.push({ href, text: docText });

      for (const seg of splitSegments(rawHtml)) {
        const unit = this.opts.parseHeading(seg.heading.trim());
        const lines = this.opts.verse ? extractVerseLines(seg.html) : extractParagraphLines(seg.html);
        const text = lines.length > 0 ? lines.join('\n') : seg.text;
        if (unit >= this.opts.min && unit <= this.opts.max && !pageMap.has(unit)) {
          current = unit;
          pageMap.set(unit, { href, text });
        } else if (!Number.isNaN(current) && text.length >= 20) {
          const prev = pageMap.get(current);
          if (prev) prev.text += '\n' + text;
        }
      }
    }

    const total = this.opts.max - this.opts.min + 1;
    if (pageMap.size >= Math.ceil(total * 0.6)) return pageMap;
    pageMap.clear();
    items.slice(0, total).forEach((item, idx) => {
      pageMap.set(this.opts.min + idx, { href: item.href, text: item.text });
    });
    return pageMap;
  }
}

export function canticleMapper(): NumberedUnitMapper {
  return new NumberedUnitMapper({
    name: 'canticle-spelled-chapter', min: 1, max: 30,
    parseHeading: (h) => parseSpelledChapter(h),
  });
}

export function odysseyMapper(): NumberedUnitMapper {
  return new NumberedUnitMapper({
    name: 'odyssey-book', min: 1, max: 24,
    parseHeading: (h) => {
      const m = h.match(/\bbook\s+([IVXL]+)\b/i);
      return m ? romanToInt(m[1].toUpperCase()) : NaN;
    },
  });
}

export function mobyDickMapper(): NumberedUnitMapper {
  return new NumberedUnitMapper({
    name: 'moby-dick-chapter', min: 0, max: 136,
    parseHeading: (h) => {
      if (/^etymology\b/i.test(h) || /^extracts\b/i.test(h)) return 0;
      if (/^epilogue\b/i.test(h)) return 136;
      const m = h.match(/\bchapter\s+(\d{1,3})\b/i);
      return m ? parseInt(m[1], 10) : NaN;
    },
  });
}

export function wasteLandMapper(): NumberedUnitMapper {
  const titles = ['the burial of the dead', 'a game of chess', 'the fire sermon', 'death by water', 'what the thunder said'];
  return new NumberedUnitMapper({
    name: 'waste-land-section', min: 1, max: 5, verse: true,
    parseHeading: (h) => {
      const norm = normalizeChapterHeading(h);
      const byTitle = titles.findIndex((t) => norm === t || norm.endsWith(' ' + t));
      if (byTitle >= 0) return byTitle + 1;
      const m = h.match(/^\s*(I{1,3}|IV|V)\s*[.\u2014-]/);
      return m ? romanToInt(m[1]) : NaN;
    },
  });
}

export function duneMapper(): SequentialUnitMapper {
  return new SequentialUnitMapper({
    name: 'dune-epigraph-sequential', total: 48, epigraph: true,
    partResets: [
      { pattern: /^(book\s+(one|i|1)\b|dune)$/i, unit: 1 },
      { pattern: /^(book\s+(two|ii|2)\b|muad'?dib)$/i, unit: 23 },
      { pattern: /^(book\s+(three|iii|3)\b|the prophet)$/i, unit: 38 },
    ],
  });
}

export function infiniteJestMapper(): SequentialUnitMapper {
  return new SequentialUnitMapper({ name: 'infinite-jest-section-sequential', total: 192 });
}

export function houseOfLeavesMapper(): SequentialUnitMapper {
  return new SequentialUnitMapper({
    name: 'house-of-leaves-sequential', total: 39,
    headingPattern: /^(foreword|introduction|chapter\b|exhibits?\b|appendix\b)/i,
  });
}

export function paleFireMapper(): SequentialUnitMapper {
  return new SequentialUnitMapper({
    name: 'pale-fire-note-sequence', total: 129,
    headingPattern: /^lines?\s+\d/i,
  });
}

export function gravitysRainbowMapper(): SequentialUnitMapper {
  return new SequentialUnitMapper({
    name: 'gravitys-rainbow-episode', total: 73,
    partResets: [
      { pattern: /beyond the zero/i, unit: 1 },
      { pattern: /casino hermann goering/i, unit: 22 },
      { pattern: /^in the zone$/i, unit: 30 },
      { pattern: /the counterforce/i, unit: 62 },
    ],
  });
}


/** Iliad (Butler prose, Gutenberg #2199): BOOK I-XXIV heading split. */
export function iliadMapper(): NumberedUnitMapper {
  return new NumberedUnitMapper({
    name: 'iliad-book', min: 1, max: 24,
    parseHeading: (h) => {
      const m = h.match(/\bbook\s+([IVXL]+)\b/i);
      return m ? romanToInt(m[1].toUpperCase()) : NaN;
    },
  });
}

/** Aeneid (Mackail prose, Gutenberg #22456): BOOK I-XII heading split. */
export function aeneidMapper(): NumberedUnitMapper {
  return new NumberedUnitMapper({
    name: 'aeneid-book', min: 1, max: 12,
    parseHeading: (h) => {
      const m = h.match(/\bbook\s+([IVXL]+)\b/i);
      return m ? romanToInt(m[1].toUpperCase()) : NaN;
    },
  });
}

/**
 * Don Quixote (Ormsby, Gutenberg #996): 126 sequential chapters; chapter
 * numbering restarts at Part II, so units are counted in reading order
 * from CHAPTER <roman> headings, never parsed as absolute numbers.
 */
export function donQuixoteMapper(): SequentialUnitMapper {
  return new SequentialUnitMapper({
    name: 'don-quixote-chapter-sequential', total: 126,
    headingPattern: /^chapter\s+[ivxl]+\b/i,
  });
}

export interface ChapterGroupSpec { volume: number; from: number; to: number }

/** Parse "Volume I · Chapters I–VII" group titles into volume ranges. */
export function parseChapterGroups(titles: string[]): ChapterGroupSpec[] {
  return titles.map((t) => {
    const m = t.match(/volume\s+([IVXL]+).*?chapters?\s+([IVXL]+)(?:\s*[\u2013-]\s*([IVXL]+))?/i);
    if (!m) {
      // Pseudo-chapter segment (Slawkenbergius's Tale, volume IV):
      // chapter 0 of its volume.
      const vol = t.match(/volume\s+([IVXL]+)/i);
      return vol ? { volume: romanToInt(vol[1].toUpperCase()), from: 0, to: 0 } : { volume: 0, from: 0, to: 0 };
    }
    const from = romanToInt(m[2].toUpperCase());
    return { volume: romanToInt(m[1].toUpperCase()), from, to: m[3] ? romanToInt(m[3].toUpperCase()) : from };
  });
}

/**
 * Chapter-group mapper (Tristram Shandy): printed chapters are short
 * (311 headings), so annotation units group consecutive chapters within
 * a volume. Segments headed CHAPTER <roman> (with VOLUME <roman>
 * headings switching volume; Slawkenbergius's Tale counts as the
 * volume-IV pseudo-chapter segment) append to the group containing
 * that (volume, chapter).
 */
export class ChapterGroupMapper implements EpubPageMapper {
  public readonly name: string;
  private readonly groups: ChapterGroupSpec[];
  constructor(titles: string[], name = 'chapter-group') {
    this.groups = parseChapterGroups(titles);
    this.name = name;
  }
  public async mapPages(archive: any): Promise<Map<number, { href: string; text: string }>> {
    const pageMap = new Map<number, { href: string; text: string }>();
    let volume = 1;
    let current = NaN;
    for (const href of archive.getSpine()) {
      if (/toc|colophon|cover|nav|titlepage|title-page/i.test(href)) continue;
      let rawHtml: string;
      try { rawHtml = await archive.getText(href); } catch { continue; }
      if (!rawHtml) continue;
      for (const seg of splitSegments(rawHtml)) {
        const heading = seg.heading.trim();
        const vol = heading.match(/^volume\s+([IVXL]+)\b/i);
        if (vol && heading.length < 60) { volume = romanToInt(vol[1].toUpperCase()); continue; }
        const chap = heading.match(/^chapter\s+([IVXL]+)\b/i);
        const slawken = /slawkenbergius/i.test(heading);
        if (chap || slawken) {
          const chapter = slawken ? 0 : romanToInt(chap![1].toUpperCase());
          const idx = this.groups.findIndex((g) => g.volume === volume && chapter >= g.from && chapter <= g.to);
          if (idx >= 0) {
            current = idx + 1;
            if (!pageMap.has(current)) pageMap.set(current, { href, text: seg.text });
            else pageMap.get(current)!.text += '\n' + seg.text;
            continue;
          }
        }
        if (!Number.isNaN(current) && seg.text.length >= 20) {
          const prev = pageMap.get(current);
          if (prev) prev.text += '\n' + seg.text;
        }
      }
    }
    return pageMap;
  }
}

export const TRISTRAM_SHANDY_GROUPS: string[] = [
  "Volume I · Chapters I–VII",
  "Volume I · Chapters VIII–X",
  "Volume I · Chapters XI–XII",
  "Volume I · Chapters XIII–XVI",
  "Volume I · Chapters XVII–XIX",
  "Volume I · Chapters XX–XXI",
  "Volume I · Chapters XXII–XXV",
  "Volume II · Chapters I–III",
  "Volume II · Chapters IV–V",
  "Volume II · Chapters VI–X",
  "Volume II · Chapters XI–XIV",
  "Volume II · Chapters XV–XVII",
  "Volume II · Chapters XVIII–XIX",
  "Volume III · Chapters I–VIII",
  "Volume III · Chapters IX–XI",
  "Volume III · Chapters XII–XVIII",
  "Volume III · Chapters XIX–XX",
  "Volume III · Chapters XXI–XXIV",
  "Volume III · Chapters XXV–XXXIII",
  "Volume III · Chapters XXXIV–XXXVIII",
  "Volume III · Chapters XXXIX–XLII",
  "Volume IV · Slawkenbergius’s Tale",
  "Volume IV · Chapters I–IX",
  "Volume IV · Chapters X–XV",
  "Volume IV · Chapters XVI–XXI",
  "Volume IV · Chapters XXII–XXVII",
  "Volume IV · Chapters XXVIII–XXXII",
  "Volume V · Chapters I–II",
  "Volume V · Chapters III–VI",
  "Volume V · Chapters VII–XII",
  "Volume V · Chapters XIII–XIX",
  "Volume V · Chapters XX–XXIX",
  "Volume V · Chapters XXX–XXXVII",
  "Volume V · Chapters XXXVIII–XLIII",
  "Volume VI · Chapters I–VI",
  "Volume VI · Chapters VII–X",
  "Volume VI · Chapters XI–XVII",
  "Volume VI · Chapters XVIII–XXII",
  "Volume VI · Chapters XXIII–XXIX",
  "Volume VI · Chapters XXX–XXXIV",
  "Volume VI · Chapters XXXV–XL",
  "Volume VII · Chapters I–VII",
  "Volume VII · Chapters VIII–XVI",
  "Volume VII · Chapters XVII–XXI",
  "Volume VII · Chapters XXII–XXIX",
  "Volume VII · Chapters XXX–XXXV",
  "Volume VII · Chapters XXXVI–XLIII",
  "Volume VIII · Chapters I–IX",
  "Volume VIII · Chapters X–XVIII",
  "Volume VIII · Chapter XIX",
  "Volume VIII · Chapters XX–XXV",
  "Volume VIII · Chapters XXVI–XXXIII",
  "Volume VIII · Chapters XXXIV–XXXV",
  "Volume IX · Chapters I–VII",
  "Volume IX · Chapters VIII–XIV",
  "Volume IX · Chapters XV–XXIV",
  "Volume IX · Chapters XXV–XXX",
  "Volume IX · Chapters XXXI–XXXIII"
];

export function tristramShandyMapper(): ChapterGroupMapper {
  return new ChapterGroupMapper(TRISTRAM_SHANDY_GROUPS, 'tristram-shandy-chapter-group');
}

/** Dune sequels: epigraph-headed sequential chapters (prologue/epilogue
 * units included in the count where the spec registers them). */
export function duneSequelMapper(workId: string): SequentialUnitMapper {
  const totals: Record<string, number> = {
    'dune-messiah': 26, 'children-of-dune': 64, 'god-emperor-of-dune': 52,
    'heretics-of-dune': 47, 'chapterhouse-dune': 48,
  };
  return new SequentialUnitMapper({
    name: `${workId}-epigraph-sequential`, total: totals[workId] ?? 0, epigraph: true,
  });
}

/** Sequential-unit works: 2666 sections, Underworld units,
 * Recognitions/Ada part-chapter units in reading order. */
export function sequentialWorkMapper(workId: string): SequentialUnitMapper {
  if (workId === '2666') {
    return new SequentialUnitMapper({
      name: '2666-section-sequential', total: 50,
      partResets: [
        { pattern: /part about the critics/i, unit: 1 },
        { pattern: /part about amalfitano/i, unit: 10 },
        { pattern: /part about fate/i, unit: 14 },
        { pattern: /part about the crimes/i, unit: 21 },
        { pattern: /part about archimboldi/i, unit: 37 },
      ],
    });
  }
  const totals: Record<string, number> = { underworld: 45, 'the-recognitions': 22, ada: 69 };
  return new SequentialUnitMapper({ name: `${workId}-sequential`, total: totals[workId] ?? 0 });
}

/** Runtime registry for work-specific page mappers */
const WORK_MAPPERS = new Map<string, EpubPageMapper>();

/**
 * Register a custom page mapper for any literary work.
 */
export function registerMapper(workId: string, mapper: EpubPageMapper): void {
  WORK_MAPPERS.set(workId.toLowerCase().trim(), mapper);
}

/**
 * Returns the appropriate EpubPageMapper for a given work identifier.
 */
export function getMapperForWork(workId?: string): EpubPageMapper {
  if (!workId) return new JoyceanPageMapper();
  const normalized = workId.toLowerCase().trim();
  if (WORK_MAPPERS.has(normalized)) {
    return WORK_MAPPERS.get(normalized)!;
  }
  if (normalized === 'inferno' || normalized === 'inf' || normalized === 'dante') {
    return new InfernoCantoMapper();
  }
  if (normalized === 'count-zero' || normalized === 'countzero' || normalized === 'cz') {
    return new CountZeroChapterMapper();
  }
  if (normalized === 'mona-lisa-overdrive' || normalized === 'monalisaoverdrive' || normalized === 'mlo') {
    return new MonaLisaOverdriveChapterMapper();
  }
  if (normalized === 'purgatorio') return new InfernoCantoMapper(33, 'purgatorio-canto');
  if (normalized === 'paradiso') return new InfernoCantoMapper(33, 'paradiso-canto');
  if (WORK_UNIT_TITLES[normalized]) {
    return new TitledChapterMapper(WORK_UNIT_TITLES[normalized], `${normalized}-chapter`);
  }
  if (normalized === 'dune') return duneMapper();
  if (normalized === 'infinite-jest') return infiniteJestMapper();
  if (normalized === 'house-of-leaves') return houseOfLeavesMapper();
  if (normalized === 'pale-fire') return paleFireMapper();
  if (normalized === 'gravitys-rainbow') return gravitysRainbowMapper();
  if (normalized === 'iliad') return iliadMapper();
  if (normalized === 'aeneid') return aeneidMapper();
  if (normalized === 'don-quixote') return donQuixoteMapper();
  if (normalized === 'tristram-shandy') return tristramShandyMapper();
  if (['dune-messiah', 'children-of-dune', 'god-emperor-of-dune', 'heretics-of-dune', 'chapterhouse-dune'].includes(normalized)) {
    return duneSequelMapper(normalized);
  }
  if (['2666', 'underworld', 'the-recognitions', 'ada'].includes(normalized)) {
    return sequentialWorkMapper(normalized);
  }
  if (normalized === 'canticle-for-leibowitz') return canticleMapper();
  if (normalized === 'odyssey') return odysseyMapper();
  if (normalized === 'moby-dick') return mobyDickMapper();
  if (normalized === 'waste-land') return wasteLandMapper();
  if (normalized === 'neuromancer' || normalized === 'nm') {
    return new NeuromancerPageMapper();
  }
  if (normalized === 'ulysses') {
    return new UlyssesEpisodeMapper();
  }
  if (normalized === 'finnegans-wake' || normalized === 'fw') {
    return new JoyceanPageMapper();
  }
  return new SequentialSpineMapper();
}


