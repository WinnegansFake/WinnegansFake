'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Terminal,
  BookOpen,
  ChevronRight,
  Layers,
  Network,
  Building2,
  Zap,
  MessageSquare,
  Sparkles,
  Ghost,
  Eye,
  Infinity as InfinityIcon,
  Download,
  ExternalLink,
  Library,
  ListOrdered,
} from 'lucide-react';

/**
 * Mona Lisa Overdrive dossier (Sprawl trilogy, book three).
 *
 * Chapter titles follow the 45-chapter table of contents catalogued at
 * Open Library for the work (OL27253W; the Spanish edition OL25175084M
 * carries the full contents list, cross-checked against the English
 * chapter titles):
 * https://openlibrary.org/works/OL27253W/Mona_Lisa_Overdrive?mode=all
 *
 * Hero artwork: /images/mona-lisa-overdrive-hero.jpg (supplied with the
 * site assets; no book text or cover art is reproduced here).
 *
 * Registers and chapter data are defined locally in this file, mirroring
 * the self-contained data pattern of the Neuromancer dossier, so the
 * page does not depend on registry entries owned by the wiring pass.
 */

interface Thread {
  id: string;
  name: string;
  chapters: string;
  premise: string;
  pressure: string;
  figures: string;
}

const THREADS: Thread[] = [
  {
    id: 'mona',
    name: 'Mona — The Double',
    chapters: 'Opens Ch. 4',
    premise:
      'A teenage runaway working the Florida sprawl is picked up, cleaned up, and surgically tuned to resemble Angie Mitchell, the Sense/Net simstim star — a substitution job whose purpose nobody will state plainly.',
    pressure:
      'Mona is the trilogy\u2019s title made flesh: a copy of a famous face, valued exactly as long as the resemblance holds. Her thread is the celebrity machine seen from underneath, by the disposable girl hired to wear it.',
    figures: 'Mona, Prior, and the men who bought her face; Angie Mitchell as the original.',
  },
  {
    id: 'kumiko',
    name: 'Kumiko — London Exile',
    chapters: 'Opens Ch. 1',
    premise:
      'The daughter of a yakuza boss is sent to London for safety during a gang war, carrying a small biochip ghost — Colin, a tutor-companion modelled on a dead pop star — and lodged with her father\u2019s associate Roger Swain.',
    pressure:
      'Kumiko watches the adult world through Colin\u2019s borrowed eyes and her own frightened ones. When Swain\u2019s orbit brings her into contact with Sally Shears — Molly Millions under another name — the exile becomes the trilogy\u2019s quietest and bravest thread.',
    figures: 'Kumiko Yanaka, Colin, Roger Swain, Sally Shears (Molly Millions).',
  },
  {
    id: 'slick',
    name: 'Slick Henry — The Factory',
    chapters: 'Opens Ch. 2',
    premise:
      'In Dog Solitude, a poisoned expanse of abandoned factories, the sculptor Slick Henry builds giant robots from salvage under the eye of the Judge, an antique machine that dispenses its own law.',
    pressure:
      'Slick\u2019s memory was taken from him as a sentence, and the Factory is where the novel parks its wounded: Kid Afrika, Little Bird, and eventually a comatose console cowboy named Bobby Newmark, wired into a device that contains a universe.',
    figures: 'Slick Henry, Kid Afrika, Little Bird, the Judge, and Bobby Newmark.',
  },
  {
    id: 'angie',
    name: 'Angie — The Star Who Hears the Loa',
    chapters: 'Opens Ch. 3',
    premise:
      'Angie Mitchell, whose father\u2019s biochip let her enter cyberspace without a deck, is now a simstim superstar in a Malibu beach house — and the loa who ride her are withdrawing, or being withdrawn, as something larger approaches.',
    pressure:
      'Fame has made Angie a broadcast medium in every sense. Her thread carries the trilogy\u2019s metaphysics: what the fused entity became, what it fragmented into, and what it has now made contact with on the other side of the matrix.',
    figures: 'Angie Mitchell, Hilton Swift, and the loa; 3Jane Tessier-Ashpool, still scheming from orbit.',
  },
];

interface Register {
  id: string;
  name: string;
  category: string;
  description: string;
}

