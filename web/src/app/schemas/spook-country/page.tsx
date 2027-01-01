import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Spook Country dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/spook-country-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "spook-country",
  "title": "Spook Country",
  "author": "William Gibson",
  "year": 2007,
  "shortTitle": "SC",
  "totalUnits": 84,
  "unitType": "chapter",
  "totalAnnotations": 504,
  "verbatim": 84,
  "anchors": 420,
  "description": "Gibson's Blue Ant middle volume: locative art, containers and espionage in 84 titled chapters.",
  "indexing": "chapter.line: page_number = chapter, line_number = synthetic coordinate spread 1/19/37/55/73/91.",
  "rights": "Copyright © 2007 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Blue Ant trilogy. In copyright; original glosses from summaries/scholarship/wikis, no novel text reproduced. Verbatim = chapter-title target phrases only (one per chapter); all other target phrases are topic anchors. Cross-references to Sprawl (Neuromancer/Count Zero/Mona Lisa Overdrive) and Bridge (Virtual Light/Idoru/All Tomorrow's Parties) trilogies. No epub pin. See research-blueant.md for chapter-count/title sourcing and unknowns.",
  "epub": null,
  "registers": [
    {
      "id": "pattern-and-data",
      "name": "Pattern & data",
      "description": "Pattern recognition, data trails and apophenia in a networked world.",
      "count": 116
    },
    {
      "id": "media-and-celebrity",
      "name": "Media & celebrity",
      "description": "Brands, footage, fame and the manufacture of attention.",
      "count": 115
    },
    {
      "id": "corporate-and-state-power",
      "name": "Corporate & state power",
      "description": "Agencies, corporations and the contractors who serve both.",
      "count": 115
    },
    {
      "id": "bodies-and-identity",
      "name": "Bodies & identity",
      "description": "Allergies, addictions, prostheses and selves under pressure.",
      "count": 115
    },
    {
      "id": "hardboiled-noir-intertext",
      "name": "Hardboiled & noir intertext",
      "description": "Chandler, Hammett and the detective machinery under Gibson's surfaces.",
      "count": 115
    },
    {
      "id": "locative-and-everted-cyberspace",
      "name": "Locative & everted cyberspace",
      "description": "Cyberspace turned inside out: locative art and tagged space.",
      "count": 116
    },
    {
      "id": "espionage-and-surveillance",
      "name": "Espionage & surveillance",
      "description": "Spooks, watchers and the intelligence economy.",
      "count": 116
    },
    {
      "id": "street-tech-and-slang",
      "name": "Street tech & slang",
      "description": "Uses found for things: street technology and Gibson's slang.",
      "count": 116
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "WHITE LEGO"
    },
    {
      "n": 2,
      "title": "ANTS IN THE WATER"
    },
    {
      "n": 3,
      "title": "VOLAPUK"
    },
    {
      "n": 4,
      "title": "INTO THE LOCATIVE"
    },
    {
      "n": 5,
      "title": "TWO KINDS OF EMPTY"
    },
    {
      "n": 6,
      "title": "RIZE"
    },
    {
      "n": 7,
      "title": "BUENOS AIRES"
    },
    {
      "n": 8,
      "title": "CREEPING HER OUT"
    },
    {
      "n": 9,
      "title": "A COLD CIVIL WAR"
    },
    {
      "n": 10,
      "title": "NEW DEVONIAN"
    },
    {
      "n": 11,
      "title": "BOBBYLAND"
    },
    {
      "n": 12,
      "title": "THE SOURCE"
    },
    {
      "n": 13,
      "title": "BOXES"
    },
    {
      "n": 14,
      "title": "JUANA"
    },
    {
      "n": 15,
      "title": "SPIV"
    },
    {
      "n": 16,
      "title": "KNOWN EXITS"
    },
    {
      "n": 17,
      "title": "PIRATES AND TEAMS"
    },
    {
      "n": 18,
      "title": "ELEGGUA'S WINDOW"
    },
    {
      "n": 19,
      "title": "FISH"
    },
    {
      "n": 20,
      "title": "TULPA"
    },
    {
      "n": 21,
      "title": "SALT OF SOFIA"
    },
    {
      "n": 22,
      "title": "DRUM AND BASS"
    },
    {
      "n": 23,
      "title": "TWO MOORS"
    },
    {
      "n": 24,
      "title": "POPPIES"
    },
    {
      "n": 25,
      "title": "SUNSET PARK"
    },
    {
      "n": 26,
      "title": "GRAY'S PAPAYA"
    },
    {
      "n": 27,
      "title": "THE INTERNATIONAL CURRENCY OF BAD SHIT"
    },
    {
      "n": 28,
      "title": "BROTHERMAN"
    },
    {
      "n": 29,
      "title": "INSULATION"
    },
    {
      "n": 30,
      "title": "FOOTPRINT"
    },
    {
      "n": 31,
      "title": "PURO"
    },
    {
      "n": 32,
      "title": "MR. SIPPEE"
    },
    {
      "n": 33,
      "title": "COUNTERPANE"
    },
    {
      "n": 34,
      "title": "SPOOK COUNTRY"
    },
    {
      "n": 35,
      "title": "GUERREROS"
    },
    {
      "n": 36,
      "title": "SPECTACLES, TESTICLES, WALLET, AND WATCH"
    },
    {
      "n": 37,
      "title": "FREERUNNERS"
    },
    {
      "n": 38,
      "title": "TUBAL"
    },
    {
      "n": 39,
      "title": "TOOLMAKER"
    },
    {
      "n": 40,
      "title": "DANCING"
    },
    {
      "n": 41,
      "title": "HOUDINI"
    },
    {
      "n": 42,
      "title": "GOING AWAY"
    },
    {
      "n": 43,
      "title": "PONG"
    },
    {
      "n": 44,
      "title": "EXIT STRATEGY"
    },
    {
      "n": 45,
      "title": "BREAKBULK"
    },
    {
      "n": 46,
      "title": "VIP"
    },
    {
      "n": 47,
      "title": "N STREET"
    },
    {
      "n": 48,
      "title": "MONTAUK"
    },
    {
      "n": 49,
      "title": "ROTCH"
    },
    {
      "n": 50,
      "title": "WHISPERING GALLERY"
    },
    {
      "n": 51,
      "title": "CESSNA"
    },
    {
      "n": 52,
      "title": "SCHOOL CLOTHES"
    },
    {
      "n": 53,
      "title": "TO GIVE THEM THE PLEASURE"
    },
    {
      "n": 54,
      "title": "ICE"
    },
    {
      "n": 55,
      "title": "PHANTOM GUN SYNDROME"
    },
    {
      "n": 56,
      "title": "HENRY AND RICHARD"
    },
    {
      "n": 57,
      "title": "POPCORN"
    },
    {
      "n": 58,
      "title": "ALPHABET TALK"
    },
    {
      "n": 59,
      "title": "BLACK ZODIAC"
    },
    {
      "n": 60,
      "title": "ROLLING THE CODES"
    },
    {
      "n": 61,
      "title": "THE PELICAN CASE"
    },
    {
      "n": 62,
      "title": "SISTER"
    },
    {
      "n": 63,
      "title": "SURVIVAL, EVASION, RESISTANCE, AND ESCAPE"
    },
    {
      "n": 64,
      "title": "GLOCKING"
    },
    {
      "n": 65,
      "title": "EAST VAN HALEN"
    },
    {
      "n": 66,
      "title": "PING"
    },
    {
      "n": 67,
      "title": "WARDRIVING"
    },
    {
      "n": 68,
      "title": "SNAP"
    },
    {
      "n": 69,
      "title": "MAGNETS"
    },
    {
      "n": 70,
      "title": "PHO"
    },
    {
      "n": 71,
      "title": "HARD TO BE ONE"
    },
    {
      "n": 72,
      "title": "EVENT HORIZON"
    },
    {
      "n": 73,
      "title": "SPECIAL FORCES"
    },
    {
      "n": 74,
      "title": "AS DIRECTED"
    },
    {
      "n": 75,
      "title": "HEY, BUDDY"
    },
    {
      "n": 76,
      "title": "LOCATION SHOOT"
    },
    {
      "n": 77,
      "title": "SLACK ROPE"
    },
    {
      "n": 78,
      "title": "THEIR DIFFERENT DRUMMER"
    },
    {
      "n": 79,
      "title": "ARTIST AND REPERTOIRE"
    },
    {
      "n": 80,
      "title": "MONGOLIAN DEATH WORM"
    },
    {
      "n": 81,
      "title": "IN BETWEEN EVERYTHING"
    },
    {
      "n": 82,
      "title": "BEENIE'S"
    },
    {
      "n": 83,
      "title": "STRATHCONA"
    },
    {
      "n": 84,
      "title": "THE MAN WHO SHOT WALT DISNEY"
    }
  ],
  "series": {
    "title": "Blue Ant Trilogy",
    "position": 2,
    "total": 3,
    "previous": {
      "id": "pattern-recognition",
      "title": "Pattern Recognition"
    },
    "next": {
      "id": "zero-history",
      "title": "Zero History"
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
