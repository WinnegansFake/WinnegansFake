import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * The Claw of the Conciliator dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/claw-of-the-conciliator-hero.jpg.
 */
const WORK = {
  "id": "claw-of-the-conciliator",
  "title": "The Claw of the Conciliator",
  "author": "Gene Wolfe",
  "year": 1981,
  "shortTitle": "COTC",
  "totalUnits": 31,
  "unitType": "chapter",
  "totalAnnotations": 186,
  "verbatim": 31,
  "anchors": 155,
  "description": "Wolfe's Book of the New Sun, volume two: 31 Roman-numeral titled chapters, the alzabo, Dr. Talos's play, and the Claw's blue light.",
  "indexing": "chapter.line: page_number = chapter (1-31), line_number = synthetic coordinate spread through the chapter.",
  "rights": "Copyright © 1981 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Wolfe 1981, Book of the New Sun): no reproduced novel text and no pirated text consulted; original glosses from WolfeWiki detailed summaries, Guide of the New Sun, Alzabo Soup chapter discussions, Urth.net archive and Lexicon Urthus as cited per annotation (paraphrase only). 31 Roman-numeral titled chapters I The Village of Saltus to XXXI The Cleansing, plus Appendixes (not chapters, not annotated); Saltus, alzabo feast, House Absolute, Dr Talos's play ch.XXIV, stone town. Nebula winner. Chapter titles verified against jehlp.net contents listing and Open Library Shadow & Claw table of contents. page_number = chapter within volume, dir annotations/claw-of-the-conciliator/chapter_XX/page_0XX.json, chapter.line indexing, 6 annotations/chapter = 186, lines 1/16/31/46/61/76. Verbatim = 31 chapter-title target phrases only; all other 155 target phrases are topic anchors (names, terms, episodes), not quotations. Registers are the eight shared across all four New Sun volumes. epub null: no canonical EPUB or hash pin; Tor/Orb ebooks are DRM-free omnibus editions (Shadow & Claw vols.1-2 ISBN 9781429966276; Complete Book of the New Sun ISBN 9781250179111), so a reader-supplied omnibus would need volume-boundary splitting first, then Roman-numeral titled-heading split validating sequence within the volume.",
  "epub": null,
  "registers": [
    {
      "id": "severian-and-memory",
      "name": "Severian and Memory",
      "description": "Severian's claimed eidetic recall, memoir composition, Thecla's memories, recognition and forgetting."
    },
    {
      "id": "torturers-and-guilds",
      "name": "Torturers and Guilds",
      "description": "Seekers for Truth and Penitence, Matachin Tower, other guilds, castes, Commonwealth offices and the Autarch."
    },
    {
      "id": "urth-and-dying-sun",
      "name": "Urth and the Dying Sun",
      "description": "Far-future Earth, cooling sun, Nessus and the road north, ruins, relics, engineered life, Abaia and the sea powers."
    },
    {
      "id": "archaic-lexicon",
      "name": "Archaic Lexicon",
      "description": "Wolfe's translation conceit: fuligin, carnifex, lictor and other real archaic words for undiscovered future concepts."
    },
    {
      "id": "religion-and-conciliator",
      "name": "Religion and the Conciliator",
      "description": "Conciliator and Claw, Pelerines, Increate, prophecy, relics, New Sun doctrine and embedded sacred tales/play."
    },
    {
      "id": "alzabo-and-identity",
      "name": "Alzabo and Identity",
      "description": "Alzabo memory transfer, doubles, masks, mirrors, manufactured and composite persons, Jonas, Talos and Baldanders."
    },
    {
      "id": "women-of-urth",
      "name": "Women of Urth",
      "description": "Thecla, Thea, Dorcas, Agia, Jolenta, Valeria, Pelerines and witches, read against Severian's desiring, guilty gaze."
    },
    {
      "id": "unreliable-narration",
      "name": "Unreliable Narration",
      "description": "Omission, emphasis, retrospective pattern-making and self-justification in Severian's memoir; rereading against his account."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1: I · The Village of Saltus"
    },
    {
      "n": 2,
      "title": "Chapter 2: II · The Man in the Dark"
    },
    {
      "n": 3,
      "title": "Chapter 3: III · The Showman's Tent"
    },
    {
      "n": 4,
      "title": "Chapter 4: IV · The Bouquet"
    },
    {
      "n": 5,
      "title": "Chapter 5: V · The Bourne"
    },
    {
      "n": 6,
      "title": "Chapter 6: VI · Blue Light"
    },
    {
      "n": 7,
      "title": "Chapter 7: VII · The Assassins"
    },
    {
      "n": 8,
      "title": "Chapter 8: VIII · The Cultellarii"
    },
    {
      "n": 9,
      "title": "Chapter 9: IX · The Liege of Leaves"
    },
    {
      "n": 10,
      "title": "Chapter 10: X · Thea"
    },
    {
      "n": 11,
      "title": "Chapter 11: XI · Thecla"
    },
    {
      "n": 12,
      "title": "Chapter 12: XII · The Notules"
    },
    {
      "n": 13,
      "title": "Chapter 13: XIII · The Claw of the Conciliator"
    },
    {
      "n": 14,
      "title": "Chapter 14: XIV · The Antechamber"
    },
    {
      "n": 15,
      "title": "Chapter 15: XV · Fool's Fire"
    },
    {
      "n": 16,
      "title": "Chapter 16: XVI · Jonas"
    },
    {
      "n": 17,
      "title": "Chapter 17: XVII · The Tale of the Student and His Son"
    },
    {
      "n": 18,
      "title": "Chapter 18: XVIII · Mirrors"
    },
    {
      "n": 19,
      "title": "Chapter 19: XIX · Closets"
    },
    {
      "n": 20,
      "title": "Chapter 20: XX · Pictures"
    },
    {
      "n": 21,
      "title": "Chapter 21: XXI · Hydromancy"
    },
    {
      "n": 22,
      "title": "Chapter 22: XXII · Personifications"
    },
    {
      "n": 23,
      "title": "Chapter 23: XXIII · Jolenta"
    },
    {
      "n": 24,
      "title": "Chapter 24: XXIV · Dr. Talos's Play: Eschatology and Genesis"
    },
    {
      "n": 25,
      "title": "Chapter 25: XXV · The Attack on the Hierodules"
    },
    {
      "n": 26,
      "title": "Chapter 26: XXVI · Parting"
    },
    {
      "n": 27,
      "title": "Chapter 27: XXVII · Toward Thrax"
    },
    {
      "n": 28,
      "title": "Chapter 28: XXVIII · The Odalisque of Abaia"
    },
    {
      "n": 29,
      "title": "Chapter 29: XXIX · The Herdsmen"
    },
    {
      "n": 30,
      "title": "Chapter 30: XXX · The Badger Again"
    },
    {
      "n": 31,
      "title": "Chapter 31: XXXI · The Cleansing"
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
