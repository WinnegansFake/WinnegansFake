import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * God Emperor of Dune dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/god-emperor-of-dune-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "god-emperor-of-dune",
  "title": "God Emperor of Dune",
  "author": "Frank Herbert",
  "year": 1981,
  "shortTitle": "God Emperor",
  "totalUnits": 52,
  "unitType": "chapter",
  "totalAnnotations": 312,
  "verbatim": 5,
  "anchors": 307,
  "description": "Herbert's fourth Dune novel: Hadi Benotto's prologue, 50 epigraph chapters and the secret summation, 3,500 years into Leto's tyranny.",
  "indexing": "chapter.line: page_number = chapter (1-52), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1981 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Herbert 1981): no reproduced/pirated text. Units=52: Hadi Benotto prologue + 50 epigraph chapters + secret-summation epilogue (SuperSummary prologue/1-50/epilogue, ebook contents ch.1-50). Dune Notes lists 54 opening-quotation entries because ch.1 contains extra journal/Welbeck excerpts; Navigator counts 49 epigraphs - discrepancies in research file. No books/parts. page_number=unit 1-52, lines 1/19/37/55/73/91, 6/unit=312. Verbatim=5 short fragments read in Dune Notes. epub:null no pin; epigraph-sequential mapper validating 1+50+1, Stolen Journals/Oral History fingerprint, frame pieces matched by Benotto headings.",
  "epub": null,
  "registers": [
    {
      "id": "houses-imperium-politics",
      "name": "Houses & Imperium politics",
      "description": "Old Empire collapsing under Honored Matre conquest.",
      "count": 38
    },
    {
      "id": "bene-gesserit-breeding",
      "name": "Bene Gesserit & breeding",
      "description": "Odrade, Murbella and survival through synthesis.",
      "count": 38
    },
    {
      "id": "fremen-desert-ecology",
      "name": "Fremen & desert ecology",
      "description": "Chapterhouse desertified; worms return under Sisterhood control.",
      "count": 39
    },
    {
      "id": "spice-guild-choam",
      "name": "Spice, Guild & CHOAM",
      "description": "Melange after Rakis: hoards, synthesis and new worms.",
      "count": 40
    },
    {
      "id": "religion-manufactured-prophecy",
      "name": "Religion & manufactured prophecy",
      "description": "Missionaria teachings turned against fanaticism.",
      "count": 40
    },
    {
      "id": "epigraphs-histories",
      "name": "Epigraphs & rival histories",
      "description": "Coda, Odrade and Teg as archival voices.",
      "count": 40
    },
    {
      "id": "golden-path-tyranny",
      "name": "Golden Path & tyranny",
      "description": "Enforced peace as lesson humanity's bones remember.",
      "count": 39
    },
    {
      "id": "fish-speakers-and-siona",
      "name": "Fish Speakers & Siona",
      "description": "Women's army, Nayla's obedience and the prescience-proof line.",
      "count": 38
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Prologue: Hadi Benotto speech at Dar-es-Balat"
    },
    {
      "n": 2,
      "title": "Chapter 1 — Stolen Journals"
    },
    {
      "n": 3,
      "title": "Chapter 2 — Stolen Journals"
    },
    {
      "n": 4,
      "title": "Chapter 3 — Stolen Journals"
    },
    {
      "n": 5,
      "title": "Chapter 4 — Stolen Journals"
    },
    {
      "n": 6,
      "title": "Chapter 5 — Stolen Journals"
    },
    {
      "n": 7,
      "title": "Chapter 6 — Stolen Journals"
    },
    {
      "n": 8,
      "title": "Chapter 7 — Stolen Journals"
    },
    {
      "n": 9,
      "title": "Chapter 8 — Stolen Journals"
    },
    {
      "n": 10,
      "title": "Chapter 9 — Oral History"
    },
    {
      "n": 11,
      "title": "Chapter 10 — Stolen Journals"
    },
    {
      "n": 12,
      "title": "Chapter 11 — Stolen Journals"
    },
    {
      "n": 13,
      "title": "Chapter 12 — Stolen Journals"
    },
    {
      "n": 14,
      "title": "Chapter 13 — Stolen Journals"
    },
    {
      "n": 15,
      "title": "Chapter 14 — Stolen Journals"
    },
    {
      "n": 16,
      "title": "Chapter 15 — Stolen Journals"
    },
    {
      "n": 17,
      "title": "Chapter 16 — Oral History"
    },
    {
      "n": 18,
      "title": "Chapter 17 — Stolen Journals"
    },
    {
      "n": 19,
      "title": "Chapter 18 — Stolen Journals"
    },
    {
      "n": 20,
      "title": "Chapter 19 — Oral History"
    },
    {
      "n": 21,
      "title": "Chapter 20 — Stolen Journals"
    },
    {
      "n": 22,
      "title": "Chapter 21 — Stolen Journals"
    },
    {
      "n": 23,
      "title": "Chapter 22 — Stolen Journals"
    },
    {
      "n": 24,
      "title": "Chapter 23 — Stolen Journals"
    },
    {
      "n": 25,
      "title": "Chapter 24 — Stolen Journals"
    },
    {
      "n": 26,
      "title": "Chapter 25 — Oral History"
    },
    {
      "n": 27,
      "title": "Chapter 26 — Stolen Journals"
    },
    {
      "n": 28,
      "title": "Chapter 27 — Stolen Journals"
    },
    {
      "n": 29,
      "title": "Chapter 28 — Stolen Journals"
    },
    {
      "n": 30,
      "title": "Chapter 29 — Stolen Journals"
    },
    {
      "n": 31,
      "title": "Chapter 30 — Stolen Journals"
    },
    {
      "n": 32,
      "title": "Chapter 31 — Stolen Journals"
    },
    {
      "n": 33,
      "title": "Chapter 32 — Oral History"
    },
    {
      "n": 34,
      "title": "Chapter 33 — Stolen Journals"
    },
    {
      "n": 35,
      "title": "Chapter 34 — Stolen Journals"
    },
    {
      "n": 36,
      "title": "Chapter 35 — Stolen Journals"
    },
    {
      "n": 37,
      "title": "Chapter 36 — Stolen Journals"
    },
    {
      "n": 38,
      "title": "Chapter 37 — Stolen Journals"
    },
    {
      "n": 39,
      "title": "Chapter 38 — Stolen Journals"
    },
    {
      "n": 40,
      "title": "Chapter 39 — Stolen Journals"
    },
    {
      "n": 41,
      "title": "Chapter 40 — Stolen Journals"
    },
    {
      "n": 42,
      "title": "Chapter 41 — Stolen Journals"
    },
    {
      "n": 43,
      "title": "Chapter 42 — Stolen Journals"
    },
    {
      "n": 44,
      "title": "Chapter 43 — Stolen Journals"
    },
    {
      "n": 45,
      "title": "Chapter 44 — Stolen Journals"
    },
    {
      "n": 46,
      "title": "Chapter 45 — Stolen Journals"
    },
    {
      "n": 47,
      "title": "Chapter 46 — Stolen Journals"
    },
    {
      "n": 48,
      "title": "Chapter 47 — Stolen Journals"
    },
    {
      "n": 49,
      "title": "Chapter 48 — Stolen Journals"
    },
    {
      "n": 50,
      "title": "Chapter 49 — Stolen Journals"
    },
    {
      "n": 51,
      "title": "Chapter 50 — Stolen Journals"
    },
    {
      "n": 52,
      "title": "Epilogue: Hadi Benotto secret summation"
    }
  ],
  "series": {
    "title": "Dune Chronicles",
    "position": 4,
    "total": 6,
    "previous": {
      "id": "children-of-dune",
      "title": "Children of Dune"
    },
    "next": {
      "id": "heretics-of-dune",
      "title": "Heretics of Dune"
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