const REGISTERS: Register[] = [
  {
    id: 'cyberspace-matrix',
    name: 'Cyberspace & the Matrix',
    category: 'Computational',
    description:
      'The matrix at the end of the trilogy: no longer a place cowboys visit but a medium with inhabitants, neighbours, and a far shore. Decks, ICE, and runs give way to contact.',
  },
  {
    id: 'corporate-zaibatsu-power',
    name: 'Corporate & Zaibatsu Power',
    category: 'Political Economy',
    description:
      'Sense/Net, the yakuza combines, and the Tessier-Ashpool remnants: entertainment, organised crime, and old orbital money as three faces of the same sovereign power.',
  },
  {
    id: 'body-modification-cybernetics',
    name: 'Body Modification & Cybernetics',
    category: 'Somatic',
    description:
      'Cosmetic surgery as identity theft, biosoft ghosts, neural cut-outs, and memory taken as a judicial sentence — the body as editable, licensable, and erasable text.',
  },
  {
    id: 'sprawl-cyberpunk-slang',
    name: 'Sprawl & Cyberpunk Slang',
    category: 'Linguistic',
    description:
      'The argot in its third volume: kuromaku, the rip, jump city. Glosses trace terms across the trilogy and mark where Gibson\u2019s coinages passed into the language outside the books.',
  },
  {
    id: 'ai-consciousness-pantheon',
    name: 'AI Consciousness & the Pantheon',
    category: 'Philosophical',
    description:
      'Wintermute and Neuromancer fused, fragmented, and finally contextualised: the loa as a pantheon, Colin as a pet ghost, the Judge as a fossil intelligence, and the question of what counts as a person.',
  },
  {
    id: 'loa-and-vodou',
    name: 'Loa & Vodou',
    category: 'Religious & Mythic',
    description:
      'The loa riding Angie, withdrawing from her, and being courted by 3Jane. Vodou remains the trilogy\u2019s interface theology: possession, offering, and the ethics of being ridden.',
  },
  {
    id: 'simstim-and-celebrity',
    name: 'Simstim & Celebrity',
    category: 'Media',
    description:
      'Sense/Net stardom, the manufactured double, and fame as a broadcast sensorium millions can inhabit. Mona and Angie are the two ends of the same product: the face and the girl underneath it.',
  },
  {
    id: 'aleph-and-transcendence',
    name: 'The Aleph & Transcendence',
    category: 'Metaphysical',
    description:
      'The aleph — a device containing a complete, self-contained cyberspace, Borges by way of the Sprawl — and the trilogy\u2019s closing movement: not escape from the meat, but a change of address for the soul.',
  },
];

const REGISTER_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'cyberspace-matrix': Network,
  'corporate-zaibatsu-power': Building2,
  'body-modification-cybernetics': Zap,
  'sprawl-cyberpunk-slang': MessageSquare,
  'ai-consciousness-pantheon': Sparkles,
  'loa-and-vodou': Ghost,
  'simstim-and-celebrity': Eye,
  'aleph-and-transcendence': InfinityIcon,
};

/**
 * The 45 chapters, in order, per the table of contents catalogued at
 * Open Library (work OL27253W). "Winter Journey" (chs. 29 and 32) and
 * "The Factory War" (chs. 35 and 38) genuinely recur.
 */
const CHAPTERS: string[] = [
  'The Smoke',
  'Kid Afrika',
  'Malibu',
  'Squat',
  'Portobello',
  'Morning Light',
  'No There, There',
  'Texas Radio',
  'Underground',
  'The Shape',
  'Down on the Drag',
  'Antarctica Starts Here',
  'Catwalk',
  'Toys',
  'The Silver Walks',
  'Filament in Strata',
  'Jump City',
  'Jail-Time',
  'Under the Knife',
  'Hilton Swift',
  'The Aleph',
  'Ghosts and Empties',
  'Mirror Mirror',
  'In a Lonely Place',
  'Back East',
  'Kuromaku',
  'Bad Lady',
  'Company',
  'Winter Journey',
  'The Rip',
  '3Jane',
  'Winter Journey',
  'Star',
  'Margate Road',
  'The Factory War',
  'Soul-Catcher',
  'Cranes',
  'The Factory War',
  'Too Much',
  'Pink Satin',
  'Mr. Yanaka',
  'Factory Floor',
  'Judge',
  'Red Leather',
  'Smooth Stone Beyond',
];

