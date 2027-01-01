import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * 2666 dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/2666-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "2666",
  "title": "2666",
  "author": "Roberto Bolaño",
  "year": 2004,
  "shortTitle": "2666",
  "totalUnits": 50,
  "unitType": "section",
  "totalAnnotations": 300,
  "verbatim": 0,
  "anchors": 300,
  "description": "Bolaño's five-part novel of critics, Santa Teresa and Archimboldi: 50 sequential sections across the five parts, indexed by section and synthetic line.",
  "indexing": "section.line: page_number = section (1-50), line_number = synthetic coordinate spread through the section. ",
  "rights": "Copyright the estate of Roberto Bolano (Anagrama 2004; English translation Natasha Wimmer 2008). Scholarly annotations distributed under CC BY-SA 4.0. No reproduced text; reader-supplied EPUB only; no canonical edition or checksum/hash pin is registered.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Sequential mapper sections: the novel has five titled parts and no numbered chapters (Lopez-Prieto: parts, not traditional chapters), so units are sequential sections allocated in proportion to Picador part lengths 161/68/122/284/260pp = 9/4/7/16/14 = 50 sections. section_NN/page_NNN.json, page_number=global section 1-50, part=1-5, line_number spread 1/19/37/55/73/91. Section boundaries are mapper-imposed topic ranges, not authorial divisions; an EPUB mapper must split each part sequentially by length/topic and validate manually. All target_phrase values are original topic anchors (names, places, motifs); verbatim=0, no pirated text consulted. Glosses are original, from the scholarship/summaries cited per annotation.",
  "epub": null,
  "registers": [
    {
      "id": "critics-and-archimboldi",
      "name": "Critics & Archimboldi",
      "description": "The four critics, the reclusive novelist and the hunt for an author who will not be found.",
      "count": 34
    },
    {
      "id": "literature-and-violence",
      "name": "Literature & violence",
      "description": "Writing, reading and the violence literature records, aestheticises or fails to stop.",
      "count": 26
    },
    {
      "id": "santa-teresa-border",
      "name": "Santa Teresa & the border",
      "description": "The fictional border city, its factories, desert and impunity.",
      "count": 36
    },
    {
      "id": "femicide-and-impunity",
      "name": "Femicide & impunity",
      "description": "The murdered women of Santa Teresa and the institutions that do not answer.",
      "count": 80
    },
    {
      "id": "exile-and-madness",
      "name": "Exile & madness",
      "description": "Exiles, visionaries and minds broken by history, art or the border.",
      "count": 19
    },
    {
      "id": "journalism-and-witness",
      "name": "Journalism & witness",
      "description": "Reporters, witnesses and what testimony can and cannot carry.",
      "count": 25
    },
    {
      "id": "war-and-history",
      "name": "War & history",
      "description": "The twentieth century's wars and their long tail into the novel's present.",
      "count": 38
    },
    {
      "id": "form-and-fragment",
      "name": "Form & fragment",
      "description": "Five parts, lists, digressions and the fragment as the novel's unit of truth.",
      "count": 42
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Part 1, Section 1 — Four critics find Archimboldi (The Part About the Critics)"
    },
    {
      "n": 2,
      "title": "Part 1, Section 2 — Careers, translations and reputation"
    },
    {
      "n": 3,
      "title": "Part 1, Section 3 — Norton, Pelletier, Espinoza, Morini"
    },
    {
      "n": 4,
      "title": "Part 1, Section 4 — London and the taxi driver"
    },
    {
      "n": 5,
      "title": "Part 1, Section 5 — Traces, publishers and a rumour from Mexico"
    },
    {
      "n": 6,
      "title": "Part 1, Section 6 — Arrival in Santa Teresa"
    },
    {
      "n": 7,
      "title": "Part 1, Section 7 — The critics in the border city"
    },
    {
      "n": 8,
      "title": "Part 1, Section 8 — Departure without Archimboldi"
    },
    {
      "n": 9,
      "title": "Part 1, Section 9 — Bookends: critics and the final part"
    },
    {
      "n": 10,
      "title": "Part 2, Section 1 — Amalfitano, Rosa and exile (The Part About Amalfitano)"
    },
    {
      "n": 11,
      "title": "Part 2, Section 2 — The geometry book on the clothesline"
    },
    {
      "n": 12,
      "title": "Part 2, Section 3 — The voice"
    },
    {
      "n": 13,
      "title": "Part 2, Section 4 — Fear for Rosa"
    },
    {
      "n": 14,
      "title": "Part 3, Section 1 — Oscar Fate in New York (The Part About Fate)"
    },
    {
      "n": 15,
      "title": "Part 3, Section 2 — Journey to Santa Teresa"
    },
    {
      "n": 16,
      "title": "Part 3, Section 3 — The fight and the journalists"
    },
    {
      "n": 17,
      "title": "Part 3, Section 4 — Rosa and danger"
    },
    {
      "n": 18,
      "title": "Part 3, Section 5 — Klaus Haas in prison"
    },
    {
      "n": 19,
      "title": "Part 3, Section 6 — Getting Rosa out"
    },
    {
      "n": 20,
      "title": "Part 3, Section 7 — Fate as hinge"
    },
    {
      "n": 21,
      "title": "Part 4, Section 1 — 1993: the catalogue begins (The Part About the Crimes)"
    },
    {
      "n": 22,
      "title": "Part 4, Section 2 — 1993 continued: dumps, lots, maquiladoras"
    },
    {
      "n": 23,
      "title": "Part 4, Section 3 — Investigators: Martinez and Elvira"
    },
    {
      "n": 24,
      "title": "Part 4, Section 4 — 1994: the new dump and unidentified remains"
    },
    {
      "n": 25,
      "title": "Part 4, Section 5 — Klaus Haas arrested"
    },
    {
      "n": 26,
      "title": "Part 4, Section 6 — Haas press conference and the Uribe claim"
    },
    {
      "n": 27,
      "title": "Part 4, Section 7 — Sergio, the press and the power system"
    },
    {
      "n": 28,
      "title": "Part 4, Section 8 — Lalo Cura"
    },
    {
      "n": 29,
      "title": "Part 4, Section 9 — Los Bisontes"
    },
    {
      "n": 30,
      "title": "Part 4, Section 10 — 1995: the list lengthens"
    },
    {
      "n": 31,
      "title": "Part 4, Section 11 — 1996: fifty-seven and counting"
    },
    {
      "n": 32,
      "title": "Part 4, Section 12 — Kessler and outside expertise"
    },
    {
      "n": 33,
      "title": "Part 4, Section 13 — Police, protection and corruption"
    },
    {
      "n": 34,
      "title": "Part 4, Section 14 — 1997: cases closed, list unfinished"
    },
    {
      "n": 35,
      "title": "Part 4, Section 15 — Form: catalogue, reportage, mercy"
    },
    {
      "n": 36,
      "title": "Part 4, Section 16 — Juarez behind Santa Teresa"
    },
    {
      "n": 37,
      "title": "Part 5, Section 1 — Hans Reiter, Prussian childhood (The Part About Archimboldi)"
    },
    {
      "n": 38,
      "title": "Part 5, Section 2 — Lotte and the Zumpe estate"
    },
    {
      "n": 39,
      "title": "Part 5, Section 3 — Berlin and Ingeborg"
    },
    {
      "n": 40,
      "title": "Part 5, Section 4 — The Eastern Front"
    },
    {
      "n": 41,
      "title": "Part 5, Section 5 — Ansky's notebook"
    },
    {
      "n": 42,
      "title": "Part 5, Section 6 — POW camp and Sammer"
    },
    {
      "n": 43,
      "title": "Part 5, Section 7 — Cologne and Ingeborg again"
    },
    {
      "n": 44,
      "title": "Part 5, Section 8 — Becoming Archimboldi"
    },
    {
      "n": 45,
      "title": "Part 5, Section 9 — Ingeborg's death and the travelling writer"
    },
    {
      "n": 46,
      "title": "Part 5, Section 10 — Fame, Mrs Bubis and disappearance"
    },
    {
      "n": 47,
      "title": "Part 5, Section 11 — Lotte, Werner and Klaus"
    },
    {
      "n": 48,
      "title": "Part 5, Section 12 — Klaus in America and Mexico"
    },
    {
      "n": 49,
      "title": "Part 5, Section 13 — Lotte finds her brother"
    },
    {
      "n": 50,
      "title": "Part 5, Section 14 — Departure for Santa Teresa: the novel stops"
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
