import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ChevronRight, Layers, Library, ListOrdered, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Gravity's Rainbow dossier — generated from the v4.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno dossier pattern. Hero: /images/gravitys-rainbow-hero.jpg.
 */
const WORK = {
  "id": "gravitys-rainbow",
  "title": "Gravity's Rainbow",
  "author": "Thomas Pynchon",
  "year": 1973,
  "shortTitle": "GR",
  "totalUnits": 73,
  "unitType": "episode",
  "totalAnnotations": 438,
  "verbatim": 1,
  "anchors": 437,
  "description": "Pynchon's V-2-haunted encyclopedia of paranoia: 73 episodes across four parts (Beyond the Zero; Un Perm' au Casino Hermann Goering; In the Zone; The Counterforce), indexed by episode and synthetic line.",
  "indexing": "episode.line: page_number = global episode (1-73; parts split 21/8/32/12), line_number = synthetic coordinate spread through the episode.",
  "rights": "Copyright © 1973 Thomas Pynchon. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "In copyright (Pynchon, Viking 1973): no reproduced text; original glosses from Weisenburger companion summaries, G.R.A.M.S./McHoul and Bell episode summaries, Pynchon Wiki and scholarship as cited per annotation. Verbatim count = 1 short famous opening phrase as target anchor only; all other target_phrase values are topic anchors (names/objects/themes), no song lyrics or passages. Episode.line: page_number = global episode 1-73 continuous, line_number spread 1-91 (1,19,37,55,73,91), dir episode_XX/page_0XX.json, fields episode + part. Part boundaries: Part 1 Beyond the Zero episodes 1-21 (within-part 1-21); Part 2 Un Perm' au Casino Hermann Goering episodes 22-29 (1-8); Part 3 In the Zone episodes 30-61 (1-32); Part 4 The Counterforce episodes 62-73 (1-12). 21+8+32+12=73 episodes x6 = 438 annotations. Episodes are untitled in the novel; unit titles give part name plus devised episode descriptors. epub null: user-supplied EPUB mapping must not rely on episode separator squares alone (seven squares in original editions, one in later), which may vanish in conversion.",
  "epub": null,
  "registers": [
    {
      "id": "rocket-and-v2",
      "name": "Rocket and V-2",
      "description": "A4/V-2 engineering, Schwarzgerät, Imipolex G, Peenemünde and Nordhausen, guidance and descent."
    },
    {
      "id": "paranoia-and-control",
      "name": "Paranoia and Control",
      "description": "The Firm, PISCES, Pointsman, cartels, surveillance, staging and conspiracy as method."
    },
    {
      "id": "preterite-and-elect",
      "name": "Preterite and Elect",
      "description": "Calvinist election secularised: who is chosen, who is passed over, the Counterforce ethic."
    },
    {
      "id": "songs-and-pop-culture",
      "name": "Songs and Pop Culture",
      "description": "The novel's many songs, limericks, film, radio and music-hall forms (anchors only, no lyrics reproduced)."
    },
    {
      "id": "sex-and-death",
      "name": "Sex and Death",
      "description": "Eros, domination, conditioning, sacrifice and the body's use by systems."
    },
    {
      "id": "entropy-and-thermodynamics",
      "name": "Entropy and Thermodynamics",
      "description": "Pavlovian extinction, statistics, information, decay of order and of self."
    },
    {
      "id": "occult-and-tarot",
      "name": "Occult and Tarot",
      "description": "Seances, ESP, astrology, tarot, witchery and rival sign-reading institutions."
    },
    {
      "id": "colonialism-and-herero",
      "name": "Colonialism and Herero",
      "description": "German South West Africa, the Herero genocide, Schwarzkommando, empire's return to Europe."
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Part 1, Episode 1 — Evacuation dream and Pirate Prentice (Beyond the Zero)"
    },
    {
      "n": 2,
      "title": "Part 1, Episode 2 — The Banana Breakfast (Beyond the Zero)"
    },
    {
      "n": 3,
      "title": "Part 1, Episode 3 — Bloat photographs Slothrop's map (Beyond the Zero)"
    },
    {
      "n": 4,
      "title": "Part 1, Episode 4 — Slothrop at the impact site (Beyond the Zero)"
    },
    {
      "n": 5,
      "title": "Part 1, Episode 5 — Seance and the microfilm drill (Beyond the Zero)"
    },
    {
      "n": 6,
      "title": "Part 1, Episode 6 — Roger, Jessica and Pointsman's dogs (Beyond the Zero)"
    },
    {
      "n": 7,
      "title": "Part 1, Episode 7 — Hunting the dog (Beyond the Zero)"
    },
    {
      "n": 8,
      "title": "Part 1, Episode 8 — Spectro, Pointsman and the octopus (Beyond the Zero)"
    },
    {
      "n": 9,
      "title": "Part 1, Episode 9 — Mexico at work, Jessica at home (Beyond the Zero)"
    },
    {
      "n": 10,
      "title": "Part 1, Episode 10 — Slothrop under sodium amytal (Beyond the Zero)"
    },
    {
      "n": 11,
      "title": "Part 1, Episode 11 — Pirate, Scorpia and Kryptosam (Beyond the Zero)"
    },
    {
      "n": 12,
      "title": "Part 1, Episode 12 — The White Visitation briefing (Beyond the Zero)"
    },
    {
      "n": 13,
      "title": "Part 1, Episode 13 — Theories of Slothrop's condition (Beyond the Zero)"
    },
    {
      "n": 14,
      "title": "Part 1, Episode 14 — Katje, Gottfried and Blicero (Beyond the Zero)"
    },
    {
      "n": 15,
      "title": "Part 1, Episode 15 — Slothrop, Darlene and English candy (Beyond the Zero)"
    },
    {
      "n": 16,
      "title": "Part 1, Episode 16 — Christmas in Kent (Beyond the Zero)"
    },
    {
      "n": 17,
      "title": "Part 1, Episode 17 — Spectro's death and Pointsman at night (Beyond the Zero)"
    },
    {
      "n": 18,
      "title": "Part 1, Episode 18 — Gifts of the freaks (Beyond the Zero)"
    },
    {
      "n": 19,
      "title": "Part 1, Episode 19 — Leni and Franz Pokler (Beyond the Zero)"
    },
    {
      "n": 20,
      "title": "Part 1, Episode 20 — Pointsman, Gwenhidwy and the City Paranoiac (Beyond the Zero)"
    },
    {
      "n": 21,
      "title": "Part 1, Episode 21 — Boxing Day pantomime (Beyond the Zero)"
    },
    {
      "n": 22,
      "title": "Part 2, Episode 1 — Slothrop on the Riviera (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 23,
      "title": "Part 2, Episode 2 — Grigori, Katje and the secret gaming room (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 24,
      "title": "Part 2, Episode 3 — Sir Stephen Dodson-Truck (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 25,
      "title": "Part 2, Episode 4 — Pudding and the Mistress of the Night (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 26,
      "title": "Part 2, Episode 5 — Rocket material and the cartels (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 27,
      "title": "Part 2, Episode 6 — Raoul's party and the zoot suit (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 28,
      "title": "Part 2, Episode 7 — Imipolex G and Rocket 00000 (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 29,
      "title": "Part 2, Episode 8 — Pointsman at the seaside (Un Perm' au Casino Hermann Goering)"
    },
    {
      "n": 30,
      "title": "Part 3, Episode 1 — Into the Zone by train (In the Zone)"
    },
    {
      "n": 31,
      "title": "Part 3, Episode 2 — Tour of the Mittelwerke (In the Zone)"
    },
    {
      "n": 32,
      "title": "Part 3, Episode 3 — Enzian and the Schwarzkommando (In the Zone)"
    },
    {
      "n": 33,
      "title": "Part 3, Episode 4 — Balloon to Berlin (In the Zone)"
    },
    {
      "n": 34,
      "title": "Part 3, Episode 5 — Tchitcherine and the alphabet (In the Zone)"
    },
    {
      "n": 35,
      "title": "Part 3, Episode 6 — Rocketman outfit and the Chicago Bar (In the Zone)"
    },
    {
      "n": 36,
      "title": "Part 3, Episode 7 — Berlin morning, Max Schlepzig (In the Zone)"
    },
    {
      "n": 37,
      "title": "Part 3, Episode 8 — Argentine U-boat (In the Zone)"
    },
    {
      "n": 38,
      "title": "Part 3, Episode 9 — Interrogation recalled (In the Zone)"
    },
    {
      "n": 39,
      "title": "Part 3, Episode 10 — Margherita Erdmann (In the Zone)"
    },
    {
      "n": 40,
      "title": "Part 3, Episode 11 — Pokler at Peenemünde (In the Zone)"
    },
    {
      "n": 41,
      "title": "Part 3, Episode 12 — Imipolex chess knight (In the Zone)"
    },
    {
      "n": 42,
      "title": "Part 3, Episode 13 — Toiletship Rücksichtslos (In the Zone)"
    },
    {
      "n": 43,
      "title": "Part 3, Episode 14 — Aboard the Anubis (In the Zone)"
    },
    {
      "n": 44,
      "title": "Part 3, Episode 15 — Bianca and Slothrop (In the Zone)"
    },
    {
      "n": 45,
      "title": "Part 3, Episode 16 — Ensign Morituri's story (In the Zone)"
    },
    {
      "n": 46,
      "title": "Part 3, Episode 17 — Erdmann's past in fragments (In the Zone)"
    },
    {
      "n": 47,
      "title": "Part 3, Episode 18 — Reflection aboard the Anubis (In the Zone)"
    },
    {
      "n": 48,
      "title": "Part 3, Episode 19 — Frau Gnahb's boat and Springer (In the Zone)"
    },
    {
      "n": 49,
      "title": "Part 3, Episode 20 — Rescue of Springer (In the Zone)"
    },
    {
      "n": 50,
      "title": "Part 3, Episode 21 — Schwarzkommando and Maria (In the Zone)"
    },
    {
      "n": 51,
      "title": "Part 3, Episode 22 — Swinemünde and the parcel (In the Zone)"
    },
    {
      "n": 52,
      "title": "Part 3, Episode 23 — Katje watches the films (In the Zone)"
    },
    {
      "n": 53,
      "title": "Part 3, Episode 24 — Old Firm Convention (In the Zone)"
    },
    {
      "n": 54,
      "title": "Part 3, Episode 25 — Town on the way to Cuxhaven (In the Zone)"
    },
    {
      "n": 55,
      "title": "Part 3, Episode 26 — Russian uniform, Marvy and Chiclitz (In the Zone)"
    },
    {
      "n": 56,
      "title": "Part 3, Episode 27 — Raid on the Schwarzkommando (In the Zone)"
    },
    {
      "n": 57,
      "title": "Part 3, Episode 28 — Pig festival at Cuxhaven (In the Zone)"
    },
    {
      "n": 58,
      "title": "Part 3, Episode 29 — Pokler reflects to Slothrop (In the Zone)"
    },
    {
      "n": 59,
      "title": "Part 3, Episode 30 — Lyle Bland's story (In the Zone)"
    },
    {
      "n": 60,
      "title": "Part 3, Episode 31 — Cuxhaven: Marvy castrated (In the Zone)"
    },
    {
      "n": 61,
      "title": "Part 3, Episode 32 — What happened to everyone (In the Zone)"
    },
    {
      "n": 62,
      "title": "Part 4, Episode 1 — Slothrop in the mountains (The Counterforce)"
    },
    {
      "n": 63,
      "title": "Part 4, Episode 2 — Roger Mexico and the Counterforce (The Counterforce)"
    },
    {
      "n": 64,
      "title": "Part 4, Episode 3 — Byron the Bulb (The Counterforce)"
    },
    {
      "n": 65,
      "title": "Part 4, Episode 4 — Katje meets Enzian (The Counterforce)"
    },
    {
      "n": 66,
      "title": "Part 4, Episode 5 — Thanatz and the undertaker (The Counterforce)"
    },
    {
      "n": 67,
      "title": "Part 4, Episode 6 — Superheroes and fragments (The Counterforce)"
    },
    {
      "n": 68,
      "title": "Part 4, Episode 7 — Tchitcherine haunted (The Counterforce)"
    },
    {
      "n": 69,
      "title": "Part 4, Episode 8 — Gross Suckling Conference (The Counterforce)"
    },
    {
      "n": 70,
      "title": "Part 4, Episode 9 — Geli's witchery, Blicero and Gottfried (The Counterforce)"
    },
    {
      "n": 71,
      "title": "Part 4, Episode 10 — Schwarzkommando trek to Lüneburg (The Counterforce)"
    },
    {
      "n": 72,
      "title": "Part 4, Episode 11 — Brothers pass at evening (The Counterforce)"
    },
    {
      "n": 73,
      "title": "Part 4, Episode 12 — Descent: the last rocket (The Counterforce)"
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
