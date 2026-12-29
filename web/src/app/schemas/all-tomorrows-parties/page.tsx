import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * All Tomorrow's Parties dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/all-tomorrows-parties-hero.jpg.
 */
const WORK = {
  "id": "all-tomorrows-parties",
  "title": "All Tomorrow's Parties",
  "author": "William Gibson",
  "year": 1999,
  "shortTitle": "ATP",
  "totalUnits": 73,
  "unitType": "chapter",
  "totalAnnotations": 438,
  "verbatim": 94,
  "anchors": 344,
  "description": "Gibson's Bridge trilogy closes as the nodal point approaches: the Bridge, a half-built second bridge, and the nanotech future being decided in a convenience store.",
  "indexing": "chapter.line: page_number = chapter (1-73), line_number = synthetic coordinate spread through the chapter.",
  "rights": "Copyright © 1999 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Gibson, living); original glosses only, no novel text reproduced. chapter.line indexing: page_number=chapter 1-73, line_number spread 1/19/37/55/73/91, 6 annotations per chapter (short chapters, ~4.4pp each). Verbatim target phrases are chapter titles (73) plus short phrases attested on the Wikiquote Bridge trilogy page read for this slice; all other target phrases are topic anchors. CHAPTER TITLES UNVERIFIED against a publisher/library TOC or user EPUB: full 1-73 title list rests on unofficial digital-copy TOC snippets in search indexes (per slice-b-sf.md flag), partially corroborated by Wikiquote chapter tags (chs 1,4,7,9,11,15,18,21,29,30,31,37,38,39,41,44,45,47,48,51,60,62,68,70), audiobook chapter listing (chs 1-8), and research file (chs 1,2,6,70-73). Duplicate title SILENCIO at chs 6 and 73; mapper must key on chapter number. Verify all titles against user EPUB TOC before staging. Cross-references within work use PPP.LL; annotation text cross-refers Virtual Light, Idoru, and Sprawl trilogy (Neuromancer/Count Zero/Mona Lisa Overdrive). epub:null - no user EPUB supplied/inspected.",
  "epub": null,
  "registers": [
    {
      "id": "bridge-interstitial",
      "name": "Bridge & interstitial space",
      "description": "The earthquake-damaged Bay Bridge settlement, Walled City, cardboard city, and other spaces between corporate and state control."
    },
    {
      "id": "media-celebrity-simulation",
      "name": "Media / celebrity / simulation",
      "description": "Rei Toei the idoru, Harwood's public relations, Tessa's documentary, and celebrity as simulation."
    },
    {
      "id": "nanotech-materials",
      "name": "Nanotech & materials",
      "description": "Nanofax units, programmable matter, watch restoration, and Rei Toei's crossing into physical form."
    },
    {
      "id": "corporate-state-power",
      "name": "Corporate & state power",
      "description": "Harwood Levine, Lucky Dragon franchising, autonomous zones, and recommodification of subcultures."
    },
    {
      "id": "tokyo-california-place",
      "name": "Tokyo / California place",
      "description": "Shinjuku and Tokyo against Los Angeles and San Francisco, two ends of one Pacific system."
    },
    {
      "id": "pattern-nodal-data",
      "name": "Pattern, nodal points & data",
      "description": "Laney's 5-SB pattern recognition, nodal points in history since 1911, and data as prophecy."
    },
    {
      "id": "street-tech-slang",
      "name": "Street tech & slang",
      "description": "Salvage, slang, couriers, security work, and improvised technique at street level."
    },
    {
      "id": "bodies-identity",
      "name": "Bodies & identity",
      "description": "Laney's ruined body, Chevette's flight from coercion, Silencio's silence, and personhood of the unreal."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1: CARDBOARD CITY"
    },
    {
      "n": 2,
      "title": "Chapter 2: LUCKY DRAGON"
    },
    {
      "n": 3,
      "title": "Chapter 3: DEEP IN"
    },
    {
      "n": 4,
      "title": "Chapter 4: FORMAL ABSENCES OF PRECIOUS THINGS"
    },
    {
      "n": 5,
      "title": "Chapter 5: MARIACHI STATIC"
    },
    {
      "n": 6,
      "title": "Chapter 6: SILENCIO"
    },
    {
      "n": 7,
      "title": "Chapter 7: SHAREHOUSE"
    },
    {
      "n": 8,
      "title": "Chapter 8: THE HOLE"
    },
    {
      "n": 9,
      "title": "Chapter 9: SWEEP SECOND"
    },
    {
      "n": 10,
      "title": "Chapter 10: AMERICAN ACROPOLIS"
    },
    {
      "n": 11,
      "title": "Chapter 11: OTHER GUY"
    },
    {
      "n": 12,
      "title": "Chapter 12: EL PRIMERO"
    },
    {
      "n": 13,
      "title": "Chapter 13: SECONDHAND DAYLIGHT"
    },
    {
      "n": 14,
      "title": "Chapter 14: BREAKFAST, COOKING"
    },
    {
      "n": 15,
      "title": "Chapter 15: BACK UP HERE"
    },
    {
      "n": 16,
      "title": "Chapter 16: SUB-ROUTINES"
    },
    {
      "n": 17,
      "title": "Chapter 17: ZODIAC"
    },
    {
      "n": 18,
      "title": "Chapter 18: SELWYN TONG"
    },
    {
      "n": 19,
      "title": "Chapter 19: INTERSTITIAL"
    },
    {
      "n": 20,
      "title": "Chapter 20: BOOMZILLA"
    },
    {
      "n": 21,
      "title": "Chapter 21: PARAGON ASIA"
    },
    {
      "n": 22,
      "title": "Chapter 22: VEXED"
    },
    {
      "n": 23,
      "title": "Chapter 23: RUSSIAN HILL"
    },
    {
      "n": 24,
      "title": "Chapter 24: TWO LIGHTS ON BEHIND"
    },
    {
      "n": 25,
      "title": "Chapter 25: SUIT"
    },
    {
      "n": 26,
      "title": "Chapter 26: BAD SECTOR"
    },
    {
      "n": 27,
      "title": "Chapter 27: BED-AND-BREAKFAST"
    },
    {
      "n": 28,
      "title": "Chapter 28: FOLSOM STREET"
    },
    {
      "n": 29,
      "title": "Chapter 29: VICIOUS CYCLE"
    },
    {
      "n": 30,
      "title": "Chapter 30: ANOTHER ONE"
    },
    {
      "n": 31,
      "title": "Chapter 31: VIEW FROM A HELLWARD STANCHION"
    },
    {
      "n": 32,
      "title": "Chapter 32: LOWER COMPANIONS"
    },
    {
      "n": 33,
      "title": "Chapter 33: DURIUS"
    },
    {
      "n": 34,
      "title": "Chapter 34: MARKET DISCONTINUITIES"
    },
    {
      "n": 35,
      "title": "Chapter 35: ON AUTOMATIC"
    },
    {
      "n": 36,
      "title": "Chapter 36: FAMOUS ASPECT"
    },
    {
      "n": 37,
      "title": "Chapter 37: A LITTLE SHIT MONEY"
    },
    {
      "n": 38,
      "title": "Chapter 38: VINCENT BLACK LIGHTNING"
    },
    {
      "n": 39,
      "title": "Chapter 39: PANOPTICON"
    },
    {
      "n": 40,
      "title": "Chapter 40: YELLOW RIBBON"
    },
    {
      "n": 41,
      "title": "Chapter 41: TRANSAM"
    },
    {
      "n": 42,
      "title": "Chapter 42: RED GHOSTS OF EUROPEAN TIME"
    },
    {
      "n": 43,
      "title": "Chapter 43: LIBIA & PACO"
    },
    {
      "n": 44,
      "title": "Chapter 44: JUST WHEN YOU THINK"
    },
    {
      "n": 45,
      "title": "Chapter 45: JACK MOVE"
    },
    {
      "n": 46,
      "title": "Chapter 46: PINE BOX"
    },
    {
      "n": 47,
      "title": "Chapter 47: SAI SHING ROAD"
    },
    {
      "n": 48,
      "title": "Chapter 48: IN THE MOMENT"
    },
    {
      "n": 49,
      "title": "Chapter 49: RADON SHADOW"
    },
    {
      "n": 50,
      "title": "Chapter 50: 'MORE TROUBLE'"
    },
    {
      "n": 51,
      "title": "Chapter 51: THE REASON OF LIFE"
    },
    {
      "n": 52,
      "title": "Chapter 52: MY BOYFRIEND'S BACK"
    },
    {
      "n": 53,
      "title": "Chapter 53: (YOU KNOW I CAN'T LET YOU) SLIDE THROUGH MY HANDS"
    },
    {
      "n": 54,
      "title": "Chapter 54: SOME THINGS NEVER HAPPEN"
    },
    {
      "n": 55,
      "title": "Chapter 55: BRIGHT YOUNG THINGS"
    },
    {
      "n": 56,
      "title": "Chapter 56: KOMBINAT PIECE"
    },
    {
      "n": 57,
      "title": "Chapter 57: EYE"
    },
    {
      "n": 58,
      "title": "Chapter 58: SMALL BLUE ABSENCE"
    },
    {
      "n": 59,
      "title": "Chapter 59: THE BIRDS ARE ON FIRE"
    },
    {
      "n": 60,
      "title": "Chapter 60: RATS KNOW"
    },
    {
      "n": 61,
      "title": "Chapter 61: FUTUREMATIC"
    },
    {
      "n": 62,
      "title": "Chapter 62: LOS PROJECTOS"
    },
    {
      "n": 63,
      "title": "Chapter 63: FUNICULAR"
    },
    {
      "n": 64,
      "title": "Chapter 64: TAG"
    },
    {
      "n": 65,
      "title": "Chapter 65: OPEN AIR"
    },
    {
      "n": 66,
      "title": "Chapter 66: BULKLIFT"
    },
    {
      "n": 67,
      "title": "Chapter 67: SILVER CASTLE"
    },
    {
      "n": 68,
      "title": "Chapter 68: THE ABSOLUTE AT LARGE"
    },
    {
      "n": 69,
      "title": "Chapter 69: EVERYTHING TAKES FOREVER"
    },
    {
      "n": 70,
      "title": "Chapter 70: COURTESY CALL"
    },
    {
      "n": 71,
      "title": "Chapter 71: YAMAZAKI"
    },
    {
      "n": 72,
      "title": "Chapter 72: FONTAINE"
    },
    {
      "n": 73,
      "title": "Chapter 73: SILENCIO"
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
