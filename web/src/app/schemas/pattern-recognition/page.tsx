import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Pattern Recognition dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/pattern-recognition-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "pattern-recognition",
  "title": "Pattern Recognition",
  "author": "William Gibson",
  "year": 2003,
  "shortTitle": "PR",
  "totalUnits": 43,
  "unitType": "chapter",
  "totalAnnotations": 258,
  "verbatim": 43,
  "anchors": 215,
  "description": "Gibson's Blue Ant opener: Cayce Pollard, the footage and a logo allergy, in 43 titled chapters.",
  "indexing": "chapter.line: page_number = chapter, line_number = synthetic coordinate spread 1/19/37/55/73/91.",
  "rights": "Copyright © 2003 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Blue Ant trilogy. In copyright; original glosses from summaries/scholarship/wikis, no novel text reproduced. Verbatim = chapter-title target phrases only (one per chapter); all other target phrases are topic anchors. Cross-references to Sprawl (Neuromancer/Count Zero/Mona Lisa Overdrive) and Bridge (Virtual Light/Idoru/All Tomorrow's Parties) trilogies. No epub pin. See research-blueant.md for chapter-count/title sourcing and unknowns.",
  "epub": null,
  "registers": [
    {
      "id": "pattern-and-data",
      "name": "Pattern & data",
      "description": "Pattern recognition, data trails and apophenia in a networked world.",
      "count": 59
    },
    {
      "id": "media-and-celebrity",
      "name": "Media & celebrity",
      "description": "Brands, footage, fame and the manufacture of attention.",
      "count": 59
    },
    {
      "id": "corporate-and-state-power",
      "name": "Corporate & state power",
      "description": "Agencies, corporations and the contractors who serve both.",
      "count": 59
    },
    {
      "id": "bodies-and-identity",
      "name": "Bodies & identity",
      "description": "Allergies, addictions, prostheses and selves under pressure.",
      "count": 58
    },
    {
      "id": "hardboiled-noir-intertext",
      "name": "Hardboiled & noir intertext",
      "description": "Chandler, Hammett and the detective machinery under Gibson's surfaces.",
      "count": 59
    },
    {
      "id": "street-tech-and-slang",
      "name": "Street tech & slang",
      "description": "Uses found for things: street technology and Gibson's slang.",
      "count": 60
    },
    {
      "id": "footage-and-apophenia",
      "name": "Footage & apophenia",
      "description": "The mysterious footage and the compulsion to find the pattern.",
      "count": 60
    },
    {
      "id": "grief-and-september-11",
      "name": "Grief & September 11",
      "description": "Cayce's missing father and the wound under Pattern Recognition.",
      "count": 59
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "THE WEBSITE OF DREADFUL NIGHT"
    },
    {
      "n": 2,
      "title": "BITCH"
    },
    {
      "n": 3,
      "title": "THE ATTACHMENT"
    },
    {
      "n": 4,
      "title": "MATH GRENADES"
    },
    {
      "n": 5,
      "title": "WHAT THEY DESERVE"
    },
    {
      "n": 6,
      "title": "THE MATCH FACTORY"
    },
    {
      "n": 7,
      "title": "THE PROPOSITION"
    },
    {
      "n": 8,
      "title": "WATERMARK"
    },
    {
      "n": 9,
      "title": "TRANS"
    },
    {
      "n": 10,
      "title": "JACK MOVES, JANE FACES"
    },
    {
      "n": 11,
      "title": "BOONE CHU"
    },
    {
      "n": 12,
      "title": "APOPHENIA"
    },
    {
      "n": 13,
      "title": "LITTLE BOAT"
    },
    {
      "n": 14,
      "title": "THE GAIJIN FACE OF BIKKLE"
    },
    {
      "n": 15,
      "title": "SINGULARITY"
    },
    {
      "n": 16,
      "title": "GOING MOBILE"
    },
    {
      "n": 17,
      "title": "MAKING MAYHEM"
    },
    {
      "n": 18,
      "title": "HONGO"
    },
    {
      "n": 19,
      "title": "INTO THE MYSTIC"
    },
    {
      "n": 20,
      "title": "UBER-BONES"
    },
    {
      "n": 21,
      "title": "THE DEAD REMEMBER"
    },
    {
      "n": 22,
      "title": "TARN"
    },
    {
      "n": 23,
      "title": "DICKHEADS"
    },
    {
      "n": 24,
      "title": "CYPRUS"
    },
    {
      "n": 25,
      "title": "SIGIL"
    },
    {
      "n": 26,
      "title": "SIGINT"
    },
    {
      "n": 27,
      "title": "THE SHAPE OF THE ENTHUSIAST"
    },
    {
      "n": 28,
      "title": "WITHIN THE MEANING"
    },
    {
      "n": 29,
      "title": "PROTOCOL"
    },
    {
      "n": 30,
      "title": ".RU"
    },
    {
      "n": 31,
      "title": "THE PROTOTYPE"
    },
    {
      "n": 32,
      "title": "PARTICIPATION MYSTIQUE"
    },
    {
      "n": 33,
      "title": "BOT"
    },
    {
      "n": 34,
      "title": "ZAMOSKVARECH"
    },
    {
      "n": 35,
      "title": "KDOEMN"
    },
    {
      "n": 36,
      "title": "THE DIG"
    },
    {
      "n": 37,
      "title": "KINO"
    },
    {
      "n": 38,
      "title": "PUPPENKOPF"
    },
    {
      "n": 39,
      "title": "RED DUST"
    },
    {
      "n": 40,
      "title": "THE DREAM ACADEMY"
    },
    {
      "n": 41,
      "title": "A TOAST TO MR. POLLARD"
    },
    {
      "n": 42,
      "title": "HIS MISSINGNESS"
    },
    {
      "n": 43,
      "title": "MAIL"
    }
  ],
  "series": {
    "title": "Blue Ant Trilogy",
    "position": 1,
    "total": 3,
    "next": {
      "id": "spook-country",
      "title": "Spook Country"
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
