'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Flame,
  BookOpen,
  ChevronRight,
  Layers,
  MapPin,
  Scale,
  Landmark,
  Sparkles,
  Building2,
  Compass,
  Feather,
  Users,
  Download,
  ExternalLink,
  Library,
  ListOrdered,
} from 'lucide-react';
import { INFERNO, INFERNO_REGISTERS, INFERNO_EPUB_URL } from '@/lib/constants';

/**
 * Dante's Inferno dossier.
 *
 * Imagery: Gustave Doré (1832–1883), engravings for the 1861 Hachette
 * Inferno, public domain, via Wikimedia Commons (resized/compressed
 * locally; originals remain PD):
 *  - /images/inferno-hero.jpg — Plate 8, Canto III, the Gate of Hell
 *    https://commons.wikimedia.org/wiki/File:Gustave_Dor%C3%A9_-_Dante_Alighieri_-_Inferno_-_Plate_8_(Canto_III_-_Abandon_all_hope_ye_who_enter_here).jpg
 *  - /images/inferno-dore-charon.jpg — Plate 10, Canto III, Charon
 *    https://commons.wikimedia.org/wiki/File:Gustave_Dor%C3%A9_-_Dante_Alighieri_-_Inferno_-_Plate_10_(Canto_III_-_Charon_herds_the_sinners_onto_his_boat).jpg
 *  - /images/inferno-dore-francesca.jpg — Plate 15, Canto V, Francesca
 *    https://commons.wikimedia.org/wiki/File:Gustave_Dor%C3%A9_-_Dante_Alighieri_-_Inferno_-_Plate_15_(Canto_V_-_Francesca_di_Rimini).jpg
 *  - /images/inferno-dore-titans.jpg — Plate 65, Canto XXXI, the Titans
 *    https://commons.wikimedia.org/wiki/File:Gustave_Dor%C3%A9_-_Dante_Alighieri_-_Inferno_-_Plate_65_(Canto_XXXI_-_The_Titans).jpg
 */

interface Circle {
  id: string;
  name: string;
  cantos: string;
  sin: string;
  contrapasso: string;
  figures: string;
}

const CIRCLES: Circle[] = [
  {
    id: 'vestibule',
    name: 'Vestibule & Acheron',
    cantos: 'III',
    sin: 'The indifferent, who lived without infamy or praise, and the neutral angels.',
    contrapasso: 'Stung by wasps and hornets, chasing a whirling banner forever; refused by both Heaven and Hell.',
    figures: 'Charon ferries the damned across the Acheron; Celestine V is glimpsed among the shades.',
  },
  {
    id: 'circle-1',
    name: 'First Circle — Limbo',
    cantos: 'IV',
    sin: 'Virtuous pagans and unbaptized infants: no torment, only desire without hope.',
    contrapasso: 'A noble castle and green meadow lit by the light of human reason alone — honour without beatitude.',
    figures: 'Homer, Horace, Ovid, Lucan, Aristotle, Saladin; Virgil himself belongs here.',
  },
  {
    id: 'circle-2',
    name: 'Second Circle — Lust',
    cantos: 'V',
    sin: 'The carnal sinners, who subjected reason to appetite.',
    contrapasso: 'Swept endlessly on a black whirlwind, as in life they were swept by passion. Minos assigns each soul its place, coiling his tail.',
    figures: 'Francesca da Rimini and Paolo Malatesta; Dido, Helen, Paris, Cleopatra.',
  },
  {
    id: 'circle-3',
    name: 'Third Circle — Gluttony',
    cantos: 'VI',
    sin: 'Gluttons, enslaved to the palate.',
    contrapasso: 'Lying in foul slush under eternal cold rain, mauled by the three-headed Cerberus.',
    figures: 'Ciacco, who prophesies Florentine factional strife.',
  },
  {
    id: 'circle-4',
    name: 'Fourth Circle — Avarice & Prodigality',
    cantos: 'VII',
    sin: 'Hoarders and wasters, indistinguishable in death.',
    contrapasso: 'Rolling great weights against each other in two semicircles, crying "Why do you hoard?" and "Why do you waste?"',
    figures: 'Plutus guards the descent; Virgil discourses on Fortune.',
  },
  {
    id: 'circle-5',
    name: 'Fifth Circle — Wrath & Sullenness',
    cantos: 'VII–VIII',
    sin: 'The wrathful above the Styx; the sullen gurgling beneath it.',
    contrapasso: 'Tearing each other in the marsh, or sunk in its mud, unable to speak whole words.',
    figures: 'Phlegyas ferries Dante to the walls of Dis; Filippo Argenti is set upon by the other wrathful.',
  },
  {
    id: 'circle-6',
    name: 'Sixth Circle — Heresy (City of Dis)',
    cantos: 'X–XI',
    sin: 'Heretics who denied the soul’s immortality, above all the Epicureans.',
    contrapasso: 'Entombed in flaming sepulchres, the lids to close forever after the Last Judgment.',
    figures: 'Farinata degli Uberti and Cavalcante de’ Cavalcanti; in XI Virgil maps all of lower Hell.',
  },
  {
    id: 'circle-7',
    name: 'Seventh Circle — Violence',
    cantos: 'XII–XVII',
    sin: 'Violence against neighbours (ring 1), against oneself (ring 2), and against God, nature, and art (ring 3).',
    contrapasso: 'Boiled in the Phlegethon under centaur arrows; knotted into thorny trees torn by Harpies; scorched on burning sand under a rain of fire.',
    figures: 'The Minotaur, Pier della Vigna, Capaneus, Brunetto Latini; Geryon, the beast of fraud, carries them down.',
  },
  {
    id: 'circle-8',
    name: 'Eighth Circle — Fraud (Malebolge)',
    cantos: 'XVIII–XXX',
    sin: 'Simple fraud in ten ditches: panderers, flatterers, simoniacs, diviners, barrators, hypocrites, thieves, evil counsellors, sowers of discord, falsifiers.',
    contrapasso: 'Each bolgia inverts the sin — diviners walk with heads twisted backward, hypocrites wear gilded lead cloaks, thieves are unmade by serpents.',
    figures: 'Jason, Pope Nicholas III, the Malebranche, Ulysses, Guido da Montefeltro, Bertran de Born, Master Adam.',
  },
  {
    id: 'circle-9',
    name: 'Ninth Circle — Treachery (Cocytus)',
    cantos: 'XXXII–XXXIV',
    sin: 'Traitors to kin (Caina), country (Antenora), guests (Ptolomea), and benefactors (Judecca).',
    contrapasso: 'Frozen in the ice of Cocytus, deeper as the betrayal deepens — the cold of love wholly extinguished.',
    figures: 'Count Ugolino and Archbishop Ruggieri; Lucifer at the centre, chewing Judas, Brutus, and Cassius.',
  },
];

