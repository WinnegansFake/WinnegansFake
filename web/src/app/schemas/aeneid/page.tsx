import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Aeneid dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/aeneid-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "aeneid",
  "title": "The Aeneid",
  "author": "Virgil (trans. J. W. Mackail)",
  "year": 1885,
  "shortTitle": "Aeneid",
  "totalUnits": 12,
  "unitType": "book",
  "totalAnnotations": 72,
  "verbatim": 72,
  "anchors": 0,
  "description": "Virgil's epic of Aeneas in J. W. Mackail's prose: 12 books indexed by book and paragraph, from the fall of Troy to the founding violence in Italy.",
  "indexing": "book.paragraph: page_number = book (1-12), line_number = paragraph within the book in Gutenberg #22456 (book subtitle and '* * *' separators excluded; bracketed Latin line-range markers are not paragraphs).",
  "rights": "Virgil (70-19 BCE); J. W. Mackail's prose translation (1885; Mackail d. 1945) and Project Gutenberg #22456 text are in the public domain in the US. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Translation choice: Mackail prose (1885, PG #22456) over Dryden verse (1697, PG #228). Rationale: readable modern prose parallel to Butler's Iliad/Odyssey, so all three epics share book.paragraph citation; Dryden's couplets run past the schema line_number cap of 1000 in most books (approx. II 1108, IV 1022, V 1153, VI 1254, VII 1121, IX 1113, X 1320, XI 1326, XII 1383 lines in PG #228) and his Augustan inversions date faster than Mackail's prose. annotations/aeneid/book_NN/page_NNN.json, page_number=book, chapter=book, line_number=blank-line-separated body paragraph in PG #22456 plain text; ALL-CAPS book subtitle excluded from counting and used (title-cased) as unit_title; '* * *' separator paragraphs excluded; Mackail's preface and endnotes (after THE END) excluded; bracketed Latin line-range markers [nn-nn] embedded in paragraphs are not counted and no target phrase spans one. 6 annotations/book = 72, all verbatim target phrases verified in the claimed paragraph (curly apostrophes normalised). year=translation year 1885 per odyssey precedent. Validator/metadata wiring still needed outside this slice: UNIT_WORKS entry aeneid {unit:'book',min:1,max:12,maxLine:1000} and metadata/aeneid.json. Cross-references are named intertexts (Iliad/Odyssey/Inferno), as in odyssey files.",
  "epub": {
    "filename": "pg22456.epub",
    "sha256": "3bbbf3be6655f56eb627ab12a5be2e14d4516e6278f08edd8aaa7636e1b4d78a",
    "size": 326410,
    "url": "https://www.gutenberg.org/cache/epub/22456/pg22456.epub"
  },
  "registers": [
    {
      "id": "pietas-and-duty",
      "name": "Pietas and duty",
      "description": "Duty to gods, father, son and mission, and what it costs others.",
      "count": 28
    },
    {
      "id": "fate-and-prophecy",
      "name": "Fate and prophecy",
      "description": "Oracles, omens and a destiny that can be delayed, never defeated.",
      "count": 26
    },
    {
      "id": "empire-and-rome",
      "name": "Empire and Rome",
      "description": "The unborn city: Alba, Romulus, Augustus and empire without end.",
      "count": 14
    },
    {
      "id": "war-and-rage",
      "name": "War and rage",
      "description": "Furor in Italy: Turnus, Mezentius, Camilla and the Iliadic second half.",
      "count": 28
    },
    {
      "id": "love-and-loss",
      "name": "Love and loss",
      "description": "Dido above all, and the people the mission requires Aeneas to leave.",
      "count": 15
    },
    {
      "id": "gods-and-juno",
      "name": "Gods and Juno",
      "description": "Juno's historical wrath, Venus' counter-schemes and Jupiter's settlements.",
      "count": 12
    },
    {
      "id": "underworld-and-ancestors",
      "name": "Underworld and ancestors",
      "description": "Anchises, the unburied, Elysium and the pageant of unborn Romans.",
      "count": 9
    },
    {
      "id": "homers-shadow",
      "name": "Homer's shadow",
      "description": "Odyssey-half and Iliad-half: Virgil rewriting Homer scene by scene.",
      "count": 12
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Book 1 — The Coming of Aeneas to Carthage"
    },
    {
      "n": 2,
      "title": "Book 2 — The Story of the Sack of Troy"
    },
    {
      "n": 3,
      "title": "Book 3 — The Story of the Seven Years' Wandering"
    },
    {
      "n": 4,
      "title": "Book 4 — The Love of Dido, and Her End"
    },
    {
      "n": 5,
      "title": "Book 5 — The Games of the Fleet"
    },
    {
      "n": 6,
      "title": "Book 6 — The Vision of the Under World"
    },
    {
      "n": 7,
      "title": "Book 7 — The Landing in Latium, and the Roll of the Armies of Italy"
    },
    {
      "n": 8,
      "title": "Book 8 — The Embassage to Evander"
    },
    {
      "n": 9,
      "title": "Book 9 — The Siege of the Trojan Camp"
    },
    {
      "n": 10,
      "title": "Book 10 — The Battle On the Beach"
    },
    {
      "n": 11,
      "title": "Book 11 — The Council of the Latins, and the Life and Death of Camilla"
    },
    {
      "n": 12,
      "title": "Book 12 — The Slaying of Turnus"
    }
  ],
  "series": {
    "title": "Classical Epics",
    "position": 3,
    "total": 3,
    "previous": {
      "id": "odyssey",
      "title": "The Odyssey"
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
