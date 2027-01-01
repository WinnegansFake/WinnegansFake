import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Urth of the New Sun dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/urth-of-the-new-sun-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "urth-of-the-new-sun",
  "title": "The Urth of the New Sun",
  "author": "Gene Wolfe",
  "year": 1987,
  "shortTitle": "UONS",
  "totalUnits": 51,
  "unitType": "chapter",
  "totalAnnotations": 306,
  "verbatim": 51,
  "anchors": 255,
  "description": "Wolfe's coda to the Book of the New Sun: Severian's voyage to Yesod in 51 Roman-numeral titled chapters.",
  "indexing": "chapter.line: page_number = chapter (1-51), line_number = synthetic coordinate spread through the chapter. ",
  "rights": "Copyright © 1987 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Wolfe 1987, coda to Book of the New Sun): no reproduced/pirated novel text; original glosses from contents listing, Lexicon Urthus paraphrase, summaries/scholarship as cited. 51 Roman-numeral titled chapters I The Mainmast to LI The Urth of the New Sun, plus Appendix The Miracle of Apu-Punchau (not a chapter, not annotated, mirroring Shadow Note on Translation). Titles verified jehlp.net contents; audiobook listings merging to 48 tracks are not chapter count. page_number=chapter 1-51, dir chapter_XX/page_0XX.json, lines 1/16/31/46/61/76, 6/ch=306. Verbatim=51 chapter-title phrases only; other 255 anchors. Registers=eight shared New Sun registers. epub:null no pin; Roman-numeral titled-heading mapper validating I-LI, appendix excluded.",
  "epub": null,
  "registers": [
    {
      "id": "severian-and-memory",
      "name": "Severian and Memory",
      "description": "Memoir rewritten aboard ship; recognition across time.",
      "count": 76
    },
    {
      "id": "torturers-and-guilds",
      "name": "Torturers and Guilds",
      "description": "Guild past against Autarch and ambassador roles.",
      "count": 76
    },
    {
      "id": "urth-and-dying-sun",
      "name": "Urth and the Dying Sun",
      "description": "Briah, Yesod, flood and Ushas renewed.",
      "count": 76
    },
    {
      "id": "archaic-lexicon",
      "name": "Archaic Lexicon",
      "description": "Hierodules, hierogrammates, eidolon and translation conceit.",
      "count": 76
    },
    {
      "id": "religion-and-conciliator",
      "name": "Religion and the Conciliator",
      "description": "New Sun judgment, Apu-Punchau cult and the Sleeper.",
      "count": 77
    },
    {
      "id": "alzabo-and-identity",
      "name": "Alzabo and Identity",
      "description": "Eidolon Severian, doubles, Zak/Tzadkiel and cenotaph self.",
      "count": 78
    },
    {
      "id": "women-of-urth",
      "name": "Women of Urth",
      "description": "Gunnie, Burgundofara, Juturna and remembered Dorcas/Thecla.",
      "count": 77
    },
    {
      "id": "unreliable-narration",
      "name": "Unreliable Narration",
      "description": "Second manuscript, omissions and retrospective patterning.",
      "count": 76
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "I · The Mainmast"
    },
    {
      "n": 2,
      "title": "II · The Fifth Sailor"
    },
    {
      "n": 3,
      "title": "III · The Cabin"
    },
    {
      "n": 4,
      "title": "IV · The Citizens of the Sails"
    },
    {
      "n": 5,
      "title": "V · The Hero and the Hierodules"
    },
    {
      "n": 6,
      "title": "VI · A Death and the Dark"
    },
    {
      "n": 7,
      "title": "VII · A Death in the Light"
    },
    {
      "n": 8,
      "title": "VIII · The Empty Sleeve"
    },
    {
      "n": 9,
      "title": "IX · The Empty Air"
    },
    {
      "n": 10,
      "title": "X · Interlude"
    },
    {
      "n": 11,
      "title": "XI · Skirmish"
    },
    {
      "n": 12,
      "title": "XII · The Semblance"
    },
    {
      "n": 13,
      "title": "XIII · The Battles"
    },
    {
      "n": 14,
      "title": "XIV · The End of the Universe"
    },
    {
      "n": 15,
      "title": "XV · Yesod"
    },
    {
      "n": 16,
      "title": "XVI · The Epitome"
    },
    {
      "n": 17,
      "title": "XVII · The Isle"
    },
    {
      "n": 18,
      "title": "XVIII · The Examination"
    },
    {
      "n": 19,
      "title": "XIX · Silence"
    },
    {
      "n": 20,
      "title": "XX · The Coiled Room"
    },
    {
      "n": 21,
      "title": "XXI · Tzadkiel"
    },
    {
      "n": 22,
      "title": "XXII · Descent"
    },
    {
      "n": 23,
      "title": "XXIII · The Ship"
    },
    {
      "n": 24,
      "title": "XXIV · The Captain"
    },
    {
      "n": 25,
      "title": "XXV · Passion and the Passageway"
    },
    {
      "n": 26,
      "title": "XXVI · Gunnie and Burgundofara"
    },
    {
      "n": 27,
      "title": "XXVII · The Return to Urth"
    },
    {
      "n": 28,
      "title": "XXVIII · The Village Beside the Stream"
    },
    {
      "n": 29,
      "title": "XXIX · Among the Villagers"
    },
    {
      "n": 30,
      "title": "XXX · Ceryx"
    },
    {
      "n": 31,
      "title": "XXXI · Zama"
    },
    {
      "n": 32,
      "title": "XXXII · To the Alcyone"
    },
    {
      "n": 33,
      "title": "XXXIII · Aboard the Alcyone"
    },
    {
      "n": 34,
      "title": "XXXIV · Saltus Again"
    },
    {
      "n": 35,
      "title": "XXXV · Nessus Again"
    },
    {
      "n": 36,
      "title": "XXXVI · The Citadel Again"
    },
    {
      "n": 37,
      "title": "XXXVII · The Book of the New Sun"
    },
    {
      "n": 38,
      "title": "XXXVIII · To the Tomb of the Monarch"
    },
    {
      "n": 39,
      "title": "XXXIX · The Claw of the Conciliator Again"
    },
    {
      "n": 40,
      "title": "XL · The Brook Beyond Briah"
    },
    {
      "n": 41,
      "title": "XLI · Severian from His Cenotaph"
    },
    {
      "n": 42,
      "title": "XLII · Ding, Dong, Ding!"
    },
    {
      "n": 43,
      "title": "XLIII · The Evening Tide"
    },
    {
      "n": 44,
      "title": "XLIV · The Morning Tide"
    },
    {
      "n": 45,
      "title": "XLV · The Boat"
    },
    {
      "n": 46,
      "title": "XLVI · The Runaway"
    },
    {
      "n": 47,
      "title": "XLVII · The Sunken City"
    },
    {
      "n": 48,
      "title": "XLVIII · Old Lands and New"
    },
    {
      "n": 49,
      "title": "XLIX · Apu-Punchau"
    },
    {
      "n": 50,
      "title": "L · Darkness in the House of Day"
    },
    {
      "n": 51,
      "title": "LI · The Urth of the New Sun"
    }
  ],
  "series": {
    "title": "Book of the New Sun + Urth",
    "position": 5,
    "total": 5,
    "previous": {
      "id": "citadel-of-the-autarch",
      "title": "The Citadel of the Autarch"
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
