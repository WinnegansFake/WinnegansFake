import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Dante's Purgatorio dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/purgatorio-hero.jpg.
 */
const WORK = {
  "id": "purgatorio",
  "title": "Dante's Purgatorio",
  "author": "Dante Alighieri",
  "year": 1315,
  "shortTitle": "PURG",
  "totalUnits": 33,
  "unitType": "canto",
  "totalAnnotations": 198,
  "verbatim": 198,
  "anchors": 0,
  "description": "The second canticle of the Divine Comedy in Longfellow's public-domain 1867 translation: 33 cantos of penance, purgation, and ascent, indexed by canto and verse line.",
  "indexing": "canto.line: page_number = canto (1-33), line_number = verse line within the canto (Longfellow lineation; 4,755 lines). Verbatim target phrases at exact lines.",
  "rights": "Dante Alighieri (1265-1321); Longfellow translation (1867) and Project Gutenberg #1002 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Gustave Doré engraving, Purgatorio Canto 2 (public domain, via Wikimedia Commons).",
  "notes": "Longfellow translation (1867), Project Gutenberg #1002, public domain. 33 cantos, 4,755 verse lines counted from the Gutenberg text (the 8-line footnote translation of Arnaut Daniel's Provençal at the end of Canto XXVI is excluded from line numbering). 6 annotations per canto, 198 total; target_phrase is verbatim Longfellow at the stated line_number. Cross-references use canto.line form and may point to the parallel canto of Paradiso or to Inferno. EPUB pin is the no-images Gutenberg EPUB (pg1002.epub) as downloaded 2026-12-28; Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed.",
  "epub": {
    "filename": "pg1002.epub",
    "sha256": "9a72c252cd77006a518754b40f43264315994dd572be6b7e6c698dcdf0f09652",
    "size": 202957,
    "url": "https://www.gutenberg.org/ebooks/1002.epub.noimages"
  },
  "registers": [
    {
      "id": "penance-and-purgation",
      "name": "Penance & Purgation",
      "description": "The terraces, their contrapassi, waiting, prayer for the dead, and the progressive removal of the seven P's."
    },
    {
      "id": "sinners-and-encounters",
      "name": "Souls & Encounters",
      "description": "The saved souls Dante meets, their earthly lives, and what their candour teaches the pilgrim."
    },
    {
      "id": "theology-scholastic",
      "name": "Theology & Scholasticism",
      "description": "Love, free will, grace, intercession and the doctrinal architecture of the mountain."
    },
    {
      "id": "florentine-politics",
      "name": "Florence, Italy & Empire",
      "description": "Faction, exile, negligent rulers, Church and Empire, and Dante's prophetic politics."
    },
    {
      "id": "virgil-and-guidance",
      "name": "Virgil, Beatrice & Guidance",
      "description": "The guides and their limits: reason, reproach, confession and the handover in the Earthly Paradise."
    },
    {
      "id": "classical-mythology",
      "name": "Classical Mythology",
      "description": "Cato, Trajan, the Siren, Eden's classical echoes, and pagan exempla judged and honoured."
    },
    {
      "id": "vernacular-poetics",
      "name": "Art, Poetry & the Vernacular",
      "description": "Casella, Oderisi, Statius, Guinizzelli, Arnaut, and Dante's account of his own craft."
    },
    {
      "id": "light-and-glory",
      "name": "Light & Glory",
      "description": "Stars, angels, dawn and increasing brightness as the soul's sight is healed."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Canto 1: The Shores of Purgatory. The Four Stars. Cato of Utica. The Rush."
    },
    {
      "n": 2,
      "title": "Canto 2: The Celestial Pilot. Casella. The Departure."
    },
    {
      "n": 3,
      "title": "Canto 3: Discourse on the Limits of Reason. The Foot of the Mountain. Those who died in Contumacy of Holy Church. Manfredi."
    },
    {
      "n": 4,
      "title": "Canto 4: Farther Ascent. Nature of the Mountain. The Negligent, who postponed Repentance till the last Hour. Belacqua."
    },
    {
      "n": 5,
      "title": "Canto 5: Those who died by Violence, but repentant. Buonconte di Monfeltro. La Pia."
    },
    {
      "n": 6,
      "title": "Canto 6: Dante’s Inquiry on Prayers for the Dead. Sordello. Italy."
    },
    {
      "n": 7,
      "title": "Canto 7: The Valley of Flowers. Negligent Princes."
    },
    {
      "n": 8,
      "title": "Canto 8: The Guardian Angels and the Serpent. Nino di Gallura. The Three Stars. Currado Malaspina."
    },
    {
      "n": 9,
      "title": "Canto 9: Dante’s Dream of the Eagle. The Gate of Purgatory and the Angel. Seven P’s. The Keys."
    },
    {
      "n": 10,
      "title": "Canto 10: The Needle’s Eye. The First Circle: The Proud. The Sculptures on the Wall."
    },
    {
      "n": 11,
      "title": "Canto 11: The Humble Prayer. Omberto di Santafiore. Oderisi d’ Agobbio. Provenzan Salvani."
    },
    {
      "n": 12,
      "title": "Canto 12: The Sculptures on the Pavement. Ascent to the Second Circle."
    },
    {
      "n": 13,
      "title": "Canto 13: The Second Circle: The Envious. Sapia of Siena."
    },
    {
      "n": 14,
      "title": "Canto 14: Guido del Duca and Renier da Calboli. Cities of the Arno Valley. Denunciation of Stubbornness."
    },
    {
      "n": 15,
      "title": "Canto 15: The Third Circle: The Irascible. Dante’s Visions. The Smoke."
    },
    {
      "n": 16,
      "title": "Canto 16: Marco Lombardo. Lament over the State of the World."
    },
    {
      "n": 17,
      "title": "Canto 17: Dante’s Dream of Anger. The Fourth Circle: The Slothful. Virgil’s Discourse of Love."
    },
    {
      "n": 18,
      "title": "Canto 18: Virgil further discourses of Love and Free Will. The Abbot of San Zeno."
    },
    {
      "n": 19,
      "title": "Canto 19: Dante’s Dream of the Siren. The Fifth Circle: The Avaricious and Prodigal. Pope Adrian V."
    },
    {
      "n": 20,
      "title": "Canto 20: Hugh Capet. Corruption of the French Crown. Prophecy of the Abduction of Pope Boniface VIII and the Sacrilege of Philip the Fair. The Earthquake."
    },
    {
      "n": 21,
      "title": "Canto 21: The Poet Statius. Praise of Virgil."
    },
    {
      "n": 22,
      "title": "Canto 22: Statius’ Denunciation of Avarice. The Sixth Circle: The Gluttonous. The Mystic Tree."
    },
    {
      "n": 23,
      "title": "Canto 23: Forese. Reproof of immodest Florentine Women."
    },
    {
      "n": 24,
      "title": "Canto 24: Buonagiunta da Lucca. Pope Martin IV, and others. Inquiry into the State of Poetry."
    },
    {
      "n": 25,
      "title": "Canto 25: Discourse of Statius on Generation. The Seventh Circle: The Wanton."
    },
    {
      "n": 26,
      "title": "Canto 26: Sodomites. Guido Guinicelli and Arnaldo Daniello."
    },
    {
      "n": 27,
      "title": "Canto 27: The Wall of Fire and the Angel of God. Dante’s Sleep upon the Stairway, and his Dream of Leah and Rachel. Arrival at the Terrestrial Paradise."
    },
    {
      "n": 28,
      "title": "Canto 28: The River Lethe. Matilda. The Nature of the Terrestrial Paradise."
    },
    {
      "n": 29,
      "title": "Canto 29: The Triumph of the Church."
    },
    {
      "n": 30,
      "title": "Canto 30: Virgil’s Departure. Beatrice. Dante’s Shame."
    },
    {
      "n": 31,
      "title": "Canto 31: Reproaches of Beatrice and Confession of Dante. The Passage of Lethe. The Seven Virtues. The Griffon."
    },
    {
      "n": 32,
      "title": "Canto 32: The Tree of Knowledge. Allegory of the Chariot."
    },
    {
      "n": 33,
      "title": "Canto 33: Lament over the State of the Church. Final Reproaches of Beatrice. The River Eunoe."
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
