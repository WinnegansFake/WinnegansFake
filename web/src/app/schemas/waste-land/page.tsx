import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * The Waste Land dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/waste-land-hero.jpg.
 */
const WORK = {
  "id": "waste-land",
  "title": "The Waste Land",
  "author": "T. S. Eliot",
  "year": 1922,
  "shortTitle": "WL",
  "totalUnits": 5,
  "unitType": "section",
  "totalAnnotations": 112,
  "verbatim": 112,
  "anchors": 0,
  "description": "Eliot's 434-line modernist landmark in five sections, indexed by section and global poem line, with Eliot's own notes among the seed glosses.",
  "indexing": "section.global-line: page_number = section (1-5), line_number = global poem line (printed lines 1-434), matching Eliot's own note citations.",
  "rights": "T. S. Eliot (1922): public domain in the United States (and Canada/New Zealand), but IN COPYRIGHT in the UK, EU and Australia (life+70; Eliot d. 4 Jan 1965) until the end of 2035, entering the public domain there on 1 Jan 2036. Verbatim anchors follow the US public-domain Gutenberg #1321 text; UK/EU/AU readers should treat the text layer as jurisdiction-restricted until 2036. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "COPYRIGHT: The Waste Land (1922) is public domain in the United States, and in Canada/New Zealand, but remains IN COPYRIGHT in the UK, EU and Australia (life+70; Eliot d. 4 Jan 1965) until the end of 2035, entering the public domain there on 1 Jan 2036. Verbatim target phrases and any full-text display are therefore a jurisdiction risk for UK/EU/AU readers until 2036; ship with a jurisdiction notice or geo-gate the text layer. Base text Project Gutenberg #1321. section.global-line indexing: page_number=section 1-5, line_number=global poem line counting printed lines 1-434 (section lengths 76/96/139/10/113; Eliot's own notes number to 433 owing to the 1922 book's line-counting error in section V, so citations after that point run one ahead of Eliot's note numbers). Epigraph, dedication and Eliot's Notes are not annotated as poem lines. Annotations seed glosses from Eliot's 52 Notes on The Waste Land, rewritten in the editor's own words and cited as source where used. All target_phrases verbatim in the claimed line of #1321 (embedded line numerals and italics underscores stripped). EPUB sha256 pinned at download 2026-12-28.",
  "epub": {
    "filename": "pg1321.epub",
    "sha256": "1b805389ac80ebf7eb7a5d13afdefb9f5cd5eb01925da4b9170fb5fd845a9628",
    "size": 82684,
    "url": "https://www.gutenberg.org/cache/epub/1321/pg1321.epub"
  },
  "registers": [
    {
      "id": "allusion-and-quotation",
      "name": "Allusion & Quotation",
      "description": "Dante, Shakespeare, Webster, Baudelaire, Wagner and the fragments shored against ruins."
    },
    {
      "id": "myth-and-ritual",
      "name": "Myth & Ritual",
      "description": "The Grail, Fisher King, Weston and Frazer, vegetation rites and the drowned god."
    },
    {
      "id": "london-and-the-unreal-city",
      "name": "London & the Unreal City",
      "description": "London Bridge, the Thames, the pub, the typist and clerk, fog and the City churches."
    },
    {
      "id": "voices-and-speakers",
      "name": "Voices & Speakers",
      "description": "Marie, Madame Sosostris, Tiresias, the Thames-daughters and the poem's shifting speakers."
    },
    {
      "id": "water-and-drought",
      "name": "Water & Drought",
      "description": "The drowned Phoenician, the dry stone, the promised rain and the thunder's answer."
    },
    {
      "id": "sex-marriage-and-nerves",
      "name": "Sex, Marriage & Nerves",
      "description": "A Game of Chess, Lil and Albert, Philomel, and desire without issue or joy."
    },
    {
      "id": "east-and-west",
      "name": "East & West",
      "description": "The Buddha's Fire Sermon, Augustine, the Upanishads, Datta Dayadhvam Damyata, Shantih."
    },
    {
      "id": "composition-and-pound",
      "name": "Composition & Pound",
      "description": "Drafts, cuts, Ezra Pound's editing, and Eliot's notes as 'bogus scholarship'."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "I. The Burial of the Dead"
    },
    {
      "n": 2,
      "title": "II. A Game of Chess"
    },
    {
      "n": 3,
      "title": "III. The Fire Sermon"
    },
    {
      "n": 4,
      "title": "IV. Death by Water"
    },
    {
      "n": 5,
      "title": "V. What the Thunder Said"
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
