import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * House of Leaves dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/house-of-leaves-hero.jpg.
 */
const WORK = {
  "id": "house-of-leaves",
  "title": "House of Leaves",
  "author": "Mark Z. Danielewski",
  "year": 2000,
  "shortTitle": "HoL",
  "totalUnits": 39,
  "unitType": "chapter",
  "totalAnnotations": 234,
  "verbatim": 5,
  "anchors": 229,
  "description": "Danielewski's labyrinth: Foreword, Introduction, 23 chapters, Exhibits, and appendices as 39 units, with the typography itself — blue house, red struck Minotaur, mirrored and boxed footnotes — glossed throughout.",
  "indexing": "chapter.line: page_number = unit (1-39: Foreword, Introduction, chapters I-XXIII, Exhibits One-Six, Appendix I A-F, Appendix II A-F, Appendix III), line_number = synthetic coordinate. Chapter titles are Zampano's 'Possible Chapter Titles' (Appendix I-A), not printed headings.",
  "rights": "Copyright © 2000 Mark Z. Danielewski. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Danielewski, Pantheon 2000): no reproduced text; original glosses from scholarship, wikis and study guides as cited per annotation. 39 units x 6 = 234: Foreword, Introduction, chapters I-XXIII (titles are Zampano's 'Possible Chapter Titles' from Appendix I-A, not printed headings), Exhibits One-Six as one unit, Appendix I A-F, Appendix II A-F, Appendix III. chapter_XX/page_0XX.json with page_number=unit 1-39, line_number spread 1/19/37/55/73/91. Typography is glossed throughout (38 typography-register annotations) (blue house-word, red struck Minotaur passages, boxed/mirrored/vertical footnotes, shrinking and accelerating pages) because reflow cannot reproduce layout; print full-colour edition remains the complete artefact. Verbatim count = short source-read anchor phrases only (chapter-title names, The Navidson Record, Five and a Half Minute Hallway, Exploration #4, and two phrases quoted in SuperSummary's guide); all other target_phrases are original topic anchors. epub:null - no faithful reflowable edition verified; user EPUB heading-split will need heavy manual validation.",
  "epub": null,
  "registers": [
    {
      "id": "navidson-record-film",
      "name": "The Navidson Record & film",
      "description": "Will Navidson's documentary, its explorations, footage, photography, and the Delial image."
    },
    {
      "id": "house-architecture-labyrinth",
      "name": "The house & architecture/labyrinth",
      "description": "Ash Tree Lane, the hallway, staircase, measurements, and labyrinth form."
    },
    {
      "id": "zampano-faux-scholarship",
      "name": "Zampano & faux scholarship",
      "description": "The blind scholar's monograph, real and invented citations, criticism, and theory."
    },
    {
      "id": "johnny-truant",
      "name": "Johnny Truant",
      "description": "The transcriber's footnotes, deterioration, travels, and editorial interventions."
    },
    {
      "id": "pelafina-whalestoe",
      "name": "Pelafina & the Whalestoe Letters",
      "description": "Johnny's mother, the Institute, her letters and acrostic codes."
    },
    {
      "id": "typography-colour-codes",
      "name": "Typography, colour & codes",
      "description": "Blue house-word, red struck text, boxed/mirrored/vertical footnotes, fonts, and layout as meaning."
    },
    {
      "id": "horror-echo-minotaur",
      "name": "Horror, echo & the Minotaur",
      "description": "Echo, knocking, the struck-through Minotaur, dread, and the monster question."
    },
    {
      "id": "editors-exhibits-appendices",
      "name": "Editors, exhibits & appendices",
      "description": "The Editors' apparatus, exhibits, appendices, contrary evidence, and archival ethics."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Foreword"
    },
    {
      "n": 2,
      "title": "Introduction: Johnny Truant finds the trunk"
    },
    {
      "n": 3,
      "title": "Chapter I — The Film"
    },
    {
      "n": 4,
      "title": "Chapter II — 1/4\""
    },
    {
      "n": 5,
      "title": "Chapter III — Outpost"
    },
    {
      "n": 6,
      "title": "Chapter IV — Navidson"
    },
    {
      "n": 7,
      "title": "Chapter V — Echo"
    },
    {
      "n": 8,
      "title": "Chapter VI — Animals"
    },
    {
      "n": 9,
      "title": "Chapter VII — Holloway"
    },
    {
      "n": 10,
      "title": "Chapter VIII — SOS"
    },
    {
      "n": 11,
      "title": "Chapter IX — The Labyrinth"
    },
    {
      "n": 12,
      "title": "Chapter X — The Rescue (Part One)"
    },
    {
      "n": 13,
      "title": "Chapter XI — Tom's Story"
    },
    {
      "n": 14,
      "title": "Chapter XII — The Rescue (Part Two)"
    },
    {
      "n": 15,
      "title": "Chapter XIII — The Minotaur (struck through)"
    },
    {
      "n": 16,
      "title": "Chapter XIV — Infidelity"
    },
    {
      "n": 17,
      "title": "Chapter XV — Karen"
    },
    {
      "n": 18,
      "title": "Chapter XVI — Science"
    },
    {
      "n": 19,
      "title": "Chapter XVII — Reasons"
    },
    {
      "n": 20,
      "title": "Chapter XVIII — History of Ash Tree Lane"
    },
    {
      "n": 21,
      "title": "Chapter XIX — Delial"
    },
    {
      "n": 22,
      "title": "Chapter XX — The Return"
    },
    {
      "n": 23,
      "title": "Chapter XXI — Nightmares"
    },
    {
      "n": 24,
      "title": "Chapter XXII — Faith"
    },
    {
      "n": 25,
      "title": "Chapter XXIII — Passion"
    },
    {
      "n": 26,
      "title": "Exhibits One–Six"
    },
    {
      "n": 27,
      "title": "Appendix I-A — Outlines and Chapter Titles"
    },
    {
      "n": 28,
      "title": "Appendix I-B — Bits"
    },
    {
      "n": 29,
      "title": "Appendix I-C — ...and Pieces"
    },
    {
      "n": 30,
      "title": "Appendix I-D — Letter to the Editor"
    },
    {
      "n": 31,
      "title": "Appendix I-E — The Song of Quesada and Molino"
    },
    {
      "n": 32,
      "title": "Appendix I-F — Poems"
    },
    {
      "n": 33,
      "title": "Appendix II-A — Sketches and Polaroids"
    },
    {
      "n": 34,
      "title": "Appendix II-B — The Pelican Poems"
    },
    {
      "n": 35,
      "title": "Appendix II-C — Collages"
    },
    {
      "n": 36,
      "title": "Appendix II-D — Obituary"
    },
    {
      "n": 37,
      "title": "Appendix II-E — The Three Attic Whalestoe Institute Letters"
    },
    {
      "n": 38,
      "title": "Appendix II-F — Various Quotes"
    },
    {
      "n": 39,
      "title": "Appendix III — Contrary Evidence"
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
