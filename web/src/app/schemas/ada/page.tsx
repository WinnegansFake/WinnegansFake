import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Ada, or Ardor: A Family Chronicle dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/ada-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "ada",
  "title": "Ada, or Ardor: A Family Chronicle",
  "author": "Vladimir Nabokov",
  "year": 1969,
  "shortTitle": "Ada",
  "totalUnits": 69,
  "unitType": "chapter",
  "totalAnnotations": 414,
  "verbatim": 1,
  "anchors": 413,
  "description": "Nabokov's family chronicle of Van and Ada on Antiterra: five parts as 69 sequential units, indexed by unit and annotation slot.",
  "indexing": "chapter.line: page_number = chapter (1-69), line_number = synthetic coordinate spread through the chapter. Part 1: 43 chapters (1863-1888) + Part 2: 11 (1888-1893) + Part 3: 8 (1893-1922) + Part 4: unsubdivided, 1 unit (1922) + Part 5: 6 (1922-1967) = 69 units. Part 1 = 43 VERIFIED.",
  "rights": "Copyright © 1969 Vladimir Nabokov. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "page_number = global unit 1-69 in reading order; part/chapter = novel part/chapter (Part 4 = part_04/chapter_01 sole unit); line_number = annotation slot 1-6 within unit, NOT a text line; citation Ada {page}.{line}. No checksum pin.",
  "epub": null,
  "registers": [
    {
      "id": "ardis-and-memory",
      "name": "Ardis & memory",
      "description": "Ardis Hall, the summers of 1884 and 1888, and memory's reconstructions.",
      "count": 104
    },
    {
      "id": "time-and-texture",
      "name": "Time & texture",
      "description": "Van's Texture of Time and the novel's philosophy of duration.",
      "count": 104
    },
    {
      "id": "terra-and-antiterra",
      "name": "Terra & Antiterra",
      "description": "The twin worlds, their history and the forbidden knowledge of Terra.",
      "count": 103
    },
    {
      "id": "family-and-incest",
      "name": "Family & incest",
      "description": "The Veen family tree and the sibling love at its centre.",
      "count": 102
    },
    {
      "id": "lucette-and-loss",
      "name": "Lucette & loss",
      "description": "Lucette, exclusion, and the novel's gathering losses.",
      "count": 103
    },
    {
      "id": "wordplay-and-languages",
      "name": "Wordplay & languages",
      "description": "English, French and Russian wordplay, anagrams and invented tongues.",
      "count": 104
    },
    {
      "id": "art-film-and-stage",
      "name": "Art, film & stage",
      "description": "Painting, cinema, theatre and Ada as actress and model.",
      "count": 104
    },
    {
      "id": "nature-and-lepidoptera",
      "name": "Nature & lepidoptera",
      "description": "Orchids, butterflies, botany and Nabokov's naturalist eye.",
      "count": 104
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Part 1 · Chapter 1 — Genealogy and the attic discovery"
    },
    {
      "n": 2,
      "title": "Part 1 · Chapter 2 — Demon and Marina — the parents' affair"
    },
    {
      "n": 3,
      "title": "Part 1 · Chapter 3 — Aqua — Terra, water and madness"
    },
    {
      "n": 4,
      "title": "Part 1 · Chapter 4 — Van's first love and schooling"
    },
    {
      "n": 5,
      "title": "Part 1 · Chapter 5 — Arrival at Ardis, 1884"
    },
    {
      "n": 6,
      "title": "Part 1 · Chapter 6 — Ada's tour of the manor"
    },
    {
      "n": 7,
      "title": "Part 1 · Chapter 7 — Blanche and the servants' world"
    },
    {
      "n": 8,
      "title": "Part 1 · Chapter 8 — Ardis days — games, botany, desire"
    },
    {
      "n": 9,
      "title": "Part 1 · Chapter 9 — The library and forbidden reading"
    },
    {
      "n": 10,
      "title": "Part 1 · Chapter 10 — Lucette intruding — the third child"
    },
    {
      "n": 11,
      "title": "Part 1 · Chapter 11 — Nights at Ardis — longing"
    },
    {
      "n": 12,
      "title": "Part 1 · Chapter 12 — First breakfast alone — nearness"
    },
    {
      "n": 13,
      "title": "Part 1 · Chapter 13 — Ada's twelfth birthday picnic"
    },
    {
      "n": 14,
      "title": "Part 1 · Chapter 14 — After the picnic — Greg Erminin"
    },
    {
      "n": 15,
      "title": "Part 1 · Chapter 15 — Ardis the First — deepening summer"
    },
    {
      "n": 16,
      "title": "Part 1 · Chapter 16 — Mlle Larivière and the governess world"
    },
    {
      "n": 17,
      "title": "Part 1 · Chapter 17 — Marina and the film world"
    },
    {
      "n": 18,
      "title": "Part 1 · Chapter 18 — The burning barn — consummation approached"
    },
    {
      "n": 19,
      "title": "Part 1 · Chapter 19 — Lovers at Ardis — the idyll at full stretch"
    },
    {
      "n": 20,
      "title": "Part 1 · Chapter 20 — Kim Beauharnais — the camera"
    },
    {
      "n": 21,
      "title": "Part 1 · Chapter 21 — Ardis rituals — orchids and albums"
    },
    {
      "n": 22,
      "title": "Part 1 · Chapter 22 — End of the first summer approaches"
    },
    {
      "n": 23,
      "title": "Part 1 · Chapter 23 — Lucette foreshadowed — water and falling"
    },
    {
      "n": 24,
      "title": "Part 1 · Chapter 24 — Parting from Ardis, 1884"
    },
    {
      "n": 25,
      "title": "Part 1 · Chapter 25 — Close of Ardis the First"
    },
    {
      "n": 26,
      "title": "Part 1 · Chapter 26 — School years — letters and distance"
    },
    {
      "n": 27,
      "title": "Part 1 · Chapter 27 — Van's studies and other women"
    },
    {
      "n": 28,
      "title": "Part 1 · Chapter 28 — Ada's schooling and suitors"
    },
    {
      "n": 29,
      "title": "Part 1 · Chapter 29 — Between summers — the family disperses"
    },
    {
      "n": 30,
      "title": "Part 1 · Chapter 30 — Return to Ardis, 1888"
    },
    {
      "n": 31,
      "title": "Part 1 · Chapter 31 — Ardis replayed — Lucette at twelve"
    },
    {
      "n": 32,
      "title": "Part 1 · Chapter 32 — Jealousy — Percy de Prey"
    },
    {
      "n": 33,
      "title": "Part 1 · Chapter 33 — Ada's secrets — Rack and the music lessons"
    },
    {
      "n": 34,
      "title": "Part 1 · Chapter 34 — Lucette the pest — shooting gallery and pavilion"
    },
    {
      "n": 35,
      "title": "Part 1 · Chapter 35 — Games replayed — leaptoad and surveillance"
    },
    {
      "n": 36,
      "title": "Part 1 · Chapter 36 — Demon visits — the father at Ardis"
    },
    {
      "n": 37,
      "title": "Part 1 · Chapter 37 — The sixteenth birthday approaches"
    },
    {
      "n": 38,
      "title": "Part 1 · Chapter 38 — The 1888 picnic — ride home with Lucette"
    },
    {
      "n": 39,
      "title": "Part 1 · Chapter 39 — Percy's assault and Van's rage"
    },
    {
      "n": 40,
      "title": "Part 1 · Chapter 40 — Film-party dinner — the note and the necklace"
    },
    {
      "n": 41,
      "title": "Part 1 · Chapter 41 — Discovery and flight from Ardis"
    },
    {
      "n": 42,
      "title": "Part 1 · Chapter 42 — Duel, hospital, Rack dying"
    },
    {
      "n": 43,
      "title": "Part 1 · Chapter 43 — Cordula in Manhattan — recovery"
    },
    {
      "n": 44,
      "title": "Part 2 · Chapter 1 — Ada's letters — the desperate correspondence"
    },
    {
      "n": 45,
      "title": "Part 2 · Chapter 2 — Letters from Terra — Van's novel"
    },
    {
      "n": 46,
      "title": "Part 2 · Chapter 3 — Villa Venus — the brothel chain"
    },
    {
      "n": 47,
      "title": "Part 2 · Chapter 4 — Lectures on dreams — Van's career"
    },
    {
      "n": 48,
      "title": "Part 2 · Chapter 5 — Lucette brings Ada's letter — Vinelander's offer"
    },
    {
      "n": 49,
      "title": "Part 2 · Chapter 6 — Manhattan together — Cordula's apartment"
    },
    {
      "n": 50,
      "title": "Part 2 · Chapter 7 — Kim's blackmail — Jones the policeman"
    },
    {
      "n": 51,
      "title": "Part 2 · Chapter 8 — Van, Ada, Lucette — Ursus dinner"
    },
    {
      "n": 52,
      "title": "Part 2 · Chapter 9 — Ada the actress — films and Chekhov"
    },
    {
      "n": 53,
      "title": "Part 2 · Chapter 10 — Demon discovers them — Dan's death"
    },
    {
      "n": 54,
      "title": "Part 2 · Chapter 11 — Demon's ultimatum — separation imposed"
    },
    {
      "n": 55,
      "title": "Part 3 · Chapter 1 — Empty years — travel, work, Marina's death"
    },
    {
      "n": 56,
      "title": "Part 3 · Chapter 2 — Ada married — Vinelander and distance"
    },
    {
      "n": 57,
      "title": "Part 3 · Chapter 3 — Lucette in England — 1901"
    },
    {
      "n": 58,
      "title": "Part 3 · Chapter 4 — Admiral Tobakoff — Don Juan's Last Fling"
    },
    {
      "n": 59,
      "title": "Part 3 · Chapter 5 — Lucette's suicide — pills and the Atlantic"
    },
    {
      "n": 60,
      "title": "Part 3 · Chapter 6 — Demon's death — plane crash, 1905"
    },
    {
      "n": 61,
      "title": "Part 3 · Chapter 7 — Switzerland 1905 — affair resumed, Andrey ill"
    },
    {
      "n": 62,
      "title": "Part 3 · Chapter 8 — Seventeen years — Andrey's illness and death"
    },
    {
      "n": 63,
      "title": "Part 4 · Chapter 1 — The Texture of Time — lecture and reunion drive"
    },
    {
      "n": 64,
      "title": "Part 5 · Chapter 1 — Old age together — the memoir completed"
    },
    {
      "n": 65,
      "title": "Part 5 · Chapter 2 — Marginalia — Ada in the margins"
    },
    {
      "n": 66,
      "title": "Part 5 · Chapter 3 — Death discussed — the lovers' conversation"
    },
    {
      "n": 67,
      "title": "Part 5 · Chapter 4 — Vaniada — names merging"
    },
    {
      "n": 68,
      "title": "Part 5 · Chapter 5 — The book as body — pain and persistence"
    },
    {
      "n": 69,
      "title": "Part 5 · Chapter 6 — Coda — family chronicle closed"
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
