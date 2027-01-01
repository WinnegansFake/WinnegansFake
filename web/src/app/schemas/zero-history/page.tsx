import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Zero History dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/zero-history-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "zero-history",
  "title": "Zero History",
  "author": "William Gibson",
  "year": 2010,
  "shortTitle": "ZH",
  "totalUnits": 87,
  "unitType": "chapter",
  "totalAnnotations": 522,
  "verbatim": 87,
  "anchors": 435,
  "description": "Gibson's Blue Ant finale: the secret brand, Gabriel Hounds and Milgrim in 87 titled chapters.",
  "indexing": "chapter.line: page_number = chapter, line_number = synthetic coordinate spread 1/19/37/55/73/91.",
  "rights": "Copyright © 2010 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Blue Ant trilogy. In copyright; original glosses from summaries/scholarship/wikis, no novel text reproduced. Verbatim = chapter-title target phrases only (one per chapter); all other target phrases are topic anchors. Cross-references to Sprawl (Neuromancer/Count Zero/Mona Lisa Overdrive) and Bridge (Virtual Light/Idoru/All Tomorrow's Parties) trilogies. No epub pin. See research-blueant.md for chapter-count/title sourcing and unknowns.",
  "epub": null,
  "registers": [
    {
      "id": "pattern-and-data",
      "name": "Pattern & data",
      "description": "Pattern recognition, data trails and apophenia in a networked world.",
      "count": 120
    },
    {
      "id": "media-and-celebrity",
      "name": "Media & celebrity",
      "description": "Brands, footage, fame and the manufacture of attention.",
      "count": 120
    },
    {
      "id": "corporate-and-state-power",
      "name": "Corporate & state power",
      "description": "Agencies, corporations and the contractors who serve both.",
      "count": 120
    },
    {
      "id": "bodies-and-identity",
      "name": "Bodies & identity",
      "description": "Allergies, addictions, prostheses and selves under pressure.",
      "count": 119
    },
    {
      "id": "hardboiled-noir-intertext",
      "name": "Hardboiled & noir intertext",
      "description": "Chandler, Hammett and the detective machinery under Gibson's surfaces.",
      "count": 119
    },
    {
      "id": "secret-brand-and-fashion",
      "name": "Secret brand & fashion",
      "description": "The Gabriel Hounds, secret brands and fashion as code.",
      "count": 120
    },
    {
      "id": "military-contracting",
      "name": "Military contracting",
      "description": "Contractors, security firms and the privatised war machine.",
      "count": 120
    },
    {
      "id": "street-tech-and-slang",
      "name": "Street tech & slang",
      "description": "Uses found for things: street technology and Gibson's slang.",
      "count": 119
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Cabinet"
    },
    {
      "n": 2,
      "title": "Edge City"
    },
    {
      "n": 3,
      "title": "Slut's Wool"
    },
    {
      "n": 4,
      "title": "Paradoxical Antagonist"
    },
    {
      "n": 5,
      "title": "Thin on the Ground"
    },
    {
      "n": 6,
      "title": "After the Gyratory"
    },
    {
      "n": 7,
      "title": "A Herf Gun in Frith Street"
    },
    {
      "n": 8,
      "title": "Curettage"
    },
    {
      "n": 9,
      "title": "Fuckstick"
    },
    {
      "n": 10,
      "title": "Eigenblich"
    },
    {
      "n": 11,
      "title": "Unpacking"
    },
    {
      "n": 12,
      "title": "Compliance Tool"
    },
    {
      "n": 13,
      "title": "Muskrat"
    },
    {
      "n": 14,
      "title": "Yellow Helmet"
    },
    {
      "n": 15,
      "title": "The Drop"
    },
    {
      "n": 16,
      "title": "Honor Bar"
    },
    {
      "n": 17,
      "title": "Homunculi"
    },
    {
      "n": 18,
      "title": "140"
    },
    {
      "n": 19,
      "title": "Presences"
    },
    {
      "n": 20,
      "title": "Augmented"
    },
    {
      "n": 21,
      "title": "Minus One"
    },
    {
      "n": 22,
      "title": "Foley"
    },
    {
      "n": 23,
      "title": "Meredith"
    },
    {
      "n": 24,
      "title": "Hunch"
    },
    {
      "n": 25,
      "title": "Tinfoil"
    },
    {
      "n": 26,
      "title": "Mother Russia"
    },
    {
      "n": 27,
      "title": "Japanese Baseball"
    },
    {
      "n": 28,
      "title": "White Pear Tea"
    },
    {
      "n": 29,
      "title": "Shiver"
    },
    {
      "n": 30,
      "title": "Sighting"
    },
    {
      "n": 31,
      "title": "Secret Machineries"
    },
    {
      "n": 32,
      "title": "Post-Acute"
    },
    {
      "n": 33,
      "title": "Burj"
    },
    {
      "n": 34,
      "title": "The Order Flow"
    },
    {
      "n": 35,
      "title": "Dongle"
    },
    {
      "n": 36,
      "title": "Vinegar and Brown Paper"
    },
    {
      "n": 37,
      "title": "Ajay"
    },
    {
      "n": 38,
      "title": "Getting Hotter"
    },
    {
      "n": 39,
      "title": "The Number"
    },
    {
      "n": 40,
      "title": "Enigma Rotors"
    },
    {
      "n": 41,
      "title": "Gear-Queer"
    },
    {
      "n": 42,
      "title": "Elvis, Graceland"
    },
    {
      "n": 43,
      "title": "Ichinomiya"
    },
    {
      "n": 44,
      "title": "The Verbals"
    },
    {
      "n": 45,
      "title": "Shrapnel, Supersonic"
    },
    {
      "n": 46,
      "title": "Tortoiseshell and Pinstripes"
    },
    {
      "n": 47,
      "title": "In the Cuisinart Atrium"
    },
    {
      "n": 48,
      "title": "Shotgun"
    },
    {
      "n": 49,
      "title": "Great Marlborough"
    },
    {
      "n": 50,
      "title": "Bank-Monument"
    },
    {
      "n": 51,
      "title": "Someone"
    },
    {
      "n": 52,
      "title": "The Matter in Greater Detail"
    },
    {
      "n": 53,
      "title": "Cricket"
    },
    {
      "n": 54,
      "title": "Air Glow"
    },
    {
      "n": 55,
      "title": "Mr. Wilson"
    },
    {
      "n": 56,
      "title": "Always is Genius"
    },
    {
      "n": 57,
      "title": "Something off the Shelf"
    },
    {
      "n": 58,
      "title": "Douche Baggage"
    },
    {
      "n": 59,
      "title": "The Art of the Thing"
    },
    {
      "n": 60,
      "title": "Ray"
    },
    {
      "n": 61,
      "title": "Facial Recognition"
    },
    {
      "n": 62,
      "title": "Walking"
    },
    {
      "n": 63,
      "title": "Curly Stays, Slow Food"
    },
    {
      "n": 64,
      "title": "Threat Management"
    },
    {
      "n": 65,
      "title": "Leopard Skin in Miniature"
    },
    {
      "n": 66,
      "title": "Zip"
    },
    {
      "n": 67,
      "title": "A Crushed Mouse"
    },
    {
      "n": 68,
      "title": "Hand-Eye"
    },
    {
      "n": 69,
      "title": "The Gifting Suite"
    },
    {
      "n": 70,
      "title": "Dazzle"
    },
    {
      "n": 71,
      "title": "The Ugly T-Shirt"
    },
    {
      "n": 72,
      "title": "Smithfield"
    },
    {
      "n": 73,
      "title": "The Patchwork Boyfriend"
    },
    {
      "n": 74,
      "title": "Map, Territory"
    },
    {
      "n": 75,
      "title": "Down the Darknets"
    },
    {
      "n": 76,
      "title": "Gone-Away Girl"
    },
    {
      "n": 77,
      "title": "Green Screen"
    },
    {
      "n": 78,
      "title": "El Lissitzky"
    },
    {
      "n": 79,
      "title": "Dungeon Master"
    },
    {
      "n": 80,
      "title": "Figures in a Landscape"
    },
    {
      "n": 81,
      "title": "On Site"
    },
    {
      "n": 82,
      "title": "London Eye"
    },
    {
      "n": 83,
      "title": "Please Go"
    },
    {
      "n": 84,
      "title": "New One"
    },
    {
      "n": 85,
      "title": "To Get a Handle on it"
    },
    {
      "n": 86,
      "title": "Doilies"
    },
    {
      "n": 87,
      "title": "The Other Side"
    }
  ],
  "series": {
    "title": "Blue Ant Trilogy",
    "position": 3,
    "total": 3,
    "previous": {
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
