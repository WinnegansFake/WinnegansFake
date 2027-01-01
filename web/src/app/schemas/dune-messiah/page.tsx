import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Dune Messiah dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/dune-messiah-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "dune-messiah",
  "title": "Dune Messiah",
  "author": "Frank Herbert",
  "year": 1969,
  "shortTitle": "Messiah",
  "totalUnits": 26,
  "unitType": "chapter",
  "totalAnnotations": 156,
  "verbatim": 5,
  "anchors": 151,
  "description": "Herbert's sequel: Bronso's prologue, 24 epigraph chapters and the Ghola's Hymn epilogue as 26 units, twelve years into Paul's jihad.",
  "indexing": "chapter.line: page_number = chapter (1-26), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1969 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Herbert 1969): no reproduced text, no pirated text; original glosses from Dune Notes epigraph index, SuperSummary and companions as cited. Units=26: Bronso prologue + 24 epigraph chapters + Ghola's Hymn epilogue (ebook contents/SuperSummary/Dune Notes); some companions merge to 23 chapters/24 sections - discrepancy recorded in research-dune-seq.md. No internal books/parts. chapter.line page_number=unit 1-26, lines 1/19/37/55/73/91, 6/unit=156. Verbatim=5 short epigraph fragments read in Dune Notes index; rest topic anchors, epigraphs glossed by source/function. epub:null, no pin; mapper=epigraph-sequential counter validating 1+24+1, fingerprint=epigraph attribution sequence.",
  "epub": null,
  "registers": [
    {
      "id": "houses-imperium-politics",
      "name": "Houses & Imperium politics",
      "description": "Old Empire collapsing under Honored Matre conquest.",
      "count": 19
    },
    {
      "id": "bene-gesserit-breeding",
      "name": "Bene Gesserit & breeding",
      "description": "Odrade, Murbella and survival through synthesis.",
      "count": 20
    },
    {
      "id": "fremen-desert-ecology",
      "name": "Fremen & desert ecology",
      "description": "Chapterhouse desertified; worms return under Sisterhood control.",
      "count": 20
    },
    {
      "id": "spice-guild-choam",
      "name": "Spice, Guild & CHOAM",
      "description": "Melange after Rakis: hoards, synthesis and new worms.",
      "count": 20
    },
    {
      "id": "religion-manufactured-prophecy",
      "name": "Religion & manufactured prophecy",
      "description": "Missionaria teachings turned against fanaticism.",
      "count": 20
    },
    {
      "id": "epigraphs-histories",
      "name": "Epigraphs & rival histories",
      "description": "Coda, Odrade and Teg as archival voices.",
      "count": 20
    },
    {
      "id": "conspiracy-gholas-face-dancers",
      "name": "Conspiracy, gholas & Face Dancers",
      "description": "Scytale, Hayt/Duncan, Bijaz and Tleilaxu biological statecraft.",
      "count": 19
    },
    {
      "id": "prescience-and-jihad",
      "name": "Prescience & jihad",
      "description": "Oracle sight as trap; sixty-one billion dead in Muad'dib's name.",
      "count": 18
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Prologue: Bronso of Ix death-cell interview"
    },
    {
      "n": 2,
      "title": "Chapter 1 — Muad'dib Concordance dedication"
    },
    {
      "n": 3,
      "title": "Chapter 2 — Proverbs of Muad'dib"
    },
    {
      "n": 4,
      "title": "Chapter 3 — Tleilaxu Theorem"
    },
    {
      "n": 5,
      "title": "Chapter 4 — Stilgar Chronicle, War College lecture"
    },
    {
      "n": 6,
      "title": "Chapter 5 — Irulan, Words of Muad'dib"
    },
    {
      "n": 7,
      "title": "Chapter 6 — Paul on his ascension"
    },
    {
      "n": 8,
      "title": "Chapter 7 — Ancient Fremen Saying"
    },
    {
      "n": 9,
      "title": "Chapter 8 — Irulan Report on St Alia"
    },
    {
      "n": 10,
      "title": "Chapter 9 — Steersman's Guide, Orgy as Tool of Statecraft"
    },
    {
      "n": 11,
      "title": "Chapter 10 — Tleilaxu Epigram"
    },
    {
      "n": 12,
      "title": "Chapter 11 — The Ghola Speaks, Alia's Commentary"
    },
    {
      "n": 13,
      "title": "Chapter 12 — Stilgar Commentary, Muad'dib's Travail"
    },
    {
      "n": 14,
      "title": "Chapter 13 — Hayt Chronicle, Book of Diatribes"
    },
    {
      "n": 15,
      "title": "Chapter 14 — Wormsong, the Dunebook"
    },
    {
      "n": 16,
      "title": "Chapter 15 — Yiam-el-Din, Book of Judgment"
    },
    {
      "n": 17,
      "title": "Chapter 16 — Tleilaxu Godbuk"
    },
    {
      "n": 18,
      "title": "Chapter 17 — Order in Council, Emperor Paul"
    },
    {
      "n": 19,
      "title": "Chapter 18 — Addenda to Orders in Council"
    },
    {
      "n": 20,
      "title": "Chapter 19 — Songs of Muad'dib, The Moon Falls Down"
    },
    {
      "n": 21,
      "title": "Chapter 20 — Dunebuk of Irulan, on Tibana"
    },
    {
      "n": 22,
      "title": "Chapter 21 — The Dune Gospels"
    },
    {
      "n": 23,
      "title": "Chapter 22 — Stilgar Commentary, Muad'dib on Law"
    },
    {
      "n": 24,
      "title": "Chapter 23 — History of Muad'dib, Children's Verse"
    },
    {
      "n": 25,
      "title": "Chapter 24 — Preamble to the Qizarate Creed"
    },
    {
      "n": 26,
      "title": "Epilogue: The Ghola's Hymn"
    }
  ],
  "series": {
    "title": "Dune Chronicles",
    "position": 2,
    "total": 6,
    "previous": {
      "id": "dune",
      "title": "Dune"
    },
    "next": {
      "id": "children-of-dune",
      "title": "Children of Dune"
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
