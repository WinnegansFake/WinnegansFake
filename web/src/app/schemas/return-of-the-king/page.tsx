import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Return of the King dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/return-of-the-king-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "return-of-the-king",
  "title": "The Return of the King",
  "author": "J. R. R. Tolkien",
  "year": 1955,
  "shortTitle": "The Return of the King",
  "totalUnits": 19,
  "unitType": "chapter",
  "totalAnnotations": 114,
  "verbatim": 19,
  "anchors": 95,
  "description": "Tolkien's third volume: Books V-VI, 19 titled chapters from Minas Tirith to the Grey Havens.",
  "indexing": "chapter.line: page_number = chapter (1-19), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1955 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Tolkien estate; George Allen & Unwin 1955): no reproduced text; original glosses from chapter summaries, Tolkien Gateway, Encyclopedia of Arda and reference contents as cited per annotation. Books V-VI of The Lord of the Rings: Book V 10 chapters, Book VI 9 chapters, 19 x 6 = 114, chapter.line with page_number = global chapter 1-19 within this volume (Book V 1-10, Book VI 11-19), line_number spread 1/19/37/55/73/91. Chapter titles verbatim as printed. Appendices A-F (annals of kings and rulers, tale of years, family trees, calendars, writing and spelling, pronunciation and indexes) are printed with this volume and are dossier-level, not chapter units; no appendix annotations in this slice. Verbatim count = 19, the chapter titles used as line-1 target_phrases; all other 95 target_phrases are original topic anchors, no passage quoted. epub:null - commercial EPUB is DRM'd and spine uninspected; mapper needs sequential counter with 10/9 book count validation and chapter-title fingerprint, no checksum pin, and must stop at Book VI chapter 9 before the Appendices.",
  "epub": null,
  "registers": [
    {
      "id": "gondor",
      "name": "Gondor, Denethor & the Stewards",
      "description": "Minas Tirith, the Stewards' pride and fall, Faramir and Éowyn.",
      "count": 10
    },
    {
      "id": "kingship",
      "name": "Kingship & the return",
      "description": "Aragorn's claim, healing hands, coronation, and the White Tree.",
      "count": 10
    },
    {
      "id": "war",
      "name": "War & strategy",
      "description": "Siege, Pelennor, the feint at the Black Gate, and the musters.",
      "count": 13
    },
    {
      "id": "rohan",
      "name": "Rohan & the horse-lords",
      "description": "Théoden's last ride, Éowyn, Éomer, and the Rohirrim.",
      "count": 6
    },
    {
      "id": "shadow",
      "name": "The Shadow & the Enemy",
      "description": "Nazgûl, palantír-despair, Orcs, and Mordor's waste.",
      "count": 14
    },
    {
      "id": "companionship",
      "name": "Companionship & loyalty",
      "description": "Sam and Frodo, the hobbits' service, and rescue by friendship.",
      "count": 30
    },
    {
      "id": "ring",
      "name": "The Ring & its cost",
      "description": "Frodo's claim, Sam's refusal, wounds that do not heal.",
      "count": 8
    },
    {
      "id": "doom",
      "name": "Doom, pity & providence",
      "description": "Prophecies fulfilled, pity's chain, signs, and departures.",
      "count": 23
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Book V · Chapter 1 — Minas Tirith"
    },
    {
      "n": 2,
      "title": "Book V · Chapter 2 — The Passing of the Grey Company"
    },
    {
      "n": 3,
      "title": "Book V · Chapter 3 — The Muster of Rohan"
    },
    {
      "n": 4,
      "title": "Book V · Chapter 4 — The Siege of Gondor"
    },
    {
      "n": 5,
      "title": "Book V · Chapter 5 — The Ride of the Rohirrim"
    },
    {
      "n": 6,
      "title": "Book V · Chapter 6 — The Battle of the Pelennor Fields"
    },
    {
      "n": 7,
      "title": "Book V · Chapter 7 — The Pyre of Denethor"
    },
    {
      "n": 8,
      "title": "Book V · Chapter 8 — The Houses of Healing"
    },
    {
      "n": 9,
      "title": "Book V · Chapter 9 — The Last Debate"
    },
    {
      "n": 10,
      "title": "Book V · Chapter 10 — The Black Gate Opens"
    },
    {
      "n": 11,
      "title": "Book VI · Chapter 1 — The Tower of Cirith Ungol"
    },
    {
      "n": 12,
      "title": "Book VI · Chapter 2 — The Land of Shadow"
    },
    {
      "n": 13,
      "title": "Book VI · Chapter 3 — Mount Doom"
    },
    {
      "n": 14,
      "title": "Book VI · Chapter 4 — The Field of Cormallen"
    },
    {
      "n": 15,
      "title": "Book VI · Chapter 5 — The Steward and the King"
    },
    {
      "n": 16,
      "title": "Book VI · Chapter 6 — Many Partings"
    },
    {
      "n": 17,
      "title": "Book VI · Chapter 7 — Homeward Bound"
    },
    {
      "n": 18,
      "title": "Book VI · Chapter 8 — The Scouring of the Shire"
    },
    {
      "n": 19,
      "title": "Book VI · Chapter 9 — The Grey Havens"
    }
  ],
  "series": {
    "title": "The Lord of the Rings + The Silmarillion",
    "position": 4,
    "total": 4,
    "previous": {
      "id": "the-two-towers",
      "title": "The Two Towers"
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
