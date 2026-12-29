import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Idoru dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/idoru-hero.jpg.
 */
const WORK = {
  "id": "idoru",
  "title": "Idoru",
  "author": "William Gibson",
  "year": 1996,
  "shortTitle": "IDO",
  "totalUnits": 46,
  "unitType": "chapter",
  "totalAnnotations": 276,
  "verbatim": 46,
  "anchors": 230,
  "description": "Gibson's Bridge trilogy, book two: a data analyst, a pop star who wants to marry a virtual idol, and Tokyo rebuilt after the quake.",
  "indexing": "chapter.line: page_number = chapter (1-46), line_number = synthetic coordinate spread through the chapter.",
  "rights": "Copyright © 1996 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Bridge trilogy 2. In copyright; original glosses from summaries/scholarship/wikis, no novel text reproduced. Verbatim = chapter-title target phrases only (one per chapter; ch.1-44 from Bookey chapter index, ch.45-46 from slice research incl. MDPI citation of ch.46); all other target phrases are topic anchors. Bookey index drops ch.45 'Lucky' (45 entries); correct count 46. chapter.line: page_number=chapter 1-46, line_number spread 1-91. Cross-references to Virtual Light and Sprawl trilogy. No epub pin. Unverified titles: ch.45 'Lucky' and ch.46 'Fables of the Reconstruction' not in Bookey index (46 corroborated by scholarship cited in research; 45 from research only); Wikiquote swaps ch.32/33 titles vs Bookey ('The Uninvited'/'Topology') - Bookey order used; verify all against user EPUB TOC.",
  "epub": null,
  "registers": [
    {
      "id": "bridge-and-sprawl-geography",
      "name": "Bridge and Sprawl Geography",
      "description": "Tokyo rebuilt after earthquake, Seattle, and Hak Nam, the virtual Walled City, as interstitial spaces."
    },
    {
      "id": "media-and-celebrity",
      "name": "Media and Celebrity",
      "description": "Slitscan, Lo/Rez and the industrial production of fame, continuing simstim-and-celebrity."
    },
    {
      "id": "idoru-and-virtual-idols",
      "name": "Idoru and Virtual Idols",
      "description": "Rei Toei and Japanese virtual-idol culture: personality as software, desire and design."
    },
    {
      "id": "nanotech",
      "name": "Nanotech",
      "description": "Self-assembling buildings and the illegal assembler module at the plot's centre."
    },
    {
      "id": "corporate-and-state-power",
      "name": "Corporate and State Power",
      "description": "Famous Aspect, security chiefs, blackmail and criminal syndicates competing over persons and data."
    },
    {
      "id": "pattern-and-data",
      "name": "Pattern and Data",
      "description": "Laney's nodal points: pattern-recognition in broad-spectrum information, heir to cyberspace running."
    },
    {
      "id": "fandom-and-otaku",
      "name": "Fandom and Otaku",
      "description": "Fan chapters, collectors and Masahiko's otaku withdrawal into networked space."
    },
    {
      "id": "bodies-and-identity",
      "name": "Bodies and Identity",
      "description": "Scarred, adolescent, virtual and mediated bodies, and what counts as a person."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1: Death Cube K"
    },
    {
      "n": 2,
      "title": "Chapter 2: Lo Rez Skyline"
    },
    {
      "n": 3,
      "title": "Chapter 3: Almost a civilian"
    },
    {
      "n": 4,
      "title": "Chapter 4: Venice Decompressed"
    },
    {
      "n": 5,
      "title": "Chapter 5: Nodal Points"
    },
    {
      "n": 6,
      "title": "Chapter 6: DESH"
    },
    {
      "n": 7,
      "title": "Chapter 7: The Wet, Warm Life in Alison Shires"
    },
    {
      "n": 8,
      "title": "Chapter 8: Narita"
    },
    {
      "n": 9,
      "title": "Chapter 9: Out of Control"
    },
    {
      "n": 10,
      "title": "Chapter 10: Whiskey Clone"
    },
    {
      "n": 11,
      "title": "Chapter 11: Collapse of New Buildings"
    },
    {
      "n": 12,
      "title": "Chapter 12: Mitsuko"
    },
    {
      "n": 13,
      "title": "Chapter 13: Character Recognition"
    },
    {
      "n": 14,
      "title": "Chapter 14: Tokyo Chapter"
    },
    {
      "n": 15,
      "title": "Chapter 15: Akihabara"
    },
    {
      "n": 16,
      "title": "Chapter 16: Zona"
    },
    {
      "n": 17,
      "title": "Chapter 17: The Walls of Fame"
    },
    {
      "n": 18,
      "title": "Chapter 18: The Otaku"
    },
    {
      "n": 19,
      "title": "Chapter 19: Arleigh"
    },
    {
      "n": 20,
      "title": "Chapter 20: Monkey Boxing"
    },
    {
      "n": 21,
      "title": "Chapter 21: Standover Man"
    },
    {
      "n": 22,
      "title": "Chapter 22: Gomi Boy"
    },
    {
      "n": 23,
      "title": "Chapter 23: Here at the Western World"
    },
    {
      "n": 24,
      "title": "Chapter 24: Hotel Di"
    },
    {
      "n": 25,
      "title": "Chapter 25: The Idoru"
    },
    {
      "n": 26,
      "title": "Chapter 26: Hak Nam"
    },
    {
      "n": 27,
      "title": "Chapter 27: That Physical Thing"
    },
    {
      "n": 28,
      "title": "Chapter 28: A Matter of Credit"
    },
    {
      "n": 29,
      "title": "Chapter 29: Her Bad Side"
    },
    {
      "n": 30,
      "title": "Chapter 30: The Etruscan"
    },
    {
      "n": 31,
      "title": "Chapter 31: The Way Things Work"
    },
    {
      "n": 32,
      "title": "Chapter 32: The Uninvited"
    },
    {
      "n": 33,
      "title": "Chapter 33: Topology"
    },
    {
      "n": 34,
      "title": "Chapter 34: Casino"
    },
    {
      "n": 35,
      "title": "Chapter 35: The Testbed of Futurity"
    },
    {
      "n": 36,
      "title": "Chapter 36: Maryalice"
    },
    {
      "n": 37,
      "title": "Chapter 37: Work Experience"
    },
    {
      "n": 38,
      "title": "Chapter 38: Star"
    },
    {
      "n": 39,
      "title": "Chapter 39: Trans"
    },
    {
      "n": 40,
      "title": "Chapter 40: The Business"
    },
    {
      "n": 41,
      "title": "Chapter 41: Candlelight and Tears"
    },
    {
      "n": 42,
      "title": "Chapter 42: Checking Out"
    },
    {
      "n": 43,
      "title": "Chapter 43: Toecutter's Breakfast"
    },
    {
      "n": 44,
      "title": "Chapter 44: La Purissima"
    },
    {
      "n": 45,
      "title": "Chapter 45: Lucky"
    },
    {
      "n": 46,
      "title": "Chapter 46: Fables of the Reconstruction"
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
