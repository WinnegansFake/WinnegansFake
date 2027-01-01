import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Fellowship of the Ring dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/fellowship-of-the-ring-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "fellowship-of-the-ring",
  "title": "The Fellowship of the Ring",
  "author": "J. R. R. Tolkien",
  "year": 1954,
  "shortTitle": "The Fellowship of the Ring",
  "totalUnits": 22,
  "unitType": "chapter",
  "totalAnnotations": 132,
  "verbatim": 22,
  "anchors": 110,
  "description": "Tolkien's first volume: Books I-II, 22 titled chapters from the Long-expected Party to the breaking of the Fellowship.",
  "indexing": "chapter.line: page_number = chapter (1-22), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1954 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Tolkien estate; George Allen & Unwin 1954): no reproduced text; original glosses from chapter summaries, Tolkien Gateway, Encyclopedia of Arda and reference contents as cited per annotation. Books I-II of The Lord of the Rings: Book I 12 chapters, Book II 10 chapters, 22 x 6 = 132, chapter.line with page_number = global chapter 1-22 within this volume (Book I 1-12, Book II 13-22), line_number spread 1/19/37/55/73/91. Chapter titles verbatim as printed. The Prologue (Concerning Hobbits etc.) and Foreword are dossier-level, not chapter units; the Appendices are printed with The Return of the King and are dossier-level there. Verbatim count = 22, the chapter titles used as line-1 target_phrases; all other 110 target_phrases are original topic anchors, no passage quoted. epub:null - commercial EPUB is DRM'd and spine uninspected; mapper needs sequential counter with 12/10 book count validation and chapter-title fingerprint, no checksum pin.",
  "epub": null,
  "registers": [
    {
      "id": "shire-hobbits",
      "name": "Shire & hobbits",
      "description": "Domestic life, inheritance, gossip, food, and what is being defended.",
      "count": 16
    },
    {
      "id": "ring-temptation",
      "name": "The Ring & temptation",
      "description": "Pippin and the stone, Faramir refusal, Sam vision.",
      "count": 17
    },
    {
      "id": "journey-landscape",
      "name": "Journey, landscape & lore",
      "description": "Plains, marshes, Ithilien, the stairs of Cirith Ungol, Entish and tale-telling.",
      "count": 15
    },
    {
      "id": "ancient-world",
      "name": "Elves, Dwarves & the ancient world",
      "description": "Rivendell, Moria, Lothlórien, ruins, and the fading Elder Days.",
      "count": 22
    },
    {
      "id": "shadow-enemy",
      "name": "The Shadow & the Enemy",
      "description": "Uruk-hai, Nazgûl, palantír, Minas Morgul, and Shelob.",
      "count": 14
    },
    {
      "id": "fellowship-company",
      "name": "The Fellowship & companionship",
      "description": "The Company's forming, counsel, leadership, and breaking.",
      "count": 27
    },
    {
      "id": "language-song",
      "name": "Language, song & lore",
      "description": "Tales told on the road, Elvish tongues, and memory kept in verse.",
      "count": 7
    },
    {
      "id": "pity-and-providence",
      "name": "Pity, mercy & providence",
      "description": "Pity for Gollum, dreams, foresight, chance meetings, and gifts that arrive in time.",
      "count": 14
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Book I · Chapter 1 — A Long-expected Party"
    },
    {
      "n": 2,
      "title": "Book I · Chapter 2 — The Shadow of the Past"
    },
    {
      "n": 3,
      "title": "Book I · Chapter 3 — Three is Company"
    },
    {
      "n": 4,
      "title": "Book I · Chapter 4 — A Short Cut to Mushrooms"
    },
    {
      "n": 5,
      "title": "Book I · Chapter 5 — A Conspiracy Unmasked"
    },
    {
      "n": 6,
      "title": "Book I · Chapter 6 — The Old Forest"
    },
    {
      "n": 7,
      "title": "Book I · Chapter 7 — In the House of Tom Bombadil"
    },
    {
      "n": 8,
      "title": "Book I · Chapter 8 — Fog on the Barrow-downs"
    },
    {
      "n": 9,
      "title": "Book I · Chapter 9 — At the Sign of The Prancing Pony"
    },
    {
      "n": 10,
      "title": "Book I · Chapter 10 — Strider"
    },
    {
      "n": 11,
      "title": "Book I · Chapter 11 — A Knife in the Dark"
    },
    {
      "n": 12,
      "title": "Book I · Chapter 12 — Flight to the Ford"
    },
    {
      "n": 13,
      "title": "Book II · Chapter 1 — Many Meetings"
    },
    {
      "n": 14,
      "title": "Book II · Chapter 2 — The Council of Elrond"
    },
    {
      "n": 15,
      "title": "Book II · Chapter 3 — The Ring Goes South"
    },
    {
      "n": 16,
      "title": "Book II · Chapter 4 — A Journey in the Dark"
    },
    {
      "n": 17,
      "title": "Book II · Chapter 5 — The Bridge of Khazad-dûm"
    },
    {
      "n": 18,
      "title": "Book II · Chapter 6 — Lothlórien"
    },
    {
      "n": 19,
      "title": "Book II · Chapter 7 — The Mirror of Galadriel"
    },
    {
      "n": 20,
      "title": "Book II · Chapter 8 — Farewell to Lórien"
    },
    {
      "n": 21,
      "title": "Book II · Chapter 9 — The Great River"
    },
    {
      "n": 22,
      "title": "Book II · Chapter 10 — The Breaking of the Fellowship"
    }
  ],
  "series": {
    "title": "The Lord of the Rings + The Silmarillion",
    "position": 2,
    "total": 4,
    "previous": {
      "id": "the-silmarillion",
      "title": "The Silmarillion"
    },
    "next": {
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
