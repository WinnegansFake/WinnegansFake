import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Silmarillion dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/the-silmarillion-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "the-silmarillion",
  "title": "The Silmarillion",
  "author": "J. R. R. Tolkien",
  "year": 1977,
  "shortTitle": "The Silmarillion",
  "totalUnits": 28,
  "unitType": "chapter",
  "totalAnnotations": 168,
  "verbatim": 28,
  "anchors": 140,
  "description": "Tolkien's legendarium history: Ainulindalë, Valaquenta, the 24 Quenta chapters, Akallabêth and Of the Rings of Power as 28 units.",
  "indexing": "chapter.line: page_number = chapter (1-28), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1977 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Tolkien estate; ed. Christopher Tolkien, George Allen & Unwin 1977): no reproduced text; original glosses from chapter summaries, Tolkien Gateway, Encyclopedia of Arda and reference contents as cited per annotation. Scheme stated: page_number = global unit 1-28, where unit 1 = Ainulindale, unit 2 = Valaquenta, units 3-26 = Quenta Silmarillion chapters 1-24, unit 27 = Akallabeth, unit 28 = Of the Rings of Power and the Third Age; chapter.line with line_number spread 1/19/37/55/73/91, 6 per unit, 28 x 6 = 168. Foreword, Preface, the Waldman letter, genealogies/tables, pronunciation note, index and name-elements appendix are dossier-level, not units. Verbatim count = 28, the unit/chapter titles used as line-1 target_phrases; all other 140 target_phrases are original topic anchors, no passage quoted. epub:null - commercial EPUB is DRM'd and spine uninspected; mapper needs sequential counter over the five parts with 1/1/24/1/1 count validation and title fingerprint, no checksum pin.",
  "epub": null,
  "registers": [
    {
      "id": "creation-music",
      "name": "Creation & the Music",
      "description": "Ainulindalë, Ilúvatar, the Flame Imperishable, and sub-creation.",
      "count": 7
    },
    {
      "id": "valar-maiar",
      "name": "Valar & Maiar",
      "description": "The powers of Arda, their provinces, counsel, and withdrawals.",
      "count": 15
    },
    {
      "id": "elves-exile",
      "name": "Elves, sundering & exile",
      "description": "Awakening, summons, kindreds, kingdoms, and the Flight of the Noldor.",
      "count": 27
    },
    {
      "id": "feanor-oath",
      "name": "Fëanor, Silmarils & the Oath",
      "description": "Making, possession, the Oath, and the Kinslayings.",
      "count": 28
    },
    {
      "id": "men-mortality",
      "name": "Men & mortality",
      "description": "The Gift of Men, the Edain, Númenor, and the choice of the Half-elven.",
      "count": 25
    },
    {
      "id": "beleriand-wars",
      "name": "Beleriand & its wars",
      "description": "Realms, sieges, and the five great battles of the First Age.",
      "count": 25
    },
    {
      "id": "language-names",
      "name": "Language & names",
      "description": "Quenya and Sindarin, naming as judgment, and transmitted lore.",
      "count": 6
    },
    {
      "id": "doom-providence",
      "name": "Doom & providence",
      "description": "Curses, prophecies, foresight, and the working of fate through character.",
      "count": 35
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Ainulindalë — The Music of the Ainur"
    },
    {
      "n": 2,
      "title": "Valaquenta — Account of the Valar and Maiar According to the Lore of the Eldar"
    },
    {
      "n": 3,
      "title": "Quenta Silmarillion · Chapter 1 — Of the Beginning of Days"
    },
    {
      "n": 4,
      "title": "Quenta Silmarillion · Chapter 2 — Of Aulë and Yavanna"
    },
    {
      "n": 5,
      "title": "Quenta Silmarillion · Chapter 3 — Of the Coming of the Elves and the Captivity of Melkor"
    },
    {
      "n": 6,
      "title": "Quenta Silmarillion · Chapter 4 — Of Thingol and Melian"
    },
    {
      "n": 7,
      "title": "Quenta Silmarillion · Chapter 5 — Of Eldamar and the Princes of the Eldalië"
    },
    {
      "n": 8,
      "title": "Quenta Silmarillion · Chapter 6 — Of Fëanor and the Unchaining of Melkor"
    },
    {
      "n": 9,
      "title": "Quenta Silmarillion · Chapter 7 — Of the Silmarils and the Unrest of the Noldor"
    },
    {
      "n": 10,
      "title": "Quenta Silmarillion · Chapter 8 — Of the Darkening of Valinor"
    },
    {
      "n": 11,
      "title": "Quenta Silmarillion · Chapter 9 — Of the Flight of the Noldor"
    },
    {
      "n": 12,
      "title": "Quenta Silmarillion · Chapter 10 — Of the Sindar"
    },
    {
      "n": 13,
      "title": "Quenta Silmarillion · Chapter 11 — Of the Sun and Moon and the Hiding of Valinor"
    },
    {
      "n": 14,
      "title": "Quenta Silmarillion · Chapter 12 — Of Men"
    },
    {
      "n": 15,
      "title": "Quenta Silmarillion · Chapter 13 — Of the Return of the Noldor"
    },
    {
      "n": 16,
      "title": "Quenta Silmarillion · Chapter 14 — Of Beleriand and Its Realms"
    },
    {
      "n": 17,
      "title": "Quenta Silmarillion · Chapter 15 — Of the Noldor in Beleriand"
    },
    {
      "n": 18,
      "title": "Quenta Silmarillion · Chapter 16 — Of Maeglin"
    },
    {
      "n": 19,
      "title": "Quenta Silmarillion · Chapter 17 — Of the Coming of Men into the West"
    },
    {
      "n": 20,
      "title": "Quenta Silmarillion · Chapter 18 — Of the Ruin of Beleriand and the Fall of Fingolfin"
    },
    {
      "n": 21,
      "title": "Quenta Silmarillion · Chapter 19 — Of Beren and Lúthien"
    },
    {
      "n": 22,
      "title": "Quenta Silmarillion · Chapter 20 — Of the Fifth Battle: Nirnaeth Arnoediad"
    },
    {
      "n": 23,
      "title": "Quenta Silmarillion · Chapter 21 — Of Túrin Turambar"
    },
    {
      "n": 24,
      "title": "Quenta Silmarillion · Chapter 22 — Of the Ruin of Doriath"
    },
    {
      "n": 25,
      "title": "Quenta Silmarillion · Chapter 23 — Of Tuor and the Fall of Gondolin"
    },
    {
      "n": 26,
      "title": "Quenta Silmarillion · Chapter 24 — Of the Voyage of Eärendil and the War of Wrath"
    },
    {
      "n": 27,
      "title": "Akallabêth — The Downfall of Númenor"
    },
    {
      "n": 28,
      "title": "Of the Rings of Power and the Third Age"
    }
  ],
  "series": {
    "title": "The Lord of the Rings + The Silmarillion",
    "position": 1,
    "total": 4,
    "next": {
      "id": "fellowship-of-the-ring",
      "title": "The Fellowship of the Ring"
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
