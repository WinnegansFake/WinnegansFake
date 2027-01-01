import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Life and Opinions of Tristram Shandy, Gentleman dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/tristram-shandy-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "tristram-shandy",
  "title": "The Life and Opinions of Tristram Shandy, Gentleman",
  "author": "Laurence Sterne",
  "year": 1759,
  "shortTitle": "Tristram Shandy",
  "totalUnits": 58,
  "unitType": "chapter-group",
  "totalAnnotations": 348,
  "verbatim": 348,
  "anchors": 0,
  "description": "Sterne's digressive life and opinions: nine volumes grouped length-scaled into 58 chapter-group units, indexed by group and synthetic line.",
  "indexing": "chapter-group.line: page_number = sequential chapter-group unit 1-58 (never crossing a volume boundary), line_number = synthetic coordinate 1/16/31/46/61/76. Folder chapter_NNN = group unit; unit_title and book field carry volume and chapter range.",
  "rights": "Laurence Sterne, vols. I-IX 1759-1767; Everyman (1912) text with George Saintsbury introduction, Project Gutenberg #39270, public domain in the United States. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Public domain (Sterne 1759-1767); base text Project Gutenberg #39270 (Everyman 1912). 311 printed chapter headings across nine volumes (25/19/42/31/43/40/43/35/33; IV numbered to XXXII with XXIV wanting) grouped length-scaled into 58 chapter-group units x 6 = 348 verbatim-phrase annotations.",
  "epub": {
    "filename": "pg39270.epub",
    "sha256": "2bccb9b4e9a893dc1df47b2708c28f9e4c8794bf8776aa1fbbe452e362195fb2",
    "size": 594677,
    "url": "https://www.gutenberg.org/cache/epub/39270/pg39270.epub"
  },
  "registers": [
    {
      "id": "digression-and-time",
      "name": "Digression & time",
      "description": "A life that cannot get itself told for the digressions it requires.",
      "count": 86
    },
    {
      "id": "hobby-horses",
      "name": "Hobby-horses",
      "description": "Walter's theories, Toby's fortifications and every man's ruling obsession.",
      "count": 87
    },
    {
      "id": "association-of-ideas",
      "name": "Association of ideas",
      "description": "Locke's doctrine as narrative engine: one idea begetting the next.",
      "count": 87
    },
    {
      "id": "typographic-play",
      "name": "Typographic play",
      "description": "Black pages, marbled pages, asterisks and the book as object.",
      "count": 86
    },
    {
      "id": "learned-wit-and-sermons",
      "name": "Learned wit & sermons",
      "description": "Sermons, oaths, curses and eighteenth-century learned comedy.",
      "count": 87
    },
    {
      "id": "toby-trim-and-fortification",
      "name": "Toby, Trim & fortification",
      "description": "Uncle Toby, Corporal Trim and the bowling-green sieges.",
      "count": 88
    },
    {
      "id": "body-accidents-and-names",
      "name": "Body, accidents & names",
      "description": "Noses, windows, christenings and the accidents that make a life.",
      "count": 88
    },
    {
      "id": "reader-address",
      "name": "Reader address",
      "description": "Madam, Sir: the reader buttonholed, scolded and made accomplice.",
      "count": 87
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Volume I · Chapters I–VII"
    },
    {
      "n": 2,
      "title": "Volume I · Chapters VIII–X"
    },
    {
      "n": 3,
      "title": "Volume I · Chapters XI–XII"
    },
    {
      "n": 4,
      "title": "Volume I · Chapters XIII–XVI"
    },
    {
      "n": 5,
      "title": "Volume I · Chapters XVII–XIX"
    },
    {
      "n": 6,
      "title": "Volume I · Chapters XX–XXI"
    },
    {
      "n": 7,
      "title": "Volume I · Chapters XXII–XXV"
    },
    {
      "n": 8,
      "title": "Volume II · Chapters I–III"
    },
    {
      "n": 9,
      "title": "Volume II · Chapters IV–V"
    },
    {
      "n": 10,
      "title": "Volume II · Chapters VI–X"
    },
    {
      "n": 11,
      "title": "Volume II · Chapters XI–XIV"
    },
    {
      "n": 12,
      "title": "Volume II · Chapters XV–XVII"
    },
    {
      "n": 13,
      "title": "Volume II · Chapters XVIII–XIX"
    },
    {
      "n": 14,
      "title": "Volume III · Chapters I–VIII"
    },
    {
      "n": 15,
      "title": "Volume III · Chapters IX–XI"
    },
    {
      "n": 16,
      "title": "Volume III · Chapters XII–XVIII"
    },
    {
      "n": 17,
      "title": "Volume III · Chapters XIX–XX"
    },
    {
      "n": 18,
      "title": "Volume III · Chapters XXI–XXIV"
    },
    {
      "n": 19,
      "title": "Volume III · Chapters XXV–XXXIII"
    },
    {
      "n": 20,
      "title": "Volume III · Chapters XXXIV–XXXVIII"
    },
    {
      "n": 21,
      "title": "Volume III · Chapters XXXIX–XLII"
    },
    {
      "n": 22,
      "title": "Volume IV · Slawkenbergius’s Tale"
    },
    {
      "n": 23,
      "title": "Volume IV · Chapters I–IX"
    },
    {
      "n": 24,
      "title": "Volume IV · Chapters X–XV"
    },
    {
      "n": 25,
      "title": "Volume IV · Chapters XVI–XXI"
    },
    {
      "n": 26,
      "title": "Volume IV · Chapters XXII–XXVII"
    },
    {
      "n": 27,
      "title": "Volume IV · Chapters XXVIII–XXXII"
    },
    {
      "n": 28,
      "title": "Volume V · Chapters I–II"
    },
    {
      "n": 29,
      "title": "Volume V · Chapters III–VI"
    },
    {
      "n": 30,
      "title": "Volume V · Chapters VII–XII"
    },
    {
      "n": 31,
      "title": "Volume V · Chapters XIII–XIX"
    },
    {
      "n": 32,
      "title": "Volume V · Chapters XX–XXIX"
    },
    {
      "n": 33,
      "title": "Volume V · Chapters XXX–XXXVII"
    },
    {
      "n": 34,
      "title": "Volume V · Chapters XXXVIII–XLIII"
    },
    {
      "n": 35,
      "title": "Volume VI · Chapters I–VI"
    },
    {
      "n": 36,
      "title": "Volume VI · Chapters VII–X"
    },
    {
      "n": 37,
      "title": "Volume VI · Chapters XI–XVII"
    },
    {
      "n": 38,
      "title": "Volume VI · Chapters XVIII–XXII"
    },
    {
      "n": 39,
      "title": "Volume VI · Chapters XXIII–XXIX"
    },
    {
      "n": 40,
      "title": "Volume VI · Chapters XXX–XXXIV"
    },
    {
      "n": 41,
      "title": "Volume VI · Chapters XXXV–XL"
    },
    {
      "n": 42,
      "title": "Volume VII · Chapters I–VII"
    },
    {
      "n": 43,
      "title": "Volume VII · Chapters VIII–XVI"
    },
    {
      "n": 44,
      "title": "Volume VII · Chapters XVII–XXI"
    },
    {
      "n": 45,
      "title": "Volume VII · Chapters XXII–XXIX"
    },
    {
      "n": 46,
      "title": "Volume VII · Chapters XXX–XXXV"
    },
    {
      "n": 47,
      "title": "Volume VII · Chapters XXXVI–XLIII"
    },
    {
      "n": 48,
      "title": "Volume VIII · Chapters I–IX"
    },
    {
      "n": 49,
      "title": "Volume VIII · Chapters X–XVIII"
    },
    {
      "n": 50,
      "title": "Volume VIII · Chapter XIX"
    },
    {
      "n": 51,
      "title": "Volume VIII · Chapters XX–XXV"
    },
    {
      "n": 52,
      "title": "Volume VIII · Chapters XXVI–XXXIII"
    },
    {
      "n": 53,
      "title": "Volume VIII · Chapters XXXIV–XXXV"
    },
    {
      "n": 54,
      "title": "Volume IX · Chapters I–VII"
    },
    {
      "n": 55,
      "title": "Volume IX · Chapters VIII–XIV"
    },
    {
      "n": 56,
      "title": "Volume IX · Chapters XV–XXIV"
    },
    {
      "n": 57,
      "title": "Volume IX · Chapters XXV–XXX"
    },
    {
      "n": 58,
      "title": "Volume IX · Chapters XXXI–XXXIII"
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
