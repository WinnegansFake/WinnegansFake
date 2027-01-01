import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Recognitions dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/the-recognitions-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "the-recognitions",
  "title": "The Recognitions",
  "author": "William Gaddis",
  "year": 1955,
  "shortTitle": "TR",
  "totalUnits": 22,
  "unitType": "chapter",
  "totalAnnotations": 132,
  "verbatim": 2,
  "anchors": 130,
  "description": "Gaddis's novel of forgery and recognition: Part I 7 chapters, Part II 9, Part III 5 and the epilogue as 22 sequential units.",
  "indexing": "chapter.line: page_number = chapter (1-22), line_number = synthetic coordinate spread through the chapter. Part I 7 chapters + Part II 9 + Part III 5 + unnumbered Epilogue (indexed part_03/chapter_06 pseudo-chapter) = 22 units",
  "rights": "Copyright © 1955 William Gaddis. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "page_number = global unit 1-22 in reading order; part/chapter = novel part/chapter (Epilogue pseudo-chapter III.6, flagged in title/gloss); line_number = annotation slot 1-6 within unit, NOT a text line; citation TR {page}.{line}. No checksum pin.",
  "epub": null,
  "registers": [
    {
      "id": "forgery-and-authenticity",
      "name": "Forgery & authenticity",
      "description": "Wyatt's old-master forgeries and what makes a work, or a self, real.",
      "count": 33
    },
    {
      "id": "religion-and-mithraism",
      "name": "Religion & Mithraism",
      "description": "The Reverend Gwyon, Mithraic ritual and counterfeit faiths.",
      "count": 34
    },
    {
      "id": "art-and-old-masters",
      "name": "Art & the old masters",
      "description": "Flemish painting, restoration and art as recognition.",
      "count": 33
    },
    {
      "id": "counterfeit-money",
      "name": "Counterfeit money",
      "description": "False bills, false values and the economy of the fake.",
      "count": 32
    },
    {
      "id": "village-and-parties",
      "name": "The Village & parties",
      "description": "New York bohemia, endless parties and everyone an artist.",
      "count": 32
    },
    {
      "id": "alchemy-and-allusion",
      "name": "Alchemy & allusion",
      "description": "Alchemy, Faust and the novel's dense allusive machinery.",
      "count": 33
    },
    {
      "id": "identity-and-recognition",
      "name": "Identity & recognition",
      "description": "Recognitions: selves, mothers, works and gods recognised too late.",
      "count": 34
    },
    {
      "id": "music-and-stanley",
      "name": "Music & Stanley",
      "description": "Stanley's organ music and composition as the novel's counter-art.",
      "count": 33
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Part 1 · Chapter 1 — The First Turn of the Screw — Camilla's death and Wyatt's childhood"
    },
    {
      "n": 2,
      "title": "Part 1 · Chapter 2 — Paris — the apprentice painter"
    },
    {
      "n": 3,
      "title": "Part 1 · Chapter 3 — New York marriage — hack work"
    },
    {
      "n": 4,
      "title": "Part 1 · Chapter 4 — Otto in Central America — the play"
    },
    {
      "n": 5,
      "title": "Part 1 · Chapter 5 — The Village party — everyone an artist"
    },
    {
      "n": 6,
      "title": "Part 1 · Chapter 6 — Otto and Esme — the morning after"
    },
    {
      "n": 7,
      "title": "Part 1 · Chapter 7 — Wyatt's return — Brown's proposal"
    },
    {
      "n": 8,
      "title": "Part 2 · Chapter 1 — Esme working — the model as Virgin"
    },
    {
      "n": 9,
      "title": "Part 2 · Chapter 2 — The forgery business — production"
    },
    {
      "n": 10,
      "title": "Part 2 · Chapter 3 — Otto's father — the green scarf"
    },
    {
      "n": 11,
      "title": "Part 2 · Chapter 4 — Stanley and his mother — the organ work"
    },
    {
      "n": 12,
      "title": "Part 2 · Chapter 5 — Village entanglements — Anselm and after"
    },
    {
      "n": 13,
      "title": "Part 2 · Chapter 6 — Valentine's criticism — authentication"
    },
    {
      "n": 14,
      "title": "Part 2 · Chapter 7 — The long middle — parties and pressures"
    },
    {
      "n": 15,
      "title": "Part 2 · Chapter 8 — Wyatt's crisis — canvas fragments"
    },
    {
      "n": 16,
      "title": "Part 2 · Chapter 9 — Collapse at Brown's — armour and flight"
    },
    {
      "n": 17,
      "title": "Part 3 · Chapter 1 — Otto as Gordon — revolution witnessed"
    },
    {
      "n": 18,
      "title": "Part 3 · Chapter 2 — Home — the father's Mithraic sermon"
    },
    {
      "n": 19,
      "title": "Part 3 · Chapter 3 — The Last Turn of the Screw — Spain"
    },
    {
      "n": 20,
      "title": "Part 3 · Chapter 4 — Stanley at sea — palimpsests"
    },
    {
      "n": 21,
      "title": "Part 3 · Chapter 5 — Aftermath — Esme and the dispersed cast"
    },
    {
      "n": 22,
      "title": "Part 3 · Chapter 6 — Epilogue — Stanley at Fenestrula"
    }
  ]
};

export const metadata: Metadata = {
  title: `${WORK.title} Dossier | WinnegansFake`,
  description: WORK.description,
};

export default function SchemaPage() {
  return <WorkDossier work={WORK} />;
}
