import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Pale Fire dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/pale-fire-hero.jpg.
 */
const WORK = {
  "id": "pale-fire",
  "title": "Pale Fire",
  "author": "Vladimir Nabokov",
  "year": 1962,
  "shortTitle": "PF",
  "totalUnits": 129,
  "unitType": "note",
  "totalAnnotations": 774,
  "verbatim": 65,
  "anchors": 709,
  "description": "Nabokov's poem-plus-commentary machine: Shade's 999-line poem in four cantos glossed through Kinbote's 129 commentary note-fragments, indexed by note unit with line_number = the poem line addressed (to line 1000).",
  "indexing": "note.line: page_number = Kinbote commentary note-fragment (1-129), line_number = canonical poem line the note addresses (1-1000; canto ranges 1-166/167-500/501-834/835-999). Anchor cap: at most one short verbatim heading anchor (<=4 words) per note unit, so target phrases cannot reconstruct the poem.",
  "rights": "Copyright © 1962 Vladimir Nabokov. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "129 Kinbote note-fragments verified as the unit count (incl. line-1000 note; double notes at lines 502, 681 and 949); this slice writes notes 66-129 (line 470 to line 1000, following sibling part 1 notes 1-65 ending at line 469), 64 units x 6 = 384 annotations. Guide headings after line 469 enumerate 61 incl. double notes at 502, 681 and 949; three long notes (841-872, 991, 1000) are split into paired units to reach the 129-fragment total and sibling remaining count of 64 - flagged for edition check. Sibling part 1 unit titles merged. page_number = note unit (66-129), line_number = poem line addressed. Nabokov in copyright: original glosses only, sources Boyd/scholarship/wikis.",
  "epub": null,
  "registers": [
    {
      "id": "kinbote-and-zembla",
      "name": "Kinbote and Zembla",
      "description": "The exiled king, his invented northern kingdom, Disa, Gradus and the Shadows."
    },
    {
      "id": "shade-and-poem",
      "name": "Shade and the Poem",
      "description": "John Shade, Sybil and Hazel, heroic couplets, composition and Popean craft."
    },
    {
      "id": "doubles-and-mirrors",
      "name": "Doubles and Mirrors",
      "description": "Reflections, resemblances, Botkin/Kinbote, waxwing and windowpane."
    },
    {
      "id": "death-and-afterlife",
      "name": "Death and Afterlife",
      "description": "Hazel's suicide, Shade's murder, survival, providence and the white fountain."
    },
    {
      "id": "botany-and-nature",
      "name": "Botany and Nature",
      "description": "Trees, butterflies, birds, gardens and Shade's exact naming of living things."
    },
    {
      "id": "chess-and-games",
      "name": "Chess and Games",
      "description": "Word golf, pattern games, coincidence as moves in a composed problem."
    },
    {
      "id": "unreliable-commentary",
      "name": "Unreliable Commentary",
      "description": "Kinbote's falsifications, appropriations, cross-references and editorial bad faith."
    },
    {
      "id": "nabokovian-wordplay",
      "name": "Nabokovian Wordplay",
      "description": "Puns, anagrams, allusion, translation loss and intertextual jokes."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Lines 1-4 — waxwing and window"
    },
    {
      "n": 2,
      "title": "Line 12 — crystal land"
    },
    {
      "n": 3,
      "title": "Line 17 and Line 29 — gradual, gray"
    },
    {
      "n": 4,
      "title": "Line 27 — Sherlock Holmes"
    },
    {
      "n": 5,
      "title": "Lines 34-35 — frozen stillicide"
    },
    {
      "n": 6,
      "title": "Lines 39-40 — closing the eyes"
    },
    {
      "n": 7,
      "title": "Line 42 — lake and vista"
    },
    {
      "n": 8,
      "title": "Lines 47-48 — frame house"
    },
    {
      "n": 9,
      "title": "Line 49 — shagbark"
    },
    {
      "n": 10,
      "title": "Line 57 — daughter's swing"
    },
    {
      "n": 11,
      "title": "Line 61 — television aerial"
    },
    {
      "n": 12,
      "title": "Line 62 — often"
    },
    {
      "n": 13,
      "title": "Line 70 — new television"
    },
    {
      "n": 14,
      "title": "Line 71 — parents"
    },
    {
      "n": 15,
      "title": "Line 80 — bedroom"
    },
    {
      "n": 16,
      "title": "Lines 86-90 — Aunt Maud"
    },
    {
      "n": 17,
      "title": "Lines 90-93 — her room"
    },
    {
      "n": 18,
      "title": "Line 91 — trivia"
    },
    {
      "n": 19,
      "title": "Line 98 — Chapman's Homer"
    },
    {
      "n": 20,
      "title": "Line 101 — free man and God"
    },
    {
      "n": 21,
      "title": "Line 109 — iridule"
    },
    {
      "n": 22,
      "title": "Line 119 — Dr Sutton"
    },
    {
      "n": 23,
      "title": "Lines 120-121 — five minutes"
    },
    {
      "n": 24,
      "title": "Line 130 — ball and bat"
    },
    {
      "n": 25,
      "title": "Lines 131-132 — waxwing repeated"
    },
    {
      "n": 26,
      "title": "Line 137 — lemniscate"
    },
    {
      "n": 27,
      "title": "Line 143 — clockwork toy"
    },
    {
      "n": 28,
      "title": "Line 149 — mountain"
    },
    {
      "n": 29,
      "title": "Line 162 — pure tongue"
    },
    {
      "n": 30,
      "title": "Line 167 — there was a time"
    },
    {
      "n": 31,
      "title": "Line 169 — survival after death"
    },
    {
      "n": 32,
      "title": "Line 171 — great conspiracy"
    },
    {
      "n": 33,
      "title": "Line 172 — books and people"
    },
    {
      "n": 34,
      "title": "Line 181 — today"
    },
    {
      "n": 35,
      "title": "Lines 181-182 — waxwings, cicadas"
    },
    {
      "n": 36,
      "title": "Line 189 — Starover Blue"
    },
    {
      "n": 37,
      "title": "Line 209 — gradual decay"
    },
    {
      "n": 38,
      "title": "Lines 213-214 — syllogism"
    },
    {
      "n": 39,
      "title": "Line 230 — domestic ghost"
    },
    {
      "n": 40,
      "title": "Line 231 — how ludicrous"
    },
    {
      "n": 41,
      "title": "Line 238 — emerald case"
    },
    {
      "n": 42,
      "title": "Line 246 — my dear"
    },
    {
      "n": 43,
      "title": "Line 247 — Sybil"
    },
    {
      "n": 44,
      "title": "Line 270 — dark Vanessa"
    },
    {
      "n": 45,
      "title": "Line 275 — married forty years"
    },
    {
      "n": 46,
      "title": "Line 286 — jet's pink trail"
    },
    {
      "n": 47,
      "title": "Line 287 — humming as you pack"
    },
    {
      "n": 48,
      "title": "Line 316 — Toothwort White"
    },
    {
      "n": 49,
      "title": "Line 319 — wood duck"
    },
    {
      "n": 50,
      "title": "Line 334 — would never come"
    },
    {
      "n": 51,
      "title": "Line 347 — old barn"
    },
    {
      "n": 52,
      "title": "Lines 347-348 — twisted words"
    },
    {
      "n": 53,
      "title": "Lines 367-370 — then, pen, again"
    },
    {
      "n": 54,
      "title": "Line 376 — poem"
    },
    {
      "n": 55,
      "title": "Lines 376-377 — English Lit"
    },
    {
      "n": 56,
      "title": "Line 384 — book on Pope"
    },
    {
      "n": 57,
      "title": "Lines 385-386 — Jane and Pete Dean"
    },
    {
      "n": 58,
      "title": "Lines 403-404 — eight fifteen"
    },
    {
      "n": 59,
      "title": "Line 408 — male hand"
    },
    {
      "n": 60,
      "title": "Line 413 — nymph pirouetting"
    },
    {
      "n": 61,
      "title": "Lines 417-421 — went upstairs"
    },
    {
      "n": 62,
      "title": "Line 426 — oozy footstep, Frost"
    },
    {
      "n": 63,
      "title": "Line 431 — March night"
    },
    {
      "n": 64,
      "title": "Lines 433-434 — sea in thirty-three"
    },
    {
      "n": 65,
      "title": "Line 469 — his gun"
    },
    {
      "n": 66,
      "title": "Note 66 (line 470): Prejudice debated"
    },
    {
      "n": 67,
      "title": "Note 67 (line 490): Exeunt: Hazel's last scene"
    },
    {
      "n": 68,
      "title": "Note 68 (line 493): She took her poor young life"
    },
    {
      "n": 69,
      "title": "Note 69 (line 501): L'if: yew and willow"
    },
    {
      "n": 70,
      "title": "Note 70 (line 502): The grand potato"
    },
    {
      "n": 71,
      "title": "Note 71 (line 502): IPH: preparing for hereafter"
    },
    {
      "n": 72,
      "title": "Note 72 (line 549): Snubbing gods: the religion debate"
    },
    {
      "n": 73,
      "title": "Note 73 (line 550): Debris: Kinbote confesses a falsification"
    },
    {
      "n": 74,
      "title": "Note 74 (line 557-558): Peripheral debris"
    },
    {
      "n": 75,
      "title": "Note 75 (line 579): The other: gossip and meals"
    },
    {
      "n": 76,
      "title": "Note 76 (line 584): The mother and the child"
    },
    {
      "n": 77,
      "title": "Note 77 (line 596): Puddle in the basement: Tanagra dust"
    },
    {
      "n": 78,
      "title": "Note 78 (line 597-608): Roll-call of thoughts: facing execution"
    },
    {
      "n": 79,
      "title": "Note 79 (line 603): Distant cocks crow"
    },
    {
      "n": 80,
      "title": "Note 80 (line 609-614): The exile in a chance inn"
    },
    {
      "n": 81,
      "title": "Note 81 (line 615): Two tongues"
    },
    {
      "n": 82,
      "title": "Note 82 (line 619): Tuber's eye"
    },
    {
      "n": 83,
      "title": "Note 83 (line 627): The great Starover Blue"
    },
    {
      "n": 84,
      "title": "Note 84 (line 629): The fate of beasts"
    },
    {
      "n": 85,
      "title": "Note 85 (line 662): Who rides so late: the Erlking"
    },
    {
      "n": 86,
      "title": "Note 86 (line 671-672): The Untamed Seahorse: borrowed titles"
    },
    {
      "n": 87,
      "title": "Note 87 (line 678): Into French: Sybil's translations"
    },
    {
      "n": 88,
      "title": "Note 88 (line 680): Lolita: the hurricane"
    },
    {
      "n": 89,
      "title": "Note 89 (line 681): Gloomy Russians: the crown jewels"
    },
    {
      "n": 90,
      "title": "Note 90 (line 681): Gloomy Russians: hidden chamber"
    },
    {
      "n": 91,
      "title": "Note 91 (line 682): Sybil's portrait"
    },
    {
      "n": 92,
      "title": "Note 92 (line 691): The attack: Charles arrives"
    },
    {
      "n": 93,
      "title": "Note 93 (line 697): Conclusive destination: Gradus pauses"
    },
    {
      "n": 94,
      "title": "Note 94 (line 704-707): A system: cells interlinked"
    },
    {
      "n": 95,
      "title": "Note 95 (line 727-728): Just half a shade"
    },
    {
      "n": 96,
      "title": "Note 96 (line 734-735): Wobble: the unstable game"
    },
    {
      "n": 97,
      "title": "Note 97 (line 741): The outer glare: the letter found"
    },
    {
      "n": 98,
      "title": "Note 98 (line 747-748): A story about Mrs Z"
    },
    {
      "n": 99,
      "title": "Note 99 (line 768): Address: the letter to Disa"
    },
    {
      "n": 100,
      "title": "Note 100 (line 782): The letter's aftermath"
    },
    {
      "n": 101,
      "title": "Note 101 (line 802): Mountain: a voice on the walk"
    },
    {
      "n": 102,
      "title": "Note 102 (line 803): A misprint: mountain, fountain"
    },
    {
      "n": 103,
      "title": "Note 103 (line 810): A web of sense"
    },
    {
      "n": 104,
      "title": "Note 104 (line 819): Playing a game of worlds"
    },
    {
      "n": 105,
      "title": "Note 105 (line 822): Killing a Balkan king"
    },
    {
      "n": 106,
      "title": "Note 106 (line 830): Sybil, it is: accidents and possibilities"
    },
    {
      "n": 107,
      "title": "Note 107 (line 835-838): Now I shall spy: Canto Four opens"
    },
    {
      "n": 108,
      "title": "Note 108 (line 841-872): Two methods of composing"
    },
    {
      "n": 109,
      "title": "Note 109 (line 857-872): Composing: memory and the muse"
    },
    {
      "n": 110,
      "title": "Note 110 (line 873): My best time"
    },
    {
      "n": 111,
      "title": "Note 111 (line 887-888): The biographer and the razor"
    },
    {
      "n": 112,
      "title": "Note 112 (line 894): A king: the resemblance"
    },
    {
      "n": 113,
      "title": "Note 113 (line 895-899): Resemblance pressed further"
    },
    {
      "n": 114,
      "title": "Note 114 (line 920): Little hairs stand on end"
    },
    {
      "n": 115,
      "title": "Note 115 (line 922): Held up by Our Cream"
    },
    {
      "n": 116,
      "title": "Note 116 (line 929): Freud"
    },
    {
      "n": 117,
      "title": "Note 117 (line 934): Neglecting Zembla"
    },
    {
      "n": 118,
      "title": "Note 118 (line 937): Old Zembla: Pope's Greenland"
    },
    {
      "n": 119,
      "title": "Note 119 (line 939-940): Man's life as footnotes"
    },
    {
      "n": 120,
      "title": "Note 120 (line 949): And all the time: Shade's last day"
    },
    {
      "n": 121,
      "title": "Note 121 (line 949): And all the time: Gradus arrives"
    },
    {
      "n": 122,
      "title": "Note 122 (line 957): Night Rote"
    },
    {
      "n": 123,
      "title": "Note 123 (line 962): Help me, Will: the title"
    },
    {
      "n": 124,
      "title": "Note 124 (line 991): Horseshoes: July twenty-first"
    },
    {
      "n": 125,
      "title": "Note 125 (line 991): Horseshoes: reading the poem"
    },
    {
      "n": 126,
      "title": "Note 126 (line 993-995): The walk across the lane"
    },
    {
      "n": 127,
      "title": "Note 127 (line 998): The gardener"
    },
    {
      "n": 128,
      "title": "Note 128 (line 1000): The missing line: Kinbote's last note"
    },
    {
      "n": 129,
      "title": "Note 129 (line 1000): The missing line: after the murder"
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
