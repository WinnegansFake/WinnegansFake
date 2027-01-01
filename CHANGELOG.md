# Changelog

All notable changes to the **WinnegansFake** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [5.0.0] - 2026-12-28

### Added
- **21 new works (5,988 annotations; 45 works / 15,733 annotations total)**, each with analytical registers (8 per work; *Don Quixote* 7), a tabbed schemas dossier (threads / registers / units / indexing & EPUB) with hero art at `images/<id>-hero.jpg`, library/home cards, search/coverage wiring, sitemap entry, and unit.line indexing:
  - Classical epics: *The Iliad* (24 books, 144; Butler prose) and *The Aeneid* (12 books, 72; Mackail prose), joining the *Odyssey*.
  - Public-domain novels: *Don Quixote* (126 sequential chapters across both parts, 756; Ormsby) and *Tristram Shandy* (58 chapter-group units across nine volumes, 348).
  - Maximalist moderns: Bolaño's *2666* (50 sections, 300), DeLillo's *Underworld* (45 units, 270), Gaddis's *The Recognitions* (22 part-chapter units, 132), Nabokov's *Ada* (69 part-chapter units, 414).
  - Gibson's Blue Ant trilogy completed: *Pattern Recognition* (43 chapters, 258), *Spook Country* (84, 504), *Zero History* (87, 522), titled-chapter mapping.
  - Herbert's *Dune* completed to six: *Dune Messiah* (26, 156), *Children of Dune* (64, 384), *God Emperor of Dune* (52, 312), *Heretics of Dune* (47, 282), *Chapterhouse: Dune* (48, 288), epigraph-sequential mapping.
  - Wolfe's coda *The Urth of the New Sun* (51 chapters, 306) and Tolkien: *The Silmarillion* (28, 168), *The Fellowship of the Ring* (22, 132), *The Two Towers* (21, 126), *The Return of the King* (19, 114), titled-chapter mapping.
