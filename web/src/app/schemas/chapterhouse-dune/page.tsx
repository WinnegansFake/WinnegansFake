import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Chapterhouse: Dune dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/chapterhouse-dune-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "chapterhouse-dune",
  "title": "Chapterhouse: Dune",
  "author": "Frank Herbert",
  "year": 1985,
  "shortTitle": "Chapterhouse",
  "totalUnits": 48,
  "unitType": "chapter",
  "totalAnnotations": 288,
  "verbatim": 5,
  "anchors": 283,
  "description": "Herbert's sixth Dune novel: Odrade, Murbella and the Bene Gesserit net in 48 epigraph chapters.",
  "indexing": "chapter.line: page_number = chapter (1-48), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1985 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Herbert 1985): no reproduced/pirated text. Units=48 epigraph chapters (Dune Notes 1-48, SuperSummary chapters 38-48); PagePosse/Navigator 46 merges final units - discrepancy in research file. No prologue/epilogue/books/parts; dedication dossier-level. page_number=chapter 1-48, lines 1/19/37/55/73/91, 6/ch=288. Verbatim=5 short fragments read in Dune Notes. epub:null no pin; epigraph-sequential mapper validating 48, Coda/Odrade attribution fingerprint.",
  "epub": null,
  "registers": [
    {
      "id": "houses-imperium-politics",
      "name": "Houses & Imperium politics",
      "description": "Old Empire collapsing under Honored Matre conquest.",
      "count": 36
    },
    {
      "id": "bene-gesserit-breeding",
      "name": "Bene Gesserit & breeding",
      "description": "Odrade, Murbella and survival through synthesis.",
      "count": 36
    },
    {
      "id": "fremen-desert-ecology",
      "name": "Fremen & desert ecology",
      "description": "Chapterhouse desertified; worms return under Sisterhood control.",
      "count": 36
    },
    {
      "id": "spice-guild-choam",
      "name": "Spice, Guild & CHOAM",
      "description": "Melange after Rakis: hoards, synthesis and new worms.",
      "count": 36
    },
    {
      "id": "religion-manufactured-prophecy",
      "name": "Religion & manufactured prophecy",
      "description": "Missionaria teachings turned against fanaticism.",
      "count": 36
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
      "id": "odrade-murbella-net",
      "name": "Odrade, Murbella & the Net",
      "description": "Succession, Duncan's visions and Daniel and Marty.",
      "count": 36
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1 — Bene Gesserit Coda"
    },
    {
      "n": 2,
      "title": "Chapter 2 — Leto II, God Emperor"
    },
    {
      "n": 3,
      "title": "Chapter 3 — Zensufi Master"
    },
    {
      "n": 4,
      "title": "Chapter 4 — Bene Gesserit Coda"
    },
    {
      "n": 5,
      "title": "Chapter 5 — Bene Gesserit Coda"
    },
    {
      "n": 6,
      "title": "Chapter 6 — Leto II via Vether Bebe"
    },
    {
      "n": 7,
      "title": "Chapter 7 — Zensunni Whip"
    },
    {
      "n": 8,
      "title": "Chapter 8 — Darwi Odrade"
    },
    {
      "n": 9,
      "title": "Chapter 9 — Missionaria Protectiva Text QIV"
    },
    {
      "n": 10,
      "title": "Chapter 10 — The Bashar Teg"
    },
    {
      "n": 11,
      "title": "Chapter 11 — Tleilaxu Thu-zen"
    },
    {
      "n": 12,
      "title": "Chapter 12 — Mentat Text One"
    },
    {
      "n": 13,
      "title": "Chapter 13 — Mentat Text Two"
    },
    {
      "n": 14,
      "title": "Chapter 14 — Bene Gesserit Credo"
    },
    {
      "n": 15,
      "title": "Chapter 15 — Bene Gesserit Coda"
    },
    {
      "n": 16,
      "title": "Chapter 16 — Bene Gesserit Panoplia Propheticus"
    },
    {
      "n": 17,
      "title": "Chapter 17 — Darwi Odrade"
    },
    {
      "n": 18,
      "title": "Chapter 18 — Octun Politicus, BG Archives"
    },
    {
      "n": 19,
      "title": "Chapter 19 — Alma Mavis Taraza"
    },
    {
      "n": 20,
      "title": "Chapter 20 — Bene Gesserit Commentary"
    },
    {
      "n": 21,
      "title": "Chapter 21 — Mentat Fixe"
    },
    {
      "n": 22,
      "title": "Chapter 22 — Darwi Odrade"
    },
    {
      "n": 23,
      "title": "Chapter 23 — Leto II, the Tyrant"
    },
    {
      "n": 24,
      "title": "Chapter 24 — Missionaria Protectiva Text"
    },
    {
      "n": 25,
      "title": "Chapter 25 — Darwi Odrade"
    },
    {
      "n": 26,
      "title": "Chapter 26 — Mentat Zensufi"
    },
    {
      "n": 27,
      "title": "Chapter 27 — The Coda"
    },
    {
      "n": 28,
      "title": "Chapter 28 — Darwi Odrade"
    },
    {
      "n": 29,
      "title": "Chapter 29 — The Coda"
    },
    {
      "n": 30,
      "title": "Chapter 30 — Missionaria Protectiva Primary Teaching"
    },
    {
      "n": 31,
      "title": "Chapter 31 — Archival Summary"
    },
    {
      "n": 32,
      "title": "Chapter 32 — Darwi Odrade"
    },
    {
      "n": 33,
      "title": "Chapter 33 — Bene Gesserit Commentary, Dortujla Record"
    },
    {
      "n": 34,
      "title": "Chapter 34 — The Bashar Teg"
    },
    {
      "n": 35,
      "title": "Chapter 35 — Missionaria Protectiva Primary Teaching"
    },
    {
      "n": 36,
      "title": "Chapter 36 — Darwi Odrade"
    },
    {
      "n": 37,
      "title": "Chapter 37 — Tylwyth Waff, Master of Masters"
    },
    {
      "n": 38,
      "title": "Chapter 38 — The Coda"
    },
    {
      "n": 39,
      "title": "Chapter 39 — Darwi Odrade"
    },
    {
      "n": 40,
      "title": "Chapter 40 — Zensunni koan"
    },
    {
      "n": 41,
      "title": "Chapter 41 — Zensunni Whip"
    },
    {
      "n": 42,
      "title": "Chapter 42 — The Bashar Teg"
    },
    {
      "n": 43,
      "title": "Chapter 43 — BG Advice to Postulants"
    },
    {
      "n": 44,
      "title": "Chapter 44 — Stories from Gammu"
    },
    {
      "n": 45,
      "title": "Chapter 45 — Tleilaxu Doctrine"
    },
    {
      "n": 46,
      "title": "Chapter 46 — Darwi Odrade"
    },
    {
      "n": 47,
      "title": "Chapter 47 — Darwi Odrade"
    },
    {
      "n": 48,
      "title": "Chapter 48 — Zensunni Whip"
    }
  ],
  "series": {
    "title": "Dune Chronicles",
    "position": 6,
    "total": 6,
    "previous": {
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
