import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Compass,
  Terminal,
  Sparkles,
  RotateCw,
  Zap,
  BookOpen,
  ArrowRight,
  Layers,
  Library,
  BarChart3,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Flame,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Critical Apparatus & Literary Schemata | WinnegansFake',
  description:
    'Interactive visual hermeneutics, cosmological wheels, Linati/Gilbert matrices, cyberpunk dossiers, and Buffalo sigla graphs across the WinnegansFake corpus.',
};

export default function SchemasHubPage() {
  const schemata = [
    {
      id: 'ulysses-schema',
      title: 'Ulysses Linati & Gilbert Schema Matrix',
      work: 'Ulysses (1922)',
      author: 'James Joyce',
      href: '/schemas/ulysses',
      readerHref: '/reader?work=ulysses',
      icon: Compass,
      badge: '18 Episodes &bull; Gilbert & Linati 1920/1930',
      accentColor: 'indigo',
      badgeClass: 'bg-indigo-950/80 text-indigo-300 border-indigo-500/40',
      borderClass: 'border-indigo-500/30 hover:border-indigo-500/60',
      description:
        'James Joyce devised two legendary architectural schema tables to decode the secret anatomy of Bloomsday: Homeric parallels, Dublin 1904 topography, somatic organs of the body, colors, symbols, and narrative techniques for all 18 episodes.',
      features: [
        'Somatic organ mapping (Kidney, Heart, Lungs, Brain, Womb, Nerves)',
        'Homeric correspondences (Telemachus, Calypso, Circe, Penelope)',
        'Linati and Gilbert esoteric meanings & Dublin counterparts',
        'Interactive filtering by body organ, part, and keywords',
      ],
    },
    {
      id: 'neuromancer-dossier',
      title: 'Neuromancer Matrix Dossier & Technical Lexicon',
      work: 'Neuromancer (1984)',
      author: 'William Gibson',
      href: '/schemas/neuromancer',
      readerHref: '/reader?work=neuromancer',
      icon: Terminal,
      badge: '24 Chapters &bull; Sprawl Trilogy Architecture',
      accentColor: 'cyan',
      badgeClass: 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40',
      borderClass: 'border-cyan-500/30 hover:border-cyan-500/60',
      description:
        'A comprehensive cyberpunk apparatus decoding the Tessier-Ashpool corporate dynasty in Villa Straylight, the Wintermute/Neuromancer artificial intelligence duality, deck hardware specifications, and the Sprawl lexicon.',
      features: [
        'Tessier-Ashpool dynastic genealogical dossier & cryonic vaults',
        'Wintermute vs Neuromancer dual-AI consciousness architecture',
        'Hardware specs (Ono-Sendai Cyberspace 7, Kuang 11, Braun pistol)',
        'Sprawl street slang & tech etymological glossary (ICE, Simstim, Deck)',
      ],
    },
    {
      id: 'inferno-dossier',
      title: 'Inferno Dossier: Circles, Contrapasso & Doré',
      work: "Dante's Inferno (c. 1314)",
      author: 'Dante Alighieri, trans. Longfellow (1867)',
      href: '/schemas/inferno',
      readerHref: '/reader?work=inferno&page=1',
      icon: Flame,
      badge: '34 Cantos &bull; 204 Annotations &bull; canto.line Indexing',
      accentColor: 'red',
      badgeClass: 'bg-red-950/80 text-red-300 border-red-500/40',
      borderClass: 'border-red-500/30 hover:border-red-500/60',
      description:
        'The nine circles mapped as moral architecture: contrapasso, Malebolge, the frozen Cocytus, and Gustave Doré’s 1861 engravings, glossed in Longfellow’s public-domain translation and indexed by canto and line (Inf. III.9).',
      features: [
        'Nine circles + vestibule, with contrapasso and presiding figures',
        '8 analytical registers (topography, theology, Florentine politics…)',
        'All 34 cantos, 4,720 lines, 204 annotations',
        'Doré plates (public domain) & Gutenberg #1001 EPUB loading guide',
      ],
    },
    {
      id: 'count-zero-dossier',
      title: 'Count Zero Dossier: Loa, Boxes & Extraction',
      work: 'Count Zero (1986)',
      author: 'William Gibson',
      href: '/schemas/count-zero',
      readerHref: '/reader?work=count-zero&page=1',
      icon: Terminal,
      badge: '36 Titled Chapters &bull; 360 Annotations &bull; CZ chapter.line Indexing',
      accentColor: 'fuchsia',
      badgeClass: 'bg-fuchsia-950/80 text-fuchsia-300 border-fuchsia-500/40',
      borderClass: 'border-fuchsia-500/30 hover:border-fuchsia-500/60',
      description:
        'The second Sprawl novel decoded: the loa who have colonized the matrix, Marly and the boxmaker’s impossible art, Turner’s extraction run, and Bobby Newmark’s resurrection — indexed by titled chapter and synthetic line (CZ 3.9), reader-supplied EPUB, no checksum pin.',
      features: [
        'Loa & Vodou pantheon in the matrix (Legba, Erzulie, Samedi)',
        'Art, boxes & the boxmaker; extraction & mercenary economy',
        'All 36 titled chapters, 360 annotations, 8 analytical registers',
        'Bring-your-own-EPUB loading guide (titled-heading chapter mapping)',
      ],
    },
    {
      id: 'mona-lisa-overdrive-dossier',
      title: 'Mona Lisa Overdrive Dossier: Aleph, Simstim & the Pantheon',
      work: 'Mona Lisa Overdrive (1988)',
      author: 'William Gibson',
      href: '/schemas/mona-lisa-overdrive',
      readerHref: '/reader?work=mona-lisa-overdrive&page=1',
      icon: Terminal,
      badge: '45 Titled Chapters &bull; 450 Annotations &bull; MLO chapter.line Indexing',
      accentColor: 'violet',
      badgeClass: 'bg-violet-950/80 text-violet-300 border-violet-500/40',
      borderClass: 'border-violet-500/30 hover:border-violet-500/60',
      description:
        'The Sprawl trilogy’s close: Angie Mitchell and her double Mona, Kumiko in the London Smoke, Slick Henry’s factory war, and the aleph where the loa, the AI pantheon, and 3Jane’s legacy converge — indexed MLO chapter.line, reader-supplied EPUB, no checksum pin.',
      features: [
        'AI consciousness pantheon & the aleph transcendence',
        'Simstim celebrity, surgical doubles & Sense/Net fame machinery',
        'All 45 titled chapters, 450 annotations, 8 analytical registers',
        'Bring-your-own-EPUB loading guide (titled-heading chapter mapping)',
      ],
    },
    {
      id: 'purgatorio-dossier',
      title: "Dante's Purgatorio Dossier",
      work: "Dante's Purgatorio (1315)",
      author: "Dante Alighieri",
      href: '/schemas/purgatorio',
      readerHref: '/reader?work=purgatorio&page=1',
      icon: BookOpen,
      badge: '33 cantos &bull; 198 Annotations &bull; PURG canto.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Dante's Purgatorio: 33 canto units, 198 annotations (198 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 33 canto units with reader links',
        '8 analytical registers',
        'PURG canto.line indexing design',
        "Project Gutenberg EPUB checksum pin",
      ],
    },
    {
      id: 'paradiso-dossier',
      title: "Dante's Paradiso Dossier",
      work: "Dante's Paradiso (1321)",
      author: "Dante Alighieri",
      href: '/schemas/paradiso',
      readerHref: '/reader?work=paradiso&page=1',
      icon: BookOpen,
      badge: '33 cantos &bull; 198 Annotations &bull; PAR canto.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Dante's Paradiso: 33 canto units, 198 annotations (198 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 33 canto units with reader links',
        '8 analytical registers',
        'PAR canto.line indexing design',
        "Project Gutenberg EPUB checksum pin",
      ],
    },
    {
      id: 'virtual-light-dossier',
      title: "Virtual Light Dossier",
      work: "Virtual Light (1993)",
      author: "William Gibson",
      href: '/schemas/virtual-light',
      readerHref: '/reader?work=virtual-light&page=1',
      icon: BookOpen,
      badge: '39 chapters &bull; 234 Annotations &bull; VL chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Virtual Light: 39 chapter units, 234 annotations (39 verbatim anchors, 195 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 39 chapter units with reader links',
        '8 analytical registers',
        'VL chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'idoru-dossier',
      title: "Idoru Dossier",
      work: "Idoru (1996)",
      author: "William Gibson",
      href: '/schemas/idoru',
      readerHref: '/reader?work=idoru&page=1',
      icon: BookOpen,
      badge: '46 chapters &bull; 276 Annotations &bull; IDO chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Idoru: 46 chapter units, 276 annotations (46 verbatim anchors, 230 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 46 chapter units with reader links',
        '8 analytical registers',
        'IDO chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'all-tomorrows-parties-dossier',
      title: "All Tomorrow's Parties Dossier",
      work: "All Tomorrow's Parties (1999)",
      author: "William Gibson",
      href: '/schemas/all-tomorrows-parties',
      readerHref: '/reader?work=all-tomorrows-parties&page=1',
      icon: BookOpen,
      badge: '73 chapters &bull; 438 Annotations &bull; ATP chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for All Tomorrow's Parties: 73 chapter units, 438 annotations (94 verbatim anchors, 344 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 73 chapter units with reader links',
        '8 analytical registers',
        'ATP chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'odyssey-dossier',
      title: "The Odyssey Dossier",
      work: "The Odyssey (1900)",
      author: "Homer (trans. Samuel Butler)",
      href: '/schemas/odyssey',
      readerHref: '/reader?work=odyssey&page=1',
      icon: BookOpen,
      badge: '24 books &bull; 144 Annotations &bull; OD book.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Odyssey: 24 book units, 144 annotations (144 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 24 book units with reader links',
        '8 analytical registers',
        'OD book.line indexing design',
        "Project Gutenberg EPUB checksum pin",
      ],
    },
    {
      id: 'moby-dick-dossier',
      title: "Moby-Dick; or, The Whale Dossier",
      work: "Moby-Dick; or, The Whale (1851)",
      author: "Herman Melville",
      href: '/schemas/moby-dick',
      readerHref: '/reader?work=moby-dick&page=0',
      icon: BookOpen,
      badge: '137 chapters &bull; 832 Annotations &bull; MD chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Moby-Dick; or, The Whale: 137 chapter units, 832 annotations (832 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 137 chapter units with reader links',
        '8 analytical registers',
        'MD chapter.line indexing design',
        "Project Gutenberg EPUB checksum pin",
      ],
    },
    {
      id: 'waste-land-dossier',
      title: "The Waste Land Dossier",
      work: "The Waste Land (1922)",
      author: "T. S. Eliot",
      href: '/schemas/waste-land',
      readerHref: '/reader?work=waste-land&page=1',
      icon: BookOpen,
      badge: '5 sections &bull; 112 Annotations &bull; WL section.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Waste Land: 5 section units, 112 annotations (112 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 5 section units with reader links',
        '8 analytical registers',
        'WL section.line indexing design',
        "Project Gutenberg EPUB checksum pin",
      ],
    },
    {
      id: 'gravitys-rainbow-dossier',
      title: "Gravity's Rainbow Dossier",
      work: "Gravity's Rainbow (1973)",
      author: "Thomas Pynchon",
      href: '/schemas/gravitys-rainbow',
      readerHref: '/reader?work=gravitys-rainbow&page=1',
      icon: BookOpen,
      badge: '73 episodes &bull; 438 Annotations &bull; GR episode.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Gravity's Rainbow: 73 episode units, 438 annotations (1 verbatim anchors, 437 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 73 episode units with reader links',
        '8 analytical registers',
        'GR episode.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'infinite-jest-dossier',
      title: "Infinite Jest Dossier",
      work: "Infinite Jest (1996)",
      author: "David Foster Wallace",
      href: '/schemas/infinite-jest',
      readerHref: '/reader?work=infinite-jest&page=1',
      icon: BookOpen,
      badge: '192 sections &bull; 1152 Annotations &bull; IJ section.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Infinite Jest: 192 section units, 1152 annotations (90 verbatim anchors, 1062 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 192 section units with reader links',
        '8 analytical registers',
        'IJ section.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'pale-fire-dossier',
      title: "Pale Fire Dossier",
      work: "Pale Fire (1962)",
      author: "Vladimir Nabokov",
      href: '/schemas/pale-fire',
      readerHref: '/reader?work=pale-fire&page=1',
      icon: BookOpen,
      badge: '129 notes &bull; 774 Annotations &bull; PF note.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Pale Fire: 129 note units, 774 annotations (65 verbatim anchors, 709 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 129 note units with reader links',
        '8 analytical registers',
        'PF note.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'house-of-leaves-dossier',
      title: "House of Leaves Dossier",
      work: "House of Leaves (2000)",
      author: "Mark Z. Danielewski",
      href: '/schemas/house-of-leaves',
      readerHref: '/reader?work=house-of-leaves&page=1',
      icon: BookOpen,
      badge: '39 chapters &bull; 234 Annotations &bull; HoL chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for House of Leaves: 39 chapter units, 234 annotations (5 verbatim anchors, 229 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 39 chapter units with reader links',
        '8 analytical registers',
        'HoL chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'dune-dossier',
      title: "Dune Dossier",
      work: "Dune (1965)",
      author: "Frank Herbert",
      href: '/schemas/dune',
      readerHref: '/reader?work=dune&page=1',
      icon: BookOpen,
      badge: '48 chapters &bull; 288 Annotations &bull; Dune chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Dune: 48 chapter units, 288 annotations (5 verbatim anchors, 283 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 48 chapter units with reader links',
        '8 analytical registers',
        'Dune chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'shadow-of-the-torturer-dossier',
      title: "The Shadow of the Torturer Dossier",
      work: "The Shadow of the Torturer (1980)",
      author: "Gene Wolfe",
      href: '/schemas/shadow-of-the-torturer',
      readerHref: '/reader?work=shadow-of-the-torturer&page=1',
      icon: BookOpen,
      badge: '35 chapters &bull; 210 Annotations &bull; SOTT chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Shadow of the Torturer: 35 chapter units, 210 annotations (35 verbatim anchors, 175 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 35 chapter units with reader links',
        '8 analytical registers',
        'SOTT chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'claw-of-the-conciliator-dossier',
      title: "The Claw of the Conciliator Dossier",
      work: "The Claw of the Conciliator (1981)",
      author: "Gene Wolfe",
      href: '/schemas/claw-of-the-conciliator',
      readerHref: '/reader?work=claw-of-the-conciliator&page=1',
      icon: BookOpen,
      badge: '31 chapters &bull; 186 Annotations &bull; COTC chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Claw of the Conciliator: 31 chapter units, 186 annotations (31 verbatim anchors, 155 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 31 chapter units with reader links',
        '8 analytical registers',
        'COTC chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'sword-of-the-lictor-dossier',
      title: "The Sword of the Lictor Dossier",
      work: "The Sword of the Lictor (1982)",
      author: "Gene Wolfe",
      href: '/schemas/sword-of-the-lictor',
      readerHref: '/reader?work=sword-of-the-lictor&page=1',
      icon: BookOpen,
      badge: '38 chapters &bull; 228 Annotations &bull; SOTL chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Sword of the Lictor: 38 chapter units, 228 annotations (45 verbatim anchors, 183 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 38 chapter units with reader links',
        '8 analytical registers',
        'SOTL chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'citadel-of-the-autarch-dossier',
      title: "The Citadel of the Autarch Dossier",
      work: "The Citadel of the Autarch (1983)",
      author: "Gene Wolfe",
      href: '/schemas/citadel-of-the-autarch',
      readerHref: '/reader?work=citadel-of-the-autarch&page=1',
      icon: BookOpen,
      badge: '38 chapters &bull; 228 Annotations &bull; COTA chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Citadel of the Autarch: 38 chapter units, 228 annotations (50 verbatim anchors, 178 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 38 chapter units with reader links',
        '8 analytical registers',
        'COTA chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'canticle-for-leibowitz-dossier',
      title: "A Canticle for Leibowitz Dossier",
      work: "A Canticle for Leibowitz (1959)",
      author: "Walter M. Miller Jr.",
      href: '/schemas/canticle-for-leibowitz',
      readerHref: '/reader?work=canticle-for-leibowitz&page=1',
      icon: BookOpen,
      badge: '30 chapters &bull; 180 Annotations &bull; CFL chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for A Canticle for Leibowitz: 30 chapter units, 180 annotations (9 verbatim anchors, 171 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 30 chapter units with reader links',
        '8 analytical registers',
        'CFL chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'iliad-dossier',
      title: "The Iliad Dossier",
      work: "The Iliad (1898)",
      author: "Homer (trans. Samuel Butler)",
      href: '/schemas/iliad',
      readerHref: '/reader?work=iliad&page=1',
      icon: BookOpen,
      badge: '24 books &bull; 144 Annotations &bull; IL book.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Iliad: 24 book units, 144 annotations (144 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 24 book units with reader links',
        '8 analytical registers',
        'IL book.line indexing design',
        "Gutenberg checksum pin (SHA-256)",
      ],
    },
    {
      id: 'aeneid-dossier',
      title: "The Aeneid Dossier",
      work: "The Aeneid (1885)",
      author: "Virgil (trans. J. W. Mackail)",
      href: '/schemas/aeneid',
      readerHref: '/reader?work=aeneid&page=1',
      icon: BookOpen,
      badge: '12 books &bull; 72 Annotations &bull; AEN book.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Aeneid: 12 book units, 72 annotations (72 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 12 book units with reader links',
        '8 analytical registers',
        'AEN book.line indexing design',
        "Gutenberg checksum pin (SHA-256)",
      ],
    },
    {
      id: 'don-quixote-dossier',
      title: "Don Quixote Dossier",
      work: "Don Quixote (1605)",
      author: "Miguel de Cervantes Saavedra",
      href: '/schemas/don-quixote',
      readerHref: '/reader?work=don-quixote&page=1',
      icon: BookOpen,
      badge: '126 chapters &bull; 756 Annotations &bull; DQ chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Don Quixote: 126 chapter units, 756 annotations (756 verbatim anchors, 0 topic anchors), 7 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 126 chapter units with reader links',
        '7 analytical registers',
        'DQ chapter.line indexing design',
        "Gutenberg checksum pin (SHA-256)",
      ],
    },
    {
      id: 'tristram-shandy-dossier',
      title: "The Life and Opinions of Tristram Shandy, Gentleman Dossier",
      work: "The Life and Opinions of Tristram Shandy, Gentleman (1759)",
      author: "Laurence Sterne",
      href: '/schemas/tristram-shandy',
      readerHref: '/reader?work=tristram-shandy&page=1',
      icon: BookOpen,
      badge: '58 chapter-groups &bull; 348 Annotations &bull; TS chapter-group.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Life and Opinions of Tristram Shandy, Gentleman: 58 chapter-group units, 348 annotations (348 verbatim anchors, 0 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 58 chapter-group units with reader links',
        '8 analytical registers',
        'TS chapter-group.line indexing design',
        "Gutenberg checksum pin (SHA-256)",
      ],
    },
    {
      id: '2666-dossier',
      title: "2666 Dossier",
      work: "2666 (2004)",
      author: "Roberto Bola\u00f1o",
      href: '/schemas/2666',
      readerHref: '/reader?work=2666&page=1',
      icon: BookOpen,
      badge: '50 sections &bull; 300 Annotations &bull; 2666 section.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for 2666: 50 section units, 300 annotations (0 verbatim anchors, 300 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 50 section units with reader links',
        '8 analytical registers',
        '2666 section.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'underworld-dossier',
      title: "Underworld Dossier",
      work: "Underworld (1997)",
      author: "Don DeLillo",
      href: '/schemas/underworld',
      readerHref: '/reader?work=underworld&page=1',
      icon: BookOpen,
      badge: '45 chapters &bull; 270 Annotations &bull; UW chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Underworld: 45 chapter units, 270 annotations (0 verbatim anchors, 270 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 45 chapter units with reader links',
        '8 analytical registers',
        'UW chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'the-recognitions-dossier',
      title: "The Recognitions Dossier",
      work: "The Recognitions (1955)",
      author: "William Gaddis",
      href: '/schemas/the-recognitions',
      readerHref: '/reader?work=the-recognitions&page=1',
      icon: BookOpen,
      badge: '22 chapters &bull; 132 Annotations &bull; TR chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Recognitions: 22 chapter units, 132 annotations (2 verbatim anchors, 130 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 22 chapter units with reader links',
        '8 analytical registers',
        'TR chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'ada-dossier',
      title: "Ada, or Ardor: A Family Chronicle Dossier",
      work: "Ada, or Ardor: A Family Chronicle (1969)",
      author: "Vladimir Nabokov",
      href: '/schemas/ada',
      readerHref: '/reader?work=ada&page=1',
      icon: BookOpen,
      badge: '69 chapters &bull; 414 Annotations &bull; Ada chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Ada, or Ardor: A Family Chronicle: 69 chapter units, 414 annotations (1 verbatim anchors, 413 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 69 chapter units with reader links',
        '8 analytical registers',
        'Ada chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'pattern-recognition-dossier',
      title: "Pattern Recognition Dossier",
      work: "Pattern Recognition (2003)",
      author: "William Gibson",
      href: '/schemas/pattern-recognition',
      readerHref: '/reader?work=pattern-recognition&page=1',
      icon: BookOpen,
      badge: '43 chapters &bull; 258 Annotations &bull; PR chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Pattern Recognition: 43 chapter units, 258 annotations (43 verbatim anchors, 215 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 43 chapter units with reader links',
        '8 analytical registers',
        'PR chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'spook-country-dossier',
      title: "Spook Country Dossier",
      work: "Spook Country (2007)",
      author: "William Gibson",
      href: '/schemas/spook-country',
      readerHref: '/reader?work=spook-country&page=1',
      icon: BookOpen,
      badge: '84 chapters &bull; 504 Annotations &bull; SC chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Spook Country: 84 chapter units, 504 annotations (84 verbatim anchors, 420 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 84 chapter units with reader links',
        '8 analytical registers',
        'SC chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'zero-history-dossier',
      title: "Zero History Dossier",
      work: "Zero History (2010)",
      author: "William Gibson",
      href: '/schemas/zero-history',
      readerHref: '/reader?work=zero-history&page=1',
      icon: BookOpen,
      badge: '87 chapters &bull; 522 Annotations &bull; ZH chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Zero History: 87 chapter units, 522 annotations (87 verbatim anchors, 435 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 87 chapter units with reader links',
        '8 analytical registers',
        'ZH chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'dune-messiah-dossier',
      title: "Dune Messiah Dossier",
      work: "Dune Messiah (1969)",
      author: "Frank Herbert",
      href: '/schemas/dune-messiah',
      readerHref: '/reader?work=dune-messiah&page=1',
      icon: BookOpen,
      badge: '26 chapters &bull; 156 Annotations &bull; Dune chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Dune Messiah: 26 chapter units, 156 annotations (5 verbatim anchors, 151 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 26 chapter units with reader links',
        '8 analytical registers',
        'Dune chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'children-of-dune-dossier',
      title: "Children of Dune Dossier",
      work: "Children of Dune (1976)",
      author: "Frank Herbert",
      href: '/schemas/children-of-dune',
      readerHref: '/reader?work=children-of-dune&page=1',
      icon: BookOpen,
      badge: '64 chapters &bull; 384 Annotations &bull; Children chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Children of Dune: 64 chapter units, 384 annotations (5 verbatim anchors, 379 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 64 chapter units with reader links',
        '8 analytical registers',
        'Children chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'god-emperor-of-dune-dossier',
      title: "God Emperor of Dune Dossier",
      work: "God Emperor of Dune (1981)",
      author: "Frank Herbert",
      href: '/schemas/god-emperor-of-dune',
      readerHref: '/reader?work=god-emperor-of-dune&page=1',
      icon: BookOpen,
      badge: '52 chapters &bull; 312 Annotations &bull; God chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for God Emperor of Dune: 52 chapter units, 312 annotations (5 verbatim anchors, 307 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 52 chapter units with reader links',
        '8 analytical registers',
        'God chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'heretics-of-dune-dossier',
      title: "Heretics of Dune Dossier",
      work: "Heretics of Dune (1984)",
      author: "Frank Herbert",
      href: '/schemas/heretics-of-dune',
      readerHref: '/reader?work=heretics-of-dune&page=1',
      icon: BookOpen,
      badge: '47 chapters &bull; 282 Annotations &bull; Heretics chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Heretics of Dune: 47 chapter units, 282 annotations (5 verbatim anchors, 277 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 47 chapter units with reader links',
        '8 analytical registers',
        'Heretics chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'chapterhouse-dune-dossier',
      title: "Chapterhouse: Dune Dossier",
      work: "Chapterhouse: Dune (1985)",
      author: "Frank Herbert",
      href: '/schemas/chapterhouse-dune',
      readerHref: '/reader?work=chapterhouse-dune&page=1',
      icon: BookOpen,
      badge: '48 chapters &bull; 288 Annotations &bull; Chapterhouse chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for Chapterhouse: Dune: 48 chapter units, 288 annotations (5 verbatim anchors, 283 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 48 chapter units with reader links',
        '8 analytical registers',
        'Chapterhouse chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'urth-of-the-new-sun-dossier',
      title: "The Urth of the New Sun Dossier",
      work: "The Urth of the New Sun (1987)",
      author: "Gene Wolfe",
      href: '/schemas/urth-of-the-new-sun',
      readerHref: '/reader?work=urth-of-the-new-sun&page=1',
      icon: BookOpen,
      badge: '51 chapters &bull; 306 Annotations &bull; UONS chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Urth of the New Sun: 51 chapter units, 306 annotations (51 verbatim anchors, 255 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 51 chapter units with reader links',
        '8 analytical registers',
        'UONS chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'the-silmarillion-dossier',
      title: "The Silmarillion Dossier",
      work: "The Silmarillion (1977)",
      author: "J. R. R. Tolkien",
      href: '/schemas/the-silmarillion',
      readerHref: '/reader?work=the-silmarillion&page=1',
      icon: BookOpen,
      badge: '28 chapters &bull; 168 Annotations &bull; Silmarillion chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Silmarillion: 28 chapter units, 168 annotations (28 verbatim anchors, 140 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 28 chapter units with reader links',
        '8 analytical registers',
        'Silmarillion chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'fellowship-of-the-ring-dossier',
      title: "The Fellowship of the Ring Dossier",
      work: "The Fellowship of the Ring (1954)",
      author: "J. R. R. Tolkien",
      href: '/schemas/fellowship-of-the-ring',
      readerHref: '/reader?work=fellowship-of-the-ring&page=1',
      icon: BookOpen,
      badge: '22 chapters &bull; 132 Annotations &bull; Fellowship chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Fellowship of the Ring: 22 chapter units, 132 annotations (22 verbatim anchors, 110 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 22 chapter units with reader links',
        '8 analytical registers',
        'Fellowship chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'the-two-towers-dossier',
      title: "The Two Towers Dossier",
      work: "The Two Towers (1954)",
      author: "J. R. R. Tolkien",
      href: '/schemas/the-two-towers',
      readerHref: '/reader?work=the-two-towers&page=1',
      icon: BookOpen,
      badge: '21 chapters &bull; 126 Annotations &bull; Two chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Two Towers: 21 chapter units, 126 annotations (21 verbatim anchors, 105 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 21 chapter units with reader links',
        '8 analytical registers',
        'Two chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'return-of-the-king-dossier',
      title: "The Return of the King Dossier",
      work: "The Return of the King (1955)",
      author: "J. R. R. Tolkien",
      href: '/schemas/return-of-the-king',
      readerHref: '/reader?work=return-of-the-king&page=1',
      icon: BookOpen,
      badge: '19 chapters &bull; 114 Annotations &bull; Return chapter.line Indexing',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description: "Dossier for The Return of the King: 19 chapter units, 114 annotations (19 verbatim anchors, 95 topic anchors), 8 analytical registers, indexing and rights notes, hero art credit.",
      features: [
        'All 19 chapter units with reader links',
        '8 analytical registers',
        'Return chapter.line indexing design',
        "Bring-your-own-EPUB guide (no checksum pin)",
      ],
    },
    {
      id: 'sigla-graph',
      title: 'Sigla Constellation & Dialectical Graph',
      work: 'Finnegans Wake (1939)',
      author: 'James Joyce',
      href: '/sigla',
      readerHref: '/reader?work=finnegans-wake',
      icon: Sparkles,
      badge: 'Buffalo Notebooks &bull; Genetic Joyce Notation',
      accentColor: 'rose',
      badgeClass: 'bg-rose-950/80 text-rose-300 border-rose-500/40',
      borderClass: 'border-rose-500/30 hover:border-rose-500/60',
      description:
        'Interactive dialectical constellation of James Joyce’s Buffalo Notebooks hieroglyphic sigla. Explores Giordano Bruno’s coincidentia oppositorum through the polar dynamics of HCE, ALP, Shem, Shaun, Issy, and Mamalujo.',
      features: [
        'Interactive SVG network graph with force-directed physics',
        'Complete Buffalo notebook sigla glyphs (∐, Δ, ⊏, ⊐, ⊣, ⊥, S, X)',
        'Brunonian dialectic: Shem/Shaun polarity and coincidental union',
        'Detailed character archetype profiles and textual manifestations',
      ],
    },
    {
      id: 'vico-wheel',
      title: 'Viconian Historical Cycles & Ouroboros Wheel',
      work: 'Finnegans Wake (1939)',
      author: 'James Joyce',
      href: '/vico',
      readerHref: '/reader?work=finnegans-wake',
      icon: RotateCw,
      badge: 'Scienza Nuova &bull; Four-Age Radial Cosmogram',
      accentColor: 'emerald',
      badgeClass: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
      borderClass: 'border-emerald-500/30 hover:border-emerald-500/60',
      description:
        'Radial multi-ring visualization of Giambattista Vico’s Scienza Nuova four-stage cyclical history—Age of Gods (Divine), Age of Heroes (Aristocratic), Age of Men (Democratic), and the cataclysmic Ricorso—mapped directly to the 4 books of the Wake.',
      features: [
        'Interactive SVG radial wheel with rotatable age sectors',
        'Mapping of all 17 chapters across the 4 books to Viconian eras',
        'The Three Viconian Institutions: Religion, Marriage, Burial',
        'The Ouroboros ricorso connecting page 628 back to page 3',
      ],
    },
    {
      id: 'thunderwords',
      title: 'The 10 Hundred-Letter Thunderwords Laboratory',
      work: 'Finnegans Wake (1939)',
      author: 'James Joyce',
      href: '/thunders',
      readerHref: '/reader?work=finnegans-wake',
      icon: Zap,
      badge: '1,001 Letters &bull; Acoustic & Etymological Exegesis',
      accentColor: 'amber',
      badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      borderClass: 'border-amber-500/30 hover:border-amber-500/60',
      description:
        'A multimedia linguistic acoustic laboratory for the ten 100-letter thunderclaps (totaling 1,001 letters to echo The Thousand and One Nights). Unpacks 60+ global languages, phonetic IPA transcriptions, and speech synthesis.',
      features: [
        'Complete deconstruction of all 10 thunders across 60+ languages',
        'Browser Text-to-Speech audio pronunciation engine with pitch control',
        'Phonetic IPA transcriptions and syllable-by-syllable glosses',
        'Theological fall & Viconian thunderclap commentary',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Contextual Sub-Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Link
              href="/library"
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <Library className="w-3.5 h-3.5 text-indigo-400" />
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
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-sky-600 text-white shadow-md shadow-sky-600/30"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Critical Schemata</span>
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
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
            <Compass className="w-3.5 h-3.5" />
            <span>Visual Hermeneutics &amp; Critical Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white">
            Critical Schemata &amp; Visual Apparatus
          </h1>

          <p className="max-w-4xl text-slate-300 text-base sm:text-lg leading-relaxed">
            Encyclopedic literature requires architectural blueprints. Explore the dossiers and visual hermeneutic instruments for all 45 works — Joyce, Dante, Homer, Virgil, Cervantes, Sterne, Melville, Eliot, Gibson, Pynchon, Wallace, Nabokov, Danielewski, Herbert, Wolfe, Miller, Bolaño, DeLillo, Gaddis and Tolkien — across the WinnegansFake corpus.
          </p>
        </div>

        {/* Schemata Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          {schemata.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`p-6 sm:p-7 rounded-2xl bg-slate-900/60 border ${item.borderClass} shadow-xl flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:bg-slate-900/80 group`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-950 border border-inherit/40 flex items-center justify-center text-inherit group-hover:scale-105 transition-transform shadow-inner">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono tracking-wider opacity-75 uppercase">
                          {item.work} &bull; {item.author}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-serif font-bold text-white group-hover:text-emerald-300 transition-colors">
                          {item.title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="inline-block">
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono border ${item.badgeClass}`}
                      dangerouslySetInnerHTML={{ __html: item.badge }}
                    />
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-2 space-y-1.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Key Analytical Features:
                    </div>
                    <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-300">
                      {item.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-emerald-400 font-bold shrink-0">&bull;</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between flex-wrap gap-3">
                  <Link
                    href={item.href}
                    className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md group-hover:shadow-emerald-500/20"
                  >
                    <span>Launch Explorer</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <Link
                    href={item.readerHref}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open in Reader</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner: Cross Links to Dissertations & Methodology */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-emerald-950/40 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-base sm:text-lg font-serif font-bold text-white">
              Want the theoretical foundation behind these schemata?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Read our peer-reviewed doctoral dissertations exploring the cosmology, genetic manuscripts, and algorithmic philology of modernism.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <Link
              href="/dissertations"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 transition-colors"
            >
              <span>Explore Dissertations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
