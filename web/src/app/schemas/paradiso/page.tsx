import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Dante's Paradiso dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/paradiso-hero.jpg.
 */
const WORK = {
  "id": "paradiso",
  "title": "Dante's Paradiso",
  "author": "Dante Alighieri",
  "year": 1321,
  "shortTitle": "PAR",
  "totalUnits": 33,
  "unitType": "canto",
  "totalAnnotations": 198,
  "verbatim": 198,
  "anchors": 0,
  "description": "The third canticle of the Divine Comedy in Longfellow's public-domain 1867 translation: 33 cantos through the celestial spheres to the Empyrean, indexed by canto and verse line.",
  "indexing": "canto.line: page_number = canto (1-33), line_number = verse line within the canto (Longfellow lineation; 4,758 lines). Verbatim target phrases at exact lines.",
  "rights": "Dante Alighieri (1265-1321); Longfellow translation (1867) and Project Gutenberg #1003 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Gustave Doré engraving, Paradiso Canto 31, celestial rose (public domain, via Wikimedia Commons).",
  "notes": "Longfellow translation (1867), Project Gutenberg #1003, public domain. 33 cantos, 4,758 verse lines counted from the Gutenberg text. 6 annotations per canto, 198 total; target_phrase is verbatim Longfellow at the stated line_number. Cross-references use canto.line form and may point to the parallel canto of Purgatorio or to Inferno. EPUB pin is the no-images Gutenberg EPUB (pg1003.epub) as downloaded 2026-12-28; Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed.",
  "epub": {
    "filename": "pg1003.epub",
    "sha256": "865bd2f08687f2a3d696ba5285364726611b8b19070ad62d869a0327d478e13e",
    "size": 206686,
    "url": "https://www.gutenberg.org/ebooks/1003.epub.noimages"
  },
  "registers": [
    {
      "id": "beatific-vision",
      "name": "Beatific Vision",
      "description": "The sight of God, its degrees, ineffability, and the final turning of desire and will."
    },
    {
      "id": "celestial-spheres",
      "name": "Celestial Spheres",
      "description": "The nine heavens, their motions, inhabitants and order, from the Moon to the Primum Mobile."
    },
    {
      "id": "light-and-glory",
      "name": "Light & Glory",
      "description": "Radiance, smiles, crowns and crosses of light; vision strengthened by degrees."
    },
    {
      "id": "theology-scholastic",
      "name": "Theology & Scholasticism",
      "description": "Vows, redemption, predestination, the examinations on faith, hope and charity."
    },
    {
      "id": "sinners-and-encounters",
      "name": "Souls & Encounters",
      "description": "Piccarda, Justinian, Francis, Cacciaguida, Adam and the blessed who instruct Dante."
    },
    {
      "id": "virgil-and-guidance",
      "name": "Beatrice, Bernard & Guidance",
      "description": "The guides of heaven: Beatrice's teaching and smile, Bernard's intercession, Mary's mediation."
    },
    {
      "id": "florentine-politics",
      "name": "Florence, Italy & Empire",
      "description": "Cacciaguida's Florence, the eagle's justice, corrupt popes and kings, Dante's exile."
    },
    {
      "id": "vernacular-poetics",
      "name": "Art, Poetry & the Vernacular",
      "description": "Transhumanising, the failure and glory of language, laurel, Adam's tongue, Dante's mission to write."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Canto 1: The Ascent to the First Heaven. The Sphere of Fire."
    },
    {
      "n": 2,
      "title": "Canto 2: The First Heaven, the Moon: Spirits who, having taken Sacred Vows, were forced to violate them. The Lunar Spots."
    },
    {
      "n": 3,
      "title": "Canto 3: Piccarda Donati and the Empress Constance."
    },
    {
      "n": 4,
      "title": "Canto 4: Questionings of the Soul and of Broken Vows."
    },
    {
      "n": 5,
      "title": "Canto 5: Discourse of Beatrice on Vows and Compensations. Ascent to the Second Heaven, Mercury: Spirits who for the Love of Fame achieved great Deeds."
    },
    {
      "n": 6,
      "title": "Canto 6: Justinian. The Roman Eagle. The Empire. Romeo."
    },
    {
      "n": 7,
      "title": "Canto 7: Beatrice’s Discourse of the Crucifixion, the Incarnation, the Immortality of the Soul, and the Resurrection of the Body."
    },
    {
      "n": 8,
      "title": "Canto 8: Ascent to the Third Heaven, Venus: Lovers. Charles Martel. Discourse on diverse Natures."
    },
    {
      "n": 9,
      "title": "Canto 9: Cunizza da Romano, Folco of Marseilles, and Rahab. Neglect of the Holy Land."
    },
    {
      "n": 10,
      "title": "Canto 10: The Fourth Heaven, the Sun: Theologians and Fathers of the Church. The First Circle. St. Thomas of Aquinas."
    },
    {
      "n": 11,
      "title": "Canto 11: St. Thomas recounts the Life of St. Francis. Lament over the State of the Dominican Order."
    },
    {
      "n": 12,
      "title": "Canto 12: St. Buonaventura recounts the Life of St. Dominic. Lament over the State of the Franciscan Order. The Second Circle."
    },
    {
      "n": 13,
      "title": "Canto 13: Of the Wisdom of Solomon. St. Thomas reproaches Dante’s Judgement."
    },
    {
      "n": 14,
      "title": "Canto 14: The Third Circle. Discourse on the Resurrection of the Flesh. The Fifth Heaven, Mars: Martyrs and Crusaders who died fighting for the true Faith. The Celestial Cross."
    },
    {
      "n": 15,
      "title": "Canto 15: Cacciaguida. Florence in the Olden Time."
    },
    {
      "n": 16,
      "title": "Canto 16: Dante’s Noble Ancestry. Cacciaguida’s Discourse of the Great Florentines."
    },
    {
      "n": 17,
      "title": "Canto 17: Cacciaguida’s Prophecy of Dante’s Banishment."
    },
    {
      "n": 18,
      "title": "Canto 18: The Sixth Heaven, Jupiter: Righteous Kings and Rulers. The Celestial Eagle. Dante’s Invectives against ecclesiastical Avarice."
    },
    {
      "n": 19,
      "title": "Canto 19: The Eagle discourses of Salvation, Faith, and Virtue. Condemnation of the vile Kings of A.D. 1300."
    },
    {
      "n": 20,
      "title": "Canto 20: The Eagle praises the Righteous Kings of old. Benevolence of the Divine Will."
    },
    {
      "n": 21,
      "title": "Canto 21: The Seventh Heaven, Saturn: The Contemplative. The Celestial Stairway. St. Peter Damiano. His Invectives against the Luxury of the Prelates."
    },
    {
      "n": 22,
      "title": "Canto 22: St. Benedict. His Lamentation over the Corruption of Monks. The Eighth Heaven, the Fixed Stars."
    },
    {
      "n": 23,
      "title": "Canto 23: The Triumph of Christ. The Virgin Mary. The Apostles. Gabriel."
    },
    {
      "n": 24,
      "title": "Canto 24: The Radiant Wheel. St. Peter examines Dante on Faith."
    },
    {
      "n": 25,
      "title": "Canto 25: The Laurel Crown. St. James examines Dante on Hope. Dante’s Blindness."
    },
    {
      "n": 26,
      "title": "Canto 26: St. John examines Dante on Charity. Dante’s Sight. Adam."
    },
    {
      "n": 27,
      "title": "Canto 27: St. Peter’s reproof of bad Popes. The Ascent to the Ninth Heaven, the ‘Primum Mobile.’"
    },
    {
      "n": 28,
      "title": "Canto 28: God and the Angelic Hierarchies."
    },
    {
      "n": 29,
      "title": "Canto 29: Beatrice’s Discourse of the Creation of the Angels, and of the Fall of Lucifer. Her Reproof of Foolish and Avaricious Preachers."
    },
    {
      "n": 30,
      "title": "Canto 30: The Tenth Heaven, or Empyrean. The River of Light. The Two Courts of Heaven. The White Rose of Paradise. The great Throne."
    },
    {
      "n": 31,
      "title": "Canto 31: The Glory of Paradise. Departure of Beatrice. St. Bernard."
    },
    {
      "n": 32,
      "title": "Canto 32: St. Bernard points out the Saints in the White Rose."
    },
    {
      "n": 33,
      "title": "Canto 33: Prayer to the Virgin. The Threefold Circle of the Trinity. Mystery of the Divine and Human Nature."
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
