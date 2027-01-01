import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Children of Dune dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/children-of-dune-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "children-of-dune",
  "title": "Children of Dune",
  "author": "Frank Herbert",
  "year": 1976,
  "shortTitle": "Children",
  "totalUnits": 64,
  "unitType": "chapter",
  "totalAnnotations": 384,
  "verbatim": 5,
  "anchors": 379,
  "description": "Herbert's third Dune novel: Leto and Ghanima, Alia's possession and the Golden Path in 64 epigraph chapters.",
  "indexing": "chapter.line: page_number = chapter (1-64), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1976 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Herbert 1976): no reproduced/pirated text; original glosses from cited companions. Units=64 epigraph chapters (Dune Notes 1-64, SuperSummary/LitCharts ch.64, ebook contents 1-64); no prologue/epilogue/books/parts. page_number=chapter 1-64, lines 1/19/37/55/73/91, 6/ch=384. Verbatim=5 short epigraph fragments read in Dune Notes; rest anchors. epub:null no pin; epigraph-sequential mapper validating 64, attribution fingerprint (Harq al-Ada histories dominate).",
  "epub": null,
  "registers": [
    {
      "id": "houses-imperium-politics",
      "name": "Houses & Imperium politics",
      "description": "Old Empire collapsing under Honored Matre conquest.",
      "count": 48
    },
    {
      "id": "bene-gesserit-breeding",
      "name": "Bene Gesserit & breeding",
      "description": "Odrade, Murbella and survival through synthesis.",
      "count": 48
    },
    {
      "id": "fremen-desert-ecology",
      "name": "Fremen & desert ecology",
      "description": "Chapterhouse desertified; worms return under Sisterhood control.",
      "count": 48
    },
    {
      "id": "spice-guild-choam",
      "name": "Spice, Guild & CHOAM",
      "description": "Melange after Rakis: hoards, synthesis and new worms.",
      "count": 48
    },
    {
      "id": "religion-manufactured-prophecy",
      "name": "Religion & manufactured prophecy",
      "description": "Missionaria teachings turned against fanaticism.",
      "count": 48
    },
    {
      "id": "epigraphs-histories",
      "name": "Epigraphs & rival histories",
      "description": "Coda, Odrade and Teg as archival voices.",
      "count": 48
    },
    {
      "id": "abomination-and-possession",
      "name": "Abomination & possession",
      "description": "Pre-born memory: Alia possessed, Ghanima shielded, Leto allied with Harum.",
      "count": 48
    },
    {
      "id": "twins-and-golden-path",
      "name": "Twins & the Golden Path",
      "description": "Leto's metamorphosis chosen over Paul's refusal.",
      "count": 48
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1 — Words of the Mentat Duncan Idaho"
    },
    {
      "n": 2,
      "title": "Chapter 2 — Riddles of Arrakis, Harq al-Ada"
    },
    {
      "n": 3,
      "title": "Chapter 3 — Fremen song"
    },
    {
      "n": 4,
      "title": "Chapter 4 — Dictionary Royal"
    },
    {
      "n": 5,
      "title": "Chapter 5 — The Preacher at Arrakeen"
    },
    {
      "n": 6,
      "title": "Chapter 6 — Hayt Chronicle, Book of Diatribes"
    },
    {
      "n": 7,
      "title": "Chapter 7 — C.E.T. Commentaries"
    },
    {
      "n": 8,
      "title": "Chapter 8 — Revised Orange Catholic Bible"
    },
    {
      "n": 9,
      "title": "Chapter 9 — The Pedant Heresy"
    },
    {
      "n": 10,
      "title": "Chapter 10 — Lectures on Prescience, Harq al-Ada"
    },
    {
      "n": 11,
      "title": "Chapter 11 — Leto's Vow, after Harq al-Ada"
    },
    {
      "n": 12,
      "title": "Chapter 12 — Missionaria Protectiva Instruction Manual"
    },
    {
      "n": 13,
      "title": "Chapter 13 — Leto Commentary, after Harq al-Ada"
    },
    {
      "n": 14,
      "title": "Chapter 14 — Testament of Arrakis, Harq al-Ada"
    },
    {
      "n": 15,
      "title": "Chapter 15 — Book of Ghanima"
    },
    {
      "n": 16,
      "title": "Chapter 16 — Apocrypha of Muad'Dib"
    },
    {
      "n": 17,
      "title": "Chapter 17 — The Preacher at Arrakeen"
    },
    {
      "n": 18,
      "title": "Chapter 18 — Book of Leto, after Harq al-Ada"
    },
    {
      "n": 19,
      "title": "Chapter 19 — Stilgar, the Commentaries"
    },
    {
      "n": 20,
      "title": "Chapter 20 — Habbanya Lament"
    },
    {
      "n": 21,
      "title": "Chapter 21 — Book of Leto, after Harq al-Ada"
    },
    {
      "n": 22,
      "title": "Chapter 22 — Spacing Guild Manual, Law and Governance"
    },
    {
      "n": 23,
      "title": "Chapter 23 — The Preacher at Arrakeen"
    },
    {
      "n": 24,
      "title": "Chapter 24 — Ancient philosopher via Harq al-Ada"
    },
    {
      "n": 25,
      "title": "Chapter 25 — Preacher's Message to the Sisterhood"
    },
    {
      "n": 26,
      "title": "Chapter 26 — Muad'Dib to his Fedaykin"
    },
    {
      "n": 27,
      "title": "Chapter 27 — The Commentaries"
    },
    {
      "n": 28,
      "title": "Chapter 28 — Bene Gesserit Training Manual"
    },
    {
      "n": 29,
      "title": "Chapter 29 — Handbook of the Hajj"
    },
    {
      "n": 30,
      "title": "Chapter 30 — Irulan, Arrakeen War College lecture"
    },
    {
      "n": 31,
      "title": "Chapter 31 — Tagir Mohandis, Conversations with a Friend"
    },
    {
      "n": 32,
      "title": "Chapter 32 — Stilgar's Report to the Landsraad"
    },
    {
      "n": 33,
      "title": "Chapter 33 — Mentat Handbook"
    },
    {
      "n": 34,
      "title": "Chapter 34 — Azhar Book, Shamra"
    },
    {
      "n": 35,
      "title": "Chapter 35 — Pallmbasha, Lectures at Sietch Tabr"
    },
    {
      "n": 36,
      "title": "Chapter 36 — Leo Atreides II, His Voice"
    },
    {
      "n": 37,
      "title": "Chapter 37 — Panoplia Prophetica, Open-Ended Proof"
    },
    {
      "n": 38,
      "title": "Chapter 38 — Liet-Kynes, Arrakis Workbook"
    },
    {
      "n": 39,
      "title": "Chapter 39 — Mentat Handbook"
    },
    {
      "n": 40,
      "title": "Chapter 40 — Songs of Muad'Dib"
    },
    {
      "n": 41,
      "title": "Chapter 41 — Book of Kreos"
    },
    {
      "n": 42,
      "title": "Chapter 42 — Leto II to His Memory-Lives"
    },
    {
      "n": 43,
      "title": "Chapter 43 — Apocrypha of Muad'Dib"
    },
    {
      "n": 44,
      "title": "Chapter 44 — Dune Catastrophe, after Harq al-Ada"
    },
    {
      "n": 45,
      "title": "Chapter 45 — Lament for Leto II"
    },
    {
      "n": 46,
      "title": "Chapter 46 — Words of My Father, via Harq al-Ada"
    },
    {
      "n": 47,
      "title": "Chapter 47 — Lines at the Shrine of an Atreides Duke"
    },
    {
      "n": 48,
      "title": "Chapter 48 — Dune Catastrophe, after Harq al-Ada"
    },
    {
      "n": 49,
      "title": "Chapter 49 — Letter to CHOAM attributed to the Preacher"
    },
    {
      "n": 50,
      "title": "Chapter 50 — Kalima, Shuloch Commentary"
    },
    {
      "n": 51,
      "title": "Chapter 51 — Bene Gesserit Private Reports"
    },
    {
      "n": 52,
      "title": "Chapter 52 — Fedaykin Compact"
    },
    {
      "n": 53,
      "title": "Chapter 53 — Arrakis, the Transformation, Harq al-Ada"
    },
    {
      "n": 54,
      "title": "Chapter 54 — Revised Orange Catholic Bible, Arran"
    },
    {
      "n": 55,
      "title": "Chapter 55 — Story of Liet-Kynes, Harq al-Ada"
    },
    {
      "n": 56,
      "title": "Chapter 56 — Arrakeen Catastrophe, after Harq al-Ada"
    },
    {
      "n": 57,
      "title": "Chapter 57 — Spacing Guild Handbook"
    },
    {
      "n": 58,
      "title": "Chapter 58 — Holy Metamorphosis, Harq al-Ada"
    },
    {
      "n": 59,
      "title": "Chapter 59 — Mahdinate analysis, Harq al-Ada"
    },
    {
      "n": 60,
      "title": "Chapter 60 — Preacher at Arrakeen, after Harq al-Ada"
    },
    {
      "n": 61,
      "title": "Chapter 61 — Prescient Vision, Harq al-Ada"
    },
    {
      "n": 62,
      "title": "Chapter 62 — Harq al-Ada Biography of Leto"
    },
    {
      "n": 63,
      "title": "Chapter 63 — Butlerian Jihad, Harq al-Ada"
    },
    {
      "n": 64,
      "title": "Chapter 64 — Saying attributed to Lu Tung-pin"
    }
  ],
  "series": {
    "title": "Dune Chronicles",
    "position": 3,
    "total": 6,
    "previous": {
      "id": "dune-messiah",
      "title": "Dune Messiah"
    },
    "next": {
      "id": "god-emperor-of-dune",
      "title": "God Emperor of Dune"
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
