import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Heretics of Dune dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/heretics-of-dune-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "heretics-of-dune",
  "title": "Heretics of Dune",
  "author": "Frank Herbert",
  "year": 1984,
  "shortTitle": "Heretics",
  "totalUnits": 47,
  "unitType": "chapter",
  "totalAnnotations": 282,
  "verbatim": 5,
  "anchors": 277,
  "description": "Herbert's fifth Dune novel: the Scattering returns — Honored Matres, Teg and Sheeana in 47 epigraph chapters.",
  "indexing": "chapter.line: page_number = chapter (1-47), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1984 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Herbert 1984): no reproduced/pirated text. Units=47 epigraph chapters (Dune Notes 1-47, PagePosse 47 sections); no prologue/epilogue/books/parts. page_number=chapter 1-47, lines 1/19/37/55/73/91, 6/ch=282. Verbatim=5 short fragments read in Dune Notes; rest anchors. epub:null no pin; epigraph-sequential mapper validating 47, BG-archive attribution fingerprint.",
  "epub": null,
  "registers": [
    {
      "id": "houses-imperium-politics",
      "name": "Houses & Imperium politics",
      "description": "Old Empire collapsing under Honored Matre conquest.",
      "count": 35
    },
    {
      "id": "bene-gesserit-breeding",
      "name": "Bene Gesserit & breeding",
      "description": "Odrade, Murbella and survival through synthesis.",
      "count": 35
    },
    {
      "id": "fremen-desert-ecology",
      "name": "Fremen & desert ecology",
      "description": "Chapterhouse desertified; worms return under Sisterhood control.",
      "count": 35
    },
    {
      "id": "spice-guild-choam",
      "name": "Spice, Guild & CHOAM",
      "description": "Melange after Rakis: hoards, synthesis and new worms.",
      "count": 35
    },
    {
      "id": "religion-manufactured-prophecy",
      "name": "Religion & manufactured prophecy",
      "description": "Missionaria teachings turned against fanaticism.",
      "count": 35
    },
    {
      "id": "epigraphs-histories",
      "name": "Epigraphs & rival histories",
      "description": "Coda, Odrade and Teg as archival voices.",
      "count": 36
    },
    {
      "id": "honored-matres-scattering",
      "name": "Honored Matres & Scattering",
      "description": "Dama, Logno, Junction and the enemy behind them.",
      "count": 36
    },
    {
      "id": "teg-sheeana-no-ships",
      "name": "Teg, Sheeana & no-ships",
      "description": "Bashar's speed, worm-riding girl and prescience-proof ships.",
      "count": 35
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1 — Apocrypha of Arrakis"
    },
    {
      "n": 2,
      "title": "Chapter 2 — Leto II"
    },
    {
      "n": 3,
      "title": "Chapter 3 — Bene Gesserit Analysis"
    },
    {
      "n": 4,
      "title": "Chapter 4 — Bene Gesserit Teaching"
    },
    {
      "n": 5,
      "title": "Chapter 5 — Tleilaxu Question, Muad'dib Speaks"
    },
    {
      "n": 6,
      "title": "Chapter 6 — Rakian Aphorism"
    },
    {
      "n": 7,
      "title": "Chapter 7 — Teachings of the Golden Path, BG Archives"
    },
    {
      "n": 8,
      "title": "Chapter 8 — Metamorphosis of Leto II peroration"
    },
    {
      "n": 9,
      "title": "Chapter 9 — Assessment of Ix, BG Archives"
    },
    {
      "n": 10,
      "title": "Chapter 10 — Taraza conversational record"
    },
    {
      "n": 11,
      "title": "Chapter 11 — Bene Gesserit Analysis"
    },
    {
      "n": 12,
      "title": "Chapter 12 — BG response to Ixian probe proposal"
    },
    {
      "n": 13,
      "title": "Chapter 13 — BG Council notes"
    },
    {
      "n": 14,
      "title": "Chapter 14 — Analysis of the Tyrant, Taraza File"
    },
    {
      "n": 15,
      "title": "Chapter 15 — Chenoeh, Conversations with Leto II"
    },
    {
      "n": 16,
      "title": "Chapter 16 — BG Council Proceedings"
    },
    {
      "n": 17,
      "title": "Chapter 17 — Bene Gesserit Coda"
    },
    {
      "n": 18,
      "title": "Chapter 18 — Leto II, Dar-es-Balat Records"
    },
    {
      "n": 19,
      "title": "Chapter 19 — BG Analysis"
    },
    {
      "n": 20,
      "title": "Chapter 20 — The Scattering, BG Analysis"
    },
    {
      "n": 21,
      "title": "Chapter 21 — Leto II, Dar-es-Balat Records"
    },
    {
      "n": 22,
      "title": "Chapter 22 — Assessment of Ix, BG Archives"
    },
    {
      "n": 23,
      "title": "Chapter 23 — Guide to Trial and Error, BG Archives"
    },
    {
      "n": 24,
      "title": "Chapter 24 — Dar-es-Balat museum display"
    },
    {
      "n": 25,
      "title": "Chapter 25 — Leadership Secrets of the Bene Gesserit"
    },
    {
      "n": 26,
      "title": "Chapter 26 — Jokes of Ancient Dune, BG Archives"
    },
    {
      "n": 27,
      "title": "Chapter 27 — Atreides Manifesto, first draft"
    },
    {
      "n": 28,
      "title": "Chapter 28 — Taraza, Argument in Council"
    },
    {
      "n": 29,
      "title": "Chapter 29 — Atreides Manifesto, BG Archives"
    },
    {
      "n": 30,
      "title": "Chapter 30 — Dar-es-Balat museum guide"
    },
    {
      "n": 31,
      "title": "Chapter 31 — Songs of Gurney Halleck, Dar-es-Balat"
    },
    {
      "n": 32,
      "title": "Chapter 32 — Missionaria Protectiva inner teachings"
    },
    {
      "n": 33,
      "title": "Chapter 33 — Songs of the Scattering"
    },
    {
      "n": 34,
      "title": "Chapter 34 — Leto II, Voice of Dar-es-Balat"
    },
    {
      "n": 35,
      "title": "Chapter 35 — Leto II to Hwi Noree, Dar-es-Balat"
    },
    {
      "n": 36,
      "title": "Chapter 36 — Stories of Hidden Wisdom, Oral History of Rakis"
    },
    {
      "n": 37,
      "title": "Chapter 37 — Leto II, Dar-es-Balat"
    },
    {
      "n": 38,
      "title": "Chapter 38 — Atreides assertion, BG Archives"
    },
    {
      "n": 39,
      "title": "Chapter 39 — Mentat Handbook"
    },
    {
      "n": 40,
      "title": "Chapter 40 — Darwi Odrade, Argument in Council"
    },
    {
      "n": 41,
      "title": "Chapter 41 — Lady Jessica, Wisdom of Arrakis"
    },
    {
      "n": 42,
      "title": "Chapter 42 — Ancient Drinking Toast"
    },
    {
      "n": 43,
      "title": "Chapter 43 — Lessons of Arrakis"
    },
    {
      "n": 44,
      "title": "Chapter 44 — Sign over Arrakeen Landing Field"
    },
    {
      "n": 45,
      "title": "Chapter 45 — Theodore Roethke, Dar-es-Balat"
    },
    {
      "n": 46,
      "title": "Chapter 46 — Leto I, BG Archives"
    },
    {
      "n": 47,
      "title": "Chapter 47 — Taraza, Argument in Council"
    }
  ],
  "series": {
    "title": "Dune Chronicles",
    "position": 5,
    "total": 6,
    "previous": {
      "id": "god-emperor-of-dune",
      "title": "God Emperor of Dune"
    },
    "next": {
      "id": "chapterhouse-dune",
      "title": "Chapterhouse: Dune"
    }
  }
};

export const metadata: Metadata = {
  title: `${WORK.title} Dossier | WinnegansFake`,
  description: WORK.description,
};

export default function SchemaPage() {
  return <WorkDossier work={WORK} />;
}