const REGISTER_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'infernal-topography': MapPin,
  contrapasso: Scale,
  'classical-mythology': Landmark,
  'theology-scholastic': Sparkles,
  'florentine-politics': Building2,
  'virgil-and-guidance': Compass,
  'vernacular-poetics': Feather,
  'sinners-and-encounters': Users,
};

const DORE_PLATES = [
  {
    src: '/images/inferno-dore-charon.jpg',
    alt: 'Gustave Doré engraving: Charon herding the sinners onto his boat, Inferno Canto III',
    caption: 'Plate 10 — Canto III: Charon herds the sinners onto his boat',
  },
  {
    src: '/images/inferno-dore-francesca.jpg',
    alt: 'Gustave Doré engraving: Francesca da Rimini tells her story, Inferno Canto V',
    caption: 'Plate 15 — Canto V: Francesca da Rimini',
  },
  {
    src: '/images/inferno-dore-titans.jpg',
    alt: 'Gustave Doré engraving: the Titans at the well of Hell, Inferno Canto XXXI',
    caption: 'Plate 65 — Canto XXXI: the Titans',
  },
];

export default function InfernoSchemaPage() {
  const [activeTab, setActiveTab] = useState<'circles' | 'registers' | 'cantos' | 'indexing'>('circles');

  const tabs = [
    { id: 'circles' as const, label: 'The Nine Circles', icon: Layers },
    { id: 'registers' as const, label: 'Analytical Registers', icon: Sparkles },
    { id: 'cantos' as const, label: '34 Cantos', icon: ListOrdered },
    { id: 'indexing' as const, label: 'Indexing & EPUB', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-red-500/30 selection:text-red-200">
      {/* Top Banner / Breadcrumb */}
      <div className="border-b border-red-900/40 bg-gradient-to-r from-slate-950 via-red-950/20 to-slate-950">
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
            <span className="text-red-400 font-medium">Inferno Dossier</span>
          </div>
          <Link
            href="/reader?work=inferno&page=1"
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-red-950/80 hover:bg-red-900/80 text-red-300 border border-red-500/40 font-mono text-[11px] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Launch Reader (Canto I) &rarr;</span>
          </Link>
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative border-b border-slate-800/80 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/20 via-slate-950/50 to-slate-950 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                <Flame className="w-3.5 h-3.5 text-red-400" />
                <span>DIVINA COMMEDIA &bull; FIRST CANTICLE &bull; LONGFELLOW 1867</span>
              </div>
              <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
                Dante Alighieri&apos;s{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-300 to-amber-400 italic">
                  Inferno
                </span>{' '}
                (c. 1308–1314)
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                The descent through the nine circles in Henry Wadsworth Longfellow&apos;s public-domain
                1867 translation — the first complete American <em>Divine Comedy</em>, made in Cambridge
                with the Dante Club. Annotations are indexed by the poem&apos;s own coordinates, canto
                and line, so every gloss cites exactly where scholarship cites:{' '}
                <code className="text-red-300 font-mono text-sm">Inf. III.9</code> is
                &ldquo;All hope abandon, ye who enter in!&rdquo;
              </p>

              {/* Metrics Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-center font-mono pt-2">
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-red-400 text-xl font-bold">34</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Cantos</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-red-400 text-xl font-bold">4,720</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Lines</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-red-400 text-xl font-bold">204</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Annotations</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-red-400 text-xl font-bold">8</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Registers</div>
                </div>
              </div>
            </div>

            {/* Doré Hero Showcase */}
            <div className="lg:col-span-4">
              <div className="relative rounded-2xl overflow-hidden border border-red-500/30 shadow-2xl group">
                <img
                  src="/images/inferno-hero.jpg"
                  alt="Gustave Doré engraving: Dante and Virgil before the Gate of Hell, Inferno Canto III"
                  className="w-full h-56 lg:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-red-300">
                  <span className="px-2 py-0.5 rounded bg-slate-900/80 border border-red-500/40 backdrop-blur-sm">
                    The Gate of Hell &bull; Inf. III
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500/40 text-red-300 backdrop-blur-sm">
                    Doré, 1861
                  </span>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-500 text-center">
                Gustave Doré (1832–1883), engraving for the 1861 <em>Inferno</em>. Public domain, via
                Wikimedia Commons.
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
                      ? 'bg-red-500/20 text-red-300 border border-red-500/50 shadow-lg shadow-red-950/50'
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4 text-red-400" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Areas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'circles' && (
          <div className="space-y-12">
            <div className="p-5 rounded-xl bg-red-950/30 border border-red-500/30 text-xs sm:text-sm text-slate-300 space-y-2">
              <div className="flex items-center space-x-2 text-red-400 font-semibold font-mono text-sm">
                <Scale className="w-4 h-4" />
                <span>CONTRAPASSO: THE POETICS OF DIVINE JUSTICE</span>
              </div>
              <p className="leading-relaxed">
                Hell is a funnel beneath Jerusalem, narrowing as sin grows colder and more deliberate:
                incontinence above the walls of Dis, violence and fraud below, treachery frozen at the
                centre of the earth. Every punishment <em>contrapassa</em> — mirrors or inverts the sin
                it answers, so the topography itself is the moral argument Virgil expounds in Canto XI.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CIRCLES.map((circle) => (
                <div
                  key={circle.id}
                  className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-red-500/40 transition-all space-y-3 shadow-md group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif font-bold text-lg text-white group-hover:text-red-300 transition-colors">
                      {circle.name}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950/60 text-red-300 border border-red-500/40 shrink-0">
                      Canto {circle.cantos}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{circle.sin}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <span className="text-red-400 font-semibold">Contrapasso: </span>
                    {circle.contrapasso}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">{circle.figures}</p>
                </div>
              ))}
            </div>

            {/* Doré Plates */}
            <div>
              <h2 className="font-serif font-bold text-2xl text-white mb-2">The Doré Plates</h2>
              <p className="text-slate-400 text-xs sm:text-sm mb-6">
                Gustave Doré&apos;s 1861 engravings fixed the visual imagination of Hell for a century
                and a half. Three plates from the descent:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {DORE_PLATES.map((plate) => (
                  <figure
                    key={plate.src}
                    className="rounded-xl overflow-hidden bg-slate-900/70 border border-slate-800 hover:border-red-500/40 transition-all group"
                  >
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <figcaption className="p-3 text-[11px] font-mono text-slate-400">
                      {plate.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                Engravings by Gustave Doré (1832–1883) for the 1861 Hachette edition; public domain,
                sourced from Wikimedia Commons.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'registers' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white">Eight Analytical Registers</h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-3xl">
                Every one of the 204 annotations is filed under one of eight registers, so the same
                passage can be read as topography, theology, Florentine politics, or poetics. Coverage
                spans all 34 cantos — six glosses per canto on average, from the dark wood of Canto I
                to the re-emergence &ldquo;to see the stars again&rdquo; in XXXIV.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INFERNO_REGISTERS.map((reg) => {
                const Icon = REGISTER_ICONS[reg.id] || Sparkles;
                return (
                  <div
                    key={reg.id}
                    className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-red-500/40 transition-all space-y-3 shadow-md group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-700 flex items-center justify-center text-red-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base text-white group-hover:text-red-300 transition-colors">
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

        {activeTab === 'cantos' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white">The 34 Cantos</h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                4,720 lines in interlocking tercets. Each canto is one &ldquo;page&rdquo; in the reader,
                so its number is the first half of every citation.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {INFERNO.divisions.map((div) => (
                <Link
                  key={div.id}
                  href={`/reader?work=inferno&page=${div.number}`}
                  className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-red-500/50 transition-all group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif font-bold text-sm text-white group-hover:text-red-300 transition-colors">
                      {div.title}
                    </h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 shrink-0">
                      {String(div.number).padStart(3, '0')}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{div.subtitle}</p>
                  {div.schemaDetails?.lines && (
                    <p className="text-[10px] font-mono text-slate-500 mt-2">
                      {div.schemaDetails.lines} lines
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'indexing' && (
          <div className="space-y-8 max-w-4xl">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white">Indexing Design: canto.line</h2>
              <p className="text-slate-300 text-sm leading-relaxed mt-2">
                The other works in the library are indexed by printed page and line (
                <code className="text-emerald-400 font-mono">PPP.LL</code>). The <em>Inferno</em>{' '}
                needs no print pagination: seven centuries of scholarship already cite it by canto and
                line, so the scheme maps directly — the &ldquo;page&rdquo; is the canto (1–34) and the
                &ldquo;line&rdquo; is the verse line within it. Coordinate{' '}
                <code className="text-red-300 font-mono">003.09</code> is Inferno III.9, the gate&apos;s
                inscription; <code className="text-red-300 font-mono">001.01</code> is &ldquo;Midway
                upon the journey of our life.&rdquo; Annotations live one file per canto under{' '}
                <code className="text-slate-300 font-mono">annotations/inferno/</code>, 204 glosses
                across all 34 cantos.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
              <h3 className="font-serif font-bold text-lg text-white flex items-center space-x-2">
                <Download className="w-5 h-5 text-red-400" />
                <span>Loading the EPUB (Project Gutenberg #1001)</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Longfellow&apos;s translation is public domain, but Gutenberg does not serve its files
                with CORS headers, so the reader cannot fetch the EPUB directly from gutenberg.org.
                Download it first, then hand it to the reader&apos;s file picker — it is parsed locally
                in your browser and never uploaded:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300">
                <li>
                  Open{' '}
                  <a
                    href={INFERNO_EPUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-300 hover:text-red-200 underline underline-offset-2 inline-flex items-center space-x-1"
                  >
                    <span>Project Gutenberg #1001</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>{' '}
                  and download the EPUB edition (the complete Longfellow <em>Divine Comedy</em> is
                  Gutenberg #1004).
                </li>
                <li>
                  Open the{' '}
                  <Link
                    href="/reader?work=inferno&page=1"
                    className="text-red-300 hover:text-red-200 underline underline-offset-2"
                  >
                    Inferno reader
                  </Link>{' '}
                  and choose the downloaded file in the EPUB file picker.
                </li>
                <li>
                  The 204 annotations align to the text by canto and line; no account or upload is
                  involved.
                </li>
              </ol>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
              <h3 className="font-serif font-bold text-lg text-white">About the Translation</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Henry Wadsworth Longfellow published his blank-verse <em>Divine Comedy</em> in 1867,
                the first complete American translation, workshopped at his Cambridge Dante Club with
                Lowell, Holmes, and Norton. He set aside Dante&apos;s terza rima for unrhymed iambic
                pentameter in tercet groupings, keeping the line-for-line correspondence that makes
                canto.line indexing exact. Dante (1265–1321), Longfellow (1807–1882), and Doré
                (1832–1883) are all public domain; the annotations are distributed under CC BY-SA 4.0.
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
          <Link
            href="/reader?work=inferno&page=1"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-medium text-sm transition-all shadow-lg shadow-red-950/40"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open Canto I in the Reader</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
