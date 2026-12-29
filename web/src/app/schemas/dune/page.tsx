import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Dune dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/dune-hero.jpg.
 */
const WORK = {
  "id": "dune",
  "title": "Dune",
  "author": "Frank Herbert",
  "year": 1965,
  "shortTitle": "Dune",
  "totalUnits": 48,
  "unitType": "chapter",
  "totalAnnotations": 288,
  "verbatim": 5,
  "anchors": 283,
  "description": "Herbert's desert epic: 48 unnumbered, untitled, epigraph-headed chapters (Book I Dune 1-22, Book II Muad'Dib 23-37, Book III The Prophet 38-48), indexed by global chapter and synthetic line.",
  "indexing": "chapter.line: page_number = global chapter (1-48; Book I 1-22, Book II 23-37, Book III 38-48 — guide numbering, not printed in the novel), line_number = synthetic coordinate. Chapters are unnumbered and untitled, headed by Irulan epigraphs.",
  "rights": "Copyright © 1965 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Herbert, Chilton 1965): no reproduced text; original glosses from chapter summaries, study guides and wikis as cited per annotation. 48 unnumbered, untitled, epigraph-headed chapters x 6 = 288, chapter.line with page_number=global chapter 1-48 (Book I Dune 1-22, Book II Muad'Dib 23-37, Book III The Prophet 38-48; numbering follows Dune Notes/CliffsNotes convention, not printed in the novel), line_number spread 1/19/37/55/73/91. Verbatim count = short epigraph fragments/titles as indexed by Dune Notes (chapters 1, 2, 3, 22, 38); all other target_phrases are original topic anchors, epigraphs glossed by function rather than quoted. Appendices and Terminology of the Imperium are dossier-level, not chapter units. epub:null - commercial EPUB is DRM'd and spine uninspected; mapper needs sequential counter plus epigraph fingerprint with 22/15/11 count validation.",
  "epub": null,
  "registers": [
    {
      "id": "houses-imperium-politics",
      "name": "Houses & Imperium politics",
      "description": "Atreides, Harkonnen, Corrino, Landsraad, kanly, and Imperial power."
    },
    {
      "id": "bene-gesserit-breeding",
      "name": "Bene Gesserit & breeding programme",
      "description": "The sisterhood, Voice, Reverend Mothers, Kwisatz Haderach, and ninety generations of breeding."
    },
    {
      "id": "fremen-desert-ecology",
      "name": "Fremen & desert ecology",
      "description": "Sietches, stillsuits, sandworms, water discipline, and the terraforming project."
    },
    {
      "id": "spice-guild-choam",
      "name": "Spice, Guild & CHOAM economics",
      "description": "Melange production, Guild transport monopoly, CHOAM profits, smugglers, and quotas."
    },
    {
      "id": "religion-manufactured-prophecy",
      "name": "Religion & manufactured prophecy",
      "description": "Missionaria Protectiva, Lisan al-Gaib, Muad'Dib legend, and the foreseen jihad."
    },
    {
      "id": "language-terminology",
      "name": "Language & terminology",
      "description": "Arabic-derived lexicon, titles, and terms whose meanings do political work."
    },
    {
      "id": "mentats-weapons-technology",
      "name": "Mentats, weapons & technology",
      "description": "Human computers, shields, lasguns, hunter-seekers, ornithopters, and atomics."
    },
    {
      "id": "epigraphs-irulan-histories",
      "name": "Epigraphs & Irulan's histories",
      "description": "Princess Irulan's chapter epigraphs and retrospective, legitimising historiography."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Book I · Chapter 1 — The gom jabbar test"
    },
    {
      "n": 2,
      "title": "Book I · Chapter 2 — The Baron's lesson"
    },
    {
      "n": 3,
      "title": "Book I · Chapter 3 — Mohiam rebukes Jessica"
    },
    {
      "n": 4,
      "title": "Book I · Chapter 4 — Hawat and Gurney train Paul"
    },
    {
      "n": 5,
      "title": "Book I · Chapter 5 — Yueh gives Paul a Bible"
    },
    {
      "n": 6,
      "title": "Book I · Chapter 6 — Leto explains spice and CHOAM"
    },
    {
      "n": 7,
      "title": "Book I · Chapter 7 — Shadout Mapes and the crysknife"
    },
    {
      "n": 8,
      "title": "Book I · Chapter 8 — Jessica and Yueh on water"
    },
    {
      "n": 9,
      "title": "Book I · Chapter 9 — The hunter-seeker"
    },
    {
      "n": 10,
      "title": "Book I · Chapter 10 — The conservatory and Margot's warning"
    },
    {
      "n": 11,
      "title": "Book I · Chapter 11 — Leto governs his rage"
    },
    {
      "n": 12,
      "title": "Book I · Chapter 12 — Council; Stilgar's spit"
    },
    {
      "n": 13,
      "title": "Book I · Chapter 13 — Hawat suspects Jessica"
    },
    {
      "n": 14,
      "title": "Book I · Chapter 14 — Leto's farewell to Paul"
    },
    {
      "n": 15,
      "title": "Book I · Chapter 15 — Kynes and the spice crawler"
    },
    {
      "n": 16,
      "title": "Book I · Chapter 16 — The dinner party"
    },
    {
      "n": 17,
      "title": "Book I · Chapter 17 — Jessica demonstrates the Voice"
    },
    {
      "n": 18,
      "title": "Book I · Chapter 18 — Yueh betrays Leto"
    },
    {
      "n": 19,
      "title": "Book I · Chapter 19 — Jessica and Paul escape"
    },
    {
      "n": 20,
      "title": "Book I · Chapter 20 — Yueh prepares the escape"
    },
    {
      "n": 21,
      "title": "Book I · Chapter 21 — Leto's poison tooth"
    },
    {
      "n": 22,
      "title": "Book I · Chapter 22 — Paul's awakening in the tent"
    },
    {
      "n": 23,
      "title": "Book II · Chapter 1 — Digging out at sunset"
    },
    {
      "n": 24,
      "title": "Book II · Chapter 2 — Hawat among the Fremen"
    },
    {
      "n": 25,
      "title": "Book II · Chapter 3 — Duncan and Kynes rescue"
    },
    {
      "n": 26,
      "title": "Book II · Chapter 4 — The Baron installs Rabban"
    },
    {
      "n": 27,
      "title": "Book II · Chapter 5 — Sandslide and the buried pack"
    },
    {
      "n": 28,
      "title": "Book II · Chapter 6 — Gurney with the smugglers"
    },
    {
      "n": 29,
      "title": "Book II · Chapter 7 — Crossing the sand"
    },
    {
      "n": 30,
      "title": "Book II · Chapter 8 — Kynes abandoned in the desert"
    },
    {
      "n": 31,
      "title": "Book II · Chapter 9 — Jessica subdues Stilgar"
    },
    {
      "n": 32,
      "title": "Book II · Chapter 10 — Cave of Ridges"
    },
    {
      "n": 33,
      "title": "Book II · Chapter 11 — Paul kills Jamis"
    },
    {
      "n": 34,
      "title": "Book II · Chapter 12 — Jamis's funeral"
    },
    {
      "n": 35,
      "title": "Book II · Chapter 13 — Feyd's hundredth gladiator"
    },
    {
      "n": 36,
      "title": "Book II · Chapter 14 — Sietch Tabr"
    },
    {
      "n": 37,
      "title": "Book II · Chapter 15 — Jessica becomes Reverend Mother"
    },
    {
      "n": 38,
      "title": "Book III · Chapter 1 — Feyd's assassination attempt"
    },
    {
      "n": 39,
      "title": "Book III · Chapter 2 — Hawat explains the Emperor's fear"
    },
    {
      "n": 40,
      "title": "Book III · Chapter 3 — Paul prepares to ride the worm"
    },
    {
      "n": 41,
      "title": "Book III · Chapter 4 — Jessica and Harah in the south"
    },
    {
      "n": 42,
      "title": "Book III · Chapter 5 — Paul rides the worm"
    },
    {
      "n": 43,
      "title": "Book III · Chapter 6 — Gurney reunited"
    },
    {
      "n": 44,
      "title": "Book III · Chapter 7 — Paul drinks the Water of Life"
    },
    {
      "n": 45,
      "title": "Book III · Chapter 8 — Paul wakes after three weeks"
    },
    {
      "n": 46,
      "title": "Book III · Chapter 9 — The storm attack"
    },
    {
      "n": 47,
      "title": "Book III · Chapter 10 — Alia kills the Baron"
    },
    {
      "n": 48,
      "title": "Book III · Chapter 11 — Paul takes the throne"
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
