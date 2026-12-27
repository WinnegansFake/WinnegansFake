'use client';

import JSZip from 'jszip';
import { PageLine } from '@/types/annotations';
import { getBookAndChapterInfo, getWork } from './constants';
// Subpath import: the package root pulls Node fs/zlib (zip archive),
// which cannot bundle for the browser; mappers are pure.
import { getMapperForWork } from '@winnegans/epub-reader/mappers';

export interface ParsedEpubPage {
  pageNumber: number;
  book: number;
  chapter: number;
  lines: PageLine[];
  rawHtml: string;
  sourceFile: string;
}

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
  return decodeEntities(combined.replace(/<[^>]+>/g, ' '))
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
      const text = decodeEntities(part.replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim();
      if (text) lines.push(text);
    }
  }
  return lines;
}


/** Hard cap on EPUB size (compressed fetch/file and total uncompressed
 * zip entries). The largest canonical edition (Finnegans Wake scan) is
 * ~42 MB; 100 MB leaves headroom while refusing zip-bomb-scale inputs
 * before they exhaust browser memory. */
export const MAX_EPUB_BYTES = 100 * 1024 * 1024;

export interface EpubLoadOptions {
  /** Explicit user override: load even if the SHA-256 checksum does not
   * match the canonical edition (or could not be computed). Only set
   * after the user confirms in the override dialog. */
  allowHashMismatch?: boolean;
  /** Expected canonical SHA-256; defaults to the works-registry pin. */
  expectedSha256?: string;
}

/** The file's SHA-256 does not match the canonical edition pin. The load
 * is refused (fail closed) unless the user explicitly overrides. A
 * checksum match only shows the bytes are identical to the pinned file;
 * it is not a signature and proves nothing about who produced them. */
export class EpubHashMismatchError extends Error {
  readonly expectedSha256: string;
  readonly actualSha256: string;
  constructor(expectedSha256: string, actualSha256: string) {
    super(
      `EPUB checksum mismatch: this file's SHA-256 (${actualSha256.slice(0, 16)}…) ` +
      `does not match the canonical edition checksum (${expectedSha256.slice(0, 16)}…). ` +
      `It may be a different edition/variant, so page/line coordinates may not line up. ` +
      `The book was not loaded.`
    );
    this.name = 'EpubHashMismatchError';
    this.expectedSha256 = expectedSha256;
    this.actualSha256 = actualSha256;
  }
}

/** A canonical checksum is pinned but SHA-256 could not be computed, so
 * the file cannot be checked. Refused unless the user overrides. */
export class EpubHashVerificationError extends Error {
  readonly expectedSha256: string;
  constructor(expectedSha256: string, cause?: unknown) {
    super(
      `Could not compute this EPUB's SHA-256 checksum` +
      (cause instanceof Error ? ` (${cause.message})` : '') +
      `, so it cannot be checked against the canonical edition checksum ` +
      `(${expectedSha256.slice(0, 16)}…). The book was not loaded.`
    );
    this.name = 'EpubHashVerificationError';
    this.expectedSha256 = expectedSha256;
  }
}

/** Decode the handful of HTML entities EPUB text carries. &amp; must be
 * decoded LAST: decoding it first turns "&amp;lt;" into "&lt;" and then
 * into "<" (double-decode), corrupting text that literally discusses
 * entities. */
function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

class BrowserEpubService {
  private zip: JSZip | null = null;
  private opfDir: string = '';
  private spine: string[] = [];
  private manifest: Map<string, { id: string; href: string; mediaType: string }> = new Map();
  private pageMap: Map<number, { href: string; text: string }> = new Map();
  private loaded: boolean = false;
  private fileName: string = '';
  private sourceLocation: string = '';
  private loadedWorkId: string = 'finnegans-wake';
  private loadedSha256: string = '';
  private loadedSizeBytes: number = 0;

  public isLoaded(forWorkId?: string): boolean {
    if (!this.loaded) return false;
    if (forWorkId && this.loadedWorkId && this.loadedWorkId !== forWorkId) {
      return false;
    }
    return true;
  }

  public getLoadedWorkId(): string {
    return this.loadedWorkId;
  }

  public getLoadedSha256(): string {
    return this.loadedSha256;
  }

  public getLoadedSizeBytes(): number {
    return this.loadedSizeBytes;
  }

  public clear(): void {
    this.zip = null;
    this.loaded = false;
    this.fileName = '';
    this.sourceLocation = '';
    this.loadedWorkId = '';
    this.loadedSha256 = '';
    this.loadedSizeBytes = 0;
    this.manifest.clear();
    this.spine = [];
    this.pageMap.clear();
  }

