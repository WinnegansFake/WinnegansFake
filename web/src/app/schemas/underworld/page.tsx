import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Underworld dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/underworld-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "underworld",
  "title": "Underworld",
  "author": "Don DeLillo",
  "year": 1997,
  "shortTitle": "Underworld",
  "totalUnits": 45,
  "unitType": "chapter",
  "totalAnnotations": 270,
  "verbatim": 0,
  "anchors": 270,
  "description": "DeLillo's Cold War epic of baseball, waste and connection: prologue, 40 chapters, Manx Martin interludes and epilogue as 45 sequential units.",
  "indexing": "chapter.line: page_number = chapter (1-45), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright 1997 Don DeLillo (Scribner). Scholarly annotations distributed under CC BY-SA 4.0. No reproduced text; reader-supplied EPUB only; no canonical edition or checksum/hash pin is registered.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Sequential chapters: Prologue (The Triumph of Death) + Part 1 Long Tall Sally ch1-7 + Manx Martin 1 + Part 2 Elegy for Left Hand Alone ch1-10 + Part 3 The Cloud of Unknowing ch1-3 + Manx Martin 2 + Part 4 Cocksucker Blues ch1-5 + Part 5 Better Things for Better Living Through Chemistry ch1-7 + Manx Martin 3 + Part 6 Arrangement in Gray and Black ch1-8 + Epilogue (Das Kapital) = 1+7+1+10+3+1+5+7+1+8+1 = 45 units (40 numbered chapters + prologue + 3 Manx Martin interludes + epilogue). chapter_NN/page_NNN.json, page_number=global unit 1-45, part=1-6 or prologue/manx-martin-N/epilogue, line_number spread 1/19/37/55/73/91. Chapter counts per part from Course Hero/BookRags chapter summaries. All target_phrase values are original topic anchors; verbatim=0, no pirated text consulted. Glosses are original, from the summaries/scholarship cited per annotation.",
  "epub": null,
  "registers": [
    {
      "id": "baseball-and-memory",
      "name": "Baseball & memory",
      "description": "The 1951 pennant game, the ball's journey and memory as national relic.",
      "count": 34
    },
    {
      "id": "waste-and-landfill",
      "name": "Waste & landfill",
      "description": "Garbage, landfills and what a culture throws away and cannot bury.",
      "count": 21
    },
    {
      "id": "cold-war-nuclear",
      "name": "Cold War & the nuclear",
      "description": "Bomb, fallout, deterrence and the underground twin of the American century.",
      "count": 19
    },
    {
      "id": "art-and-commodity",
      "name": "Art & commodity",
      "description": "Painting, advertising, graffiti and art inside the market.",
      "count": 35
    },
    {
      "id": "faith-and-bronx",
      "name": "Faith & the Bronx",
      "description": "Catholic schooling, Sister Edgar and the old neighbourhood's theology.",
      "count": 45
    },
    {
      "id": "media-and-video",
      "name": "Media & video",
      "description": "Video, television and the mediated image of death and history.",
      "count": 19
    },
    {
      "id": "family-and-fathers",
      "name": "Family & fathers",
      "description": "Nick and Matt, the vanished father, and the Bronx household.",
      "count": 56
    },
    {
      "id": "history-and-connection",
      "name": "History & connection",
      "description": "Everything is connected: systems, coincidences and DeLillo's connective tissue.",
      "count": 41
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Prologue — The Triumph of Death, October 3, 1951"
    },
    {
      "n": 2,
      "title": "Part 1, Chapter 1 — Long Tall Sally: Nick seeks Klara (Spring-Summer 1992)"
    },
    {
      "n": 3,
      "title": "Part 1, Chapter 2 — Long Tall Sally: desert art and marriage"
    },
    {
      "n": 4,
      "title": "Part 1, Chapter 3 — Long Tall Sally: Dodgers game, company box"
    },
    {
      "n": 5,
      "title": "Part 1, Chapter 4 — Long Tall Sally: work, waste, talk"
    },
    {
      "n": 6,
      "title": "Part 1, Chapter 5 — Long Tall Sally: Condomology"
    },
    {
      "n": 7,
      "title": "Part 1, Chapter 6 — Long Tall Sally: Klara's project"
    },
    {
      "n": 8,
      "title": "Part 1, Chapter 7 — Long Tall Sally: 1951 flashback, the ball taken"
    },
    {
      "n": 9,
      "title": "Manx Martin 1 — October 3, 1951: selling the ball"
    },
    {
      "n": 10,
      "title": "Part 2, Chapter 1 — Elegy for Left Hand Alone: Texas Highway Killer video"
    },
    {
      "n": 11,
      "title": "Part 2, Chapter 2 — Elegy for Left Hand Alone: replay and dread"
    },
    {
      "n": 12,
      "title": "Part 2, Chapter 3 — Elegy for Left Hand Alone: Brian visits Marvin Lundy"
    },
    {
      "n": 13,
      "title": "Part 2, Chapter 4 — Elegy for Left Hand Alone: Lundy's history of the ball"
    },
    {
      "n": 14,
      "title": "Part 2, Chapter 5 — Elegy for Left Hand Alone: Nick buys the ball"
    },
    {
      "n": 15,
      "title": "Part 2, Chapter 6 — Elegy for Left Hand Alone: Matt visits Bronzini"
    },
    {
      "n": 16,
      "title": "Part 2, Chapter 7 — Elegy for Left Hand Alone: Bronzini and the neighbourhood"
    },
    {
      "n": 17,
      "title": "Part 2, Chapter 8 — Elegy for Left Hand Alone: Sister Edgar"
    },
    {
      "n": 18,
      "title": "Part 2, Chapter 9 — Elegy for Left Hand Alone: Marian and Brian"
    },
    {
      "n": 19,
      "title": "Part 2, Chapter 10 — Elegy for Left Hand Alone: Richard and the forty miles"
    },
    {
      "n": 20,
      "title": "Part 3, Chapter 1 — The Cloud of Unknowing: Nick and Donna, 1978"
    },
    {
      "n": 21,
      "title": "Part 3, Chapter 2 — The Cloud of Unknowing: Marvin in San Francisco"
    },
    {
      "n": 22,
      "title": "Part 3, Chapter 3 — The Cloud of Unknowing: fight and return"
    },
    {
      "n": 23,
      "title": "Manx Martin 2 — October 3, 1951: ball in pocket"
    },
    {
      "n": 24,
      "title": "Part 4, Chapter 1 — Cocksucker Blues: Klara in New York, summer 1974"
    },
    {
      "n": 25,
      "title": "Part 4, Chapter 2 — Cocksucker Blues: art, film, city"
    },
    {
      "n": 26,
      "title": "Part 4, Chapter 3 — Cocksucker Blues: cinema and Matt in New Mexico"
    },
    {
      "n": 27,
      "title": "Part 4, Chapter 4 — Cocksucker Blues: Matt and Janet camping"
    },
    {
      "n": 28,
      "title": "Part 4, Chapter 5 — Cocksucker Blues: Klara chooses, 1974 closes"
    },
    {
      "n": 29,
      "title": "Part 5, Chapter 1 — Better Things: Nick in detention, Lenny Bruce"
    },
    {
      "n": 30,
      "title": "Part 5, Chapter 2 — Better Things: Demings, Sputnik, Jell-O"
    },
    {
      "n": 31,
      "title": "Part 5, Chapter 3 — Better Things: Father Paulus, 1955"
    },
    {
      "n": 32,
      "title": "Part 5, Chapter 4 — Better Things: Hoover and Tolson, 1966"
    },
    {
      "n": 33,
      "title": "Part 5, Chapter 5 — Better Things: Lenny Bruce and other fragments"
    },
    {
      "n": 34,
      "title": "Part 5, Chapter 6 — Better Things: Marian meets Nick, Vietnam"
    },
    {
      "n": 35,
      "title": "Part 5, Chapter 7 — Better Things: 1953 and the fragments close"
    },
    {
      "n": 36,
      "title": "Manx Martin 3 — October 3, 1951: the crowd of buyers"
    },
    {
      "n": 37,
      "title": "Part 6, Chapter 1 — Arrangement in Gray and Black: Bronzini, 1951"
    },
    {
      "n": 38,
      "title": "Part 6, Chapter 2 — Arrangement in Gray and Black: neighbourhood lives"
    },
    {
      "n": 39,
      "title": "Part 6, Chapter 3 — Arrangement in Gray and Black: chess lesson"
    },
    {
      "n": 40,
      "title": "Part 6, Chapter 4 — Arrangement in Gray and Black: Nick bored"
    },
    {
      "n": 41,
      "title": "Part 6, Chapter 5 — Arrangement in Gray and Black: Klara and Nick, 1952"
    },
    {
      "n": 42,
      "title": "Part 6, Chapter 6 — Arrangement in Gray and Black: after the affair"
    },
    {
      "n": 43,
      "title": "Part 6, Chapter 7 — Arrangement in Gray and Black: Carmela and gossip"
    },
    {
      "n": 44,
      "title": "Part 6, Chapter 8 — Arrangement in Gray and Black: Nick shoots George"
    },
    {
      "n": 45,
      "title": "Epilogue — Das Kapital: Kazakhstan and the billboard"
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
