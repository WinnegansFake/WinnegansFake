import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * The Sword of the Lictor dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/sword-of-the-lictor-hero.jpg.
 */
const WORK = {
  "id": "sword-of-the-lictor",
  "title": "The Sword of the Lictor",
  "author": "Gene Wolfe",
  "year": 1982,
  "shortTitle": "SOTL",
  "totalUnits": 38,
  "unitType": "chapter",
  "totalAnnotations": 228,
  "verbatim": 45,
  "anchors": 183,
  "description": "Wolfe's Book of the New Sun, volume three: 38 titled chapters through the mountains to Typhon, the alzabo, and the sword Terminus Est.",
  "indexing": "chapter.line: page_number = chapter (1-38), line_number = synthetic coordinate spread through the chapter.",
  "rights": "Copyright © 1982 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Third volume of The Book of the New Sun. 38 titled chapters (I-XXXVIII) plus an Appendix (A Note on Provincial Administration), which is not annotated as a chapter. Some tables of contents misprint chapter XIX as IX; titles and sequence verified against the contents listing cited in sources. The Urth of the New Sun (1987), the later coda, is excluded from this slice and from the tetralogy count. Wolfe is in copyright: all glosses are original, written from scholarship and summaries; target phrases are verbatim chapter titles or source-attested names/terms, otherwise descriptive topic anchors. No novel text reproduced. chapter.line indexing: page_number = chapter, line_number = synthetic coordinate.",
  "epub": null,
  "registers": [
    {
      "id": "severian-and-memory",
      "name": "Severian and Memory",
      "description": "The narrator's claimed perfect recall, his formation, griefs, and growth from exiled torturer toward Autarch."
    },
    {
      "id": "torturers-and-guilds",
      "name": "Torturers and Guilds",
      "description": "The Seekers for Truth and Penitence, the guilds and offices of Nessus and the Commonwealth, discipline and disobedience."
    },
    {
      "id": "urth-and-dying-sun",
      "name": "Urth and the Dying Sun",
      "description": "The far-future earth under a failing sun: landscape, ruins, war, ice to come, and the promised New Sun."
    },
    {
      "id": "archaic-lexicon",
      "name": "Archaic Lexicon",
      "description": "Wolfe's rescued vocabulary and the translation conceit: obsolete words for far-future things, names from saints and stars."
    },
    {
      "id": "religion-and-conciliator",
      "name": "Religion and the Conciliator",
      "description": "The Conciliator, the Claw, the Pelerines, the Increate, miracles and their uncertain mechanisms."
    },
    {
      "id": "alzabo-and-identity",
      "name": "Alzabo and Identity",
      "description": "Memory transfer, composite selves, Thecla within Severian, doubles, masks, and the Autarch's hundreds of minds."
    },
    {
      "id": "women-of-urth",
      "name": "Women of Urth",
      "description": "Dorcas, Cyriaca, Casdoe, Agia, Foila, the Pelerines, Valeria: desire, kinship, judgment, and direction of the plot."
    },
    {
      "id": "unreliable-narration",
      "name": "Unreliable Narration",
      "description": "Selection, framing, and retrospective knowledge in Severian's memoir; embedded tales and what the telling conceals."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Chapter 1: Master of the House of Chains"
    },
    {
      "n": 2,
      "title": "Chapter 2: Upon the Cataract"
    },
    {
      "n": 3,
      "title": "Chapter 3: Outside the Jacal"
    },
    {
      "n": 4,
      "title": "Chapter 4: In the Bartizan of the Vincula"
    },
    {
      "n": 5,
      "title": "Chapter 5: Cyriaca"
    },
    {
      "n": 6,
      "title": "Chapter 6: The Library of the Citadel"
    },
    {
      "n": 7,
      "title": "Chapter 7: Attractions"
    },
    {
      "n": 8,
      "title": "Chapter 8: Upon the Cliff"
    },
    {
      "n": 9,
      "title": "Chapter 9: The Salamander"
    },
    {
      "n": 10,
      "title": "Chapter 10: Lead"
    },
    {
      "n": 11,
      "title": "Chapter 11: The Hand of the Past"
    },
    {
      "n": 12,
      "title": "Chapter 12: Following the Flood"
    },
    {
      "n": 13,
      "title": "Chapter 13: Into the Mountains"
    },
    {
      "n": 14,
      "title": "Chapter 14: The Widow's House"
    },
    {
      "n": 15,
      "title": "Chapter 15: He Is Ahead of You!"
    },
    {
      "n": 16,
      "title": "Chapter 16: The Alzabo"
    },
    {
      "n": 17,
      "title": "Chapter 17: The Sword of the Lictor"
    },
    {
      "n": 18,
      "title": "Chapter 18: Severian and Severian"
    },
    {
      "n": 19,
      "title": "Chapter 19: The Tale of the Boy Called Frog"
    },
    {
      "n": 20,
      "title": "Chapter 20: The Circle of the Sorcerers"
    },
    {
      "n": 21,
      "title": "Chapter 21: The Duel of Magic"
    },
    {
      "n": 22,
      "title": "Chapter 22: The Skirts of the Mountain"
    },
    {
      "n": 23,
      "title": "Chapter 23: The Cursed Town"
    },
    {
      "n": 24,
      "title": "Chapter 24: The Corpse"
    },
    {
      "n": 25,
      "title": "Chapter 25: Typhon and Piaton"
    },
    {
      "n": 26,
      "title": "Chapter 26: The Eyes of the World"
    },
    {
      "n": 27,
      "title": "Chapter 27: On High Paths"
    },
    {
      "n": 28,
      "title": "Chapter 28: The Hetman's Dinner"
    },
    {
      "n": 29,
      "title": "Chapter 29: The Hetman's Boat"
    },
    {
      "n": 30,
      "title": "Chapter 30: Natrium"
    },
    {
      "n": 31,
      "title": "Chapter 31: The People of the Lake"
    },
    {
      "n": 32,
      "title": "Chapter 32: To the Castle"
    },
    {
      "n": 33,
      "title": "Chapter 33: Ossipago, Barbatus, and Famulimus"
    },
    {
      "n": 34,
      "title": "Chapter 34: Masks"
    },
    {
      "n": 35,
      "title": "Chapter 35: The Signal"
    },
    {
      "n": 36,
      "title": "Chapter 36: The Fight in the Bailey"
    },
    {
      "n": 37,
      "title": "Chapter 37: Terminus Est"
    },
    {
      "n": 38,
      "title": "Chapter 38: The Claw"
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
