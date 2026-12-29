import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * The Odyssey dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/odyssey-hero.jpg.
 */
const WORK = {
  "id": "odyssey",
  "title": "The Odyssey",
  "author": "Homer (trans. Samuel Butler)",
  "year": 1900,
  "shortTitle": "OD",
  "totalUnits": 24,
  "unitType": "book",
  "totalAnnotations": 144,
  "verbatim": 144,
  "anchors": 0,
  "description": "Homer's epic of return in Samuel Butler's public-domain prose translation (1900): 24 books, indexed by book and paragraph, with Butler's Roman names (Ulysses, Minerva) preserved.",
  "indexing": "book.paragraph: page_number = book (1-24), line_number = paragraph within the book in Gutenberg #1727 (Butler heading and endnotes excluded). Greek line references live in gloss bodies.",
  "rights": "Homer; Samuel Butler's prose translation (1900; Butler d. 1902) and Project Gutenberg #1727 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "John William Waterhouse, Ulysses and the Sirens (1891), public domain via Wikimedia Commons.",
  "notes": "Public domain: Homer (8th/7th c. BCE) in Samuel Butler's prose translation (1900; Butler d.1902), Project Gutenberg #1727. book.paragraph indexing: page_number=book 1-24, line_number=paragraph number within book, counting blank-line-separated body paragraphs in the #1727 plain text with Butler's descriptive book heading excluded and his endnotes (after Book XXIV) excluded. Paragraph counts per book: 1:32, 2:35, 3:38, 4:81, 5:37, 6:26, 7:29, 8:50, 9:44, 10:49, 11:54, 12:39, 13:38, 14:35, 15:48, 16:45, 17:63, 18:41, 19:39, 20:36, 21:42, 22:52, 23:29, 24:45. Butler uses Roman names (Ulysses, Minerva, Jove, Neptune) and spellings such as Argos and Teiresias; target_phrases are verbatim in the claimed paragraph of #1727 (curly apostrophes normalised). 6 annotations per book = 144. Cross-references name the corresponding episode of Joyce's Ulysses. EPUB sha256 pinned at download 2026-12-28.",
  "epub": {
    "filename": "pg1727.epub",
    "sha256": "8737bf75b81d3dcd28fc2da2c443d50a97fcd2cd477e1812210d7e3281f92b91",
    "size": 380333,
    "url": "https://www.gutenberg.org/cache/epub/1727/pg1727.epub"
  },
  "registers": [
    {
      "id": "man-of-many-turns",
      "name": "The Man of Many Turns",
      "description": "Odysseus: cunning, endurance, disguise, self-command and the lies that keep him alive."
    },
    {
      "id": "home-and-household",
      "name": "Home & Household",
      "description": "Penelope, Telemachus, Laertes, the suitors, and the estate being eaten and reclaimed."
    },
    {
      "id": "gods-and-fate",
      "name": "Gods & Fate",
      "description": "Athena/Minerva, Poseidon/Neptune, Zeus/Jove; prophecy, omens and divine stage-management."
    },
    {
      "id": "sea-and-voyaging",
      "name": "Sea & Voyaging",
      "description": "Ships, rafts, storms and the geography, real and mythic, of the long return."
    },
    {
      "id": "monsters-and-others",
      "name": "Monsters & Others",
      "description": "Cyclops, Circe, Sirens, Scylla, Lotus-eaters and the non-human peoples of the apologoi."
    },
    {
      "id": "hospitality-xenia",
      "name": "Hospitality (Xenia)",
      "description": "Hosts, guests, beggars, gifts and supplication: the code the suitors and Cyclops violate."
    },
    {
      "id": "storytelling",
      "name": "Storytelling",
      "description": "The apologoi, false Cretan tales, bards, recognition scenes, the scar and the bed."
    },
    {
      "id": "iliads-shadow",
      "name": "The Iliad's Shadow",
      "description": "Troy, the dead, Agamemnon and Achilles; the heroic code weighed against survival."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Book 1: The Gods In Council—Minerva'S Visit To Ithaca—The Challenge From Telemachus To The Suitors"
    },
    {
      "n": 2,
      "title": "Book 2: Assembly Of The People Of Ithaca—Speeches Of Telemachus And Of The Suitors—Telemachus Makes His Preparations And Starts For Pylos With Minerva Disguised As Mentor"
    },
    {
      "n": 3,
      "title": "Book 3: Telemachus Visits Nestor At Pylos"
    },
    {
      "n": 4,
      "title": "Book 4: The Visit To King Menelaus, Who Tells His Story—Meanwhile The Suitors In Ithaca Plot Against Telemachus"
    },
    {
      "n": 5,
      "title": "Book 5: Calypso—Ulysses Reaches Scheria On A Raft"
    },
    {
      "n": 6,
      "title": "Book 6: The Meeting Between Nausicaa And Ulysses"
    },
    {
      "n": 7,
      "title": "Book 7: Reception Of Ulysses At The Palace Of King Alcinous"
    },
    {
      "n": 8,
      "title": "Book 8: Banquet In The House Of Alcinous—The Games"
    },
    {
      "n": 9,
      "title": "Book 9: Ulysses Declares Himself And Begins His Story—-The Cicons, Lotophagi, And Cyclopes"
    },
    {
      "n": 10,
      "title": "Book 10: Aeolus, The Laestrygones, Circe"
    },
    {
      "n": 11,
      "title": "Book 11: The Visit To The Dead"
    },
    {
      "n": 12,
      "title": "Book 12: The Sirens, Scylla And Charybdis, The Cattle Of The Sun"
    },
    {
      "n": 13,
      "title": "Book 13: Ulysses Leaves Scheria And Returns To Ithaca"
    },
    {
      "n": 14,
      "title": "Book 14: Ulysses In The Hut With Eumaeus"
    },
    {
      "n": 15,
      "title": "Book 15: Minerva Summons Telemachus From Lacedaemon—He Meets With Theoclymenus At Pylos And Brings Him To Ithaca—On Landing He Goes To The Hut Of Eumaeus"
    },
    {
      "n": 16,
      "title": "Book 16: Ulysses Reveals Himself To Telemachus"
    },
    {
      "n": 17,
      "title": "Book 17: Telemachus And His Mother Meet—Ulysses And Eumaeus Come Down To The Town, And Ulysses Is Insulted By Melanthius—He Is Recognised By The Dog Argos—He Is Insulted And Presently Struck By Antinous With A Stool—Penelope Desires That He Shall Be Sent To Her"
    },
    {
      "n": 18,
      "title": "Book 18: The Fight With Irus—Ulysses Warns Amphinomus—Penelope Gets Presents From The Suitors—The Braziers—Ulysses Rebukes Eurymachus"
    },
    {
      "n": 19,
      "title": "Book 19: Telemachus And Ulysses Remove The Armour—Ulysses Interviews Penelope—Euryclea Washes His Feet And Recognises The Scar On His Leg—Penelope Tells Her Dream To Ulysses"
    },
    {
      "n": 20,
      "title": "Book 20: Ulysses Cannot Sleep—Penelope'S Prayer To Diana—The Two Signs From Heaven—Eumaeus And Philoetius Arrive—The Suitors Dine—Ctesippus Throws An Ox'S Foot At Ulysses—Theoclymenus Foretells Disaster And Leaves The House"
    },
    {
      "n": 21,
      "title": "Book 21: The Trial Of The Axes, During Which Ulysses Reveals Himself To Eumaeus And Philoetius"
    },
    {
      "n": 22,
      "title": "Book 22: The Killing Of The Suitors—The Maids Who Have Misconducted Themselves Are Made To Cleanse The Cloisters And Are Then Hanged"
    },
    {
      "n": 23,
      "title": "Book 23: Penelope Eventually Recognises Her Husband—Early In The Morning Ulysses, Telemachus, Eumaeus, And Philoetius Leave The Town"
    },
    {
      "n": 24,
      "title": "Book 24: The Ghosts Of The Suitors In Hades—Ulysses And His Men Go To The House Of Laertes—The People Of Ithaca Come Out To Attack Ulysses, But Minerva Concludes A Peace"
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
