import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Moby-Dick; or, The Whale dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/moby-dick-hero.jpg.
 */
const WORK = {
  "id": "moby-dick",
  "title": "Moby-Dick; or, The Whale",
  "author": "Herman Melville",
  "year": 1851,
  "shortTitle": "MD",
  "totalUnits": 137,
  "unitType": "chapter",
  "totalAnnotations": 832,
  "verbatim": 832,
  "anchors": 0,
  "description": "Melville's whaling epic in the public-domain Project Gutenberg #2701 text: Etymology/Extracts as unit 0, 135 titled chapters, and the Epilogue as unit 136, indexed by chapter and paragraph.",
  "indexing": "chapter.paragraph: page_number = unit (0 = Etymology/Extracts front matter, 1-135 chapters, 136 = Epilogue), line_number = paragraph within the unit in Gutenberg #2701. Length-scaled density.",
  "rights": "Herman Melville (1851); Project Gutenberg #2701 text is in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Rockwell Kent, The Whale (1930 Moby-Dick illustration), public domain in the United States via Wikimedia Commons; in life+70 jurisdictions Kent (1882-1971) remains in copyright until end-2041.",
  "notes": "Public domain (Melville, 1851); base text Project Gutenberg #2701. chapter.paragraph indexing: page_number=unit (0=Etymology/Extracts front matter, 1-135 chapters, 136=Epilogue), line_number=paragraph within unit (blank-line-separated blocks in #2701 plain text, heading excluded). Length-scaled density averaging ~6/unit: short chapters 2-4, long chapters 10-14, total 832. All target_phrases verbatim in the claimed paragraph of #2701 (italics underscores stripped). totalUnits=137 counts units 0-136 inclusive. EPUB sha256 pinned at download 2026-12-28.",
  "epub": {
    "filename": "pg2701.epub",
    "sha256": "7d985ed9126b58766bbf1f43816a4ef79e65f80b815384020e153f1995d47074",
    "size": 722877,
    "url": "https://www.gutenberg.org/cache/epub/2701/pg2701.epub"
  },
  "registers": [
    {
      "id": "ishmael-narration",
      "name": "Ishmael & Narration",
      "description": "Voice, digression, essay and drama breaking the first-person frame; the narrator who vanishes and returns."
    },
    {
      "id": "ahab-quarter-deck",
      "name": "Ahab & the Quarter-Deck",
      "description": "Monomania, command, the doubloon, and Ahab's metaphysical quarrel with the whale."
    },
    {
      "id": "the-crew",
      "name": "The Crew",
      "description": "Queequeg, Starbuck, Stubb, Flask, Pip, Fedallah and the Pequod's multicultural forecastle."
    },
    {
      "id": "the-whale",
      "name": "The Whale",
      "description": "Cetology, whiteness, anatomy and the animal itself, from fossil to living Leviathan."
    },
    {
      "id": "whaling-craft",
      "name": "Whaling Craft",
      "description": "Boats, line, dart, cutting-in, try-works, oil, bone and the economics of the fishery."
    },
    {
      "id": "scripture-sermon",
      "name": "Scripture & Sermon",
      "description": "Jonah, Father Mapple, biblical allusion, prophecy and the novel's pulpit rhetoric."
    },
    {
      "id": "ships-met",
      "name": "Ships Met",
      "description": "The gams from Albatross to Rachel: other captains as mirrors, warnings and foils."
    },
    {
      "id": "fate-omens-sea",
      "name": "Fate, Omens & the Sea",
      "description": "Prophecy, weather, dreams, the Pacific, and the three days' Chase."
    }
  ],
  "units": [
    {
      "n": 0,
      "title": "Etymology and Extracts"
    },
    {
      "n": 1,
      "title": "Chapter 1: Loomings"
    },
    {
      "n": 2,
      "title": "Chapter 2: The Carpet-Bag"
    },
    {
      "n": 3,
      "title": "Chapter 3: The Spouter-Inn"
    },
    {
      "n": 4,
      "title": "Chapter 4: The Counterpane"
    },
    {
      "n": 5,
      "title": "Chapter 5: Breakfast"
    },
    {
      "n": 6,
      "title": "Chapter 6: The Street"
    },
    {
      "n": 7,
      "title": "Chapter 7: The Chapel"
    },
    {
      "n": 8,
      "title": "Chapter 8: The Pulpit"
    },
    {
      "n": 9,
      "title": "Chapter 9: The Sermon"
    },
    {
      "n": 10,
      "title": "Chapter 10: A Bosom Friend"
    },
    {
      "n": 11,
      "title": "Chapter 11: Nightgown"
    },
    {
      "n": 12,
      "title": "Chapter 12: Biographical"
    },
    {
      "n": 13,
      "title": "Chapter 13: Wheelbarrow"
    },
    {
      "n": 14,
      "title": "Chapter 14: Nantucket"
    },
    {
      "n": 15,
      "title": "Chapter 15: Chowder"
    },
    {
      "n": 16,
      "title": "Chapter 16: The Ship"
    },
    {
      "n": 17,
      "title": "Chapter 17: The Ramadan"
    },
    {
      "n": 18,
      "title": "Chapter 18: His Mark"
    },
    {
      "n": 19,
      "title": "Chapter 19: The Prophet"
    },
    {
      "n": 20,
      "title": "Chapter 20: All Astir"
    },
    {
      "n": 21,
      "title": "Chapter 21: Going Aboard"
    },
    {
      "n": 22,
      "title": "Chapter 22: Merry Christmas"
    },
    {
      "n": 23,
      "title": "Chapter 23: The Lee Shore"
    },
    {
      "n": 24,
      "title": "Chapter 24: The Advocate"
    },
    {
      "n": 25,
      "title": "Chapter 25: Postscript"
    },
    {
      "n": 26,
      "title": "Chapter 26: Knights and Squires"
    },
    {
      "n": 27,
      "title": "Chapter 27: Knights and Squires"
    },
    {
      "n": 28,
      "title": "Chapter 28: Ahab"
    },
    {
      "n": 29,
      "title": "Chapter 29: Enter Ahab; to Him, Stubb"
    },
    {
      "n": 30,
      "title": "Chapter 30: The Pipe"
    },
    {
      "n": 31,
      "title": "Chapter 31: Queen Mab"
    },
    {
      "n": 32,
      "title": "Chapter 32: Cetology"
    },
    {
      "n": 33,
      "title": "Chapter 33: The Specksnyder"
    },
    {
      "n": 34,
      "title": "Chapter 34: The Cabin-Table"
    },
    {
      "n": 35,
      "title": "Chapter 35: The Mast-Head"
    },
    {
      "n": 36,
      "title": "Chapter 36: The Quarter-Deck"
    },
    {
      "n": 37,
      "title": "Chapter 37: Sunset"
    },
    {
      "n": 38,
      "title": "Chapter 38: Dusk"
    },
    {
      "n": 39,
      "title": "Chapter 39: First Night-Watch"
    },
    {
      "n": 40,
      "title": "Chapter 40: Midnight, Forecastle"
    },
    {
      "n": 41,
      "title": "Chapter 41: Moby Dick"
    },
    {
      "n": 42,
      "title": "Chapter 42: The Whiteness of the Whale"
    },
    {
      "n": 43,
      "title": "Chapter 43: Hark!"
    },
    {
      "n": 44,
      "title": "Chapter 44: The Chart"
    },
    {
      "n": 45,
      "title": "Chapter 45: The Affidavit"
    },
    {
      "n": 46,
      "title": "Chapter 46: Surmises"
    },
    {
      "n": 47,
      "title": "Chapter 47: The Mat-Maker"
    },
    {
      "n": 48,
      "title": "Chapter 48: The First Lowering"
    },
    {
      "n": 49,
      "title": "Chapter 49: The Hyena"
    },
    {
      "n": 50,
      "title": "Chapter 50: Ahab’s Boat and Crew. Fedallah"
    },
    {
      "n": 51,
      "title": "Chapter 51: The Spirit-Spout"
    },
    {
      "n": 52,
      "title": "Chapter 52: The Albatross"
    },
    {
      "n": 53,
      "title": "Chapter 53: The Gam"
    },
    {
      "n": 54,
      "title": "Chapter 54: The Town-Ho’s Story"
    },
    {
      "n": 55,
      "title": "Chapter 55: Of the Monstrous Pictures of Whales"
    },
    {
      "n": 56,
      "title": "Chapter 56: Of the Less Erroneous Pictures of Whales, and the True"
    },
    {
      "n": 57,
      "title": "Chapter 57: Of Whales in Paint; in Teeth; in Wood; in Sheet-Iron; in"
    },
    {
      "n": 58,
      "title": "Chapter 58: Brit"
    },
    {
      "n": 59,
      "title": "Chapter 59: Squid"
    },
    {
      "n": 60,
      "title": "Chapter 60: The Line"
    },
    {
      "n": 61,
      "title": "Chapter 61: Stubb Kills a Whale"
    },
    {
      "n": 62,
      "title": "Chapter 62: The Dart"
    },
    {
      "n": 63,
      "title": "Chapter 63: The Crotch"
    },
    {
      "n": 64,
      "title": "Chapter 64: Stubb’s Supper"
    },
    {
      "n": 65,
      "title": "Chapter 65: The Whale as a Dish"
    },
    {
      "n": 66,
      "title": "Chapter 66: The Shark Massacre"
    },
    {
      "n": 67,
      "title": "Chapter 67: Cutting In"
    },
    {
      "n": 68,
      "title": "Chapter 68: The Blanket"
    },
    {
      "n": 69,
      "title": "Chapter 69: The Funeral"
    },
    {
      "n": 70,
      "title": "Chapter 70: The Sphynx"
    },
    {
      "n": 71,
      "title": "Chapter 71: The Jeroboam’s Story"
    },
    {
      "n": 72,
      "title": "Chapter 72: The Monkey-Rope"
    },
    {
      "n": 73,
      "title": "Chapter 73: Stubb and Flask kill a Right Whale; and Then Have a Talk"
    },
    {
      "n": 74,
      "title": "Chapter 74: The Sperm Whale’s Head—Contrasted View"
    },
    {
      "n": 75,
      "title": "Chapter 75: The Right Whale’s Head—Contrasted View"
    },
    {
      "n": 76,
      "title": "Chapter 76: The Battering-Ram"
    },
    {
      "n": 77,
      "title": "Chapter 77: The Great Heidelburgh Tun"
    },
    {
      "n": 78,
      "title": "Chapter 78: Cistern and Buckets"
    },
    {
      "n": 79,
      "title": "Chapter 79: The Prairie"
    },
    {
      "n": 80,
      "title": "Chapter 80: The Nut"
    },
    {
      "n": 81,
      "title": "Chapter 81: The Pequod Meets The Virgin"
    },
    {
      "n": 82,
      "title": "Chapter 82: The Honor and Glory of Whaling"
    },
    {
      "n": 83,
      "title": "Chapter 83: Jonah Historically Regarded"
    },
    {
      "n": 84,
      "title": "Chapter 84: Pitchpoling"
    },
    {
      "n": 85,
      "title": "Chapter 85: The Fountain"
    },
    {
      "n": 86,
      "title": "Chapter 86: The Tail"
    },
    {
      "n": 87,
      "title": "Chapter 87: The Grand Armada"
    },
    {
      "n": 88,
      "title": "Chapter 88: Schools and Schoolmasters"
    },
    {
      "n": 89,
      "title": "Chapter 89: Fast-Fish and Loose-Fish"
    },
    {
      "n": 90,
      "title": "Chapter 90: Heads or Tails"
    },
    {
      "n": 91,
      "title": "Chapter 91: The Pequod Meets The Rose-Bud"
    },
    {
      "n": 92,
      "title": "Chapter 92: Ambergris"
    },
    {
      "n": 93,
      "title": "Chapter 93: The Castaway"
    },
    {
      "n": 94,
      "title": "Chapter 94: A Squeeze of the Hand"
    },
    {
      "n": 95,
      "title": "Chapter 95: The Cassock"
    },
    {
      "n": 96,
      "title": "Chapter 96: The Try-Works"
    },
    {
      "n": 97,
      "title": "Chapter 97: The Lamp"
    },
    {
      "n": 98,
      "title": "Chapter 98: Stowing Down and Clearing Up"
    },
    {
      "n": 99,
      "title": "Chapter 99: The Doubloon"
    },
    {
      "n": 100,
      "title": "Chapter 100: Leg and Arm"
    },
    {
      "n": 101,
      "title": "Chapter 101: The Decanter"
    },
    {
      "n": 102,
      "title": "Chapter 102: A Bower in the Arsacides"
    },
    {
      "n": 103,
      "title": "Chapter 103: Measurement of The Whale’s Skeleton"
    },
    {
      "n": 104,
      "title": "Chapter 104: The Fossil Whale"
    },
    {
      "n": 105,
      "title": "Chapter 105: Does the Whale’s Magnitude Diminish?—Will He Perish?"
    },
    {
      "n": 106,
      "title": "Chapter 106: Ahab’s Leg"
    },
    {
      "n": 107,
      "title": "Chapter 107: The Carpenter"
    },
    {
      "n": 108,
      "title": "Chapter 108: Ahab and the Carpenter"
    },
    {
      "n": 109,
      "title": "Chapter 109: Ahab and Starbuck in the Cabin"
    },
    {
      "n": 110,
      "title": "Chapter 110: Queequeg in His Coffin"
    },
    {
      "n": 111,
      "title": "Chapter 111: The Pacific"
    },
    {
      "n": 112,
      "title": "Chapter 112: The Blacksmith"
    },
    {
      "n": 113,
      "title": "Chapter 113: The Forge"
    },
    {
      "n": 114,
      "title": "Chapter 114: The Gilder"
    },
    {
      "n": 115,
      "title": "Chapter 115: The Pequod Meets The Bachelor"
    },
    {
      "n": 116,
      "title": "Chapter 116: The Dying Whale"
    },
    {
      "n": 117,
      "title": "Chapter 117: The Whale Watch"
    },
    {
      "n": 118,
      "title": "Chapter 118: The Quadrant"
    },
    {
      "n": 119,
      "title": "Chapter 119: The Candles"
    },
    {
      "n": 120,
      "title": "Chapter 120: The Deck Towards the End of the First Night Watch"
    },
    {
      "n": 121,
      "title": "Chapter 121: Midnight.—The Forecastle Bulwarks"
    },
    {
      "n": 122,
      "title": "Chapter 122: Midnight Aloft.—Thunder and Lightning"
    },
    {
      "n": 123,
      "title": "Chapter 123: The Musket"
    },
    {
      "n": 124,
      "title": "Chapter 124: The Needle"
    },
    {
      "n": 125,
      "title": "Chapter 125: The Log and Line"
    },
    {
      "n": 126,
      "title": "Chapter 126: The Life-Buoy"
    },
    {
      "n": 127,
      "title": "Chapter 127: The Deck"
    },
    {
      "n": 128,
      "title": "Chapter 128: The Pequod Meets The Rachel"
    },
    {
      "n": 129,
      "title": "Chapter 129: The Cabin"
    },
    {
      "n": 130,
      "title": "Chapter 130: The Hat"
    },
    {
      "n": 131,
      "title": "Chapter 131: The Pequod Meets The Delight"
    },
    {
      "n": 132,
      "title": "Chapter 132: The Symphony"
    },
    {
      "n": 133,
      "title": "Chapter 133: The Chase—First Day"
    },
    {
      "n": 134,
      "title": "Chapter 134: The Chase—Second Day"
    },
    {
      "n": 135,
      "title": "Chapter 135: The Chase.—Third Day"
    },
    {
      "n": 136,
      "title": "Epilogue"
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
          <Link href={`/reader?work=${WORK.id}&page=0`} className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-950/80 hover:bg-amber-900/80 text-amber-300 border border-amber-500/40 font-mono text-[11px] transition-colors">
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
          <Link href={`/reader?work=${WORK.id}&page=0`} className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all"><BookOpen className="w-4 h-4" /><span>Open in the Reader</span></Link>
        </div>
      </div>
    </div>
  );
}
