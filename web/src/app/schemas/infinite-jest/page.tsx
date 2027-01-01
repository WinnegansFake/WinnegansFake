import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Infinite Jest dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/infinite-jest-hero.jpg.
 */
const WORK = {
  "id": "infinite-jest",
  "title": "Infinite Jest",
  "author": "David Foster Wallace",
  "year": 1996,
  "shortTitle": "IJ",
  "totalUnits": 192,
  "unitType": "section",
  "totalAnnotations": 1152,
  "verbatim": 90,
  "anchors": 1062,
  "description": "Wallace's tennis-academy / halfway-house / Quebecois-separatist vastness, indexed by Greg Carlisle's 192-section scheme (Elegant Complexity, 2007) — external numbering, credited as such, since the novel prints no section numbers.",
  "indexing": "section.line: page_number = Carlisle section (1-192, Greg Carlisle, Elegant Complexity, 2007 — external numbering, not printed in the novel), line_number = synthetic coordinate. The 388 endnotes get anchors, not units.",
  "rights": "Copyright © 1996 David Foster Wallace. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Sections 97-192 only (96 sections x 6 = 576 annotations); sibling slice for sections 1-96 was absent at build time (no specs/infinite-jest-part1.json), so unitTitles covers 97-192 and totalAnnotations counts this half, with 1152 projected for the full book. Section numbering follows Greg Carlisle, Elegant Complexity (2007): 192 sections within 28 unnumbered chapters; the novel itself prints no section numbers. The novel has 388 endnotes (main text to p.981, notes to p.1079 in American editions). Wallace is in copyright: no verbatim text is reproduced; target_phrase values are short original anchors and all glosses are original, written from Carlisle, the Lisson reading companion, LitCharts, SuperSummary, GradeSaver and scholarship. A scene-list source consulted for ordering counts 189 scenes and splits some Carlisle sections, so section boundaries in this half should be cross-checked against Carlisle before EPUB heading-split mapping.",
  "epub": null,
  "registers": [
    {
      "id": "addiction-and-recovery",
      "name": "Addiction and Recovery",
      "description": "Substances, craving, relapse and the slow practices by which Ennet House residents and ETA students try to live without them."
    },
    {
      "id": "tennis-and-eta",
      "name": "Tennis and ETA",
      "description": "Enfield Tennis Academy: drills, rankings, Eschaton, urine tests and the conversion of children into spectacle."
    },
    {
      "id": "entertainment-and-the-samizdat",
      "name": "The Entertainment and the Samizdat",
      "description": "James Incandenza's lethal cartridge, its copies, viewers and hunters, and entertainment that abolishes choice."
    },
    {
      "id": "quebec-and-onan",
      "name": "Quebec and ONAN",
      "description": "The Organization of North American Nations, the Great Concavity, subsidized time and the AFR's separatist campaign."
    },
    {
      "id": "sincerity-vs-irony",
      "name": "Sincerity vs Irony",
      "description": "Plain speech, cliché, confession and the difficulty of meaning anything without protective detachment."
    },
    {
      "id": "filmography-incandenza",
      "name": "Filmography: Incandenza",
      "description": "James and Mario Incandenza's films, lenses, figurants and art made to reach an unreachable son."
    },
    {
      "id": "aa-and-surrender",
      "name": "AA and Surrender",
      "description": "Boston AA, sponsors, slogans, Higher Powers and surrender as a discipline rather than a defeat."
    },
    {
      "id": "family-and-trauma",
      "name": "Family and Trauma",
      "description": "The Incandenzas and other families: grief, abuse, maternal control and inherited damage."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Hal's Arizona admissions interview begins"
    },
    {
      "n": 2,
      "title": "Hal eats the mold: childhood memory"
    },
    {
      "n": 3,
      "title": "Hal tries to explain himself to the deans"
    },
    {
      "n": 4,
      "title": "Hal restrained in the men's room"
    },
    {
      "n": 5,
      "title": "Hal taken away by ambulance"
    },
    {
      "n": 6,
      "title": "Erdedy waits for a marijuana delivery"
    },
    {
      "n": 7,
      "title": "Hal and the professional conversationalist"
    },
    {
      "n": 8,
      "title": "Orin's phone call wakes Mario"
    },
    {
      "n": 9,
      "title": "The medical attache and the mystery cartridge"
    },
    {
      "n": 10,
      "title": "Wardine and Clenette"
    },
    {
      "n": 11,
      "title": "Bruce Green and Mildred Bonk"
    },
    {
      "n": 12,
      "title": "Hal and Mario talk God and grief"
    },
    {
      "n": 13,
      "title": "The medical attache still watching"
    },
    {
      "n": 14,
      "title": "Orin wakes in Arizona"
    },
    {
      "n": 15,
      "title": "Hal secretly smoking in the ETA pump room"
    },
    {
      "n": 16,
      "title": "Gately's burglary kills DuPlessis"
    },
    {
      "n": 17,
      "title": "InterLace and the teleputer described"
    },
    {
      "n": 18,
      "title": "Troeltsch sick in the dorm"
    },
    {
      "n": 19,
      "title": "A twelve-year-old's ETA nightmare"
    },
    {
      "n": 20,
      "title": "James Incandenza, Avril, Tavis: a history"
    },
    {
      "n": 21,
      "title": "Orin paraglides into the stadium"
    },
    {
      "n": 22,
      "title": "Pemulis's Big Buddy drug seminar"
    },
    {
      "n": 23,
      "title": "Hal's football-field tennis dream"
    },
    {
      "n": 24,
      "title": "Kate Gompert in hospital"
    },
    {
      "n": 25,
      "title": "The attache's wife returns; viewers accumulate"
    },
    {
      "n": 26,
      "title": "Schtitt and Mario walk and talk"
    },
    {
      "n": 27,
      "title": "Tiny Ewell detoxes"
    },
    {
      "n": 28,
      "title": "Who came to the attache's house"
    },
    {
      "n": 29,
      "title": "Marathe and Steeply meet above Tucson"
    },
    {
      "n": 30,
      "title": "Feral hamsters of the Great Concavity"
    },
    {
      "n": 31,
      "title": "Marathe and Steeply: the Entertainment and freedom"
    },
    {
      "n": 32,
      "title": "ETA locker room: pop quiz and banter"
    },
    {
      "n": 33,
      "title": "Marathe and Steeply silent at dusk"
    },
    {
      "n": 34,
      "title": "ETA shower room: Big Buddies and rankings"
    },
    {
      "n": 35,
      "title": "Marathe and Steeply: love, Helen, choosing"
    },
    {
      "n": 36,
      "title": "Big Buddy groups and engineered resentment"
    },
    {
      "n": 37,
      "title": "Mario and Millicent Kent"
    },
    {
      "n": 38,
      "title": "Marathe and Steeply: the anti-Entertainment argument"
    },
    {
      "n": 39,
      "title": "Marathe and Steeply: one-line coda"
    },
    {
      "n": 40,
      "title": "Lyle in the weight room"
    },
    {
      "n": 41,
      "title": "Poor Tony, C, and Dr Wo in Chinatown"
    },
    {
      "n": 42,
      "title": "Orin calls Hal: heat and separatists"
    },
    {
      "n": 43,
      "title": "Ennet House and its anonymous founder"
    },
    {
      "n": 44,
      "title": "The bricklayer's workers' comp letter"
    },
    {
      "n": 45,
      "title": "Hal's seventh-grade essay on TV heroes"
    },
    {
      "n": 46,
      "title": "Steeply's artificial-heart purse article"
    },
    {
      "n": 47,
      "title": "Table of anti-O.N.A.N. groups"
    },
    {
      "n": 48,
      "title": "The rise and fall of videophony"
    },
    {
      "n": 49,
      "title": "Pemulis sells clean urine; Hal and Pemulis"
    },
    {
      "n": 50,
      "title": "James Sr lectures young Jim; ruined knees"
    },
    {
      "n": 51,
      "title": "Pemulis scores DMZ"
    },
    {
      "n": 52,
      "title": "Mario's feral tennis prodigy film, narrated by Hal"
    },
    {
      "n": 53,
      "title": "Pat Montesian's Ennet House log transcripts"
    },
    {
      "n": 54,
      "title": "Madame Psychosis on the radio; Mario listens"
    },
    {
      "n": 55,
      "title": "Ennet House complex and units described"
    },
    {
      "n": 56,
      "title": "ETA weight room; Lyle consulted, Pemulis eavesdrops"
    },
    {
      "n": 57,
      "title": "Ennet residents; Tiny Ewell's tattoos"
    },
    {
      "n": 58,
      "title": "Pemulis explains the DMZ; the plan"
    },
    {
      "n": 59,
      "title": "Joelle at Molly Notkin's party"
    },
    {
      "n": 60,
      "title": "Subsidized Time chronology primer"
    },
    {
      "n": 61,
      "title": "Joelle remembers Orin and James"
    },
    {
      "n": 62,
      "title": "Helen Steeply's curriculum vitae"
    },
    {
      "n": 63,
      "title": "Joelle's overdose attempt"
    },
    {
      "n": 64,
      "title": "Enfield, Massachusetts and environs"
    },
    {
      "n": 65,
      "title": "Hal and Orin by phone: Himself's suicide"
    },
    {
      "n": 66,
      "title": "Port Washington tennis meet"
    },
    {
      "n": 67,
      "title": "Gately on Ennet staff; Day, Treat, Lenz"
    },
    {
      "n": 68,
      "title": "ETA returns from Long Island"
    },
    {
      "n": 69,
      "title": "Orin and Joelle: tennis to football"
    },
    {
      "n": 70,
      "title": "Poor Tony withdraws in the library"
    },
    {
      "n": 71,
      "title": "Prorector syllabus, Troeltsch broadcast, Poutrincourt class"
    },
    {
      "n": 72,
      "title": "Mario's birth and disabilities"
    },
    {
      "n": 73,
      "title": "Marathe and Steeply: children and freedom"
    },
    {
      "n": 74,
      "title": "Eschaton: Interdependence Day game"
    },
    {
      "n": 75,
      "title": "Boston AA meeting; Gately notices Joelle"
    },
    {
      "n": 76,
      "title": "Statue of Liberty's sponsored product"
    },
    {
      "n": 77,
      "title": "Boston AA: the abuse story"
    },
    {
      "n": 78,
      "title": "Marathe unsure of Steeply"
    },
    {
      "n": 79,
      "title": "Himself visits Lyle; Found Drama"
    },
    {
      "n": 80,
      "title": "Boston AA: the dead baby story"
    },
    {
      "n": 81,
      "title": "James and Lyle libating in the weight room"
    },
    {
      "n": 82,
      "title": "Mario's ONANtiad film: formation of O.N.A.N."
    },
    {
      "n": 83,
      "title": "ONANtiad headlines; Gentle and the Concavity"
    },
    {
      "n": 84,
      "title": "Lyle warns Stice: do not underestimate objects"
    },
    {
      "n": 85,
      "title": "Hal watches Mario's film; Medusa and The Joke"
    },
    {
      "n": 86,
      "title": "ONANtiad puppets; Clipperton and the Glock"
    },
    {
      "n": 87,
      "title": "InterLace history; advertising and orbital garbage"
    },
    {
      "n": 88,
      "title": "Marathe and Steeply: freedom to choose"
    },
    {
      "n": 89,
      "title": "Clipperton's death"
    },
    {
      "n": 90,
      "title": "Gately cleans Shattuck bathrooms"
    },
    {
      "n": 91,
      "title": "ONANtiad: subsidized time origin; Cyanide Quik"
    },
    {
      "n": 92,
      "title": "Gately, the crocodiles, his mother's death"
    },
    {
      "n": 93,
      "title": "Hal's tooth dream; Mario misses Joelle"
    },
    {
      "n": 94,
      "title": "ETA morning drills; Schtitt's lecture"
    },
    {
      "n": 95,
      "title": "Gately's Ennet responsibilities; Pat Montesian"
    },
    {
      "n": 96,
      "title": "Marathe and Steeply pre-dawn: experiments and temptation"
    },
    {
      "n": 97,
      "title": "Section 97: Gately drives Pat's car; the Antitois store"
    },
    {
      "n": 98,
      "title": "Section 98: Marathe and Steeply before dawn"
    },
    {
      "n": 99,
      "title": "Section 99: Young James and his father, 1963"
    },
    {
      "n": 100,
      "title": "Section 100: Erdedy receives a hug at NA"
    },
    {
      "n": 101,
      "title": "Section 101: Marathe and Steeply continued"
    },
    {
      "n": 102,
      "title": "Section 102: Hal awaits Tavis after Eschaton"
    },
    {
      "n": 103,
      "title": "Section 103: Marathe and Steeply at dawn"
    },
    {
      "n": 104,
      "title": "Section 104: Gately and Joelle on UHID"
    },
    {
      "n": 105,
      "title": "Section 105: Lenz discovers animal cruelty"
    },
    {
      "n": 106,
      "title": "Section 106: No doors at Ennet House"
    },
    {
      "n": 107,
      "title": "Section 107: Rodney Tine and his ruler"
    },
    {
      "n": 108,
      "title": "Section 108: Pemulis interrupts Wayne and Avril"
    },
    {
      "n": 109,
      "title": "Section 109: Lenz and Green walk Boston at night"
    },
    {
      "n": 110,
      "title": "Section 110: Hal in bed; Wayne visits"
    },
    {
      "n": 111,
      "title": "Section 111: Lenz and Green, still walking"
    },
    {
      "n": 112,
      "title": "Section 112: Gately among the residents"
    },
    {
      "n": 113,
      "title": "Section 113: Orin and the hand model"
    },
    {
      "n": 114,
      "title": "Section 114: Blindfolded Idris collides"
    },
    {
      "n": 115,
      "title": "Section 115: Orin at the motel door"
    },
    {
      "n": 116,
      "title": "Section 116: Green's mother; Lenz kills a dog"
    },
    {
      "n": 117,
      "title": "Section 117: Mario cannot sleep"
    },
    {
      "n": 118,
      "title": "Section 118: Gately's responsibilities"
    },
    {
      "n": 119,
      "title": "Section 119: Orin answers the survey"
    },
    {
      "n": 120,
      "title": "Section 120: Gately fights the Canadians and is shot"
    },
    {
      "n": 121,
      "title": "Section 121: Standing witness; the WYYY engineer taken"
    },
    {
      "n": 122,
      "title": "Section 122: ETA supper; Hal remembers Orin and Joelle"
    },
    {
      "n": 123,
      "title": "Section 123: Steeply's father and M*A*S*H"
    },
    {
      "n": 124,
      "title": "Section 124: Kate, Day and Green late at night"
    },
    {
      "n": 125,
      "title": "Section 125: Hal plays Stice; the narrative clicks"
    },
    {
      "n": 126,
      "title": "Section 126: Steeply writes to Marlon Bain"
    },
    {
      "n": 127,
      "title": "Section 127: Sub-14s in the tunnels"
    },
    {
      "n": 128,
      "title": "Section 128: Steeply questions Poutrincourt"
    },
    {
      "n": 129,
      "title": "Section 129: Matty Pemulis in a diner"
    },
    {
      "n": 130,
      "title": "Section 130: Hal watches Wave Bye-Bye to the Bureaucrat"
    },
    {
      "n": 131,
      "title": "Section 131: Poor Tony plans a purse-snatching"
    },
    {
      "n": 132,
      "title": "Section 132: Day nearly catches Lenz"
    },
    {
      "n": 133,
      "title": "Section 133: Kate Gompert's depression; a brick film"
    },
    {
      "n": 134,
      "title": "Section 134: Kate and Ruth followed by Poor Tony"
    },
    {
      "n": 135,
      "title": "Section 135: Troeltsch's wrestling cartridge"
    },
    {
      "n": 136,
      "title": "Section 136: Pemulis adjusts a ceiling tile"
    },
    {
      "n": 137,
      "title": "Section 137: Lyle sitting"
    },
    {
      "n": 138,
      "title": "Section 138: Schtitt drives Mario"
    },
    {
      "n": 139,
      "title": "Section 139: Avril calls Arizona"
    },
    {
      "n": 140,
      "title": "Section 140: Blood Sister; Joelle at Cocaine Anonymous"
    },
    {
      "n": 141,
      "title": "Section 141: Blood Sister ends"
    },
    {
      "n": 142,
      "title": "Section 142: Kate after the purse-snatching"
    },
    {
      "n": 143,
      "title": "Section 143: Lenz plans a robbery"
    },
    {
      "n": 144,
      "title": "Section 144: The AFR's plan"
    },
    {
      "n": 145,
      "title": "Section 145: Poor Tony flees Ruth"
    },
    {
      "n": 146,
      "title": "Section 146: Fortier and the Antitois discovery"
    },
    {
      "n": 147,
      "title": "Section 147: Fortier on condescension"
    },
    {
      "n": 148,
      "title": "Section 148: Joelle worries about her teeth"
    },
    {
      "n": 149,
      "title": "Section 149: The assassins find the samizdat"
    },
    {
      "n": 150,
      "title": "Section 150: Lenz in the alley"
    },
    {
      "n": 151,
      "title": "Section 151: Marathe arrives at Ennet House"
    },
    {
      "n": 152,
      "title": "Section 152: Joelle cleans; Himself; Thanksgiving"
    },
    {
      "n": 153,
      "title": "Section 153: Marathe's entry interview"
    },
    {
      "n": 154,
      "title": "Section 154: Joelle cleaning, continued"
    },
    {
      "n": 155,
      "title": "Section 155: Marathe's interview, continued"
    },
    {
      "n": 156,
      "title": "Section 156: Mario films the academy; asks Avril about sadness"
    },
    {
      "n": 157,
      "title": "Section 157: Mario and Hal; Pemulis and the urine test"
    },
    {
      "n": 158,
      "title": "Section 158: Marathe meets Kate in a bar"
    },
    {
      "n": 159,
      "title": "Section 159: Mario tells Hal he seems sad"
    },
    {
      "n": 160,
      "title": "Section 160: Hal comes to Ennet House"
    },
    {
      "n": 161,
      "title": "Section 161: Hal asks where addicts meet"
    },
    {
      "n": 162,
      "title": "Section 162: Molly Notkin interrogated; Joelle's Thanksgiving"
    },
    {
      "n": 163,
      "title": "Section 163: Ennet House without Gately"
    },
    {
      "n": 164,
      "title": "Section 164: Hal at the Inner Infant meeting"
    },
    {
      "n": 165,
      "title": "Section 165: Gately in hospital; visitors"
    },
    {
      "n": 166,
      "title": "Section 166: The wraith visits Gately"
    },
    {
      "n": 167,
      "title": "Section 167: AFR plan to replace Quebec players"
    },
    {
      "n": 168,
      "title": "Section 168: Mrs Waite; Joelle as death"
    },
    {
      "n": 169,
      "title": "Section 169: Hal wakes on 20 November"
    },
    {
      "n": 170,
      "title": "Section 170: Joelle visits Gately"
    },
    {
      "n": 171,
      "title": "Section 171: Stice's forehead on the window"
    },
    {
      "n": 172,
      "title": "Section 172: Tine meets Glad"
    },
    {
      "n": 173,
      "title": "Section 173: Gately remembers crewing; Francis visits"
    },
    {
      "n": 174,
      "title": "Section 174: Hal lies down and cannot rise"
    },
    {
      "n": 175,
      "title": "Section 175: Gately's substance history"
    },
    {
      "n": 176,
      "title": "Section 176: Hal, Pemulis and a crowded-rooms film"
    },
    {
      "n": 177,
      "title": "Section 177: Gately works for Sorkin with Fackelmann"
    },
    {
      "n": 178,
      "title": "Section 178: Pemulis finds ceiling panels down"
    },
    {
      "n": 179,
      "title": "Section 179: Pamela, Fackelmann and the graveyard dream"
    },
    {
      "n": 180,
      "title": "Section 180: Joelle is apprehended"
    },
    {
      "n": 181,
      "title": "Section 181: Gately binges with Gene"
    },
    {
      "n": 182,
      "title": "Section 182: Steeply interviews Joelle"
    },
    {
      "n": 183,
      "title": "Section 183: Accomplice!; Stice explained"
    },
    {
      "n": 184,
      "title": "Section 184: Joelle returns; police outside"
    },
    {
      "n": 185,
      "title": "Section 185: Mikey tells his story at AA"
    },
    {
      "n": 186,
      "title": "Section 186: An ADA seeks Gately's forgiveness"
    },
    {
      "n": 187,
      "title": "Section 187: Before the fundraiser exhibition"
    },
    {
      "n": 188,
      "title": "Section 188: Orin in the inverted glass"
    },
    {
      "n": 189,
      "title": "Section 189: Gately's fever; memory takes over"
    },
    {
      "n": 190,
      "title": "Section 190: Pamela falls; Bobby C arrives"
    },
    {
      "n": 191,
      "title": "Section 191: Fackelmann punished; Gately injected"
    },
    {
      "n": 192,
      "title": "Section 192: On the beach, tide out"
    }
  ]
} as const;

