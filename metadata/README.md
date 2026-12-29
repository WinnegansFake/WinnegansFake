# Library Edition Metadata & Checksum Integrity

This directory provides machine-readable metadata and SHA-256 checksum pins for the canonical literary editions integrated into the WinnegansFake platform. These are plain checksums, not signatures: a match shows a file is byte-identical to the pinned edition and proves nothing about who produced it.

---

## 🔒 Zero-Copyright Architecture Notice

Under the WinnegansFake zero-copyright architecture:
- **No copyrighted prose or book texts are committed to version control.**
- Canonical source EPUBs remain strictly external or local under `data/` (which is gitignored).
- All files in this directory (`metadata/`) consist exclusively of non-copyrightable factual bibliographic data, mathematical coordinates, structural schemas, and checksum digests (SHA-256, SHA-1, MD5).

---

## 📦 Verified Primary Editions

### 1. *Ulysses* by James Joyce (1922)
- **Status:** Public Domain worldwide.
- **First Edition:** Shakespeare and Company (12 Rue de l'Odéon, Paris, Feb 2, 1922).
- **Internet Archive Item:** [`ulysses00joyc_1`](https://archive.org/details/ulysses00joyc_1)
- **Download URL:** `https://archive.org/download/ulysses00joyc_1/ulysses00joyc_1.epub`
- **Filename:** `ulysses00joyc_1.epub`
- **File Size:** 2,040,050 bytes (~2.0 MB)
- **SHA-256:** `06872aca1d98b412c284c3c8b22afdb09757ec9c702523e3ee75941de5d2010e`
- **SHA-1:** `e3b3738a01ef74212901b8aebaaca3f4c7c33def`
- **MD5:** `921d52e61cdf443771aa452ed196a02a`
- **Pagination:** 732 pages (1922 canonical pagination, mapping `EPUB/page_25.html` to page 1 through `EPUB/page_754.html` to page 732).

### 2. *Finnegans Wake* by James Joyce (1939)
- **Status:** Protected under U.S. copyright law through December 31, 2035; Public domain in EU / life+70.
- **First Edition:** Faber and Faber (London) / Viking Press (New York, May 4, 1939).
- **Internet Archive Item:** [`finneganswake00joycuoft`](https://archive.org/details/finneganswake00joycuoft)
- **Download URL:** `https://archive.org/download/finneganswake00joycuoft/finneganswake00joycuoft.epub`
- **Fallback URL:** `https://archive.org/download/finnegans-wake-joyce-james/FinnegansWakeJoyceJames.epub`
- **Filename:** `finneganswake00joycuoft.epub`
- **File Size:** 41,793,329 bytes (~41.8 MB)
- **SHA-256:** `93f80a2bd54e7c804b7cd0e88553315e3ebdba449a8a08dc83cd3a8c0e00e773`
- **SHA-1:** `84c3c0f7ee5c5670906b251c54bdd61ffc6dd639`
- **MD5:** `882eade4ca44389a4882b73c0c6ff5d4`
- **Pagination:** 628 pages (1939 canonical pagination, starting at page 3 with `EPUB/page_17.html`).

### 3. *Dante's Inferno* (Longfellow translation, 1867)
- **Status:** Public Domain.
- **Project Gutenberg:** [#1001](https://www.gutenberg.org/ebooks/1001) — canonical pin is the EPUB *without* images (`pg1001.epub`, direct: https://www.gutenberg.org/ebooks/1001.epub.noimages). The with-images variant is a different file and will checksum-mismatch.
- **Filename:** `pg1001.epub`
- **File Size:** 205,998 bytes
- **SHA-256:** `156b6cde8c5289203e0acd1529def8570ed56a7e054dae6d6d676004bd9adaac`
- **MD5:** `0a2f2e83f0e725467f6fca70da7bae1a`
- **Pagination:** Canto = page unit (34 cantos, verse line = line number).

### 4. *Count Zero* (1986) and *Mona Lisa Overdrive* (1988) by William Gibson
- **Status:** In copyright worldwide.
- **No canonical EPUB, no checksum pin:** unlike the works above, these two
  register no pinned edition. The reader supplies their own EPUB file
  (`count-zero.epub` / `mona-lisa-overdrive.epub` by convention), and any
  file loads without a hash refusal.
- **Pagination:** Chapter = page unit (Count Zero: 36 titled chapters,
  citation `CZ chapter.line`; Mona Lisa Overdrive: 45 titled chapters,
  citation `MLO chapter.line`). Chapters are mapped in a supplied EPUB by
  their titled headings. See `count-zero.json` / `mona-lisa-overdrive.json`
  for the chapter title lists.

### 5. v4.0.0 works (18 additions, 6,350 annotations)

- *Dante's Purgatorio* (Dante Alighieri, 1315): Gutenberg pin `pg1002.epub` SHA-256 `9a72c252cd77006a518754b40f43264315994dd572be6b7e6c698dcdf0f09652` (202,957 bytes), https://www.gutenberg.org/ebooks/1002.epub.noimages. canto.line: page_number = canto (1-33), line_number = verse line within the canto (Longfellow lineation; 4,755 lines). Verbatim target phrases at exact lines.
- *Dante's Paradiso* (Dante Alighieri, 1321): Gutenberg pin `pg1003.epub` SHA-256 `865bd2f08687f2a3d696ba5285364726611b8b19070ad62d869a0327d478e13e` (206,686 bytes), https://www.gutenberg.org/ebooks/1003.epub.noimages. canto.line: page_number = canto (1-33), line_number = verse line within the canto (Longfellow lineation; 4,758 lines). Verbatim target phrases at exact lines.
- *Virtual Light* (William Gibson, 1993): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-39), line_number = synthetic coordinate spread through the chapter.
- *Idoru* (William Gibson, 1996): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-46), line_number = synthetic coordinate spread through the chapter.
- *All Tomorrow's Parties* (William Gibson, 1999): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-73), line_number = synthetic coordinate spread through the chapter.
- *The Odyssey* (Homer (trans. Samuel Butler), 1900): Gutenberg pin `pg1727.epub` SHA-256 `8737bf75b81d3dcd28fc2da2c443d50a97fcd2cd477e1812210d7e3281f92b91` (380,333 bytes), https://www.gutenberg.org/cache/epub/1727/pg1727.epub. book.paragraph: page_number = book (1-24), line_number = paragraph within the book in Gutenberg #1727 (Butler heading and endnotes excluded). Greek line references live in gloss bodies.
- *Moby-Dick; or, The Whale* (Herman Melville, 1851): Gutenberg pin `pg2701.epub` SHA-256 `7d985ed9126b58766bbf1f43816a4ef79e65f80b815384020e153f1995d47074` (722,877 bytes), https://www.gutenberg.org/cache/epub/2701/pg2701.epub. chapter.paragraph: page_number = unit (0 = Etymology/Extracts front matter, 1-135 chapters, 136 = Epilogue), line_number = paragraph within the unit in Gutenberg #2701. Length-scaled density.
- *The Waste Land* (T. S. Eliot, 1922): Gutenberg pin `pg1321.epub` SHA-256 `1b805389ac80ebf7eb7a5d13afdefb9f5cd5eb01925da4b9170fb5fd845a9628` (82,684 bytes), https://www.gutenberg.org/cache/epub/1321/pg1321.epub. section.global-line: page_number = section (1-5), line_number = global poem line (printed lines 1-434), matching Eliot's own note citations.
- *Gravity's Rainbow* (Thomas Pynchon, 1973): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. episode.line: page_number = global episode (1-73; parts split 21/8/32/12), line_number = synthetic coordinate spread through the episode.
- *Infinite Jest* (David Foster Wallace, 1996): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. section.line: page_number = Carlisle section (1-192, Greg Carlisle, Elegant Complexity, 2007 — external numbering, not printed in the novel), line_number = synthetic coordinate. The 388 endnotes get anchors, not units.
- *Pale Fire* (Vladimir Nabokov, 1962): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. note.line: page_number = Kinbote commentary note-fragment (1-129), line_number = canonical poem line the note addresses (1-1000; canto ranges 1-166/167-500/501-834/835-999). Anchor cap: at most one short verbatim heading anchor (<=4 words) per note unit, so target phrases cannot reconstruct the poem.
- *House of Leaves* (Mark Z. Danielewski, 2000): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = unit (1-39: Foreword, Introduction, chapters I-XXIII, Exhibits One-Six, Appendix I A-F, Appendix II A-F, Appendix III), line_number = synthetic coordinate. Chapter titles are Zampano's 'Possible Chapter Titles' (Appendix I-A), not printed headings.
- *Dune* (Frank Herbert, 1965): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = global chapter (1-48; Book I 1-22, Book II 23-37, Book III 38-48 — guide numbering, not printed in the novel), line_number = synthetic coordinate. Chapters are unnumbered and untitled, headed by Irulan epigraphs.
- *The Shadow of the Torturer* (Gene Wolfe, 1980): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-35), line_number = synthetic coordinate spread through the chapter.
- *The Claw of the Conciliator* (Gene Wolfe, 1981): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-31), line_number = synthetic coordinate spread through the chapter.
- *The Sword of the Lictor* (Gene Wolfe, 1982): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-38), line_number = synthetic coordinate spread through the chapter.
- *The Citadel of the Autarch* (Gene Wolfe, 1983): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-38), line_number = synthetic coordinate spread through the chapter.
- *A Canticle for Leibowitz* (Walter M. Miller Jr., 1959): in copyright — no canonical EPUB, no checksum pin, reader-supplied file loads without hash refusal. chapter.line: page_number = chapter (1-30 continuous across Fiat Homo / Fiat Lux / Fiat Voluntas Tua), line_number = synthetic coordinate. Chapters are numbered (spelled out in many editions) and untitled.
- *The Waste Land* jurisdiction: public domain in the US/CA/NZ; in copyright in the UK/EU/AU until end-2035 (see `waste-land.json`).

---

## 🛠️ Verification Command

To verify local source files in `data/` against the checksum pins
(`data_sigs/SHA256SUMS.txt` and `metadata/SHA256SUMS.txt` are identical
copies covering all four works; `verify_data.py` also verifies the
1047-entry extracted-tree manifest and cross-checks these metadata pins):
```bash
python3 verify_data.py            # strict: missing downloads fail
python3 verify_data.py --allow-missing   # partial: verify what's present
# or, for the sums list alone:
sha256sum -c metadata/SHA256SUMS.txt
```