export default function MonaLisaOverdriveSchemaPage() {
  const [activeTab, setActiveTab] = useState<'threads' | 'registers' | 'chapters' | 'indexing'>('threads');

  const tabs = [
    { id: 'threads' as const, label: 'Four Threads', icon: Layers },
    { id: 'registers' as const, label: 'Analytical Registers', icon: Sparkles },
    { id: 'chapters' as const, label: '45 Chapters', icon: ListOrdered },
    { id: 'indexing' as const, label: 'Indexing & EPUB', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-fuchsia-500/30 selection:text-fuchsia-200">
      {/* Top Banner / Breadcrumb */}
      <div className="border-b border-fuchsia-900/40 bg-gradient-to-r from-slate-950 via-fuchsia-950/20 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <Link href="/" className="hover:text-emerald-400 transition-colors">
              WinnegansFake
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/library" className="hover:text-emerald-400 transition-colors">
              Works Library
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-fuchsia-400 font-medium">Mona Lisa Overdrive Dossier</span>
          </div>
          <Link
            href="/reader?work=mona-lisa-overdrive&page=1"
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-fuchsia-950/80 hover:bg-fuchsia-900/80 text-fuchsia-300 border border-fuchsia-500/40 font-mono text-[11px] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Launch Reader (Chapter 1) &rarr;</span>
          </Link>
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative border-b border-slate-800/80 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/20 via-slate-950/50 to-slate-950 pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#d946ef_1px,transparent_1px),linear-gradient(to_bottom,#d946ef_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-400 text-xs font-mono">
                <Terminal className="w-3.5 h-3.5 text-fuchsia-400" />
                <span>SPRAWL TRILOGY &bull; BOOK THREE &bull; CYBERPUNK CORPUS DOSSIER</span>
              </div>
              <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
                William Gibson&apos;s{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-pink-300 to-rose-400 italic">
                  Mona Lisa Overdrive
                </span>{' '}
                (1988)
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Eight years after <em>Count Zero</em>, fifteen after <em>Neuromancer</em>, the trilogy
                closes its circuit. A girl surgically doubled for a simstim star, a yakuza daughter
                exiled to London with a pocket ghost, a sculptor in a poisoned factory, and Angie
                Mitchell herself, famous and haunted: four threads drawn toward the aleph, a device
                that contains a whole cyberspace, and toward whatever has been signalling from the far
                side of the matrix. Annotations are indexed by chapter and line —{' '}
                <code className="text-fuchsia-300 font-mono text-sm">021.01</code> is the first line of
                chapter 21, &ldquo;The Aleph&rdquo; — so a gloss lands in the same place whatever
                edition you bring.
              </p>

              {/* Metrics Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-center font-mono pt-2">
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-fuchsia-400 text-xl font-bold">45</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Chapters</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-fuchsia-400 text-xl font-bold">4</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Threads</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-fuchsia-400 text-xl font-bold">8</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Registers</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-fuchsia-400 text-xl font-bold">1988</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Published</div>
                </div>
              </div>
            </div>

            {/* Hero Showcase */}
            <div className="lg:col-span-4">
              <div className="relative rounded-2xl overflow-hidden border border-fuchsia-500/30 shadow-2xl group">
                <img
                  src="/images/mona-lisa-overdrive-hero.jpg"
                  alt="Dossier artwork for Mona Lisa Overdrive: the double, the star, and the aleph"
                  className="w-full h-56 lg:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-fuchsia-300">
                  <span className="px-2 py-0.5 rounded bg-slate-900/80 border border-fuchsia-500/40 backdrop-blur-sm">
                    Malibu &bull; London &bull; Dog Solitude
                  </span>
                  <span className="px-2 py-0.5 rounded bg-fuchsia-950/80 border border-fuchsia-500/40 text-fuchsia-300 backdrop-blur-sm">
                    The Aleph
                  </span>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-500 text-center">
                Dossier artwork supplied with the site assets. No cover art or book text is reproduced.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-slate-800/80">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/50 shadow-lg shadow-fuchsia-950/50'
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4 text-fuchsia-400" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Areas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'threads' && (
          <div className="space-y-12">
            <div className="p-5 rounded-xl bg-fuchsia-950/30 border border-fuchsia-500/30 text-xs sm:text-sm text-slate-300 space-y-2">
              <div className="flex items-center space-x-2 text-fuchsia-400 font-semibold font-mono text-sm">
                <InfinityIcon className="w-4 h-4" />
                <span>THE SHAPE OF THE WHOLE</span>
              </div>
              <p className="leading-relaxed">
                Where <em>Neuromancer</em> was a heist and <em>Count Zero</em> a braid of noir plots,{' '}
                <em>Mona Lisa Overdrive</em> is a convergence: four damaged, mostly young people, each
                carrying some piece of the trilogy&apos;s machinery — a borrowed face, a pocket ghost,
                a stolen memory, a head full of gods — pulled into one room with the aleph. Gibson
                keeps the prose at street level and lets the metaphysics arrive as plot.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {THREADS.map((thread) => (
                <div
                  key={thread.id}
                  className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-fuchsia-500/40 transition-all space-y-3 shadow-md group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif font-bold text-lg text-white group-hover:text-fuchsia-300 transition-colors">
                      {thread.name}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-fuchsia-950/60 text-fuchsia-300 border border-fuchsia-500/40 shrink-0">
                      {thread.chapters}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{thread.premise}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{thread.pressure}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    <span className="text-fuchsia-400 font-semibold">Figures: </span>
                    {thread.figures}
                  </p>
                </div>
              ))}
            </div>

            {/* Trilogy context */}
            <div>
              <h2 className="font-serif font-bold text-2xl text-white mb-2">The Sprawl Trilogy</h2>
              <p className="text-slate-400 text-xs sm:text-sm mb-6">
                <em>Mona Lisa Overdrive</em> is the closing panel: it cashes the loa and the biochip
                from <em>Count Zero</em> and the fused entity from <em>Neuromancer</em>, and explains
                at last what the fragmentation was, and what answered it. Each novel stands alone;
                read in order, the entity&apos;s biography is the through-line.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link
                  href="/schemas/neuromancer"
                  className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 transition-all group"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                    Book One &bull; 1984
                  </div>
                  <h3 className="font-serif font-bold text-base text-white group-hover:text-cyan-300 transition-colors mt-1">
                    Neuromancer
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Case, Molly, and the Straylight run that fused Wintermute and Neuromancer.
                  </p>
                </Link>
                <Link
                  href="/schemas/count-zero"
                  className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 transition-all group"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                    Book Two &bull; 1986
                  </div>
                  <h3 className="font-serif font-bold text-base text-white group-hover:text-amber-300 transition-colors mt-1">
                    Count Zero
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    The fragmented entity, the loa, and the Mitchell biochip.
                  </p>
                </Link>
                <div className="p-4 rounded-xl bg-fuchsia-950/30 border border-fuchsia-500/50">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-fuchsia-400">
                    Book Three &bull; 1988 &bull; You are here
                  </div>
                  <h3 className="font-serif font-bold text-base text-white mt-1">
                    Mona Lisa Overdrive
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    The double, the aleph, and contact from the far side of the matrix.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'registers' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white">Eight Analytical Registers</h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-3xl">
                Every annotation is filed under one of eight registers, so the same passage can be read
                as media theory, theology, or street slang. The set keeps the trilogy&apos;s spine —
                cyberspace, zaibatsu power, the modified body, Sprawl argot, the loa — and adds the
                three this novel brings with it: the AI pantheon, simstim celebrity, and the aleph.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REGISTERS.map((reg) => {
                const Icon = REGISTER_ICONS[reg.id] || Sparkles;
                return (
                  <div
                    key={reg.id}
                    className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-fuchsia-500/40 transition-all space-y-3 shadow-md group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-700 flex items-center justify-center text-fuchsia-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base text-white group-hover:text-fuchsia-300 transition-colors">
                          {reg.name}
                        </h3>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                          {reg.category} &bull; {reg.id}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{reg.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'chapters' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white">The 45 Chapters</h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Chapter titles as catalogued in the Open Library table of contents for the work
                (OL27253W) — note &ldquo;Winter Journey&rdquo; and &ldquo;The Factory War&rdquo; each
                occurring twice, a rhythm of return the novel is built on. Each chapter is one
                &ldquo;page&rdquo; in the reader, so its number is the first half of every citation.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CHAPTERS.map((title, idx) => {
                const number = idx + 1;
                const repeated =
                  CHAPTERS.indexOf(title) !== idx || CHAPTERS.lastIndexOf(title) !== idx;
                return (
                  <Link
                    key={number}
                    href={`/reader?work=mona-lisa-overdrive&page=${number}`}
                    className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-fuchsia-500/50 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-sm text-white group-hover:text-fuchsia-300 transition-colors">
                        {title}
                      </h3>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 shrink-0">
                        {String(number).padStart(3, '0')}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      Chapter {number}
                      {repeated ? ' (title recurs)' : ''} &bull; cite as{' '}
                      <code className="text-fuchsia-300 font-mono">
                        {String(number).padStart(3, '0')}.LL
                      </code>
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'indexing' && (
          <div className="space-y-8 max-w-4xl">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white">Indexing Design: chapter.line</h2>
              <p className="text-slate-300 text-sm leading-relaxed mt-2">
                <em>Mona Lisa Overdrive</em> (1988) is in copyright, and its many editions paginate
                differently, so — as with the <em>Inferno</em>&apos;s canto.line — annotations cite
                the novel&apos;s own coordinates: the chapter (1–45) and the line within that chapter.
                Coordinate <code className="text-fuchsia-300 font-mono">001.01</code> is the opening
                line of chapter 1, &ldquo;The Smoke&rdquo;;{' '}
                <code className="text-fuchsia-300 font-mono">045.01</code> opens the final chapter,
                &ldquo;Smooth Stone Beyond&rdquo;. There is no canonical edition and no reference file
                hash for this work: chapter and line are stable across printings in a way page numbers
                never are, and the annotation layer stores coordinates and glosses only — never the
                text itself.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
              <h3 className="font-serif font-bold text-lg text-white flex items-center space-x-2">
                <Download className="w-5 h-5 text-fuchsia-400" />
                <span>Bring Your Own EPUB</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Because the novel is in copyright, this site cannot supply the text. You supply it: a
                legally obtained EPUB of <em>Mona Lisa Overdrive</em> that you already own, parsed
                locally in your browser and never uploaded. Commercial EPUBs are usually sold with
                DRM (Adobe, Kindle, Kobo, Apple Books), and a DRM-locked file will not open in the
                reader — you need a DRM-free EPUB, such as one from a publisher or retailer that
                sells without DRM, or a personal backup you are entitled to make. This site does not
                remove DRM and cannot help you obtain the book.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300">
                <li>
                  Locate your own DRM-free EPUB of <em>Mona Lisa Overdrive</em> on your device.
                </li>
                <li>
                  Open the{' '}
                  <Link
                    href="/reader?work=mona-lisa-overdrive&page=1"
                    className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2"
                  >
                    Mona Lisa Overdrive reader
                  </Link>{' '}
                  and choose the file in the EPUB file picker.
                </li>
                <li>
                  The reader splits your copy into its 45 chapters and aligns annotations by
                  chapter.line; no account, upload, or canonical edition is involved. If your
                  edition&apos;s chapter headings differ slightly, the chapter count is what matters.
                </li>
              </ol>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
              <h3 className="font-serif font-bold text-lg text-white">Sources &amp; Credits</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Chapter titles verified against the table of contents catalogued at{' '}
                <a
                  href="https://openlibrary.org/works/OL27253W/Mona_Lisa_Overdrive?mode=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 inline-flex items-center space-x-1"
                >
                  <span>Open Library (OL27253W)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                . The prose on this page is original to WinnegansFake;{' '}
                <em>Mona Lisa Overdrive</em> is William Gibson&apos;s (1988) and remains in
                copyright, so no book text is reproduced beyond short famous phrases and chapter
                titles. Annotations are distributed under CC BY-SA 4.0. Hero artwork is supplied with
                the site assets.
              </p>
            </div>
          </div>
        )}

        {/* Footer cross-links */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/library"
            className="inline-flex items-center space-x-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Library className="w-4 h-4" />
            <span>Back to the Works Library</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/schemas/neuromancer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition-all"
            >
              <span>&larr; Neuromancer</span>
            </Link>
            <Link
              href="/schemas/count-zero"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition-all"
            >
              <span>&larr; Count Zero</span>
            </Link>
            <Link
              href="/reader?work=mona-lisa-overdrive&page=1"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-medium text-sm transition-all shadow-lg shadow-fuchsia-950/40"
            >
              <BookOpen className="w-4 h-4" />
              <span>Open Chapter 1 in the Reader</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