export const metadata: Metadata = {
  title: `${WORK.title} Dossier | WinnegansFake`,
  description: WORK.description,
};

export default function SchemaPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <Link href="/" className="hover:text-emerald-400 transition-colors">WinnegansFake</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/library" className="hover:text-emerald-400 transition-colors">Works Library</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/schemas" className="hover:text-emerald-400 transition-colors">Schemata</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-amber-400 font-medium">{WORK.title} Dossier</span>
          </div>
          <Link href={`/reader?work=${WORK.id}&page=1`} className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-950/80 hover:bg-amber-900/80 text-amber-300 border border-amber-500/40 font-mono text-[11px] transition-colors">
            <BookOpen className="w-3.5 h-3.5" /><span>Launch Reader &rarr;</span>
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{WORK.shortTitle} &bull; {WORK.unitType}.line INDEXING &bull; CORPUS DOSSIER</span>
            </div>
            <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              {WORK.author}&apos;s <span className="italic text-amber-300">{WORK.title}</span> ({WORK.year})
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{WORK.description}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono pt-2">
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{WORK.totalUnits}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">{WORK.unitType} units</div></div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{WORK.totalAnnotations}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">Annotations</div></div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{WORK.verbatim}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">Verbatim anchors</div></div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{WORK.registers.length}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">Registers</div></div>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/${WORK.id}-hero.jpg`} alt={`Dossier artwork for ${WORK.title}`} className="w-full h-56 lg:h-64 object-cover object-center" />
            </div>
            <p className="mt-2 text-[11px] text-slate-500 text-center">{WORK.art}</p>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="font-serif font-bold text-2xl text-white flex items-center space-x-2"><Layers className="w-5 h-5 text-amber-400" /><span>Analytical Registers</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WORK.registers.map((reg) => (
              <div key={reg.id} className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                <h3 className="font-serif font-bold text-base text-white">{reg.name}</h3>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">{reg.id}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{reg.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif font-bold text-2xl text-white flex items-center space-x-2"><ListOrdered className="w-5 h-5 text-amber-400" /><span>The {WORK.totalUnits} {WORK.unitType} units</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {WORK.units.map((u) => (
              <Link key={u.n} href={`/reader?work=${WORK.id}&page=${u.n}`} className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 transition-all group">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif font-bold text-sm text-white group-hover:text-amber-300 transition-colors">{u.title}</h3>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 shrink-0">{String(u.n).padStart(3, '0')}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{WORK.unitType} {u.n} &bull; cite as <code className="text-amber-300 font-mono">{String(u.n).padStart(3, '0')}.LL</code></p>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-4 max-w-4xl">
          <h2 className="font-serif font-bold text-2xl text-white flex items-center space-x-2"><ShieldCheck className="w-5 h-5 text-amber-400" /><span>Indexing, Rights &amp; EPUB</span></h2>
          <p className="text-sm text-slate-300 leading-relaxed">{WORK.indexing}</p>
          <p className="text-sm text-slate-300 leading-relaxed">{WORK.rights}</p>
          {(WORK.epub as unknown as { filename: string; sha256: string; size: number; url: string } | null) ? (
            <p className="text-sm text-slate-300 leading-relaxed">
              Canonical EPUB: <code className="text-amber-300 font-mono">{(WORK.epub as unknown as { filename: string }).filename}</code> (SHA-256 pin 
              <code className="text-amber-300 font-mono break-all">{(WORK.epub as unknown as { sha256: string }).sha256}</code>, {(WORK.epub as unknown as { size: number }).size.toLocaleString()} bytes) from 
              <a href={(WORK.epub as unknown as { url: string }).url} target="_blank" rel="noopener noreferrer" className="text-amber-300 underline underline-offset-2">Project Gutenberg</a>.
              Download it, then load the file in the reader; its checksum is verified against the pin (Gutenberg regenerates EPUBs occasionally, so a fresh download may mismatch until the pin is refreshed).
            </p>
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">
              Bring your own EPUB: no canonical edition and no checksum pin are registered for this in-copyright work, so a legally obtained DRM-free EPUB you already own loads locally in your browser — never uploaded — and is never hash-refused. Units are mapped by heading/sequence as described above.
            </p>
          )}
          <p className="text-xs text-slate-400 leading-relaxed">{WORK.notes}</p>
          <p className="text-xs text-slate-500">Hero art credit: {WORK.art} Annotations are original glosses distributed under CC BY-SA 4.0; no book text beyond short anchor phrases is reproduced.</p>
        </section>

        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <Link href="/library" className="inline-flex items-center space-x-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"><Library className="w-4 h-4" /><span>Back to the Works Library</span></Link>
          <Link href={`/reader?work=${WORK.id}&page=1`} className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all"><BookOpen className="w-4 h-4" /><span>Open in the Reader</span></Link>
        </div>
      </div>
    </div>
  );
}
