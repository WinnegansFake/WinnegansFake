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
  Feather,
  Ghost,
  Frame,
  Crosshair,
  Sparkles,
  Download,
  ExternalLink,
  Library,
  ListOrdered,
} from 'lucide-react';

/**
 * Count Zero dossier (Sprawl trilogy, book two).
 *
 * Chapter titles follow the table of contents of the Ace edition
 * catalogued at Open Library (OL13520440M):
 * https://openlibrary.org/books/OL13520440M/Count_Zero
 *
 * Hero artwork: /images/count-zero-hero.jpg (supplied with the site
 * assets; no book text or cover art is reproduced here).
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
    id: 'turner',
    name: 'Turner — The Extraction',
    chapters: 'Opens Ch. 1',
    premise:
      'A corporate mercenary rebuilt after an assassination attempt is hired to walk a defecting Maas Biolabs researcher, Christopher Mitchell, out of Arizona and into the hands of Hosaka.',
    pressure:
      'The defection is a corporate war in miniature: every party wants Mitchell, or the biochip work in his head, and none of them is telling Turner the whole contract. The professional who prides himself on reading a job cold discovers this one was mispriced from the start.',
    figures: 'Turner, Conroy, Christopher Mitchell, and Mitchell\u2019s daughter Angie.',
  },
  {
    id: 'bobby',
    name: 'Bobby Newmark — Count Zero',
    chapters: 'Opens Ch. 3',
    premise:
      'A Barrytown teenager with a cheap deck and a borrowed icebreaker runs software he does not understand, survives an encounter that should have flatlined him, and acquires a street name, a price on his head, and protectors he never asked for.',
    pressure:
      'Bobby is the trilogy\u2019s innocent: the matrix is not a profession to him but a dare. What saves him is not skill but the attention of something in the network that has begun, since the events of Neuromancer, to answer to the names of the loa.',
    figures: 'Bobby Newmark, Beauvoir, Jackie, Lucas, and the Finn, carried over from Neuromancer.',
  },
  {
    id: 'marly',
    name: 'Marly Krushkova — The Boxes',
    chapters: 'Opens Ch. 2',
    premise:
      'A disgraced Paris art dealer is hired by the reclusive magnate Josef Virek to find the anonymous maker of a series of exquisite assemblage boxes, in the manner of Joseph Cornell, that keep surfacing on the market.',
    pressure:
      'The commission is a detective story whose solution is not a person but a place and a process: the boxes are being made somewhere no human artist sits. Marly\u2019s thread is where the novel asks what art means when its maker is a machine dreaming in orbit.',
    figures: 'Marly Krushkova, Josef Virek, Alain, and the boxmaker.',
  },
  {
    id: 'convergence',
    name: 'Convergence — War in the Matrix',
    chapters: 'Chs. 27–36',
    premise:
      'Extraction, icebreaker, and art hunt collapse into one another around the Mitchell biochip and the thing it lets its bearer do: enter cyberspace without a deck, and be entered by it in return.',
    pressure:
      'Seven years after Neuromancer, the fused entity has not stayed fused. It has fragmented into personalities the street reads as gods, and the corporations are fighting a proxy war over the hardware that might let them talk to, or leash, those gods.',
    figures: 'Angie Mitchell at the centre; Turner, Bobby, and Marly drawn into her orbit.',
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
      'The consensual hallucination after the transcendence event: decks, icebreakers, black ICE, and a network whose deep structure now behaves less like infrastructure and more like weather — or like a pantheon.',
  },
  {
    id: 'corporate-zaibatsu-power',
    name: 'Corporate & Zaibatsu Power',
    category: 'Political Economy',
    description:
      'Hosaka, Maas Biolabs, and the great combines as sovereign powers: defections priced like arms deals, research staff treated as transferable assets, and private war conducted through cut-outs and contractors.',
  },
  {
    id: 'body-modification-cybernetics',
    name: 'Body Modification & Cybernetics',
    category: 'Somatic',
    description:
      'Rebuilt bodies, cloned replacement parts, biosoft, and Mitchell\u2019s experimental neural architecture — the meat as a platform that corporations patch, license, and recall.',
  },
  {
    id: 'sprawl-cyberpunk-slang',
    name: 'Sprawl & Cyberpunk Slang',
    category: 'Linguistic',
    description:
      'Gibson\u2019s argot at full stretch: wilson, ice, deck, flatline, the Sprawl itself. Glosses track first uses, borrowings from computing, crime, and the street, and terms the trilogy coins outright.',
  },
  {
    id: 'hardboiled-noir-intertext',
    name: 'Hardboiled & Noir Intertext',
    category: 'Literary',
    description:
      'The Chandler and Hammett machinery under the chrome: the hired man, the client who lies, the dame with a past, the job that is never the job. Turner and Marly both walk plots Raymond Chandler would recognise.',
  },
  {
    id: 'loa-and-vodou',
    name: 'Loa & Vodou',
    category: 'Religious & Mythic',
    description:
      'Legba at the crossroads of the network, and the other loa as the names human beings give to the fragmented AI\u2019s personalities. Vodou supplies the novel\u2019s working theology: possession as interface, the horse ridden by the god.',
  },
  {
    id: 'art-and-boxes',
    name: 'Art & the Boxes',
    category: 'Aesthetic',
    description:
      'Joseph Cornell\u2019s shadow boxes, the anonymous boxmaker, and Virek\u2019s hunger to own the source. The register for the novel\u2019s quiet argument that assemblage — junk arranged until it dreams — is also what the matrix does.',
  },
  {
    id: 'extraction-and-mercenaries',
    name: 'Extraction & Mercenaries',
    category: 'Tactical',
    description:
      'The tradecraft of getting a person out: slamhounds, safehouses, cut-outs, and professionals like Turner who sell competence to whichever zaibatsu is buying, and pay for it in the small print.',
  },
];

const REGISTER_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'cyberspace-matrix': Network,
  'corporate-zaibatsu-power': Building2,
  'body-modification-cybernetics': Zap,
  'sprawl-cyberpunk-slang': MessageSquare,
  'hardboiled-noir-intertext': Feather,
  'loa-and-vodou': Ghost,
  'art-and-boxes': Frame,
  'extraction-and-mercenaries': Crosshair,
};

/**
 * The 36 chapters, in order, per the Open Library table of contents for
 * the Ace edition (OL13520440M). "The Squirrel Wood" genuinely occurs
 * twice, at chapters 17 and 36.
 */
