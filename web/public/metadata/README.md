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
