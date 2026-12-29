import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * A Canticle for Leibowitz dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/canticle-for-leibowitz-hero.jpg.
 */
const WORK = {
  "id": "canticle-for-leibowitz",
  "title": "A Canticle for Leibowitz",
  "author": "Walter M. Miller Jr.",
  "year": 1959,
  "shortTitle": "CFL",
  "totalUnits": 30,
  "unitType": "chapter",
  "totalAnnotations": 180,
  "verbatim": 9,
  "anchors": 171,
  "description": "Miller's post-nuclear abbey chronicle in three parts — Fiat Homo (ch. 1-11), Fiat Lux (12-23), Fiat Voluntas Tua (24-30) — 30 numbered, untitled chapters.",
  "indexing": "chapter.line: page_number = chapter (1-30 continuous across Fiat Homo / Fiat Lux / Fiat Voluntas Tua), line_number = synthetic coordinate. Chapters are numbered (spelled out in many editions) and untitled.",
  "rights": "Copyright © 1959 Walter M. Miller Jr.. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Miller, J. B. Lippincott 1959; fix-up of 1955/1956/1957 Magazine of Fantasy and Science Fiction novellas): no reproduced novel text; original glosses from Paul Brians' WSU study guide, SuperSummary/Course Hero/Shmoop/EBSCO summaries as cited per annotation. 30 chapters, numbered and untitled, in three parts: Fiat Homo ch.1-11, Fiat Lux ch.12-23, Fiat Voluntas Tua ch.24-30; page_number = chapter 1-30 continuous, dir annotations/canticle-for-leibowitz/chapter_XX/page_0XX.json, field chapter plus part name in each synthetic unitTitle. 6 annotations/chapter = 180, lines 1/16/31/46/61/76. Verbatim = 9 short Latin/liturgical target phrases as quoted in Brians' guide (Fiat Homo, Apage Satanas, Beate Leibowitz ora pro me, Benedicamus Domino, Mandatum novum do vobis, Ecce Inquisitor Curiae, Ecce Petrus Pontifex Maximus, Fiat Lux, Fiat Voluntas Tua); source texts public domain. All other 171 target phrases are topic anchors (names, objects, episodes), not quotations. Cross-references give CFL chapter.line coordinates; gloss text cross-refs Dante (Inferno 3 gate inscription at CFL 028.61, Inferno 34 Vexilla regis parody at CFL 014.76, Purgatorio/Paradiso ascent-and-light pairing). epub null: no canonical EPUB or hash pin; commercial editions DRM-protected, reader-supplied copy would map by part headings plus spelled-out/numeral chapter headings, validating 11/12/7.",
  "epub": null,
  "registers": [
    {
      "id": "abbey-and-order",
      "name": "Abbey and Order",
      "description": "The Albertian Order of Leibowitz, abbots Arkos/Paulo/Zerchi, monastic rule, obedience, canonization process, New Rome."
    },
    {
      "id": "memorabilia-and-texts",
      "name": "Memorabilia and Texts",
      "description": "Bookleggers, the blueprint and its illumination, chained library, copying, preservation without understanding."
    },
    {
      "id": "latin-and-liturgy",
      "name": "Latin and Liturgy",
      "description": "Vulgate and liturgical Latin tags, chant, sacraments, feast calendar, part titles as Genesis/Gethsemane echoes."
    },
    {
      "id": "science-and-faith",
      "name": "Science and Faith",
      "description": "Taddeo vs Paulo, Kornhoer's lamp, custody vs inquiry, euthanasia dispute, knowledge joined to moral restraint."
    },
    {
      "id": "cycles-of-history",
      "name": "Cycles of History",
      "description": "Three parts six centuries apart, renaissance and relapse, feudalism/empire/starflight as rhyming ages."
    },
    {
      "id": "nuclear-war-and-fallout",
      "name": "Nuclear War and Fallout",
      "description": "Flame Deluge, Great Simplification, deterrence, fallout isotopes, second exchange and exodus."
    },
    {
      "id": "wandering-jew-figure",
      "name": "Wandering Jew Figure",
      "description": "The pilgrim/Benjamin Eleazar/Lazarus witness across eighteen centuries, Shema, scapegoat warnings."
    },
    {
      "id": "mutation-and-pope-children",
      "name": "Mutation and Pope's Children",
      "description": "Misborn, Dei imago doctrine, Mrs Grales and Rachel, personhood beyond normality."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Fiat Homo · Chapter 1"
    },
    {
      "n": 2,
      "title": "Fiat Homo · Chapter 2"
    },
    {
      "n": 3,
      "title": "Fiat Homo · Chapter 3"
    },
    {
      "n": 4,
      "title": "Fiat Homo · Chapter 4"
    },
    {
      "n": 5,
      "title": "Fiat Homo · Chapter 5"
    },
    {
      "n": 6,
      "title": "Fiat Homo · Chapter 6"
    },
    {
      "n": 7,
      "title": "Fiat Homo · Chapter 7"
    },
    {
      "n": 8,
      "title": "Fiat Homo · Chapter 8"
    },
    {
      "n": 9,
      "title": "Fiat Homo · Chapter 9"
    },
    {
      "n": 10,
      "title": "Fiat Homo · Chapter 10"
    },
    {
      "n": 11,
      "title": "Fiat Homo · Chapter 11"
    },
    {
      "n": 12,
      "title": "Fiat Lux · Chapter 12"
    },
    {
      "n": 13,
      "title": "Fiat Lux · Chapter 13"
    },
    {
      "n": 14,
      "title": "Fiat Lux · Chapter 14"
    },
    {
      "n": 15,
      "title": "Fiat Lux · Chapter 15"
    },
    {
      "n": 16,
      "title": "Fiat Lux · Chapter 16"
    },
    {
      "n": 17,
      "title": "Fiat Lux · Chapter 17"
    },
    {
      "n": 18,
      "title": "Fiat Lux · Chapter 18"
    },
    {
      "n": 19,
      "title": "Fiat Lux · Chapter 19"
    },
    {
      "n": 20,
      "title": "Fiat Lux · Chapter 20"
    },
    {
      "n": 21,
      "title": "Fiat Lux · Chapter 21"
    },
    {
      "n": 22,
      "title": "Fiat Lux · Chapter 22"
    },
    {
      "n": 23,
      "title": "Fiat Lux · Chapter 23"
    },
    {
      "n": 24,
      "title": "Fiat Voluntas Tua · Chapter 24"
    },
    {
      "n": 25,
      "title": "Fiat Voluntas Tua · Chapter 25"
    },
    {
      "n": 26,
      "title": "Fiat Voluntas Tua · Chapter 26"
    },
    {
      "n": 27,
      "title": "Fiat Voluntas Tua · Chapter 27"
    },
    {
      "n": 28,
      "title": "Fiat Voluntas Tua · Chapter 28"
    },
    {
      "n": 29,
      "title": "Fiat Voluntas Tua · Chapter 29"
    },
    {
      "n": 30,
      "title": "Fiat Voluntas Tua · Chapter 30"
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
