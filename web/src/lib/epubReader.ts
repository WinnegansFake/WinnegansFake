'use client';

import JSZip from 'jszip';
import { PageLine } from '@/types/annotations';
import { getBookAndChapterInfo } from './constants';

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
  return combined
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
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

  public async parseFromUrl(url: string, name?: string, workId: string = 'finnegans-wake'): Promise<number> {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch EPUB from ${url} (HTTP ${res.status}: ${res.statusText})`);
    }
    const buffer = await res.arrayBuffer();
    const derivedName = name || url.split('/').pop()?.split('?')[0] || (workId === 'ulysses' ? 'ulysses00joyc_1.epub' : 'finneganswake00joycuoft.epub');
    this.sourceLocation = url;
    return this.parseFile(buffer, derivedName, url, workId);
  }

  public async parseFile(
    file: File | ArrayBuffer,
    name?: string,
    location?: string,
    workId: string = 'finnegans-wake'
  ): Promise<number> {
    const defaultName = workId === 'ulysses' ? 'ulysses00joyc_1.epub' : 'finneganswake00joycuoft.epub';
    const finalName = name || defaultName;

    // A failed (re-)parse must never leave a previous book looking loaded:
    // drop all prior state up-front, and clear again if anything below throws.
    this.clear();
    try {
      return await this.parseFileIntoMap(file, finalName, location, workId);
    } catch (e) {
      this.clear();
      throw e;
    }
  }

  private async parseFileIntoMap(
    file: File | ArrayBuffer,
    finalName: string,
    location?: string,
    workId: string = 'finnegans-wake'
  ): Promise<number> {

    // Compute cryptographic SHA-256 checksum and size
    try {
      if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
        let arrayBuf: ArrayBuffer | null = null;
        if (file instanceof ArrayBuffer) {
          arrayBuf = file;
          this.loadedSizeBytes = arrayBuf.byteLength;
        } else if (typeof File !== 'undefined' && file instanceof File) {
          this.loadedSizeBytes = file.size;
          arrayBuf = await file.arrayBuffer();
        }
        if (arrayBuf) {
          const hashBuf = await window.crypto.subtle.digest('SHA-256', arrayBuf);
          const hashArr = Array.from(new Uint8Array(hashBuf));
          this.loadedSha256 = hashArr.map((b) => b.toString(16).padStart(2, '0')).join('');
        }
      }
    } catch (e) {
      console.warn('Could not compute EPUB SHA-256 hash:', e);
    }

    const zip = await JSZip.loadAsync(file);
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
              .replace(/&amp;/g, '&')
              .replace(/&quot;/g, '"')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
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
    const rawHtml = fileEntry ? await fileEntry.async('text') : `<p>${entry.text}</p>`;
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
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"');

    if (this.loadedWorkId === 'finnegans-wake' && pageNum === 3 && text.startsWith('7 riverrun')) {
      text = text.substring(2);
    }

    const trailingPagePat = new RegExp(`\\b${pageNum}\\s*$`);
    text = text.replace(trailingPagePat, '').trim();

    const words = text.split(/\s+/).filter(Boolean);
    const lines: PageLine[] = [];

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