const CHAPTERS: string[] = [
  'Smooth-Running Gun',
  'Marly',
  'Bobby Pulls a Wilson',
  'Clocking In',
  'The Job',
  'Barrytown',
  'The Mall',
  'Paris',
  'Up the Projects',
  'Alain',
  'On Site',
  'Cafe Blanc',
  'With Both Hands',
  'Night Flight',
  'Box',
  'Legba',
  'The Squirrel Wood',
  'Names of the Dead',
  'Hypermart',
  'Orly Flight',
  'Highway Flight',
  "Jammer's",
  'Closer',
  'Run Straight Down',
  'Kasual/Gothick',
  'The Wig',
  'Stations of the Breath',
  'Jaylene Slide',
  'Boxmaker',
  'Hired Man',
  'Voices',
  'Count Zero',
  'Wrack and Whirl',
  "A Chain 'Bout Nine Miles Long",
  'Tally Isham',
  'The Squirrel Wood',
];

export default function CountZeroSchemaPage() {
  const [activeTab, setActiveTab] = useState<'threads' | 'registers' | 'chapters' | 'indexing'>('threads');

  const tabs = [
    { id: 'threads' as const, label: 'Three Threads', icon: Layers },
    { id: 'registers' as const, label: 'Analytical Registers', icon: Sparkles },
    { id: 'chapters' as const, label: '36 Chapters', icon: ListOrdered },
    { id: 'indexing' as const, label: 'Indexing & EPUB', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Banner / Breadcrumb */}
      <div className="border-b border-amber-900/40 bg-gradient-to-r from-slate-950 via-amber-950/20 to-slate-950">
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
            <span className="text-amber-400 font-medium">Count Zero Dossier</span>
          </div>
          <Link
            href="/reader?work=count-zero&page=1"
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-950/80 hover:bg-amber-900/80 text-amber-300 border border-amber-500/40 font-mono text-[11px] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Launch Reader (Chapter 1) &rarr;</span>
          </Link>
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative border-b border-slate-800/80 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-950/50 to-slate-950 pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#f59e0b_1px,transparent_1px),linear-gradient(to_bottom,#f59e0b_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>SPRAWL TRILOGY &bull; BOOK TWO &bull; CYBERPUNK CORPUS DOSSIER</span>
              </div>
              <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
                William Gibson&apos;s{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-400 italic">
                  Count Zero
                </span>{' '}
                (1986)
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Seven years after <em>Neuromancer</em>, the matrix has gods. A mercenary extracting a
                defecting researcher, a Barrytown kid who runs an icebreaker he cannot read, and a Paris
                dealer hunting the maker of impossible boxes: three hardboiled plots braided around the
                discovery that the thing Case set free has broken into personalities, and the street
                calls them loa. Annotations are indexed by chapter and line —{' '}
                <code className="text-amber-300 font-mono text-sm">016.01</code> is the first line of
                chapter 16, &ldquo;Legba&rdquo; — so a gloss lands in the same place whatever edition
                you bring.
              </p>

              {/* Metrics Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-center font-mono pt-2">
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-amber-400 text-xl font-bold">36</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Chapters</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-amber-400 text-xl font-bold">3</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Threads</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-amber-400 text-xl font-bold">8</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Registers</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-amber-400 text-xl font-bold">1986</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Published</div>
                </div>
              </div>
            </div>

            {/* Hero Showcase */}
            <div className="lg:col-span-4">
              <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl group">
                <img
                  src="/images/count-zero-hero.jpg"
                  alt="Dossier artwork for Count Zero: the Sprawl, the matrix, and the loa"
                  className="w-full h-56 lg:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-amber-300">
                  <span className="px-2 py-0.5 rounded bg-slate-900/80 border border-amber-500/40 backdrop-blur-sm">
                    Barrytown &bull; Paris &bull; Arizona
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/40 text-amber-300 backdrop-blur-sm">
                    Legba at the Crossroads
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
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-lg shadow-amber-950/50'
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-400" />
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
            <div className="p-5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs sm:text-sm text-slate-300 space-y-2">
              <div className="flex items-center space-x-2 text-amber-400 font-semibold font-mono text-sm">
                <Ghost className="w-4 h-4" />
                <span>THE STREET FINDS ITS OWN USES FOR THEOLOGY</span>
              </div>
              <p className="leading-relaxed">
                <em>Neuromancer</em> ended with two AIs fused into something that no longer needed us.{' '}
                <em>Count Zero</em> asks what the neighbourhood made of that: the entity fragmented, and
                the fragments acquired names, tempers, and worshippers. Gibson routes the question
                through three genres at once — the extraction thriller, the kid-hacker picaresque, and
                the art-world mystery — and lets them collide over one piece of hardware in one girl&apos;s
                head.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {THREADS.map((thread) => (
                <div
                  key={thread.id}
                  className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 transition-all space-y-3 shadow-md group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif font-bold text-lg text-white group-hover:text-amber-300 transition-colors">
                      {thread.name}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-500/40 shrink-0">
                      {thread.chapters}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{thread.premise}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{thread.pressure}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    <span className="text-amber-400 font-semibold">Figures: </span>
                    {thread.figures}
                  </p>
                </div>
              ))}
            </div>

            {/* Trilogy context */}
            <div>
              <h2 className="font-serif font-bold text-2xl text-white mb-2">The Sprawl Trilogy</h2>
              <p className="text-slate-400 text-xs sm:text-sm mb-6">
                <em>Count Zero</em> is the middle panel: it inherits the matrix <em>Neuromancer</em>{' '}
                made and hands <em>Mona Lisa Overdrive</em> its loa, its biochip, and Angie Mitchell.
                Each novel stands alone; read in order, the entity&apos;s biography is the through-line.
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
                <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/50">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                    Book Two &bull; 1986 &bull; You are here
                  </div>
                  <h3 className="font-serif font-bold text-base text-white mt-1">Count Zero</h3>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    The fragmented entity, the loa, and the Mitchell biochip.
                  </p>
                </div>
                <Link
                  href="/schemas/mona-lisa-overdrive"
                  className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-fuchsia-500/50 transition-all group"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-fuchsia-400">
                    Book Three &bull; 1988
                  </div>
                  <h3 className="font-serif font-bold text-base text-white group-hover:text-fuchsia-300 transition-colors mt-1">
                    Mona Lisa Overdrive
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Eight years on: Angie the simstim star, the aleph, and the shape of the whole.
                  </p>
                </Link>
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
                as tradecraft, theology, art history, or slang. The set deliberately overlaps the{' '}
                <em>Neuromancer</em> registers — cyberspace, zaibatsu power, the modified body, Sprawl
                argot — and adds the four this novel brings with it: noir, the loa, the boxes, and the
                extraction business.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REGISTERS.map((reg) => {
                const Icon = REGISTER_ICONS[reg.id] || Sparkles;
                return (
                  <div
                    key={reg.id}
                    className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 transition-all space-y-3 shadow-md group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-700 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base text-white group-hover:text-amber-300 transition-colors">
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
              <h2 className="font-serif font-bold text-2xl text-white">The 36 Chapters</h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Chapter titles as catalogued in the Open Library table of contents for the Ace edition
                (OL13520440M) — note &ldquo;The Squirrel Wood&rdquo; bookending the novel at chapters
                17 and 36. Each chapter is one &ldquo;page&rdquo; in the reader, so its number is the
                first half of every citation.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CHAPTERS.map((title, idx) => {
                const number = idx + 1;
                return (
                  <Link
                    key={number}
                    href={`/reader?work=count-zero&page=${number}`}
                    className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                        {title}
                      </h3>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 shrink-0">
                        {String(number).padStart(3, '0')}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      Chapter {number} &bull; cite as{' '}
                      <code className="text-amber-300 font-mono">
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
                <em>Count Zero</em> (1986) is in copyright, and its many editions paginate differently,
                so — as with the <em>Inferno</em>&apos;s canto.line — annotations cite the novel&apos;s
                own coordinates: the chapter (1–36) and the line within that chapter. Coordinate{' '}
                <code className="text-amber-300 font-mono">003.01</code> is the opening line of chapter
                3, &ldquo;Bobby Pulls a Wilson&rdquo;;{' '}
                <code className="text-amber-300 font-mono">032.01</code> opens chapter 32, the title
                chapter. There is no canonical edition and no reference file hash for this work:
                chapter and line are stable across printings in a way page numbers never are, and the
                annotation layer stores coordinates and glosses only — never the text itself.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
              <h3 className="font-serif font-bold text-lg text-white flex items-center space-x-2">
                <Download className="w-5 h-5 text-amber-400" />
                <span>Bring Your Own EPUB</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Because the novel is in copyright, this site cannot supply the text. You supply it: a
                legally obtained EPUB of <em>Count Zero</em> that you already own, parsed locally in
                your browser and never uploaded. Commercial EPUBs are usually sold with DRM (Adobe,
                Kindle, Kobo, Apple Books), and a DRM-locked file will not open in the reader — you
                need a DRM-free EPUB, such as one from a publisher or retailer that sells without DRM,
                or a personal backup you are entitled to make. This site does not remove DRM and
                cannot help you obtain the book.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300">
                <li>Locate your own DRM-free EPUB of <em>Count Zero</em> on your device.</li>
                <li>
                  Open the{' '}
                  <Link
                    href="/reader?work=count-zero&page=1"
                    className="text-amber-300 hover:text-amber-200 underline underline-offset-2"
                  >
                    Count Zero reader
                  </Link>{' '}
                  and choose the file in the EPUB file picker.
                </li>
                <li>
                  The reader splits your copy into its 36 chapters and aligns annotations by
                  chapter.line; no account, upload, or canonical edition is involved. If your
                  edition&apos;s chapter headings differ slightly, the chapter count is what matters.
                </li>
              </ol>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
              <h3 className="font-serif font-bold text-lg text-white">Sources &amp; Credits</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Chapter titles verified against the table of contents of the Ace edition catalogued at{' '}
                <a
                  href="https://openlibrary.org/books/OL13520440M/Count_Zero"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 hover:text-amber-200 underline underline-offset-2 inline-flex items-center space-x-1"
                >
                  <span>Open Library (OL13520440M)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                . The prose on this page is original to WinnegansFake; <em>Count Zero</em> is
                William Gibson&apos;s (1986) and remains in copyright, so no book text is reproduced
                beyond short famous phrases and chapter titles. Annotations are distributed under
                CC BY-SA 4.0. Hero artwork is supplied with the site assets.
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
              href="/schemas/mona-lisa-overdrive"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition-all"
            >
              <span>Mona Lisa Overdrive &rarr;</span>
            </Link>
            <Link
              href="/reader?work=count-zero&page=1"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all shadow-lg shadow-amber-950/40"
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
