import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Virtual Light dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/virtual-light-hero.jpg.
 */
const WORK = {
  "id": "virtual-light",
  "title": "Virtual Light",
  "author": "William Gibson",
  "year": 1993,
  "shortTitle": "VL",
  "totalUnits": 39,
  "unitType": "chapter",
  "totalAnnotations": 234,
  "verbatim": 39,
  "anchors": 195,
  "description": "Gibson's Bridge trilogy opens on the earthquake-damaged Bay Bridge shantytown: a courier, a cop, and a pair of virtual-light glasses everyone wants.",
  "indexing": "chapter.line: page_number = chapter (1-39), line_number = synthetic coordinate spread through the chapter.",
  "rights": "Copyright © 1993 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Bridge trilogy 1. In copyright; original glosses from summaries/scholarship/wikis, no novel text reproduced. Verbatim = chapter-title target phrases only (one per chapter, from Bookey chapter index corroborated by Wikiquote chapter tags); all other target phrases are topic anchors. chapter.line: page_number=chapter 1-39, line_number spread 1-91. Cross-references to Idoru and Sprawl trilogy (Neuromancer/Count Zero/Mona Lisa Overdrive). No epub pin. Unverified titles: ch.5 'Hay problemas' (audio listing: 'Ay Problemas'), ch.21 'Cognitive dissidents' (variants: Cognitive Dissidents/Dissonance), ch.36 'Notebook (z)' (Bookey: 'Notebook (2)'; audio: 'Notebook II'); full TOC rests on Bookey index + Wikiquote tags, verify against user EPUB TOC.",
  "epub": null,
  "registers": [
    {
      "id": "bridge-and-sprawl-geography",
      "name": "Bridge and Sprawl Geography",
      "description": "The earthquake-damaged Bay Bridge settlement, San Francisco, Los Angeles and the interstitial spaces between official cities."
    },
    {
      "id": "media-and-celebrity",
      "name": "Media and Celebrity",
      "description": "Television, reality programming, eyephones and the manufacture of public identity, continuing the Sprawl trilogy's simstim-and-celebrity register."
    },
    {
      "id": "nanotech-and-redevelopment",
      "name": "Nanotech and Redevelopment",
      "description": "Molecular construction and the secret plan to remake San Francisco, profitably and from above."
    },
    {
      "id": "corporate-and-state-power",
      "name": "Corporate and State Power",
      "description": "Private security, police surveillance and corporate principals, successor to the Sprawl books' zaibatsu power."
    },
    {
      "id": "street-tech-and-slang",
      "name": "Street Tech and Slang",
      "description": "Bicycle messengers, courier practice, improvised devices and near-future vernacular."
    },
    {
      "id": "bodies-and-identity",
      "name": "Bodies and Identity",
      "description": "Worn, watched and class-marked bodies; who is legible to power and who can disappear."
    },
    {
      "id": "pattern-and-data",
      "name": "Pattern and Data",
      "description": "Concealed files, surveillance feeds and information as the real contraband of the plot."
    },
    {
      "id": "hardboiled-noir-intertext",
      "name": "Hardboiled Noir Intertext",
      "description": "The pursuit plot, the framed suspect and the operative who defects, inherited from crime fiction."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1: The luminous flesh of giants"
    },
    {
      "n": 2,
      "title": "Chapter 2: Cruising with gunhead"
    },
    {
      "n": 3,
      "title": "Chapter 3: Not a nice party"
    },
    {
      "n": 4,
      "title": "Chapter 4: Career opportunities"
    },
    {
      "n": 5,
      "title": "Chapter 5: Hay problemas"
    },
    {
      "n": 6,
      "title": "Chapter 6: The bridge"
    },
    {
      "n": 7,
      "title": "Chapter 7: See you do okay"
    },
    {
      "n": 8,
      "title": "Chapter 8: Morning after"
    },
    {
      "n": 9,
      "title": "Chapter 9: When diplomacy fails"
    },
    {
      "n": 10,
      "title": "Chapter 10: The modern dance"
    },
    {
      "n": 11,
      "title": "Chapter 11: Pulling tags"
    },
    {
      "n": 12,
      "title": "Chapter 12: Eye movement"
    },
    {
      "n": 13,
      "title": "Chapter 13: Tweaking"
    },
    {
      "n": 14,
      "title": "Chapter 14: Loveless"
    },
    {
      "n": 15,
      "title": "Chapter 15: In 1015"
    },
    {
      "n": 16,
      "title": "Chapter 16: Sunflower"
    },
    {
      "n": 17,
      "title": "Chapter 17: The trap"
    },
    {
      "n": 18,
      "title": "Chapter 18: Capacitor"
    },
    {
      "n": 19,
      "title": "Chapter 19: Superball"
    },
    {
      "n": 20,
      "title": "Chapter 20: The big empty"
    },
    {
      "n": 21,
      "title": "Chapter 21: Cognitive dissidents"
    },
    {
      "n": 22,
      "title": "Chapter 22: Rub-a-dub"
    },
    {
      "n": 23,
      "title": "Chapter 23: Gone and done it"
    },
    {
      "n": 24,
      "title": "Chapter 24: Song of the central pier"
    },
    {
      "n": 25,
      "title": "Chapter 25: Without a paddle"
    },
    {
      "n": 26,
      "title": "Chapter 26: Colored people"
    },
    {
      "n": 27,
      "title": "Chapter 27: After the storm"
    },
    {
      "n": 28,
      "title": "Chapter 28: RV"
    },
    {
      "n": 29,
      "title": "Chapter 29: Dead mall"
    },
    {
      "n": 30,
      "title": "Chapter 30: Carnival of souls"
    },
    {
      "n": 31,
      "title": "Chapter 31: Driver side"
    },
    {
      "n": 32,
      "title": "Chapter 32: Fallonville"
    },
    {
      "n": 33,
      "title": "Chapter 33: Notebook"
    },
    {
      "n": 34,
      "title": "Chapter 34: Punching out of paradise"
    },
    {
      "n": 35,
      "title": "Chapter 35: The republic of desire"
    },
    {
      "n": 36,
      "title": "Chapter 36: Notebook (z)"
    },
    {
      "n": 37,
      "title": "Chapter 37: Century city"
    },
    {
      "n": 38,
      "title": "Chapter 38: Miracle mile"
    },
    {
      "n": 39,
      "title": "Chapter 39: Celebration on a gray day"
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