  public getLoadedFileName(): string {
    return this.fileName;
  }

  public getLoadedSource(): string {
    return this.sourceLocation || this.fileName;
  }

  public async parseFromUrl(
    url: string,
    name?: string,
    workId: string = 'finnegans-wake',
    options: EpubLoadOptions = {}
  ): Promise<number> {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch EPUB from ${url} (HTTP ${res.status}: ${res.statusText})`);
    }
    const declared = Number(res.headers.get('content-length') || 0);
    if (declared > MAX_EPUB_BYTES) {
      throw new Error(
        `EPUB at ${url} declares ${declared} bytes, over the ${MAX_EPUB_BYTES}-byte safety cap; refusing to download it.`
      );
    }
    const buffer = await res.arrayBuffer();
    if (buffer.byteLength > MAX_EPUB_BYTES) {
      throw new Error(
        `EPUB at ${url} is ${buffer.byteLength} bytes, over the ${MAX_EPUB_BYTES}-byte safety cap; refusing to load it.`
      );
    }
    const derivedName = name || url.split('/').pop()?.split('?')[0] || (workId === 'ulysses' ? 'ulysses00joyc_1.epub' : 'finneganswake00joycuoft.epub');
    this.sourceLocation = url;
    return this.parseFile(buffer, derivedName, url, workId, options);
  }

  public async parseFile(
    file: File | ArrayBuffer,
    name?: string,
    location?: string,
    workId: string = 'finnegans-wake',
    options: EpubLoadOptions = {}
  ): Promise<number> {
    const defaultName = workId === 'ulysses' ? 'ulysses00joyc_1.epub' : 'finneganswake00joycuoft.epub';
    const finalName = name || defaultName;

    // A failed (re-)parse must never leave a previous book looking loaded:
    // drop all prior state up-front, and clear again if anything below throws.
    this.clear();
    try {
      return await this.parseFileIntoMap(file, finalName, location, workId, options);
    } catch (e) {
      this.clear();
      throw e;
    }
  }

  private async parseFileIntoMap(
    file: File | ArrayBuffer,
    finalName: string,
    location?: string,
    workId: string = 'finnegans-wake',
    options: EpubLoadOptions = {}
  ): Promise<number> {

    // Size cap before hashing/unpacking anything.
    const inputBytes =
      file instanceof ArrayBuffer
        ? file.byteLength
        : typeof File !== 'undefined' && file instanceof File
          ? file.size
          : 0;
    if (inputBytes > MAX_EPUB_BYTES) {
      throw new Error(
        `EPUB is ${inputBytes} bytes, over the ${MAX_EPUB_BYTES}-byte safety cap; refusing to load it.`
      );
    }
    this.loadedSizeBytes = inputBytes;

    // Canonical checksum pin for this work, if one is registered. getWork
    // falls back to Finnegans Wake for unknown ids, so only trust the pin
    // when the registry entry actually is the requested work (or alias).
    const normId = (id: string) => id.replace(/[-_\s]/g, '').toLowerCase();
    const aliases: Record<string, string[]> = {
      'finnegans-wake': ['finneganswake', 'fw'],
      ulysses: ['ulysses', 'u'],
      neuromancer: ['neuromancer', 'nm'],
      inferno: ['inferno', 'inf', 'dante'],
      // Count Zero / Mona Lisa Overdrive register no epubSha256 pin,
      // so registryPin is undefined and any reader-supplied file loads
      // without a hash refusal (expectedSha256 stays empty below).
      'count-zero': ['countzero', 'cz'],
      'mona-lisa-overdrive': ['monalisaoverdrive', 'mlo'],
    };
    const registryWork = getWork(workId);
    const registryPin =
      normId(registryWork.id) === normId(workId) ||
      (aliases[registryWork.id] || []).includes(normId(workId))
        ? registryWork.epubSha256
        : undefined;
    const expectedSha256 = (options.expectedSha256 || registryPin || '').toLowerCase();

    // Compute the SHA-256 checksum. This is a plain checksum, not a
    // signature: matching it shows the bytes equal the pinned file,
    // nothing about provenance. When a pin exists, a mismatch — or a
    // failure to compute the hash at all — refuses the load (fail
    // closed) unless the user explicitly overrode in the dialog.
    let hashError: unknown = null;
    try {
      if (typeof window === 'undefined' || !window.crypto || !window.crypto.subtle) {
        throw new Error('Web Crypto (crypto.subtle) is unavailable in this context');
      }
      const arrayBuf =
        file instanceof ArrayBuffer ? file : await (file as File).arrayBuffer();
      const hashBuf = await window.crypto.subtle.digest('SHA-256', arrayBuf);
      const hashArr = Array.from(new Uint8Array(hashBuf));
      this.loadedSha256 = hashArr.map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      hashError = e;
      this.loadedSha256 = '';
    }
    if (expectedSha256 && !options.allowHashMismatch) {
      if (hashError || !this.loadedSha256) {
        throw new EpubHashVerificationError(expectedSha256, hashError);
      }
      if (this.loadedSha256.toLowerCase() !== expectedSha256) {
        throw new EpubHashMismatchError(expectedSha256, this.loadedSha256);
      }
    } else if (hashError) {
      // No pin to check against (or user overrode): still surface it in
      // the console; the modal reports "checksum unavailable" to the user.
      console.warn('Could not compute EPUB SHA-256 checksum:', hashError);
    }

    const zip = await JSZip.loadAsync(file);
    // Zip-bomb guard: cap entry count and total uncompressed size using
    // the sizes declared in the archive directory, before inflating.
    const zipEntries = Object.values(zip.files).filter((e) => !e.dir);
    if (zipEntries.length > 10000) {
      throw new Error(
        `EPUB archive contains ${zipEntries.length} files, over the 10000-file safety cap; refusing to load it.`
      );
    }
    let uncompressedTotal = 0;
    for (const entry of zipEntries) {
      const declared = (entry as unknown as { _data?: { uncompressedSize?: number } })
        ._data?.uncompressedSize;
      if (typeof declared === 'number') {
        uncompressedTotal += declared;
        if (declared > MAX_EPUB_BYTES || uncompressedTotal > MAX_EPUB_BYTES) {
          throw new Error(
            `EPUB archive expands past the ${MAX_EPUB_BYTES}-byte safety cap; refusing to load it.`
          );
        }
      }
    }
    this.zip = zip;
    this.fileName = finalName;
    this.sourceLocation = location || (typeof File !== 'undefined' && file instanceof File ? file.name : finalName);
    this.loadedWorkId = workId;
    this.manifest.clear();
    this.spine = [];
    this.pageMap.clear();

    // 1. Read container.xml
    const containerFile = zip.file('META-INF/container.xml');
    if (!containerFile) {
      throw new Error('Invalid EPUB archive: missing META-INF/container.xml');
    }
    const containerXml = await containerFile.async('text');
    const fullPathMatch = containerXml.match(/full-path=["']([^"']+)["']/i);
    if (!fullPathMatch) {
      throw new Error('Invalid EPUB archive: container.xml missing full-path');
    }

    const opfPath = fullPathMatch[1];
    const lastSlash = opfPath.lastIndexOf('/');
    this.opfDir = lastSlash >= 0 ? opfPath.substring(0, lastSlash) : '';

    const opfFile = zip.file(opfPath);
    if (!opfFile) {
      throw new Error(`Invalid EPUB: package OPF file not found at ${opfPath}`);
    }
    const opfContent = await opfFile.async('text');

    // 2. Parse manifest
    const itemRegex = /<item\s+[^>]*?id=["']([^"']+)["'][^>]*?href=["']([^"']+)["'][^>]*?media-type=["']([^"']+)["'][^>]*?\/?>|<item\s+[^>]*?href=["']([^"']+)["'][^>]*?id=["']([^"']+)["'][^>]*?media-type=["']([^"']+)["'][^>]*?\/?>/gi;
    let m: RegExpExecArray | null;
    while ((m = itemRegex.exec(opfContent)) !== null) {
      const id = m[1] || m[5];
      const href = m[2] || m[4];
      const mediaType = m[3] || m[6];
      this.manifest.set(id, { id, href, mediaType });
    }

    // 3. Parse spine
    const itemrefRegex = /<itemref\s+[^>]*?idref=["']([^"']+)["'][^>]*?\/?>/gi;
    while ((m = itemrefRegex.exec(opfContent)) !== null) {
      const idref = m[1];
      const item = this.manifest.get(idref);
      if (item) {
        this.spine.push(item.href);
      }
    }

    // 4. Map pages based on work
    const normWork = (workId || '').replace(/[-_\s]/g, '').toLowerCase();

    if (normWork === 'neuromancer' || normWork === 'nm') {
      for (const href of this.spine) {
        const fullPath = this.opfDir ? `${this.opfDir}/${href}` : href;
        const fileEntry = zip.file(fullPath);
        if (!fileEntry) continue;

        try {
          const rawHtml = await fileEntry.async('text');
          if (!rawHtml || !rawHtml.includes('id="p')) continue;

          const chunks = rawHtml.split(/<a\s+id=["']p(\d+)["'][^>]*><\/a>/i);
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
              this.pageMap.set(pageNum, {
                href,
                text: cleanText,
              });
            }
          }
        } catch {
          continue;
        }
      }
      this.loaded = true;
      return this.pageMap.size;
    }

    if (normWork === 'countzero' || normWork === 'cz' || normWork === 'monalisaoverdrive' || normWork === 'mlo') {
      // Count Zero (36 chapters) / Mona Lisa Overdrive (45 chapters):
      // chapter = page unit. The shared TitledChapterMapper generalizes
      // the Inferno canto heading split to titled chapters, matching
      // spine documents/segments to chapters by heading in reading
      // order (repeated titles land on successive chapters), with a
      // sequential fallback. No checksum pin is registered for these
      // works, so the reader's own EPUB is never hash-refused.
      const mapper = getMapperForWork(workId);
      const archive = {
        getSpine: () => this.spine,
        getText: async (href: string) => {
          const fullPath = this.opfDir ? `${this.opfDir}/${href}` : href;
          const fileEntry = zip.file(fullPath);
          return fileEntry ? fileEntry.async('text') : '';
        },
      };
      this.pageMap = await mapper.mapPages(archive);
      this.loaded = true;
      return this.pageMap.size;
    }

    if (normWork === 'inferno' || normWork === 'inf' || normWork === 'dante') {
      // Inferno (Longfellow, Project Gutenberg #1001): canto = page unit.
      // Gutenberg EPUBs may carry one spine document per canto or a few
      // large documents; split the combined text on canto headings when
      // present, else map substantial spine items sequentially, cap 34.
      // Never fall through to the Finnegans Wake branch (628-page cap).
      const items: Array<{ href: string; text: string }> = [];
      for (const href of this.spine) {
        if (/toc|colophon|cover/i.test(href)) continue;
        const fullPath = this.opfDir ? `${this.opfDir}/${href}` : href;
        const fileEntry = zip.file(fullPath);
        if (!fileEntry) continue;
        try {
          const text = extractPageText(await fileEntry.async('text'));
          if (text.length > 200) items.push({ href, text });
        } catch { continue; }
      }
      // Primary: one spine document per canto, identified by its
      // heading. Front matter has no canto heading and is skipped, so
      // page N is canto N (the sequential fallback below shifted every
      // canto by one and dropped Canto XXXIV).
      for (const href of this.spine) {
        if (/toc|colophon|cover/i.test(href)) continue;
        const fullPath = this.opfDir ? `${this.opfDir}/${href}` : href;
        const fileEntry = zip.file(fullPath);
        if (!fileEntry) continue;
        try {
          const rawHtml = await fileEntry.async('text');
          const canto = cantoNumberFromHeadings(rawHtml);
          if (!(canto >= 1 && canto <= 34)) continue;
          const verseLines = extractVerseLines(rawHtml);
          if (verseLines.length >= 50) {
            this.pageMap.set(canto, { href, text: verseLines.join('\n') });
          }
        } catch { continue; }
      }
      if (this.pageMap.size < 30) {
        this.pageMap.clear();
        const combined = items.map((i) => i.text).join(' ');
        const parts = combined.split(/\bCanto\s+(?:I{1,3}|IV|V|VI{1,3}|IX|X{1,3}(?:I{1,3}|IV|V|VI{1,3}|IX)?)\b/i)
          .map((t) => t.trim()).filter((t) => t.length > 200);
        if (parts.length >= 30) {
          parts.slice(0, 34).forEach((text, idx) => {
            this.pageMap.set(idx + 1, { href: items[0]?.href || '', text });
          });
        } else {
          items.slice(0, 34).forEach((item, idx) => {
            this.pageMap.set(idx + 1, { href: item.href, text: item.text });
          });
        }
      }
      this.loaded = true;
      return this.pageMap.size;
    }

    if (normWork === 'ulysses' || normWork === 'u') {
      // Ulysses (Internet Archive 1922 scan): the spine starts at
      // page_25.html; map spine files sequentially to book pages 1..732.
      // Never fall through to the Finnegans Wake branch below, which
      // hardcodes Wake text and a 628-page cap.
      const p25Idx = this.spine.findIndex((s) => s.includes('page_25.html'));
      const startIdx = p25Idx >= 0 ? p25Idx : 0;
      let bookPage = 1;
      for (let i = startIdx; i < this.spine.length && bookPage <= 732; i++) {
        const href = this.spine[i];
        const fullPath = this.opfDir ? `${this.opfDir}/${href}` : href;
        const fileEntry = zip.file(fullPath);
        if (!fileEntry) continue;

        try {
          const textContent = await fileEntry.async('text');
          this.pageMap.set(bookPage++, {
            href,
            text: extractPageText(textContent),
          });
        } catch {
          continue;
        }
      }

      // Generic fallback when the spine is not the IA scan layout: map
      // substantial spine items sequentially, skipping front/back matter.
      if (this.pageMap.size === 0) {
        let pageNum = 1;
        for (const href of this.spine) {
          const fullPath = this.opfDir ? `${this.opfDir}/${href}` : href;
          const fileEntry = zip.file(fullPath);
          if (!fileEntry) continue;

          try {
            const textContent = await fileEntry.async('text');
            if (textContent.length <= 200 || /toc|colophon/i.test(href)) continue;
            this.pageMap.set(pageNum++, {
              href,
              text: extractPageText(textContent),
            });
          } catch {
            continue;
          }
        }
      }

      this.loaded = true;
      return this.pageMap.size;
    }

    // Default: Finnegans Wake
    // Front matter
    this.pageMap.set(1, { href: 'page_7.html', text: 'FINNEGANS WAKE' });
    this.pageMap.set(2, { href: 'page_8.html', text: '[Page 2: Frontispiece / Facing Page: Blank]' });

    // Find page_17.html (Joyce page 3)
    const p17Idx = this.spine.findIndex((s) => s.includes('page_17.html'));
    const startIdx = p17Idx >= 0 ? p17Idx : 0;
    const textPages: Array<{ href: string; text: string; explicitNum?: number }> = [];

    for (let i = startIdx; i < this.spine.length; i++) {
      const href = this.spine[i];
      const fullPath = this.opfDir ? `${this.opfDir}/${href}` : href;
      const fileEntry = zip.file(fullPath);
      if (!fileEntry) continue;

      try {
        const textContent = await fileEntry.async('text');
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

      this.pageMap.set(curr, {
        href: item.href,
        text: item.text,
      });
      curr++;
    }

    this.loaded = true;
    return this.pageMap.size;
  }

  public async getPage(pageNumber: number): Promise<ParsedEpubPage | null> {
    if (!this.loaded || !this.zip) return null;

    const entry = this.pageMap.get(pageNumber);
    const { book, chapter } = getBookAndChapterInfo(pageNumber, this.loadedWorkId);

    if (!entry) {
      return {
        pageNumber,
        book,
        chapter,
        sourceFile: '',
        rawHtml: `<p class="italic text-slate-400">[Page ${pageNumber} has no text or is a structural divider]</p>`,
        lines: [{ line: 1, text: `[Page ${pageNumber} has no text or is a structural divider]` }],
      };
    }

    const fullPath = this.opfDir ? `${this.opfDir}/${entry.href}` : entry.href;
    const fileEntry = this.zip.file(fullPath);
    const rawHtml = fileEntry ? await fileEntry.async('text') : `<p>${escapeHtml(entry.text)}</p>`;
    const lines = this.segmentLines(entry.text, pageNumber);

    return {
      pageNumber,
      book,
      chapter,
      sourceFile: entry.href,
      rawHtml,
      lines,
    };
  }

  private segmentLines(rawText: string, pageNum: number): PageLine[] {
    let text = rawText
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');  // &amp; last: avoid double-decode

    if (this.loadedWorkId === 'finnegans-wake' && pageNum === 3 && text.startsWith('7 riverrun')) {
      text = text.substring(2);
    }

    const trailingPagePat = new RegExp(`\\b${pageNum}\\s*$`);
    text = text.replace(trailingPagePat, '').trim();

    const words = text.split(/\s+/).filter(Boolean);
    const lines: PageLine[] = [];

    // Count Zero / Mona Lisa Overdrive: chapter = page unit and the
    // annotation line coordinate is synthetic (corpus spreads lines
    // 1-91 through each chapter). Segment the chapter prose into
    // exactly 100 proportional lines so every annotation line anchors
    // to a rendered line, whatever edition the reader supplied.
    const chapterUnitWork = ['count-zero', 'cz', 'mona-lisa-overdrive', 'mlo']
      .includes(this.loadedWorkId);
    if (chapterUnitWork) {
      const flatWords = rawText.split(/\s+/).filter(Boolean);
      const gridLines = 100;
      if (flatWords.length > gridLines) {
        const totalChars = flatWords.reduce((n, w) => n + w.length + 1, 0);
        let wi = 0;
        let acc = 0;
        for (let ln = 1; ln <= gridLines; ln++) {
          const target = (totalChars * ln) / gridLines;
          const start = wi;
          while (wi < flatWords.length && (ln === gridLines || acc < target)) {
            acc += flatWords[wi].length + 1;
            wi++;
          }
          if (wi === start && wi < flatWords.length) wi++;
          lines.push({ line: ln, text: flatWords.slice(start, wi).join(' ') });
        }
        return lines;
      }
    }

    // Inferno text is stored as verse lines joined by '\n' (see
    // extractVerseLines): rendered line N is verse line N exactly.
    if (rawText.includes('\n')) {
      return rawText.split('\n').map((t) => t.trim()).filter(Boolean)
        .map((t, idx) => ({ line: idx + 1, text: t }));
    }

    // Finnegans Wake annotations are PPP.LL-indexed to the printed edition
    // (36 lines/page). Segment FW pages into exactly 36 lines, split by
    // character proportion at word boundaries, so every annotation line
    // number anchors to a rendered line. The old ~70-char reflow produced
    // fewer synthetic lines than printed lines, leaving annotations past
    // the synthetic count with no inline highlight or scroll target.
    const infernoLineCounts = [136,142,136,151,142,115,130,130,133,136,115,139,151,142,124,136,136,136,133,130,139,151,148,151,151,142,136,142,139,148,145,139,157,139];
    const printedLines = this.loadedWorkId === 'finnegans-wake' ? 36
      : (this.loadedWorkId === 'inferno' ? (infernoLineCounts[pageNum - 1] || 0) : 0);
    if (printedLines > 0 && words.length > printedLines) {
      const totalChars = words.reduce((n, w) => n + w.length + 1, 0);
      let wi = 0;
      for (let ln = 1; ln <= printedLines; ln++) {
        const target = (totalChars * ln) / printedLines;
        const start = wi;
        let acc = words.slice(0, wi).reduce((n, w) => n + w.length + 1, 0);
        while (wi < words.length && (ln === printedLines || acc < target)) {
          acc += words[wi].length + 1;
          wi++;
        }
        if (wi === start && wi < words.length) wi++;
        lines.push({ line: ln, text: words.slice(start, wi).join(' ') });
      }
      return lines;
    }

    let currentLine: string[] = [];
    let currentLen = 0;
    const targetLineLen = 70;

    for (const w of words) {
      currentLine.push(w);
      currentLen += w.length + 1;
      if (currentLen >= targetLineLen) {
        lines.push({ line: lines.length + 1, text: currentLine.join(' ') });
        currentLine = [];
        currentLen = 0;
      }
    }

    if (currentLine.length > 0) {
      lines.push({ line: lines.length + 1, text: currentLine.join(' ') });
    }

    return lines;
  }

  public searchText(query: string, maxResults: number = 80): TextSearchResult[] {
    if (!this.loaded || !query || !query.trim()) return [];
    const q = query.trim().toLowerCase();
    const results: TextSearchResult[] = [];

    for (const [pageNum, entry] of this.pageMap.entries()) {
      if (!entry.text) continue;
      const lower = entry.text.toLowerCase();
      if (!lower.includes(q)) continue;

      const lines = this.segmentLines(entry.text, pageNum);
      for (const l of lines) {
        const lineLower = l.text.toLowerCase();
        const idx = lineLower.indexOf(q);
        if (idx !== -1) {
          const start = Math.max(0, idx - 45);
          const end = Math.min(l.text.length, idx + q.length + 45);
          const snippet =
            (start > 0 ? '…' : '') +
            l.text.substring(start, end).trim() +
            (end < l.text.length ? '…' : '');

          results.push({
            page: pageNum,
            line: l.line,
            lineText: l.text,
            snippet,
            matchIndex: idx,
            matchLength: q.length,
          });

          if (results.length >= maxResults) {
            return results;
          }
        }
      }
    }

    return results;
  }
}

export interface TextSearchResult {
  page: number;
  line: number;
  lineText: string;
  snippet: string;
  matchIndex: number;
  matchLength: number;
}

export const browserEpub = new BrowserEpubService();


