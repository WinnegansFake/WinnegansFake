import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Two Towers dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/the-two-towers-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "the-two-towers",
  "title": "The Two Towers",
  "author": "J. R. R. Tolkien",
  "year": 1954,
  "shortTitle": "The Two Towers",
  "totalUnits": 21,
  "unitType": "chapter",
  "totalAnnotations": 126,
  "verbatim": 21,
  "anchors": 105,
  "description": "Tolkien's second volume: Books III-IV, 21 titled chapters from Boromir's departure to Shelob's lair.",
  "indexing": "chapter.line: page_number = chapter (1-21), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1954 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Tolkien estate; George Allen & Unwin 1954): no reproduced text; original glosses from chapter summaries, Tolkien Gateway, Encyclopedia of Arda and reference contents as cited per annotation. Books III-IV of The Lord of the Rings: Book III 11 chapters, Book IV 10 chapters, 21 x 6 = 126, chapter.line with page_number = global chapter 1-21 within this volume (Book III 1-11, Book IV 12-21), line_number spread 1/19/37/55/73/91. Chapter titles verbatim as printed. No prologue or appendices in this volume; synopsis/front matter dossier-level. Verbatim count = 21, the chapter titles used as line-1 target_phrases; all other 105 target_phrases are original topic anchors, no passage quoted. epub:null - commercial EPUB is DRM'd and spine uninspected; mapper needs sequential counter with 11/10 book count validation and chapter-title fingerprint, no checksum pin.",
  "epub": null,
  "registers": [
    {
      "id": "rohan",
      "name": "Rohan & the horse-lords",
      "description": "Théoden's last ride, Éowyn, Éomer, and the Rohirrim.",
      "count": 10
    },
    {
      "id": "ents-and-isengard",
      "name": "Ents, Fangorn & Isengard",
      "description": "Treebeard, the Entmoot, Saruman the fallen wizard, his voice, industry, and ruin.",
      "count": 17
    },
    {
      "id": "gollum",
      "name": "Gollum & Sméagol",
      "description": "The guide, the oath, the split soul, and the betrayal at Cirith Ungol.",
      "count": 10
    },
    {
      "id": "war-and-kingship",
      "name": "War, strategy & kingship",
      "description": "Pursuit, siege, ambush, Aragorn claim, Théoden healing, Faramir, and Gondor decline.",
      "count": 20
    },
    {
      "id": "journey-landscape",
      "name": "Journey, landscape & lore",
      "description": "Plains, marshes, Ithilien, the stairs of Cirith Ungol, Entish and tale-telling.",
      "count": 14
    },
    {
      "id": "shadow-enemy",
      "name": "The Shadow & the Enemy",
      "description": "Uruk-hai, Nazgûl, palantír, Minas Morgul, and Shelob.",
      "count": 17
    },
    {
      "id": "companionship-and-pity",
      "name": "Companionship, pity & providence",
      "description": "The Three Hunters, the hobbit growth, Sam loyalty, mercy offered and refused.",
      "count": 32
    },
    {
      "id": "ring-temptation",
      "name": "The Ring & temptation",
      "description": "Pippin and the stone, Faramir refusal, Sam vision.",
      "count": 6
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Book III · Chapter 1 — The Departure of Boromir"
    },
    {
      "n": 2,
      "title": "Book III · Chapter 2 — The Riders of Rohan"
    },
    {
      "n": 3,
      "title": "Book III · Chapter 3 — The Uruk-hai"
    },
    {
      "n": 4,
      "title": "Book III · Chapter 4 — Treebeard"
    },
    {
      "n": 5,
      "title": "Book III · Chapter 5 — The White Rider"
    },
    {
      "n": 6,
      "title": "Book III · Chapter 6 — The King of the Golden Hall"
    },
    {
      "n": 7,
      "title": "Book III · Chapter 7 — Helm's Deep"
    },
    {
      "n": 8,
      "title": "Book III · Chapter 8 — The Road to Isengard"
    },
    {
      "n": 9,
      "title": "Book III · Chapter 9 — Flotsam and Jetsam"
    },
    {
      "n": 10,
      "title": "Book III · Chapter 10 — The Voice of Saruman"
    },
    {
      "n": 11,
      "title": "Book III · Chapter 11 — The Palantír"
    },
    {
      "n": 12,
      "title": "Book IV · Chapter 1 — The Taming of Sméagol"
    },
    {
      "n": 13,
      "title": "Book IV · Chapter 2 — The Passage of the Marshes"
    },
    {
      "n": 14,
      "title": "Book IV · Chapter 3 — The Black Gate is Closed"
    },
    {
      "n": 15,
      "title": "Book IV · Chapter 4 — Of Herbs and Stewed Rabbit"
    },
    {
      "n": 16,
      "title": "Book IV · Chapter 5 — The Window on the West"
    },
    {
      "n": 17,
      "title": "Book IV · Chapter 6 — The Forbidden Pool"
    },
    {
      "n": 18,
      "title": "Book IV · Chapter 7 — Journey to the Cross-roads"
    },
    {
      "n": 19,
      "title": "Book IV · Chapter 8 — The Stairs of Cirith Ungol"
    },
    {
      "n": 20,
      "title": "Book IV · Chapter 9 — Shelob's Lair"
    },
    {
      "n": 21,
      "title": "Book IV · Chapter 10 — The Choices of Master Samwise"
    }
  ],
  "series": {
    "title": "The Lord of the Rings + The Silmarillion",
    "position": 3,
    "total": 4,
    "previous": {
      "id": "fellowship-of-the-ring",
      "title": "The Fellowship of the Ring"
    },
    "next": {
      "id": "return-of-the-king",
      "title": "The Return of the King"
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
