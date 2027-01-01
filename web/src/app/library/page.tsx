import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Library,
  Compass,
  Layers,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Globe,
  Clock,
  MapPin,
  FileCode,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  BarChart3,
  Terminal,
  Cpu,
  Zap,
  RotateCw,
  Flame,
} from 'lucide-react';
import { getAllWorks, getAllSeries, getWork, FINNEGANS_WAKE, ULYSSES, NEUROMANCER, INFERNO, COUNT_ZERO, MONA_LISA_OVERDRIVE } from '@/lib/constants';

export const metadata = {
  title: 'Library Catalog | WinnegansFake Universal Digital Humanities',
  description: 'Explore the complete library of literary works, schemas, and analytical annotations hosted on the WinnegansFake platform.',
};

export default function LibraryPage() {
  const registeredWorks = getAllWorks();

  const roadmapWorks = [
    {
      id: 'divina-commedia',
      title: 'Divina Commedia',
      author: 'Dante Alighieri',
      year: 'c. 1308–1320',
      structure: 'All three canticles live (34+33+33 cantos, Longfellow)',
      status: 'Complete — Live',
      description: 'The monumental medieval journey through Hell, Purgatory, and Paradise, structured around the four senses of scriptural exegesis and Ptolemaic-Aristotelian cosmology.',
      registers: ['Fourfold Allegory', 'Florentine Topography & Guelf Politics', 'Thomistic Theology', 'Terza Rima Metrics'],
      accentColor: 'rose',
      borderClass: 'border-rose-500/30 hover:border-rose-500/60',
      badgeClass: 'bg-rose-950/60 text-rose-300 border-rose-500/40',
    },
    {
      id: 'the-waste-land',
      title: 'The Waste Land',
      author: 'T.S. Eliot',
      year: '1922',
      structure: '5 Sections, 434 printed lines (US PD; UK/EU © to end-2035)',
      status: 'Live',
      description: 'High modernist montage combining the Grail legend of the Fisher King, Baudelaire\'s Paris, Dante\'s Limbo, and the Sanskrit thunder of the Brihadaranyaka Upanishad.',
      registers: ['Grail & Golden Bough Myth', 'London Topography & The City', 'Sanskrit & Buddhist Exegesis', 'Wagnerian Allusion'],
      accentColor: 'amber',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      badgeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
    },
    {
      id: 'tristram-shandy',
      title: 'The Life and Opinions of Tristram Shandy, Gentleman',
      author: 'Laurence Sterne',
      year: '1759–1767',
      structure: '9 Volumes, 58 chapter-group units',
      status: 'Live — v5.0.0',
      description: 'The great eighteenth-century anti-novel of digression, Locke\'s association of ideas, black pages, marbled inserts, and playful disruption of chronological narrative.',
      registers: ['Lockean Association of Ideas', 'Typographic & Visual Metafiction', 'Military Topography (Uncle Toby)', 'Satirical Erudition'],
      accentColor: 'teal',
      borderClass: 'border-teal-500/30 hover:border-teal-500/60',
      badgeClass: 'bg-teal-950/60 text-teal-300 border-teal-500/40',
    },
    {
      id: 'recherche',
      title: 'À la recherche du temps perdu',
      author: 'Marcel Proust',
      year: '1913–1927',
      structure: '7 Volumes (Combray through Le Temps retrouvé)',
      status: 'In Planning',
      description: 'The pinnacle of French modernism: involuntary memory, the madeleine, the Vinteuil sonata, and the exhaustive aesthetic recovery of Parisian and Balbec life.',
      registers: ['Involuntary Memory & Sensation', 'Bergsonian Duration', 'Combray & Parisian Geography', 'Musical & Painterly Motifs'],
      accentColor: 'sky',
      borderClass: 'border-sky-500/30 hover:border-sky-500/60',
      badgeClass: 'bg-sky-950/60 text-sky-300 border-sky-500/40',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Contextual Sub-Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Link
              href="/library"
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
            >
              <Library className="w-3.5 h-3.5" />
              <span>Works Catalog</span>
            </Link>
            <Link
              href="/library/coverage"
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
              <span>Coverage Heatmap</span>
            </Link>
            <Link
              href="/schemas"
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-sky-400" />
              <span>Critical Schemata</span>
            </Link>
            <Link
              href="/dissertations"
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
              <span>Dissertations</span>
            </Link>
          </div>
          <Link
            href="/reader"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-emerald-400 hover:text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 hover:bg-emerald-950/70 transition-colors ml-auto"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Launch Reader &rarr;</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="border-b border-slate-800 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/20 border border-indigo-500/30">
                  <Library className="w-8 h-8 text-indigo-400" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">
                    Universal Digital Humanities Repository
                  </span>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white">
                    The Literary Library
                  </h1>
                </div>
              </div>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                WinnegansFake provides an extensible, zero-copyright architecture for encyclopedic literature.
                By mapping multi-layered critical glosses, historical topography, and analytical registers directly
                to canonical page coordinates (<code className="text-emerald-400 font-mono text-sm">PPP.LL</code>),
                the platform turns any complex literary text into an interactive, collaborative research corpus.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/library/coverage"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-sm font-medium transition-colors"
                >
                  <BarChart3 className="w-4 h-4 text-amber-400" />
                  <span>Annotation Coverage Heatmap</span>
                </Link>
                <Link
                  href="/schemas/ulysses"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-300 hover:bg-sky-500/20 text-sm font-medium transition-colors"
                >
                  <Compass className="w-4 h-4 text-sky-400" />
                  <span>Ulysses Linati & Gilbert Schema</span>
                </Link>
                <Link
                  href="/schemas/neuromancer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 text-sm font-medium transition-colors"
                >
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Neuromancer Matrix Dossier</span>
                </Link>
                <Link
                  href="/schemas/inferno"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 text-sm font-medium transition-colors"
                >
                  <Flame className="w-4 h-4 text-red-400" />
                  <span>Inferno Dossier & Doré Plates</span>
                </Link>
                <Link
                  href="/schemas/count-zero"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300 hover:bg-fuchsia-500/20 text-sm font-medium transition-colors"
                >
                  <Terminal className="w-4 h-4 text-fuchsia-400" />
                  <span>Count Zero Loa & Boxes Dossier</span>
                </Link>
                <Link
                  href="/schemas/mona-lisa-overdrive"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-300 hover:bg-violet-500/20 text-sm font-medium transition-colors"
                >
                  <Terminal className="w-4 h-4 text-violet-400" />
                  <span>Mona Lisa Overdrive Aleph Dossier</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
                <img
                  src="/images/library-hero.jpg"
                  alt="Universal Digital Humanities Library with floating manuscripts"
                  className="w-full h-64 lg:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span className="px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700 backdrop-blur-sm">
                    Decoupled Coordinate Corpus
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 backdrop-blur-sm">
                    {registeredWorks.length} Active Editions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Series grouping: reading-order volumes */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-serif font-bold text-white flex items-center space-x-2">
              <span>Series</span>
              <span className="bg-indigo-950/80 text-indigo-300 border border-indigo-500/40 text-xs px-2.5 py-0.5 rounded-full font-mono">
                {getAllSeries().length} series
              </span>
            </h2>
            <p className="text-sm text-slate-400">
              Volumes in reading order — the reader carries prev/next-volume navigation within each series.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {getAllSeries().map((series) => (
              <div key={series.id} className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
                <div>
                  <h3 className="font-serif font-bold text-lg text-white">{series.title}</h3>
                  <p className="text-xs text-slate-400">{series.author} — {series.description}</p>
                </div>
                <ol className="space-y-1.5">
                  {series.workIds.map((workId, i) => {
                    const w = getWork(workId);
                    return (
                      <li key={workId} className="flex items-center justify-between gap-2 text-sm">
                        <span className="text-slate-300">
                          <span className="font-mono text-[11px] text-slate-500 mr-2">{i + 1}.</span>
                          {w.title} <span className="text-slate-500 text-xs">({w.year})</span>
                        </span>
                        <span className="flex items-center gap-2 text-[11px] font-mono shrink-0">
                          <Link href={`/schemas/${w.id}`} className="text-amber-400 hover:underline">Dossier</Link>
                          <Link href={`/reader?work=${w.id}&page=${w.startPage}`} className="text-emerald-400 hover:underline">Read &rarr;</Link>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Active Collections Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-serif font-bold text-white flex items-center space-x-2">
                <span>Active Editions</span>
                <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-xs px-2.5 py-0.5 rounded-full font-mono">
                  {registeredWorks.length} Ready
                </span>
              </h2>
              <p className="text-sm text-slate-400">
                Works currently available in the interactive reader with registered schemas and line-coordinate glosses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Finnegans Wake Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-emerald-500/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-emerald-950/20 group hover:border-emerald-500/70 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Card Artwork Banner */}
              <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden relative">
                <img
                  src="/images/finnegans-wake-hero.jpg"
                  alt="Finnegans Wake - Dublin Bay and Howth Head nocturnal cosmogram"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
                  FW 003.01–628.16
                </div>
              </div>
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                        Master Edition
                      </span>
                      <span className="bg-amber-950/80 text-amber-300 border border-amber-500/40 text-[11px] px-2 py-0.5 rounded-full font-mono">
                        Protected (U.S. 2035)
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif font-black text-white group-hover:text-emerald-300 transition-colors">
                      Finnegans Wake
                    </h3>
                    <p className="text-slate-400 text-sm">James Joyce (1939, Faber & Faber / Viking)</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-serif font-black text-xl">
                    FW
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  Joyce&apos;s revolutionary nocturnal epic of cyclical history and universal dreaming,
                  orchestrated across Giambattista Vico&apos;s four ages, Giordano Bruno&apos;s polarity,
                  and multilingual portmanteaus drawing from over 60 global languages.
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Structure</span>
                    <span className="font-semibold text-slate-200">4 Books, 17 Ch.</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Pagination</span>
                    <span className="font-semibold text-slate-200">628 Pages</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Citation</span>
                    <span className="font-mono text-emerald-400">FW 003.01</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Status</span>
                    <span className="font-semibold text-emerald-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>630 Pages</span>
                    </span>
                  </div>
                </div>

                {/* Registers preview */}
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-medium">
                    10 Analytical Registers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {FINNEGANS_WAKE.registers.slice(0, 5).map((reg) => (
                      <span
                        key={reg.id}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {reg.name.split(' ')[0]} {reg.name.split(' ')[1] || ''}
                      </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">
                      +5 more
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-1.5 flex-wrap gap-1">
                  <Link
                    href="/sigla"
                    className="inline-flex items-center space-x-1 px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 font-medium text-xs transition-colors border border-rose-500/30"
                    title="Sigla Constellation Graph"
                  >
                    <Sparkles className="w-3 h-3 text-rose-400" />
                    <span>Sigla</span>
                  </Link>
                  <Link
                    href="/vico"
                    className="inline-flex items-center space-x-1 px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 font-medium text-xs transition-colors border border-emerald-500/30"
                    title="Viconian Cycles Wheel"
                  >
                    <RotateCw className="w-3 h-3 text-emerald-400" />
                    <span>Vico</span>
                  </Link>
                  <Link
                    href="/thunders"
                    className="inline-flex items-center space-x-1 px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-medium text-xs transition-colors border border-amber-500/30"
                    title="10 Thunderwords Laboratory"
                  >
                    <Zap className="w-3 h-3 text-amber-400" />
                    <span>Thunders</span>
                  </Link>
                </div>
                <Link
                  href="/reader?work=finnegans-wake&page=3"
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-all shadow-lg shadow-emerald-950/40 hover:scale-[1.02]"
                >
                  <span>Open Reader</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Ulysses Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-indigo-500/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-indigo-950/20 group hover:border-indigo-500/70 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Card Artwork Banner */}
              <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden relative">
                <img
                  src="/images/ulysses-hero.jpg"
                  alt="Ulysses - Sandycove Martello Tower overlooking Dublin Bay"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
                  U 001.01–732.36
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold">
                        Modernist Masterpiece
                      </span>
                      <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-[11px] px-2 py-0.5 rounded-full font-mono">
                        Public Domain (1922)
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif font-black text-white group-hover:text-indigo-300 transition-colors">
                      Ulysses
                    </h3>
                    <p className="text-slate-400 text-sm">James Joyce (1922, Shakespeare & Co.)</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-950/80 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-serif font-black text-xl">
                    U
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  Chronicling Leopold Bloom&apos;s Dublin day on June 16, 1904. Each of the 18 episodes
                  operates with a distinct Homeric parallel, organ of the body, art, color, symbol,
                  and revolutionary narrative technique (from stream of consciousness to gigantism).
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Structure</span>
                    <span className="font-semibold text-slate-200">3 Parts, 18 Ep.</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Pagination</span>
                    <span className="font-semibold text-slate-200">732 Pages</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Citation</span>
                    <span className="font-mono text-indigo-400">U 001.01</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Schemas</span>
                    <span className="font-semibold text-indigo-400">Gilbert & Linati</span>
                  </div>
                </div>

                {/* Registers preview */}
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-medium">
                    Gilbert-Linati Schemas & Registers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ULYSSES.registers.slice(0, 5).map((reg) => (
                      <span
                        key={reg.id}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {reg.name.split(' ')[0]} {reg.name.split(' ')[1] || ''}
                      </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-indigo-950/40 text-indigo-400 border border-indigo-500/20">
                      +5 more
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <span>Public Domain</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    href="/schemas/ulysses"
                    className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 font-medium text-xs transition-colors border border-indigo-500/30"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Schema</span>
                  </Link>
                  <Link
                    href="/reader?work=ulysses&page=1"
                    className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-950/40 hover:scale-[1.02]"
                  >
                    <span>Open Reader</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Neuromancer Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-cyan-500/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-cyan-950/20 group hover:border-cyan-500/70 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Card Artwork Banner */}
              <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden relative">
                <img
                  src="/images/neuromancer-hero.jpg"
                  alt="Neuromancer - Chiba City Ninsei neon rain and cyberspace matrix"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
                  NM 003.01–290.30
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                        Cyberpunk Milestone
                      </span>
                      <span className="bg-amber-950/80 text-amber-300 border border-amber-500/40 text-[11px] px-2 py-0.5 rounded-full font-mono">
                        Protected (© 1984)
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif font-black text-white group-hover:text-cyan-300 transition-colors">
                      Neuromancer
                    </h3>
                    <p className="text-slate-400 text-sm">William Gibson (1984, Ace Books)</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-serif font-black text-xl">
                    NM
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  William Gibson&apos;s Hugo, Nebula, and Philip K. Dick Award-winning masterpiece that coined
                  cyberspace, explored console cowboys, black-clinic implants, and tracked the emergence of
                  the super-AI Wintermute and Neuromancer in high orbit.
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Structure</span>
                    <span className="font-semibold text-slate-200">4 Parts, 24 Ch.</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Pagination</span>
                    <span className="font-semibold text-slate-200">290 Pages</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Citation</span>
                    <span className="font-mono text-cyan-400">NM 003.01</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Status</span>
                    <span className="font-semibold text-cyan-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>37 P. / 93 Notes</span>
                    </span>
                  </div>
                </div>

                {/* Registers preview */}
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-medium">
                    7 Cyberpunk Matrix Registers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {NEUROMANCER.registers.slice(0, 5).map((reg) => (
                      <span
                        key={reg.id}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {reg.name.split(' ')[0]} {reg.name.split(' ')[1] || ''}
                      </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-cyan-950/40 text-cyan-400 border border-cyan-500/20">
                      +2 more
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>Zero-Copyright</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    href="/schemas/neuromancer"
                    className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-medium text-xs transition-colors border border-cyan-500/30"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Dossier</span>
                  </Link>
                  <Link
                    href="/reader?work=neuromancer&page=3"
                    className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition-all shadow-lg shadow-cyan-950/40 hover:scale-[1.02]"
                  >
                    <span>Open Reader</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Inferno Card — hero engraving: Gustave Doré (1832–1883), Plate 8,
                Canto III, the Gate of Hell (1861), public domain via Wikimedia Commons */}
            <div className="rounded-2xl bg-slate-900/80 border border-red-500/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-red-950/20 group hover:border-red-500/70 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Card Artwork Banner */}
              <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden relative">
                <img
                  src="/images/inferno-hero.jpg"
                  alt="Dante's Inferno - Doré engraving of Dante and Virgil before the Gate of Hell"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-red-950/80 border border-red-500/40 text-red-300 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
                  Inf. I.1–XXXIV.139
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-red-400 font-semibold">
                        Medieval Epic
                      </span>
                      <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-[11px] px-2 py-0.5 rounded-full font-mono">
                        Public Domain (1867)
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif font-black text-white group-hover:text-red-300 transition-colors">
                      Dante&apos;s Inferno
                    </h3>
                    <p className="text-slate-400 text-sm">Dante Alighieri (c. 1314), trans. Longfellow (1867)</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-red-950/80 border border-red-500/30 flex items-center justify-center text-red-400 font-serif font-black text-xl">
                    Inf.
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  The first canticle of the <em>Divine Comedy</em>: Virgil guides the pilgrim down
                  through the nine circles, from the dark wood and the gate of &ldquo;All hope
                  abandon&rdquo; to Lucifer frozen at the centre of the earth — indexed by canto and
                  line, exactly as scholarship cites it.
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Structure</span>
                    <span className="font-semibold text-slate-200">34 Cantos</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Lines</span>
                    <span className="font-semibold text-slate-200">4,720</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Citation</span>
                    <span className="font-mono text-red-400">Inf. 3.9</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Status</span>
                    <span className="font-semibold text-red-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>204 Notes</span>
                    </span>
                  </div>
                </div>

                {/* Registers preview */}
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-medium">
                    8 Infernal Registers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {INFERNO.registers.slice(0, 5).map((reg) => (
                      <span
                        key={reg.id}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {reg.name.split(' ')[0]} {reg.name.split(' ')[1] || ''}
                      </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-red-950/40 text-red-400 border border-red-500/20">
                      +3 more
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <span>Public Domain · Doré 1861</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    href="/schemas/inferno"
                    className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-red-300 font-medium text-xs transition-colors border border-red-500/30"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Dossier</span>
                  </Link>
                  <Link
                    href="/reader?work=inferno&page=1"
                    className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium text-sm transition-all shadow-lg shadow-red-950/40 hover:scale-[1.02]"
                  >
                    <span>Open Reader</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Count Zero Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-fuchsia-500/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-fuchsia-950/20 group hover:border-fuchsia-500/70 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Card Artwork Banner */}
              <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden relative">
                <img
                  src="/images/count-zero-hero.jpg"
                  alt="Count Zero - loa-haunted cyberspace, art boxes, and the Sprawl"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-fuchsia-950/80 border border-fuchsia-500/40 text-fuchsia-300 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
                  CZ 1.1–36.91
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-fuchsia-400 font-semibold">
                        Sprawl Trilogy II
                      </span>
                      <span className="bg-amber-950/80 text-amber-300 border border-amber-500/40 text-[11px] px-2 py-0.5 rounded-full font-mono">
                        Protected (© 1986)
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif font-black text-white group-hover:text-fuchsia-300 transition-colors">
                      Count Zero
                    </h3>
                    <p className="text-slate-400 text-sm">William Gibson (1986)</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-fuchsia-950/80 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400 font-serif font-black text-xl">
                    CZ
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  Seven years after <em>Neuromancer</em>, something in the matrix has become gods: the loa ride the deckers, a failed console cowboy is resurrected by a miracle, an art dealer hunts the maker of impossible boxes, and an extraction man runs a corporate defection that is really a kidnapping.
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Structure</span>
                    <span className="font-semibold text-slate-200">36 Titled Chapters</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Indexing</span>
                    <span className="font-semibold text-slate-200">Chapter = Page</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Citation</span>
                    <span className="font-mono text-fuchsia-400">CZ 3.9</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Status</span>
                    <span className="font-semibold text-fuchsia-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>360 Notes</span>
                    </span>
                  </div>
                </div>

                {/* Registers preview */}
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-medium">
                    8 Sprawl Registers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {COUNT_ZERO.registers.slice(0, 5).map((reg) => (
                      <span
                        key={reg.id}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {reg.name.split(' ')[0]} {reg.name.split(' ')[1] || ''}
                      </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-fuchsia-950/40 text-fuchsia-400 border border-fuchsia-500/20">
                      +3 more
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-fuchsia-400" />
                  <span>Zero-Copyright · Bring Your Own EPUB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    href="/schemas/count-zero"
                    className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-fuchsia-300 font-medium text-xs transition-colors border border-fuchsia-500/30"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Dossier</span>
                  </Link>
                  <Link
                    href="/reader?work=count-zero&page=1"
                    className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-medium text-sm transition-all shadow-lg shadow-fuchsia-950/40 hover:scale-[1.02]"
                  >
                    <span>Open Reader</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Mona Lisa Overdrive Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-violet-500/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-violet-950/20 group hover:border-violet-500/70 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Card Artwork Banner */}
              <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden relative">
                <img
                  src="/images/mona-lisa-overdrive-hero.jpg"
                  alt="Mona Lisa Overdrive - simstim celebrity, London Smoke, and the aleph"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-violet-950/80 border border-violet-500/40 text-violet-300 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
                  MLO 1.1–45.91
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold">
                        Sprawl Trilogy III
                      </span>
                      <span className="bg-amber-950/80 text-amber-300 border border-amber-500/40 text-[11px] px-2 py-0.5 rounded-full font-mono">
                        Protected (© 1988)
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif font-black text-white group-hover:text-violet-300 transition-colors">
                      Mona Lisa Overdrive
                    </h3>
                    <p className="text-slate-400 text-sm">William Gibson (1988)</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-violet-950/80 border border-violet-500/30 flex items-center justify-center text-violet-400 font-serif font-black text-xl">
                    MLO
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  The trilogy closes in the Smoke of London and the Dog Solitude of the Sprawl: a simstim star, her surgically remade double, a yakuza daughter with a ghost companion, and the aleph where the loa and the AI pantheon finally converge.
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Structure</span>
                    <span className="font-semibold text-slate-200">45 Titled Chapters</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Indexing</span>
                    <span className="font-semibold text-slate-200">Chapter = Page</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Citation</span>
                    <span className="font-mono text-violet-400">MLO 1.1</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                    <span className="text-slate-500 block">Status</span>
                    <span className="font-semibold text-violet-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>450 Notes</span>
                    </span>
                  </div>
                </div>

                {/* Registers preview */}
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-medium">
                    8 Sprawl Registers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {MONA_LISA_OVERDRIVE.registers.slice(0, 5).map((reg) => (
                      <span
                        key={reg.id}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {reg.name.split(' ')[0]} {reg.name.split(' ')[1] || ''}
                      </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-violet-950/40 text-violet-400 border border-violet-500/20">
                      +3 more
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-violet-400" />
                  <span>Zero-Copyright · Bring Your Own EPUB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    href="/schemas/mona-lisa-overdrive"
                    className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-violet-300 font-medium text-xs transition-colors border border-violet-500/30"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Dossier</span>
                  </Link>
                  <Link
                    href="/reader?work=mona-lisa-overdrive&page=1"
                    className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-medium text-sm transition-all shadow-lg shadow-violet-950/40 hover:scale-[1.02]"
                  >
                    <span>Open Reader</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
            {/* v4.0.0 works — data-driven cards for the 18 additions */}
            {registeredWorks.slice(6).map((w) => (
              <div key={w.id} className="rounded-2xl bg-slate-900/80 border border-slate-700/60 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl group hover:border-amber-500/50 transition-all">
                <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/${w.id}-hero.jpg`} alt={`${w.title} dossier artwork`} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-600 text-slate-200 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
                    {w.shortTitle} {w.startPage}.1–{w.totalPages}.LL
                  </div>
                </div>
                <div className="space-y-5 relative z-10">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">{w.divisionType} = page unit</span>
                      <span className="bg-slate-800 text-slate-300 border border-slate-600 text-[11px] px-2 py-0.5 rounded-full font-mono">
                        {w.isPublicDomain ? 'Public Domain' : w.id === 'waste-land' ? 'US PD · UK/EU © to end-2035' : `Protected (© ${w.year})`}
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif font-black text-white group-hover:text-amber-300 transition-colors">{w.title}</h3>
                    <p className="text-slate-400 text-sm">{w.author} ({w.year})</p>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{w.description}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800"><span className="text-slate-500 block">Structure</span><span className="font-semibold text-slate-200">{w.divisions.length} {w.divisionType}s</span></div>
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800"><span className="text-slate-500 block">Indexing</span><span className="font-semibold text-slate-200">{w.divisionType}.line</span></div>
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800"><span className="text-slate-500 block">Citation</span><span className="font-mono text-amber-400">{w.citationFormat.replace('{page}', '001').replace('{line}', '01')}</span></div>
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800"><span className="text-slate-500 block">EPUB</span><span className="font-semibold text-slate-200">{w.epubSha256 ? 'Gutenberg pin' : 'Bring your own'}</span></div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-2 font-medium">{w.registers.length} Analytical Registers:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {w.registers.slice(0, 5).map((reg) => (
                        <span key={reg.id} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60">{reg.name}</span>
                      ))}
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-amber-950/40 text-amber-400 border border-amber-500/20">+{w.registers.length - 5} more</span>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>{w.epubSha256 ? 'Zero-Copyright · Checksum Pin' : 'Zero-Copyright · Bring Your Own EPUB'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Link href={`/schemas/${w.id}`} className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-medium text-xs transition-colors border border-amber-500/30">
                      <Terminal className="w-3.5 h-3.5" /><span>Dossier</span>
                    </Link>
                    <Link href={`/reader?work=${w.id}&page=${w.startPage}`} className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all shadow-lg hover:scale-[1.02]">
                      <span>Open Reader</span><ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Curatorial Roadmap Shelf */}
        <section className="space-y-6 pt-6">
          <div className="border-t border-slate-800/80 pt-10">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-serif font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Curatorial Roadmap: Upcoming Classical & Modernist Works</span>
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-3xl">
              The coordinate-indexed apparatus developed for Joyce easily scales to the great encyclopedic
              and polyphonic texts of world literature. Below are the registered schema blueprints scheduled
              for community curation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmapWorks.map((work) => (
              <div
                key={work.id}
                className={`rounded-xl bg-slate-900/60 border ${work.borderClass} p-6 space-y-4 transition-all hover:bg-slate-900/90`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${work.badgeClass}`}>
                        {work.status}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{work.year}</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-white">{work.title}</h3>
                    <p className="text-xs text-slate-400">{work.author}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {work.description}
                </p>

                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs">
                  <span className="text-slate-500 block mb-1">Structure:</span>
                  <span className="font-semibold text-slate-200">{work.structure}</span>
                </div>

                <div>
                  <span className="text-[11px] text-slate-400 block mb-1.5 font-medium">
                    Planned Register Layers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {work.registers.map((r, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Universal Architecture Explainer */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 p-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl font-serif font-bold text-white flex items-center space-x-2">
              <Layers className="w-6 h-6 text-emerald-400" />
              <span>Universal Library Architecture</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              How WinnegansFake achieves cross-work scholarly interoperability without legal risk or copyright infringement:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-mono font-bold text-sm">
                01
              </div>
              <h3 className="font-serif font-bold text-white text-base">Standard Coordinate System</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every passage maps to an immutable printed coordinate (<code className="text-emerald-400">PPP.LL</code>).
                For <em>Finnegans Wake</em>, 1939 pagination (pp. 1–628). For <em>Ulysses</em>, 1922 first edition (pp. 1–732). For <em>Neuromancer</em>, Ace 1984 pagination (pp. 3–290). For the <em>Inferno</em>, the poem&apos;s own coordinates: canto.line (<code className="text-red-400">Inf. 3.9</code>). For <em>Count Zero</em> and <em>Mona Lisa Overdrive</em>, chapter.line over their titled chapters (<code className="text-fuchsia-400">CZ 3.9</code>, <code className="text-violet-400">MLO 1.1</code>), with reader-supplied EPUBs and no checksum pin.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-mono font-bold text-sm">
                02
              </div>
              <h3 className="font-serif font-bold text-white text-base">Zero-Copyright Clean Room</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                The repository stores <em>only</em> open-source analytical metadata, glosses, and citations under CC BY-SA 4.0.
                Source EPUBs are rendered dynamically in client memory, cleanly insulating the server from copyright claims.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-mono font-bold text-sm">
                03
              </div>
              <h3 className="font-serif font-bold text-white text-base">Custom Layer Registers</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Each work defines its own domain-specific analytical registers (e.g. Viconian cycles for the Wake, Gilbert/Linati schemas for Ulysses, cyberspace and zaibatsu power for Neuromancer).
              </p>
            </div>
          </div>
        </section>

        {/* Dissertations Library Callout */}
        <section className="rounded-2xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-900 border border-indigo-500/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-indigo-950 border border-indigo-500/40 text-indigo-300 text-xs font-mono">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Secondary Scholarship Catalog</span>
              </span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white">
              Scholarly Dissertations & Monographs Library
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore our separate repository of academic doctoral dissertations, multi-chapter monographs, and genetic criticism treatises on <em>Finnegans Wake</em>, <em>Ulysses</em>, and computational modernism.
            </p>
          </div>
          <Link
            href="/dissertations"
            className="shrink-0 inline-flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-950/50 transition-all"
          >
            <span>Explore Dissertations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