- **Cross-work search**: search page and modal search all 45 works by default ("All Works" tab first), keeping per-work tabs/filters; rendered results capped at 200 with a narrowing hint.
- **Series navigation**: eight series defined in `@winnegans/core` (Sprawl, Bridge, Blue Ant, Divine Comedy, Book of the New Sun + Urth, Dune Chronicles, Lord of the Rings + Silmarillion, Classical Epics) with library grouping in reading order and prev/next-volume controls in both readers.
- **Footer dossier links** for all 45 works (Finnegans Wake links to `/sigla`, its constellation dossier).
- **Unified bookmarks/progress**: one `wf_library_state_v2` record holds bookmarks and per-work read progress for every work, with backward-compatible migration from the v4 bookmark cookie, `wf_bookmarks_backup`, and `wf_read_pages_<work>` keys (legacy bookmarks without a workId are Finnegans Wake; legacy keys are still written for downgrade compatibility).
- **EPUB mappers** for every new work in `@winnegans/epub-reader` (shared by web and React readers): titled-chapter (Blue Ant, Urth, Tolkien), epigraph-sequential Dune sequels, sequential units (2666 sections with part resets, Underworld, Recognitions, Ada), and Gutenberg heading splits (Iliad/Aeneid books, Don Quixote chapters counted sequentially across the Part II numbering restart, Tristram Shandy volume/chapter groups incl. Slawkenbergius's Tale). Synthetic fixture tests in `tests/round2.test.ts`.
- **Public-domain checksum pins** (SHA-256) for the canonical Project Gutenberg EPUBs of *The Iliad* (#2199), *The Aeneid* (#22456), *Don Quixote* (#996), and *Tristram Shandy* (#39270). In-copyright works carry no canonical EPUB and no checksum pin: the reader supplies their own file and any edition loads without a hash refusal.

### Fixed
- *Ada* / *The Recognitions*: stripped non-schema `anchor_type` from 546 annotations and normalized 455 annotation ids to page.line form.
- *Pale Fire* notes 107-109: canto metadata corrected to Canto Three (poem lines 501-872; Canto Four is 873-999) in corpus, registry, metadata, and dossier.
- *Infinite Jest*: missing `section` field added to sections 97-192; register slug `entertainment-and-the-samzidat` renamed to `entertainment-and-the-samizdat` across annotations, registry, metadata, and dossier.
- Public annotation copies, per-work and monolithic search indexes (15,733 entries), coverage matrix, and `works.json` regenerated for all 45 works.

### Changed
- Version 5.0.0 in lockstep across root, web, and all packages (8 package.json files).
- Validator/schema bounds extended per work (Iliad/Aeneid line <= 1000, <= 200 elsewhere); division types extended with `chapter-group`.

---

## [4.0.0] - 2026-12-28

### Added
- **18 new works (6,350 annotations; 24 works / 9,745 annotations total)**, each with 8 analytical registers, a schemas dossier with hero art, library/home cards, search/coverage wiring, and unit.line indexing:
  - Dante completed: *Purgatorio* and *Paradiso* (33 cantos each, 198 annotations each, verbatim Longfellow lines).
  - Gibson's Bridge trilogy: *Virtual Light* (39 chapters, 234), *Idoru* (46, 276), *All Tomorrow's Parties* (73, 438), titled-chapter mapping.
  - *The Odyssey* (24 books, 144; Butler prose, book.paragraph), *Moby-Dick* (units 0-136 incl. Etymology/Extracts and Epilogue, 832; chapter.paragraph), *The Waste Land* (5 sections, 112; section.global-line 1-434).
  - *Gravity's Rainbow* (73 episodes, 438), *Infinite Jest* (192 sections, 1,152 — section numbering credited to Greg Carlisle, *Elegant Complexity* (2007); not printed in the novel), *Pale Fire* (129 Kinbote notes, 774; line_number = poem line, at most one short verbatim heading anchor of four words or fewer per note so the poem cannot be reconstructed), *House of Leaves* (39 units, 234), *Dune* (48 epigraph chapters 22/15/11, 288).
  - Wolfe's *Book of the New Sun*: *The Shadow of the Torturer* (35, 210), *The Claw of the Conciliator* (31, 186), *The Sword of the Lictor* (38, 228), *The Citadel of the Autarch* (38, 228), titled chapters.
  - *A Canticle for Leibowitz* (30 spelled-number chapters, 180).
- **EPUB mappers** for every new work in `@winnegans/epub-reader` (shared by web and React readers): titled-heading reuse (Bridge, New Sun), Dune epigraph-sequential with part resets, Infinite Jest section-sequential (endnotes dropped after 192), House of Leaves sequential, Pale Fire note sequence, Gravity's Rainbow episodes with part resets, Canticle spelled-number chapters, and Gutenberg splits (Dante cantos, Odyssey books, Moby-Dick chapters, Waste Land sections).
- **Public-domain checksum pins** (SHA-256) for the canonical Project Gutenberg EPUBs of *Purgatorio* (#1002), *Paradiso* (#1003), *Odyssey* (#1727), *Moby-Dick* (#2701), and *The Waste Land* (#1321). *The Waste Land* is public domain in the US but remains in copyright in the UK/EU/Australia until the end of 2035 (public domain there from 1 January 2036); it is registered accordingly.
- **In-copyright works carry no canonical EPUB and no checksum pin**: the reader supplies their own file and any edition loads without a hash refusal.
- Hero art: public-domain Doré engravings (Purgatorio/Paradiso), Waterhouse's *Ulysses and the Sirens* (1891, Odyssey), Rockwell Kent's *The Whale* (1930, Moby-Dick; life+70 jurisdictions until end-2041); original generated art for the other fourteen works. Credits on each dossier.
- Data-driven search modal/page, coverage heatmap (all 24 works), reader, EPUB source presets, and acoustic player; `tests/allbooks.test.ts` (per-spec counts, synthetic Dune/Infinite Jest/House of Leaves/Pale Fire/Canticle mapper tests).

### Changed
- Version 4.0.0 in lockstep across root, web, and all packages (8 package.json files).
- Validator/schema bounds per work (Pale Fire line <= 1000, Waste Land <= 434, generous paragraph bounds for Moby-Dick/Odyssey, <= 200 elsewhere); division types extended with `section` and `note`.

---

## [3.0.0] - 2026-12-27

### Added
- **William Gibson's *Count Zero* (1986) and *Mona Lisa Overdrive* (1988) as the fifth and sixth works**, completing the Sprawl trilogy:
  - Chapter-unit indexing mirroring Inferno's canto model: `page_number` is the titled chapter (Count Zero 1-36, Mona Lisa Overdrive 1-45), `line_number` a synthetic coordinate within the chapter (corpus spread 1-91; the reader segments chapter prose into a 100-line proportional grid). Citations read `CZ chapter.line` and `MLO chapter.line`.
  - 36 + 45 chapter annotation files (10 annotations each, 810 total) across eight registers per work, reusing the shared Neuromancer register ids (`cyberspace-matrix`, `corporate-zaibatsu-power`, `body-modification-cybernetics`, `sprawl-cyberpunk-slang`) plus `hardboiled-noir-intertext`, `loa-and-vodou`, `art-and-boxes`, `extraction-and-mercenaries` (Count Zero) and `ai-consciousness-pantheon`, `loa-and-vodou`, `simstim-and-celebrity`, `aleph-and-transcendence` (Mona Lisa Overdrive).
  - Registry, metadata (`metadata/count-zero.json`, `metadata/mona-lisa-overdrive.json` with verified chapter title lists), validators (chapter bounds 36/45), search indexes, coverage heatmap, library/home cards, schemas dossiers, and tests wired following the Inferno/Neuromancer patterns.
  - **No canonical EPUB and no checksum pin** for either work: the reader supplies their own file and any edition loads without a hash refusal. The Inferno canto heading split is generalized into a sequence-aware `TitledChapterMapper` (`@winnegans/epub-reader`) that maps spine documents/segments to chapters by titled heading in reading order — repeated titles (Count Zero ch. 17/36 "The Squirrel Wood"; Mona Lisa Overdrive ch. 29/32 "Winter Journey", ch. 35/38 "The Factory War") land on successive chapters — with a sequential fallback for untitled chapter breaks. Web and React readers delegate to the shared mapper.

### Changed
- Version 3.0.0 in lockstep across root, web, and all packages.

---

## [2.5.0] - 2026-12-22

### Added
- **Inferno dossier and library hero**: `/schemas/inferno` dossier page (nine circles, eight registers, 34 cantos, indexing/EPUB guide) and a library hero card, illustrated with public-domain Gustave Doré engravings (1861, via Wikimedia Commons).
- **Canonical Inferno EPUB checksum pin**: Project Gutenberg #1001 no-images EPUB (`pg1001.epub`) SHA-256 pinned in the registry and metadata and verified on load.

### Fixed
- **Inferno EPUB loading**: heading-based canto mapping (page N is now Canto N; front matter no longer shifts every canto and Canto XXXIV is reachable), verse lines preserved so line N is verse line N, and the Gutenberg preset now routes to download-then-select instead of fetching the landing page.
- **Inferno annotation anchors**: all 204 target phrases are now verbatim Longfellow on their claimed line, so reader highlights land; topic labels preserved in glosses.
- **Neuromancer coda overflow**: pp.291–292 annotations were ingest-spacing errors duplicating p.290 topics (the novel ends at p.290); refiled onto p.290 and validators tightened to the declared pagination.
- **Audio/crypto hardening**: EPUB checksum mismatch now refuses to load without an explicit override (file, URL, and auto-load paths), "signatures" relabeled honestly as checksums, `verify_data.py` actually verifies the manifest and all-works sums, the historic Joyce recording button renders again, speech chunking/voice-listener/Web-Audio-failure fixes, https-only mirrors with an honest verified badge, `annotation_text` length cap, EPUB size caps, and DualPane keyboard scoping.

### Changed
- Behavior: mismatched or unverifiable EPUBs require an explicit override; plain-http EPUB URLs and oversize EPUBs are refused; `verify_data.py` strict mode fails on missing downloads.

---

## [2.4.0] - 2026-12-21

### Added
- **Dante Alighieri's *Inferno* (Longfellow translation, 1867) as the fourth work**:
  - Indexed by canto and verse line (`Inf. canto.line`): `page_number` is the canto (1-34), `line_number` is the actual line within the canto (4,720 lines total). Schema, `validate.js`, and the validator package extended for canto files and line numbers above 60.
  - 34 canto annotation files with original glosses across eight registers: `infernal-topography`, `contrapasso`, `classical-mythology`, `theology-scholastic`, `florentine-politics`, `virgil-and-guidance`, `vernacular-poetics`, and `sinners-and-encounters`.
  - Registry, metadata, search index, reader/EPUB canto mapping, and tests wired following the Neuromancer/Ulysses patterns; work id is `inferno` everywhere.

---

## [2.2.0] - 2026-09-28

### Added
- **William Gibson's *Neuromancer* (1984) Digital Humanities Corpus**:
  - Full corpus integration of William Gibson's seminal cyberpunk masterwork into the WinnegansFake digital humanities architecture.
  - Complete 24-chapter annotation coverage across all 4 parts (*Chiba City Blues*, *The Shopping Expedition*, *Midnight in the Rue Jules Verne*, *The Straylight Run*).
  - 109 annotated pages and 238 scholarly annotations exploring cyberspace matrix architectures, Ono-Sendai decks, Black Clinics, AI consciousness (Wintermute / Neuromancer duality), Cornell box assemblages, Burroughs semiotic warfare, and cyberpunk etymology.
  - Integration of foundational scholarship from Paul Brians (WSU), Graham J. Murphy (Palgrave 2024), Lance Olsen (Borgo), Scott Bukatman (*Terminal Identity*), N. Katherine Hayles (*How We Became Posthuman*), and Larry McCaffery (*Storming the Reality Studio*).
  - Seven dedicated cyberpunk analytical registers: `cyberspace-matrix`, `sprawl-cyberpunk-slang`, `body-modification-cybernetics`, `corporate-zaibatsu-power`, `ai-consciousness-pantheon`, `hardboiled-noir-intertext`, and `chiba-sprawl-geography`.
  - Interactive Matrix Dossier and Schema Explorer at `/schemas/neuromancer`.
- **Client-Side Cryptographic Verification & Alternate EPUB Mirrors**:
  - Real-time in-browser Web Crypto API verification (`crypto.subtle.digest('SHA-256')`) in `EpubSourceModal` and reader components.
  - Automated zero-knowledge verification ensuring the user's local EPUB matches the canonical Ace Books 2004 20th Anniversary Edition (SHA-256: `d9126751d244b5299f683f527904eeb3883a3fb1e66eab4a3ee524bdbe98944f`, MD5: `cb50fb42dfbe448d2d6edb49f70f591d`, 396,263 bytes).
  - Comprehensive directory of verified alternate download mirrors and catalog sources (BDeBooks book catalog, BDeBooks download gateway, BDeBooks CDN direct payload, Internet Archive lending library, Open Library).
  - Resilient anchor fallback parsing (`<a id="p{N}">`) in `@winnegans/epub-reader` with chapter heading fallback alignment for non-canonical scans.
  - Cryptographic catalog entries in `metadata/editions.json`, `metadata/neuromancer.json`, and `metadata/SHA256SUMS.txt`.
- **Multi-Monograph Dissertation Reader**:
  - Added new academic dissertations: *The Anatomy of the City* (Ulysses spatial & bodily schema) and *Sigla, Graph Theory, and Cybernetics* (algorithmic Joyce & digital humanities).
  - Interactive multi-monograph reader at `/dissertations` and `/dissertations/[id]`.
- **Library Coverage & Visual Assets**:
  - Multi-work visual artwork assets for Finnegans Wake, Ulysses, Neuromancer, and the Universal Library.
  - Multi-work coverage matrix and heatmap at `/library/coverage`.

---

## [2.1.0] - 2026-09-16

### Added
- **Multi-Work Modernist Digital Humanities Architecture**:
  - Full support for multi-work literary cataloging across James Joyce's *Finnegans Wake* (1939) and *Ulysses* (1922).
  - New `@winnegans/core` universal work definition system (`WorkDefinition`, `DivisionInfo`, `getAllWorks`).
  - Unified annotations directory structure partitioned cleanly by title: `annotations/finneganswake/` and `annotations/ulysses/`.
- **Complete 18-Episode Ulysses Annotation Pilot**:
  - Landmark opening annotations for all 18 episodes of *Ulysses* (Telemachus, Nestor, Proteus, Calypso, Lotus Eaters, Hades, Aeolus, Lestrygonians, Scylla and Charybdis, Wandering Rocks, Sirens, Cyclops, Nausicaa, Oxen of the Sun, Circe, Eumaeus, Ithaca, Penelope).
  - Full Gilbert/Linati schema integration (scenes, hours, organs, arts, colors, symbols, techniques) and Homeric correspondences.
- **Dedicated Universal Corpus Search**:
  - New full-page search route at `/search` supporting real-time querying, work filtering (All, FW, Ulysses), register filtering, and field scopes (lemmas, glosses, scholars, registers, tags).
  - Chunked client search indices (`search_index_finneganswake.json` and `search_index_ulysses.json`) alongside monolithic `search_index.json`.
- **Reading Progress Tracker**:
  - In-browser reading progress tracker persisted to `localStorage` per work.
  - One-click "Mark Page as Read" toggle in the reader navigation bar with dynamic completion percentage and progress bar.
- **Start a Book Club Guide & Toolkit**:
  - New dedicated `/bookclub` route with curriculum, 4 reading paces (including the 28-year Venice Public Library pace), meeting agendas, and copyable invite generator.
  - Offline Facilitator Toolkit with one-click printable meeting worksheet.
  - Top navigation banner and homepage feature spotlight.
- **Canonical Chapter Boundary Validation**:
  - Enforced strict canonical page range validation in `validate.js` and `@winnegans/validator` (`FW_CHAPTER_PAGE_RANGES` and `ULYSSES_EPISODE_PAGE_RANGES`).
  - Automated prevention of misplaced duplicate page files across chapters or episodes.
- **SEO & Discoverability**:
  - Dynamic `sitemap.ts` and `robots.ts` mapping all static and digital humanities routes for `winnegansfake.com`.

### Fixed
- **Ulysses Reader Header and Notice Bleed**:
  - Fixed hardcoded "Finnegans Wake" strings in fullscreen Zen mode header and fallback EPUB notices when viewing *Ulysses*.
  - Added public domain notice for *Ulysses* (1922) and accurate U.S. CTEA statutory protection notice through December 31, 2035 (entering public domain on January 1, 2036) for *Finnegans Wake*.
- **Duplicate File Overwrite Bug**:
  - Removed duplicate misplaced files `annotations/finneganswake/book_2/chapter_2/page_257.json` and `annotations/finneganswake/book_3/chapter_2/page_424.json`.
  - Unified legitimate annotations into canonical locations: Book 2 Chapter 1 Page 257 (with authentic 7th thunderword) and restored the rich 7.5 KB Book 3 Chapter 1 Page 424.
- **Phantom Files Replacement**:
  - Replaced empty or synthetic placeholder files (pages 001, 002, 400, 401, 402, 591, 592) with authentic bibliographic, editorial, and structural threshold annotations.
- **Register Count & Upstream Repository Alignment**:
  - Unified analytical registers to 19 across `@winnegans/core`, `web/src/lib/constants.ts`, and scholarly monographs.
  - Corrected `UPSTREAM_OWNER` in `packages/core/src/github.ts` and `GITHUB_REPO_URL` in `packages/core/src/works.ts` to `WinnegansFake/WinnegansFake`.

---

## [1.0.0] - 2026-09-10

### Initial Release
- **Zero-Copyright Architecture**: Strict separation of copyrighted raw EPUB text and open-source line-indexed metadata (`PPP.LL` coordinates).
- **Core Package Suite**:
  - `@winnegans/core`: Coordinate parsing, schemas, and register definitions.
  - `@winnegans/react`: Universal line annotator and reader components.
  - `@winnegans/validator`: JSON Schema Draft 2020-12 validator with copyright phrase length limits ($\le 150$ characters).
  - `@winnegans/epub-reader`: Pure client-side browser EPUB unpacking using Web Workers.
  - `@winnegans/theme`: Scholarly dark and sepia aesthetic palettes.
- **Full Corpus Coverage**: Initial line-indexed metadata across all 628 canonical pages of *Finnegans Wake*.
- **Next.js 16 Web Application**: Interactive reader with side-by-side annotations, in-browser EPUB rendering, and GitHub PR submission.
