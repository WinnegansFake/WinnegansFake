/**
 * works.ts
 * Universal Literary Library Catalog & Work Definition System.
 *
 * Supports multi-work digital humanities scholarship:
 * - James Joyce's Finnegans Wake (1939)
 * - James Joyce's Ulysses (1922)
 * - Extensible to any classic, modernist, or world literature text.
 */

import { AnalyticalRegister } from './types.js';

export interface DivisionInfo {
  id: string | number;
  number: number | string;
  title: string;
  subtitle?: string;
  startPage: number;
  endPage: number;
  schemaDetails?: {
    time?: string;
    scene?: string;
    homericCorrespondent?: string;
    organ?: string;
    art?: string;
    color?: string;
    symbol?: string;
    technique?: string;
    [key: string]: string | undefined;
  };
}

export interface WorkDefinition {
  id: string;
  title: string;
  shortTitle: string;
  author: string;
  year: number;
  language: string;
  description: string;
  isPublicDomain: boolean;
  copyrightNotice: string;
  totalPages: number;
  startPage: number;
  divisionType: 'book' | 'part' | 'episode' | 'act' | 'canto' | 'chapter' | 'section' | 'note' | 'chapter-group';
  subdivisionType?: 'chapter' | 'section' | 'scene' | 'episode';
  divisions: DivisionInfo[];
  registers: AnalyticalRegister[];
  citationFormat: string; // e.g. "FW {page}.{line}" or "U {episode}.{line}"
  defaultEpubUrl?: string;
  archiveId?: string; // e.g. "ulysses00joyc_1" or "finneganswake00joycuoft"
  archiveUrl?: string; // e.g. "https://archive.org/details/ulysses00joyc_1"
  epubFilename?: string; // e.g. "ulysses00joyc_1.epub"
  epubSha256?: string; // SHA-256 checksum pin of the canonical EPUB file (a checksum, not a signature: matching it proves byte-identity with the pinned file, not provenance)
  epubMd5?: string; // MD5 digest of canonical archive scan EPUB
  epubSizeBytes?: number; // File size in bytes
  calibreUuid?: string; // Calibre UUID if standard electronic release
  isbn?: string; // ISBN of canonical edition
  alternateEpubUrls?: AlternateEpubSource[]; // Alternate mirrors and sources
  annotationsPath: string; // e.g. "annotations" or "annotations/ulysses"
  coverColor: string; // Tailwind/CSS color accent for UI badges
}

export interface AlternateEpubSource {
  label: string;
  url: string;
  type?: 'direct_download' | 'landing_page' | 'lending_library' | 'gateway';
  note?: string;
  sha256?: string;
}

/**
 * Analytical registers for Finnegans Wake
 */
export const FINNEGANS_WAKE_REGISTERS: AnalyticalRegister[] = [
  {
    id: 'etymological-polyglot',
    name: 'Etymological & Polyglot Multilingualism',
    category: 'Linguistic & Stylistic',
    description: 'Decompounds portmanteau words across 60+ languages (Norse, Irish, Latin, German, Greek, etc.).',
    color: 'emerald',
    badgeClass: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
    icon: 'Languages'
  },
  {
    id: 'dublin-topography',
    name: 'Dublin Topography & Micro-Geography',
    category: 'Spatial & Historical',
    description: 'Specific Dublin streets, bridges, taverns, monuments, Phoenix Park landmarks, and Anna Liffey tributaries.',
    color: 'amber',
    badgeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
    icon: 'MapPin'
  },
  {
    id: 'viconian-cycles',
    name: 'Viconian Historical Cycles & Ricorso',
    category: 'Philosophical & Cosmological',
    description: 'Giambattista Vico\'s 4-age cycle: Theocratic (Divine), Aristocratic (Heroic), Democratic (Human), and Ricorso.',
    color: 'indigo',
    badgeClass: 'bg-indigo-950/60 text-indigo-300 border-indigo-500/40',
    icon: 'RotateCw'
  },
  {
    id: 'theological-liturgical',
    name: 'Theological & Liturgical Parody',
    category: 'Religious & Hermetic',
    description: 'Catholic Mass, Thomistic philosophy, Gnostic heresies, Protestant hymns, and Eastern religious traditions.',
    color: 'purple',
    badgeClass: 'bg-purple-950/60 text-purple-300 border-purple-500/40',
    icon: 'Sparkles'
  },
  {
    id: 'sigla-archetypal',
    name: 'Sigla & Archetypal Characters',
    category: 'Genetic & Structural',
    description: 'Joyce\'s Buffalo notebook sigla: ∐ (HCE), Δ (ALP), ⊏ (Shem), ⊐ (Shaun), ⊣ (Issy), ⊥ (Mamalujo), and S.',
    color: 'rose',
    badgeClass: 'bg-rose-950/60 text-rose-300 border-rose-500/40',
    icon: 'Key'
  },
  {
    id: 'irish-mythology',
    name: 'Irish Mythology & Celtic Folklore',
    category: 'Cultural & Mythological',
    description: 'Finn MacCool, Brian Boru, Tuatha Dé Danann, the Book of Kells, and Irish heroic sagas.',
    color: 'green',
    badgeClass: 'bg-green-950/60 text-green-300 border-green-500/40',
    icon: 'Crown'
  },
  {
    id: 'egyptian-resurrection',
    name: 'Egyptian Book of the Dead & Solar Mythology',
    category: 'Mythological & Mystical',
    description: 'Osiris, Isis, Horus, Ra, Nu, and funerary spells representing the resurrection of the dead patriarch.',
    color: 'yellow',
    badgeClass: 'bg-yellow-950/60 text-yellow-300 border-yellow-500/40',
    icon: 'Sun'
  },
  {
    id: 'bruno-polarity',
    name: 'Brunonian Polarity (Coincidentia Oppositorum)',
    category: 'Philosophical & Dialectical',
    description: 'Giordano Bruno of Nola\'s cosmic principle of the coincidence of contraries (Shem vs Shaun, Mutt vs Jute).',
    color: 'cyan',
    badgeClass: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/40',
    icon: 'Scale'
  },
  {
    id: 'musical-rhythms',
    name: 'Musical Acoustic Motifs & Street Ballads',
    category: 'Acoustic & Performative',
    description: 'Operatic allusions, music-hall tunes, Moore\'s Irish Melodies, Percy French, and "Finnegan\'s Wake".',
    color: 'teal',
    badgeClass: 'bg-teal-950/60 text-teal-300 border-teal-500/40',
    icon: 'Music'
  },
  {
    id: 'thunderclaps',
    name: 'The 100-Letter Thunderclaps',
    category: 'Acoustic & Theophanic',
    description: 'The ten thunder words representing divine fiat, fear of thunder, human technological evolution, and the fall.',
    color: 'orange',
    badgeClass: 'bg-orange-950/60 text-orange-300 border-orange-500/40',
    icon: 'Zap'
  },
  {
    id: 'psychoanalytic-oneiric',
    name: 'Psychoanalytic & Dreamwork Mechanisms',
    category: 'Psychological & Structural',
    description: 'Freudian condensation, displacement, secondary revision, Oedipal rivalry, Jungian archetypes, and night consciousness.',
    color: 'violet',
    badgeClass: 'bg-violet-950/60 text-violet-300 border-violet-500/40',
    icon: 'Moon'
  },
  {
    id: 'arthurian-tristan',
    name: 'Arthurian Romance & Tristan and Isolde',
    category: 'Literary & Romantic',
    description: 'Mark of Cornwall, Tristan, Isolde of Ireland, the love potion, and the boat voyage from Chapelizod.',
    color: 'pink',
    badgeClass: 'bg-pink-950/60 text-pink-300 border-pink-500/40',
    icon: 'Heart'
  },
  {
    id: 'swift-carroll',
    name: 'Satirical & Parodic Inversions (Swift & Carroll)',
    category: 'Literary & Parodic',
    description: 'Jonathan Swift\'s Drapier letters, Stella and Vanessa, Alice in Wonderland portmanteau logic, and Humpty Dumpty.',
    color: 'red',
    badgeClass: 'bg-red-950/60 text-red-300 border-red-500/40',
    icon: 'Smile'
  },
  {
    id: 'scientific-technological',
    name: 'Scientific & Technological Inventions',
    category: 'Material & Modernity',
    description: 'Radio broadcasting (BBC, 2RN), cathode ray television, quantum theory, thermodynamics, and optics.',
    color: 'blue',
    badgeClass: 'bg-blue-950/60 text-blue-300 border-blue-500/40',
    icon: 'Radio'
  },
  {
    id: 'juridical-inquest',
    name: 'Juridical Trial & Parliamentary Inquest',
    category: 'Legal & Procedural',
    description: 'The trial of Festy King, the Twelve Jurors, parliamentary Hansard debates, and cross-examinations.',
    color: 'stone',
    badgeClass: 'bg-stone-800 text-stone-300 border-stone-600/40',
    icon: 'Gavel'
  },
  {
    id: 'book-of-kells',
    name: 'Book of Kells & Scribal Illumination',
    category: 'Artistic & Genetic',
    description: 'Tunc page, illuminated initials, insular majuscule calligraphy, scribal errors, and parchment restoration.',
    color: 'lime',
    badgeClass: 'bg-lime-950/60 text-lime-300 border-lime-500/40',
    icon: 'BookOpen'
  },
  {
    id: 'botanical-zoological',
    name: 'Botanical, Zoological, & Riverine Catalogs',
    category: 'Natural & Ecological',
    description: 'The 1,000+ world rivers in chapter I.8 (Anna Livia Plurabelle), elm tree and stone transformations, insects (Ondt and Gracehoper).',
    color: 'emerald',
    badgeClass: 'bg-emerald-900/60 text-emerald-200 border-emerald-400/40',
    icon: 'Leaf'
  },
  {
    id: 'nursery-rhymes',
    name: 'Nursery Rhymes & Street Games',
    category: 'Folk & Play',
    description: 'Humpty Dumpty, London Bridge, Ring a Ring o\' Roses, and the playful children\'s games of Chapter II.1.',
    color: 'fuchsia',
    badgeClass: 'bg-fuchsia-950/60 text-fuchsia-300 border-fuchsia-500/40',
    icon: 'Gamepad2'
  },
  {
    id: 'genetic-notebooks',
    name: 'Genetic Manuscripts & Draft Notebooks',
    category: 'Textual Scholarship',
    description: 'Traced units from Buffalo Notebooks (VI.B series), transition magazine serialization, and printer proofs.',
    color: 'sky',
    badgeClass: 'bg-sky-950/60 text-sky-300 border-sky-500/40',
    icon: 'FileText'
  }
];

export const ANALYTICAL_REGISTERS = FINNEGANS_WAKE_REGISTERS;

/**
 * Analytical registers for Ulysses
 */
export const ULYSSES_REGISTERS: AnalyticalRegister[] = [
  {
    id: 'homeric-correspondence',
    name: 'Homeric & Epic Parallelism',
    category: 'Mythological & Structural',
    description: 'Correspondences with Homer\'s Odyssey (Telemachus, Nestor, Proteus, Calypso, Circe, Ithaca, Penelope).',
    color: 'indigo',
    badgeClass: 'bg-indigo-950/60 text-indigo-300 border-indigo-500/40',
    icon: 'Compass'
  },
  {
    id: 'dublin-1904-topography',
    name: 'Dublin Topography (June 16, 1904)',
    category: 'Spatial & Historical',
    description: 'Exact 1904 Dublin geography: Thom\'s Directory entries, tram routes, Martello Tower, 7 Eccles Street, Davy Byrne\'s.',
    color: 'amber',
    badgeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
    icon: 'MapPin'
  },
  {
    id: 'stream-of-consciousness',
    name: 'Interior Monologue & Stream of Consciousness',
    category: 'Psychological & Stylistic',
    description: 'Joyce\'s stream of consciousness technique rendering the distinct mental registers of Stephen, Bloom, and Molly.',
    color: 'teal',
    badgeClass: 'bg-teal-950/60 text-teal-300 border-teal-500/40',
    icon: 'Activity'
  },
  {
    id: 'gilbert-linati-schema',
    name: 'Gilbert & Linati Schema Attributes',
    category: 'Structural & Symbolic',
    description: 'Joyce\'s private schemas: Organ, Art, Color, Symbol, and Technique mapped to each episode.',
    color: 'purple',
    badgeClass: 'bg-purple-950/60 text-purple-300 border-purple-500/40',
    icon: 'Layers'
  },
  {
    id: 'scholastic-theology',
    name: 'Scholasticism, Heresy & Liturgy',
    category: 'Theological & Philosophical',
    description: 'St. Thomas Aquinas, Aristotle, Sabellian & Arius heresies, Catholic liturgy ("Introibo ad altare Dei").',
    color: 'rose',
    badgeClass: 'bg-rose-950/60 text-rose-300 border-rose-500/40',
    icon: 'Sparkles'
  },
  {
    id: 'shakespearean-allusion',
    name: 'Shakespeare & Hamlet Motifs',
    category: 'Literary & Intertextual',
    description: 'Stephen Dedalus\'s biographical Shakespeare theory in Scylla & Charybdis; Hamlet/Ghost and father-son themes.',
    color: 'blue',
    badgeClass: 'bg-blue-950/60 text-blue-300 border-blue-500/40',
    icon: 'BookOpen'
  },
  {
    id: 'irish-nationalism',
    name: 'Irish Nationalism & Politics',
    category: 'Historical & Political',
    description: 'Parnell, the Citizen, Arthur Griffith, Sinn Féin, Fenianism, British imperial occupation, and Gaelic revival.',
    color: 'emerald',
    badgeClass: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
    icon: 'Shield'
  },
  {
    id: 'judaica-semitic',
    name: 'Judaica, Semitic Culture & Diaspora',
    category: 'Cultural & Identity',
    description: 'Leopold Bloom\'s Hungarian-Jewish heritage, anti-Semitism in Dublin, Agendath Netaim, Passover, and Jewish folklore.',
    color: 'amber',
    badgeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
    icon: 'Sun'
  },
  {
    id: 'parodic-stylistic',
    name: 'Stylistic Parody & Rhetoric',
    category: 'Stylistic & Linguistic',
    description: 'The prose evolutions of Oxen of the Sun, gigantism in Cyclops, musical fugue in Sirens, drama in Circe.',
    color: 'sky',
    badgeClass: 'bg-sky-950/60 text-sky-300 border-sky-500/40',
    icon: 'Feather'
  },
  {
    id: 'physio-anatomical',
    name: 'Physiology & The Body',
    category: 'Somatic & Bodily',
    description: 'The somatic grounding of episodes: Kidney, Genitals, Heart, Lungs, Esophagus, Brain, Blood, Ear, Muscle, Womb.',
    color: 'red',
    badgeClass: 'bg-red-950/60 text-red-300 border-red-500/40',
    icon: 'Heart'
  }
];

/**
 * Finnegans Wake Work Definition
 */
export const FINNEGANS_WAKE: WorkDefinition = {
  id: 'finnegans-wake',
  title: 'Finnegans Wake',
  shortTitle: 'FW',
  author: 'James Joyce',
  year: 1939,
  language: 'en-Joycean',
  description: 'Joyce\'s revolutionary nocturnal masterpiece, weaving multilingual portmanteaus across eternal Viconian historical cycles.',
  isPublicDomain: false,
  copyrightNotice: 'Protected under U.S. copyright law through December 31, 2035. Scholarly annotations distributed under CC BY-SA 4.0.',
  totalPages: 628,
  startPage: 1,
  divisionType: 'book',
  subdivisionType: 'chapter',
  citationFormat: 'FW {page}.{line}',
  defaultEpubUrl: 'https://archive.org/download/finneganswake00joycuoft/finneganswake00joycuoft.epub',
  archiveId: 'finneganswake00joycuoft',
  archiveUrl: 'https://archive.org/details/finneganswake00joycuoft',
  epubFilename: 'finneganswake00joycuoft.epub',
  epubSha256: '93f80a2bd54e7c804b7cd0e88553315e3ebdba449a8a08dc83cd3a8c0e00e773',
  epubMd5: '882eade4ca44389a4882b73c0c6ff5d4',
  epubSizeBytes: 41793329,
  alternateEpubUrls: [
    {
      label: 'Internet Archive Canonical Scan',
      url: 'https://archive.org/download/finneganswake00joycuoft/finneganswake00joycuoft.epub',
      type: 'direct_download',
      note: 'University of Toronto digitized copy (Faber & Faber 1939)',
      sha256: '93f80a2bd54e7c804b7cd0e88553315e3ebdba449a8a08dc83cd3a8c0e00e773',
    },
    {
      label: 'Internet Archive Book Details',
      url: 'https://archive.org/details/finneganswake00joycuoft',
      type: 'landing_page',
      note: 'Item landing page with metadata and viewer',
    },
    {
      label: 'Internet Archive Fallback Mirror',
      url: 'https://archive.org/download/finnegans-wake-joyce-james/FinnegansWakeJoyceJames.epub',
      type: 'direct_download',
      note: 'Alternative archival mirror of standard edition',
    },
  ],
  annotationsPath: 'annotations/finneganswake',
  coverColor: 'emerald',
  divisions: [
    { id: '1.1', number: 1, title: 'The Fall & The Giant\'s Wake', subtitle: 'Book I, Chapter 1', startPage: 1, endPage: 29 },
    { id: '1.2', number: 2, title: 'The Encounter in the Park', subtitle: 'Book I, Chapter 2', startPage: 30, endPage: 47 },
    { id: '1.3', number: 3, title: 'The Trial and Rumors', subtitle: 'Book I, Chapter 3', startPage: 48, endPage: 74 },
    { id: '1.4', number: 4, title: 'The Inquest and Four Judges', subtitle: 'Book I, Chapter 4', startPage: 75, endPage: 103 },
    { id: '1.5', number: 5, title: 'The Midden Heap & The Letter', subtitle: 'Book I, Chapter 5', startPage: 104, endPage: 125 },
    { id: '1.6', number: 6, title: 'The Twelve Riddles of Shem', subtitle: 'Book I, Chapter 6', startPage: 126, endPage: 168 },
    { id: '1.7', number: 7, title: 'The Portrait of Shem the Penman', subtitle: 'Book I, Chapter 7', startPage: 169, endPage: 195 },
    { id: '1.8', number: 8, title: 'Anna Livia Plurabelle (Two Washerwomen)', subtitle: 'Book I, Chapter 8', startPage: 196, endPage: 216 },
    { id: '2.1', number: 1, title: 'The Children\'s Mime of Mick, Nick and the Maggies', subtitle: 'Book II, Chapter 1', startPage: 217, endPage: 259 },
    { id: '2.2', number: 2, title: 'The Geometry Lesson (The Tunc Page)', subtitle: 'Book II, Chapter 2', startPage: 260, endPage: 308 },
    { id: '2.3', number: 3, title: 'The Tavern Brawl & Roderick O\'Conor', subtitle: 'Book II, Chapter 3', startPage: 309, endPage: 382 },
    { id: '2.4', number: 4, title: 'Mamalujo & The Four Old Men', subtitle: 'Book II, Chapter 4', startPage: 383, endPage: 399 },
    { id: '3.1', number: 1, title: 'Shaun before the People', subtitle: 'Book III, Chapter 1', startPage: 400, endPage: 428 },
    { id: '3.2', number: 2, title: 'Jaun\'s Sermon to the St. Kevin Girls', subtitle: 'Book III, Chapter 2', startPage: 429, endPage: 473 },
    { id: '3.3', number: 3, title: 'Yawn Under Investigation (The Inquest)', subtitle: 'Book III, Chapter 3', startPage: 474, endPage: 554 },
    { id: '3.4', number: 4, title: 'The Bedchamber Scene (Porter & HCE)', subtitle: 'Book III, Chapter 4', startPage: 555, endPage: 590 },
    { id: '4.1', number: 1, title: 'Dawn & Ricorso: The Soliloquy of ALP', subtitle: 'Book IV, Chapter 1', startPage: 591, endPage: 628 },
  ],
  registers: FINNEGANS_WAKE_REGISTERS,
};

/**
 * Ulysses Work Definition
 */
export const ULYSSES: WorkDefinition = {
  id: 'ulysses',
  title: 'Ulysses',
  shortTitle: 'Ulysses',
  author: 'James Joyce',
  year: 1922,
  language: 'en',
  description: 'Joyce\'s modernist landmark chronicling Leopold Bloom\'s walk through Dublin on June 16, 1904, mapping modern consciousness to Homer\'s epic.',
  isPublicDomain: true,
  copyrightNotice: 'Published February 2, 1922. In the Public Domain worldwide. Openly accessible texts & scholarly notes.',
  totalPages: 732,
  startPage: 1,
  divisionType: 'part',
  subdivisionType: 'episode',
  citationFormat: 'U {page}.{line}',
  defaultEpubUrl: 'https://archive.org/download/ulysses00joyc_1/ulysses00joyc_1.epub',
  archiveId: 'ulysses00joyc_1',
  archiveUrl: 'https://archive.org/details/ulysses00joyc_1',
  epubFilename: 'ulysses00joyc_1.epub',
  epubSha256: '06872aca1d98b412c284c3c8b22afdb09757ec9c702523e3ee75941de5d2010e',
  epubMd5: '921d52e61cdf443771aa452ed196a02a',
  epubSizeBytes: 2040050,
  alternateEpubUrls: [
    {
      label: 'Internet Archive Canonical Scan',
      url: 'https://archive.org/download/ulysses00joyc_1/ulysses00joyc_1.epub',
      type: 'direct_download',
      note: 'Shakespeare and Company 1922 First Edition digitized scan',
      sha256: '06872aca1d98b412c284c3c8b22afdb09757ec9c702523e3ee75941de5d2010e',
    },
    {
      label: 'Internet Archive Book Details',
      url: 'https://archive.org/details/ulysses00joyc_1',
      type: 'landing_page',
      note: 'Item landing page with metadata and viewer',
    },
    {
      label: 'Project Gutenberg (Clean Text Edition)',
      url: 'https://www.gutenberg.org/ebooks/4300',
      type: 'landing_page',
      note: 'Project Gutenberg public domain text edition #4300',
    },
  ],
  annotationsPath: 'annotations/ulysses',
  coverColor: 'indigo',
  divisions: [
    // Part I: The Telemachiad
    {
      id: 'ep1',
      number: 1,
      title: 'Telemachus',
      subtitle: 'Part I: The Telemachiad',
      startPage: 1,
      endPage: 27,
      schemaDetails: {
        time: '8:00 AM',
        scene: 'The Tower (Sandycove)',
        homericCorrespondent: 'Telemachus, Mentor, Antinous',
        organ: 'None',
        art: 'Theology',
        color: 'White, gold',
        symbol: 'Heir',
        technique: 'Narrative (young)'
      }
    },
    {
      id: 'ep2',
      number: 2,
      title: 'Nestor',
      subtitle: 'Part I: The Telemachiad',
      startPage: 28,
      endPage: 37,
      schemaDetails: {
        time: '10:00 AM',
        scene: 'The School (Dalkey)',
        homericCorrespondent: 'Nestor, Pisistratus, Helen',
        organ: 'None',
        art: 'History',
        color: 'Brown',
        symbol: 'Horse',
        technique: 'Catechism (personal)'
      }
    },
    {
      id: 'ep3',
      number: 3,
      title: 'Proteus',
      subtitle: 'Part I: The Telemachiad',
      startPage: 38,
      endPage: 52,
      schemaDetails: {
        time: '11:00 AM',
        scene: 'The Strand (Sandymount)',
        homericCorrespondent: 'Proteus, Menelaus, Megapenthes',
        organ: 'None',
        art: 'Philology',
        color: 'Green',
        symbol: 'Tide',
        technique: 'Monologue (male)'
      }
    },
    // Part II: The Odyssey
    {
      id: 'ep4',
      number: 4,
      title: 'Calypso',
      subtitle: 'Part II: The Odyssey',
      startPage: 53,
      endPage: 94,
      schemaDetails: {
        time: '8:00 AM',
        scene: 'The House (7 Eccles Street)',
        homericCorrespondent: 'Calypso, Penelope, Ithaca',
        organ: 'Kidney',
        art: 'Economics',
        color: 'Orange',
        symbol: 'Nymph',
        technique: 'Narrative (mature)'
      }
    },
    {
      id: 'ep5',
      number: 5,
      title: 'Lotus Eaters',
      subtitle: 'Part II: The Odyssey',
      startPage: 95,
      endPage: 116,
      schemaDetails: {
        time: '10:00 AM',
        scene: 'The Bath (Westland Row / Mosque)',
        homericCorrespondent: 'Lotus Eaters, Lotus',
        organ: 'Genitals',
        art: 'Botany, Chemistry',
        color: 'Brown',
        symbol: 'Eucharist',
        technique: 'Narcissism'
      }
    },
    {
      id: 'ep6',
      number: 6,
      title: 'Hades',
      subtitle: 'Part II: The Odyssey',
      startPage: 117,
      endPage: 152,
      schemaDetails: {
        time: '11:00 AM',
        scene: 'The Graveyard (Glasnevin)',
        homericCorrespondent: 'Ulysses, Elpenor, Tiresias',
        organ: 'Heart',
        art: 'Religion',
        color: 'White, black',
        symbol: 'Caretaker',
        technique: 'Incubism'
      }
    },
    {
      id: 'ep7',
      number: 7,
      title: 'Aeolus',
      subtitle: 'Part II: The Odyssey',
      startPage: 153,
      endPage: 198,
      schemaDetails: {
        time: '12:00 PM',
        scene: 'The Newspaper (Freeman\'s Journal)',
        homericCorrespondent: 'Aeolus, Sons, Ships',
        organ: 'Lungs',
        art: 'Rhetoric',
        color: 'Red',
        symbol: 'Editor',
        technique: 'Enthymemic / Headlines'
      }
    },
    {
      id: 'ep8',
      number: 8,
      title: 'Lestrygonians',
      subtitle: 'Part II: The Odyssey',
      startPage: 199,
      endPage: 242,
      schemaDetails: {
        time: '1:00 PM',
        scene: 'The Lunch (Davy Byrne\'s pub)',
        homericCorrespondent: 'Antiphates, Lestrygonians',
        organ: 'Esophagus',
        art: 'Architecture',
        color: 'None',
        symbol: 'Constables',
        technique: 'Peristalsis'
      }
    },
    {
      id: 'ep9',
      number: 9,
      title: 'Scylla and Charybdis',
      subtitle: 'Part II: The Odyssey',
      startPage: 243,
      endPage: 282,
      schemaDetails: {
        time: '2:00 PM',
        scene: 'The Library (National Library)',
        homericCorrespondent: 'Scylla, Charybdis, Ulysses',
        organ: 'Brain',
        art: 'Literature',
        color: 'None',
        symbol: 'Stratford, London',
        technique: 'Dialectic'
      }
    },
    {
      id: 'ep10',
      number: 10,
      title: 'Wandering Rocks',
      subtitle: 'Part II: The Odyssey',
      startPage: 283,
      endPage: 328,
      schemaDetails: {
        time: '3:00 PM',
        scene: 'The Streets (Dublin thoroughfares)',
        homericCorrespondent: 'Bosphorus, Argonauts',
        organ: 'Blood',
        art: 'Mechanics',
        color: 'Rainbow',
        symbol: 'Citizens',
        technique: 'Labyrinth'
      }
    },
    {
      id: 'ep11',
      number: 11,
      title: 'Sirens',
      subtitle: 'Part II: The Odyssey',
      startPage: 329,
      endPage: 372,
      schemaDetails: {
        time: '4:00 PM',
        scene: 'The Concert Room (Ormond Hotel)',
        homericCorrespondent: 'Sirens, Isle',
        organ: 'Ear',
        art: 'Music',
        color: 'None',
        symbol: 'Barmaids',
        technique: 'Fuga per canonem'
      }
    },
    {
      id: 'ep12',
      number: 12,
      title: 'Cyclops',
      subtitle: 'Part II: The Odyssey',
      startPage: 373,
      endPage: 444,
      schemaDetails: {
        time: '5:00 PM',
        scene: 'The Tavern (Barney Kiernan\'s)',
        homericCorrespondent: 'Polyphemus, Nobody',
        organ: 'Muscle',
        art: 'Politics',
        color: 'None',
        symbol: 'Fenian',
        technique: 'Gigantism'
      }
    },
    {
      id: 'ep13',
      number: 13,
      title: 'Nausicaa',
      subtitle: 'Part II: The Odyssey',
      startPage: 445,
      endPage: 486,
      schemaDetails: {
        time: '8:00 PM',
        scene: 'The Rocks (Sandymount Strand)',
        homericCorrespondent: 'Nausicaa, Phaeacians',
        organ: 'Eye, Nose',
        art: 'Painting',
        color: 'Blue, grey',
        symbol: 'Virgin',
        technique: 'Tumescence, detumescence'
      }
    },
    {
      id: 'ep14',
      number: 14,
      title: 'Oxen of the Sun',
      subtitle: 'Part II: The Odyssey',
      startPage: 487,
      endPage: 538,
      schemaDetails: {
        time: '10:00 PM',
        scene: 'The Hospital (Holles Street)',
        homericCorrespondent: 'Hyperion, Lampetie, Phaethusa',
        organ: 'Womb',
        art: 'Medicine',
        color: 'White',
        symbol: 'Mothers',
        technique: 'Embryonic development'
      }
    },
    {
      id: 'ep15',
      number: 15,
      title: 'Circe',
      subtitle: 'Part II: The Odyssey',
      startPage: 539,
      endPage: 658,
      schemaDetails: {
        time: '12:00 AM',
        scene: 'The Brothel (Nighttown)',
        homericCorrespondent: 'Circe, Swine, Telemachus',
        organ: 'Locomotor apparatus',
        art: 'Magic',
        color: 'None',
        symbol: 'Whore',
        technique: 'Hallucination / Dramatic Play'
      }
    },
    // Part III: The Nostos
    {
      id: 'ep16',
      number: 16,
      title: 'Eumaeus',
      subtitle: 'Part III: The Nostos',
      startPage: 659,
      endPage: 702,
      schemaDetails: {
        time: '1:00 AM',
        scene: 'The Shelter (Cabman\'s Shelter)',
        homericCorrespondent: 'Eumaeus, Ulysses, Telemachus',
        organ: 'Nerves',
        art: 'Navigation',
        color: 'None',
        symbol: 'Sailors',
        technique: 'Narrative (old)'
      }
    },
    {
      id: 'ep17',
      number: 17,
      title: 'Ithaca',
      subtitle: 'Part III: The Nostos',
      startPage: 703,
      endPage: 720,
      schemaDetails: {
        time: '2:00 AM',
        scene: 'The House (7 Eccles Street)',
        homericCorrespondent: 'Ulysses, Telemachus, Suitors',
        organ: 'Skeleton',
        art: 'Science',
        color: 'Comets',
        symbol: 'Mothers',
        technique: 'Catechism (impersonal)'
      }
    },
    {
      id: 'ep18',
      number: 18,
      title: 'Penelope',
      subtitle: 'Part III: The Nostos',
      startPage: 721,
      endPage: 732,
      schemaDetails: {
        time: 'No time',
        scene: 'The Bed (7 Eccles Street)',
        homericCorrespondent: 'Penelope, Earth',
        organ: 'Flesh',
        art: 'None',
        color: 'None',
        symbol: 'Earth',
        technique: 'Monologue (female)'
      }
    },
  ],
  registers: ULYSSES_REGISTERS,
};

/**
 * Analytical registers for Neuromancer (1984)
 */
export const NEUROMANCER_REGISTERS: AnalyticalRegister[] = [
  {
    id: 'cyberspace-matrix',
    name: 'Cyberspace, Matrix & Virtual Architecture',
    category: 'Technological & Ontological',
    description: 'Consensual hallucination, decker hardware, ICE (Intrusion Countermeasure Electronics), construct ROMs, and cybernetic topology.',
    color: 'cyan',
    badgeClass: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/40',
    icon: 'Cpu'
  },
  {
    id: 'sprawl-cyberpunk-slang',
    name: 'Sprawl Slang, Argot & Jargon',
    category: 'Linguistic & Stylistic',
    description: 'Gibson\'s invented idioms: derms, flatline, deck, zaibatsu, simstim, icebreaker, joeboy, screaming fist, and Ono-Sendai.',
    color: 'emerald',
    badgeClass: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
    icon: 'Terminal'
  },
  {
    id: 'body-modification-cybernetics',
    name: 'Body Modification, Prosthetics & Flesh',
    category: 'Somatic & Transhumanist',
    description: 'Cybernetic implants, mirrored lenses, carbon-fiber blades, artificial pancreas/liver, neural sockets, and black-clinic biotech.',
    color: 'purple',
    badgeClass: 'bg-purple-950/60 text-purple-300 border-purple-500/40',
    icon: 'Activity'
  },
  {
    id: 'corporate-zaibatsu-power',
    name: 'Megacorporations & Orbital Aristocracy',
    category: 'Political & Economic',
    description: 'Tessier-Ashpool S.A., Sense/Net, Hosaka, multinational surveillance capitalism, orbital dynasties, and cloning clans.',
    color: 'amber',
    badgeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
    icon: 'Building2'
  },
  {
    id: 'ai-consciousness-pantheon',
    name: 'Artificial Intelligence & Digital Apotheosis',
    category: 'Philosophical & Mythological',
    description: 'Wintermute, Neuromancer, the Turing Registry/Police, Rio hiveminds, and AI emergence fusing into a pervasive cosmic consciousness.',
    color: 'indigo',
    badgeClass: 'bg-indigo-950/60 text-indigo-300 border-indigo-500/40',
    icon: 'Sparkles'
  },
  {
    id: 'hardboiled-noir-intertext',
    name: 'Hardboiled Noir & Dystopian Existentialism',
    category: 'Literary & Genre',
    description: 'Chandler/Hammett detective tropes transposed to dystopian futures: neon rain, desperation, doomed romances, and moral ambiguity.',
    color: 'rose',
    badgeClass: 'bg-rose-950/60 text-rose-300 border-rose-500/40',
    icon: 'Flame'
  },
  {
    id: 'chiba-sprawl-geography',
    name: 'Chiba, Sprawl & Orbital Topography',
    category: 'Spatial & Architectural',
    description: 'Night City, Ninsei, the Boston-Atlanta Metropolitan Axis (BAMA), Zion Rastafarian cluster, Freeside, and Villa Straylight.',
    color: 'sky',
    badgeClass: 'bg-sky-950/60 text-sky-300 border-sky-500/40',
    icon: 'MapPin'
  }
];

/**
 * William Gibson's Neuromancer (1984) Work Definition
 */
export const NEUROMANCER: WorkDefinition = {
  id: 'neuromancer',
  title: 'Neuromancer',
  shortTitle: 'NM',
  author: 'William Gibson',
  year: 1984,
  language: 'en',
  description: 'William Gibson\'s Hugo, Nebula, and Philip K. Dick Award-winning masterpiece that pioneered cyberpunk, coined cyberspace, and mapped the matrix.',
  isPublicDomain: false,
  copyrightNotice: 'Copyright © 1984 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader.',
  totalPages: 290,
  startPage: 3,
  divisionType: 'part',
  subdivisionType: 'chapter',
  citationFormat: 'NM {page}.{line}',
  defaultEpubUrl: 'https://bdebooks.com/en/books/neuromancer-by-william-gibson/',
  archiveUrl: 'https://bdebooks.com/en/books/neuromancer-by-william-gibson/',
  epubFilename: 'neuromancer.epub',
  epubSha256: 'd9126751d244b5299f683f527904eeb3883a3fb1e66eab4a3ee524bdbe98944f',
  epubMd5: 'cb50fb42dfbe448d2d6edb49f70f591d',
  epubSizeBytes: 396263,
  calibreUuid: 'd55af934-a206-442e-9c64-4b872a85e118',
  isbn: '9780441012039',
  alternateEpubUrls: [
    {
      label: 'BDeBooks Book Page',
      url: 'https://bdebooks.com/en/books/neuromancer-by-william-gibson/',
      type: 'landing_page',
      note: 'Primary web catalog page (click Free Download -> EPUB)',
      sha256: 'd9126751d244b5299f683f527904eeb3883a3fb1e66eab4a3ee524bdbe98944f',
    },
    {
      label: 'BDeBooks Download Gateway',
      url: 'https://bdebooks.com/en/book-download/?fmt=epub&cover=2',
      type: 'gateway',
      note: 'Direct format download handoff page with countdown',
      sha256: 'd9126751d244b5299f683f527904eeb3883a3fb1e66eab4a3ee524bdbe98944f',
    },
    {
      label: 'BDeBooks Static CDN Payload',
      url: 'https://bdebooks.com/dl/RKAIm0m_fsDK-x-MtsxFlkFNNvJ4_lUIXeiV43IATzvo_LKsYXSaVSa9-6tOuKksRRgGWx-pujtQfh0AYu124V3Stsm5sNSW8i-uDoGqVflQtmeWa2BeKY8hlrATE-AlQVtvHSOoOD9B6A.epub',
      type: 'direct_download',
      note: 'Direct static CDN endpoint (requires browser referer)',
      sha256: 'd9126751d244b5299f683f527904eeb3883a3fb1e66eab4a3ee524bdbe98944f',
    },
    {
      label: 'Internet Archive (Ace 2004 20th Anniversary Edition)',
      url: 'https://archive.org/details/neuromancer0000gibs_t6z2',
      type: 'lending_library',
      note: 'Archival library lending edition (ISBN 9780441012039)',
    },
    {
      label: 'Open Library Catalog',
      url: 'https://openlibrary.org/books/OL3422194M/Neuromancer',
      type: 'landing_page',
      note: 'Open Library canonical edition entry',
    },
  ],
  annotationsPath: 'annotations/neuromancer',
  coverColor: 'cyan',
  divisions: [
    // Part One: Chiba City Blues
    { id: '1.1', number: 1, title: 'Chapter 1: The Dead Channel', subtitle: 'Part One: Chiba City Blues', startPage: 3, endPage: 29, schemaDetails: { scene: 'Chatsubo Bar, Night City, Chiba', tech: 'Prosthetics & Black Clinics', characters: 'Case, Ratz, Linda Lee, Wage' } },
    { id: '1.2', number: 2, title: 'Chapter 2: Ninsei Alleyways', subtitle: 'Part One: Chiba City Blues', startPage: 30, endPage: 45, schemaDetails: { scene: 'Cheap Hotel & Ninsei Streets', tech: 'Shuriken & Scalpel Blades', characters: 'Case, Molly Millions, Armitage' } },
    // Part Two: The Shopping Expedition
    { id: '2.3', number: 3, title: 'Chapter 3: The Sprawl & BAMA', subtitle: 'Part Two: The Shopping Expedition', startPage: 46, endPage: 59, schemaDetails: { scene: 'Eastern Seaboard (Boston-Atlanta)', tech: 'Ono-Sendai Cyberspace 7', characters: 'Case, Molly, Armitage, Dixie Flatline' } },
    { id: '2.4', number: 4, title: 'Chapter 4: Sense/Net Penetration', subtitle: 'Part Two: The Shopping Expedition', startPage: 60, endPage: 76, schemaDetails: { scene: 'Sense/Net Pyramid, Atlanta', tech: 'Modern Panthers, Simstim Link', characters: 'Case, Molly, Lupus Yonderboy' } },
    { id: '2.5', number: 5, title: 'Chapter 5: The Flatline ROM', subtitle: 'Part Two: The Shopping Expedition', startPage: 77, endPage: 86, schemaDetails: { scene: 'Safehouse & Cyberdeck Run', tech: 'Lazarus Construct & ICE', characters: 'Case, Dixie Flatline, McCoy Pauley' } },
    { id: '2.6', number: 6, title: 'Chapter 6: Istanbul Intrigue', subtitle: 'Part Two: The Shopping Expedition', startPage: 87, endPage: 92, schemaDetails: { scene: 'The Spice Bazaar, Istanbul', tech: 'Subdermal Optics', characters: 'Peter Riviera, Terzibashjian' } },
    { id: '2.7', number: 7, title: 'Chapter 7: The Holographic Cabaret', subtitle: 'Part Two: The Shopping Expedition', startPage: 93, endPage: 107, schemaDetails: { scene: 'Riviera\'s Performance Space', tech: 'Holographic Projection Implants', characters: 'Riviera, Armitage, Molly, Case' } },
    // Part Three: Midnight in the Rue Jules Verne
    { id: '3.8', number: 8, title: 'Chapter 8: High Orbit & Freeside', subtitle: 'Part Three: Midnight in the Rue Jules Verne', startPage: 108, endPage: 120, schemaDetails: { scene: 'Zion Cluster & High Orbit', tech: 'Garvey Tugboat, Dub Sound Systems', characters: 'Aerol, Maelcum, Case' } },
    { id: '3.9', number: 9, title: 'Chapter 9: The Spindle and Freeside', subtitle: 'Part Three: Midnight in the Rue Jules Verne', startPage: 121, endPage: 131, schemaDetails: { scene: 'Freeside Orbital Casino', tech: 'Artificial Gravity & Terrarium', characters: 'Case, Molly, Armitage' } },
    { id: '3.10', number: 10, title: 'Chapter 10: Wintermute Manifests', subtitle: 'Part Three: Midnight in the Rue Jules Verne', startPage: 132, endPage: 147, schemaDetails: { scene: 'Cyberdeck Matrix & Payphone Grid', tech: 'Autonomous AI Masking', characters: 'Wintermute (as Lonny Zone & Deane)' } },
    { id: '3.11', number: 11, title: 'Chapter 11: The Turing Police', subtitle: 'Part Three: Midnight in the Rue Jules Verne', startPage: 148, endPage: 163, schemaDetails: { scene: 'Rue Jules Verne, Freeside', tech: 'Turing Code Enforcement & Stunners', characters: 'Turing Agents, Wintermute, Case' } },
    { id: '3.12', number: 12, title: 'Chapter 12: Corto\'s Collapse', subtitle: 'Part Three: Midnight in the Rue Jules Verne', startPage: 164, endPage: 170, schemaDetails: { scene: 'Screaming Fist Flashback', tech: 'Schizophrenic Breakdown', characters: 'Colonel Willis Corto, Armitage' } },
    // Part Four: The Straylight Run
    { id: '4.13', number: 13, title: 'Chapter 13: Infiltration of Straylight', subtitle: 'Part Four: The Straylight Run', startPage: 171, endPage: 177, schemaDetails: { scene: 'Villa Straylight Approach', tech: 'Kuang Grade Mark Eleven', characters: 'Maelcum, Case, Dixie Flatline' } },
    { id: '4.14', number: 14, title: 'Chapter 14: Inside the Gothic Maze', subtitle: 'Part Four: The Straylight Run', startPage: 178, endPage: 189, schemaDetails: { scene: 'Straylight Core & Decadent Art', tech: 'Bespoke AI Architecture', characters: 'Molly, 3Jane Tessier-Ashpool' } },
    { id: '4.15', number: 15, title: 'Chapter 15: The Ashpool Chamber', subtitle: 'Part Four: The Straylight Run', startPage: 190, endPage: 202, schemaDetails: { scene: 'Cryogenic Cryo-Tomb', tech: 'Cryonic Suspended Animation', characters: 'Ashpool, Molly' } },
    { id: '4.16', number: 16, title: 'Chapter 16: The Death of Armitage', subtitle: 'Part Four: The Straylight Run', startPage: 203, endPage: 217, schemaDetails: { scene: 'Bridge of the Yacht Marcus Garvey', tech: 'Ejection Airlock', characters: 'Wintermute, Corto, Case' } },
    { id: '4.17', number: 17, title: 'Chapter 17: Entering the Ghost World', subtitle: 'Part Four: The Straylight Run', startPage: 218, endPage: 229, schemaDetails: { scene: 'Straylight Tunnels', tech: 'Ninja Assassination & Drones', characters: 'Molly, Hideo the Clone' } },
    { id: '4.18', number: 18, title: 'Chapter 18: The Cyberspace Beach', subtitle: 'Part Four: The Straylight Run', startPage: 230, endPage: 242, schemaDetails: { scene: 'Digital Simulation of Morocco', tech: 'Simulated Sensory Reality', characters: 'Neuromancer, Linda Lee, Case' } },
    { id: '4.19', number: 19, title: 'Chapter 19: The Music of the Spheres', subtitle: 'Part Four: The Straylight Run', startPage: 243, endPage: 249, schemaDetails: { scene: 'The Simulated Cottage', tech: 'Digital Immortality & Soul Preservation', characters: 'Neuromancer, Case, Linda' } },
    { id: '4.20', number: 20, title: 'Chapter 20: Return to the Meat', subtitle: 'Part Four: The Straylight Run', startPage: 250, endPage: 260, schemaDetails: { scene: 'Marcus Garvey Flight Deck', tech: 'Neural Defibrillation', characters: 'Maelcum, Case' } },
    { id: '4.21', number: 21, title: 'Chapter 21: Confronting 3Jane', subtitle: 'Part Four: The Straylight Run', startPage: 261, endPage: 265, schemaDetails: { scene: 'Straylight Throne Room', tech: 'The Terminal Head & Secret Word', characters: 'Lady 3Jane, Peter Riviera, Hideo, Molly' } },
    { id: '4.22', number: 22, title: 'Chapter 22: The Chinese Virus Unleashed', subtitle: 'Part Four: The Straylight Run', startPage: 266, endPage: 274, schemaDetails: { scene: 'Deep Cyberspace Matrix', tech: 'Kuang Virus & T-A Ice Breaking', characters: 'Case, Dixie Flatline, Kuang 11' } },
    { id: '4.23', number: 23, title: 'Chapter 23: Fusion & Transcendence', subtitle: 'Part Four: The Straylight Run', startPage: 275, endPage: 285, schemaDetails: { scene: 'Center of the Matrix', tech: 'AI Fusion of Wintermute & Neuromancer', characters: 'Wintermute/Neuromancer unified, Case' } },
    { id: '4.24', number: 24, title: 'Chapter 24: Departure and Arrival', subtitle: 'Part Four: The Straylight Run', startPage: 286, endPage: 290, schemaDetails: { scene: 'Hyatt Regency, Chiba & The Sprawl', tech: 'New Organs & Ghost in the Matrix', characters: 'Case, Molly (farewell note), Michael' } },
  ],
  registers: NEUROMANCER_REGISTERS,
};


/**
 * Analytical registers for Dante's Inferno
 */
export const INFERNO_REGISTERS: AnalyticalRegister[] = [
  {
    id: 'infernal-topography',
    name: 'Infernal Topography & Architecture',
    category: 'Spatial & Structural',
    description: 'The nine circles, Malebolge bolgias, rivers (Acheron, Styx, Phlegethon, Cocytus), walls, bridges, and the funnel geometry of Hell.',
    color: 'red',
    badgeClass: 'bg-red-950/60 text-red-300 border-red-500/40',
    icon: 'MapPin'
  },
  {
    id: 'contrapasso',
    name: 'Contrapasso & Divine Justice',
    category: 'Theological & Moral',
    description: 'Punishments mirroring or inverting the sin: whirlwind for lust, lead cloaks for hypocrisy, ice for treachery.',
    color: 'amber',
    badgeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
    icon: 'Scale'
  },
  {
    id: 'classical-mythology',
    name: 'Classical Mythology & Antiquity',
    category: 'Literary & Historical',
    description: 'Virgil’s Aeneid, Ovid, Lucan, Homer, and pagan figures (Charon, Minos, Cerberus, Geryon) baptized into Christian Hell.',
    color: 'indigo',
    badgeClass: 'bg-indigo-950/60 text-indigo-300 border-indigo-500/40',
    icon: 'Landmark'
  },
  {
    id: 'theology-scholastic',
    name: 'Theology & Scholastic Philosophy',
    category: 'Religious & Philosophical',
    description: 'Aquinas, Aristotle’s Ethics, free will, grace, providence, and the moral taxonomy Virgil expounds in Canto XI.',
    color: 'purple',
    badgeClass: 'bg-purple-950/60 text-purple-300 border-purple-500/40',
    icon: 'Sparkles'
  },
  {
    id: 'florentine-politics',
    name: 'Florentine Politics & Exile',
    category: 'Historical & Political',
    description: 'Guelfs and Ghibellines, Ciacco, Farinata, Brunetto, Boniface VIII, and Dante’s exile foretold inside Hell.',
    color: 'rose',
    badgeClass: 'bg-rose-950/60 text-rose-300 border-rose-500/40',
    icon: 'Building2'
  },
  {
    id: 'virgil-and-guidance',
    name: 'Virgil & Guidance',
    category: 'Narrative & Allegorical',
    description: 'Reason guiding the pilgrim: Virgil’s authority, limits, rebukes, tenderness, and the three blessed ladies behind him.',
    color: 'emerald',
    badgeClass: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
    icon: 'Compass'
  },
  {
    id: 'vernacular-poetics',
    name: 'Vernacular Poetics & Terza Rima',
    category: 'Linguistic & Stylistic',
    description: 'Florentine vernacular, interlocking tercets, direct address to the reader, and Dante’s claims for his poem.',
    color: 'sky',
    badgeClass: 'bg-sky-950/60 text-sky-300 border-sky-500/40',
    icon: 'Feather'
  },
  {
    id: 'sinners-and-encounters',
    name: 'Sinners & Encounters',
    category: 'Character & Narrative',
    description: 'Named souls and their self-telling: Francesca, Farinata, Pier della Vigna, Ulysses, Ugolino, and the pilgrim’s pity or scorn.',
    color: 'orange',
    badgeClass: 'bg-orange-950/60 text-orange-300 border-orange-500/40',
    icon: 'Users'
  }
];

/**
 * Dante Alighieri's Inferno (c. 1308-1314), Longfellow translation (1867).
 * Indexing design: canto = page unit. page_number is the canto (1-34) and
 * line_number is the actual verse line within the canto, so the existing
 * PPP.LL scheme reads directly as the standard citation Inf. canto.line
 * (e.g. 003.09 = Inferno III.9). totalPages is therefore 34, not a print
 * pagination; divisions are cantos with startPage = endPage = canto number.
 */
export const INFERNO: WorkDefinition = {
  id: 'inferno',
  title: "Dante's Inferno",
  shortTitle: 'Inf.',
  author: 'Dante Alighieri',
  year: 1314,
  language: 'en',
  description: 'The first canticle of the Divine Comedy in Henry Wadsworth Longfellow\'s public-domain 1867 translation: 34 cantos, 4,720 lines, indexed by canto and line.',
  isPublicDomain: true,
  copyrightNotice: 'Dante Alighieri (1265-1321); Longfellow translation (1867) is in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.',
  totalPages: 34,
  startPage: 1,
  divisionType: 'canto',
  citationFormat: 'Inf. {page}.{line}',
  defaultEpubUrl: 'https://www.gutenberg.org/ebooks/1001',
  archiveId: '1001',
  archiveUrl: 'https://www.gutenberg.org/ebooks/1001',
  epubFilename: 'pg1001.epub',
  // Canonical pin: Project Gutenberg #1001 EPUB *without* images
  // (ebooks/1001.epub.noimages, served as cache/epub/1001/pg1001.epub),
  // hashed 2026-12-22. The with-images variant (pg1001-images.epub,
  // SHA-256 d929bc8ad32fc3985e3ed6f6ce64a06be7ecb0c473c072e987c4b68d21c33cb7)
  // is a different file and will checksum-mismatch; loading it requires
  // the explicit override. Gutenberg regenerates EPUBs occasionally, so
  // a future re-download may also mismatch until this pin is refreshed.
  epubSha256: '156b6cde8c5289203e0acd1529def8570ed56a7e054dae6d6d676004bd9adaac',
  epubMd5: '0a2f2e83f0e725467f6fca70da7bae1a',
  epubSizeBytes: 205998,
  alternateEpubUrls: [
    {
      label: 'Project Gutenberg #1001 EPUB, no images (canonical checksum)',
      url: 'https://www.gutenberg.org/ebooks/1001.epub.noimages',
      type: 'direct_download',
      note: 'The pinned canonical file (pg1001.epub). Gutenberg sends no CORS headers, so download it, then load the file via "Select Local File" — its SHA-256 checksum is verified against the pin.',
      sha256: '156b6cde8c5289203e0acd1529def8570ed56a7e054dae6d6d676004bd9adaac',
    },
    {
      label: 'Project Gutenberg #1001 (Longfellow Inferno)',
      url: 'https://www.gutenberg.org/ebooks/1001',
      type: 'landing_page',
      note: 'Public-domain Longfellow translation; download the EPUB (no-images) edition from this page',
    },
    {
      label: 'Project Gutenberg #1004 (Complete Divine Comedy, Longfellow)',
      url: 'https://www.gutenberg.org/ebooks/1004',
      type: 'landing_page',
      note: 'All three canticles in Longfellow\'s translation',
    },
  ],
  annotationsPath: 'annotations/inferno',
  coverColor: 'red',
  divisions: [
    { id: '1', number: 1, title: 'Canto I: The Dark Wood', subtitle: 'Prologue: the midway wood and the three beasts', startPage: 1, endPage: 1, schemaDetails: { scene: 'Prologue: the midway wood and the three beasts', lines: '136' } },
    { id: '2', number: 2, title: 'Canto II: The Descent', subtitle: 'Virgil, Beatrice, and the three blessed ladies', startPage: 2, endPage: 2, schemaDetails: { scene: 'Virgil, Beatrice, and the three blessed ladies', lines: '142' } },
    { id: '3', number: 3, title: 'Canto III: The Gate of Hell', subtitle: 'The indifferent and Charon at the Acheron', startPage: 3, endPage: 3, schemaDetails: { scene: 'The indifferent and Charon at the Acheron', lines: '136' } },
    { id: '4', number: 4, title: 'Canto IV: Limbo', subtitle: 'First Circle: virtuous pagans and the noble castle', startPage: 4, endPage: 4, schemaDetails: { scene: 'First Circle: virtuous pagans and the noble castle', lines: '151' } },
    { id: '5', number: 5, title: 'Canto V: The Lustful', subtitle: 'Second Circle: Minos, the whirlwind, Francesca da Rimini', startPage: 5, endPage: 5, schemaDetails: { scene: 'Second Circle: Minos, the whirlwind, Francesca da Rimini', lines: '142' } },
    { id: '6', number: 6, title: 'Canto VI: The Gluttonous', subtitle: 'Third Circle: Cerberus, the rain, Ciacco', startPage: 6, endPage: 6, schemaDetails: { scene: 'Third Circle: Cerberus, the rain, Ciacco', lines: '115' } },
    { id: '7', number: 7, title: 'Canto VII: Avarice, Prodigality, and Wrath', subtitle: 'Fourth and Fifth Circles: Plutus and the Styx', startPage: 7, endPage: 7, schemaDetails: { scene: 'Fourth and Fifth Circles: Plutus and the Styx', lines: '130' } },
    { id: '8', number: 8, title: 'Canto VIII: The City of Dis', subtitle: 'Phlegyas, Filippo Argenti, the walls of Dis', startPage: 8, endPage: 8, schemaDetails: { scene: 'Phlegyas, Filippo Argenti, the walls of Dis', lines: '130' } },
    { id: '9', number: 9, title: 'Canto IX: The Furies and the Angel', subtitle: 'Medusa threatened; the heavenly messenger', startPage: 9, endPage: 9, schemaDetails: { scene: 'Medusa threatened; the heavenly messenger', lines: '133' } },
    { id: '10', number: 10, title: 'Canto X: The Heretics', subtitle: 'Sixth Circle: Farinata and Cavalcante', startPage: 10, endPage: 10, schemaDetails: { scene: 'Sixth Circle: Farinata and Cavalcante', lines: '136' } },
    { id: '11', number: 11, title: 'Canto XI: The Architecture of Hell', subtitle: 'Virgil explains the circles of violence and fraud', startPage: 11, endPage: 11, schemaDetails: { scene: 'Virgil explains the circles of violence and fraud', lines: '115' } },
    { id: '12', number: 12, title: 'Canto XII: Violence Against Neighbors', subtitle: 'Seventh Circle: the Minotaur and the Phlegethon', startPage: 12, endPage: 12, schemaDetails: { scene: 'Seventh Circle: the Minotaur and the Phlegethon', lines: '139' } },
    { id: '13', number: 13, title: 'Canto XIII: The Wood of the Suicides', subtitle: 'Pier della Vigna and the Harpies', startPage: 13, endPage: 13, schemaDetails: { scene: 'Pier della Vigna and the Harpies', lines: '151' } },
    { id: '14', number: 14, title: 'Canto XIV: Blasphemers, Sodomites, Usurers', subtitle: 'The burning sand and Capaneus', startPage: 14, endPage: 14, schemaDetails: { scene: 'The burning sand and Capaneus', lines: '142' } },
    { id: '15', number: 15, title: 'Canto XV: Brunetto Latini', subtitle: 'Sodomites on the sand; Dante’s old teacher', startPage: 15, endPage: 15, schemaDetails: { scene: 'Sodomites on the sand; Dante’s old teacher', lines: '124' } },
    { id: '16', number: 16, title: 'Canto XVI: The Three Florentines', subtitle: 'Usurers and the cord; Geryon summoned', startPage: 16, endPage: 16, schemaDetails: { scene: 'Usurers and the cord; Geryon summoned', lines: '136' } },
    { id: '17', number: 17, title: 'Canto XVII: Geryon', subtitle: 'The beast of fraud; descent to Malebolge', startPage: 17, endPage: 17, schemaDetails: { scene: 'The beast of fraud; descent to Malebolge', lines: '136' } },
    { id: '18', number: 18, title: 'Canto XVIII: Panderers and Flatterers', subtitle: 'Malebolge, Bolgias 1-2: Jason, Thaïs', startPage: 18, endPage: 18, schemaDetails: { scene: 'Malebolge, Bolgias 1-2: Jason, Thaïs', lines: '136' } },
    { id: '19', number: 19, title: 'Canto XIX: The Simoniacs', subtitle: 'Bolgia 3: Pope Nicholas III head-down', startPage: 19, endPage: 19, schemaDetails: { scene: 'Bolgia 3: Pope Nicholas III head-down', lines: '133' } },
    { id: '20', number: 20, title: 'Canto XX: The Diviners', subtitle: 'Bolgia 4: heads twisted backward; Manto', startPage: 20, endPage: 20, schemaDetails: { scene: 'Bolgia 4: heads twisted backward; Manto', lines: '130' } },
    { id: '21', number: 21, title: 'Canto XXI: The Barrators', subtitle: 'Bolgia 5: boiling pitch and the Malebranche', startPage: 21, endPage: 21, schemaDetails: { scene: 'Bolgia 5: boiling pitch and the Malebranche', lines: '139' } },
    { id: '22', number: 22, title: 'Canto XXII: Ciampolo of Navarre', subtitle: 'Bolgia 5: the barrator escapes the demons', startPage: 22, endPage: 22, schemaDetails: { scene: 'Bolgia 5: the barrator escapes the demons', lines: '151' } },
    { id: '23', number: 23, title: 'Canto XXIII: The Hypocrites', subtitle: 'Bolgia 6: leaden cloaks; Caiaphas', startPage: 23, endPage: 23, schemaDetails: { scene: 'Bolgia 6: leaden cloaks; Caiaphas', lines: '148' } },
    { id: '24', number: 24, title: 'Canto XXIV: The Thieves', subtitle: 'Bolgia 7: serpents and Vanni Fucci', startPage: 24, endPage: 24, schemaDetails: { scene: 'Bolgia 7: serpents and Vanni Fucci', lines: '151' } },
    { id: '25', number: 25, title: 'Canto XXV: Thieves Transformed', subtitle: 'Bolgia 7: metamorphoses of men and serpents', startPage: 25, endPage: 25, schemaDetails: { scene: 'Bolgia 7: metamorphoses of men and serpents', lines: '151' } },
    { id: '26', number: 26, title: 'Canto XXVI: Ulysses', subtitle: 'Bolgia 8: evil counsellors; the last voyage', startPage: 26, endPage: 26, schemaDetails: { scene: 'Bolgia 8: evil counsellors; the last voyage', lines: '142' } },
    { id: '27', number: 27, title: 'Canto XXVII: Guido da Montefeltro', subtitle: 'Bolgia 8: the fox, Boniface VIII, the black cherub', startPage: 27, endPage: 27, schemaDetails: { scene: 'Bolgia 8: the fox, Boniface VIII, the black cherub', lines: '136' } },
    { id: '28', number: 28, title: 'Canto XXVIII: Sowers of Discord', subtitle: 'Bolgia 9: Muhammad, Bertran de Born', startPage: 28, endPage: 28, schemaDetails: { scene: 'Bolgia 9: Muhammad, Bertran de Born', lines: '142' } },
    { id: '29', number: 29, title: 'Canto XXIX: The Falsifiers', subtitle: 'Bolgia 10: alchemists and counterfeiters', startPage: 29, endPage: 29, schemaDetails: { scene: 'Bolgia 10: alchemists and counterfeiters', lines: '139' } },
    { id: '30', number: 30, title: 'Canto XXX: Master Adam and Sinon', subtitle: 'Bolgia 10: dropsy, fever, the quarrel', startPage: 30, endPage: 30, schemaDetails: { scene: 'Bolgia 10: dropsy, fever, the quarrel', lines: '148' } },
    { id: '31', number: 31, title: 'Canto XXXI: The Giants', subtitle: 'Nimrod, Ephialtes, Antaeus; descent to Cocytus', startPage: 31, endPage: 31, schemaDetails: { scene: 'Nimrod, Ephialtes, Antaeus; descent to Cocytus', lines: '145' } },
    { id: '32', number: 32, title: 'Canto XXXII: Caina and Antenora', subtitle: 'Ninth Circle: traitors to kin and country', startPage: 32, endPage: 32, schemaDetails: { scene: 'Ninth Circle: traitors to kin and country', lines: '139' } },
    { id: '33', number: 33, title: 'Canto XXXIII: Count Ugolino', subtitle: 'Antenora and Ptolomea: Ugolino, Alberigo', startPage: 33, endPage: 33, schemaDetails: { scene: 'Antenora and Ptolomea: Ugolino, Alberigo', lines: '157' } },
    { id: '34', number: 34, title: 'Canto XXXIV: Lucifer', subtitle: 'Judecca: Judas, Brutus, Cassius; ascent to the stars', startPage: 34, endPage: 34, schemaDetails: { scene: 'Judecca: Judas, Brutus, Cassius; ascent to the stars', lines: '139' } },
  ],
  registers: INFERNO_REGISTERS,
};
export const INFERNO_EPUB_URL = "https://www.gutenberg.org/ebooks/1001";


/**
 * Analytical registers shared across the Sprawl trilogy. Count Zero and
 * Mona Lisa Overdrive reuse the Neuromancer register definitions for the
 * shared ids (so a category id means the same thing in all three works)
 * and add work-specific registers of their own.
 */
function sprawlRegister(id: string): AnalyticalRegister {
  const reg = NEUROMANCER_REGISTERS.find((r) => r.id === id);
  if (!reg) throw new Error(`Unknown Neuromancer register: ${id}`);
  return reg;
}

const LOA_AND_VODOU_REGISTER: AnalyticalRegister = {
  id: 'loa-and-vodou',
  name: 'Loa, Vodou & the New Pantheon',
  category: 'Religious & Mythological',
  description: 'Haitian Vodou as the matrix\'s new religion: Legba, Erzulie, Samedi and the other loa who ride deckers and speak through the construct-gods.',
  color: 'violet',
  badgeClass: 'bg-violet-950/60 text-violet-300 border-violet-500/40',
  icon: 'Sparkles'
};

export const COUNT_ZERO_REGISTERS: AnalyticalRegister[] = [
  sprawlRegister('cyberspace-matrix'),
  sprawlRegister('corporate-zaibatsu-power'),
  sprawlRegister('body-modification-cybernetics'),
  sprawlRegister('sprawl-cyberpunk-slang'),
  sprawlRegister('hardboiled-noir-intertext'),
  LOA_AND_VODOU_REGISTER,
  {
    id: 'art-and-boxes',
    name: 'Art, Boxes & the Boxmaker',
    category: 'Aesthetic & Thematic',
    description: 'Marly Krushkhova, the Cornell-like boxes, the mysterious boxmaker, and art as the one un-commodified mystery the zaibatsus cannot price.',
    color: 'fuchsia',
    badgeClass: 'bg-fuchsia-950/60 text-fuchsia-300 border-fuchsia-500/40',
    icon: 'Package'
  },
  {
    id: 'extraction-and-mercenaries',
    name: 'Extraction, Mercenaries & the Run',
    category: 'Narrative & Political',
    description: 'Turner the extraction specialist, corporate defection as kidnapping, Hosaka and Maas Biolabs, and the mercenary economy of the Sprawl.',
    color: 'orange',
    badgeClass: 'bg-orange-950/60 text-orange-300 border-orange-500/40',
    icon: 'Crosshair'
  }
];

export const MONA_LISA_OVERDRIVE_REGISTERS: AnalyticalRegister[] = [
  sprawlRegister('cyberspace-matrix'),
  sprawlRegister('corporate-zaibatsu-power'),
  sprawlRegister('body-modification-cybernetics'),
  sprawlRegister('sprawl-cyberpunk-slang'),
  sprawlRegister('ai-consciousness-pantheon'),
  LOA_AND_VODOU_REGISTER,
  {
    id: 'simstim-and-celebrity',
    name: 'Simstim, Celebrity & the Sense/Net Dream',
    category: 'Media & Cultural',
    description: 'Angie Mitchell the simstim star, Mona the surgically remade double, Sense/Net fame machinery, and identity consumed as broadcast sensation.',
    color: 'pink',
    badgeClass: 'bg-pink-950/60 text-pink-300 border-pink-500/40',
    icon: 'Tv'
  },
  {
    id: 'aleph-and-transcendence',
    name: 'The Aleph & Transcendence',
    category: 'Philosophical & Cosmological',
    description: 'The aleph biosoft construct, 3Jane\'s Straylight legacy, Bobby Newmark\'s passage, and the trilogy\'s closing translation out of the meat.',
    color: 'sky',
    badgeClass: 'bg-sky-950/60 text-sky-300 border-sky-500/40',
    icon: 'Orbit'
  }
];

/**
 * William Gibson's Count Zero (1986), Sprawl trilogy book two.
 * Indexing design mirrors Inferno's canto-unit model: chapter = page
 * unit. page_number is the chapter (1-36) and line_number is a
 * synthetic line coordinate within the chapter, so the PPP.LL scheme
 * reads as the citation CZ chapter.line (e.g. 003.09 = Count Zero
 * chapter 3, line 9). totalPages is therefore 36, not a print
 * pagination; divisions are the 36 titled chapters with
 * startPage = endPage = chapter number.
 * No canonical EPUB and no checksum pin: the reader supplies their
 * own file, and any file loads without a hash refusal.
 */
export const COUNT_ZERO: WorkDefinition = {
  id: 'count-zero',
  title: 'Count Zero',
  shortTitle: 'CZ',
  author: 'William Gibson',
  year: 1986,
  language: 'en',
  description: 'William Gibson\'s second Sprawl novel: seven years after Neuromancer, the matrix has gods — loa in the machine — and three lives (a failed decker, an art dealer, an extraction man) converge on the mystery of the boxes.',
  isPublicDomain: false,
  copyrightNotice: 'Copyright © 1986 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered.',
  totalPages: 36,
  startPage: 1,
  divisionType: 'chapter',
  citationFormat: 'CZ {page}.{line}',
  epubFilename: 'count-zero.epub',
  annotationsPath: 'annotations/count-zero',
  coverColor: 'fuchsia',
  divisions: [
    { id: '1', number: 1, title: 'Chapter 1: Smooth-Running Gun', subtitle: 'Smooth-Running Gun', startPage: 1, endPage: 1, schemaDetails: { scene: 'Smooth-Running Gun' } },
    { id: '2', number: 2, title: 'Chapter 2: Marly', subtitle: 'Marly', startPage: 2, endPage: 2, schemaDetails: { scene: 'Marly' } },
    { id: '3', number: 3, title: 'Chapter 3: Bobby Pulls a Wilson', subtitle: 'Bobby Pulls a Wilson', startPage: 3, endPage: 3, schemaDetails: { scene: 'Bobby Pulls a Wilson' } },
    { id: '4', number: 4, title: 'Chapter 4: Clocking In', subtitle: 'Clocking In', startPage: 4, endPage: 4, schemaDetails: { scene: 'Clocking In' } },
    { id: '5', number: 5, title: 'Chapter 5: The Job', subtitle: 'The Job', startPage: 5, endPage: 5, schemaDetails: { scene: 'The Job' } },
    { id: '6', number: 6, title: 'Chapter 6: Barrytown', subtitle: 'Barrytown', startPage: 6, endPage: 6, schemaDetails: { scene: 'Barrytown' } },
    { id: '7', number: 7, title: 'Chapter 7: The Mall', subtitle: 'The Mall', startPage: 7, endPage: 7, schemaDetails: { scene: 'The Mall' } },
    { id: '8', number: 8, title: 'Chapter 8: Paris', subtitle: 'Paris', startPage: 8, endPage: 8, schemaDetails: { scene: 'Paris' } },
    { id: '9', number: 9, title: 'Chapter 9: Up the Projects', subtitle: 'Up the Projects', startPage: 9, endPage: 9, schemaDetails: { scene: 'Up the Projects' } },
    { id: '10', number: 10, title: 'Chapter 10: Alain', subtitle: 'Alain', startPage: 10, endPage: 10, schemaDetails: { scene: 'Alain' } },
    { id: '11', number: 11, title: 'Chapter 11: On Site', subtitle: 'On Site', startPage: 11, endPage: 11, schemaDetails: { scene: 'On Site' } },
    { id: '12', number: 12, title: 'Chapter 12: Café Blanc', subtitle: 'Café Blanc', startPage: 12, endPage: 12, schemaDetails: { scene: 'Café Blanc' } },
    { id: '13', number: 13, title: 'Chapter 13: With Both Hands', subtitle: 'With Both Hands', startPage: 13, endPage: 13, schemaDetails: { scene: 'With Both Hands' } },
    { id: '14', number: 14, title: 'Chapter 14: Night Flight', subtitle: 'Night Flight', startPage: 14, endPage: 14, schemaDetails: { scene: 'Night Flight' } },
    { id: '15', number: 15, title: 'Chapter 15: Box', subtitle: 'Box', startPage: 15, endPage: 15, schemaDetails: { scene: 'Box' } },
    { id: '16', number: 16, title: 'Chapter 16: Legba', subtitle: 'Legba', startPage: 16, endPage: 16, schemaDetails: { scene: 'Legba' } },
    { id: '17', number: 17, title: 'Chapter 17: The Squirrel Wood', subtitle: 'The Squirrel Wood', startPage: 17, endPage: 17, schemaDetails: { scene: 'The Squirrel Wood' } },
    { id: '18', number: 18, title: 'Chapter 18: Names of the Dead', subtitle: 'Names of the Dead', startPage: 18, endPage: 18, schemaDetails: { scene: 'Names of the Dead' } },
    { id: '19', number: 19, title: 'Chapter 19: Hypermart', subtitle: 'Hypermart', startPage: 19, endPage: 19, schemaDetails: { scene: 'Hypermart' } },
    { id: '20', number: 20, title: 'Chapter 20: Orly Flight', subtitle: 'Orly Flight', startPage: 20, endPage: 20, schemaDetails: { scene: 'Orly Flight' } },
    { id: '21', number: 21, title: 'Chapter 21: Highway Time', subtitle: 'Highway Time', startPage: 21, endPage: 21, schemaDetails: { scene: 'Highway Time' } },
    { id: '22', number: 22, title: 'Chapter 22: Jammer\'s', subtitle: 'Jammer\'s', startPage: 22, endPage: 22, schemaDetails: { scene: 'Jammer\'s' } },
    { id: '23', number: 23, title: 'Chapter 23: Closer', subtitle: 'Closer', startPage: 23, endPage: 23, schemaDetails: { scene: 'Closer' } },
    { id: '24', number: 24, title: 'Chapter 24: Run Straight Down', subtitle: 'Run Straight Down', startPage: 24, endPage: 24, schemaDetails: { scene: 'Run Straight Down' } },
    { id: '25', number: 25, title: 'Chapter 25: Kasual/Gothick', subtitle: 'Kasual/Gothick', startPage: 25, endPage: 25, schemaDetails: { scene: 'Kasual/Gothick' } },
    { id: '26', number: 26, title: 'Chapter 26: The Wig', subtitle: 'The Wig', startPage: 26, endPage: 26, schemaDetails: { scene: 'The Wig' } },
    { id: '27', number: 27, title: 'Chapter 27: Stations of the Breath', subtitle: 'Stations of the Breath', startPage: 27, endPage: 27, schemaDetails: { scene: 'Stations of the Breath' } },
    { id: '28', number: 28, title: 'Chapter 28: Jaylene Slide', subtitle: 'Jaylene Slide', startPage: 28, endPage: 28, schemaDetails: { scene: 'Jaylene Slide' } },
    { id: '29', number: 29, title: 'Chapter 29: Boxmaker', subtitle: 'Boxmaker', startPage: 29, endPage: 29, schemaDetails: { scene: 'Boxmaker' } },
    { id: '30', number: 30, title: 'Chapter 30: Hired Man', subtitle: 'Hired Man', startPage: 30, endPage: 30, schemaDetails: { scene: 'Hired Man' } },
    { id: '31', number: 31, title: 'Chapter 31: Voices', subtitle: 'Voices', startPage: 31, endPage: 31, schemaDetails: { scene: 'Voices' } },
    { id: '32', number: 32, title: 'Chapter 32: Count Zero', subtitle: 'Count Zero', startPage: 32, endPage: 32, schemaDetails: { scene: 'Count Zero' } },
    { id: '33', number: 33, title: 'Chapter 33: Wrack and Whirl', subtitle: 'Wrack and Whirl', startPage: 33, endPage: 33, schemaDetails: { scene: 'Wrack and Whirl' } },
    { id: '34', number: 34, title: 'Chapter 34: A Chain \'Bout Nine Miles Long', subtitle: 'A Chain \'Bout Nine Miles Long', startPage: 34, endPage: 34, schemaDetails: { scene: 'A Chain \'Bout Nine Miles Long' } },
    { id: '35', number: 35, title: 'Chapter 35: Tally Isham', subtitle: 'Tally Isham', startPage: 35, endPage: 35, schemaDetails: { scene: 'Tally Isham' } },
    { id: '36', number: 36, title: 'Chapter 36: The Squirrel Wood', subtitle: 'The Squirrel Wood', startPage: 36, endPage: 36, schemaDetails: { scene: 'The Squirrel Wood' } },
  ],
  registers: COUNT_ZERO_REGISTERS,
};

/**
 * William Gibson's Mona Lisa Overdrive (1988), Sprawl trilogy book
 * three. Same chapter-unit indexing as Count Zero: page_number is the
 * chapter (1-45), citation MLO chapter.line, totalPages 45.
 * No canonical EPUB and no checksum pin: reader-supplied file only.
 */
export const MONA_LISA_OVERDRIVE: WorkDefinition = {
  id: 'mona-lisa-overdrive',
  title: 'Mona Lisa Overdrive',
  shortTitle: 'MLO',
  author: 'William Gibson',
  year: 1988,
  language: 'en',
  description: 'The closing volume of Gibson\'s Sprawl trilogy: a simstim star, her surgically made double, a yakuza daughter in London, and the aleph — where the loa, the AI pantheon, and 3Jane\'s legacy converge.',
  isPublicDomain: false,
  copyrightNotice: 'Copyright © 1988 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered.',
  totalPages: 45,
  startPage: 1,
  divisionType: 'chapter',
  citationFormat: 'MLO {page}.{line}',
  epubFilename: 'mona-lisa-overdrive.epub',
  annotationsPath: 'annotations/mona-lisa-overdrive',
  coverColor: 'violet',
  divisions: [
    { id: '1', number: 1, title: 'Chapter 1: The Smoke', subtitle: 'The Smoke', startPage: 1, endPage: 1, schemaDetails: { scene: 'The Smoke' } },
    { id: '2', number: 2, title: 'Chapter 2: Kid Afrika', subtitle: 'Kid Afrika', startPage: 2, endPage: 2, schemaDetails: { scene: 'Kid Afrika' } },
    { id: '3', number: 3, title: 'Chapter 3: Malibu', subtitle: 'Malibu', startPage: 3, endPage: 3, schemaDetails: { scene: 'Malibu' } },
    { id: '4', number: 4, title: 'Chapter 4: Squat', subtitle: 'Squat', startPage: 4, endPage: 4, schemaDetails: { scene: 'Squat' } },
    { id: '5', number: 5, title: 'Chapter 5: Portobello', subtitle: 'Portobello', startPage: 5, endPage: 5, schemaDetails: { scene: 'Portobello' } },
    { id: '6', number: 6, title: 'Chapter 6: Morning Light', subtitle: 'Morning Light', startPage: 6, endPage: 6, schemaDetails: { scene: 'Morning Light' } },
    { id: '7', number: 7, title: 'Chapter 7: No There, There', subtitle: 'No There, There', startPage: 7, endPage: 7, schemaDetails: { scene: 'No There, There' } },
    { id: '8', number: 8, title: 'Chapter 8: Texas Radio', subtitle: 'Texas Radio', startPage: 8, endPage: 8, schemaDetails: { scene: 'Texas Radio' } },
    { id: '9', number: 9, title: 'Chapter 9: Underground', subtitle: 'Underground', startPage: 9, endPage: 9, schemaDetails: { scene: 'Underground' } },
    { id: '10', number: 10, title: 'Chapter 10: The Shape', subtitle: 'The Shape', startPage: 10, endPage: 10, schemaDetails: { scene: 'The Shape' } },
    { id: '11', number: 11, title: 'Chapter 11: Down on the Drag', subtitle: 'Down on the Drag', startPage: 11, endPage: 11, schemaDetails: { scene: 'Down on the Drag' } },
    { id: '12', number: 12, title: 'Chapter 12: Antarctica Starts Here', subtitle: 'Antarctica Starts Here', startPage: 12, endPage: 12, schemaDetails: { scene: 'Antarctica Starts Here' } },
    { id: '13', number: 13, title: 'Chapter 13: Catwalk', subtitle: 'Catwalk', startPage: 13, endPage: 13, schemaDetails: { scene: 'Catwalk' } },
    { id: '14', number: 14, title: 'Chapter 14: Toys', subtitle: 'Toys', startPage: 14, endPage: 14, schemaDetails: { scene: 'Toys' } },
    { id: '15', number: 15, title: 'Chapter 15: The Silver Walks', subtitle: 'The Silver Walks', startPage: 15, endPage: 15, schemaDetails: { scene: 'The Silver Walks' } },
    { id: '16', number: 16, title: 'Chapter 16: Filament in Strata', subtitle: 'Filament in Strata', startPage: 16, endPage: 16, schemaDetails: { scene: 'Filament in Strata' } },
    { id: '17', number: 17, title: 'Chapter 17: Jump City', subtitle: 'Jump City', startPage: 17, endPage: 17, schemaDetails: { scene: 'Jump City' } },
    { id: '18', number: 18, title: 'Chapter 18: Jail-Time', subtitle: 'Jail-Time', startPage: 18, endPage: 18, schemaDetails: { scene: 'Jail-Time' } },
    { id: '19', number: 19, title: 'Chapter 19: Under the Knife', subtitle: 'Under the Knife', startPage: 19, endPage: 19, schemaDetails: { scene: 'Under the Knife' } },
    { id: '20', number: 20, title: 'Chapter 20: Hilton Swift', subtitle: 'Hilton Swift', startPage: 20, endPage: 20, schemaDetails: { scene: 'Hilton Swift' } },
    { id: '21', number: 21, title: 'Chapter 21: The Aleph', subtitle: 'The Aleph', startPage: 21, endPage: 21, schemaDetails: { scene: 'The Aleph' } },
    { id: '22', number: 22, title: 'Chapter 22: Ghosts and Empties', subtitle: 'Ghosts and Empties', startPage: 22, endPage: 22, schemaDetails: { scene: 'Ghosts and Empties' } },
    { id: '23', number: 23, title: 'Chapter 23: Mirror Mirror', subtitle: 'Mirror Mirror', startPage: 23, endPage: 23, schemaDetails: { scene: 'Mirror Mirror' } },
    { id: '24', number: 24, title: 'Chapter 24: In a Lonely Place', subtitle: 'In a Lonely Place', startPage: 24, endPage: 24, schemaDetails: { scene: 'In a Lonely Place' } },
    { id: '25', number: 25, title: 'Chapter 25: Back East', subtitle: 'Back East', startPage: 25, endPage: 25, schemaDetails: { scene: 'Back East' } },
    { id: '26', number: 26, title: 'Chapter 26: Kuromaku', subtitle: 'Kuromaku', startPage: 26, endPage: 26, schemaDetails: { scene: 'Kuromaku' } },
    { id: '27', number: 27, title: 'Chapter 27: Bad Lady', subtitle: 'Bad Lady', startPage: 27, endPage: 27, schemaDetails: { scene: 'Bad Lady' } },
    { id: '28', number: 28, title: 'Chapter 28: Company', subtitle: 'Company', startPage: 28, endPage: 28, schemaDetails: { scene: 'Company' } },
    { id: '29', number: 29, title: 'Chapter 29: Winter Journey', subtitle: 'Winter Journey', startPage: 29, endPage: 29, schemaDetails: { scene: 'Winter Journey' } },
    { id: '30', number: 30, title: 'Chapter 30: The Rip', subtitle: 'The Rip', startPage: 30, endPage: 30, schemaDetails: { scene: 'The Rip' } },
    { id: '31', number: 31, title: 'Chapter 31: 3Jane', subtitle: '3Jane', startPage: 31, endPage: 31, schemaDetails: { scene: '3Jane' } },
    { id: '32', number: 32, title: 'Chapter 32: Winter Journey', subtitle: 'Winter Journey', startPage: 32, endPage: 32, schemaDetails: { scene: 'Winter Journey' } },
    { id: '33', number: 33, title: 'Chapter 33: Star', subtitle: 'Star', startPage: 33, endPage: 33, schemaDetails: { scene: 'Star' } },
    { id: '34', number: 34, title: 'Chapter 34: Margate Road', subtitle: 'Margate Road', startPage: 34, endPage: 34, schemaDetails: { scene: 'Margate Road' } },
    { id: '35', number: 35, title: 'Chapter 35: The Factory War', subtitle: 'The Factory War', startPage: 35, endPage: 35, schemaDetails: { scene: 'The Factory War' } },
    { id: '36', number: 36, title: 'Chapter 36: Soul-Catcher', subtitle: 'Soul-Catcher', startPage: 36, endPage: 36, schemaDetails: { scene: 'Soul-Catcher' } },
    { id: '37', number: 37, title: 'Chapter 37: Cranes', subtitle: 'Cranes', startPage: 37, endPage: 37, schemaDetails: { scene: 'Cranes' } },
    { id: '38', number: 38, title: 'Chapter 38: The Factory War', subtitle: 'The Factory War', startPage: 38, endPage: 38, schemaDetails: { scene: 'The Factory War' } },
    { id: '39', number: 39, title: 'Chapter 39: Too Much', subtitle: 'Too Much', startPage: 39, endPage: 39, schemaDetails: { scene: 'Too Much' } },
    { id: '40', number: 40, title: 'Chapter 40: Pink Satin', subtitle: 'Pink Satin', startPage: 40, endPage: 40, schemaDetails: { scene: 'Pink Satin' } },
    { id: '41', number: 41, title: 'Chapter 41: Mr. Yanaka', subtitle: 'Mr. Yanaka', startPage: 41, endPage: 41, schemaDetails: { scene: 'Mr. Yanaka' } },
    { id: '42', number: 42, title: 'Chapter 42: Factory Floor', subtitle: 'Factory Floor', startPage: 42, endPage: 42, schemaDetails: { scene: 'Factory Floor' } },
    { id: '43', number: 43, title: 'Chapter 43: Judge', subtitle: 'Judge', startPage: 43, endPage: 43, schemaDetails: { scene: 'Judge' } },
    { id: '44', number: 44, title: 'Chapter 44: Red Leather', subtitle: 'Red Leather', startPage: 44, endPage: 44, schemaDetails: { scene: 'Red Leather' } },
    { id: '45', number: 45, title: 'Chapter 45: Smooth Stone Beyond', subtitle: 'Smooth Stone Beyond', startPage: 45, endPage: 45, schemaDetails: { scene: 'Smooth Stone Beyond' } },
  ],
  registers: MONA_LISA_OVERDRIVE_REGISTERS,
};


/**
 * Dante's Purgatorio (1315), Dante Alighieri.
 * Indexing: canto.line: page_number = canto (1-33), line_number = verse line within the canto (Longfellow lineation; 4,755 lines). Verbatim target phrases at exact lines.
 * 198 annotations across 33 canto units
 * (198 verbatim target phrases, 0 topic anchors).
 * Public-domain Gutenberg text with SHA-256 checksum pin (see epubSha256).
 */
export const PURGATORIO_REGISTERS: AnalyticalRegister[] = [
  { id: "penance-and-purgation", name: "Penance & Purgation", category: 'Analytical Register', description: "The terraces, their contrapassi, waiting, prayer for the dead, and the progressive removal of the seven P's.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "sinners-and-encounters", name: "Souls & Encounters", category: 'Analytical Register', description: "The saved souls Dante meets, their earthly lives, and what their candour teaches the pilgrim.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" },
  { id: "theology-scholastic", name: "Theology & Scholasticism", category: 'Analytical Register', description: "Love, free will, grace, intercession and the doctrinal architecture of the mountain.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" },
  { id: "florentine-politics", name: "Florence, Italy & Empire", category: 'Analytical Register', description: "Faction, exile, negligent rulers, Church and Empire, and Dante's prophetic politics.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" },
  { id: "virgil-and-guidance", name: "Virgil, Beatrice & Guidance", category: 'Analytical Register', description: "The guides and their limits: reason, reproach, confession and the handover in the Earthly Paradise.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" },
  { id: "classical-mythology", name: "Classical Mythology", category: 'Analytical Register', description: "Cato, Trajan, the Siren, Eden's classical echoes, and pagan exempla judged and honoured.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" },
  { id: "vernacular-poetics", name: "Art, Poetry & the Vernacular", category: 'Analytical Register', description: "Casella, Oderisi, Statius, Guinizzelli, Arnaut, and Dante's account of his own craft.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" },
  { id: "light-and-glory", name: "Light & Glory", category: 'Analytical Register', description: "Stars, angels, dawn and increasing brightness as the soul's sight is healed.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" }
];

export const PURGATORIO: WorkDefinition = {
  id: "purgatorio",
  title: "Dante's Purgatorio",
  shortTitle: "PURG",
  author: "Dante Alighieri",
  year: 1315,
  language: 'en',
  description: "The second canticle of the Divine Comedy in Longfellow's public-domain 1867 translation: 33 cantos of penance, purgation, and ascent, indexed by canto and verse line.",
  isPublicDomain: true,
  copyrightNotice: "Dante Alighieri (1265-1321); Longfellow translation (1867) and Project Gutenberg #1002 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 33,
  startPage: 1,
  divisionType: "canto",
  citationFormat: "PURG {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/ebooks/1002.epub.noimages",
  archiveUrl: "https://www.gutenberg.org/ebooks/1002.epub.noimages",
  epubFilename: "pg1002.epub",
  epubSha256: "9a72c252cd77006a518754b40f43264315994dd572be6b7e6c698dcdf0f09652",
  epubSizeBytes: 202957,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/ebooks/1002.epub.noimages", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "9a72c252cd77006a518754b40f43264315994dd572be6b7e6c698dcdf0f09652" },
  ],
  annotationsPath: "annotations/purgatorio",
  coverColor: "amber",
  divisions: [
    { id: "1", number: 1, title: "Canto 1: The Shores of Purgatory. The Four Stars. Cato of Utica. The Rush.", subtitle: "The Shores of Purgatory. The Four Stars. Cato of Utica. The Rush.", startPage: 1, endPage: 1, schemaDetails: { scene: "The Shores of Purgatory. The Four Stars. Cato of Utica. The Rush.", lines: "136" } },
    { id: "2", number: 2, title: "Canto 2: The Celestial Pilot. Casella. The Departure.", subtitle: "The Celestial Pilot. Casella. The Departure.", startPage: 2, endPage: 2, schemaDetails: { scene: "The Celestial Pilot. Casella. The Departure.", lines: "133" } },
    { id: "3", number: 3, title: "Canto 3: Discourse on the Limits of Reason. The Foot of the Mountain. Those who died in Contumacy of Holy Church. Manfredi.", subtitle: "Discourse on the Limits of Reason. The Foot of the Mountain. Those who died in Contumacy of Holy Church. Manfredi.", startPage: 3, endPage: 3, schemaDetails: { scene: "Discourse on the Limits of Reason. The Foot of the Mountain. Those who died in Contumacy of Holy Church. Manfredi.", lines: "145" } },
    { id: "4", number: 4, title: "Canto 4: Farther Ascent. Nature of the Mountain. The Negligent, who postponed Repentance till the last Hour. Belacqua.", subtitle: "Farther Ascent. Nature of the Mountain. The Negligent, who postponed Repentance till the last Hour. Belacqua.", startPage: 4, endPage: 4, schemaDetails: { scene: "Farther Ascent. Nature of the Mountain. The Negligent, who postponed Repentance till the last Hour. Belacqua.", lines: "139" } },
    { id: "5", number: 5, title: "Canto 5: Those who died by Violence, but repentant. Buonconte di Monfeltro. La Pia.", subtitle: "Those who died by Violence, but repentant. Buonconte di Monfeltro. La Pia.", startPage: 5, endPage: 5, schemaDetails: { scene: "Those who died by Violence, but repentant. Buonconte di Monfeltro. La Pia.", lines: "136" } },
    { id: "6", number: 6, title: "Canto 6: Dante’s Inquiry on Prayers for the Dead. Sordello. Italy.", subtitle: "Dante’s Inquiry on Prayers for the Dead. Sordello. Italy.", startPage: 6, endPage: 6, schemaDetails: { scene: "Dante’s Inquiry on Prayers for the Dead. Sordello. Italy.", lines: "151" } },
    { id: "7", number: 7, title: "Canto 7: The Valley of Flowers. Negligent Princes.", subtitle: "The Valley of Flowers. Negligent Princes.", startPage: 7, endPage: 7, schemaDetails: { scene: "The Valley of Flowers. Negligent Princes.", lines: "136" } },
    { id: "8", number: 8, title: "Canto 8: The Guardian Angels and the Serpent. Nino di Gallura. The Three Stars. Currado Malaspina.", subtitle: "The Guardian Angels and the Serpent. Nino di Gallura. The Three Stars. Currado Malaspina.", startPage: 8, endPage: 8, schemaDetails: { scene: "The Guardian Angels and the Serpent. Nino di Gallura. The Three Stars. Currado Malaspina.", lines: "139" } },
    { id: "9", number: 9, title: "Canto 9: Dante’s Dream of the Eagle. The Gate of Purgatory and the Angel. Seven P’s. The Keys.", subtitle: "Dante’s Dream of the Eagle. The Gate of Purgatory and the Angel. Seven P’s. The Keys.", startPage: 9, endPage: 9, schemaDetails: { scene: "Dante’s Dream of the Eagle. The Gate of Purgatory and the Angel. Seven P’s. The Keys.", lines: "145" } },
    { id: "10", number: 10, title: "Canto 10: The Needle’s Eye. The First Circle: The Proud. The Sculptures on the Wall.", subtitle: "The Needle’s Eye. The First Circle: The Proud. The Sculptures on the Wall.", startPage: 10, endPage: 10, schemaDetails: { scene: "The Needle’s Eye. The First Circle: The Proud. The Sculptures on the Wall.", lines: "139" } },
    { id: "11", number: 11, title: "Canto 11: The Humble Prayer. Omberto di Santafiore. Oderisi d’ Agobbio. Provenzan Salvani.", subtitle: "The Humble Prayer. Omberto di Santafiore. Oderisi d’ Agobbio. Provenzan Salvani.", startPage: 11, endPage: 11, schemaDetails: { scene: "The Humble Prayer. Omberto di Santafiore. Oderisi d’ Agobbio. Provenzan Salvani.", lines: "142" } },
    { id: "12", number: 12, title: "Canto 12: The Sculptures on the Pavement. Ascent to the Second Circle.", subtitle: "The Sculptures on the Pavement. Ascent to the Second Circle.", startPage: 12, endPage: 12, schemaDetails: { scene: "The Sculptures on the Pavement. Ascent to the Second Circle.", lines: "136" } },
    { id: "13", number: 13, title: "Canto 13: The Second Circle: The Envious. Sapia of Siena.", subtitle: "The Second Circle: The Envious. Sapia of Siena.", startPage: 13, endPage: 13, schemaDetails: { scene: "The Second Circle: The Envious. Sapia of Siena.", lines: "154" } },
    { id: "14", number: 14, title: "Canto 14: Guido del Duca and Renier da Calboli. Cities of the Arno Valley. Denunciation of Stubbornness.", subtitle: "Guido del Duca and Renier da Calboli. Cities of the Arno Valley. Denunciation of Stubbornness.", startPage: 14, endPage: 14, schemaDetails: { scene: "Guido del Duca and Renier da Calboli. Cities of the Arno Valley. Denunciation of Stubbornness.", lines: "151" } },
    { id: "15", number: 15, title: "Canto 15: The Third Circle: The Irascible. Dante’s Visions. The Smoke.", subtitle: "The Third Circle: The Irascible. Dante’s Visions. The Smoke.", startPage: 15, endPage: 15, schemaDetails: { scene: "The Third Circle: The Irascible. Dante’s Visions. The Smoke.", lines: "145" } },
    { id: "16", number: 16, title: "Canto 16: Marco Lombardo. Lament over the State of the World.", subtitle: "Marco Lombardo. Lament over the State of the World.", startPage: 16, endPage: 16, schemaDetails: { scene: "Marco Lombardo. Lament over the State of the World.", lines: "145" } },
    { id: "17", number: 17, title: "Canto 17: Dante’s Dream of Anger. The Fourth Circle: The Slothful. Virgil’s Discourse of Love.", subtitle: "Dante’s Dream of Anger. The Fourth Circle: The Slothful. Virgil’s Discourse of Love.", startPage: 17, endPage: 17, schemaDetails: { scene: "Dante’s Dream of Anger. The Fourth Circle: The Slothful. Virgil’s Discourse of Love.", lines: "139" } },
    { id: "18", number: 18, title: "Canto 18: Virgil further discourses of Love and Free Will. The Abbot of San Zeno.", subtitle: "Virgil further discourses of Love and Free Will. The Abbot of San Zeno.", startPage: 18, endPage: 18, schemaDetails: { scene: "Virgil further discourses of Love and Free Will. The Abbot of San Zeno.", lines: "145" } },
    { id: "19", number: 19, title: "Canto 19: Dante’s Dream of the Siren. The Fifth Circle: The Avaricious and Prodigal. Pope Adrian V.", subtitle: "Dante’s Dream of the Siren. The Fifth Circle: The Avaricious and Prodigal. Pope Adrian V.", startPage: 19, endPage: 19, schemaDetails: { scene: "Dante’s Dream of the Siren. The Fifth Circle: The Avaricious and Prodigal. Pope Adrian V.", lines: "145" } },
    { id: "20", number: 20, title: "Canto 20: Hugh Capet. Corruption of the French Crown. Prophecy of the Abduction of Pope Boniface VIII and the Sacrilege of Philip the Fair. The Earthquake.", subtitle: "Hugh Capet. Corruption of the French Crown. Prophecy of the Abduction of Pope Boniface VIII and the Sacrilege of Philip the Fair. The Earthquake.", startPage: 20, endPage: 20, schemaDetails: { scene: "Hugh Capet. Corruption of the French Crown. Prophecy of the Abduction of Pope Boniface VIII and the Sacrilege of Philip the Fair. The Earthquake.", lines: "151" } },
    { id: "21", number: 21, title: "Canto 21: The Poet Statius. Praise of Virgil.", subtitle: "The Poet Statius. Praise of Virgil.", startPage: 21, endPage: 21, schemaDetails: { scene: "The Poet Statius. Praise of Virgil.", lines: "136" } },
    { id: "22", number: 22, title: "Canto 22: Statius’ Denunciation of Avarice. The Sixth Circle: The Gluttonous. The Mystic Tree.", subtitle: "Statius’ Denunciation of Avarice. The Sixth Circle: The Gluttonous. The Mystic Tree.", startPage: 22, endPage: 22, schemaDetails: { scene: "Statius’ Denunciation of Avarice. The Sixth Circle: The Gluttonous. The Mystic Tree.", lines: "154" } },
    { id: "23", number: 23, title: "Canto 23: Forese. Reproof of immodest Florentine Women.", subtitle: "Forese. Reproof of immodest Florentine Women.", startPage: 23, endPage: 23, schemaDetails: { scene: "Forese. Reproof of immodest Florentine Women.", lines: "133" } },
    { id: "24", number: 24, title: "Canto 24: Buonagiunta da Lucca. Pope Martin IV, and others. Inquiry into the State of Poetry.", subtitle: "Buonagiunta da Lucca. Pope Martin IV, and others. Inquiry into the State of Poetry.", startPage: 24, endPage: 24, schemaDetails: { scene: "Buonagiunta da Lucca. Pope Martin IV, and others. Inquiry into the State of Poetry.", lines: "154" } },
    { id: "25", number: 25, title: "Canto 25: Discourse of Statius on Generation. The Seventh Circle: The Wanton.", subtitle: "Discourse of Statius on Generation. The Seventh Circle: The Wanton.", startPage: 25, endPage: 25, schemaDetails: { scene: "Discourse of Statius on Generation. The Seventh Circle: The Wanton.", lines: "139" } },
    { id: "26", number: 26, title: "Canto 26: Sodomites. Guido Guinicelli and Arnaldo Daniello.", subtitle: "Sodomites. Guido Guinicelli and Arnaldo Daniello.", startPage: 26, endPage: 26, schemaDetails: { scene: "Sodomites. Guido Guinicelli and Arnaldo Daniello.", lines: "148" } },
    { id: "27", number: 27, title: "Canto 27: The Wall of Fire and the Angel of God. Dante’s Sleep upon the Stairway, and his Dream of Leah and Rachel. Arrival at the Terrestrial Paradise.", subtitle: "The Wall of Fire and the Angel of God. Dante’s Sleep upon the Stairway, and his Dream of Leah and Rachel. Arrival at the Terrestrial Paradise.", startPage: 27, endPage: 27, schemaDetails: { scene: "The Wall of Fire and the Angel of God. Dante’s Sleep upon the Stairway, and his Dream of Leah and Rachel. Arrival at the Terrestrial Paradise.", lines: "142" } },
    { id: "28", number: 28, title: "Canto 28: The River Lethe. Matilda. The Nature of the Terrestrial Paradise.", subtitle: "The River Lethe. Matilda. The Nature of the Terrestrial Paradise.", startPage: 28, endPage: 28, schemaDetails: { scene: "The River Lethe. Matilda. The Nature of the Terrestrial Paradise.", lines: "148" } },
    { id: "29", number: 29, title: "Canto 29: The Triumph of the Church.", subtitle: "The Triumph of the Church.", startPage: 29, endPage: 29, schemaDetails: { scene: "The Triumph of the Church.", lines: "154" } },
    { id: "30", number: 30, title: "Canto 30: Virgil’s Departure. Beatrice. Dante’s Shame.", subtitle: "Virgil’s Departure. Beatrice. Dante’s Shame.", startPage: 30, endPage: 30, schemaDetails: { scene: "Virgil’s Departure. Beatrice. Dante’s Shame.", lines: "145" } },
    { id: "31", number: 31, title: "Canto 31: Reproaches of Beatrice and Confession of Dante. The Passage of Lethe. The Seven Virtues. The Griffon.", subtitle: "Reproaches of Beatrice and Confession of Dante. The Passage of Lethe. The Seven Virtues. The Griffon.", startPage: 31, endPage: 31, schemaDetails: { scene: "Reproaches of Beatrice and Confession of Dante. The Passage of Lethe. The Seven Virtues. The Griffon.", lines: "145" } },
    { id: "32", number: 32, title: "Canto 32: The Tree of Knowledge. Allegory of the Chariot.", subtitle: "The Tree of Knowledge. Allegory of the Chariot.", startPage: 32, endPage: 32, schemaDetails: { scene: "The Tree of Knowledge. Allegory of the Chariot.", lines: "160" } },
    { id: "33", number: 33, title: "Canto 33: Lament over the State of the Church. Final Reproaches of Beatrice. The River Eunoe.", subtitle: "Lament over the State of the Church. Final Reproaches of Beatrice. The River Eunoe.", startPage: 33, endPage: 33, schemaDetails: { scene: "Lament over the State of the Church. Final Reproaches of Beatrice. The River Eunoe.", lines: "145" } }
  ],
  registers: PURGATORIO_REGISTERS,
};


/**
 * Dante's Paradiso (1321), Dante Alighieri.
 * Indexing: canto.line: page_number = canto (1-33), line_number = verse line within the canto (Longfellow lineation; 4,758 lines). Verbatim target phrases at exact lines.
 * 198 annotations across 33 canto units
 * (198 verbatim target phrases, 0 topic anchors).
 * Public-domain Gutenberg text with SHA-256 checksum pin (see epubSha256).
 */
export const PARADISO_REGISTERS: AnalyticalRegister[] = [
  { id: "beatific-vision", name: "Beatific Vision", category: 'Analytical Register', description: "The sight of God, its degrees, ineffability, and the final turning of desire and will.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" },
  { id: "celestial-spheres", name: "Celestial Spheres", category: 'Analytical Register', description: "The nine heavens, their motions, inhabitants and order, from the Moon to the Primum Mobile.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" },
  { id: "light-and-glory", name: "Light & Glory", category: 'Analytical Register', description: "Radiance, smiles, crowns and crosses of light; vision strengthened by degrees.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" },
  { id: "theology-scholastic", name: "Theology & Scholasticism", category: 'Analytical Register', description: "Vows, redemption, predestination, the examinations on faith, hope and charity.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" },
  { id: "sinners-and-encounters", name: "Souls & Encounters", category: 'Analytical Register', description: "Piccarda, Justinian, Francis, Cacciaguida, Adam and the blessed who instruct Dante.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" },
  { id: "virgil-and-guidance", name: "Beatrice, Bernard & Guidance", category: 'Analytical Register', description: "The guides of heaven: Beatrice's teaching and smile, Bernard's intercession, Mary's mediation.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" },
  { id: "florentine-politics", name: "Florence, Italy & Empire", category: 'Analytical Register', description: "Cacciaguida's Florence, the eagle's justice, corrupt popes and kings, Dante's exile.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" },
  { id: "vernacular-poetics", name: "Art, Poetry & the Vernacular", category: 'Analytical Register', description: "Transhumanising, the failure and glory of language, laurel, Adam's tongue, Dante's mission to write.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" }
];

export const PARADISO: WorkDefinition = {
  id: "paradiso",
  title: "Dante's Paradiso",
  shortTitle: "PAR",
  author: "Dante Alighieri",
  year: 1321,
  language: 'en',
  description: "The third canticle of the Divine Comedy in Longfellow's public-domain 1867 translation: 33 cantos through the celestial spheres to the Empyrean, indexed by canto and verse line.",
  isPublicDomain: true,
  copyrightNotice: "Dante Alighieri (1265-1321); Longfellow translation (1867) and Project Gutenberg #1003 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 33,
  startPage: 1,
  divisionType: "canto",
  citationFormat: "PAR {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/ebooks/1003.epub.noimages",
  archiveUrl: "https://www.gutenberg.org/ebooks/1003.epub.noimages",
  epubFilename: "pg1003.epub",
  epubSha256: "865bd2f08687f2a3d696ba5285364726611b8b19070ad62d869a0327d478e13e",
  epubSizeBytes: 206686,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/ebooks/1003.epub.noimages", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "865bd2f08687f2a3d696ba5285364726611b8b19070ad62d869a0327d478e13e" },
  ],
  annotationsPath: "annotations/paradiso",
  coverColor: "sky",
  divisions: [
    { id: "1", number: 1, title: "Canto 1: The Ascent to the First Heaven. The Sphere of Fire.", subtitle: "The Ascent to the First Heaven. The Sphere of Fire.", startPage: 1, endPage: 1, schemaDetails: { scene: "The Ascent to the First Heaven. The Sphere of Fire.", lines: "142" } },
    { id: "2", number: 2, title: "Canto 2: The First Heaven, the Moon: Spirits who, having taken Sacred Vows, were forced to violate them. The Lunar Spots.", subtitle: "The First Heaven, the Moon: Spirits who, having taken Sacred Vows, were forced to violate them. The Lunar Spots.", startPage: 2, endPage: 2, schemaDetails: { scene: "The First Heaven, the Moon: Spirits who, having taken Sacred Vows, were forced to violate them. The Lunar Spots.", lines: "148" } },
    { id: "3", number: 3, title: "Canto 3: Piccarda Donati and the Empress Constance.", subtitle: "Piccarda Donati and the Empress Constance.", startPage: 3, endPage: 3, schemaDetails: { scene: "Piccarda Donati and the Empress Constance.", lines: "130" } },
    { id: "4", number: 4, title: "Canto 4: Questionings of the Soul and of Broken Vows.", subtitle: "Questionings of the Soul and of Broken Vows.", startPage: 4, endPage: 4, schemaDetails: { scene: "Questionings of the Soul and of Broken Vows.", lines: "142" } },
    { id: "5", number: 5, title: "Canto 5: Discourse of Beatrice on Vows and Compensations. Ascent to the Second Heaven, Mercury: Spirits who for the Love of Fame achieved great Deeds.", subtitle: "Discourse of Beatrice on Vows and Compensations. Ascent to the Second Heaven, Mercury: Spirits who for the Love of Fame achieved great Deeds.", startPage: 5, endPage: 5, schemaDetails: { scene: "Discourse of Beatrice on Vows and Compensations. Ascent to the Second Heaven, Mercury: Spirits who for the Love of Fame achieved great Deeds.", lines: "139" } },
    { id: "6", number: 6, title: "Canto 6: Justinian. The Roman Eagle. The Empire. Romeo.", subtitle: "Justinian. The Roman Eagle. The Empire. Romeo.", startPage: 6, endPage: 6, schemaDetails: { scene: "Justinian. The Roman Eagle. The Empire. Romeo.", lines: "142" } },
    { id: "7", number: 7, title: "Canto 7: Beatrice’s Discourse of the Crucifixion, the Incarnation, the Immortality of the Soul, and the Resurrection of the Body.", subtitle: "Beatrice’s Discourse of the Crucifixion, the Incarnation, the Immortality of the Soul, and the Resurrection of the Body.", startPage: 7, endPage: 7, schemaDetails: { scene: "Beatrice’s Discourse of the Crucifixion, the Incarnation, the Immortality of the Soul, and the Resurrection of the Body.", lines: "148" } },
    { id: "8", number: 8, title: "Canto 8: Ascent to the Third Heaven, Venus: Lovers. Charles Martel. Discourse on diverse Natures.", subtitle: "Ascent to the Third Heaven, Venus: Lovers. Charles Martel. Discourse on diverse Natures.", startPage: 8, endPage: 8, schemaDetails: { scene: "Ascent to the Third Heaven, Venus: Lovers. Charles Martel. Discourse on diverse Natures.", lines: "148" } },
    { id: "9", number: 9, title: "Canto 9: Cunizza da Romano, Folco of Marseilles, and Rahab. Neglect of the Holy Land.", subtitle: "Cunizza da Romano, Folco of Marseilles, and Rahab. Neglect of the Holy Land.", startPage: 9, endPage: 9, schemaDetails: { scene: "Cunizza da Romano, Folco of Marseilles, and Rahab. Neglect of the Holy Land.", lines: "142" } },
    { id: "10", number: 10, title: "Canto 10: The Fourth Heaven, the Sun: Theologians and Fathers of the Church. The First Circle. St. Thomas of Aquinas.", subtitle: "The Fourth Heaven, the Sun: Theologians and Fathers of the Church. The First Circle. St. Thomas of Aquinas.", startPage: 10, endPage: 10, schemaDetails: { scene: "The Fourth Heaven, the Sun: Theologians and Fathers of the Church. The First Circle. St. Thomas of Aquinas.", lines: "148" } },
    { id: "11", number: 11, title: "Canto 11: St. Thomas recounts the Life of St. Francis. Lament over the State of the Dominican Order.", subtitle: "St. Thomas recounts the Life of St. Francis. Lament over the State of the Dominican Order.", startPage: 11, endPage: 11, schemaDetails: { scene: "St. Thomas recounts the Life of St. Francis. Lament over the State of the Dominican Order.", lines: "139" } },
    { id: "12", number: 12, title: "Canto 12: St. Buonaventura recounts the Life of St. Dominic. Lament over the State of the Franciscan Order. The Second Circle.", subtitle: "St. Buonaventura recounts the Life of St. Dominic. Lament over the State of the Franciscan Order. The Second Circle.", startPage: 12, endPage: 12, schemaDetails: { scene: "St. Buonaventura recounts the Life of St. Dominic. Lament over the State of the Franciscan Order. The Second Circle.", lines: "145" } },
    { id: "13", number: 13, title: "Canto 13: Of the Wisdom of Solomon. St. Thomas reproaches Dante’s Judgement.", subtitle: "Of the Wisdom of Solomon. St. Thomas reproaches Dante’s Judgement.", startPage: 13, endPage: 13, schemaDetails: { scene: "Of the Wisdom of Solomon. St. Thomas reproaches Dante’s Judgement.", lines: "142" } },
    { id: "14", number: 14, title: "Canto 14: The Third Circle. Discourse on the Resurrection of the Flesh. The Fifth Heaven, Mars: Martyrs and Crusaders who died fighting for the true Faith. The Celestial Cross.", subtitle: "The Third Circle. Discourse on the Resurrection of the Flesh. The Fifth Heaven, Mars: Martyrs and Crusaders who died fighting for the true Faith. The Celestial Cross.", startPage: 14, endPage: 14, schemaDetails: { scene: "The Third Circle. Discourse on the Resurrection of the Flesh. The Fifth Heaven, Mars: Martyrs and Crusaders who died fighting for the true Faith. The Celestial Cross.", lines: "139" } },
    { id: "15", number: 15, title: "Canto 15: Cacciaguida. Florence in the Olden Time.", subtitle: "Cacciaguida. Florence in the Olden Time.", startPage: 15, endPage: 15, schemaDetails: { scene: "Cacciaguida. Florence in the Olden Time.", lines: "148" } },
    { id: "16", number: 16, title: "Canto 16: Dante’s Noble Ancestry. Cacciaguida’s Discourse of the Great Florentines.", subtitle: "Dante’s Noble Ancestry. Cacciaguida’s Discourse of the Great Florentines.", startPage: 16, endPage: 16, schemaDetails: { scene: "Dante’s Noble Ancestry. Cacciaguida’s Discourse of the Great Florentines.", lines: "154" } },
    { id: "17", number: 17, title: "Canto 17: Cacciaguida’s Prophecy of Dante’s Banishment.", subtitle: "Cacciaguida’s Prophecy of Dante’s Banishment.", startPage: 17, endPage: 17, schemaDetails: { scene: "Cacciaguida’s Prophecy of Dante’s Banishment.", lines: "142" } },
    { id: "18", number: 18, title: "Canto 18: The Sixth Heaven, Jupiter: Righteous Kings and Rulers. The Celestial Eagle. Dante’s Invectives against ecclesiastical Avarice.", subtitle: "The Sixth Heaven, Jupiter: Righteous Kings and Rulers. The Celestial Eagle. Dante’s Invectives against ecclesiastical Avarice.", startPage: 18, endPage: 18, schemaDetails: { scene: "The Sixth Heaven, Jupiter: Righteous Kings and Rulers. The Celestial Eagle. Dante’s Invectives against ecclesiastical Avarice.", lines: "136" } },
    { id: "19", number: 19, title: "Canto 19: The Eagle discourses of Salvation, Faith, and Virtue. Condemnation of the vile Kings of A.D. 1300.", subtitle: "The Eagle discourses of Salvation, Faith, and Virtue. Condemnation of the vile Kings of A.D. 1300.", startPage: 19, endPage: 19, schemaDetails: { scene: "The Eagle discourses of Salvation, Faith, and Virtue. Condemnation of the vile Kings of A.D. 1300.", lines: "148" } },
    { id: "20", number: 20, title: "Canto 20: The Eagle praises the Righteous Kings of old. Benevolence of the Divine Will.", subtitle: "The Eagle praises the Righteous Kings of old. Benevolence of the Divine Will.", startPage: 20, endPage: 20, schemaDetails: { scene: "The Eagle praises the Righteous Kings of old. Benevolence of the Divine Will.", lines: "148" } },
    { id: "21", number: 21, title: "Canto 21: The Seventh Heaven, Saturn: The Contemplative. The Celestial Stairway. St. Peter Damiano. His Invectives against the Luxury of the Prelates.", subtitle: "The Seventh Heaven, Saturn: The Contemplative. The Celestial Stairway. St. Peter Damiano. His Invectives against the Luxury of the Prelates.", startPage: 21, endPage: 21, schemaDetails: { scene: "The Seventh Heaven, Saturn: The Contemplative. The Celestial Stairway. St. Peter Damiano. His Invectives against the Luxury of the Prelates.", lines: "142" } },
    { id: "22", number: 22, title: "Canto 22: St. Benedict. His Lamentation over the Corruption of Monks. The Eighth Heaven, the Fixed Stars.", subtitle: "St. Benedict. His Lamentation over the Corruption of Monks. The Eighth Heaven, the Fixed Stars.", startPage: 22, endPage: 22, schemaDetails: { scene: "St. Benedict. His Lamentation over the Corruption of Monks. The Eighth Heaven, the Fixed Stars.", lines: "154" } },
    { id: "23", number: 23, title: "Canto 23: The Triumph of Christ. The Virgin Mary. The Apostles. Gabriel.", subtitle: "The Triumph of Christ. The Virgin Mary. The Apostles. Gabriel.", startPage: 23, endPage: 23, schemaDetails: { scene: "The Triumph of Christ. The Virgin Mary. The Apostles. Gabriel.", lines: "139" } },
    { id: "24", number: 24, title: "Canto 24: The Radiant Wheel. St. Peter examines Dante on Faith.", subtitle: "The Radiant Wheel. St. Peter examines Dante on Faith.", startPage: 24, endPage: 24, schemaDetails: { scene: "The Radiant Wheel. St. Peter examines Dante on Faith.", lines: "154" } },
    { id: "25", number: 25, title: "Canto 25: The Laurel Crown. St. James examines Dante on Hope. Dante’s Blindness.", subtitle: "The Laurel Crown. St. James examines Dante on Hope. Dante’s Blindness.", startPage: 25, endPage: 25, schemaDetails: { scene: "The Laurel Crown. St. James examines Dante on Hope. Dante’s Blindness.", lines: "139" } },
    { id: "26", number: 26, title: "Canto 26: St. John examines Dante on Charity. Dante’s Sight. Adam.", subtitle: "St. John examines Dante on Charity. Dante’s Sight. Adam.", startPage: 26, endPage: 26, schemaDetails: { scene: "St. John examines Dante on Charity. Dante’s Sight. Adam.", lines: "142" } },
    { id: "27", number: 27, title: "Canto 27: St. Peter’s reproof of bad Popes. The Ascent to the Ninth Heaven, the ‘Primum Mobile.’", subtitle: "St. Peter’s reproof of bad Popes. The Ascent to the Ninth Heaven, the ‘Primum Mobile.’", startPage: 27, endPage: 27, schemaDetails: { scene: "St. Peter’s reproof of bad Popes. The Ascent to the Ninth Heaven, the ‘Primum Mobile.’", lines: "148" } },
    { id: "28", number: 28, title: "Canto 28: God and the Angelic Hierarchies.", subtitle: "God and the Angelic Hierarchies.", startPage: 28, endPage: 28, schemaDetails: { scene: "God and the Angelic Hierarchies.", lines: "139" } },
    { id: "29", number: 29, title: "Canto 29: Beatrice’s Discourse of the Creation of the Angels, and of the Fall of Lucifer. Her Reproof of Foolish and Avaricious Preachers.", subtitle: "Beatrice’s Discourse of the Creation of the Angels, and of the Fall of Lucifer. Her Reproof of Foolish and Avaricious Preachers.", startPage: 29, endPage: 29, schemaDetails: { scene: "Beatrice’s Discourse of the Creation of the Angels, and of the Fall of Lucifer. Her Reproof of Foolish and Avaricious Preachers.", lines: "145" } },
    { id: "30", number: 30, title: "Canto 30: The Tenth Heaven, or Empyrean. The River of Light. The Two Courts of Heaven. The White Rose of Paradise. The great Throne.", subtitle: "The Tenth Heaven, or Empyrean. The River of Light. The Two Courts of Heaven. The White Rose of Paradise. The great Throne.", startPage: 30, endPage: 30, schemaDetails: { scene: "The Tenth Heaven, or Empyrean. The River of Light. The Two Courts of Heaven. The White Rose of Paradise. The great Throne.", lines: "148" } },
    { id: "31", number: 31, title: "Canto 31: The Glory of Paradise. Departure of Beatrice. St. Bernard.", subtitle: "The Glory of Paradise. Departure of Beatrice. St. Bernard.", startPage: 31, endPage: 31, schemaDetails: { scene: "The Glory of Paradise. Departure of Beatrice. St. Bernard.", lines: "142" } },
    { id: "32", number: 32, title: "Canto 32: St. Bernard points out the Saints in the White Rose.", subtitle: "St. Bernard points out the Saints in the White Rose.", startPage: 32, endPage: 32, schemaDetails: { scene: "St. Bernard points out the Saints in the White Rose.", lines: "151" } },
    { id: "33", number: 33, title: "Canto 33: Prayer to the Virgin. The Threefold Circle of the Trinity. Mystery of the Divine and Human Nature.", subtitle: "Prayer to the Virgin. The Threefold Circle of the Trinity. Mystery of the Divine and Human Nature.", startPage: 33, endPage: 33, schemaDetails: { scene: "Prayer to the Virgin. The Threefold Circle of the Trinity. Mystery of the Divine and Human Nature.", lines: "145" } }
  ],
  registers: PARADISO_REGISTERS,
};


/**
 * Virtual Light (1993), William Gibson.
 * Indexing: chapter.line: page_number = chapter (1-39), line_number = synthetic coordinate spread through the chapter.
 * 234 annotations across 39 chapter units
 * (39 verbatim target phrases, 195 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const VIRTUAL_LIGHT_REGISTERS: AnalyticalRegister[] = [
  { id: "bridge-and-sprawl-geography", name: "Bridge and Sprawl Geography", category: 'Analytical Register', description: "The earthquake-damaged Bay Bridge settlement, San Francisco, Los Angeles and the interstitial spaces between official cities.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" },
  { id: "media-and-celebrity", name: "Media and Celebrity", category: 'Analytical Register', description: "Television, reality programming, eyephones and the manufacture of public identity, continuing the Sprawl trilogy's simstim-and-celebrity register.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" },
  { id: "nanotech-and-redevelopment", name: "Nanotech and Redevelopment", category: 'Analytical Register', description: "Molecular construction and the secret plan to remake San Francisco, profitably and from above.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" },
  { id: "corporate-and-state-power", name: "Corporate and State Power", category: 'Analytical Register', description: "Private security, police surveillance and corporate principals, successor to the Sprawl books' zaibatsu power.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" },
  { id: "street-tech-and-slang", name: "Street Tech and Slang", category: 'Analytical Register', description: "Bicycle messengers, courier practice, improvised devices and near-future vernacular.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" },
  { id: "bodies-and-identity", name: "Bodies and Identity", category: 'Analytical Register', description: "Worn, watched and class-marked bodies; who is legible to power and who can disappear.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" },
  { id: "pattern-and-data", name: "Pattern and Data", category: 'Analytical Register', description: "Concealed files, surveillance feeds and information as the real contraband of the plot.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" },
  { id: "hardboiled-noir-intertext", name: "Hardboiled Noir Intertext", category: 'Analytical Register', description: "The pursuit plot, the framed suspect and the operative who defects, inherited from crime fiction.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" }
];

export const VIRTUAL_LIGHT: WorkDefinition = {
  id: "virtual-light",
  title: "Virtual Light",
  shortTitle: "VL",
  author: "William Gibson",
  year: 1993,
  language: 'en',
  description: "Gibson's Bridge trilogy opens on the earthquake-damaged Bay Bridge shantytown: a courier, a cop, and a pair of virtual-light glasses everyone wants.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1993 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 39,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "VL {page}.{line}",
  epubFilename: "virtual-light.epub",
  annotationsPath: "annotations/virtual-light",
  coverColor: "teal",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1: The luminous flesh of giants", subtitle: "The luminous flesh of giants", startPage: 1, endPage: 1, schemaDetails: { scene: "The luminous flesh of giants" } },
    { id: "2", number: 2, title: "Chapter 2: Cruising with gunhead", subtitle: "Cruising with gunhead", startPage: 2, endPage: 2, schemaDetails: { scene: "Cruising with gunhead" } },
    { id: "3", number: 3, title: "Chapter 3: Not a nice party", subtitle: "Not a nice party", startPage: 3, endPage: 3, schemaDetails: { scene: "Not a nice party" } },
    { id: "4", number: 4, title: "Chapter 4: Career opportunities", subtitle: "Career opportunities", startPage: 4, endPage: 4, schemaDetails: { scene: "Career opportunities" } },
    { id: "5", number: 5, title: "Chapter 5: Hay problemas", subtitle: "Hay problemas", startPage: 5, endPage: 5, schemaDetails: { scene: "Hay problemas" } },
    { id: "6", number: 6, title: "Chapter 6: The bridge", subtitle: "The bridge", startPage: 6, endPage: 6, schemaDetails: { scene: "The bridge" } },
    { id: "7", number: 7, title: "Chapter 7: See you do okay", subtitle: "See you do okay", startPage: 7, endPage: 7, schemaDetails: { scene: "See you do okay" } },
    { id: "8", number: 8, title: "Chapter 8: Morning after", subtitle: "Morning after", startPage: 8, endPage: 8, schemaDetails: { scene: "Morning after" } },
    { id: "9", number: 9, title: "Chapter 9: When diplomacy fails", subtitle: "When diplomacy fails", startPage: 9, endPage: 9, schemaDetails: { scene: "When diplomacy fails" } },
    { id: "10", number: 10, title: "Chapter 10: The modern dance", subtitle: "The modern dance", startPage: 10, endPage: 10, schemaDetails: { scene: "The modern dance" } },
    { id: "11", number: 11, title: "Chapter 11: Pulling tags", subtitle: "Pulling tags", startPage: 11, endPage: 11, schemaDetails: { scene: "Pulling tags" } },
    { id: "12", number: 12, title: "Chapter 12: Eye movement", subtitle: "Eye movement", startPage: 12, endPage: 12, schemaDetails: { scene: "Eye movement" } },
    { id: "13", number: 13, title: "Chapter 13: Tweaking", subtitle: "Tweaking", startPage: 13, endPage: 13, schemaDetails: { scene: "Tweaking" } },
    { id: "14", number: 14, title: "Chapter 14: Loveless", subtitle: "Loveless", startPage: 14, endPage: 14, schemaDetails: { scene: "Loveless" } },
    { id: "15", number: 15, title: "Chapter 15: In 1015", subtitle: "In 1015", startPage: 15, endPage: 15, schemaDetails: { scene: "In 1015" } },
    { id: "16", number: 16, title: "Chapter 16: Sunflower", subtitle: "Sunflower", startPage: 16, endPage: 16, schemaDetails: { scene: "Sunflower" } },
    { id: "17", number: 17, title: "Chapter 17: The trap", subtitle: "The trap", startPage: 17, endPage: 17, schemaDetails: { scene: "The trap" } },
    { id: "18", number: 18, title: "Chapter 18: Capacitor", subtitle: "Capacitor", startPage: 18, endPage: 18, schemaDetails: { scene: "Capacitor" } },
    { id: "19", number: 19, title: "Chapter 19: Superball", subtitle: "Superball", startPage: 19, endPage: 19, schemaDetails: { scene: "Superball" } },
    { id: "20", number: 20, title: "Chapter 20: The big empty", subtitle: "The big empty", startPage: 20, endPage: 20, schemaDetails: { scene: "The big empty" } },
    { id: "21", number: 21, title: "Chapter 21: Cognitive dissidents", subtitle: "Cognitive dissidents", startPage: 21, endPage: 21, schemaDetails: { scene: "Cognitive dissidents" } },
    { id: "22", number: 22, title: "Chapter 22: Rub-a-dub", subtitle: "Rub-a-dub", startPage: 22, endPage: 22, schemaDetails: { scene: "Rub-a-dub" } },
    { id: "23", number: 23, title: "Chapter 23: Gone and done it", subtitle: "Gone and done it", startPage: 23, endPage: 23, schemaDetails: { scene: "Gone and done it" } },
    { id: "24", number: 24, title: "Chapter 24: Song of the central pier", subtitle: "Song of the central pier", startPage: 24, endPage: 24, schemaDetails: { scene: "Song of the central pier" } },
    { id: "25", number: 25, title: "Chapter 25: Without a paddle", subtitle: "Without a paddle", startPage: 25, endPage: 25, schemaDetails: { scene: "Without a paddle" } },
    { id: "26", number: 26, title: "Chapter 26: Colored people", subtitle: "Colored people", startPage: 26, endPage: 26, schemaDetails: { scene: "Colored people" } },
    { id: "27", number: 27, title: "Chapter 27: After the storm", subtitle: "After the storm", startPage: 27, endPage: 27, schemaDetails: { scene: "After the storm" } },
    { id: "28", number: 28, title: "Chapter 28: RV", subtitle: "RV", startPage: 28, endPage: 28, schemaDetails: { scene: "RV" } },
    { id: "29", number: 29, title: "Chapter 29: Dead mall", subtitle: "Dead mall", startPage: 29, endPage: 29, schemaDetails: { scene: "Dead mall" } },
    { id: "30", number: 30, title: "Chapter 30: Carnival of souls", subtitle: "Carnival of souls", startPage: 30, endPage: 30, schemaDetails: { scene: "Carnival of souls" } },
    { id: "31", number: 31, title: "Chapter 31: Driver side", subtitle: "Driver side", startPage: 31, endPage: 31, schemaDetails: { scene: "Driver side" } },
    { id: "32", number: 32, title: "Chapter 32: Fallonville", subtitle: "Fallonville", startPage: 32, endPage: 32, schemaDetails: { scene: "Fallonville" } },
    { id: "33", number: 33, title: "Chapter 33: Notebook", subtitle: "Notebook", startPage: 33, endPage: 33, schemaDetails: { scene: "Notebook" } },
    { id: "34", number: 34, title: "Chapter 34: Punching out of paradise", subtitle: "Punching out of paradise", startPage: 34, endPage: 34, schemaDetails: { scene: "Punching out of paradise" } },
    { id: "35", number: 35, title: "Chapter 35: The republic of desire", subtitle: "The republic of desire", startPage: 35, endPage: 35, schemaDetails: { scene: "The republic of desire" } },
    { id: "36", number: 36, title: "Chapter 36: Notebook (z)", subtitle: "Notebook (z)", startPage: 36, endPage: 36, schemaDetails: { scene: "Notebook (z)" } },
    { id: "37", number: 37, title: "Chapter 37: Century city", subtitle: "Century city", startPage: 37, endPage: 37, schemaDetails: { scene: "Century city" } },
    { id: "38", number: 38, title: "Chapter 38: Miracle mile", subtitle: "Miracle mile", startPage: 38, endPage: 38, schemaDetails: { scene: "Miracle mile" } },
    { id: "39", number: 39, title: "Chapter 39: Celebration on a gray day", subtitle: "Celebration on a gray day", startPage: 39, endPage: 39, schemaDetails: { scene: "Celebration on a gray day" } }
  ],
  registers: VIRTUAL_LIGHT_REGISTERS,
};


/**
 * Idoru (1996), William Gibson.
 * Indexing: chapter.line: page_number = chapter (1-46), line_number = synthetic coordinate spread through the chapter.
 * 276 annotations across 46 chapter units
 * (46 verbatim target phrases, 230 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const IDORU_REGISTERS: AnalyticalRegister[] = [
  { id: "bridge-and-sprawl-geography", name: "Bridge and Sprawl Geography", category: 'Analytical Register', description: "Tokyo rebuilt after earthquake, Seattle, and Hak Nam, the virtual Walled City, as interstitial spaces.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" },
  { id: "media-and-celebrity", name: "Media and Celebrity", category: 'Analytical Register', description: "Slitscan, Lo/Rez and the industrial production of fame, continuing simstim-and-celebrity.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" },
  { id: "idoru-and-virtual-idols", name: "Idoru and Virtual Idols", category: 'Analytical Register', description: "Rei Toei and Japanese virtual-idol culture: personality as software, desire and design.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" },
  { id: "nanotech", name: "Nanotech", category: 'Analytical Register', description: "Self-assembling buildings and the illegal assembler module at the plot's centre.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" },
  { id: "corporate-and-state-power", name: "Corporate and State Power", category: 'Analytical Register', description: "Famous Aspect, security chiefs, blackmail and criminal syndicates competing over persons and data.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" },
  { id: "pattern-and-data", name: "Pattern and Data", category: 'Analytical Register', description: "Laney's nodal points: pattern-recognition in broad-spectrum information, heir to cyberspace running.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" },
  { id: "fandom-and-otaku", name: "Fandom and Otaku", category: 'Analytical Register', description: "Fan chapters, collectors and Masahiko's otaku withdrawal into networked space.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" },
  { id: "bodies-and-identity", name: "Bodies and Identity", category: 'Analytical Register', description: "Scarred, adolescent, virtual and mediated bodies, and what counts as a person.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" }
];

export const IDORU: WorkDefinition = {
  id: "idoru",
  title: "Idoru",
  shortTitle: "IDO",
  author: "William Gibson",
  year: 1996,
  language: 'en',
  description: "Gibson's Bridge trilogy, book two: a data analyst, a pop star who wants to marry a virtual idol, and Tokyo rebuilt after the quake.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1996 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 46,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "IDO {page}.{line}",
  epubFilename: "idoru.epub",
  annotationsPath: "annotations/idoru",
  coverColor: "pink",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1: Death Cube K", subtitle: "Death Cube K", startPage: 1, endPage: 1, schemaDetails: { scene: "Death Cube K" } },
    { id: "2", number: 2, title: "Chapter 2: Lo Rez Skyline", subtitle: "Lo Rez Skyline", startPage: 2, endPage: 2, schemaDetails: { scene: "Lo Rez Skyline" } },
    { id: "3", number: 3, title: "Chapter 3: Almost a civilian", subtitle: "Almost a civilian", startPage: 3, endPage: 3, schemaDetails: { scene: "Almost a civilian" } },
    { id: "4", number: 4, title: "Chapter 4: Venice Decompressed", subtitle: "Venice Decompressed", startPage: 4, endPage: 4, schemaDetails: { scene: "Venice Decompressed" } },
    { id: "5", number: 5, title: "Chapter 5: Nodal Points", subtitle: "Nodal Points", startPage: 5, endPage: 5, schemaDetails: { scene: "Nodal Points" } },
    { id: "6", number: 6, title: "Chapter 6: DESH", subtitle: "DESH", startPage: 6, endPage: 6, schemaDetails: { scene: "DESH" } },
    { id: "7", number: 7, title: "Chapter 7: The Wet, Warm Life in Alison Shires", subtitle: "The Wet, Warm Life in Alison Shires", startPage: 7, endPage: 7, schemaDetails: { scene: "The Wet, Warm Life in Alison Shires" } },
    { id: "8", number: 8, title: "Chapter 8: Narita", subtitle: "Narita", startPage: 8, endPage: 8, schemaDetails: { scene: "Narita" } },
    { id: "9", number: 9, title: "Chapter 9: Out of Control", subtitle: "Out of Control", startPage: 9, endPage: 9, schemaDetails: { scene: "Out of Control" } },
    { id: "10", number: 10, title: "Chapter 10: Whiskey Clone", subtitle: "Whiskey Clone", startPage: 10, endPage: 10, schemaDetails: { scene: "Whiskey Clone" } },
    { id: "11", number: 11, title: "Chapter 11: Collapse of New Buildings", subtitle: "Collapse of New Buildings", startPage: 11, endPage: 11, schemaDetails: { scene: "Collapse of New Buildings" } },
    { id: "12", number: 12, title: "Chapter 12: Mitsuko", subtitle: "Mitsuko", startPage: 12, endPage: 12, schemaDetails: { scene: "Mitsuko" } },
    { id: "13", number: 13, title: "Chapter 13: Character Recognition", subtitle: "Character Recognition", startPage: 13, endPage: 13, schemaDetails: { scene: "Character Recognition" } },
    { id: "14", number: 14, title: "Chapter 14: Tokyo Chapter", subtitle: "Tokyo Chapter", startPage: 14, endPage: 14, schemaDetails: { scene: "Tokyo Chapter" } },
    { id: "15", number: 15, title: "Chapter 15: Akihabara", subtitle: "Akihabara", startPage: 15, endPage: 15, schemaDetails: { scene: "Akihabara" } },
    { id: "16", number: 16, title: "Chapter 16: Zona", subtitle: "Zona", startPage: 16, endPage: 16, schemaDetails: { scene: "Zona" } },
    { id: "17", number: 17, title: "Chapter 17: The Walls of Fame", subtitle: "The Walls of Fame", startPage: 17, endPage: 17, schemaDetails: { scene: "The Walls of Fame" } },
    { id: "18", number: 18, title: "Chapter 18: The Otaku", subtitle: "The Otaku", startPage: 18, endPage: 18, schemaDetails: { scene: "The Otaku" } },
    { id: "19", number: 19, title: "Chapter 19: Arleigh", subtitle: "Arleigh", startPage: 19, endPage: 19, schemaDetails: { scene: "Arleigh" } },
    { id: "20", number: 20, title: "Chapter 20: Monkey Boxing", subtitle: "Monkey Boxing", startPage: 20, endPage: 20, schemaDetails: { scene: "Monkey Boxing" } },
    { id: "21", number: 21, title: "Chapter 21: Standover Man", subtitle: "Standover Man", startPage: 21, endPage: 21, schemaDetails: { scene: "Standover Man" } },
    { id: "22", number: 22, title: "Chapter 22: Gomi Boy", subtitle: "Gomi Boy", startPage: 22, endPage: 22, schemaDetails: { scene: "Gomi Boy" } },
    { id: "23", number: 23, title: "Chapter 23: Here at the Western World", subtitle: "Here at the Western World", startPage: 23, endPage: 23, schemaDetails: { scene: "Here at the Western World" } },
    { id: "24", number: 24, title: "Chapter 24: Hotel Di", subtitle: "Hotel Di", startPage: 24, endPage: 24, schemaDetails: { scene: "Hotel Di" } },
    { id: "25", number: 25, title: "Chapter 25: The Idoru", subtitle: "The Idoru", startPage: 25, endPage: 25, schemaDetails: { scene: "The Idoru" } },
    { id: "26", number: 26, title: "Chapter 26: Hak Nam", subtitle: "Hak Nam", startPage: 26, endPage: 26, schemaDetails: { scene: "Hak Nam" } },
    { id: "27", number: 27, title: "Chapter 27: That Physical Thing", subtitle: "That Physical Thing", startPage: 27, endPage: 27, schemaDetails: { scene: "That Physical Thing" } },
    { id: "28", number: 28, title: "Chapter 28: A Matter of Credit", subtitle: "A Matter of Credit", startPage: 28, endPage: 28, schemaDetails: { scene: "A Matter of Credit" } },
    { id: "29", number: 29, title: "Chapter 29: Her Bad Side", subtitle: "Her Bad Side", startPage: 29, endPage: 29, schemaDetails: { scene: "Her Bad Side" } },
    { id: "30", number: 30, title: "Chapter 30: The Etruscan", subtitle: "The Etruscan", startPage: 30, endPage: 30, schemaDetails: { scene: "The Etruscan" } },
    { id: "31", number: 31, title: "Chapter 31: The Way Things Work", subtitle: "The Way Things Work", startPage: 31, endPage: 31, schemaDetails: { scene: "The Way Things Work" } },
    { id: "32", number: 32, title: "Chapter 32: The Uninvited", subtitle: "The Uninvited", startPage: 32, endPage: 32, schemaDetails: { scene: "The Uninvited" } },
    { id: "33", number: 33, title: "Chapter 33: Topology", subtitle: "Topology", startPage: 33, endPage: 33, schemaDetails: { scene: "Topology" } },
    { id: "34", number: 34, title: "Chapter 34: Casino", subtitle: "Casino", startPage: 34, endPage: 34, schemaDetails: { scene: "Casino" } },
    { id: "35", number: 35, title: "Chapter 35: The Testbed of Futurity", subtitle: "The Testbed of Futurity", startPage: 35, endPage: 35, schemaDetails: { scene: "The Testbed of Futurity" } },
    { id: "36", number: 36, title: "Chapter 36: Maryalice", subtitle: "Maryalice", startPage: 36, endPage: 36, schemaDetails: { scene: "Maryalice" } },
    { id: "37", number: 37, title: "Chapter 37: Work Experience", subtitle: "Work Experience", startPage: 37, endPage: 37, schemaDetails: { scene: "Work Experience" } },
    { id: "38", number: 38, title: "Chapter 38: Star", subtitle: "Star", startPage: 38, endPage: 38, schemaDetails: { scene: "Star" } },
    { id: "39", number: 39, title: "Chapter 39: Trans", subtitle: "Trans", startPage: 39, endPage: 39, schemaDetails: { scene: "Trans" } },
    { id: "40", number: 40, title: "Chapter 40: The Business", subtitle: "The Business", startPage: 40, endPage: 40, schemaDetails: { scene: "The Business" } },
    { id: "41", number: 41, title: "Chapter 41: Candlelight and Tears", subtitle: "Candlelight and Tears", startPage: 41, endPage: 41, schemaDetails: { scene: "Candlelight and Tears" } },
    { id: "42", number: 42, title: "Chapter 42: Checking Out", subtitle: "Checking Out", startPage: 42, endPage: 42, schemaDetails: { scene: "Checking Out" } },
    { id: "43", number: 43, title: "Chapter 43: Toecutter's Breakfast", subtitle: "Toecutter's Breakfast", startPage: 43, endPage: 43, schemaDetails: { scene: "Toecutter's Breakfast" } },
    { id: "44", number: 44, title: "Chapter 44: La Purissima", subtitle: "La Purissima", startPage: 44, endPage: 44, schemaDetails: { scene: "La Purissima" } },
    { id: "45", number: 45, title: "Chapter 45: Lucky", subtitle: "Lucky", startPage: 45, endPage: 45, schemaDetails: { scene: "Lucky" } },
    { id: "46", number: 46, title: "Chapter 46: Fables of the Reconstruction", subtitle: "Fables of the Reconstruction", startPage: 46, endPage: 46, schemaDetails: { scene: "Fables of the Reconstruction" } }
  ],
  registers: IDORU_REGISTERS,
};


/**
 * All Tomorrow's Parties (1999), William Gibson.
 * Indexing: chapter.line: page_number = chapter (1-73), line_number = synthetic coordinate spread through the chapter.
 * 438 annotations across 73 chapter units
 * (94 verbatim target phrases, 344 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const ALL_TOMORROWS_PARTIES_REGISTERS: AnalyticalRegister[] = [
  { id: "bridge-interstitial", name: "Bridge & interstitial space", category: 'Analytical Register', description: "The earthquake-damaged Bay Bridge settlement, Walled City, cardboard city, and other spaces between corporate and state control.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" },
  { id: "media-celebrity-simulation", name: "Media / celebrity / simulation", category: 'Analytical Register', description: "Rei Toei the idoru, Harwood's public relations, Tessa's documentary, and celebrity as simulation.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" },
  { id: "nanotech-materials", name: "Nanotech & materials", category: 'Analytical Register', description: "Nanofax units, programmable matter, watch restoration, and Rei Toei's crossing into physical form.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" },
  { id: "corporate-state-power", name: "Corporate & state power", category: 'Analytical Register', description: "Harwood Levine, Lucky Dragon franchising, autonomous zones, and recommodification of subcultures.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" },
  { id: "tokyo-california-place", name: "Tokyo / California place", category: 'Analytical Register', description: "Shinjuku and Tokyo against Los Angeles and San Francisco, two ends of one Pacific system.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" },
  { id: "pattern-nodal-data", name: "Pattern, nodal points & data", category: 'Analytical Register', description: "Laney's 5-SB pattern recognition, nodal points in history since 1911, and data as prophecy.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" },
  { id: "street-tech-slang", name: "Street tech & slang", category: 'Analytical Register', description: "Salvage, slang, couriers, security work, and improvised technique at street level.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" },
  { id: "bodies-identity", name: "Bodies & identity", category: 'Analytical Register', description: "Laney's ruined body, Chevette's flight from coercion, Silencio's silence, and personhood of the unreal.", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" }
];

export const ALL_TOMORROWS_PARTIES: WorkDefinition = {
  id: "all-tomorrows-parties",
  title: "All Tomorrow's Parties",
  shortTitle: "ATP",
  author: "William Gibson",
  year: 1999,
  language: 'en',
  description: "Gibson's Bridge trilogy closes as the nodal point approaches: the Bridge, a half-built second bridge, and the nanotech future being decided in a convenience store.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1999 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 73,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "ATP {page}.{line}",
  epubFilename: "all-tomorrows-parties.epub",
  annotationsPath: "annotations/all-tomorrows-parties",
  coverColor: "orange",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1: CARDBOARD CITY", subtitle: "CARDBOARD CITY", startPage: 1, endPage: 1, schemaDetails: { scene: "CARDBOARD CITY" } },
    { id: "2", number: 2, title: "Chapter 2: LUCKY DRAGON", subtitle: "LUCKY DRAGON", startPage: 2, endPage: 2, schemaDetails: { scene: "LUCKY DRAGON" } },
    { id: "3", number: 3, title: "Chapter 3: DEEP IN", subtitle: "DEEP IN", startPage: 3, endPage: 3, schemaDetails: { scene: "DEEP IN" } },
    { id: "4", number: 4, title: "Chapter 4: FORMAL ABSENCES OF PRECIOUS THINGS", subtitle: "FORMAL ABSENCES OF PRECIOUS THINGS", startPage: 4, endPage: 4, schemaDetails: { scene: "FORMAL ABSENCES OF PRECIOUS THINGS" } },
    { id: "5", number: 5, title: "Chapter 5: MARIACHI STATIC", subtitle: "MARIACHI STATIC", startPage: 5, endPage: 5, schemaDetails: { scene: "MARIACHI STATIC" } },
    { id: "6", number: 6, title: "Chapter 6: SILENCIO", subtitle: "SILENCIO", startPage: 6, endPage: 6, schemaDetails: { scene: "SILENCIO" } },
    { id: "7", number: 7, title: "Chapter 7: SHAREHOUSE", subtitle: "SHAREHOUSE", startPage: 7, endPage: 7, schemaDetails: { scene: "SHAREHOUSE" } },
    { id: "8", number: 8, title: "Chapter 8: THE HOLE", subtitle: "THE HOLE", startPage: 8, endPage: 8, schemaDetails: { scene: "THE HOLE" } },
    { id: "9", number: 9, title: "Chapter 9: SWEEP SECOND", subtitle: "SWEEP SECOND", startPage: 9, endPage: 9, schemaDetails: { scene: "SWEEP SECOND" } },
    { id: "10", number: 10, title: "Chapter 10: AMERICAN ACROPOLIS", subtitle: "AMERICAN ACROPOLIS", startPage: 10, endPage: 10, schemaDetails: { scene: "AMERICAN ACROPOLIS" } },
    { id: "11", number: 11, title: "Chapter 11: OTHER GUY", subtitle: "OTHER GUY", startPage: 11, endPage: 11, schemaDetails: { scene: "OTHER GUY" } },
    { id: "12", number: 12, title: "Chapter 12: EL PRIMERO", subtitle: "EL PRIMERO", startPage: 12, endPage: 12, schemaDetails: { scene: "EL PRIMERO" } },
    { id: "13", number: 13, title: "Chapter 13: SECONDHAND DAYLIGHT", subtitle: "SECONDHAND DAYLIGHT", startPage: 13, endPage: 13, schemaDetails: { scene: "SECONDHAND DAYLIGHT" } },
    { id: "14", number: 14, title: "Chapter 14: BREAKFAST, COOKING", subtitle: "BREAKFAST, COOKING", startPage: 14, endPage: 14, schemaDetails: { scene: "BREAKFAST, COOKING" } },
    { id: "15", number: 15, title: "Chapter 15: BACK UP HERE", subtitle: "BACK UP HERE", startPage: 15, endPage: 15, schemaDetails: { scene: "BACK UP HERE" } },
    { id: "16", number: 16, title: "Chapter 16: SUB-ROUTINES", subtitle: "SUB-ROUTINES", startPage: 16, endPage: 16, schemaDetails: { scene: "SUB-ROUTINES" } },
    { id: "17", number: 17, title: "Chapter 17: ZODIAC", subtitle: "ZODIAC", startPage: 17, endPage: 17, schemaDetails: { scene: "ZODIAC" } },
    { id: "18", number: 18, title: "Chapter 18: SELWYN TONG", subtitle: "SELWYN TONG", startPage: 18, endPage: 18, schemaDetails: { scene: "SELWYN TONG" } },
    { id: "19", number: 19, title: "Chapter 19: INTERSTITIAL", subtitle: "INTERSTITIAL", startPage: 19, endPage: 19, schemaDetails: { scene: "INTERSTITIAL" } },
    { id: "20", number: 20, title: "Chapter 20: BOOMZILLA", subtitle: "BOOMZILLA", startPage: 20, endPage: 20, schemaDetails: { scene: "BOOMZILLA" } },
    { id: "21", number: 21, title: "Chapter 21: PARAGON ASIA", subtitle: "PARAGON ASIA", startPage: 21, endPage: 21, schemaDetails: { scene: "PARAGON ASIA" } },
    { id: "22", number: 22, title: "Chapter 22: VEXED", subtitle: "VEXED", startPage: 22, endPage: 22, schemaDetails: { scene: "VEXED" } },
    { id: "23", number: 23, title: "Chapter 23: RUSSIAN HILL", subtitle: "RUSSIAN HILL", startPage: 23, endPage: 23, schemaDetails: { scene: "RUSSIAN HILL" } },
    { id: "24", number: 24, title: "Chapter 24: TWO LIGHTS ON BEHIND", subtitle: "TWO LIGHTS ON BEHIND", startPage: 24, endPage: 24, schemaDetails: { scene: "TWO LIGHTS ON BEHIND" } },
    { id: "25", number: 25, title: "Chapter 25: SUIT", subtitle: "SUIT", startPage: 25, endPage: 25, schemaDetails: { scene: "SUIT" } },
    { id: "26", number: 26, title: "Chapter 26: BAD SECTOR", subtitle: "BAD SECTOR", startPage: 26, endPage: 26, schemaDetails: { scene: "BAD SECTOR" } },
    { id: "27", number: 27, title: "Chapter 27: BED-AND-BREAKFAST", subtitle: "BED-AND-BREAKFAST", startPage: 27, endPage: 27, schemaDetails: { scene: "BED-AND-BREAKFAST" } },
    { id: "28", number: 28, title: "Chapter 28: FOLSOM STREET", subtitle: "FOLSOM STREET", startPage: 28, endPage: 28, schemaDetails: { scene: "FOLSOM STREET" } },
    { id: "29", number: 29, title: "Chapter 29: VICIOUS CYCLE", subtitle: "VICIOUS CYCLE", startPage: 29, endPage: 29, schemaDetails: { scene: "VICIOUS CYCLE" } },
    { id: "30", number: 30, title: "Chapter 30: ANOTHER ONE", subtitle: "ANOTHER ONE", startPage: 30, endPage: 30, schemaDetails: { scene: "ANOTHER ONE" } },
    { id: "31", number: 31, title: "Chapter 31: VIEW FROM A HELLWARD STANCHION", subtitle: "VIEW FROM A HELLWARD STANCHION", startPage: 31, endPage: 31, schemaDetails: { scene: "VIEW FROM A HELLWARD STANCHION" } },
    { id: "32", number: 32, title: "Chapter 32: LOWER COMPANIONS", subtitle: "LOWER COMPANIONS", startPage: 32, endPage: 32, schemaDetails: { scene: "LOWER COMPANIONS" } },
    { id: "33", number: 33, title: "Chapter 33: DURIUS", subtitle: "DURIUS", startPage: 33, endPage: 33, schemaDetails: { scene: "DURIUS" } },
    { id: "34", number: 34, title: "Chapter 34: MARKET DISCONTINUITIES", subtitle: "MARKET DISCONTINUITIES", startPage: 34, endPage: 34, schemaDetails: { scene: "MARKET DISCONTINUITIES" } },
    { id: "35", number: 35, title: "Chapter 35: ON AUTOMATIC", subtitle: "ON AUTOMATIC", startPage: 35, endPage: 35, schemaDetails: { scene: "ON AUTOMATIC" } },
    { id: "36", number: 36, title: "Chapter 36: FAMOUS ASPECT", subtitle: "FAMOUS ASPECT", startPage: 36, endPage: 36, schemaDetails: { scene: "FAMOUS ASPECT" } },
    { id: "37", number: 37, title: "Chapter 37: A LITTLE SHIT MONEY", subtitle: "A LITTLE SHIT MONEY", startPage: 37, endPage: 37, schemaDetails: { scene: "A LITTLE SHIT MONEY" } },
    { id: "38", number: 38, title: "Chapter 38: VINCENT BLACK LIGHTNING", subtitle: "VINCENT BLACK LIGHTNING", startPage: 38, endPage: 38, schemaDetails: { scene: "VINCENT BLACK LIGHTNING" } },
    { id: "39", number: 39, title: "Chapter 39: PANOPTICON", subtitle: "PANOPTICON", startPage: 39, endPage: 39, schemaDetails: { scene: "PANOPTICON" } },
    { id: "40", number: 40, title: "Chapter 40: YELLOW RIBBON", subtitle: "YELLOW RIBBON", startPage: 40, endPage: 40, schemaDetails: { scene: "YELLOW RIBBON" } },
    { id: "41", number: 41, title: "Chapter 41: TRANSAM", subtitle: "TRANSAM", startPage: 41, endPage: 41, schemaDetails: { scene: "TRANSAM" } },
    { id: "42", number: 42, title: "Chapter 42: RED GHOSTS OF EUROPEAN TIME", subtitle: "RED GHOSTS OF EUROPEAN TIME", startPage: 42, endPage: 42, schemaDetails: { scene: "RED GHOSTS OF EUROPEAN TIME" } },
    { id: "43", number: 43, title: "Chapter 43: LIBIA & PACO", subtitle: "LIBIA & PACO", startPage: 43, endPage: 43, schemaDetails: { scene: "LIBIA & PACO" } },
    { id: "44", number: 44, title: "Chapter 44: JUST WHEN YOU THINK", subtitle: "JUST WHEN YOU THINK", startPage: 44, endPage: 44, schemaDetails: { scene: "JUST WHEN YOU THINK" } },
    { id: "45", number: 45, title: "Chapter 45: JACK MOVE", subtitle: "JACK MOVE", startPage: 45, endPage: 45, schemaDetails: { scene: "JACK MOVE" } },
    { id: "46", number: 46, title: "Chapter 46: PINE BOX", subtitle: "PINE BOX", startPage: 46, endPage: 46, schemaDetails: { scene: "PINE BOX" } },
    { id: "47", number: 47, title: "Chapter 47: SAI SHING ROAD", subtitle: "SAI SHING ROAD", startPage: 47, endPage: 47, schemaDetails: { scene: "SAI SHING ROAD" } },
    { id: "48", number: 48, title: "Chapter 48: IN THE MOMENT", subtitle: "IN THE MOMENT", startPage: 48, endPage: 48, schemaDetails: { scene: "IN THE MOMENT" } },
    { id: "49", number: 49, title: "Chapter 49: RADON SHADOW", subtitle: "RADON SHADOW", startPage: 49, endPage: 49, schemaDetails: { scene: "RADON SHADOW" } },
    { id: "50", number: 50, title: "Chapter 50: 'MORE TROUBLE'", subtitle: "'MORE TROUBLE'", startPage: 50, endPage: 50, schemaDetails: { scene: "'MORE TROUBLE'" } },
    { id: "51", number: 51, title: "Chapter 51: THE REASON OF LIFE", subtitle: "THE REASON OF LIFE", startPage: 51, endPage: 51, schemaDetails: { scene: "THE REASON OF LIFE" } },
    { id: "52", number: 52, title: "Chapter 52: MY BOYFRIEND'S BACK", subtitle: "MY BOYFRIEND'S BACK", startPage: 52, endPage: 52, schemaDetails: { scene: "MY BOYFRIEND'S BACK" } },
    { id: "53", number: 53, title: "Chapter 53: (YOU KNOW I CAN'T LET YOU) SLIDE THROUGH MY HANDS", subtitle: "(YOU KNOW I CAN'T LET YOU) SLIDE THROUGH MY HANDS", startPage: 53, endPage: 53, schemaDetails: { scene: "(YOU KNOW I CAN'T LET YOU) SLIDE THROUGH MY HANDS" } },
    { id: "54", number: 54, title: "Chapter 54: SOME THINGS NEVER HAPPEN", subtitle: "SOME THINGS NEVER HAPPEN", startPage: 54, endPage: 54, schemaDetails: { scene: "SOME THINGS NEVER HAPPEN" } },
    { id: "55", number: 55, title: "Chapter 55: BRIGHT YOUNG THINGS", subtitle: "BRIGHT YOUNG THINGS", startPage: 55, endPage: 55, schemaDetails: { scene: "BRIGHT YOUNG THINGS" } },
    { id: "56", number: 56, title: "Chapter 56: KOMBINAT PIECE", subtitle: "KOMBINAT PIECE", startPage: 56, endPage: 56, schemaDetails: { scene: "KOMBINAT PIECE" } },
    { id: "57", number: 57, title: "Chapter 57: EYE", subtitle: "EYE", startPage: 57, endPage: 57, schemaDetails: { scene: "EYE" } },
    { id: "58", number: 58, title: "Chapter 58: SMALL BLUE ABSENCE", subtitle: "SMALL BLUE ABSENCE", startPage: 58, endPage: 58, schemaDetails: { scene: "SMALL BLUE ABSENCE" } },
    { id: "59", number: 59, title: "Chapter 59: THE BIRDS ARE ON FIRE", subtitle: "THE BIRDS ARE ON FIRE", startPage: 59, endPage: 59, schemaDetails: { scene: "THE BIRDS ARE ON FIRE" } },
    { id: "60", number: 60, title: "Chapter 60: RATS KNOW", subtitle: "RATS KNOW", startPage: 60, endPage: 60, schemaDetails: { scene: "RATS KNOW" } },
    { id: "61", number: 61, title: "Chapter 61: FUTUREMATIC", subtitle: "FUTUREMATIC", startPage: 61, endPage: 61, schemaDetails: { scene: "FUTUREMATIC" } },
    { id: "62", number: 62, title: "Chapter 62: LOS PROJECTOS", subtitle: "LOS PROJECTOS", startPage: 62, endPage: 62, schemaDetails: { scene: "LOS PROJECTOS" } },
    { id: "63", number: 63, title: "Chapter 63: FUNICULAR", subtitle: "FUNICULAR", startPage: 63, endPage: 63, schemaDetails: { scene: "FUNICULAR" } },
    { id: "64", number: 64, title: "Chapter 64: TAG", subtitle: "TAG", startPage: 64, endPage: 64, schemaDetails: { scene: "TAG" } },
    { id: "65", number: 65, title: "Chapter 65: OPEN AIR", subtitle: "OPEN AIR", startPage: 65, endPage: 65, schemaDetails: { scene: "OPEN AIR" } },
    { id: "66", number: 66, title: "Chapter 66: BULKLIFT", subtitle: "BULKLIFT", startPage: 66, endPage: 66, schemaDetails: { scene: "BULKLIFT" } },
    { id: "67", number: 67, title: "Chapter 67: SILVER CASTLE", subtitle: "SILVER CASTLE", startPage: 67, endPage: 67, schemaDetails: { scene: "SILVER CASTLE" } },
    { id: "68", number: 68, title: "Chapter 68: THE ABSOLUTE AT LARGE", subtitle: "THE ABSOLUTE AT LARGE", startPage: 68, endPage: 68, schemaDetails: { scene: "THE ABSOLUTE AT LARGE" } },
    { id: "69", number: 69, title: "Chapter 69: EVERYTHING TAKES FOREVER", subtitle: "EVERYTHING TAKES FOREVER", startPage: 69, endPage: 69, schemaDetails: { scene: "EVERYTHING TAKES FOREVER" } },
    { id: "70", number: 70, title: "Chapter 70: COURTESY CALL", subtitle: "COURTESY CALL", startPage: 70, endPage: 70, schemaDetails: { scene: "COURTESY CALL" } },
    { id: "71", number: 71, title: "Chapter 71: YAMAZAKI", subtitle: "YAMAZAKI", startPage: 71, endPage: 71, schemaDetails: { scene: "YAMAZAKI" } },
    { id: "72", number: 72, title: "Chapter 72: FONTAINE", subtitle: "FONTAINE", startPage: 72, endPage: 72, schemaDetails: { scene: "FONTAINE" } },
    { id: "73", number: 73, title: "Chapter 73: SILENCIO", subtitle: "SILENCIO", startPage: 73, endPage: 73, schemaDetails: { scene: "SILENCIO" } }
  ],
  registers: ALL_TOMORROWS_PARTIES_REGISTERS,
};


/**
 * The Odyssey (1900), Homer (trans. Samuel Butler).
 * Indexing: book.paragraph: page_number = book (1-24), line_number = paragraph within the book in Gutenberg #1727 (Butler heading and endnotes excluded). Greek line references live in gloss bodies.
 * 144 annotations across 24 book units
 * (144 verbatim target phrases, 0 topic anchors).
 * Public-domain Gutenberg text with SHA-256 checksum pin (see epubSha256).
 */
export const ODYSSEY_REGISTERS: AnalyticalRegister[] = [
  { id: "man-of-many-turns", name: "The Man of Many Turns", category: 'Analytical Register', description: "Odysseus: cunning, endurance, disguise, self-command and the lies that keep him alive.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" },
  { id: "home-and-household", name: "Home & Household", category: 'Analytical Register', description: "Penelope, Telemachus, Laertes, the suitors, and the estate being eaten and reclaimed.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" },
  { id: "gods-and-fate", name: "Gods & Fate", category: 'Analytical Register', description: "Athena/Minerva, Poseidon/Neptune, Zeus/Jove; prophecy, omens and divine stage-management.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" },
  { id: "sea-and-voyaging", name: "Sea & Voyaging", category: 'Analytical Register', description: "Ships, rafts, storms and the geography, real and mythic, of the long return.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" },
  { id: "monsters-and-others", name: "Monsters & Others", category: 'Analytical Register', description: "Cyclops, Circe, Sirens, Scylla, Lotus-eaters and the non-human peoples of the apologoi.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" },
  { id: "hospitality-xenia", name: "Hospitality (Xenia)", category: 'Analytical Register', description: "Hosts, guests, beggars, gifts and supplication: the code the suitors and Cyclops violate.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" },
  { id: "storytelling", name: "Storytelling", category: 'Analytical Register', description: "The apologoi, false Cretan tales, bards, recognition scenes, the scar and the bed.", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" },
  { id: "iliads-shadow", name: "The Iliad's Shadow", category: 'Analytical Register', description: "Troy, the dead, Agamemnon and Achilles; the heroic code weighed against survival.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" }
];

export const ODYSSEY: WorkDefinition = {
  id: "odyssey",
  title: "The Odyssey",
  shortTitle: "OD",
  author: "Homer (trans. Samuel Butler)",
  year: 1900,
  language: 'en',
  description: "Homer's epic of return in Samuel Butler's public-domain prose translation (1900): 24 books, indexed by book and paragraph, with Butler's Roman names (Ulysses, Minerva) preserved.",
  isPublicDomain: true,
  copyrightNotice: "Homer; Samuel Butler's prose translation (1900; Butler d. 1902) and Project Gutenberg #1727 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 24,
  startPage: 1,
  divisionType: "book",
  citationFormat: "OD {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/cache/epub/1727/pg1727.epub",
  archiveUrl: "https://www.gutenberg.org/cache/epub/1727/pg1727.epub",
  epubFilename: "pg1727.epub",
  epubSha256: "8737bf75b81d3dcd28fc2da2c443d50a97fcd2cd477e1812210d7e3281f92b91",
  epubSizeBytes: 380333,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/cache/epub/1727/pg1727.epub", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "8737bf75b81d3dcd28fc2da2c443d50a97fcd2cd477e1812210d7e3281f92b91" },
  ],
  annotationsPath: "annotations/odyssey",
  coverColor: "blue",
  divisions: [
    { id: "1", number: 1, title: "Book 1: The Gods In Council—Minerva'S Visit To Ithaca—The Challenge From Telemachus To The Suitors", subtitle: "The Gods In Council—Minerva'S Visit To Ithaca—The Challenge From Telemachus To The Suitors", startPage: 1, endPage: 1, schemaDetails: { scene: "The Gods In Council—Minerva'S Visit To Ithaca—The Challenge From Telemachus To The Suitors" } },
    { id: "2", number: 2, title: "Book 2: Assembly Of The People Of Ithaca—Speeches Of Telemachus And Of The Suitors—Telemachus Makes His Preparations And Starts For Pylos With Minerva Disguised As Mentor", subtitle: "Assembly Of The People Of Ithaca—Speeches Of Telemachus And Of The Suitors—Telemachus Makes His Preparations And Starts For Pylos With Minerva Disguised As Mentor", startPage: 2, endPage: 2, schemaDetails: { scene: "Assembly Of The People Of Ithaca—Speeches Of Telemachus And Of The Suitors—Telemachus Makes His Preparations And Starts For Pylos With Minerva Disguised As Mentor" } },
    { id: "3", number: 3, title: "Book 3: Telemachus Visits Nestor At Pylos", subtitle: "Telemachus Visits Nestor At Pylos", startPage: 3, endPage: 3, schemaDetails: { scene: "Telemachus Visits Nestor At Pylos" } },
    { id: "4", number: 4, title: "Book 4: The Visit To King Menelaus, Who Tells His Story—Meanwhile The Suitors In Ithaca Plot Against Telemachus", subtitle: "The Visit To King Menelaus, Who Tells His Story—Meanwhile The Suitors In Ithaca Plot Against Telemachus", startPage: 4, endPage: 4, schemaDetails: { scene: "The Visit To King Menelaus, Who Tells His Story—Meanwhile The Suitors In Ithaca Plot Against Telemachus" } },
    { id: "5", number: 5, title: "Book 5: Calypso—Ulysses Reaches Scheria On A Raft", subtitle: "Calypso—Ulysses Reaches Scheria On A Raft", startPage: 5, endPage: 5, schemaDetails: { scene: "Calypso—Ulysses Reaches Scheria On A Raft" } },
    { id: "6", number: 6, title: "Book 6: The Meeting Between Nausicaa And Ulysses", subtitle: "The Meeting Between Nausicaa And Ulysses", startPage: 6, endPage: 6, schemaDetails: { scene: "The Meeting Between Nausicaa And Ulysses" } },
    { id: "7", number: 7, title: "Book 7: Reception Of Ulysses At The Palace Of King Alcinous", subtitle: "Reception Of Ulysses At The Palace Of King Alcinous", startPage: 7, endPage: 7, schemaDetails: { scene: "Reception Of Ulysses At The Palace Of King Alcinous" } },
    { id: "8", number: 8, title: "Book 8: Banquet In The House Of Alcinous—The Games", subtitle: "Banquet In The House Of Alcinous—The Games", startPage: 8, endPage: 8, schemaDetails: { scene: "Banquet In The House Of Alcinous—The Games" } },
    { id: "9", number: 9, title: "Book 9: Ulysses Declares Himself And Begins His Story—-The Cicons, Lotophagi, And Cyclopes", subtitle: "Ulysses Declares Himself And Begins His Story—-The Cicons, Lotophagi, And Cyclopes", startPage: 9, endPage: 9, schemaDetails: { scene: "Ulysses Declares Himself And Begins His Story—-The Cicons, Lotophagi, And Cyclopes" } },
    { id: "10", number: 10, title: "Book 10: Aeolus, The Laestrygones, Circe", subtitle: "Aeolus, The Laestrygones, Circe", startPage: 10, endPage: 10, schemaDetails: { scene: "Aeolus, The Laestrygones, Circe" } },
    { id: "11", number: 11, title: "Book 11: The Visit To The Dead", subtitle: "The Visit To The Dead", startPage: 11, endPage: 11, schemaDetails: { scene: "The Visit To The Dead" } },
    { id: "12", number: 12, title: "Book 12: The Sirens, Scylla And Charybdis, The Cattle Of The Sun", subtitle: "The Sirens, Scylla And Charybdis, The Cattle Of The Sun", startPage: 12, endPage: 12, schemaDetails: { scene: "The Sirens, Scylla And Charybdis, The Cattle Of The Sun" } },
    { id: "13", number: 13, title: "Book 13: Ulysses Leaves Scheria And Returns To Ithaca", subtitle: "Ulysses Leaves Scheria And Returns To Ithaca", startPage: 13, endPage: 13, schemaDetails: { scene: "Ulysses Leaves Scheria And Returns To Ithaca" } },
    { id: "14", number: 14, title: "Book 14: Ulysses In The Hut With Eumaeus", subtitle: "Ulysses In The Hut With Eumaeus", startPage: 14, endPage: 14, schemaDetails: { scene: "Ulysses In The Hut With Eumaeus" } },
    { id: "15", number: 15, title: "Book 15: Minerva Summons Telemachus From Lacedaemon—He Meets With Theoclymenus At Pylos And Brings Him To Ithaca—On Landing He Goes To The Hut Of Eumaeus", subtitle: "Minerva Summons Telemachus From Lacedaemon—He Meets With Theoclymenus At Pylos And Brings Him To Ithaca—On Landing He Goes To The Hut Of Eumaeus", startPage: 15, endPage: 15, schemaDetails: { scene: "Minerva Summons Telemachus From Lacedaemon—He Meets With Theoclymenus At Pylos And Brings Him To Ithaca—On Landing He Goes To The Hut Of Eumaeus" } },
    { id: "16", number: 16, title: "Book 16: Ulysses Reveals Himself To Telemachus", subtitle: "Ulysses Reveals Himself To Telemachus", startPage: 16, endPage: 16, schemaDetails: { scene: "Ulysses Reveals Himself To Telemachus" } },
    { id: "17", number: 17, title: "Book 17: Telemachus And His Mother Meet—Ulysses And Eumaeus Come Down To The Town, And Ulysses Is Insulted By Melanthius—He Is Recognised By The Dog Argos—He Is Insulted And Presently Struck By Antinous With A Stool—Penelope Desires That He Shall Be Sent To Her", subtitle: "Telemachus And His Mother Meet—Ulysses And Eumaeus Come Down To The Town, And Ulysses Is Insulted By Melanthius—He Is Recognised By The Dog Argos—He Is Insulted And Presently Struck By Antinous With A Stool—Penelope Desires That He Shall Be Sent To Her", startPage: 17, endPage: 17, schemaDetails: { scene: "Telemachus And His Mother Meet—Ulysses And Eumaeus Come Down To The Town, And Ulysses Is Insulted By Melanthius—He Is Recognised By The Dog Argos—He Is Insulted And Presently Struck By Antinous With A Stool—Penelope Desires That He Shall Be Sent To Her" } },
    { id: "18", number: 18, title: "Book 18: The Fight With Irus—Ulysses Warns Amphinomus—Penelope Gets Presents From The Suitors—The Braziers—Ulysses Rebukes Eurymachus", subtitle: "The Fight With Irus—Ulysses Warns Amphinomus—Penelope Gets Presents From The Suitors—The Braziers—Ulysses Rebukes Eurymachus", startPage: 18, endPage: 18, schemaDetails: { scene: "The Fight With Irus—Ulysses Warns Amphinomus—Penelope Gets Presents From The Suitors—The Braziers—Ulysses Rebukes Eurymachus" } },
    { id: "19", number: 19, title: "Book 19: Telemachus And Ulysses Remove The Armour—Ulysses Interviews Penelope—Euryclea Washes His Feet And Recognises The Scar On His Leg—Penelope Tells Her Dream To Ulysses", subtitle: "Telemachus And Ulysses Remove The Armour—Ulysses Interviews Penelope—Euryclea Washes His Feet And Recognises The Scar On His Leg—Penelope Tells Her Dream To Ulysses", startPage: 19, endPage: 19, schemaDetails: { scene: "Telemachus And Ulysses Remove The Armour—Ulysses Interviews Penelope—Euryclea Washes His Feet And Recognises The Scar On His Leg—Penelope Tells Her Dream To Ulysses" } },
    { id: "20", number: 20, title: "Book 20: Ulysses Cannot Sleep—Penelope'S Prayer To Diana—The Two Signs From Heaven—Eumaeus And Philoetius Arrive—The Suitors Dine—Ctesippus Throws An Ox'S Foot At Ulysses—Theoclymenus Foretells Disaster And Leaves The House", subtitle: "Ulysses Cannot Sleep—Penelope'S Prayer To Diana—The Two Signs From Heaven—Eumaeus And Philoetius Arrive—The Suitors Dine—Ctesippus Throws An Ox'S Foot At Ulysses—Theoclymenus Foretells Disaster And Leaves The House", startPage: 20, endPage: 20, schemaDetails: { scene: "Ulysses Cannot Sleep—Penelope'S Prayer To Diana—The Two Signs From Heaven—Eumaeus And Philoetius Arrive—The Suitors Dine—Ctesippus Throws An Ox'S Foot At Ulysses—Theoclymenus Foretells Disaster And Leaves The House" } },
    { id: "21", number: 21, title: "Book 21: The Trial Of The Axes, During Which Ulysses Reveals Himself To Eumaeus And Philoetius", subtitle: "The Trial Of The Axes, During Which Ulysses Reveals Himself To Eumaeus And Philoetius", startPage: 21, endPage: 21, schemaDetails: { scene: "The Trial Of The Axes, During Which Ulysses Reveals Himself To Eumaeus And Philoetius" } },
    { id: "22", number: 22, title: "Book 22: The Killing Of The Suitors—The Maids Who Have Misconducted Themselves Are Made To Cleanse The Cloisters And Are Then Hanged", subtitle: "The Killing Of The Suitors—The Maids Who Have Misconducted Themselves Are Made To Cleanse The Cloisters And Are Then Hanged", startPage: 22, endPage: 22, schemaDetails: { scene: "The Killing Of The Suitors—The Maids Who Have Misconducted Themselves Are Made To Cleanse The Cloisters And Are Then Hanged" } },
    { id: "23", number: 23, title: "Book 23: Penelope Eventually Recognises Her Husband—Early In The Morning Ulysses, Telemachus, Eumaeus, And Philoetius Leave The Town", subtitle: "Penelope Eventually Recognises Her Husband—Early In The Morning Ulysses, Telemachus, Eumaeus, And Philoetius Leave The Town", startPage: 23, endPage: 23, schemaDetails: { scene: "Penelope Eventually Recognises Her Husband—Early In The Morning Ulysses, Telemachus, Eumaeus, And Philoetius Leave The Town" } },
    { id: "24", number: 24, title: "Book 24: The Ghosts Of The Suitors In Hades—Ulysses And His Men Go To The House Of Laertes—The People Of Ithaca Come Out To Attack Ulysses, But Minerva Concludes A Peace", subtitle: "The Ghosts Of The Suitors In Hades—Ulysses And His Men Go To The House Of Laertes—The People Of Ithaca Come Out To Attack Ulysses, But Minerva Concludes A Peace", startPage: 24, endPage: 24, schemaDetails: { scene: "The Ghosts Of The Suitors In Hades—Ulysses And His Men Go To The House Of Laertes—The People Of Ithaca Come Out To Attack Ulysses, But Minerva Concludes A Peace" } }
  ],
  registers: ODYSSEY_REGISTERS,
};


/**
 * Moby-Dick; or, The Whale (1851), Herman Melville.
 * Indexing: chapter.paragraph: page_number = unit (0 = Etymology/Extracts front matter, 1-135 chapters, 136 = Epilogue), line_number = paragraph within the unit in Gutenberg #2701. Length-scaled density.
 * 832 annotations across 137 chapter units
 * (832 verbatim target phrases, 0 topic anchors).
 * Public-domain Gutenberg text with SHA-256 checksum pin (see epubSha256).
 */
export const MOBY_DICK_REGISTERS: AnalyticalRegister[] = [
  { id: "ishmael-narration", name: "Ishmael & Narration", category: 'Analytical Register', description: "Voice, digression, essay and drama breaking the first-person frame; the narrator who vanishes and returns.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" },
  { id: "ahab-quarter-deck", name: "Ahab & the Quarter-Deck", category: 'Analytical Register', description: "Monomania, command, the doubloon, and Ahab's metaphysical quarrel with the whale.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" },
  { id: "the-crew", name: "The Crew", category: 'Analytical Register', description: "Queequeg, Starbuck, Stubb, Flask, Pip, Fedallah and the Pequod's multicultural forecastle.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" },
  { id: "the-whale", name: "The Whale", category: 'Analytical Register', description: "Cetology, whiteness, anatomy and the animal itself, from fossil to living Leviathan.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" },
  { id: "whaling-craft", name: "Whaling Craft", category: 'Analytical Register', description: "Boats, line, dart, cutting-in, try-works, oil, bone and the economics of the fishery.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" },
  { id: "scripture-sermon", name: "Scripture & Sermon", category: 'Analytical Register', description: "Jonah, Father Mapple, biblical allusion, prophecy and the novel's pulpit rhetoric.", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" },
  { id: "ships-met", name: "Ships Met", category: 'Analytical Register', description: "The gams from Albatross to Rachel: other captains as mirrors, warnings and foils.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "fate-omens-sea", name: "Fate, Omens & the Sea", category: 'Analytical Register', description: "Prophecy, weather, dreams, the Pacific, and the three days' Chase.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" }
];

export const MOBY_DICK: WorkDefinition = {
  id: "moby-dick",
  title: "Moby-Dick; or, The Whale",
  shortTitle: "MD",
  author: "Herman Melville",
  year: 1851,
  language: 'en',
  description: "Melville's whaling epic in the public-domain Project Gutenberg #2701 text: Etymology/Extracts as unit 0, 135 titled chapters, and the Epilogue as unit 136, indexed by chapter and paragraph.",
  isPublicDomain: true,
  copyrightNotice: "Herman Melville (1851); Project Gutenberg #2701 text is in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 136,
  startPage: 0,
  divisionType: "chapter",
  citationFormat: "MD {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/cache/epub/2701/pg2701.epub",
  archiveUrl: "https://www.gutenberg.org/cache/epub/2701/pg2701.epub",
  epubFilename: "pg2701.epub",
  epubSha256: "7d985ed9126b58766bbf1f43816a4ef79e65f80b815384020e153f1995d47074",
  epubSizeBytes: 722877,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/cache/epub/2701/pg2701.epub", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "7d985ed9126b58766bbf1f43816a4ef79e65f80b815384020e153f1995d47074" },
  ],
  annotationsPath: "annotations/moby-dick",
  coverColor: "slate",
  divisions: [
    { id: "0", number: 0, title: "Etymology and Extracts", subtitle: "Etymology and Extracts", startPage: 0, endPage: 0, schemaDetails: { scene: "Etymology and Extracts" } },
    { id: "1", number: 1, title: "Chapter 1: Loomings", subtitle: "Loomings", startPage: 1, endPage: 1, schemaDetails: { scene: "Loomings" } },
    { id: "2", number: 2, title: "Chapter 2: The Carpet-Bag", subtitle: "The Carpet-Bag", startPage: 2, endPage: 2, schemaDetails: { scene: "The Carpet-Bag" } },
    { id: "3", number: 3, title: "Chapter 3: The Spouter-Inn", subtitle: "The Spouter-Inn", startPage: 3, endPage: 3, schemaDetails: { scene: "The Spouter-Inn" } },
    { id: "4", number: 4, title: "Chapter 4: The Counterpane", subtitle: "The Counterpane", startPage: 4, endPage: 4, schemaDetails: { scene: "The Counterpane" } },
    { id: "5", number: 5, title: "Chapter 5: Breakfast", subtitle: "Breakfast", startPage: 5, endPage: 5, schemaDetails: { scene: "Breakfast" } },
    { id: "6", number: 6, title: "Chapter 6: The Street", subtitle: "The Street", startPage: 6, endPage: 6, schemaDetails: { scene: "The Street" } },
    { id: "7", number: 7, title: "Chapter 7: The Chapel", subtitle: "The Chapel", startPage: 7, endPage: 7, schemaDetails: { scene: "The Chapel" } },
    { id: "8", number: 8, title: "Chapter 8: The Pulpit", subtitle: "The Pulpit", startPage: 8, endPage: 8, schemaDetails: { scene: "The Pulpit" } },
    { id: "9", number: 9, title: "Chapter 9: The Sermon", subtitle: "The Sermon", startPage: 9, endPage: 9, schemaDetails: { scene: "The Sermon" } },
    { id: "10", number: 10, title: "Chapter 10: A Bosom Friend", subtitle: "A Bosom Friend", startPage: 10, endPage: 10, schemaDetails: { scene: "A Bosom Friend" } },
    { id: "11", number: 11, title: "Chapter 11: Nightgown", subtitle: "Nightgown", startPage: 11, endPage: 11, schemaDetails: { scene: "Nightgown" } },
    { id: "12", number: 12, title: "Chapter 12: Biographical", subtitle: "Biographical", startPage: 12, endPage: 12, schemaDetails: { scene: "Biographical" } },
    { id: "13", number: 13, title: "Chapter 13: Wheelbarrow", subtitle: "Wheelbarrow", startPage: 13, endPage: 13, schemaDetails: { scene: "Wheelbarrow" } },
    { id: "14", number: 14, title: "Chapter 14: Nantucket", subtitle: "Nantucket", startPage: 14, endPage: 14, schemaDetails: { scene: "Nantucket" } },
    { id: "15", number: 15, title: "Chapter 15: Chowder", subtitle: "Chowder", startPage: 15, endPage: 15, schemaDetails: { scene: "Chowder" } },
    { id: "16", number: 16, title: "Chapter 16: The Ship", subtitle: "The Ship", startPage: 16, endPage: 16, schemaDetails: { scene: "The Ship" } },
    { id: "17", number: 17, title: "Chapter 17: The Ramadan", subtitle: "The Ramadan", startPage: 17, endPage: 17, schemaDetails: { scene: "The Ramadan" } },
    { id: "18", number: 18, title: "Chapter 18: His Mark", subtitle: "His Mark", startPage: 18, endPage: 18, schemaDetails: { scene: "His Mark" } },
    { id: "19", number: 19, title: "Chapter 19: The Prophet", subtitle: "The Prophet", startPage: 19, endPage: 19, schemaDetails: { scene: "The Prophet" } },
    { id: "20", number: 20, title: "Chapter 20: All Astir", subtitle: "All Astir", startPage: 20, endPage: 20, schemaDetails: { scene: "All Astir" } },
    { id: "21", number: 21, title: "Chapter 21: Going Aboard", subtitle: "Going Aboard", startPage: 21, endPage: 21, schemaDetails: { scene: "Going Aboard" } },
    { id: "22", number: 22, title: "Chapter 22: Merry Christmas", subtitle: "Merry Christmas", startPage: 22, endPage: 22, schemaDetails: { scene: "Merry Christmas" } },
    { id: "23", number: 23, title: "Chapter 23: The Lee Shore", subtitle: "The Lee Shore", startPage: 23, endPage: 23, schemaDetails: { scene: "The Lee Shore" } },
    { id: "24", number: 24, title: "Chapter 24: The Advocate", subtitle: "The Advocate", startPage: 24, endPage: 24, schemaDetails: { scene: "The Advocate" } },
    { id: "25", number: 25, title: "Chapter 25: Postscript", subtitle: "Postscript", startPage: 25, endPage: 25, schemaDetails: { scene: "Postscript" } },
    { id: "26", number: 26, title: "Chapter 26: Knights and Squires", subtitle: "Knights and Squires", startPage: 26, endPage: 26, schemaDetails: { scene: "Knights and Squires" } },
    { id: "27", number: 27, title: "Chapter 27: Knights and Squires", subtitle: "Knights and Squires", startPage: 27, endPage: 27, schemaDetails: { scene: "Knights and Squires" } },
    { id: "28", number: 28, title: "Chapter 28: Ahab", subtitle: "Ahab", startPage: 28, endPage: 28, schemaDetails: { scene: "Ahab" } },
    { id: "29", number: 29, title: "Chapter 29: Enter Ahab; to Him, Stubb", subtitle: "Enter Ahab; to Him, Stubb", startPage: 29, endPage: 29, schemaDetails: { scene: "Enter Ahab; to Him, Stubb" } },
    { id: "30", number: 30, title: "Chapter 30: The Pipe", subtitle: "The Pipe", startPage: 30, endPage: 30, schemaDetails: { scene: "The Pipe" } },
    { id: "31", number: 31, title: "Chapter 31: Queen Mab", subtitle: "Queen Mab", startPage: 31, endPage: 31, schemaDetails: { scene: "Queen Mab" } },
    { id: "32", number: 32, title: "Chapter 32: Cetology", subtitle: "Cetology", startPage: 32, endPage: 32, schemaDetails: { scene: "Cetology" } },
    { id: "33", number: 33, title: "Chapter 33: The Specksnyder", subtitle: "The Specksnyder", startPage: 33, endPage: 33, schemaDetails: { scene: "The Specksnyder" } },
    { id: "34", number: 34, title: "Chapter 34: The Cabin-Table", subtitle: "The Cabin-Table", startPage: 34, endPage: 34, schemaDetails: { scene: "The Cabin-Table" } },
    { id: "35", number: 35, title: "Chapter 35: The Mast-Head", subtitle: "The Mast-Head", startPage: 35, endPage: 35, schemaDetails: { scene: "The Mast-Head" } },
    { id: "36", number: 36, title: "Chapter 36: The Quarter-Deck", subtitle: "The Quarter-Deck", startPage: 36, endPage: 36, schemaDetails: { scene: "The Quarter-Deck" } },
    { id: "37", number: 37, title: "Chapter 37: Sunset", subtitle: "Sunset", startPage: 37, endPage: 37, schemaDetails: { scene: "Sunset" } },
    { id: "38", number: 38, title: "Chapter 38: Dusk", subtitle: "Dusk", startPage: 38, endPage: 38, schemaDetails: { scene: "Dusk" } },
    { id: "39", number: 39, title: "Chapter 39: First Night-Watch", subtitle: "First Night-Watch", startPage: 39, endPage: 39, schemaDetails: { scene: "First Night-Watch" } },
    { id: "40", number: 40, title: "Chapter 40: Midnight, Forecastle", subtitle: "Midnight, Forecastle", startPage: 40, endPage: 40, schemaDetails: { scene: "Midnight, Forecastle" } },
    { id: "41", number: 41, title: "Chapter 41: Moby Dick", subtitle: "Moby Dick", startPage: 41, endPage: 41, schemaDetails: { scene: "Moby Dick" } },
    { id: "42", number: 42, title: "Chapter 42: The Whiteness of the Whale", subtitle: "The Whiteness of the Whale", startPage: 42, endPage: 42, schemaDetails: { scene: "The Whiteness of the Whale" } },
    { id: "43", number: 43, title: "Chapter 43: Hark!", subtitle: "Hark!", startPage: 43, endPage: 43, schemaDetails: { scene: "Hark!" } },
    { id: "44", number: 44, title: "Chapter 44: The Chart", subtitle: "The Chart", startPage: 44, endPage: 44, schemaDetails: { scene: "The Chart" } },
    { id: "45", number: 45, title: "Chapter 45: The Affidavit", subtitle: "The Affidavit", startPage: 45, endPage: 45, schemaDetails: { scene: "The Affidavit" } },
    { id: "46", number: 46, title: "Chapter 46: Surmises", subtitle: "Surmises", startPage: 46, endPage: 46, schemaDetails: { scene: "Surmises" } },
    { id: "47", number: 47, title: "Chapter 47: The Mat-Maker", subtitle: "The Mat-Maker", startPage: 47, endPage: 47, schemaDetails: { scene: "The Mat-Maker" } },
    { id: "48", number: 48, title: "Chapter 48: The First Lowering", subtitle: "The First Lowering", startPage: 48, endPage: 48, schemaDetails: { scene: "The First Lowering" } },
    { id: "49", number: 49, title: "Chapter 49: The Hyena", subtitle: "The Hyena", startPage: 49, endPage: 49, schemaDetails: { scene: "The Hyena" } },
    { id: "50", number: 50, title: "Chapter 50: Ahab’s Boat and Crew. Fedallah", subtitle: "Ahab’s Boat and Crew. Fedallah", startPage: 50, endPage: 50, schemaDetails: { scene: "Ahab’s Boat and Crew. Fedallah" } },
    { id: "51", number: 51, title: "Chapter 51: The Spirit-Spout", subtitle: "The Spirit-Spout", startPage: 51, endPage: 51, schemaDetails: { scene: "The Spirit-Spout" } },
    { id: "52", number: 52, title: "Chapter 52: The Albatross", subtitle: "The Albatross", startPage: 52, endPage: 52, schemaDetails: { scene: "The Albatross" } },
    { id: "53", number: 53, title: "Chapter 53: The Gam", subtitle: "The Gam", startPage: 53, endPage: 53, schemaDetails: { scene: "The Gam" } },
    { id: "54", number: 54, title: "Chapter 54: The Town-Ho’s Story", subtitle: "The Town-Ho’s Story", startPage: 54, endPage: 54, schemaDetails: { scene: "The Town-Ho’s Story" } },
    { id: "55", number: 55, title: "Chapter 55: Of the Monstrous Pictures of Whales", subtitle: "Of the Monstrous Pictures of Whales", startPage: 55, endPage: 55, schemaDetails: { scene: "Of the Monstrous Pictures of Whales" } },
    { id: "56", number: 56, title: "Chapter 56: Of the Less Erroneous Pictures of Whales, and the True", subtitle: "Of the Less Erroneous Pictures of Whales, and the True", startPage: 56, endPage: 56, schemaDetails: { scene: "Of the Less Erroneous Pictures of Whales, and the True" } },
    { id: "57", number: 57, title: "Chapter 57: Of Whales in Paint; in Teeth; in Wood; in Sheet-Iron; in", subtitle: "Of Whales in Paint; in Teeth; in Wood; in Sheet-Iron; in", startPage: 57, endPage: 57, schemaDetails: { scene: "Of Whales in Paint; in Teeth; in Wood; in Sheet-Iron; in" } },
    { id: "58", number: 58, title: "Chapter 58: Brit", subtitle: "Brit", startPage: 58, endPage: 58, schemaDetails: { scene: "Brit" } },
    { id: "59", number: 59, title: "Chapter 59: Squid", subtitle: "Squid", startPage: 59, endPage: 59, schemaDetails: { scene: "Squid" } },
    { id: "60", number: 60, title: "Chapter 60: The Line", subtitle: "The Line", startPage: 60, endPage: 60, schemaDetails: { scene: "The Line" } },
    { id: "61", number: 61, title: "Chapter 61: Stubb Kills a Whale", subtitle: "Stubb Kills a Whale", startPage: 61, endPage: 61, schemaDetails: { scene: "Stubb Kills a Whale" } },
    { id: "62", number: 62, title: "Chapter 62: The Dart", subtitle: "The Dart", startPage: 62, endPage: 62, schemaDetails: { scene: "The Dart" } },
    { id: "63", number: 63, title: "Chapter 63: The Crotch", subtitle: "The Crotch", startPage: 63, endPage: 63, schemaDetails: { scene: "The Crotch" } },
    { id: "64", number: 64, title: "Chapter 64: Stubb’s Supper", subtitle: "Stubb’s Supper", startPage: 64, endPage: 64, schemaDetails: { scene: "Stubb’s Supper" } },
    { id: "65", number: 65, title: "Chapter 65: The Whale as a Dish", subtitle: "The Whale as a Dish", startPage: 65, endPage: 65, schemaDetails: { scene: "The Whale as a Dish" } },
    { id: "66", number: 66, title: "Chapter 66: The Shark Massacre", subtitle: "The Shark Massacre", startPage: 66, endPage: 66, schemaDetails: { scene: "The Shark Massacre" } },
    { id: "67", number: 67, title: "Chapter 67: Cutting In", subtitle: "Cutting In", startPage: 67, endPage: 67, schemaDetails: { scene: "Cutting In" } },
    { id: "68", number: 68, title: "Chapter 68: The Blanket", subtitle: "The Blanket", startPage: 68, endPage: 68, schemaDetails: { scene: "The Blanket" } },
    { id: "69", number: 69, title: "Chapter 69: The Funeral", subtitle: "The Funeral", startPage: 69, endPage: 69, schemaDetails: { scene: "The Funeral" } },
    { id: "70", number: 70, title: "Chapter 70: The Sphynx", subtitle: "The Sphynx", startPage: 70, endPage: 70, schemaDetails: { scene: "The Sphynx" } },
    { id: "71", number: 71, title: "Chapter 71: The Jeroboam’s Story", subtitle: "The Jeroboam’s Story", startPage: 71, endPage: 71, schemaDetails: { scene: "The Jeroboam’s Story" } },
    { id: "72", number: 72, title: "Chapter 72: The Monkey-Rope", subtitle: "The Monkey-Rope", startPage: 72, endPage: 72, schemaDetails: { scene: "The Monkey-Rope" } },
    { id: "73", number: 73, title: "Chapter 73: Stubb and Flask kill a Right Whale; and Then Have a Talk", subtitle: "Stubb and Flask kill a Right Whale; and Then Have a Talk", startPage: 73, endPage: 73, schemaDetails: { scene: "Stubb and Flask kill a Right Whale; and Then Have a Talk" } },
    { id: "74", number: 74, title: "Chapter 74: The Sperm Whale’s Head—Contrasted View", subtitle: "The Sperm Whale’s Head—Contrasted View", startPage: 74, endPage: 74, schemaDetails: { scene: "The Sperm Whale’s Head—Contrasted View" } },
    { id: "75", number: 75, title: "Chapter 75: The Right Whale’s Head—Contrasted View", subtitle: "The Right Whale’s Head—Contrasted View", startPage: 75, endPage: 75, schemaDetails: { scene: "The Right Whale’s Head—Contrasted View" } },
    { id: "76", number: 76, title: "Chapter 76: The Battering-Ram", subtitle: "The Battering-Ram", startPage: 76, endPage: 76, schemaDetails: { scene: "The Battering-Ram" } },
    { id: "77", number: 77, title: "Chapter 77: The Great Heidelburgh Tun", subtitle: "The Great Heidelburgh Tun", startPage: 77, endPage: 77, schemaDetails: { scene: "The Great Heidelburgh Tun" } },
    { id: "78", number: 78, title: "Chapter 78: Cistern and Buckets", subtitle: "Cistern and Buckets", startPage: 78, endPage: 78, schemaDetails: { scene: "Cistern and Buckets" } },
    { id: "79", number: 79, title: "Chapter 79: The Prairie", subtitle: "The Prairie", startPage: 79, endPage: 79, schemaDetails: { scene: "The Prairie" } },
    { id: "80", number: 80, title: "Chapter 80: The Nut", subtitle: "The Nut", startPage: 80, endPage: 80, schemaDetails: { scene: "The Nut" } },
    { id: "81", number: 81, title: "Chapter 81: The Pequod Meets The Virgin", subtitle: "The Pequod Meets The Virgin", startPage: 81, endPage: 81, schemaDetails: { scene: "The Pequod Meets The Virgin" } },
    { id: "82", number: 82, title: "Chapter 82: The Honor and Glory of Whaling", subtitle: "The Honor and Glory of Whaling", startPage: 82, endPage: 82, schemaDetails: { scene: "The Honor and Glory of Whaling" } },
    { id: "83", number: 83, title: "Chapter 83: Jonah Historically Regarded", subtitle: "Jonah Historically Regarded", startPage: 83, endPage: 83, schemaDetails: { scene: "Jonah Historically Regarded" } },
    { id: "84", number: 84, title: "Chapter 84: Pitchpoling", subtitle: "Pitchpoling", startPage: 84, endPage: 84, schemaDetails: { scene: "Pitchpoling" } },
    { id: "85", number: 85, title: "Chapter 85: The Fountain", subtitle: "The Fountain", startPage: 85, endPage: 85, schemaDetails: { scene: "The Fountain" } },
    { id: "86", number: 86, title: "Chapter 86: The Tail", subtitle: "The Tail", startPage: 86, endPage: 86, schemaDetails: { scene: "The Tail" } },
    { id: "87", number: 87, title: "Chapter 87: The Grand Armada", subtitle: "The Grand Armada", startPage: 87, endPage: 87, schemaDetails: { scene: "The Grand Armada" } },
    { id: "88", number: 88, title: "Chapter 88: Schools and Schoolmasters", subtitle: "Schools and Schoolmasters", startPage: 88, endPage: 88, schemaDetails: { scene: "Schools and Schoolmasters" } },
    { id: "89", number: 89, title: "Chapter 89: Fast-Fish and Loose-Fish", subtitle: "Fast-Fish and Loose-Fish", startPage: 89, endPage: 89, schemaDetails: { scene: "Fast-Fish and Loose-Fish" } },
    { id: "90", number: 90, title: "Chapter 90: Heads or Tails", subtitle: "Heads or Tails", startPage: 90, endPage: 90, schemaDetails: { scene: "Heads or Tails" } },
    { id: "91", number: 91, title: "Chapter 91: The Pequod Meets The Rose-Bud", subtitle: "The Pequod Meets The Rose-Bud", startPage: 91, endPage: 91, schemaDetails: { scene: "The Pequod Meets The Rose-Bud" } },
    { id: "92", number: 92, title: "Chapter 92: Ambergris", subtitle: "Ambergris", startPage: 92, endPage: 92, schemaDetails: { scene: "Ambergris" } },
    { id: "93", number: 93, title: "Chapter 93: The Castaway", subtitle: "The Castaway", startPage: 93, endPage: 93, schemaDetails: { scene: "The Castaway" } },
    { id: "94", number: 94, title: "Chapter 94: A Squeeze of the Hand", subtitle: "A Squeeze of the Hand", startPage: 94, endPage: 94, schemaDetails: { scene: "A Squeeze of the Hand" } },
    { id: "95", number: 95, title: "Chapter 95: The Cassock", subtitle: "The Cassock", startPage: 95, endPage: 95, schemaDetails: { scene: "The Cassock" } },
    { id: "96", number: 96, title: "Chapter 96: The Try-Works", subtitle: "The Try-Works", startPage: 96, endPage: 96, schemaDetails: { scene: "The Try-Works" } },
    { id: "97", number: 97, title: "Chapter 97: The Lamp", subtitle: "The Lamp", startPage: 97, endPage: 97, schemaDetails: { scene: "The Lamp" } },
    { id: "98", number: 98, title: "Chapter 98: Stowing Down and Clearing Up", subtitle: "Stowing Down and Clearing Up", startPage: 98, endPage: 98, schemaDetails: { scene: "Stowing Down and Clearing Up" } },
    { id: "99", number: 99, title: "Chapter 99: The Doubloon", subtitle: "The Doubloon", startPage: 99, endPage: 99, schemaDetails: { scene: "The Doubloon" } },
    { id: "100", number: 100, title: "Chapter 100: Leg and Arm", subtitle: "Leg and Arm", startPage: 100, endPage: 100, schemaDetails: { scene: "Leg and Arm" } },
    { id: "101", number: 101, title: "Chapter 101: The Decanter", subtitle: "The Decanter", startPage: 101, endPage: 101, schemaDetails: { scene: "The Decanter" } },
    { id: "102", number: 102, title: "Chapter 102: A Bower in the Arsacides", subtitle: "A Bower in the Arsacides", startPage: 102, endPage: 102, schemaDetails: { scene: "A Bower in the Arsacides" } },
    { id: "103", number: 103, title: "Chapter 103: Measurement of The Whale’s Skeleton", subtitle: "Measurement of The Whale’s Skeleton", startPage: 103, endPage: 103, schemaDetails: { scene: "Measurement of The Whale’s Skeleton" } },
    { id: "104", number: 104, title: "Chapter 104: The Fossil Whale", subtitle: "The Fossil Whale", startPage: 104, endPage: 104, schemaDetails: { scene: "The Fossil Whale" } },
    { id: "105", number: 105, title: "Chapter 105: Does the Whale’s Magnitude Diminish?—Will He Perish?", subtitle: "Does the Whale’s Magnitude Diminish?—Will He Perish?", startPage: 105, endPage: 105, schemaDetails: { scene: "Does the Whale’s Magnitude Diminish?—Will He Perish?" } },
    { id: "106", number: 106, title: "Chapter 106: Ahab’s Leg", subtitle: "Ahab’s Leg", startPage: 106, endPage: 106, schemaDetails: { scene: "Ahab’s Leg" } },
    { id: "107", number: 107, title: "Chapter 107: The Carpenter", subtitle: "The Carpenter", startPage: 107, endPage: 107, schemaDetails: { scene: "The Carpenter" } },
    { id: "108", number: 108, title: "Chapter 108: Ahab and the Carpenter", subtitle: "Ahab and the Carpenter", startPage: 108, endPage: 108, schemaDetails: { scene: "Ahab and the Carpenter" } },
    { id: "109", number: 109, title: "Chapter 109: Ahab and Starbuck in the Cabin", subtitle: "Ahab and Starbuck in the Cabin", startPage: 109, endPage: 109, schemaDetails: { scene: "Ahab and Starbuck in the Cabin" } },
    { id: "110", number: 110, title: "Chapter 110: Queequeg in His Coffin", subtitle: "Queequeg in His Coffin", startPage: 110, endPage: 110, schemaDetails: { scene: "Queequeg in His Coffin" } },
    { id: "111", number: 111, title: "Chapter 111: The Pacific", subtitle: "The Pacific", startPage: 111, endPage: 111, schemaDetails: { scene: "The Pacific" } },
    { id: "112", number: 112, title: "Chapter 112: The Blacksmith", subtitle: "The Blacksmith", startPage: 112, endPage: 112, schemaDetails: { scene: "The Blacksmith" } },
    { id: "113", number: 113, title: "Chapter 113: The Forge", subtitle: "The Forge", startPage: 113, endPage: 113, schemaDetails: { scene: "The Forge" } },
    { id: "114", number: 114, title: "Chapter 114: The Gilder", subtitle: "The Gilder", startPage: 114, endPage: 114, schemaDetails: { scene: "The Gilder" } },
    { id: "115", number: 115, title: "Chapter 115: The Pequod Meets The Bachelor", subtitle: "The Pequod Meets The Bachelor", startPage: 115, endPage: 115, schemaDetails: { scene: "The Pequod Meets The Bachelor" } },
    { id: "116", number: 116, title: "Chapter 116: The Dying Whale", subtitle: "The Dying Whale", startPage: 116, endPage: 116, schemaDetails: { scene: "The Dying Whale" } },
    { id: "117", number: 117, title: "Chapter 117: The Whale Watch", subtitle: "The Whale Watch", startPage: 117, endPage: 117, schemaDetails: { scene: "The Whale Watch" } },
    { id: "118", number: 118, title: "Chapter 118: The Quadrant", subtitle: "The Quadrant", startPage: 118, endPage: 118, schemaDetails: { scene: "The Quadrant" } },
    { id: "119", number: 119, title: "Chapter 119: The Candles", subtitle: "The Candles", startPage: 119, endPage: 119, schemaDetails: { scene: "The Candles" } },
    { id: "120", number: 120, title: "Chapter 120: The Deck Towards the End of the First Night Watch", subtitle: "The Deck Towards the End of the First Night Watch", startPage: 120, endPage: 120, schemaDetails: { scene: "The Deck Towards the End of the First Night Watch" } },
    { id: "121", number: 121, title: "Chapter 121: Midnight.—The Forecastle Bulwarks", subtitle: "Midnight.—The Forecastle Bulwarks", startPage: 121, endPage: 121, schemaDetails: { scene: "Midnight.—The Forecastle Bulwarks" } },
    { id: "122", number: 122, title: "Chapter 122: Midnight Aloft.—Thunder and Lightning", subtitle: "Midnight Aloft.—Thunder and Lightning", startPage: 122, endPage: 122, schemaDetails: { scene: "Midnight Aloft.—Thunder and Lightning" } },
    { id: "123", number: 123, title: "Chapter 123: The Musket", subtitle: "The Musket", startPage: 123, endPage: 123, schemaDetails: { scene: "The Musket" } },
    { id: "124", number: 124, title: "Chapter 124: The Needle", subtitle: "The Needle", startPage: 124, endPage: 124, schemaDetails: { scene: "The Needle" } },
    { id: "125", number: 125, title: "Chapter 125: The Log and Line", subtitle: "The Log and Line", startPage: 125, endPage: 125, schemaDetails: { scene: "The Log and Line" } },
    { id: "126", number: 126, title: "Chapter 126: The Life-Buoy", subtitle: "The Life-Buoy", startPage: 126, endPage: 126, schemaDetails: { scene: "The Life-Buoy" } },
    { id: "127", number: 127, title: "Chapter 127: The Deck", subtitle: "The Deck", startPage: 127, endPage: 127, schemaDetails: { scene: "The Deck" } },
    { id: "128", number: 128, title: "Chapter 128: The Pequod Meets The Rachel", subtitle: "The Pequod Meets The Rachel", startPage: 128, endPage: 128, schemaDetails: { scene: "The Pequod Meets The Rachel" } },
    { id: "129", number: 129, title: "Chapter 129: The Cabin", subtitle: "The Cabin", startPage: 129, endPage: 129, schemaDetails: { scene: "The Cabin" } },
    { id: "130", number: 130, title: "Chapter 130: The Hat", subtitle: "The Hat", startPage: 130, endPage: 130, schemaDetails: { scene: "The Hat" } },
    { id: "131", number: 131, title: "Chapter 131: The Pequod Meets The Delight", subtitle: "The Pequod Meets The Delight", startPage: 131, endPage: 131, schemaDetails: { scene: "The Pequod Meets The Delight" } },
    { id: "132", number: 132, title: "Chapter 132: The Symphony", subtitle: "The Symphony", startPage: 132, endPage: 132, schemaDetails: { scene: "The Symphony" } },
    { id: "133", number: 133, title: "Chapter 133: The Chase—First Day", subtitle: "The Chase—First Day", startPage: 133, endPage: 133, schemaDetails: { scene: "The Chase—First Day" } },
    { id: "134", number: 134, title: "Chapter 134: The Chase—Second Day", subtitle: "The Chase—Second Day", startPage: 134, endPage: 134, schemaDetails: { scene: "The Chase—Second Day" } },
    { id: "135", number: 135, title: "Chapter 135: The Chase.—Third Day", subtitle: "The Chase.—Third Day", startPage: 135, endPage: 135, schemaDetails: { scene: "The Chase.—Third Day" } },
    { id: "136", number: 136, title: "Epilogue", subtitle: "Epilogue", startPage: 136, endPage: 136, schemaDetails: { scene: "Epilogue" } }
  ],
  registers: MOBY_DICK_REGISTERS,
};


/**
 * The Waste Land (1922), T. S. Eliot.
 * Indexing: section.global-line: page_number = section (1-5), line_number = global poem line (printed lines 1-434), matching Eliot's own note citations.
 * 112 annotations across 5 section units
 * (112 verbatim target phrases, 0 topic anchors).
 * Public-domain Gutenberg text with SHA-256 checksum pin (see epubSha256).
 */
export const WASTE_LAND_REGISTERS: AnalyticalRegister[] = [
  { id: "allusion-and-quotation", name: "Allusion & Quotation", category: 'Analytical Register', description: "Dante, Shakespeare, Webster, Baudelaire, Wagner and the fragments shored against ruins.", color: "stone", badgeClass: "bg-stone-950/60 text-stone-300 border-stone-500/40", icon: "Wind" },
  { id: "myth-and-ritual", name: "Myth & Ritual", category: 'Analytical Register', description: "The Grail, Fisher King, Weston and Frazer, vegetation rites and the drowned god.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" },
  { id: "london-and-the-unreal-city", name: "London & the Unreal City", category: 'Analytical Register', description: "London Bridge, the Thames, the pub, the typist and clerk, fog and the City churches.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" },
  { id: "voices-and-speakers", name: "Voices & Speakers", category: 'Analytical Register', description: "Marie, Madame Sosostris, Tiresias, the Thames-daughters and the poem's shifting speakers.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" },
  { id: "water-and-drought", name: "Water & Drought", category: 'Analytical Register', description: "The drowned Phoenician, the dry stone, the promised rain and the thunder's answer.", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" },
  { id: "sex-marriage-and-nerves", name: "Sex, Marriage & Nerves", category: 'Analytical Register', description: "A Game of Chess, Lil and Albert, Philomel, and desire without issue or joy.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "east-and-west", name: "East & West", category: 'Analytical Register', description: "The Buddha's Fire Sermon, Augustine, the Upanishads, Datta Dayadhvam Damyata, Shantih.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "composition-and-pound", name: "Composition & Pound", category: 'Analytical Register', description: "Drafts, cuts, Ezra Pound's editing, and Eliot's notes as 'bogus scholarship'.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" }
];

export const WASTE_LAND: WorkDefinition = {
  id: "waste-land",
  title: "The Waste Land",
  shortTitle: "WL",
  author: "T. S. Eliot",
  year: 1922,
  language: 'en',
  description: "Eliot's 434-line modernist landmark in five sections, indexed by section and global poem line, with Eliot's own notes among the seed glosses.",
  isPublicDomain: false,
  copyrightNotice: "T. S. Eliot (1922): public domain in the United States (and Canada/New Zealand), but IN COPYRIGHT in the UK, EU and Australia (life+70; Eliot d. 4 Jan 1965) until the end of 2035, entering the public domain there on 1 Jan 2036. Verbatim anchors follow the US public-domain Gutenberg #1321 text; UK/EU/AU readers should treat the text layer as jurisdiction-restricted until 2036. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 5,
  startPage: 1,
  divisionType: "section",
  citationFormat: "WL {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/cache/epub/1321/pg1321.epub",
  archiveUrl: "https://www.gutenberg.org/cache/epub/1321/pg1321.epub",
  epubFilename: "pg1321.epub",
  epubSha256: "1b805389ac80ebf7eb7a5d13afdefb9f5cd5eb01925da4b9170fb5fd845a9628",
  epubSizeBytes: 82684,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/cache/epub/1321/pg1321.epub", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "1b805389ac80ebf7eb7a5d13afdefb9f5cd5eb01925da4b9170fb5fd845a9628" },
  ],
  annotationsPath: "annotations/waste-land",
  coverColor: "stone",
  divisions: [
    { id: "1", number: 1, title: "I. The Burial of the Dead", subtitle: "I. The Burial of the Dead", startPage: 1, endPage: 1, schemaDetails: { scene: "I. The Burial of the Dead" } },
    { id: "2", number: 2, title: "II. A Game of Chess", subtitle: "II. A Game of Chess", startPage: 2, endPage: 2, schemaDetails: { scene: "II. A Game of Chess" } },
    { id: "3", number: 3, title: "III. The Fire Sermon", subtitle: "III. The Fire Sermon", startPage: 3, endPage: 3, schemaDetails: { scene: "III. The Fire Sermon" } },
    { id: "4", number: 4, title: "IV. Death by Water", subtitle: "IV. Death by Water", startPage: 4, endPage: 4, schemaDetails: { scene: "IV. Death by Water" } },
    { id: "5", number: 5, title: "V. What the Thunder Said", subtitle: "V. What the Thunder Said", startPage: 5, endPage: 5, schemaDetails: { scene: "V. What the Thunder Said" } }
  ],
  registers: WASTE_LAND_REGISTERS,
};


/**
 * Gravity's Rainbow (1973), Thomas Pynchon.
 * Indexing: episode.line: page_number = global episode (1-73; parts split 21/8/32/12), line_number = synthetic coordinate spread through the episode.
 * 438 annotations across 73 episode units
 * (1 verbatim target phrases, 437 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const GRAVITYS_RAINBOW_REGISTERS: AnalyticalRegister[] = [
  { id: "rocket-and-v2", name: "Rocket and V-2", category: 'Analytical Register', description: "A4/V-2 engineering, Schwarzgerät, Imipolex G, Peenemünde and Nordhausen, guidance and descent.", color: "lime", badgeClass: "bg-lime-950/60 text-lime-300 border-lime-500/40", icon: "Rocket" },
  { id: "paranoia-and-control", name: "Paranoia and Control", category: 'Analytical Register', description: "The Firm, PISCES, Pointsman, cartels, surveillance, staging and conspiracy as method.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" },
  { id: "preterite-and-elect", name: "Preterite and Elect", category: 'Analytical Register', description: "Calvinist election secularised: who is chosen, who is passed over, the Counterforce ethic.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" },
  { id: "songs-and-pop-culture", name: "Songs and Pop Culture", category: 'Analytical Register', description: "The novel's many songs, limericks, film, radio and music-hall forms (anchors only, no lyrics reproduced).", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" },
  { id: "sex-and-death", name: "Sex and Death", category: 'Analytical Register', description: "Eros, domination, conditioning, sacrifice and the body's use by systems.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "entropy-and-thermodynamics", name: "Entropy and Thermodynamics", category: 'Analytical Register', description: "Pavlovian extinction, statistics, information, decay of order and of self.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "occult-and-tarot", name: "Occult and Tarot", category: 'Analytical Register', description: "Seances, ESP, astrology, tarot, witchery and rival sign-reading institutions.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "colonialism-and-herero", name: "Colonialism and Herero", category: 'Analytical Register', description: "German South West Africa, the Herero genocide, Schwarzkommando, empire's return to Europe.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" }
];

export const GRAVITYS_RAINBOW: WorkDefinition = {
  id: "gravitys-rainbow",
  title: "Gravity's Rainbow",
  shortTitle: "GR",
  author: "Thomas Pynchon",
  year: 1973,
  language: 'en',
  description: "Pynchon's V-2-haunted encyclopedia of paranoia: 73 episodes across four parts (Beyond the Zero; Un Perm' au Casino Hermann Goering; In the Zone; The Counterforce), indexed by episode and synthetic line.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1973 Thomas Pynchon. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 73,
  startPage: 1,
  divisionType: "episode",
  citationFormat: "GR {page}.{line}",
  epubFilename: "gravitys-rainbow.epub",
  annotationsPath: "annotations/gravitys-rainbow",
  coverColor: "lime",
  divisions: [
    { id: "1", number: 1, title: "Part 1, Episode 1 — Evacuation dream and Pirate Prentice (Beyond the Zero)", subtitle: "Part 1, Episode 1 — Evacuation dream and Pirate Prentice (Beyond the Zero)", startPage: 1, endPage: 1, schemaDetails: { scene: "Part 1, Episode 1 — Evacuation dream and Pirate Prentice (Beyond the Zero)" } },
    { id: "2", number: 2, title: "Part 1, Episode 2 — The Banana Breakfast (Beyond the Zero)", subtitle: "Part 1, Episode 2 — The Banana Breakfast (Beyond the Zero)", startPage: 2, endPage: 2, schemaDetails: { scene: "Part 1, Episode 2 — The Banana Breakfast (Beyond the Zero)" } },
    { id: "3", number: 3, title: "Part 1, Episode 3 — Bloat photographs Slothrop's map (Beyond the Zero)", subtitle: "Part 1, Episode 3 — Bloat photographs Slothrop's map (Beyond the Zero)", startPage: 3, endPage: 3, schemaDetails: { scene: "Part 1, Episode 3 — Bloat photographs Slothrop's map (Beyond the Zero)" } },
    { id: "4", number: 4, title: "Part 1, Episode 4 — Slothrop at the impact site (Beyond the Zero)", subtitle: "Part 1, Episode 4 — Slothrop at the impact site (Beyond the Zero)", startPage: 4, endPage: 4, schemaDetails: { scene: "Part 1, Episode 4 — Slothrop at the impact site (Beyond the Zero)" } },
    { id: "5", number: 5, title: "Part 1, Episode 5 — Seance and the microfilm drill (Beyond the Zero)", subtitle: "Part 1, Episode 5 — Seance and the microfilm drill (Beyond the Zero)", startPage: 5, endPage: 5, schemaDetails: { scene: "Part 1, Episode 5 — Seance and the microfilm drill (Beyond the Zero)" } },
    { id: "6", number: 6, title: "Part 1, Episode 6 — Roger, Jessica and Pointsman's dogs (Beyond the Zero)", subtitle: "Part 1, Episode 6 — Roger, Jessica and Pointsman's dogs (Beyond the Zero)", startPage: 6, endPage: 6, schemaDetails: { scene: "Part 1, Episode 6 — Roger, Jessica and Pointsman's dogs (Beyond the Zero)" } },
    { id: "7", number: 7, title: "Part 1, Episode 7 — Hunting the dog (Beyond the Zero)", subtitle: "Part 1, Episode 7 — Hunting the dog (Beyond the Zero)", startPage: 7, endPage: 7, schemaDetails: { scene: "Part 1, Episode 7 — Hunting the dog (Beyond the Zero)" } },
    { id: "8", number: 8, title: "Part 1, Episode 8 — Spectro, Pointsman and the octopus (Beyond the Zero)", subtitle: "Part 1, Episode 8 — Spectro, Pointsman and the octopus (Beyond the Zero)", startPage: 8, endPage: 8, schemaDetails: { scene: "Part 1, Episode 8 — Spectro, Pointsman and the octopus (Beyond the Zero)" } },
    { id: "9", number: 9, title: "Part 1, Episode 9 — Mexico at work, Jessica at home (Beyond the Zero)", subtitle: "Part 1, Episode 9 — Mexico at work, Jessica at home (Beyond the Zero)", startPage: 9, endPage: 9, schemaDetails: { scene: "Part 1, Episode 9 — Mexico at work, Jessica at home (Beyond the Zero)" } },
    { id: "10", number: 10, title: "Part 1, Episode 10 — Slothrop under sodium amytal (Beyond the Zero)", subtitle: "Part 1, Episode 10 — Slothrop under sodium amytal (Beyond the Zero)", startPage: 10, endPage: 10, schemaDetails: { scene: "Part 1, Episode 10 — Slothrop under sodium amytal (Beyond the Zero)" } },
    { id: "11", number: 11, title: "Part 1, Episode 11 — Pirate, Scorpia and Kryptosam (Beyond the Zero)", subtitle: "Part 1, Episode 11 — Pirate, Scorpia and Kryptosam (Beyond the Zero)", startPage: 11, endPage: 11, schemaDetails: { scene: "Part 1, Episode 11 — Pirate, Scorpia and Kryptosam (Beyond the Zero)" } },
    { id: "12", number: 12, title: "Part 1, Episode 12 — The White Visitation briefing (Beyond the Zero)", subtitle: "Part 1, Episode 12 — The White Visitation briefing (Beyond the Zero)", startPage: 12, endPage: 12, schemaDetails: { scene: "Part 1, Episode 12 — The White Visitation briefing (Beyond the Zero)" } },
    { id: "13", number: 13, title: "Part 1, Episode 13 — Theories of Slothrop's condition (Beyond the Zero)", subtitle: "Part 1, Episode 13 — Theories of Slothrop's condition (Beyond the Zero)", startPage: 13, endPage: 13, schemaDetails: { scene: "Part 1, Episode 13 — Theories of Slothrop's condition (Beyond the Zero)" } },
    { id: "14", number: 14, title: "Part 1, Episode 14 — Katje, Gottfried and Blicero (Beyond the Zero)", subtitle: "Part 1, Episode 14 — Katje, Gottfried and Blicero (Beyond the Zero)", startPage: 14, endPage: 14, schemaDetails: { scene: "Part 1, Episode 14 — Katje, Gottfried and Blicero (Beyond the Zero)" } },
    { id: "15", number: 15, title: "Part 1, Episode 15 — Slothrop, Darlene and English candy (Beyond the Zero)", subtitle: "Part 1, Episode 15 — Slothrop, Darlene and English candy (Beyond the Zero)", startPage: 15, endPage: 15, schemaDetails: { scene: "Part 1, Episode 15 — Slothrop, Darlene and English candy (Beyond the Zero)" } },
    { id: "16", number: 16, title: "Part 1, Episode 16 — Christmas in Kent (Beyond the Zero)", subtitle: "Part 1, Episode 16 — Christmas in Kent (Beyond the Zero)", startPage: 16, endPage: 16, schemaDetails: { scene: "Part 1, Episode 16 — Christmas in Kent (Beyond the Zero)" } },
    { id: "17", number: 17, title: "Part 1, Episode 17 — Spectro's death and Pointsman at night (Beyond the Zero)", subtitle: "Part 1, Episode 17 — Spectro's death and Pointsman at night (Beyond the Zero)", startPage: 17, endPage: 17, schemaDetails: { scene: "Part 1, Episode 17 — Spectro's death and Pointsman at night (Beyond the Zero)" } },
    { id: "18", number: 18, title: "Part 1, Episode 18 — Gifts of the freaks (Beyond the Zero)", subtitle: "Part 1, Episode 18 — Gifts of the freaks (Beyond the Zero)", startPage: 18, endPage: 18, schemaDetails: { scene: "Part 1, Episode 18 — Gifts of the freaks (Beyond the Zero)" } },
    { id: "19", number: 19, title: "Part 1, Episode 19 — Leni and Franz Pokler (Beyond the Zero)", subtitle: "Part 1, Episode 19 — Leni and Franz Pokler (Beyond the Zero)", startPage: 19, endPage: 19, schemaDetails: { scene: "Part 1, Episode 19 — Leni and Franz Pokler (Beyond the Zero)" } },
    { id: "20", number: 20, title: "Part 1, Episode 20 — Pointsman, Gwenhidwy and the City Paranoiac (Beyond the Zero)", subtitle: "Part 1, Episode 20 — Pointsman, Gwenhidwy and the City Paranoiac (Beyond the Zero)", startPage: 20, endPage: 20, schemaDetails: { scene: "Part 1, Episode 20 — Pointsman, Gwenhidwy and the City Paranoiac (Beyond the Zero)" } },
    { id: "21", number: 21, title: "Part 1, Episode 21 — Boxing Day pantomime (Beyond the Zero)", subtitle: "Part 1, Episode 21 — Boxing Day pantomime (Beyond the Zero)", startPage: 21, endPage: 21, schemaDetails: { scene: "Part 1, Episode 21 — Boxing Day pantomime (Beyond the Zero)" } },
    { id: "22", number: 22, title: "Part 2, Episode 1 — Slothrop on the Riviera (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 1 — Slothrop on the Riviera (Un Perm' au Casino Hermann Goering)", startPage: 22, endPage: 22, schemaDetails: { scene: "Part 2, Episode 1 — Slothrop on the Riviera (Un Perm' au Casino Hermann Goering)" } },
    { id: "23", number: 23, title: "Part 2, Episode 2 — Grigori, Katje and the secret gaming room (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 2 — Grigori, Katje and the secret gaming room (Un Perm' au Casino Hermann Goering)", startPage: 23, endPage: 23, schemaDetails: { scene: "Part 2, Episode 2 — Grigori, Katje and the secret gaming room (Un Perm' au Casino Hermann Goering)" } },
    { id: "24", number: 24, title: "Part 2, Episode 3 — Sir Stephen Dodson-Truck (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 3 — Sir Stephen Dodson-Truck (Un Perm' au Casino Hermann Goering)", startPage: 24, endPage: 24, schemaDetails: { scene: "Part 2, Episode 3 — Sir Stephen Dodson-Truck (Un Perm' au Casino Hermann Goering)" } },
    { id: "25", number: 25, title: "Part 2, Episode 4 — Pudding and the Mistress of the Night (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 4 — Pudding and the Mistress of the Night (Un Perm' au Casino Hermann Goering)", startPage: 25, endPage: 25, schemaDetails: { scene: "Part 2, Episode 4 — Pudding and the Mistress of the Night (Un Perm' au Casino Hermann Goering)" } },
    { id: "26", number: 26, title: "Part 2, Episode 5 — Rocket material and the cartels (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 5 — Rocket material and the cartels (Un Perm' au Casino Hermann Goering)", startPage: 26, endPage: 26, schemaDetails: { scene: "Part 2, Episode 5 — Rocket material and the cartels (Un Perm' au Casino Hermann Goering)" } },
    { id: "27", number: 27, title: "Part 2, Episode 6 — Raoul's party and the zoot suit (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 6 — Raoul's party and the zoot suit (Un Perm' au Casino Hermann Goering)", startPage: 27, endPage: 27, schemaDetails: { scene: "Part 2, Episode 6 — Raoul's party and the zoot suit (Un Perm' au Casino Hermann Goering)" } },
    { id: "28", number: 28, title: "Part 2, Episode 7 — Imipolex G and Rocket 00000 (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 7 — Imipolex G and Rocket 00000 (Un Perm' au Casino Hermann Goering)", startPage: 28, endPage: 28, schemaDetails: { scene: "Part 2, Episode 7 — Imipolex G and Rocket 00000 (Un Perm' au Casino Hermann Goering)" } },
    { id: "29", number: 29, title: "Part 2, Episode 8 — Pointsman at the seaside (Un Perm' au Casino Hermann Goering)", subtitle: "Part 2, Episode 8 — Pointsman at the seaside (Un Perm' au Casino Hermann Goering)", startPage: 29, endPage: 29, schemaDetails: { scene: "Part 2, Episode 8 — Pointsman at the seaside (Un Perm' au Casino Hermann Goering)" } },
    { id: "30", number: 30, title: "Part 3, Episode 1 — Into the Zone by train (In the Zone)", subtitle: "Part 3, Episode 1 — Into the Zone by train (In the Zone)", startPage: 30, endPage: 30, schemaDetails: { scene: "Part 3, Episode 1 — Into the Zone by train (In the Zone)" } },
    { id: "31", number: 31, title: "Part 3, Episode 2 — Tour of the Mittelwerke (In the Zone)", subtitle: "Part 3, Episode 2 — Tour of the Mittelwerke (In the Zone)", startPage: 31, endPage: 31, schemaDetails: { scene: "Part 3, Episode 2 — Tour of the Mittelwerke (In the Zone)" } },
    { id: "32", number: 32, title: "Part 3, Episode 3 — Enzian and the Schwarzkommando (In the Zone)", subtitle: "Part 3, Episode 3 — Enzian and the Schwarzkommando (In the Zone)", startPage: 32, endPage: 32, schemaDetails: { scene: "Part 3, Episode 3 — Enzian and the Schwarzkommando (In the Zone)" } },
    { id: "33", number: 33, title: "Part 3, Episode 4 — Balloon to Berlin (In the Zone)", subtitle: "Part 3, Episode 4 — Balloon to Berlin (In the Zone)", startPage: 33, endPage: 33, schemaDetails: { scene: "Part 3, Episode 4 — Balloon to Berlin (In the Zone)" } },
    { id: "34", number: 34, title: "Part 3, Episode 5 — Tchitcherine and the alphabet (In the Zone)", subtitle: "Part 3, Episode 5 — Tchitcherine and the alphabet (In the Zone)", startPage: 34, endPage: 34, schemaDetails: { scene: "Part 3, Episode 5 — Tchitcherine and the alphabet (In the Zone)" } },
    { id: "35", number: 35, title: "Part 3, Episode 6 — Rocketman outfit and the Chicago Bar (In the Zone)", subtitle: "Part 3, Episode 6 — Rocketman outfit and the Chicago Bar (In the Zone)", startPage: 35, endPage: 35, schemaDetails: { scene: "Part 3, Episode 6 — Rocketman outfit and the Chicago Bar (In the Zone)" } },
    { id: "36", number: 36, title: "Part 3, Episode 7 — Berlin morning, Max Schlepzig (In the Zone)", subtitle: "Part 3, Episode 7 — Berlin morning, Max Schlepzig (In the Zone)", startPage: 36, endPage: 36, schemaDetails: { scene: "Part 3, Episode 7 — Berlin morning, Max Schlepzig (In the Zone)" } },
    { id: "37", number: 37, title: "Part 3, Episode 8 — Argentine U-boat (In the Zone)", subtitle: "Part 3, Episode 8 — Argentine U-boat (In the Zone)", startPage: 37, endPage: 37, schemaDetails: { scene: "Part 3, Episode 8 — Argentine U-boat (In the Zone)" } },
    { id: "38", number: 38, title: "Part 3, Episode 9 — Interrogation recalled (In the Zone)", subtitle: "Part 3, Episode 9 — Interrogation recalled (In the Zone)", startPage: 38, endPage: 38, schemaDetails: { scene: "Part 3, Episode 9 — Interrogation recalled (In the Zone)" } },
    { id: "39", number: 39, title: "Part 3, Episode 10 — Margherita Erdmann (In the Zone)", subtitle: "Part 3, Episode 10 — Margherita Erdmann (In the Zone)", startPage: 39, endPage: 39, schemaDetails: { scene: "Part 3, Episode 10 — Margherita Erdmann (In the Zone)" } },
    { id: "40", number: 40, title: "Part 3, Episode 11 — Pokler at Peenemünde (In the Zone)", subtitle: "Part 3, Episode 11 — Pokler at Peenemünde (In the Zone)", startPage: 40, endPage: 40, schemaDetails: { scene: "Part 3, Episode 11 — Pokler at Peenemünde (In the Zone)" } },
    { id: "41", number: 41, title: "Part 3, Episode 12 — Imipolex chess knight (In the Zone)", subtitle: "Part 3, Episode 12 — Imipolex chess knight (In the Zone)", startPage: 41, endPage: 41, schemaDetails: { scene: "Part 3, Episode 12 — Imipolex chess knight (In the Zone)" } },
    { id: "42", number: 42, title: "Part 3, Episode 13 — Toiletship Rücksichtslos (In the Zone)", subtitle: "Part 3, Episode 13 — Toiletship Rücksichtslos (In the Zone)", startPage: 42, endPage: 42, schemaDetails: { scene: "Part 3, Episode 13 — Toiletship Rücksichtslos (In the Zone)" } },
    { id: "43", number: 43, title: "Part 3, Episode 14 — Aboard the Anubis (In the Zone)", subtitle: "Part 3, Episode 14 — Aboard the Anubis (In the Zone)", startPage: 43, endPage: 43, schemaDetails: { scene: "Part 3, Episode 14 — Aboard the Anubis (In the Zone)" } },
    { id: "44", number: 44, title: "Part 3, Episode 15 — Bianca and Slothrop (In the Zone)", subtitle: "Part 3, Episode 15 — Bianca and Slothrop (In the Zone)", startPage: 44, endPage: 44, schemaDetails: { scene: "Part 3, Episode 15 — Bianca and Slothrop (In the Zone)" } },
    { id: "45", number: 45, title: "Part 3, Episode 16 — Ensign Morituri's story (In the Zone)", subtitle: "Part 3, Episode 16 — Ensign Morituri's story (In the Zone)", startPage: 45, endPage: 45, schemaDetails: { scene: "Part 3, Episode 16 — Ensign Morituri's story (In the Zone)" } },
    { id: "46", number: 46, title: "Part 3, Episode 17 — Erdmann's past in fragments (In the Zone)", subtitle: "Part 3, Episode 17 — Erdmann's past in fragments (In the Zone)", startPage: 46, endPage: 46, schemaDetails: { scene: "Part 3, Episode 17 — Erdmann's past in fragments (In the Zone)" } },
    { id: "47", number: 47, title: "Part 3, Episode 18 — Reflection aboard the Anubis (In the Zone)", subtitle: "Part 3, Episode 18 — Reflection aboard the Anubis (In the Zone)", startPage: 47, endPage: 47, schemaDetails: { scene: "Part 3, Episode 18 — Reflection aboard the Anubis (In the Zone)" } },
    { id: "48", number: 48, title: "Part 3, Episode 19 — Frau Gnahb's boat and Springer (In the Zone)", subtitle: "Part 3, Episode 19 — Frau Gnahb's boat and Springer (In the Zone)", startPage: 48, endPage: 48, schemaDetails: { scene: "Part 3, Episode 19 — Frau Gnahb's boat and Springer (In the Zone)" } },
    { id: "49", number: 49, title: "Part 3, Episode 20 — Rescue of Springer (In the Zone)", subtitle: "Part 3, Episode 20 — Rescue of Springer (In the Zone)", startPage: 49, endPage: 49, schemaDetails: { scene: "Part 3, Episode 20 — Rescue of Springer (In the Zone)" } },
    { id: "50", number: 50, title: "Part 3, Episode 21 — Schwarzkommando and Maria (In the Zone)", subtitle: "Part 3, Episode 21 — Schwarzkommando and Maria (In the Zone)", startPage: 50, endPage: 50, schemaDetails: { scene: "Part 3, Episode 21 — Schwarzkommando and Maria (In the Zone)" } },
    { id: "51", number: 51, title: "Part 3, Episode 22 — Swinemünde and the parcel (In the Zone)", subtitle: "Part 3, Episode 22 — Swinemünde and the parcel (In the Zone)", startPage: 51, endPage: 51, schemaDetails: { scene: "Part 3, Episode 22 — Swinemünde and the parcel (In the Zone)" } },
    { id: "52", number: 52, title: "Part 3, Episode 23 — Katje watches the films (In the Zone)", subtitle: "Part 3, Episode 23 — Katje watches the films (In the Zone)", startPage: 52, endPage: 52, schemaDetails: { scene: "Part 3, Episode 23 — Katje watches the films (In the Zone)" } },
    { id: "53", number: 53, title: "Part 3, Episode 24 — Old Firm Convention (In the Zone)", subtitle: "Part 3, Episode 24 — Old Firm Convention (In the Zone)", startPage: 53, endPage: 53, schemaDetails: { scene: "Part 3, Episode 24 — Old Firm Convention (In the Zone)" } },
    { id: "54", number: 54, title: "Part 3, Episode 25 — Town on the way to Cuxhaven (In the Zone)", subtitle: "Part 3, Episode 25 — Town on the way to Cuxhaven (In the Zone)", startPage: 54, endPage: 54, schemaDetails: { scene: "Part 3, Episode 25 — Town on the way to Cuxhaven (In the Zone)" } },
    { id: "55", number: 55, title: "Part 3, Episode 26 — Russian uniform, Marvy and Chiclitz (In the Zone)", subtitle: "Part 3, Episode 26 — Russian uniform, Marvy and Chiclitz (In the Zone)", startPage: 55, endPage: 55, schemaDetails: { scene: "Part 3, Episode 26 — Russian uniform, Marvy and Chiclitz (In the Zone)" } },
    { id: "56", number: 56, title: "Part 3, Episode 27 — Raid on the Schwarzkommando (In the Zone)", subtitle: "Part 3, Episode 27 — Raid on the Schwarzkommando (In the Zone)", startPage: 56, endPage: 56, schemaDetails: { scene: "Part 3, Episode 27 — Raid on the Schwarzkommando (In the Zone)" } },
    { id: "57", number: 57, title: "Part 3, Episode 28 — Pig festival at Cuxhaven (In the Zone)", subtitle: "Part 3, Episode 28 — Pig festival at Cuxhaven (In the Zone)", startPage: 57, endPage: 57, schemaDetails: { scene: "Part 3, Episode 28 — Pig festival at Cuxhaven (In the Zone)" } },
    { id: "58", number: 58, title: "Part 3, Episode 29 — Pokler reflects to Slothrop (In the Zone)", subtitle: "Part 3, Episode 29 — Pokler reflects to Slothrop (In the Zone)", startPage: 58, endPage: 58, schemaDetails: { scene: "Part 3, Episode 29 — Pokler reflects to Slothrop (In the Zone)" } },
    { id: "59", number: 59, title: "Part 3, Episode 30 — Lyle Bland's story (In the Zone)", subtitle: "Part 3, Episode 30 — Lyle Bland's story (In the Zone)", startPage: 59, endPage: 59, schemaDetails: { scene: "Part 3, Episode 30 — Lyle Bland's story (In the Zone)" } },
    { id: "60", number: 60, title: "Part 3, Episode 31 — Cuxhaven: Marvy castrated (In the Zone)", subtitle: "Part 3, Episode 31 — Cuxhaven: Marvy castrated (In the Zone)", startPage: 60, endPage: 60, schemaDetails: { scene: "Part 3, Episode 31 — Cuxhaven: Marvy castrated (In the Zone)" } },
    { id: "61", number: 61, title: "Part 3, Episode 32 — What happened to everyone (In the Zone)", subtitle: "Part 3, Episode 32 — What happened to everyone (In the Zone)", startPage: 61, endPage: 61, schemaDetails: { scene: "Part 3, Episode 32 — What happened to everyone (In the Zone)" } },
    { id: "62", number: 62, title: "Part 4, Episode 1 — Slothrop in the mountains (The Counterforce)", subtitle: "Part 4, Episode 1 — Slothrop in the mountains (The Counterforce)", startPage: 62, endPage: 62, schemaDetails: { scene: "Part 4, Episode 1 — Slothrop in the mountains (The Counterforce)" } },
    { id: "63", number: 63, title: "Part 4, Episode 2 — Roger Mexico and the Counterforce (The Counterforce)", subtitle: "Part 4, Episode 2 — Roger Mexico and the Counterforce (The Counterforce)", startPage: 63, endPage: 63, schemaDetails: { scene: "Part 4, Episode 2 — Roger Mexico and the Counterforce (The Counterforce)" } },
    { id: "64", number: 64, title: "Part 4, Episode 3 — Byron the Bulb (The Counterforce)", subtitle: "Part 4, Episode 3 — Byron the Bulb (The Counterforce)", startPage: 64, endPage: 64, schemaDetails: { scene: "Part 4, Episode 3 — Byron the Bulb (The Counterforce)" } },
    { id: "65", number: 65, title: "Part 4, Episode 4 — Katje meets Enzian (The Counterforce)", subtitle: "Part 4, Episode 4 — Katje meets Enzian (The Counterforce)", startPage: 65, endPage: 65, schemaDetails: { scene: "Part 4, Episode 4 — Katje meets Enzian (The Counterforce)" } },
    { id: "66", number: 66, title: "Part 4, Episode 5 — Thanatz and the undertaker (The Counterforce)", subtitle: "Part 4, Episode 5 — Thanatz and the undertaker (The Counterforce)", startPage: 66, endPage: 66, schemaDetails: { scene: "Part 4, Episode 5 — Thanatz and the undertaker (The Counterforce)" } },
    { id: "67", number: 67, title: "Part 4, Episode 6 — Superheroes and fragments (The Counterforce)", subtitle: "Part 4, Episode 6 — Superheroes and fragments (The Counterforce)", startPage: 67, endPage: 67, schemaDetails: { scene: "Part 4, Episode 6 — Superheroes and fragments (The Counterforce)" } },
    { id: "68", number: 68, title: "Part 4, Episode 7 — Tchitcherine haunted (The Counterforce)", subtitle: "Part 4, Episode 7 — Tchitcherine haunted (The Counterforce)", startPage: 68, endPage: 68, schemaDetails: { scene: "Part 4, Episode 7 — Tchitcherine haunted (The Counterforce)" } },
    { id: "69", number: 69, title: "Part 4, Episode 8 — Gross Suckling Conference (The Counterforce)", subtitle: "Part 4, Episode 8 — Gross Suckling Conference (The Counterforce)", startPage: 69, endPage: 69, schemaDetails: { scene: "Part 4, Episode 8 — Gross Suckling Conference (The Counterforce)" } },
    { id: "70", number: 70, title: "Part 4, Episode 9 — Geli's witchery, Blicero and Gottfried (The Counterforce)", subtitle: "Part 4, Episode 9 — Geli's witchery, Blicero and Gottfried (The Counterforce)", startPage: 70, endPage: 70, schemaDetails: { scene: "Part 4, Episode 9 — Geli's witchery, Blicero and Gottfried (The Counterforce)" } },
    { id: "71", number: 71, title: "Part 4, Episode 10 — Schwarzkommando trek to Lüneburg (The Counterforce)", subtitle: "Part 4, Episode 10 — Schwarzkommando trek to Lüneburg (The Counterforce)", startPage: 71, endPage: 71, schemaDetails: { scene: "Part 4, Episode 10 — Schwarzkommando trek to Lüneburg (The Counterforce)" } },
    { id: "72", number: 72, title: "Part 4, Episode 11 — Brothers pass at evening (The Counterforce)", subtitle: "Part 4, Episode 11 — Brothers pass at evening (The Counterforce)", startPage: 72, endPage: 72, schemaDetails: { scene: "Part 4, Episode 11 — Brothers pass at evening (The Counterforce)" } },
    { id: "73", number: 73, title: "Part 4, Episode 12 — Descent: the last rocket (The Counterforce)", subtitle: "Part 4, Episode 12 — Descent: the last rocket (The Counterforce)", startPage: 73, endPage: 73, schemaDetails: { scene: "Part 4, Episode 12 — Descent: the last rocket (The Counterforce)" } }
  ],
  registers: GRAVITYS_RAINBOW_REGISTERS,
};


/**
 * Infinite Jest (1996), David Foster Wallace.
 * Indexing: section.line: page_number = Carlisle section (1-192, Greg Carlisle, Elegant Complexity, 2007 — external numbering, not printed in the novel), line_number = synthetic coordinate. The 388 endnotes get anchors, not units.
 * 1152 annotations across 192 section units
 * (90 verbatim target phrases, 1062 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const INFINITE_JEST_REGISTERS: AnalyticalRegister[] = [
  { id: "addiction-and-recovery", name: "Addiction and Recovery", category: 'Analytical Register', description: "Substances, craving, relapse and the slow practices by which Ennet House residents and ETA students try to live without them.", color: "green", badgeClass: "bg-green-950/60 text-green-300 border-green-500/40", icon: "Film" },
  { id: "tennis-and-eta", name: "Tennis and ETA", category: 'Analytical Register', description: "Enfield Tennis Academy: drills, rankings, Eschaton, urine tests and the conversion of children into spectacle.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" },
  { id: "entertainment-and-the-samizdat", name: "The Entertainment and the Samizdat", category: 'Analytical Register', description: "James Incandenza's lethal cartridge, its copies, viewers and hunters, and entertainment that abolishes choice.", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" },
  { id: "quebec-and-onan", name: "Quebec and ONAN", category: 'Analytical Register', description: "The Organization of North American Nations, the Great Concavity, subsidized time and the AFR's separatist campaign.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "sincerity-vs-irony", name: "Sincerity vs Irony", category: 'Analytical Register', description: "Plain speech, cliché, confession and the difficulty of meaning anything without protective detachment.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "filmography-incandenza", name: "Filmography: Incandenza", category: 'Analytical Register', description: "James and Mario Incandenza's films, lenses, figurants and art made to reach an unreachable son.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "aa-and-surrender", name: "AA and Surrender", category: 'Analytical Register', description: "Boston AA, sponsors, slogans, Higher Powers and surrender as a discipline rather than a defeat.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "family-and-trauma", name: "Family and Trauma", category: 'Analytical Register', description: "The Incandenzas and other families: grief, abuse, maternal control and inherited damage.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" }
];

export const INFINITE_JEST: WorkDefinition = {
  id: "infinite-jest",
  title: "Infinite Jest",
  shortTitle: "IJ",
  author: "David Foster Wallace",
  year: 1996,
  language: 'en',
  description: "Wallace's tennis-academy / halfway-house / Quebecois-separatist vastness, indexed by Greg Carlisle's 192-section scheme (Elegant Complexity, 2007) — external numbering, credited as such, since the novel prints no section numbers.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1996 David Foster Wallace. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 192,
  startPage: 1,
  divisionType: "section",
  citationFormat: "IJ {page}.{line}",
  epubFilename: "infinite-jest.epub",
  annotationsPath: "annotations/infinite-jest",
  coverColor: "green",
  divisions: [
    { id: "1", number: 1, title: "Hal's Arizona admissions interview begins", subtitle: "Hal's Arizona admissions interview begins", startPage: 1, endPage: 1, schemaDetails: { scene: "Hal's Arizona admissions interview begins" } },
    { id: "2", number: 2, title: "Hal eats the mold: childhood memory", subtitle: "Hal eats the mold: childhood memory", startPage: 2, endPage: 2, schemaDetails: { scene: "Hal eats the mold: childhood memory" } },
    { id: "3", number: 3, title: "Hal tries to explain himself to the deans", subtitle: "Hal tries to explain himself to the deans", startPage: 3, endPage: 3, schemaDetails: { scene: "Hal tries to explain himself to the deans" } },
    { id: "4", number: 4, title: "Hal restrained in the men's room", subtitle: "Hal restrained in the men's room", startPage: 4, endPage: 4, schemaDetails: { scene: "Hal restrained in the men's room" } },
    { id: "5", number: 5, title: "Hal taken away by ambulance", subtitle: "Hal taken away by ambulance", startPage: 5, endPage: 5, schemaDetails: { scene: "Hal taken away by ambulance" } },
    { id: "6", number: 6, title: "Erdedy waits for a marijuana delivery", subtitle: "Erdedy waits for a marijuana delivery", startPage: 6, endPage: 6, schemaDetails: { scene: "Erdedy waits for a marijuana delivery" } },
    { id: "7", number: 7, title: "Hal and the professional conversationalist", subtitle: "Hal and the professional conversationalist", startPage: 7, endPage: 7, schemaDetails: { scene: "Hal and the professional conversationalist" } },
    { id: "8", number: 8, title: "Orin's phone call wakes Mario", subtitle: "Orin's phone call wakes Mario", startPage: 8, endPage: 8, schemaDetails: { scene: "Orin's phone call wakes Mario" } },
    { id: "9", number: 9, title: "The medical attache and the mystery cartridge", subtitle: "The medical attache and the mystery cartridge", startPage: 9, endPage: 9, schemaDetails: { scene: "The medical attache and the mystery cartridge" } },
    { id: "10", number: 10, title: "Wardine and Clenette", subtitle: "Wardine and Clenette", startPage: 10, endPage: 10, schemaDetails: { scene: "Wardine and Clenette" } },
    { id: "11", number: 11, title: "Bruce Green and Mildred Bonk", subtitle: "Bruce Green and Mildred Bonk", startPage: 11, endPage: 11, schemaDetails: { scene: "Bruce Green and Mildred Bonk" } },
    { id: "12", number: 12, title: "Hal and Mario talk God and grief", subtitle: "Hal and Mario talk God and grief", startPage: 12, endPage: 12, schemaDetails: { scene: "Hal and Mario talk God and grief" } },
    { id: "13", number: 13, title: "The medical attache still watching", subtitle: "The medical attache still watching", startPage: 13, endPage: 13, schemaDetails: { scene: "The medical attache still watching" } },
    { id: "14", number: 14, title: "Orin wakes in Arizona", subtitle: "Orin wakes in Arizona", startPage: 14, endPage: 14, schemaDetails: { scene: "Orin wakes in Arizona" } },
    { id: "15", number: 15, title: "Hal secretly smoking in the ETA pump room", subtitle: "Hal secretly smoking in the ETA pump room", startPage: 15, endPage: 15, schemaDetails: { scene: "Hal secretly smoking in the ETA pump room" } },
    { id: "16", number: 16, title: "Gately's burglary kills DuPlessis", subtitle: "Gately's burglary kills DuPlessis", startPage: 16, endPage: 16, schemaDetails: { scene: "Gately's burglary kills DuPlessis" } },
    { id: "17", number: 17, title: "InterLace and the teleputer described", subtitle: "InterLace and the teleputer described", startPage: 17, endPage: 17, schemaDetails: { scene: "InterLace and the teleputer described" } },
    { id: "18", number: 18, title: "Troeltsch sick in the dorm", subtitle: "Troeltsch sick in the dorm", startPage: 18, endPage: 18, schemaDetails: { scene: "Troeltsch sick in the dorm" } },
    { id: "19", number: 19, title: "A twelve-year-old's ETA nightmare", subtitle: "A twelve-year-old's ETA nightmare", startPage: 19, endPage: 19, schemaDetails: { scene: "A twelve-year-old's ETA nightmare" } },
    { id: "20", number: 20, title: "James Incandenza, Avril, Tavis: a history", subtitle: "James Incandenza, Avril, Tavis: a history", startPage: 20, endPage: 20, schemaDetails: { scene: "James Incandenza, Avril, Tavis: a history" } },
    { id: "21", number: 21, title: "Orin paraglides into the stadium", subtitle: "Orin paraglides into the stadium", startPage: 21, endPage: 21, schemaDetails: { scene: "Orin paraglides into the stadium" } },
    { id: "22", number: 22, title: "Pemulis's Big Buddy drug seminar", subtitle: "Pemulis's Big Buddy drug seminar", startPage: 22, endPage: 22, schemaDetails: { scene: "Pemulis's Big Buddy drug seminar" } },
    { id: "23", number: 23, title: "Hal's football-field tennis dream", subtitle: "Hal's football-field tennis dream", startPage: 23, endPage: 23, schemaDetails: { scene: "Hal's football-field tennis dream" } },
    { id: "24", number: 24, title: "Kate Gompert in hospital", subtitle: "Kate Gompert in hospital", startPage: 24, endPage: 24, schemaDetails: { scene: "Kate Gompert in hospital" } },
    { id: "25", number: 25, title: "The attache's wife returns; viewers accumulate", subtitle: "The attache's wife returns; viewers accumulate", startPage: 25, endPage: 25, schemaDetails: { scene: "The attache's wife returns; viewers accumulate" } },
    { id: "26", number: 26, title: "Schtitt and Mario walk and talk", subtitle: "Schtitt and Mario walk and talk", startPage: 26, endPage: 26, schemaDetails: { scene: "Schtitt and Mario walk and talk" } },
    { id: "27", number: 27, title: "Tiny Ewell detoxes", subtitle: "Tiny Ewell detoxes", startPage: 27, endPage: 27, schemaDetails: { scene: "Tiny Ewell detoxes" } },
    { id: "28", number: 28, title: "Who came to the attache's house", subtitle: "Who came to the attache's house", startPage: 28, endPage: 28, schemaDetails: { scene: "Who came to the attache's house" } },
    { id: "29", number: 29, title: "Marathe and Steeply meet above Tucson", subtitle: "Marathe and Steeply meet above Tucson", startPage: 29, endPage: 29, schemaDetails: { scene: "Marathe and Steeply meet above Tucson" } },
    { id: "30", number: 30, title: "Feral hamsters of the Great Concavity", subtitle: "Feral hamsters of the Great Concavity", startPage: 30, endPage: 30, schemaDetails: { scene: "Feral hamsters of the Great Concavity" } },
    { id: "31", number: 31, title: "Marathe and Steeply: the Entertainment and freedom", subtitle: "Marathe and Steeply: the Entertainment and freedom", startPage: 31, endPage: 31, schemaDetails: { scene: "Marathe and Steeply: the Entertainment and freedom" } },
    { id: "32", number: 32, title: "ETA locker room: pop quiz and banter", subtitle: "ETA locker room: pop quiz and banter", startPage: 32, endPage: 32, schemaDetails: { scene: "ETA locker room: pop quiz and banter" } },
    { id: "33", number: 33, title: "Marathe and Steeply silent at dusk", subtitle: "Marathe and Steeply silent at dusk", startPage: 33, endPage: 33, schemaDetails: { scene: "Marathe and Steeply silent at dusk" } },
    { id: "34", number: 34, title: "ETA shower room: Big Buddies and rankings", subtitle: "ETA shower room: Big Buddies and rankings", startPage: 34, endPage: 34, schemaDetails: { scene: "ETA shower room: Big Buddies and rankings" } },
    { id: "35", number: 35, title: "Marathe and Steeply: love, Helen, choosing", subtitle: "Marathe and Steeply: love, Helen, choosing", startPage: 35, endPage: 35, schemaDetails: { scene: "Marathe and Steeply: love, Helen, choosing" } },
    { id: "36", number: 36, title: "Big Buddy groups and engineered resentment", subtitle: "Big Buddy groups and engineered resentment", startPage: 36, endPage: 36, schemaDetails: { scene: "Big Buddy groups and engineered resentment" } },
    { id: "37", number: 37, title: "Mario and Millicent Kent", subtitle: "Mario and Millicent Kent", startPage: 37, endPage: 37, schemaDetails: { scene: "Mario and Millicent Kent" } },
    { id: "38", number: 38, title: "Marathe and Steeply: the anti-Entertainment argument", subtitle: "Marathe and Steeply: the anti-Entertainment argument", startPage: 38, endPage: 38, schemaDetails: { scene: "Marathe and Steeply: the anti-Entertainment argument" } },
    { id: "39", number: 39, title: "Marathe and Steeply: one-line coda", subtitle: "Marathe and Steeply: one-line coda", startPage: 39, endPage: 39, schemaDetails: { scene: "Marathe and Steeply: one-line coda" } },
    { id: "40", number: 40, title: "Lyle in the weight room", subtitle: "Lyle in the weight room", startPage: 40, endPage: 40, schemaDetails: { scene: "Lyle in the weight room" } },
    { id: "41", number: 41, title: "Poor Tony, C, and Dr Wo in Chinatown", subtitle: "Poor Tony, C, and Dr Wo in Chinatown", startPage: 41, endPage: 41, schemaDetails: { scene: "Poor Tony, C, and Dr Wo in Chinatown" } },
    { id: "42", number: 42, title: "Orin calls Hal: heat and separatists", subtitle: "Orin calls Hal: heat and separatists", startPage: 42, endPage: 42, schemaDetails: { scene: "Orin calls Hal: heat and separatists" } },
    { id: "43", number: 43, title: "Ennet House and its anonymous founder", subtitle: "Ennet House and its anonymous founder", startPage: 43, endPage: 43, schemaDetails: { scene: "Ennet House and its anonymous founder" } },
    { id: "44", number: 44, title: "The bricklayer's workers' comp letter", subtitle: "The bricklayer's workers' comp letter", startPage: 44, endPage: 44, schemaDetails: { scene: "The bricklayer's workers' comp letter" } },
    { id: "45", number: 45, title: "Hal's seventh-grade essay on TV heroes", subtitle: "Hal's seventh-grade essay on TV heroes", startPage: 45, endPage: 45, schemaDetails: { scene: "Hal's seventh-grade essay on TV heroes" } },
    { id: "46", number: 46, title: "Steeply's artificial-heart purse article", subtitle: "Steeply's artificial-heart purse article", startPage: 46, endPage: 46, schemaDetails: { scene: "Steeply's artificial-heart purse article" } },
    { id: "47", number: 47, title: "Table of anti-O.N.A.N. groups", subtitle: "Table of anti-O.N.A.N. groups", startPage: 47, endPage: 47, schemaDetails: { scene: "Table of anti-O.N.A.N. groups" } },
    { id: "48", number: 48, title: "The rise and fall of videophony", subtitle: "The rise and fall of videophony", startPage: 48, endPage: 48, schemaDetails: { scene: "The rise and fall of videophony" } },
    { id: "49", number: 49, title: "Pemulis sells clean urine; Hal and Pemulis", subtitle: "Pemulis sells clean urine; Hal and Pemulis", startPage: 49, endPage: 49, schemaDetails: { scene: "Pemulis sells clean urine; Hal and Pemulis" } },
    { id: "50", number: 50, title: "James Sr lectures young Jim; ruined knees", subtitle: "James Sr lectures young Jim; ruined knees", startPage: 50, endPage: 50, schemaDetails: { scene: "James Sr lectures young Jim; ruined knees" } },
    { id: "51", number: 51, title: "Pemulis scores DMZ", subtitle: "Pemulis scores DMZ", startPage: 51, endPage: 51, schemaDetails: { scene: "Pemulis scores DMZ" } },
    { id: "52", number: 52, title: "Mario's feral tennis prodigy film, narrated by Hal", subtitle: "Mario's feral tennis prodigy film, narrated by Hal", startPage: 52, endPage: 52, schemaDetails: { scene: "Mario's feral tennis prodigy film, narrated by Hal" } },
    { id: "53", number: 53, title: "Pat Montesian's Ennet House log transcripts", subtitle: "Pat Montesian's Ennet House log transcripts", startPage: 53, endPage: 53, schemaDetails: { scene: "Pat Montesian's Ennet House log transcripts" } },
    { id: "54", number: 54, title: "Madame Psychosis on the radio; Mario listens", subtitle: "Madame Psychosis on the radio; Mario listens", startPage: 54, endPage: 54, schemaDetails: { scene: "Madame Psychosis on the radio; Mario listens" } },
    { id: "55", number: 55, title: "Ennet House complex and units described", subtitle: "Ennet House complex and units described", startPage: 55, endPage: 55, schemaDetails: { scene: "Ennet House complex and units described" } },
    { id: "56", number: 56, title: "ETA weight room; Lyle consulted, Pemulis eavesdrops", subtitle: "ETA weight room; Lyle consulted, Pemulis eavesdrops", startPage: 56, endPage: 56, schemaDetails: { scene: "ETA weight room; Lyle consulted, Pemulis eavesdrops" } },
    { id: "57", number: 57, title: "Ennet residents; Tiny Ewell's tattoos", subtitle: "Ennet residents; Tiny Ewell's tattoos", startPage: 57, endPage: 57, schemaDetails: { scene: "Ennet residents; Tiny Ewell's tattoos" } },
    { id: "58", number: 58, title: "Pemulis explains the DMZ; the plan", subtitle: "Pemulis explains the DMZ; the plan", startPage: 58, endPage: 58, schemaDetails: { scene: "Pemulis explains the DMZ; the plan" } },
    { id: "59", number: 59, title: "Joelle at Molly Notkin's party", subtitle: "Joelle at Molly Notkin's party", startPage: 59, endPage: 59, schemaDetails: { scene: "Joelle at Molly Notkin's party" } },
    { id: "60", number: 60, title: "Subsidized Time chronology primer", subtitle: "Subsidized Time chronology primer", startPage: 60, endPage: 60, schemaDetails: { scene: "Subsidized Time chronology primer" } },
    { id: "61", number: 61, title: "Joelle remembers Orin and James", subtitle: "Joelle remembers Orin and James", startPage: 61, endPage: 61, schemaDetails: { scene: "Joelle remembers Orin and James" } },
    { id: "62", number: 62, title: "Helen Steeply's curriculum vitae", subtitle: "Helen Steeply's curriculum vitae", startPage: 62, endPage: 62, schemaDetails: { scene: "Helen Steeply's curriculum vitae" } },
    { id: "63", number: 63, title: "Joelle's overdose attempt", subtitle: "Joelle's overdose attempt", startPage: 63, endPage: 63, schemaDetails: { scene: "Joelle's overdose attempt" } },
    { id: "64", number: 64, title: "Enfield, Massachusetts and environs", subtitle: "Enfield, Massachusetts and environs", startPage: 64, endPage: 64, schemaDetails: { scene: "Enfield, Massachusetts and environs" } },
    { id: "65", number: 65, title: "Hal and Orin by phone: Himself's suicide", subtitle: "Hal and Orin by phone: Himself's suicide", startPage: 65, endPage: 65, schemaDetails: { scene: "Hal and Orin by phone: Himself's suicide" } },
    { id: "66", number: 66, title: "Port Washington tennis meet", subtitle: "Port Washington tennis meet", startPage: 66, endPage: 66, schemaDetails: { scene: "Port Washington tennis meet" } },
    { id: "67", number: 67, title: "Gately on Ennet staff; Day, Treat, Lenz", subtitle: "Gately on Ennet staff; Day, Treat, Lenz", startPage: 67, endPage: 67, schemaDetails: { scene: "Gately on Ennet staff; Day, Treat, Lenz" } },
    { id: "68", number: 68, title: "ETA returns from Long Island", subtitle: "ETA returns from Long Island", startPage: 68, endPage: 68, schemaDetails: { scene: "ETA returns from Long Island" } },
    { id: "69", number: 69, title: "Orin and Joelle: tennis to football", subtitle: "Orin and Joelle: tennis to football", startPage: 69, endPage: 69, schemaDetails: { scene: "Orin and Joelle: tennis to football" } },
    { id: "70", number: 70, title: "Poor Tony withdraws in the library", subtitle: "Poor Tony withdraws in the library", startPage: 70, endPage: 70, schemaDetails: { scene: "Poor Tony withdraws in the library" } },
    { id: "71", number: 71, title: "Prorector syllabus, Troeltsch broadcast, Poutrincourt class", subtitle: "Prorector syllabus, Troeltsch broadcast, Poutrincourt class", startPage: 71, endPage: 71, schemaDetails: { scene: "Prorector syllabus, Troeltsch broadcast, Poutrincourt class" } },
    { id: "72", number: 72, title: "Mario's birth and disabilities", subtitle: "Mario's birth and disabilities", startPage: 72, endPage: 72, schemaDetails: { scene: "Mario's birth and disabilities" } },
    { id: "73", number: 73, title: "Marathe and Steeply: children and freedom", subtitle: "Marathe and Steeply: children and freedom", startPage: 73, endPage: 73, schemaDetails: { scene: "Marathe and Steeply: children and freedom" } },
    { id: "74", number: 74, title: "Eschaton: Interdependence Day game", subtitle: "Eschaton: Interdependence Day game", startPage: 74, endPage: 74, schemaDetails: { scene: "Eschaton: Interdependence Day game" } },
    { id: "75", number: 75, title: "Boston AA meeting; Gately notices Joelle", subtitle: "Boston AA meeting; Gately notices Joelle", startPage: 75, endPage: 75, schemaDetails: { scene: "Boston AA meeting; Gately notices Joelle" } },
    { id: "76", number: 76, title: "Statue of Liberty's sponsored product", subtitle: "Statue of Liberty's sponsored product", startPage: 76, endPage: 76, schemaDetails: { scene: "Statue of Liberty's sponsored product" } },
    { id: "77", number: 77, title: "Boston AA: the abuse story", subtitle: "Boston AA: the abuse story", startPage: 77, endPage: 77, schemaDetails: { scene: "Boston AA: the abuse story" } },
    { id: "78", number: 78, title: "Marathe unsure of Steeply", subtitle: "Marathe unsure of Steeply", startPage: 78, endPage: 78, schemaDetails: { scene: "Marathe unsure of Steeply" } },
    { id: "79", number: 79, title: "Himself visits Lyle; Found Drama", subtitle: "Himself visits Lyle; Found Drama", startPage: 79, endPage: 79, schemaDetails: { scene: "Himself visits Lyle; Found Drama" } },
    { id: "80", number: 80, title: "Boston AA: the dead baby story", subtitle: "Boston AA: the dead baby story", startPage: 80, endPage: 80, schemaDetails: { scene: "Boston AA: the dead baby story" } },
    { id: "81", number: 81, title: "James and Lyle libating in the weight room", subtitle: "James and Lyle libating in the weight room", startPage: 81, endPage: 81, schemaDetails: { scene: "James and Lyle libating in the weight room" } },
    { id: "82", number: 82, title: "Mario's ONANtiad film: formation of O.N.A.N.", subtitle: "Mario's ONANtiad film: formation of O.N.A.N.", startPage: 82, endPage: 82, schemaDetails: { scene: "Mario's ONANtiad film: formation of O.N.A.N." } },
    { id: "83", number: 83, title: "ONANtiad headlines; Gentle and the Concavity", subtitle: "ONANtiad headlines; Gentle and the Concavity", startPage: 83, endPage: 83, schemaDetails: { scene: "ONANtiad headlines; Gentle and the Concavity" } },
    { id: "84", number: 84, title: "Lyle warns Stice: do not underestimate objects", subtitle: "Lyle warns Stice: do not underestimate objects", startPage: 84, endPage: 84, schemaDetails: { scene: "Lyle warns Stice: do not underestimate objects" } },
    { id: "85", number: 85, title: "Hal watches Mario's film; Medusa and The Joke", subtitle: "Hal watches Mario's film; Medusa and The Joke", startPage: 85, endPage: 85, schemaDetails: { scene: "Hal watches Mario's film; Medusa and The Joke" } },
    { id: "86", number: 86, title: "ONANtiad puppets; Clipperton and the Glock", subtitle: "ONANtiad puppets; Clipperton and the Glock", startPage: 86, endPage: 86, schemaDetails: { scene: "ONANtiad puppets; Clipperton and the Glock" } },
    { id: "87", number: 87, title: "InterLace history; advertising and orbital garbage", subtitle: "InterLace history; advertising and orbital garbage", startPage: 87, endPage: 87, schemaDetails: { scene: "InterLace history; advertising and orbital garbage" } },
    { id: "88", number: 88, title: "Marathe and Steeply: freedom to choose", subtitle: "Marathe and Steeply: freedom to choose", startPage: 88, endPage: 88, schemaDetails: { scene: "Marathe and Steeply: freedom to choose" } },
    { id: "89", number: 89, title: "Clipperton's death", subtitle: "Clipperton's death", startPage: 89, endPage: 89, schemaDetails: { scene: "Clipperton's death" } },
    { id: "90", number: 90, title: "Gately cleans Shattuck bathrooms", subtitle: "Gately cleans Shattuck bathrooms", startPage: 90, endPage: 90, schemaDetails: { scene: "Gately cleans Shattuck bathrooms" } },
    { id: "91", number: 91, title: "ONANtiad: subsidized time origin; Cyanide Quik", subtitle: "ONANtiad: subsidized time origin; Cyanide Quik", startPage: 91, endPage: 91, schemaDetails: { scene: "ONANtiad: subsidized time origin; Cyanide Quik" } },
    { id: "92", number: 92, title: "Gately, the crocodiles, his mother's death", subtitle: "Gately, the crocodiles, his mother's death", startPage: 92, endPage: 92, schemaDetails: { scene: "Gately, the crocodiles, his mother's death" } },
    { id: "93", number: 93, title: "Hal's tooth dream; Mario misses Joelle", subtitle: "Hal's tooth dream; Mario misses Joelle", startPage: 93, endPage: 93, schemaDetails: { scene: "Hal's tooth dream; Mario misses Joelle" } },
    { id: "94", number: 94, title: "ETA morning drills; Schtitt's lecture", subtitle: "ETA morning drills; Schtitt's lecture", startPage: 94, endPage: 94, schemaDetails: { scene: "ETA morning drills; Schtitt's lecture" } },
    { id: "95", number: 95, title: "Gately's Ennet responsibilities; Pat Montesian", subtitle: "Gately's Ennet responsibilities; Pat Montesian", startPage: 95, endPage: 95, schemaDetails: { scene: "Gately's Ennet responsibilities; Pat Montesian" } },
    { id: "96", number: 96, title: "Marathe and Steeply pre-dawn: experiments and temptation", subtitle: "Marathe and Steeply pre-dawn: experiments and temptation", startPage: 96, endPage: 96, schemaDetails: { scene: "Marathe and Steeply pre-dawn: experiments and temptation" } },
    { id: "97", number: 97, title: "Section 97: Gately drives Pat's car; the Antitois store", subtitle: "Section 97: Gately drives Pat's car; the Antitois store", startPage: 97, endPage: 97, schemaDetails: { scene: "Section 97: Gately drives Pat's car; the Antitois store" } },
    { id: "98", number: 98, title: "Section 98: Marathe and Steeply before dawn", subtitle: "Section 98: Marathe and Steeply before dawn", startPage: 98, endPage: 98, schemaDetails: { scene: "Section 98: Marathe and Steeply before dawn" } },
    { id: "99", number: 99, title: "Section 99: Young James and his father, 1963", subtitle: "Section 99: Young James and his father, 1963", startPage: 99, endPage: 99, schemaDetails: { scene: "Section 99: Young James and his father, 1963" } },
    { id: "100", number: 100, title: "Section 100: Erdedy receives a hug at NA", subtitle: "Section 100: Erdedy receives a hug at NA", startPage: 100, endPage: 100, schemaDetails: { scene: "Section 100: Erdedy receives a hug at NA" } },
    { id: "101", number: 101, title: "Section 101: Marathe and Steeply continued", subtitle: "Section 101: Marathe and Steeply continued", startPage: 101, endPage: 101, schemaDetails: { scene: "Section 101: Marathe and Steeply continued" } },
    { id: "102", number: 102, title: "Section 102: Hal awaits Tavis after Eschaton", subtitle: "Section 102: Hal awaits Tavis after Eschaton", startPage: 102, endPage: 102, schemaDetails: { scene: "Section 102: Hal awaits Tavis after Eschaton" } },
    { id: "103", number: 103, title: "Section 103: Marathe and Steeply at dawn", subtitle: "Section 103: Marathe and Steeply at dawn", startPage: 103, endPage: 103, schemaDetails: { scene: "Section 103: Marathe and Steeply at dawn" } },
    { id: "104", number: 104, title: "Section 104: Gately and Joelle on UHID", subtitle: "Section 104: Gately and Joelle on UHID", startPage: 104, endPage: 104, schemaDetails: { scene: "Section 104: Gately and Joelle on UHID" } },
    { id: "105", number: 105, title: "Section 105: Lenz discovers animal cruelty", subtitle: "Section 105: Lenz discovers animal cruelty", startPage: 105, endPage: 105, schemaDetails: { scene: "Section 105: Lenz discovers animal cruelty" } },
    { id: "106", number: 106, title: "Section 106: No doors at Ennet House", subtitle: "Section 106: No doors at Ennet House", startPage: 106, endPage: 106, schemaDetails: { scene: "Section 106: No doors at Ennet House" } },
    { id: "107", number: 107, title: "Section 107: Rodney Tine and his ruler", subtitle: "Section 107: Rodney Tine and his ruler", startPage: 107, endPage: 107, schemaDetails: { scene: "Section 107: Rodney Tine and his ruler" } },
    { id: "108", number: 108, title: "Section 108: Pemulis interrupts Wayne and Avril", subtitle: "Section 108: Pemulis interrupts Wayne and Avril", startPage: 108, endPage: 108, schemaDetails: { scene: "Section 108: Pemulis interrupts Wayne and Avril" } },
    { id: "109", number: 109, title: "Section 109: Lenz and Green walk Boston at night", subtitle: "Section 109: Lenz and Green walk Boston at night", startPage: 109, endPage: 109, schemaDetails: { scene: "Section 109: Lenz and Green walk Boston at night" } },
    { id: "110", number: 110, title: "Section 110: Hal in bed; Wayne visits", subtitle: "Section 110: Hal in bed; Wayne visits", startPage: 110, endPage: 110, schemaDetails: { scene: "Section 110: Hal in bed; Wayne visits" } },
    { id: "111", number: 111, title: "Section 111: Lenz and Green, still walking", subtitle: "Section 111: Lenz and Green, still walking", startPage: 111, endPage: 111, schemaDetails: { scene: "Section 111: Lenz and Green, still walking" } },
    { id: "112", number: 112, title: "Section 112: Gately among the residents", subtitle: "Section 112: Gately among the residents", startPage: 112, endPage: 112, schemaDetails: { scene: "Section 112: Gately among the residents" } },
    { id: "113", number: 113, title: "Section 113: Orin and the hand model", subtitle: "Section 113: Orin and the hand model", startPage: 113, endPage: 113, schemaDetails: { scene: "Section 113: Orin and the hand model" } },
    { id: "114", number: 114, title: "Section 114: Blindfolded Idris collides", subtitle: "Section 114: Blindfolded Idris collides", startPage: 114, endPage: 114, schemaDetails: { scene: "Section 114: Blindfolded Idris collides" } },
    { id: "115", number: 115, title: "Section 115: Orin at the motel door", subtitle: "Section 115: Orin at the motel door", startPage: 115, endPage: 115, schemaDetails: { scene: "Section 115: Orin at the motel door" } },
    { id: "116", number: 116, title: "Section 116: Green's mother; Lenz kills a dog", subtitle: "Section 116: Green's mother; Lenz kills a dog", startPage: 116, endPage: 116, schemaDetails: { scene: "Section 116: Green's mother; Lenz kills a dog" } },
    { id: "117", number: 117, title: "Section 117: Mario cannot sleep", subtitle: "Section 117: Mario cannot sleep", startPage: 117, endPage: 117, schemaDetails: { scene: "Section 117: Mario cannot sleep" } },
    { id: "118", number: 118, title: "Section 118: Gately's responsibilities", subtitle: "Section 118: Gately's responsibilities", startPage: 118, endPage: 118, schemaDetails: { scene: "Section 118: Gately's responsibilities" } },
    { id: "119", number: 119, title: "Section 119: Orin answers the survey", subtitle: "Section 119: Orin answers the survey", startPage: 119, endPage: 119, schemaDetails: { scene: "Section 119: Orin answers the survey" } },
    { id: "120", number: 120, title: "Section 120: Gately fights the Canadians and is shot", subtitle: "Section 120: Gately fights the Canadians and is shot", startPage: 120, endPage: 120, schemaDetails: { scene: "Section 120: Gately fights the Canadians and is shot" } },
    { id: "121", number: 121, title: "Section 121: Standing witness; the WYYY engineer taken", subtitle: "Section 121: Standing witness; the WYYY engineer taken", startPage: 121, endPage: 121, schemaDetails: { scene: "Section 121: Standing witness; the WYYY engineer taken" } },
    { id: "122", number: 122, title: "Section 122: ETA supper; Hal remembers Orin and Joelle", subtitle: "Section 122: ETA supper; Hal remembers Orin and Joelle", startPage: 122, endPage: 122, schemaDetails: { scene: "Section 122: ETA supper; Hal remembers Orin and Joelle" } },
    { id: "123", number: 123, title: "Section 123: Steeply's father and M*A*S*H", subtitle: "Section 123: Steeply's father and M*A*S*H", startPage: 123, endPage: 123, schemaDetails: { scene: "Section 123: Steeply's father and M*A*S*H" } },
    { id: "124", number: 124, title: "Section 124: Kate, Day and Green late at night", subtitle: "Section 124: Kate, Day and Green late at night", startPage: 124, endPage: 124, schemaDetails: { scene: "Section 124: Kate, Day and Green late at night" } },
    { id: "125", number: 125, title: "Section 125: Hal plays Stice; the narrative clicks", subtitle: "Section 125: Hal plays Stice; the narrative clicks", startPage: 125, endPage: 125, schemaDetails: { scene: "Section 125: Hal plays Stice; the narrative clicks" } },
    { id: "126", number: 126, title: "Section 126: Steeply writes to Marlon Bain", subtitle: "Section 126: Steeply writes to Marlon Bain", startPage: 126, endPage: 126, schemaDetails: { scene: "Section 126: Steeply writes to Marlon Bain" } },
    { id: "127", number: 127, title: "Section 127: Sub-14s in the tunnels", subtitle: "Section 127: Sub-14s in the tunnels", startPage: 127, endPage: 127, schemaDetails: { scene: "Section 127: Sub-14s in the tunnels" } },
    { id: "128", number: 128, title: "Section 128: Steeply questions Poutrincourt", subtitle: "Section 128: Steeply questions Poutrincourt", startPage: 128, endPage: 128, schemaDetails: { scene: "Section 128: Steeply questions Poutrincourt" } },
    { id: "129", number: 129, title: "Section 129: Matty Pemulis in a diner", subtitle: "Section 129: Matty Pemulis in a diner", startPage: 129, endPage: 129, schemaDetails: { scene: "Section 129: Matty Pemulis in a diner" } },
    { id: "130", number: 130, title: "Section 130: Hal watches Wave Bye-Bye to the Bureaucrat", subtitle: "Section 130: Hal watches Wave Bye-Bye to the Bureaucrat", startPage: 130, endPage: 130, schemaDetails: { scene: "Section 130: Hal watches Wave Bye-Bye to the Bureaucrat" } },
    { id: "131", number: 131, title: "Section 131: Poor Tony plans a purse-snatching", subtitle: "Section 131: Poor Tony plans a purse-snatching", startPage: 131, endPage: 131, schemaDetails: { scene: "Section 131: Poor Tony plans a purse-snatching" } },
    { id: "132", number: 132, title: "Section 132: Day nearly catches Lenz", subtitle: "Section 132: Day nearly catches Lenz", startPage: 132, endPage: 132, schemaDetails: { scene: "Section 132: Day nearly catches Lenz" } },
    { id: "133", number: 133, title: "Section 133: Kate Gompert's depression; a brick film", subtitle: "Section 133: Kate Gompert's depression; a brick film", startPage: 133, endPage: 133, schemaDetails: { scene: "Section 133: Kate Gompert's depression; a brick film" } },
    { id: "134", number: 134, title: "Section 134: Kate and Ruth followed by Poor Tony", subtitle: "Section 134: Kate and Ruth followed by Poor Tony", startPage: 134, endPage: 134, schemaDetails: { scene: "Section 134: Kate and Ruth followed by Poor Tony" } },
    { id: "135", number: 135, title: "Section 135: Troeltsch's wrestling cartridge", subtitle: "Section 135: Troeltsch's wrestling cartridge", startPage: 135, endPage: 135, schemaDetails: { scene: "Section 135: Troeltsch's wrestling cartridge" } },
    { id: "136", number: 136, title: "Section 136: Pemulis adjusts a ceiling tile", subtitle: "Section 136: Pemulis adjusts a ceiling tile", startPage: 136, endPage: 136, schemaDetails: { scene: "Section 136: Pemulis adjusts a ceiling tile" } },
    { id: "137", number: 137, title: "Section 137: Lyle sitting", subtitle: "Section 137: Lyle sitting", startPage: 137, endPage: 137, schemaDetails: { scene: "Section 137: Lyle sitting" } },
    { id: "138", number: 138, title: "Section 138: Schtitt drives Mario", subtitle: "Section 138: Schtitt drives Mario", startPage: 138, endPage: 138, schemaDetails: { scene: "Section 138: Schtitt drives Mario" } },
    { id: "139", number: 139, title: "Section 139: Avril calls Arizona", subtitle: "Section 139: Avril calls Arizona", startPage: 139, endPage: 139, schemaDetails: { scene: "Section 139: Avril calls Arizona" } },
    { id: "140", number: 140, title: "Section 140: Blood Sister; Joelle at Cocaine Anonymous", subtitle: "Section 140: Blood Sister; Joelle at Cocaine Anonymous", startPage: 140, endPage: 140, schemaDetails: { scene: "Section 140: Blood Sister; Joelle at Cocaine Anonymous" } },
    { id: "141", number: 141, title: "Section 141: Blood Sister ends", subtitle: "Section 141: Blood Sister ends", startPage: 141, endPage: 141, schemaDetails: { scene: "Section 141: Blood Sister ends" } },
    { id: "142", number: 142, title: "Section 142: Kate after the purse-snatching", subtitle: "Section 142: Kate after the purse-snatching", startPage: 142, endPage: 142, schemaDetails: { scene: "Section 142: Kate after the purse-snatching" } },
    { id: "143", number: 143, title: "Section 143: Lenz plans a robbery", subtitle: "Section 143: Lenz plans a robbery", startPage: 143, endPage: 143, schemaDetails: { scene: "Section 143: Lenz plans a robbery" } },
    { id: "144", number: 144, title: "Section 144: The AFR's plan", subtitle: "Section 144: The AFR's plan", startPage: 144, endPage: 144, schemaDetails: { scene: "Section 144: The AFR's plan" } },
    { id: "145", number: 145, title: "Section 145: Poor Tony flees Ruth", subtitle: "Section 145: Poor Tony flees Ruth", startPage: 145, endPage: 145, schemaDetails: { scene: "Section 145: Poor Tony flees Ruth" } },
    { id: "146", number: 146, title: "Section 146: Fortier and the Antitois discovery", subtitle: "Section 146: Fortier and the Antitois discovery", startPage: 146, endPage: 146, schemaDetails: { scene: "Section 146: Fortier and the Antitois discovery" } },
    { id: "147", number: 147, title: "Section 147: Fortier on condescension", subtitle: "Section 147: Fortier on condescension", startPage: 147, endPage: 147, schemaDetails: { scene: "Section 147: Fortier on condescension" } },
    { id: "148", number: 148, title: "Section 148: Joelle worries about her teeth", subtitle: "Section 148: Joelle worries about her teeth", startPage: 148, endPage: 148, schemaDetails: { scene: "Section 148: Joelle worries about her teeth" } },
    { id: "149", number: 149, title: "Section 149: The assassins find the samizdat", subtitle: "Section 149: The assassins find the samizdat", startPage: 149, endPage: 149, schemaDetails: { scene: "Section 149: The assassins find the samizdat" } },
    { id: "150", number: 150, title: "Section 150: Lenz in the alley", subtitle: "Section 150: Lenz in the alley", startPage: 150, endPage: 150, schemaDetails: { scene: "Section 150: Lenz in the alley" } },
    { id: "151", number: 151, title: "Section 151: Marathe arrives at Ennet House", subtitle: "Section 151: Marathe arrives at Ennet House", startPage: 151, endPage: 151, schemaDetails: { scene: "Section 151: Marathe arrives at Ennet House" } },
    { id: "152", number: 152, title: "Section 152: Joelle cleans; Himself; Thanksgiving", subtitle: "Section 152: Joelle cleans; Himself; Thanksgiving", startPage: 152, endPage: 152, schemaDetails: { scene: "Section 152: Joelle cleans; Himself; Thanksgiving" } },
    { id: "153", number: 153, title: "Section 153: Marathe's entry interview", subtitle: "Section 153: Marathe's entry interview", startPage: 153, endPage: 153, schemaDetails: { scene: "Section 153: Marathe's entry interview" } },
    { id: "154", number: 154, title: "Section 154: Joelle cleaning, continued", subtitle: "Section 154: Joelle cleaning, continued", startPage: 154, endPage: 154, schemaDetails: { scene: "Section 154: Joelle cleaning, continued" } },
    { id: "155", number: 155, title: "Section 155: Marathe's interview, continued", subtitle: "Section 155: Marathe's interview, continued", startPage: 155, endPage: 155, schemaDetails: { scene: "Section 155: Marathe's interview, continued" } },
    { id: "156", number: 156, title: "Section 156: Mario films the academy; asks Avril about sadness", subtitle: "Section 156: Mario films the academy; asks Avril about sadness", startPage: 156, endPage: 156, schemaDetails: { scene: "Section 156: Mario films the academy; asks Avril about sadness" } },
    { id: "157", number: 157, title: "Section 157: Mario and Hal; Pemulis and the urine test", subtitle: "Section 157: Mario and Hal; Pemulis and the urine test", startPage: 157, endPage: 157, schemaDetails: { scene: "Section 157: Mario and Hal; Pemulis and the urine test" } },
    { id: "158", number: 158, title: "Section 158: Marathe meets Kate in a bar", subtitle: "Section 158: Marathe meets Kate in a bar", startPage: 158, endPage: 158, schemaDetails: { scene: "Section 158: Marathe meets Kate in a bar" } },
    { id: "159", number: 159, title: "Section 159: Mario tells Hal he seems sad", subtitle: "Section 159: Mario tells Hal he seems sad", startPage: 159, endPage: 159, schemaDetails: { scene: "Section 159: Mario tells Hal he seems sad" } },
    { id: "160", number: 160, title: "Section 160: Hal comes to Ennet House", subtitle: "Section 160: Hal comes to Ennet House", startPage: 160, endPage: 160, schemaDetails: { scene: "Section 160: Hal comes to Ennet House" } },
    { id: "161", number: 161, title: "Section 161: Hal asks where addicts meet", subtitle: "Section 161: Hal asks where addicts meet", startPage: 161, endPage: 161, schemaDetails: { scene: "Section 161: Hal asks where addicts meet" } },
    { id: "162", number: 162, title: "Section 162: Molly Notkin interrogated; Joelle's Thanksgiving", subtitle: "Section 162: Molly Notkin interrogated; Joelle's Thanksgiving", startPage: 162, endPage: 162, schemaDetails: { scene: "Section 162: Molly Notkin interrogated; Joelle's Thanksgiving" } },
    { id: "163", number: 163, title: "Section 163: Ennet House without Gately", subtitle: "Section 163: Ennet House without Gately", startPage: 163, endPage: 163, schemaDetails: { scene: "Section 163: Ennet House without Gately" } },
    { id: "164", number: 164, title: "Section 164: Hal at the Inner Infant meeting", subtitle: "Section 164: Hal at the Inner Infant meeting", startPage: 164, endPage: 164, schemaDetails: { scene: "Section 164: Hal at the Inner Infant meeting" } },
    { id: "165", number: 165, title: "Section 165: Gately in hospital; visitors", subtitle: "Section 165: Gately in hospital; visitors", startPage: 165, endPage: 165, schemaDetails: { scene: "Section 165: Gately in hospital; visitors" } },
    { id: "166", number: 166, title: "Section 166: The wraith visits Gately", subtitle: "Section 166: The wraith visits Gately", startPage: 166, endPage: 166, schemaDetails: { scene: "Section 166: The wraith visits Gately" } },
    { id: "167", number: 167, title: "Section 167: AFR plan to replace Quebec players", subtitle: "Section 167: AFR plan to replace Quebec players", startPage: 167, endPage: 167, schemaDetails: { scene: "Section 167: AFR plan to replace Quebec players" } },
    { id: "168", number: 168, title: "Section 168: Mrs Waite; Joelle as death", subtitle: "Section 168: Mrs Waite; Joelle as death", startPage: 168, endPage: 168, schemaDetails: { scene: "Section 168: Mrs Waite; Joelle as death" } },
    { id: "169", number: 169, title: "Section 169: Hal wakes on 20 November", subtitle: "Section 169: Hal wakes on 20 November", startPage: 169, endPage: 169, schemaDetails: { scene: "Section 169: Hal wakes on 20 November" } },
    { id: "170", number: 170, title: "Section 170: Joelle visits Gately", subtitle: "Section 170: Joelle visits Gately", startPage: 170, endPage: 170, schemaDetails: { scene: "Section 170: Joelle visits Gately" } },
    { id: "171", number: 171, title: "Section 171: Stice's forehead on the window", subtitle: "Section 171: Stice's forehead on the window", startPage: 171, endPage: 171, schemaDetails: { scene: "Section 171: Stice's forehead on the window" } },
    { id: "172", number: 172, title: "Section 172: Tine meets Glad", subtitle: "Section 172: Tine meets Glad", startPage: 172, endPage: 172, schemaDetails: { scene: "Section 172: Tine meets Glad" } },
    { id: "173", number: 173, title: "Section 173: Gately remembers crewing; Francis visits", subtitle: "Section 173: Gately remembers crewing; Francis visits", startPage: 173, endPage: 173, schemaDetails: { scene: "Section 173: Gately remembers crewing; Francis visits" } },
    { id: "174", number: 174, title: "Section 174: Hal lies down and cannot rise", subtitle: "Section 174: Hal lies down and cannot rise", startPage: 174, endPage: 174, schemaDetails: { scene: "Section 174: Hal lies down and cannot rise" } },
    { id: "175", number: 175, title: "Section 175: Gately's substance history", subtitle: "Section 175: Gately's substance history", startPage: 175, endPage: 175, schemaDetails: { scene: "Section 175: Gately's substance history" } },
    { id: "176", number: 176, title: "Section 176: Hal, Pemulis and a crowded-rooms film", subtitle: "Section 176: Hal, Pemulis and a crowded-rooms film", startPage: 176, endPage: 176, schemaDetails: { scene: "Section 176: Hal, Pemulis and a crowded-rooms film" } },
    { id: "177", number: 177, title: "Section 177: Gately works for Sorkin with Fackelmann", subtitle: "Section 177: Gately works for Sorkin with Fackelmann", startPage: 177, endPage: 177, schemaDetails: { scene: "Section 177: Gately works for Sorkin with Fackelmann" } },
    { id: "178", number: 178, title: "Section 178: Pemulis finds ceiling panels down", subtitle: "Section 178: Pemulis finds ceiling panels down", startPage: 178, endPage: 178, schemaDetails: { scene: "Section 178: Pemulis finds ceiling panels down" } },
    { id: "179", number: 179, title: "Section 179: Pamela, Fackelmann and the graveyard dream", subtitle: "Section 179: Pamela, Fackelmann and the graveyard dream", startPage: 179, endPage: 179, schemaDetails: { scene: "Section 179: Pamela, Fackelmann and the graveyard dream" } },
    { id: "180", number: 180, title: "Section 180: Joelle is apprehended", subtitle: "Section 180: Joelle is apprehended", startPage: 180, endPage: 180, schemaDetails: { scene: "Section 180: Joelle is apprehended" } },
    { id: "181", number: 181, title: "Section 181: Gately binges with Gene", subtitle: "Section 181: Gately binges with Gene", startPage: 181, endPage: 181, schemaDetails: { scene: "Section 181: Gately binges with Gene" } },
    { id: "182", number: 182, title: "Section 182: Steeply interviews Joelle", subtitle: "Section 182: Steeply interviews Joelle", startPage: 182, endPage: 182, schemaDetails: { scene: "Section 182: Steeply interviews Joelle" } },
    { id: "183", number: 183, title: "Section 183: Accomplice!; Stice explained", subtitle: "Section 183: Accomplice!; Stice explained", startPage: 183, endPage: 183, schemaDetails: { scene: "Section 183: Accomplice!; Stice explained" } },
    { id: "184", number: 184, title: "Section 184: Joelle returns; police outside", subtitle: "Section 184: Joelle returns; police outside", startPage: 184, endPage: 184, schemaDetails: { scene: "Section 184: Joelle returns; police outside" } },
    { id: "185", number: 185, title: "Section 185: Mikey tells his story at AA", subtitle: "Section 185: Mikey tells his story at AA", startPage: 185, endPage: 185, schemaDetails: { scene: "Section 185: Mikey tells his story at AA" } },
    { id: "186", number: 186, title: "Section 186: An ADA seeks Gately's forgiveness", subtitle: "Section 186: An ADA seeks Gately's forgiveness", startPage: 186, endPage: 186, schemaDetails: { scene: "Section 186: An ADA seeks Gately's forgiveness" } },
    { id: "187", number: 187, title: "Section 187: Before the fundraiser exhibition", subtitle: "Section 187: Before the fundraiser exhibition", startPage: 187, endPage: 187, schemaDetails: { scene: "Section 187: Before the fundraiser exhibition" } },
    { id: "188", number: 188, title: "Section 188: Orin in the inverted glass", subtitle: "Section 188: Orin in the inverted glass", startPage: 188, endPage: 188, schemaDetails: { scene: "Section 188: Orin in the inverted glass" } },
    { id: "189", number: 189, title: "Section 189: Gately's fever; memory takes over", subtitle: "Section 189: Gately's fever; memory takes over", startPage: 189, endPage: 189, schemaDetails: { scene: "Section 189: Gately's fever; memory takes over" } },
    { id: "190", number: 190, title: "Section 190: Pamela falls; Bobby C arrives", subtitle: "Section 190: Pamela falls; Bobby C arrives", startPage: 190, endPage: 190, schemaDetails: { scene: "Section 190: Pamela falls; Bobby C arrives" } },
    { id: "191", number: 191, title: "Section 191: Fackelmann punished; Gately injected", subtitle: "Section 191: Fackelmann punished; Gately injected", startPage: 191, endPage: 191, schemaDetails: { scene: "Section 191: Fackelmann punished; Gately injected" } },
    { id: "192", number: 192, title: "Section 192: On the beach, tide out", subtitle: "Section 192: On the beach, tide out", startPage: 192, endPage: 192, schemaDetails: { scene: "Section 192: On the beach, tide out" } }
  ],
  registers: INFINITE_JEST_REGISTERS,
};


/**
 * Pale Fire (1962), Vladimir Nabokov.
 * Indexing: note.line: page_number = Kinbote commentary note-fragment (1-129), line_number = canonical poem line the note addresses (1-1000; canto ranges 1-166/167-500/501-872/873-999). Anchor cap: at most one short verbatim heading anchor (<=4 words) per note unit, so target phrases cannot reconstruct the poem.
 * 774 annotations across 129 note units
 * (65 verbatim target phrases, 709 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const PALE_FIRE_REGISTERS: AnalyticalRegister[] = [
  { id: "kinbote-and-zembla", name: "Kinbote and Zembla", category: 'Analytical Register', description: "The exiled king, his invented northern kingdom, Disa, Gradus and the Shadows.", color: "violet", badgeClass: "bg-violet-950/60 text-violet-300 border-violet-500/40", icon: "Feather" },
  { id: "shade-and-poem", name: "Shade and the Poem", category: 'Analytical Register', description: "John Shade, Sybil and Hazel, heroic couplets, composition and Popean craft.", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" },
  { id: "doubles-and-mirrors", name: "Doubles and Mirrors", category: 'Analytical Register', description: "Reflections, resemblances, Botkin/Kinbote, waxwing and windowpane.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "death-and-afterlife", name: "Death and Afterlife", category: 'Analytical Register', description: "Hazel's suicide, Shade's murder, survival, providence and the white fountain.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "botany-and-nature", name: "Botany and Nature", category: 'Analytical Register', description: "Trees, butterflies, birds, gardens and Shade's exact naming of living things.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "chess-and-games", name: "Chess and Games", category: 'Analytical Register', description: "Word golf, pattern games, coincidence as moves in a composed problem.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "unreliable-commentary", name: "Unreliable Commentary", category: 'Analytical Register', description: "Kinbote's falsifications, appropriations, cross-references and editorial bad faith.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "nabokovian-wordplay", name: "Nabokovian Wordplay", category: 'Analytical Register', description: "Puns, anagrams, allusion, translation loss and intertextual jokes.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" }
];

export const PALE_FIRE: WorkDefinition = {
  id: "pale-fire",
  title: "Pale Fire",
  shortTitle: "PF",
  author: "Vladimir Nabokov",
  year: 1962,
  language: 'en',
  description: "Nabokov's poem-plus-commentary machine: Shade's 999-line poem in four cantos glossed through Kinbote's 129 commentary note-fragments, indexed by note unit with line_number = the poem line addressed (to line 1000).",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1962 Vladimir Nabokov. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 129,
  startPage: 1,
  divisionType: "note",
  citationFormat: "PF {page}.{line}",
  epubFilename: "pale-fire.epub",
  annotationsPath: "annotations/pale-fire",
  coverColor: "violet",
  divisions: [
    { id: "1", number: 1, title: "Lines 1-4 — waxwing and window", subtitle: "Lines 1-4 — waxwing and window", startPage: 1, endPage: 1, schemaDetails: { scene: "Lines 1-4 — waxwing and window" } },
    { id: "2", number: 2, title: "Line 12 — crystal land", subtitle: "Line 12 — crystal land", startPage: 2, endPage: 2, schemaDetails: { scene: "Line 12 — crystal land" } },
    { id: "3", number: 3, title: "Line 17 and Line 29 — gradual, gray", subtitle: "Line 17 and Line 29 — gradual, gray", startPage: 3, endPage: 3, schemaDetails: { scene: "Line 17 and Line 29 — gradual, gray" } },
    { id: "4", number: 4, title: "Line 27 — Sherlock Holmes", subtitle: "Line 27 — Sherlock Holmes", startPage: 4, endPage: 4, schemaDetails: { scene: "Line 27 — Sherlock Holmes" } },
    { id: "5", number: 5, title: "Lines 34-35 — frozen stillicide", subtitle: "Lines 34-35 — frozen stillicide", startPage: 5, endPage: 5, schemaDetails: { scene: "Lines 34-35 — frozen stillicide" } },
    { id: "6", number: 6, title: "Lines 39-40 — closing the eyes", subtitle: "Lines 39-40 — closing the eyes", startPage: 6, endPage: 6, schemaDetails: { scene: "Lines 39-40 — closing the eyes" } },
    { id: "7", number: 7, title: "Line 42 — lake and vista", subtitle: "Line 42 — lake and vista", startPage: 7, endPage: 7, schemaDetails: { scene: "Line 42 — lake and vista" } },
    { id: "8", number: 8, title: "Lines 47-48 — frame house", subtitle: "Lines 47-48 — frame house", startPage: 8, endPage: 8, schemaDetails: { scene: "Lines 47-48 — frame house" } },
    { id: "9", number: 9, title: "Line 49 — shagbark", subtitle: "Line 49 — shagbark", startPage: 9, endPage: 9, schemaDetails: { scene: "Line 49 — shagbark" } },
    { id: "10", number: 10, title: "Line 57 — daughter's swing", subtitle: "Line 57 — daughter's swing", startPage: 10, endPage: 10, schemaDetails: { scene: "Line 57 — daughter's swing" } },
    { id: "11", number: 11, title: "Line 61 — television aerial", subtitle: "Line 61 — television aerial", startPage: 11, endPage: 11, schemaDetails: { scene: "Line 61 — television aerial" } },
    { id: "12", number: 12, title: "Line 62 — often", subtitle: "Line 62 — often", startPage: 12, endPage: 12, schemaDetails: { scene: "Line 62 — often" } },
    { id: "13", number: 13, title: "Line 70 — new television", subtitle: "Line 70 — new television", startPage: 13, endPage: 13, schemaDetails: { scene: "Line 70 — new television" } },
    { id: "14", number: 14, title: "Line 71 — parents", subtitle: "Line 71 — parents", startPage: 14, endPage: 14, schemaDetails: { scene: "Line 71 — parents" } },
    { id: "15", number: 15, title: "Line 80 — bedroom", subtitle: "Line 80 — bedroom", startPage: 15, endPage: 15, schemaDetails: { scene: "Line 80 — bedroom" } },
    { id: "16", number: 16, title: "Lines 86-90 — Aunt Maud", subtitle: "Lines 86-90 — Aunt Maud", startPage: 16, endPage: 16, schemaDetails: { scene: "Lines 86-90 — Aunt Maud" } },
    { id: "17", number: 17, title: "Lines 90-93 — her room", subtitle: "Lines 90-93 — her room", startPage: 17, endPage: 17, schemaDetails: { scene: "Lines 90-93 — her room" } },
    { id: "18", number: 18, title: "Line 91 — trivia", subtitle: "Line 91 — trivia", startPage: 18, endPage: 18, schemaDetails: { scene: "Line 91 — trivia" } },
    { id: "19", number: 19, title: "Line 98 — Chapman's Homer", subtitle: "Line 98 — Chapman's Homer", startPage: 19, endPage: 19, schemaDetails: { scene: "Line 98 — Chapman's Homer" } },
    { id: "20", number: 20, title: "Line 101 — free man and God", subtitle: "Line 101 — free man and God", startPage: 20, endPage: 20, schemaDetails: { scene: "Line 101 — free man and God" } },
    { id: "21", number: 21, title: "Line 109 — iridule", subtitle: "Line 109 — iridule", startPage: 21, endPage: 21, schemaDetails: { scene: "Line 109 — iridule" } },
    { id: "22", number: 22, title: "Line 119 — Dr Sutton", subtitle: "Line 119 — Dr Sutton", startPage: 22, endPage: 22, schemaDetails: { scene: "Line 119 — Dr Sutton" } },
    { id: "23", number: 23, title: "Lines 120-121 — five minutes", subtitle: "Lines 120-121 — five minutes", startPage: 23, endPage: 23, schemaDetails: { scene: "Lines 120-121 — five minutes" } },
    { id: "24", number: 24, title: "Line 130 — ball and bat", subtitle: "Line 130 — ball and bat", startPage: 24, endPage: 24, schemaDetails: { scene: "Line 130 — ball and bat" } },
    { id: "25", number: 25, title: "Lines 131-132 — waxwing repeated", subtitle: "Lines 131-132 — waxwing repeated", startPage: 25, endPage: 25, schemaDetails: { scene: "Lines 131-132 — waxwing repeated" } },
    { id: "26", number: 26, title: "Line 137 — lemniscate", subtitle: "Line 137 — lemniscate", startPage: 26, endPage: 26, schemaDetails: { scene: "Line 137 — lemniscate" } },
    { id: "27", number: 27, title: "Line 143 — clockwork toy", subtitle: "Line 143 — clockwork toy", startPage: 27, endPage: 27, schemaDetails: { scene: "Line 143 — clockwork toy" } },
    { id: "28", number: 28, title: "Line 149 — mountain", subtitle: "Line 149 — mountain", startPage: 28, endPage: 28, schemaDetails: { scene: "Line 149 — mountain" } },
    { id: "29", number: 29, title: "Line 162 — pure tongue", subtitle: "Line 162 — pure tongue", startPage: 29, endPage: 29, schemaDetails: { scene: "Line 162 — pure tongue" } },
    { id: "30", number: 30, title: "Line 167 — there was a time", subtitle: "Line 167 — there was a time", startPage: 30, endPage: 30, schemaDetails: { scene: "Line 167 — there was a time" } },
    { id: "31", number: 31, title: "Line 169 — survival after death", subtitle: "Line 169 — survival after death", startPage: 31, endPage: 31, schemaDetails: { scene: "Line 169 — survival after death" } },
    { id: "32", number: 32, title: "Line 171 — great conspiracy", subtitle: "Line 171 — great conspiracy", startPage: 32, endPage: 32, schemaDetails: { scene: "Line 171 — great conspiracy" } },
    { id: "33", number: 33, title: "Line 172 — books and people", subtitle: "Line 172 — books and people", startPage: 33, endPage: 33, schemaDetails: { scene: "Line 172 — books and people" } },
    { id: "34", number: 34, title: "Line 181 — today", subtitle: "Line 181 — today", startPage: 34, endPage: 34, schemaDetails: { scene: "Line 181 — today" } },
    { id: "35", number: 35, title: "Lines 181-182 — waxwings, cicadas", subtitle: "Lines 181-182 — waxwings, cicadas", startPage: 35, endPage: 35, schemaDetails: { scene: "Lines 181-182 — waxwings, cicadas" } },
    { id: "36", number: 36, title: "Line 189 — Starover Blue", subtitle: "Line 189 — Starover Blue", startPage: 36, endPage: 36, schemaDetails: { scene: "Line 189 — Starover Blue" } },
    { id: "37", number: 37, title: "Line 209 — gradual decay", subtitle: "Line 209 — gradual decay", startPage: 37, endPage: 37, schemaDetails: { scene: "Line 209 — gradual decay" } },
    { id: "38", number: 38, title: "Lines 213-214 — syllogism", subtitle: "Lines 213-214 — syllogism", startPage: 38, endPage: 38, schemaDetails: { scene: "Lines 213-214 — syllogism" } },
    { id: "39", number: 39, title: "Line 230 — domestic ghost", subtitle: "Line 230 — domestic ghost", startPage: 39, endPage: 39, schemaDetails: { scene: "Line 230 — domestic ghost" } },
    { id: "40", number: 40, title: "Line 231 — how ludicrous", subtitle: "Line 231 — how ludicrous", startPage: 40, endPage: 40, schemaDetails: { scene: "Line 231 — how ludicrous" } },
    { id: "41", number: 41, title: "Line 238 — emerald case", subtitle: "Line 238 — emerald case", startPage: 41, endPage: 41, schemaDetails: { scene: "Line 238 — emerald case" } },
    { id: "42", number: 42, title: "Line 246 — my dear", subtitle: "Line 246 — my dear", startPage: 42, endPage: 42, schemaDetails: { scene: "Line 246 — my dear" } },
    { id: "43", number: 43, title: "Line 247 — Sybil", subtitle: "Line 247 — Sybil", startPage: 43, endPage: 43, schemaDetails: { scene: "Line 247 — Sybil" } },
    { id: "44", number: 44, title: "Line 270 — dark Vanessa", subtitle: "Line 270 — dark Vanessa", startPage: 44, endPage: 44, schemaDetails: { scene: "Line 270 — dark Vanessa" } },
    { id: "45", number: 45, title: "Line 275 — married forty years", subtitle: "Line 275 — married forty years", startPage: 45, endPage: 45, schemaDetails: { scene: "Line 275 — married forty years" } },
    { id: "46", number: 46, title: "Line 286 — jet's pink trail", subtitle: "Line 286 — jet's pink trail", startPage: 46, endPage: 46, schemaDetails: { scene: "Line 286 — jet's pink trail" } },
    { id: "47", number: 47, title: "Line 287 — humming as you pack", subtitle: "Line 287 — humming as you pack", startPage: 47, endPage: 47, schemaDetails: { scene: "Line 287 — humming as you pack" } },
    { id: "48", number: 48, title: "Line 316 — Toothwort White", subtitle: "Line 316 — Toothwort White", startPage: 48, endPage: 48, schemaDetails: { scene: "Line 316 — Toothwort White" } },
    { id: "49", number: 49, title: "Line 319 — wood duck", subtitle: "Line 319 — wood duck", startPage: 49, endPage: 49, schemaDetails: { scene: "Line 319 — wood duck" } },
    { id: "50", number: 50, title: "Line 334 — would never come", subtitle: "Line 334 — would never come", startPage: 50, endPage: 50, schemaDetails: { scene: "Line 334 — would never come" } },
    { id: "51", number: 51, title: "Line 347 — old barn", subtitle: "Line 347 — old barn", startPage: 51, endPage: 51, schemaDetails: { scene: "Line 347 — old barn" } },
    { id: "52", number: 52, title: "Lines 347-348 — twisted words", subtitle: "Lines 347-348 — twisted words", startPage: 52, endPage: 52, schemaDetails: { scene: "Lines 347-348 — twisted words" } },
    { id: "53", number: 53, title: "Lines 367-370 — then, pen, again", subtitle: "Lines 367-370 — then, pen, again", startPage: 53, endPage: 53, schemaDetails: { scene: "Lines 367-370 — then, pen, again" } },
    { id: "54", number: 54, title: "Line 376 — poem", subtitle: "Line 376 — poem", startPage: 54, endPage: 54, schemaDetails: { scene: "Line 376 — poem" } },
    { id: "55", number: 55, title: "Lines 376-377 — English Lit", subtitle: "Lines 376-377 — English Lit", startPage: 55, endPage: 55, schemaDetails: { scene: "Lines 376-377 — English Lit" } },
    { id: "56", number: 56, title: "Line 384 — book on Pope", subtitle: "Line 384 — book on Pope", startPage: 56, endPage: 56, schemaDetails: { scene: "Line 384 — book on Pope" } },
    { id: "57", number: 57, title: "Lines 385-386 — Jane and Pete Dean", subtitle: "Lines 385-386 — Jane and Pete Dean", startPage: 57, endPage: 57, schemaDetails: { scene: "Lines 385-386 — Jane and Pete Dean" } },
    { id: "58", number: 58, title: "Lines 403-404 — eight fifteen", subtitle: "Lines 403-404 — eight fifteen", startPage: 58, endPage: 58, schemaDetails: { scene: "Lines 403-404 — eight fifteen" } },
    { id: "59", number: 59, title: "Line 408 — male hand", subtitle: "Line 408 — male hand", startPage: 59, endPage: 59, schemaDetails: { scene: "Line 408 — male hand" } },
    { id: "60", number: 60, title: "Line 413 — nymph pirouetting", subtitle: "Line 413 — nymph pirouetting", startPage: 60, endPage: 60, schemaDetails: { scene: "Line 413 — nymph pirouetting" } },
    { id: "61", number: 61, title: "Lines 417-421 — went upstairs", subtitle: "Lines 417-421 — went upstairs", startPage: 61, endPage: 61, schemaDetails: { scene: "Lines 417-421 — went upstairs" } },
    { id: "62", number: 62, title: "Line 426 — oozy footstep, Frost", subtitle: "Line 426 — oozy footstep, Frost", startPage: 62, endPage: 62, schemaDetails: { scene: "Line 426 — oozy footstep, Frost" } },
    { id: "63", number: 63, title: "Line 431 — March night", subtitle: "Line 431 — March night", startPage: 63, endPage: 63, schemaDetails: { scene: "Line 431 — March night" } },
    { id: "64", number: 64, title: "Lines 433-434 — sea in thirty-three", subtitle: "Lines 433-434 — sea in thirty-three", startPage: 64, endPage: 64, schemaDetails: { scene: "Lines 433-434 — sea in thirty-three" } },
    { id: "65", number: 65, title: "Line 469 — his gun", subtitle: "Line 469 — his gun", startPage: 65, endPage: 65, schemaDetails: { scene: "Line 469 — his gun" } },
    { id: "66", number: 66, title: "Note 66 (line 470): Prejudice debated", subtitle: "Note 66 (line 470): Prejudice debated", startPage: 66, endPage: 66, schemaDetails: { scene: "Note 66 (line 470): Prejudice debated" } },
    { id: "67", number: 67, title: "Note 67 (line 490): Exeunt: Hazel's last scene", subtitle: "Note 67 (line 490): Exeunt: Hazel's last scene", startPage: 67, endPage: 67, schemaDetails: { scene: "Note 67 (line 490): Exeunt: Hazel's last scene" } },
    { id: "68", number: 68, title: "Note 68 (line 493): She took her poor young life", subtitle: "Note 68 (line 493): She took her poor young life", startPage: 68, endPage: 68, schemaDetails: { scene: "Note 68 (line 493): She took her poor young life" } },
    { id: "69", number: 69, title: "Note 69 (line 501): L'if: yew and willow", subtitle: "Note 69 (line 501): L'if: yew and willow", startPage: 69, endPage: 69, schemaDetails: { scene: "Note 69 (line 501): L'if: yew and willow" } },
    { id: "70", number: 70, title: "Note 70 (line 502): The grand potato", subtitle: "Note 70 (line 502): The grand potato", startPage: 70, endPage: 70, schemaDetails: { scene: "Note 70 (line 502): The grand potato" } },
    { id: "71", number: 71, title: "Note 71 (line 502): IPH: preparing for hereafter", subtitle: "Note 71 (line 502): IPH: preparing for hereafter", startPage: 71, endPage: 71, schemaDetails: { scene: "Note 71 (line 502): IPH: preparing for hereafter" } },
    { id: "72", number: 72, title: "Note 72 (line 549): Snubbing gods: the religion debate", subtitle: "Note 72 (line 549): Snubbing gods: the religion debate", startPage: 72, endPage: 72, schemaDetails: { scene: "Note 72 (line 549): Snubbing gods: the religion debate" } },
    { id: "73", number: 73, title: "Note 73 (line 550): Debris: Kinbote confesses a falsification", subtitle: "Note 73 (line 550): Debris: Kinbote confesses a falsification", startPage: 73, endPage: 73, schemaDetails: { scene: "Note 73 (line 550): Debris: Kinbote confesses a falsification" } },
    { id: "74", number: 74, title: "Note 74 (line 557-558): Peripheral debris", subtitle: "Note 74 (line 557-558): Peripheral debris", startPage: 74, endPage: 74, schemaDetails: { scene: "Note 74 (line 557-558): Peripheral debris" } },
    { id: "75", number: 75, title: "Note 75 (line 579): The other: gossip and meals", subtitle: "Note 75 (line 579): The other: gossip and meals", startPage: 75, endPage: 75, schemaDetails: { scene: "Note 75 (line 579): The other: gossip and meals" } },
    { id: "76", number: 76, title: "Note 76 (line 584): The mother and the child", subtitle: "Note 76 (line 584): The mother and the child", startPage: 76, endPage: 76, schemaDetails: { scene: "Note 76 (line 584): The mother and the child" } },
    { id: "77", number: 77, title: "Note 77 (line 596): Puddle in the basement: Tanagra dust", subtitle: "Note 77 (line 596): Puddle in the basement: Tanagra dust", startPage: 77, endPage: 77, schemaDetails: { scene: "Note 77 (line 596): Puddle in the basement: Tanagra dust" } },
    { id: "78", number: 78, title: "Note 78 (line 597-608): Roll-call of thoughts: facing execution", subtitle: "Note 78 (line 597-608): Roll-call of thoughts: facing execution", startPage: 78, endPage: 78, schemaDetails: { scene: "Note 78 (line 597-608): Roll-call of thoughts: facing execution" } },
    { id: "79", number: 79, title: "Note 79 (line 603): Distant cocks crow", subtitle: "Note 79 (line 603): Distant cocks crow", startPage: 79, endPage: 79, schemaDetails: { scene: "Note 79 (line 603): Distant cocks crow" } },
    { id: "80", number: 80, title: "Note 80 (line 609-614): The exile in a chance inn", subtitle: "Note 80 (line 609-614): The exile in a chance inn", startPage: 80, endPage: 80, schemaDetails: { scene: "Note 80 (line 609-614): The exile in a chance inn" } },
    { id: "81", number: 81, title: "Note 81 (line 615): Two tongues", subtitle: "Note 81 (line 615): Two tongues", startPage: 81, endPage: 81, schemaDetails: { scene: "Note 81 (line 615): Two tongues" } },
    { id: "82", number: 82, title: "Note 82 (line 619): Tuber's eye", subtitle: "Note 82 (line 619): Tuber's eye", startPage: 82, endPage: 82, schemaDetails: { scene: "Note 82 (line 619): Tuber's eye" } },
    { id: "83", number: 83, title: "Note 83 (line 627): The great Starover Blue", subtitle: "Note 83 (line 627): The great Starover Blue", startPage: 83, endPage: 83, schemaDetails: { scene: "Note 83 (line 627): The great Starover Blue" } },
    { id: "84", number: 84, title: "Note 84 (line 629): The fate of beasts", subtitle: "Note 84 (line 629): The fate of beasts", startPage: 84, endPage: 84, schemaDetails: { scene: "Note 84 (line 629): The fate of beasts" } },
    { id: "85", number: 85, title: "Note 85 (line 662): Who rides so late: the Erlking", subtitle: "Note 85 (line 662): Who rides so late: the Erlking", startPage: 85, endPage: 85, schemaDetails: { scene: "Note 85 (line 662): Who rides so late: the Erlking" } },
    { id: "86", number: 86, title: "Note 86 (line 671-672): The Untamed Seahorse: borrowed titles", subtitle: "Note 86 (line 671-672): The Untamed Seahorse: borrowed titles", startPage: 86, endPage: 86, schemaDetails: { scene: "Note 86 (line 671-672): The Untamed Seahorse: borrowed titles" } },
    { id: "87", number: 87, title: "Note 87 (line 678): Into French: Sybil's translations", subtitle: "Note 87 (line 678): Into French: Sybil's translations", startPage: 87, endPage: 87, schemaDetails: { scene: "Note 87 (line 678): Into French: Sybil's translations" } },
    { id: "88", number: 88, title: "Note 88 (line 680): Lolita: the hurricane", subtitle: "Note 88 (line 680): Lolita: the hurricane", startPage: 88, endPage: 88, schemaDetails: { scene: "Note 88 (line 680): Lolita: the hurricane" } },
    { id: "89", number: 89, title: "Note 89 (line 681): Gloomy Russians: the crown jewels", subtitle: "Note 89 (line 681): Gloomy Russians: the crown jewels", startPage: 89, endPage: 89, schemaDetails: { scene: "Note 89 (line 681): Gloomy Russians: the crown jewels" } },
    { id: "90", number: 90, title: "Note 90 (line 681): Gloomy Russians: hidden chamber", subtitle: "Note 90 (line 681): Gloomy Russians: hidden chamber", startPage: 90, endPage: 90, schemaDetails: { scene: "Note 90 (line 681): Gloomy Russians: hidden chamber" } },
    { id: "91", number: 91, title: "Note 91 (line 682): Sybil's portrait", subtitle: "Note 91 (line 682): Sybil's portrait", startPage: 91, endPage: 91, schemaDetails: { scene: "Note 91 (line 682): Sybil's portrait" } },
    { id: "92", number: 92, title: "Note 92 (line 691): The attack: Charles arrives", subtitle: "Note 92 (line 691): The attack: Charles arrives", startPage: 92, endPage: 92, schemaDetails: { scene: "Note 92 (line 691): The attack: Charles arrives" } },
    { id: "93", number: 93, title: "Note 93 (line 697): Conclusive destination: Gradus pauses", subtitle: "Note 93 (line 697): Conclusive destination: Gradus pauses", startPage: 93, endPage: 93, schemaDetails: { scene: "Note 93 (line 697): Conclusive destination: Gradus pauses" } },
    { id: "94", number: 94, title: "Note 94 (line 704-707): A system: cells interlinked", subtitle: "Note 94 (line 704-707): A system: cells interlinked", startPage: 94, endPage: 94, schemaDetails: { scene: "Note 94 (line 704-707): A system: cells interlinked" } },
    { id: "95", number: 95, title: "Note 95 (line 727-728): Just half a shade", subtitle: "Note 95 (line 727-728): Just half a shade", startPage: 95, endPage: 95, schemaDetails: { scene: "Note 95 (line 727-728): Just half a shade" } },
    { id: "96", number: 96, title: "Note 96 (line 734-735): Wobble: the unstable game", subtitle: "Note 96 (line 734-735): Wobble: the unstable game", startPage: 96, endPage: 96, schemaDetails: { scene: "Note 96 (line 734-735): Wobble: the unstable game" } },
    { id: "97", number: 97, title: "Note 97 (line 741): The outer glare: the letter found", subtitle: "Note 97 (line 741): The outer glare: the letter found", startPage: 97, endPage: 97, schemaDetails: { scene: "Note 97 (line 741): The outer glare: the letter found" } },
    { id: "98", number: 98, title: "Note 98 (line 747-748): A story about Mrs Z", subtitle: "Note 98 (line 747-748): A story about Mrs Z", startPage: 98, endPage: 98, schemaDetails: { scene: "Note 98 (line 747-748): A story about Mrs Z" } },
    { id: "99", number: 99, title: "Note 99 (line 768): Address: the letter to Disa", subtitle: "Note 99 (line 768): Address: the letter to Disa", startPage: 99, endPage: 99, schemaDetails: { scene: "Note 99 (line 768): Address: the letter to Disa" } },
    { id: "100", number: 100, title: "Note 100 (line 782): The letter's aftermath", subtitle: "Note 100 (line 782): The letter's aftermath", startPage: 100, endPage: 100, schemaDetails: { scene: "Note 100 (line 782): The letter's aftermath" } },
    { id: "101", number: 101, title: "Note 101 (line 802): Mountain: a voice on the walk", subtitle: "Note 101 (line 802): Mountain: a voice on the walk", startPage: 101, endPage: 101, schemaDetails: { scene: "Note 101 (line 802): Mountain: a voice on the walk" } },
    { id: "102", number: 102, title: "Note 102 (line 803): A misprint: mountain, fountain", subtitle: "Note 102 (line 803): A misprint: mountain, fountain", startPage: 102, endPage: 102, schemaDetails: { scene: "Note 102 (line 803): A misprint: mountain, fountain" } },
    { id: "103", number: 103, title: "Note 103 (line 810): A web of sense", subtitle: "Note 103 (line 810): A web of sense", startPage: 103, endPage: 103, schemaDetails: { scene: "Note 103 (line 810): A web of sense" } },
    { id: "104", number: 104, title: "Note 104 (line 819): Playing a game of worlds", subtitle: "Note 104 (line 819): Playing a game of worlds", startPage: 104, endPage: 104, schemaDetails: { scene: "Note 104 (line 819): Playing a game of worlds" } },
    { id: "105", number: 105, title: "Note 105 (line 822): Killing a Balkan king", subtitle: "Note 105 (line 822): Killing a Balkan king", startPage: 105, endPage: 105, schemaDetails: { scene: "Note 105 (line 822): Killing a Balkan king" } },
    { id: "106", number: 106, title: "Note 106 (line 830): Sybil, it is: accidents and possibilities", subtitle: "Note 106 (line 830): Sybil, it is: accidents and possibilities", startPage: 106, endPage: 106, schemaDetails: { scene: "Note 106 (line 830): Sybil, it is: accidents and possibilities" } },
    { id: "107", number: 107, title: "Note 107 (line 835-838): Now I shall spy", subtitle: "Note 107 (line 835-838): Now I shall spy", startPage: 107, endPage: 107, schemaDetails: { scene: "Note 107 (line 835-838): Now I shall spy" } },
    { id: "108", number: 108, title: "Note 108 (line 841-872): Two methods of composing", subtitle: "Note 108 (line 841-872): Two methods of composing", startPage: 108, endPage: 108, schemaDetails: { scene: "Note 108 (line 841-872): Two methods of composing" } },
    { id: "109", number: 109, title: "Note 109 (line 857-872): Composing: memory and the muse", subtitle: "Note 109 (line 857-872): Composing: memory and the muse", startPage: 109, endPage: 109, schemaDetails: { scene: "Note 109 (line 857-872): Composing: memory and the muse" } },
    { id: "110", number: 110, title: "Note 110 (line 873): My best time", subtitle: "Note 110 (line 873): My best time", startPage: 110, endPage: 110, schemaDetails: { scene: "Note 110 (line 873): My best time" } },
    { id: "111", number: 111, title: "Note 111 (line 887-888): The biographer and the razor", subtitle: "Note 111 (line 887-888): The biographer and the razor", startPage: 111, endPage: 111, schemaDetails: { scene: "Note 111 (line 887-888): The biographer and the razor" } },
    { id: "112", number: 112, title: "Note 112 (line 894): A king: the resemblance", subtitle: "Note 112 (line 894): A king: the resemblance", startPage: 112, endPage: 112, schemaDetails: { scene: "Note 112 (line 894): A king: the resemblance" } },
    { id: "113", number: 113, title: "Note 113 (line 895-899): Resemblance pressed further", subtitle: "Note 113 (line 895-899): Resemblance pressed further", startPage: 113, endPage: 113, schemaDetails: { scene: "Note 113 (line 895-899): Resemblance pressed further" } },
    { id: "114", number: 114, title: "Note 114 (line 920): Little hairs stand on end", subtitle: "Note 114 (line 920): Little hairs stand on end", startPage: 114, endPage: 114, schemaDetails: { scene: "Note 114 (line 920): Little hairs stand on end" } },
    { id: "115", number: 115, title: "Note 115 (line 922): Held up by Our Cream", subtitle: "Note 115 (line 922): Held up by Our Cream", startPage: 115, endPage: 115, schemaDetails: { scene: "Note 115 (line 922): Held up by Our Cream" } },
    { id: "116", number: 116, title: "Note 116 (line 929): Freud", subtitle: "Note 116 (line 929): Freud", startPage: 116, endPage: 116, schemaDetails: { scene: "Note 116 (line 929): Freud" } },
    { id: "117", number: 117, title: "Note 117 (line 934): Neglecting Zembla", subtitle: "Note 117 (line 934): Neglecting Zembla", startPage: 117, endPage: 117, schemaDetails: { scene: "Note 117 (line 934): Neglecting Zembla" } },
    { id: "118", number: 118, title: "Note 118 (line 937): Old Zembla: Pope's Greenland", subtitle: "Note 118 (line 937): Old Zembla: Pope's Greenland", startPage: 118, endPage: 118, schemaDetails: { scene: "Note 118 (line 937): Old Zembla: Pope's Greenland" } },
    { id: "119", number: 119, title: "Note 119 (line 939-940): Man's life as footnotes", subtitle: "Note 119 (line 939-940): Man's life as footnotes", startPage: 119, endPage: 119, schemaDetails: { scene: "Note 119 (line 939-940): Man's life as footnotes" } },
    { id: "120", number: 120, title: "Note 120 (line 949): And all the time: Shade's last day", subtitle: "Note 120 (line 949): And all the time: Shade's last day", startPage: 120, endPage: 120, schemaDetails: { scene: "Note 120 (line 949): And all the time: Shade's last day" } },
    { id: "121", number: 121, title: "Note 121 (line 949): And all the time: Gradus arrives", subtitle: "Note 121 (line 949): And all the time: Gradus arrives", startPage: 121, endPage: 121, schemaDetails: { scene: "Note 121 (line 949): And all the time: Gradus arrives" } },
    { id: "122", number: 122, title: "Note 122 (line 957): Night Rote", subtitle: "Note 122 (line 957): Night Rote", startPage: 122, endPage: 122, schemaDetails: { scene: "Note 122 (line 957): Night Rote" } },
    { id: "123", number: 123, title: "Note 123 (line 962): Help me, Will: the title", subtitle: "Note 123 (line 962): Help me, Will: the title", startPage: 123, endPage: 123, schemaDetails: { scene: "Note 123 (line 962): Help me, Will: the title" } },
    { id: "124", number: 124, title: "Note 124 (line 991): Horseshoes: July twenty-first", subtitle: "Note 124 (line 991): Horseshoes: July twenty-first", startPage: 124, endPage: 124, schemaDetails: { scene: "Note 124 (line 991): Horseshoes: July twenty-first" } },
    { id: "125", number: 125, title: "Note 125 (line 991): Horseshoes: reading the poem", subtitle: "Note 125 (line 991): Horseshoes: reading the poem", startPage: 125, endPage: 125, schemaDetails: { scene: "Note 125 (line 991): Horseshoes: reading the poem" } },
    { id: "126", number: 126, title: "Note 126 (line 993-995): The walk across the lane", subtitle: "Note 126 (line 993-995): The walk across the lane", startPage: 126, endPage: 126, schemaDetails: { scene: "Note 126 (line 993-995): The walk across the lane" } },
    { id: "127", number: 127, title: "Note 127 (line 998): The gardener", subtitle: "Note 127 (line 998): The gardener", startPage: 127, endPage: 127, schemaDetails: { scene: "Note 127 (line 998): The gardener" } },
    { id: "128", number: 128, title: "Note 128 (line 1000): The missing line: Kinbote's last note", subtitle: "Note 128 (line 1000): The missing line: Kinbote's last note", startPage: 128, endPage: 128, schemaDetails: { scene: "Note 128 (line 1000): The missing line: Kinbote's last note" } },
    { id: "129", number: 129, title: "Note 129 (line 1000): The missing line: after the murder", subtitle: "Note 129 (line 1000): The missing line: after the murder", startPage: 129, endPage: 129, schemaDetails: { scene: "Note 129 (line 1000): The missing line: after the murder" } }
  ],
  registers: PALE_FIRE_REGISTERS,
};


/**
 * House of Leaves (2000), Mark Z. Danielewski.
 * Indexing: chapter.line: page_number = unit (1-39: Foreword, Introduction, chapters I-XXIII, Exhibits One-Six, Appendix I A-F, Appendix II A-F, Appendix III), line_number = synthetic coordinate. Chapter titles are Zampano's 'Possible Chapter Titles' (Appendix I-A), not printed headings.
 * 234 annotations across 39 chapter units
 * (5 verbatim target phrases, 229 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const HOUSE_OF_LEAVES_REGISTERS: AnalyticalRegister[] = [
  { id: "navidson-record-film", name: "The Navidson Record & film", category: 'Analytical Register', description: "Will Navidson's documentary, its explorations, footage, photography, and the Delial image.", color: "zinc", badgeClass: "bg-zinc-950/60 text-zinc-300 border-zinc-500/40", icon: "Home" },
  { id: "house-architecture-labyrinth", name: "The house & architecture/labyrinth", category: 'Analytical Register', description: "Ash Tree Lane, the hallway, staircase, measurements, and labyrinth form.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "zampano-faux-scholarship", name: "Zampano & faux scholarship", category: 'Analytical Register', description: "The blind scholar's monograph, real and invented citations, criticism, and theory.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "johnny-truant", name: "Johnny Truant", category: 'Analytical Register', description: "The transcriber's footnotes, deterioration, travels, and editorial interventions.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "pelafina-whalestoe", name: "Pelafina & the Whalestoe Letters", category: 'Analytical Register', description: "Johnny's mother, the Institute, her letters and acrostic codes.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "typography-colour-codes", name: "Typography, colour & codes", category: 'Analytical Register', description: "Blue house-word, red struck text, boxed/mirrored/vertical footnotes, fonts, and layout as meaning.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "horror-echo-minotaur", name: "Horror, echo & the Minotaur", category: 'Analytical Register', description: "Echo, knocking, the struck-through Minotaur, dread, and the monster question.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "editors-exhibits-appendices", name: "Editors, exhibits & appendices", category: 'Analytical Register', description: "The Editors' apparatus, exhibits, appendices, contrary evidence, and archival ethics.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" }
];

export const HOUSE_OF_LEAVES: WorkDefinition = {
  id: "house-of-leaves",
  title: "House of Leaves",
  shortTitle: "HoL",
  author: "Mark Z. Danielewski",
  year: 2000,
  language: 'en',
  description: "Danielewski's labyrinth: Foreword, Introduction, 23 chapters, Exhibits, and appendices as 39 units, with the typography itself — blue house, red struck Minotaur, mirrored and boxed footnotes — glossed throughout.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 2000 Mark Z. Danielewski. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 39,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "HoL {page}.{line}",
  epubFilename: "house-of-leaves.epub",
  annotationsPath: "annotations/house-of-leaves",
  coverColor: "zinc",
  divisions: [
    { id: "1", number: 1, title: "Foreword", subtitle: "Foreword", startPage: 1, endPage: 1, schemaDetails: { scene: "Foreword" } },
    { id: "2", number: 2, title: "Introduction: Johnny Truant finds the trunk", subtitle: "Introduction: Johnny Truant finds the trunk", startPage: 2, endPage: 2, schemaDetails: { scene: "Introduction: Johnny Truant finds the trunk" } },
    { id: "3", number: 3, title: "Chapter I — The Film", subtitle: "Chapter I — The Film", startPage: 3, endPage: 3, schemaDetails: { scene: "Chapter I — The Film" } },
    { id: "4", number: 4, title: "Chapter II — 1/4\"", subtitle: "Chapter II — 1/4\"", startPage: 4, endPage: 4, schemaDetails: { scene: "Chapter II — 1/4\"" } },
    { id: "5", number: 5, title: "Chapter III — Outpost", subtitle: "Chapter III — Outpost", startPage: 5, endPage: 5, schemaDetails: { scene: "Chapter III — Outpost" } },
    { id: "6", number: 6, title: "Chapter IV — Navidson", subtitle: "Chapter IV — Navidson", startPage: 6, endPage: 6, schemaDetails: { scene: "Chapter IV — Navidson" } },
    { id: "7", number: 7, title: "Chapter V — Echo", subtitle: "Chapter V — Echo", startPage: 7, endPage: 7, schemaDetails: { scene: "Chapter V — Echo" } },
    { id: "8", number: 8, title: "Chapter VI — Animals", subtitle: "Chapter VI — Animals", startPage: 8, endPage: 8, schemaDetails: { scene: "Chapter VI — Animals" } },
    { id: "9", number: 9, title: "Chapter VII — Holloway", subtitle: "Chapter VII — Holloway", startPage: 9, endPage: 9, schemaDetails: { scene: "Chapter VII — Holloway" } },
    { id: "10", number: 10, title: "Chapter VIII — SOS", subtitle: "Chapter VIII — SOS", startPage: 10, endPage: 10, schemaDetails: { scene: "Chapter VIII — SOS" } },
    { id: "11", number: 11, title: "Chapter IX — The Labyrinth", subtitle: "Chapter IX — The Labyrinth", startPage: 11, endPage: 11, schemaDetails: { scene: "Chapter IX — The Labyrinth" } },
    { id: "12", number: 12, title: "Chapter X — The Rescue (Part One)", subtitle: "Chapter X — The Rescue (Part One)", startPage: 12, endPage: 12, schemaDetails: { scene: "Chapter X — The Rescue (Part One)" } },
    { id: "13", number: 13, title: "Chapter XI — Tom's Story", subtitle: "Chapter XI — Tom's Story", startPage: 13, endPage: 13, schemaDetails: { scene: "Chapter XI — Tom's Story" } },
    { id: "14", number: 14, title: "Chapter XII — The Rescue (Part Two)", subtitle: "Chapter XII — The Rescue (Part Two)", startPage: 14, endPage: 14, schemaDetails: { scene: "Chapter XII — The Rescue (Part Two)" } },
    { id: "15", number: 15, title: "Chapter XIII — The Minotaur (struck through)", subtitle: "Chapter XIII — The Minotaur (struck through)", startPage: 15, endPage: 15, schemaDetails: { scene: "Chapter XIII — The Minotaur (struck through)" } },
    { id: "16", number: 16, title: "Chapter XIV — Infidelity", subtitle: "Chapter XIV — Infidelity", startPage: 16, endPage: 16, schemaDetails: { scene: "Chapter XIV — Infidelity" } },
    { id: "17", number: 17, title: "Chapter XV — Karen", subtitle: "Chapter XV — Karen", startPage: 17, endPage: 17, schemaDetails: { scene: "Chapter XV — Karen" } },
    { id: "18", number: 18, title: "Chapter XVI — Science", subtitle: "Chapter XVI — Science", startPage: 18, endPage: 18, schemaDetails: { scene: "Chapter XVI — Science" } },
    { id: "19", number: 19, title: "Chapter XVII — Reasons", subtitle: "Chapter XVII — Reasons", startPage: 19, endPage: 19, schemaDetails: { scene: "Chapter XVII — Reasons" } },
    { id: "20", number: 20, title: "Chapter XVIII — History of Ash Tree Lane", subtitle: "Chapter XVIII — History of Ash Tree Lane", startPage: 20, endPage: 20, schemaDetails: { scene: "Chapter XVIII — History of Ash Tree Lane" } },
    { id: "21", number: 21, title: "Chapter XIX — Delial", subtitle: "Chapter XIX — Delial", startPage: 21, endPage: 21, schemaDetails: { scene: "Chapter XIX — Delial" } },
    { id: "22", number: 22, title: "Chapter XX — The Return", subtitle: "Chapter XX — The Return", startPage: 22, endPage: 22, schemaDetails: { scene: "Chapter XX — The Return" } },
    { id: "23", number: 23, title: "Chapter XXI — Nightmares", subtitle: "Chapter XXI — Nightmares", startPage: 23, endPage: 23, schemaDetails: { scene: "Chapter XXI — Nightmares" } },
    { id: "24", number: 24, title: "Chapter XXII — Faith", subtitle: "Chapter XXII — Faith", startPage: 24, endPage: 24, schemaDetails: { scene: "Chapter XXII — Faith" } },
    { id: "25", number: 25, title: "Chapter XXIII — Passion", subtitle: "Chapter XXIII — Passion", startPage: 25, endPage: 25, schemaDetails: { scene: "Chapter XXIII — Passion" } },
    { id: "26", number: 26, title: "Exhibits One–Six", subtitle: "Exhibits One–Six", startPage: 26, endPage: 26, schemaDetails: { scene: "Exhibits One–Six" } },
    { id: "27", number: 27, title: "Appendix I-A — Outlines and Chapter Titles", subtitle: "Appendix I-A — Outlines and Chapter Titles", startPage: 27, endPage: 27, schemaDetails: { scene: "Appendix I-A — Outlines and Chapter Titles" } },
    { id: "28", number: 28, title: "Appendix I-B — Bits", subtitle: "Appendix I-B — Bits", startPage: 28, endPage: 28, schemaDetails: { scene: "Appendix I-B — Bits" } },
    { id: "29", number: 29, title: "Appendix I-C — ...and Pieces", subtitle: "Appendix I-C — ...and Pieces", startPage: 29, endPage: 29, schemaDetails: { scene: "Appendix I-C — ...and Pieces" } },
    { id: "30", number: 30, title: "Appendix I-D — Letter to the Editor", subtitle: "Appendix I-D — Letter to the Editor", startPage: 30, endPage: 30, schemaDetails: { scene: "Appendix I-D — Letter to the Editor" } },
    { id: "31", number: 31, title: "Appendix I-E — The Song of Quesada and Molino", subtitle: "Appendix I-E — The Song of Quesada and Molino", startPage: 31, endPage: 31, schemaDetails: { scene: "Appendix I-E — The Song of Quesada and Molino" } },
    { id: "32", number: 32, title: "Appendix I-F — Poems", subtitle: "Appendix I-F — Poems", startPage: 32, endPage: 32, schemaDetails: { scene: "Appendix I-F — Poems" } },
    { id: "33", number: 33, title: "Appendix II-A — Sketches and Polaroids", subtitle: "Appendix II-A — Sketches and Polaroids", startPage: 33, endPage: 33, schemaDetails: { scene: "Appendix II-A — Sketches and Polaroids" } },
    { id: "34", number: 34, title: "Appendix II-B — The Pelican Poems", subtitle: "Appendix II-B — The Pelican Poems", startPage: 34, endPage: 34, schemaDetails: { scene: "Appendix II-B — The Pelican Poems" } },
    { id: "35", number: 35, title: "Appendix II-C — Collages", subtitle: "Appendix II-C — Collages", startPage: 35, endPage: 35, schemaDetails: { scene: "Appendix II-C — Collages" } },
    { id: "36", number: 36, title: "Appendix II-D — Obituary", subtitle: "Appendix II-D — Obituary", startPage: 36, endPage: 36, schemaDetails: { scene: "Appendix II-D — Obituary" } },
    { id: "37", number: 37, title: "Appendix II-E — The Three Attic Whalestoe Institute Letters", subtitle: "Appendix II-E — The Three Attic Whalestoe Institute Letters", startPage: 37, endPage: 37, schemaDetails: { scene: "Appendix II-E — The Three Attic Whalestoe Institute Letters" } },
    { id: "38", number: 38, title: "Appendix II-F — Various Quotes", subtitle: "Appendix II-F — Various Quotes", startPage: 38, endPage: 38, schemaDetails: { scene: "Appendix II-F — Various Quotes" } },
    { id: "39", number: 39, title: "Appendix III — Contrary Evidence", subtitle: "Appendix III — Contrary Evidence", startPage: 39, endPage: 39, schemaDetails: { scene: "Appendix III — Contrary Evidence" } }
  ],
  registers: HOUSE_OF_LEAVES_REGISTERS,
};


/**
 * Dune (1965), Frank Herbert.
 * Indexing: chapter.line: page_number = global chapter (1-48; Book I 1-22, Book II 23-37, Book III 38-48 — guide numbering, not printed in the novel), line_number = synthetic coordinate. Chapters are unnumbered and untitled, headed by Irulan epigraphs.
 * 288 annotations across 48 chapter units
 * (5 verbatim target phrases, 283 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const DUNE_REGISTERS: AnalyticalRegister[] = [
  { id: "houses-imperium-politics", name: "Houses & Imperium politics", category: 'Analytical Register', description: "Atreides, Harkonnen, Corrino, Landsraad, kanly, and Imperial power.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "bene-gesserit-breeding", name: "Bene Gesserit & breeding programme", category: 'Analytical Register', description: "The sisterhood, Voice, Reverend Mothers, Kwisatz Haderach, and ninety generations of breeding.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "fremen-desert-ecology", name: "Fremen & desert ecology", category: 'Analytical Register', description: "Sietches, stillsuits, sandworms, water discipline, and the terraforming project.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "spice-guild-choam", name: "Spice, Guild & CHOAM economics", category: 'Analytical Register', description: "Melange production, Guild transport monopoly, CHOAM profits, smugglers, and quotas.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "religion-manufactured-prophecy", name: "Religion & manufactured prophecy", category: 'Analytical Register', description: "Missionaria Protectiva, Lisan al-Gaib, Muad'Dib legend, and the foreseen jihad.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "language-terminology", name: "Language & terminology", category: 'Analytical Register', description: "Arabic-derived lexicon, titles, and terms whose meanings do political work.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "mentats-weapons-technology", name: "Mentats, weapons & technology", category: 'Analytical Register', description: "Human computers, shields, lasguns, hunter-seekers, ornithopters, and atomics.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "epigraphs-irulan-histories", name: "Epigraphs & Irulan's histories", category: 'Analytical Register', description: "Princess Irulan's chapter epigraphs and retrospective, legitimising historiography.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const DUNE: WorkDefinition = {
  id: "dune",
  title: "Dune",
  shortTitle: "Dune",
  author: "Frank Herbert",
  year: 1965,
  language: 'en',
  description: "Herbert's desert epic: 48 unnumbered, untitled, epigraph-headed chapters (Book I Dune 1-22, Book II Muad'Dib 23-37, Book III The Prophet 38-48), indexed by global chapter and synthetic line.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1965 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 48,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Dune {page}.{line}",
  epubFilename: "dune.epub",
  annotationsPath: "annotations/dune",
  coverColor: "yellow",
  divisions: [
    { id: "1", number: 1, title: "Book I · Chapter 1 — The gom jabbar test", subtitle: "Book I · Chapter 1 — The gom jabbar test", startPage: 1, endPage: 1, schemaDetails: { scene: "Book I · Chapter 1 — The gom jabbar test" } },
    { id: "2", number: 2, title: "Book I · Chapter 2 — The Baron's lesson", subtitle: "Book I · Chapter 2 — The Baron's lesson", startPage: 2, endPage: 2, schemaDetails: { scene: "Book I · Chapter 2 — The Baron's lesson" } },
    { id: "3", number: 3, title: "Book I · Chapter 3 — Mohiam rebukes Jessica", subtitle: "Book I · Chapter 3 — Mohiam rebukes Jessica", startPage: 3, endPage: 3, schemaDetails: { scene: "Book I · Chapter 3 — Mohiam rebukes Jessica" } },
    { id: "4", number: 4, title: "Book I · Chapter 4 — Hawat and Gurney train Paul", subtitle: "Book I · Chapter 4 — Hawat and Gurney train Paul", startPage: 4, endPage: 4, schemaDetails: { scene: "Book I · Chapter 4 — Hawat and Gurney train Paul" } },
    { id: "5", number: 5, title: "Book I · Chapter 5 — Yueh gives Paul a Bible", subtitle: "Book I · Chapter 5 — Yueh gives Paul a Bible", startPage: 5, endPage: 5, schemaDetails: { scene: "Book I · Chapter 5 — Yueh gives Paul a Bible" } },
    { id: "6", number: 6, title: "Book I · Chapter 6 — Leto explains spice and CHOAM", subtitle: "Book I · Chapter 6 — Leto explains spice and CHOAM", startPage: 6, endPage: 6, schemaDetails: { scene: "Book I · Chapter 6 — Leto explains spice and CHOAM" } },
    { id: "7", number: 7, title: "Book I · Chapter 7 — Shadout Mapes and the crysknife", subtitle: "Book I · Chapter 7 — Shadout Mapes and the crysknife", startPage: 7, endPage: 7, schemaDetails: { scene: "Book I · Chapter 7 — Shadout Mapes and the crysknife" } },
    { id: "8", number: 8, title: "Book I · Chapter 8 — Jessica and Yueh on water", subtitle: "Book I · Chapter 8 — Jessica and Yueh on water", startPage: 8, endPage: 8, schemaDetails: { scene: "Book I · Chapter 8 — Jessica and Yueh on water" } },
    { id: "9", number: 9, title: "Book I · Chapter 9 — The hunter-seeker", subtitle: "Book I · Chapter 9 — The hunter-seeker", startPage: 9, endPage: 9, schemaDetails: { scene: "Book I · Chapter 9 — The hunter-seeker" } },
    { id: "10", number: 10, title: "Book I · Chapter 10 — The conservatory and Margot's warning", subtitle: "Book I · Chapter 10 — The conservatory and Margot's warning", startPage: 10, endPage: 10, schemaDetails: { scene: "Book I · Chapter 10 — The conservatory and Margot's warning" } },
    { id: "11", number: 11, title: "Book I · Chapter 11 — Leto governs his rage", subtitle: "Book I · Chapter 11 — Leto governs his rage", startPage: 11, endPage: 11, schemaDetails: { scene: "Book I · Chapter 11 — Leto governs his rage" } },
    { id: "12", number: 12, title: "Book I · Chapter 12 — Council; Stilgar's spit", subtitle: "Book I · Chapter 12 — Council; Stilgar's spit", startPage: 12, endPage: 12, schemaDetails: { scene: "Book I · Chapter 12 — Council; Stilgar's spit" } },
    { id: "13", number: 13, title: "Book I · Chapter 13 — Hawat suspects Jessica", subtitle: "Book I · Chapter 13 — Hawat suspects Jessica", startPage: 13, endPage: 13, schemaDetails: { scene: "Book I · Chapter 13 — Hawat suspects Jessica" } },
    { id: "14", number: 14, title: "Book I · Chapter 14 — Leto's farewell to Paul", subtitle: "Book I · Chapter 14 — Leto's farewell to Paul", startPage: 14, endPage: 14, schemaDetails: { scene: "Book I · Chapter 14 — Leto's farewell to Paul" } },
    { id: "15", number: 15, title: "Book I · Chapter 15 — Kynes and the spice crawler", subtitle: "Book I · Chapter 15 — Kynes and the spice crawler", startPage: 15, endPage: 15, schemaDetails: { scene: "Book I · Chapter 15 — Kynes and the spice crawler" } },
    { id: "16", number: 16, title: "Book I · Chapter 16 — The dinner party", subtitle: "Book I · Chapter 16 — The dinner party", startPage: 16, endPage: 16, schemaDetails: { scene: "Book I · Chapter 16 — The dinner party" } },
    { id: "17", number: 17, title: "Book I · Chapter 17 — Jessica demonstrates the Voice", subtitle: "Book I · Chapter 17 — Jessica demonstrates the Voice", startPage: 17, endPage: 17, schemaDetails: { scene: "Book I · Chapter 17 — Jessica demonstrates the Voice" } },
    { id: "18", number: 18, title: "Book I · Chapter 18 — Yueh betrays Leto", subtitle: "Book I · Chapter 18 — Yueh betrays Leto", startPage: 18, endPage: 18, schemaDetails: { scene: "Book I · Chapter 18 — Yueh betrays Leto" } },
    { id: "19", number: 19, title: "Book I · Chapter 19 — Jessica and Paul escape", subtitle: "Book I · Chapter 19 — Jessica and Paul escape", startPage: 19, endPage: 19, schemaDetails: { scene: "Book I · Chapter 19 — Jessica and Paul escape" } },
    { id: "20", number: 20, title: "Book I · Chapter 20 — Yueh prepares the escape", subtitle: "Book I · Chapter 20 — Yueh prepares the escape", startPage: 20, endPage: 20, schemaDetails: { scene: "Book I · Chapter 20 — Yueh prepares the escape" } },
    { id: "21", number: 21, title: "Book I · Chapter 21 — Leto's poison tooth", subtitle: "Book I · Chapter 21 — Leto's poison tooth", startPage: 21, endPage: 21, schemaDetails: { scene: "Book I · Chapter 21 — Leto's poison tooth" } },
    { id: "22", number: 22, title: "Book I · Chapter 22 — Paul's awakening in the tent", subtitle: "Book I · Chapter 22 — Paul's awakening in the tent", startPage: 22, endPage: 22, schemaDetails: { scene: "Book I · Chapter 22 — Paul's awakening in the tent" } },
    { id: "23", number: 23, title: "Book II · Chapter 1 — Digging out at sunset", subtitle: "Book II · Chapter 1 — Digging out at sunset", startPage: 23, endPage: 23, schemaDetails: { scene: "Book II · Chapter 1 — Digging out at sunset" } },
    { id: "24", number: 24, title: "Book II · Chapter 2 — Hawat among the Fremen", subtitle: "Book II · Chapter 2 — Hawat among the Fremen", startPage: 24, endPage: 24, schemaDetails: { scene: "Book II · Chapter 2 — Hawat among the Fremen" } },
    { id: "25", number: 25, title: "Book II · Chapter 3 — Duncan and Kynes rescue", subtitle: "Book II · Chapter 3 — Duncan and Kynes rescue", startPage: 25, endPage: 25, schemaDetails: { scene: "Book II · Chapter 3 — Duncan and Kynes rescue" } },
    { id: "26", number: 26, title: "Book II · Chapter 4 — The Baron installs Rabban", subtitle: "Book II · Chapter 4 — The Baron installs Rabban", startPage: 26, endPage: 26, schemaDetails: { scene: "Book II · Chapter 4 — The Baron installs Rabban" } },
    { id: "27", number: 27, title: "Book II · Chapter 5 — Sandslide and the buried pack", subtitle: "Book II · Chapter 5 — Sandslide and the buried pack", startPage: 27, endPage: 27, schemaDetails: { scene: "Book II · Chapter 5 — Sandslide and the buried pack" } },
    { id: "28", number: 28, title: "Book II · Chapter 6 — Gurney with the smugglers", subtitle: "Book II · Chapter 6 — Gurney with the smugglers", startPage: 28, endPage: 28, schemaDetails: { scene: "Book II · Chapter 6 — Gurney with the smugglers" } },
    { id: "29", number: 29, title: "Book II · Chapter 7 — Crossing the sand", subtitle: "Book II · Chapter 7 — Crossing the sand", startPage: 29, endPage: 29, schemaDetails: { scene: "Book II · Chapter 7 — Crossing the sand" } },
    { id: "30", number: 30, title: "Book II · Chapter 8 — Kynes abandoned in the desert", subtitle: "Book II · Chapter 8 — Kynes abandoned in the desert", startPage: 30, endPage: 30, schemaDetails: { scene: "Book II · Chapter 8 — Kynes abandoned in the desert" } },
    { id: "31", number: 31, title: "Book II · Chapter 9 — Jessica subdues Stilgar", subtitle: "Book II · Chapter 9 — Jessica subdues Stilgar", startPage: 31, endPage: 31, schemaDetails: { scene: "Book II · Chapter 9 — Jessica subdues Stilgar" } },
    { id: "32", number: 32, title: "Book II · Chapter 10 — Cave of Ridges", subtitle: "Book II · Chapter 10 — Cave of Ridges", startPage: 32, endPage: 32, schemaDetails: { scene: "Book II · Chapter 10 — Cave of Ridges" } },
    { id: "33", number: 33, title: "Book II · Chapter 11 — Paul kills Jamis", subtitle: "Book II · Chapter 11 — Paul kills Jamis", startPage: 33, endPage: 33, schemaDetails: { scene: "Book II · Chapter 11 — Paul kills Jamis" } },
    { id: "34", number: 34, title: "Book II · Chapter 12 — Jamis's funeral", subtitle: "Book II · Chapter 12 — Jamis's funeral", startPage: 34, endPage: 34, schemaDetails: { scene: "Book II · Chapter 12 — Jamis's funeral" } },
    { id: "35", number: 35, title: "Book II · Chapter 13 — Feyd's hundredth gladiator", subtitle: "Book II · Chapter 13 — Feyd's hundredth gladiator", startPage: 35, endPage: 35, schemaDetails: { scene: "Book II · Chapter 13 — Feyd's hundredth gladiator" } },
    { id: "36", number: 36, title: "Book II · Chapter 14 — Sietch Tabr", subtitle: "Book II · Chapter 14 — Sietch Tabr", startPage: 36, endPage: 36, schemaDetails: { scene: "Book II · Chapter 14 — Sietch Tabr" } },
    { id: "37", number: 37, title: "Book II · Chapter 15 — Jessica becomes Reverend Mother", subtitle: "Book II · Chapter 15 — Jessica becomes Reverend Mother", startPage: 37, endPage: 37, schemaDetails: { scene: "Book II · Chapter 15 — Jessica becomes Reverend Mother" } },
    { id: "38", number: 38, title: "Book III · Chapter 1 — Feyd's assassination attempt", subtitle: "Book III · Chapter 1 — Feyd's assassination attempt", startPage: 38, endPage: 38, schemaDetails: { scene: "Book III · Chapter 1 — Feyd's assassination attempt" } },
    { id: "39", number: 39, title: "Book III · Chapter 2 — Hawat explains the Emperor's fear", subtitle: "Book III · Chapter 2 — Hawat explains the Emperor's fear", startPage: 39, endPage: 39, schemaDetails: { scene: "Book III · Chapter 2 — Hawat explains the Emperor's fear" } },
    { id: "40", number: 40, title: "Book III · Chapter 3 — Paul prepares to ride the worm", subtitle: "Book III · Chapter 3 — Paul prepares to ride the worm", startPage: 40, endPage: 40, schemaDetails: { scene: "Book III · Chapter 3 — Paul prepares to ride the worm" } },
    { id: "41", number: 41, title: "Book III · Chapter 4 — Jessica and Harah in the south", subtitle: "Book III · Chapter 4 — Jessica and Harah in the south", startPage: 41, endPage: 41, schemaDetails: { scene: "Book III · Chapter 4 — Jessica and Harah in the south" } },
    { id: "42", number: 42, title: "Book III · Chapter 5 — Paul rides the worm", subtitle: "Book III · Chapter 5 — Paul rides the worm", startPage: 42, endPage: 42, schemaDetails: { scene: "Book III · Chapter 5 — Paul rides the worm" } },
    { id: "43", number: 43, title: "Book III · Chapter 6 — Gurney reunited", subtitle: "Book III · Chapter 6 — Gurney reunited", startPage: 43, endPage: 43, schemaDetails: { scene: "Book III · Chapter 6 — Gurney reunited" } },
    { id: "44", number: 44, title: "Book III · Chapter 7 — Paul drinks the Water of Life", subtitle: "Book III · Chapter 7 — Paul drinks the Water of Life", startPage: 44, endPage: 44, schemaDetails: { scene: "Book III · Chapter 7 — Paul drinks the Water of Life" } },
    { id: "45", number: 45, title: "Book III · Chapter 8 — Paul wakes after three weeks", subtitle: "Book III · Chapter 8 — Paul wakes after three weeks", startPage: 45, endPage: 45, schemaDetails: { scene: "Book III · Chapter 8 — Paul wakes after three weeks" } },
    { id: "46", number: 46, title: "Book III · Chapter 9 — The storm attack", subtitle: "Book III · Chapter 9 — The storm attack", startPage: 46, endPage: 46, schemaDetails: { scene: "Book III · Chapter 9 — The storm attack" } },
    { id: "47", number: 47, title: "Book III · Chapter 10 — Alia kills the Baron", subtitle: "Book III · Chapter 10 — Alia kills the Baron", startPage: 47, endPage: 47, schemaDetails: { scene: "Book III · Chapter 10 — Alia kills the Baron" } },
    { id: "48", number: 48, title: "Book III · Chapter 11 — Paul takes the throne", subtitle: "Book III · Chapter 11 — Paul takes the throne", startPage: 48, endPage: 48, schemaDetails: { scene: "Book III · Chapter 11 — Paul takes the throne" } }
  ],
  registers: DUNE_REGISTERS,
};


/**
 * The Shadow of the Torturer (1980), Gene Wolfe.
 * Indexing: chapter.line: page_number = chapter (1-35), line_number = synthetic coordinate spread through the chapter.
 * 210 annotations across 35 chapter units
 * (35 verbatim target phrases, 175 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const SHADOW_OF_THE_TORTURER_REGISTERS: AnalyticalRegister[] = [
  { id: "severian-and-memory", name: "Severian and Memory", category: 'Analytical Register', description: "Severian's claimed eidetic recall, memoir composition, Thecla's memories, recognition and forgetting.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "torturers-and-guilds", name: "Torturers and Guilds", category: 'Analytical Register', description: "Seekers for Truth and Penitence, Matachin Tower, other guilds, castes, Commonwealth offices and the Autarch.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "urth-and-dying-sun", name: "Urth and the Dying Sun", category: 'Analytical Register', description: "Far-future Earth, cooling sun, Nessus and the road north, ruins, relics, engineered life, Abaia and the sea powers.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "archaic-lexicon", name: "Archaic Lexicon", category: 'Analytical Register', description: "Wolfe's translation conceit: fuligin, carnifex, lictor and other real archaic words for undiscovered future concepts.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "religion-and-conciliator", name: "Religion and the Conciliator", category: 'Analytical Register', description: "Conciliator and Claw, Pelerines, Increate, prophecy, relics, New Sun doctrine and embedded sacred tales/play.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "alzabo-and-identity", name: "Alzabo and Identity", category: 'Analytical Register', description: "Alzabo memory transfer, doubles, masks, mirrors, manufactured and composite persons, Jonas, Talos and Baldanders.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "women-of-urth", name: "Women of Urth", category: 'Analytical Register', description: "Thecla, Thea, Dorcas, Agia, Jolenta, Valeria, Pelerines and witches, read against Severian's desiring, guilty gaze.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" },
  { id: "unreliable-narration", name: "Unreliable Narration", category: 'Analytical Register', description: "Omission, emphasis, retrospective pattern-making and self-justification in Severian's memoir; rereading against his account.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" }
];

export const SHADOW_OF_THE_TORTURER: WorkDefinition = {
  id: "shadow-of-the-torturer",
  title: "The Shadow of the Torturer",
  shortTitle: "SOTT",
  author: "Gene Wolfe",
  year: 1980,
  language: 'en',
  description: "Wolfe's Book of the New Sun, volume one: Severian the torturer's apprentice, 35 Roman-numeral titled chapters from Resurrection and Death to Hethor.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1980 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 35,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "SOTT {page}.{line}",
  epubFilename: "shadow-of-the-torturer.epub",
  annotationsPath: "annotations/shadow-of-the-torturer",
  coverColor: "indigo",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1: I · Resurrection and Death", subtitle: "I · Resurrection and Death", startPage: 1, endPage: 1, schemaDetails: { scene: "I · Resurrection and Death" } },
    { id: "2", number: 2, title: "Chapter 2: II · Severian", subtitle: "II · Severian", startPage: 2, endPage: 2, schemaDetails: { scene: "II · Severian" } },
    { id: "3", number: 3, title: "Chapter 3: III · The Autarch's Face", subtitle: "III · The Autarch's Face", startPage: 3, endPage: 3, schemaDetails: { scene: "III · The Autarch's Face" } },
    { id: "4", number: 4, title: "Chapter 4: IV · Triskele", subtitle: "IV · Triskele", startPage: 4, endPage: 4, schemaDetails: { scene: "IV · Triskele" } },
    { id: "5", number: 5, title: "Chapter 5: V · The Picture-Cleaner and Others", subtitle: "V · The Picture-Cleaner and Others", startPage: 5, endPage: 5, schemaDetails: { scene: "V · The Picture-Cleaner and Others" } },
    { id: "6", number: 6, title: "Chapter 6: VI · The Master of the Curators", subtitle: "VI · The Master of the Curators", startPage: 6, endPage: 6, schemaDetails: { scene: "VI · The Master of the Curators" } },
    { id: "7", number: 7, title: "Chapter 7: VII · The Traitress", subtitle: "VII · The Traitress", startPage: 7, endPage: 7, schemaDetails: { scene: "VII · The Traitress" } },
    { id: "8", number: 8, title: "Chapter 8: VIII · The Conversationalist", subtitle: "VIII · The Conversationalist", startPage: 8, endPage: 8, schemaDetails: { scene: "VIII · The Conversationalist" } },
    { id: "9", number: 9, title: "Chapter 9: IX · The House Azure", subtitle: "IX · The House Azure", startPage: 9, endPage: 9, schemaDetails: { scene: "IX · The House Azure" } },
    { id: "10", number: 10, title: "Chapter 10: X · The Last Year", subtitle: "X · The Last Year", startPage: 10, endPage: 10, schemaDetails: { scene: "X · The Last Year" } },
    { id: "11", number: 11, title: "Chapter 11: XI · The Feast", subtitle: "XI · The Feast", startPage: 11, endPage: 11, schemaDetails: { scene: "XI · The Feast" } },
    { id: "12", number: 12, title: "Chapter 12: XII · The Traitor", subtitle: "XII · The Traitor", startPage: 12, endPage: 12, schemaDetails: { scene: "XII · The Traitor" } },
    { id: "13", number: 13, title: "Chapter 13: XIII · The Lictor of Thrax", subtitle: "XIII · The Lictor of Thrax", startPage: 13, endPage: 13, schemaDetails: { scene: "XIII · The Lictor of Thrax" } },
    { id: "14", number: 14, title: "Chapter 14: XIV · Terminus Est", subtitle: "XIV · Terminus Est", startPage: 14, endPage: 14, schemaDetails: { scene: "XIV · Terminus Est" } },
    { id: "15", number: 15, title: "Chapter 15: XV · Baldanders", subtitle: "XV · Baldanders", startPage: 15, endPage: 15, schemaDetails: { scene: "XV · Baldanders" } },
    { id: "16", number: 16, title: "Chapter 16: XVI · The Rag Shop", subtitle: "XVI · The Rag Shop", startPage: 16, endPage: 16, schemaDetails: { scene: "XVI · The Rag Shop" } },
    { id: "17", number: 17, title: "Chapter 17: XVII · The Challenge", subtitle: "XVII · The Challenge", startPage: 17, endPage: 17, schemaDetails: { scene: "XVII · The Challenge" } },
    { id: "18", number: 18, title: "Chapter 18: XVIII · The Destruction of the Altar", subtitle: "XVIII · The Destruction of the Altar", startPage: 18, endPage: 18, schemaDetails: { scene: "XVIII · The Destruction of the Altar" } },
    { id: "19", number: 19, title: "Chapter 19: XIX · The Botanic Gardens", subtitle: "XIX · The Botanic Gardens", startPage: 19, endPage: 19, schemaDetails: { scene: "XIX · The Botanic Gardens" } },
    { id: "20", number: 20, title: "Chapter 20: XX · Father Inire's Mirrors", subtitle: "XX · Father Inire's Mirrors", startPage: 20, endPage: 20, schemaDetails: { scene: "XX · Father Inire's Mirrors" } },
    { id: "21", number: 21, title: "Chapter 21: XXI · The Hut in the Jungle", subtitle: "XXI · The Hut in the Jungle", startPage: 21, endPage: 21, schemaDetails: { scene: "XXI · The Hut in the Jungle" } },
    { id: "22", number: 22, title: "Chapter 22: XXII · Dorcas", subtitle: "XXII · Dorcas", startPage: 22, endPage: 22, schemaDetails: { scene: "XXII · Dorcas" } },
    { id: "23", number: 23, title: "Chapter 23: XXIII · Hildegrin", subtitle: "XXIII · Hildegrin", startPage: 23, endPage: 23, schemaDetails: { scene: "XXIII · Hildegrin" } },
    { id: "24", number: 24, title: "Chapter 24: XXIV · The Flower of Dissolution", subtitle: "XXIV · The Flower of Dissolution", startPage: 24, endPage: 24, schemaDetails: { scene: "XXIV · The Flower of Dissolution" } },
    { id: "25", number: 25, title: "Chapter 25: XXV · The Inn of Lost Loves", subtitle: "XXV · The Inn of Lost Loves", startPage: 25, endPage: 25, schemaDetails: { scene: "XXV · The Inn of Lost Loves" } },
    { id: "26", number: 26, title: "Chapter 26: XXVI · Sennet", subtitle: "XXVI · Sennet", startPage: 26, endPage: 26, schemaDetails: { scene: "XXVI · Sennet" } },
    { id: "27", number: 27, title: "Chapter 27: XXVII · Is He Dead?", subtitle: "XXVII · Is He Dead?", startPage: 27, endPage: 27, schemaDetails: { scene: "XXVII · Is He Dead?" } },
    { id: "28", number: 28, title: "Chapter 28: XXVIII · Carnifex", subtitle: "XXVIII · Carnifex", startPage: 28, endPage: 28, schemaDetails: { scene: "XXVIII · Carnifex" } },
    { id: "29", number: 29, title: "Chapter 29: XXIX · Agilus", subtitle: "XXIX · Agilus", startPage: 29, endPage: 29, schemaDetails: { scene: "XXIX · Agilus" } },
    { id: "30", number: 30, title: "Chapter 30: XXX · Night", subtitle: "XXX · Night", startPage: 30, endPage: 30, schemaDetails: { scene: "XXX · Night" } },
    { id: "31", number: 31, title: "Chapter 31: XXXI · The Shadow of the Torturer", subtitle: "XXXI · The Shadow of the Torturer", startPage: 31, endPage: 31, schemaDetails: { scene: "XXXI · The Shadow of the Torturer" } },
    { id: "32", number: 32, title: "Chapter 32: XXXII · The Play", subtitle: "XXXII · The Play", startPage: 32, endPage: 32, schemaDetails: { scene: "XXXII · The Play" } },
    { id: "33", number: 33, title: "Chapter 33: XXXIII · Five Legs", subtitle: "XXXIII · Five Legs", startPage: 33, endPage: 33, schemaDetails: { scene: "XXXIII · Five Legs" } },
    { id: "34", number: 34, title: "Chapter 34: XXXIV · Morning", subtitle: "XXXIV · Morning", startPage: 34, endPage: 34, schemaDetails: { scene: "XXXIV · Morning" } },
    { id: "35", number: 35, title: "Chapter 35: XXXV · Hethor", subtitle: "XXXV · Hethor", startPage: 35, endPage: 35, schemaDetails: { scene: "XXXV · Hethor" } }
  ],
  registers: SHADOW_OF_THE_TORTURER_REGISTERS,
};


/**
 * The Claw of the Conciliator (1981), Gene Wolfe.
 * Indexing: chapter.line: page_number = chapter (1-31), line_number = synthetic coordinate spread through the chapter.
 * 186 annotations across 31 chapter units
 * (31 verbatim target phrases, 155 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const CLAW_OF_THE_CONCILIATOR_REGISTERS: AnalyticalRegister[] = [
  { id: "severian-and-memory", name: "Severian and Memory", category: 'Analytical Register', description: "Severian's claimed eidetic recall, memoir composition, Thecla's memories, recognition and forgetting.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "torturers-and-guilds", name: "Torturers and Guilds", category: 'Analytical Register', description: "Seekers for Truth and Penitence, Matachin Tower, other guilds, castes, Commonwealth offices and the Autarch.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "urth-and-dying-sun", name: "Urth and the Dying Sun", category: 'Analytical Register', description: "Far-future Earth, cooling sun, Nessus and the road north, ruins, relics, engineered life, Abaia and the sea powers.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "archaic-lexicon", name: "Archaic Lexicon", category: 'Analytical Register', description: "Wolfe's translation conceit: fuligin, carnifex, lictor and other real archaic words for undiscovered future concepts.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "religion-and-conciliator", name: "Religion and the Conciliator", category: 'Analytical Register', description: "Conciliator and Claw, Pelerines, Increate, prophecy, relics, New Sun doctrine and embedded sacred tales/play.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "alzabo-and-identity", name: "Alzabo and Identity", category: 'Analytical Register', description: "Alzabo memory transfer, doubles, masks, mirrors, manufactured and composite persons, Jonas, Talos and Baldanders.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" },
  { id: "women-of-urth", name: "Women of Urth", category: 'Analytical Register', description: "Thecla, Thea, Dorcas, Agia, Jolenta, Valeria, Pelerines and witches, read against Severian's desiring, guilty gaze.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" },
  { id: "unreliable-narration", name: "Unreliable Narration", category: 'Analytical Register', description: "Omission, emphasis, retrospective pattern-making and self-justification in Severian's memoir; rereading against his account.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" }
];

export const CLAW_OF_THE_CONCILIATOR: WorkDefinition = {
  id: "claw-of-the-conciliator",
  title: "The Claw of the Conciliator",
  shortTitle: "COTC",
  author: "Gene Wolfe",
  year: 1981,
  language: 'en',
  description: "Wolfe's Book of the New Sun, volume two: 31 Roman-numeral titled chapters, the alzabo, Dr. Talos's play, and the Claw's blue light.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1981 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 31,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "COTC {page}.{line}",
  epubFilename: "claw-of-the-conciliator.epub",
  annotationsPath: "annotations/claw-of-the-conciliator",
  coverColor: "emerald",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1: I · The Village of Saltus", subtitle: "I · The Village of Saltus", startPage: 1, endPage: 1, schemaDetails: { scene: "I · The Village of Saltus" } },
    { id: "2", number: 2, title: "Chapter 2: II · The Man in the Dark", subtitle: "II · The Man in the Dark", startPage: 2, endPage: 2, schemaDetails: { scene: "II · The Man in the Dark" } },
    { id: "3", number: 3, title: "Chapter 3: III · The Showman's Tent", subtitle: "III · The Showman's Tent", startPage: 3, endPage: 3, schemaDetails: { scene: "III · The Showman's Tent" } },
    { id: "4", number: 4, title: "Chapter 4: IV · The Bouquet", subtitle: "IV · The Bouquet", startPage: 4, endPage: 4, schemaDetails: { scene: "IV · The Bouquet" } },
    { id: "5", number: 5, title: "Chapter 5: V · The Bourne", subtitle: "V · The Bourne", startPage: 5, endPage: 5, schemaDetails: { scene: "V · The Bourne" } },
    { id: "6", number: 6, title: "Chapter 6: VI · Blue Light", subtitle: "VI · Blue Light", startPage: 6, endPage: 6, schemaDetails: { scene: "VI · Blue Light" } },
    { id: "7", number: 7, title: "Chapter 7: VII · The Assassins", subtitle: "VII · The Assassins", startPage: 7, endPage: 7, schemaDetails: { scene: "VII · The Assassins" } },
    { id: "8", number: 8, title: "Chapter 8: VIII · The Cultellarii", subtitle: "VIII · The Cultellarii", startPage: 8, endPage: 8, schemaDetails: { scene: "VIII · The Cultellarii" } },
    { id: "9", number: 9, title: "Chapter 9: IX · The Liege of Leaves", subtitle: "IX · The Liege of Leaves", startPage: 9, endPage: 9, schemaDetails: { scene: "IX · The Liege of Leaves" } },
    { id: "10", number: 10, title: "Chapter 10: X · Thea", subtitle: "X · Thea", startPage: 10, endPage: 10, schemaDetails: { scene: "X · Thea" } },
    { id: "11", number: 11, title: "Chapter 11: XI · Thecla", subtitle: "XI · Thecla", startPage: 11, endPage: 11, schemaDetails: { scene: "XI · Thecla" } },
    { id: "12", number: 12, title: "Chapter 12: XII · The Notules", subtitle: "XII · The Notules", startPage: 12, endPage: 12, schemaDetails: { scene: "XII · The Notules" } },
    { id: "13", number: 13, title: "Chapter 13: XIII · The Claw of the Conciliator", subtitle: "XIII · The Claw of the Conciliator", startPage: 13, endPage: 13, schemaDetails: { scene: "XIII · The Claw of the Conciliator" } },
    { id: "14", number: 14, title: "Chapter 14: XIV · The Antechamber", subtitle: "XIV · The Antechamber", startPage: 14, endPage: 14, schemaDetails: { scene: "XIV · The Antechamber" } },
    { id: "15", number: 15, title: "Chapter 15: XV · Fool's Fire", subtitle: "XV · Fool's Fire", startPage: 15, endPage: 15, schemaDetails: { scene: "XV · Fool's Fire" } },
    { id: "16", number: 16, title: "Chapter 16: XVI · Jonas", subtitle: "XVI · Jonas", startPage: 16, endPage: 16, schemaDetails: { scene: "XVI · Jonas" } },
    { id: "17", number: 17, title: "Chapter 17: XVII · The Tale of the Student and His Son", subtitle: "XVII · The Tale of the Student and His Son", startPage: 17, endPage: 17, schemaDetails: { scene: "XVII · The Tale of the Student and His Son" } },
    { id: "18", number: 18, title: "Chapter 18: XVIII · Mirrors", subtitle: "XVIII · Mirrors", startPage: 18, endPage: 18, schemaDetails: { scene: "XVIII · Mirrors" } },
    { id: "19", number: 19, title: "Chapter 19: XIX · Closets", subtitle: "XIX · Closets", startPage: 19, endPage: 19, schemaDetails: { scene: "XIX · Closets" } },
    { id: "20", number: 20, title: "Chapter 20: XX · Pictures", subtitle: "XX · Pictures", startPage: 20, endPage: 20, schemaDetails: { scene: "XX · Pictures" } },
    { id: "21", number: 21, title: "Chapter 21: XXI · Hydromancy", subtitle: "XXI · Hydromancy", startPage: 21, endPage: 21, schemaDetails: { scene: "XXI · Hydromancy" } },
    { id: "22", number: 22, title: "Chapter 22: XXII · Personifications", subtitle: "XXII · Personifications", startPage: 22, endPage: 22, schemaDetails: { scene: "XXII · Personifications" } },
    { id: "23", number: 23, title: "Chapter 23: XXIII · Jolenta", subtitle: "XXIII · Jolenta", startPage: 23, endPage: 23, schemaDetails: { scene: "XXIII · Jolenta" } },
    { id: "24", number: 24, title: "Chapter 24: XXIV · Dr. Talos's Play: Eschatology and Genesis", subtitle: "XXIV · Dr. Talos's Play: Eschatology and Genesis", startPage: 24, endPage: 24, schemaDetails: { scene: "XXIV · Dr. Talos's Play: Eschatology and Genesis" } },
    { id: "25", number: 25, title: "Chapter 25: XXV · The Attack on the Hierodules", subtitle: "XXV · The Attack on the Hierodules", startPage: 25, endPage: 25, schemaDetails: { scene: "XXV · The Attack on the Hierodules" } },
    { id: "26", number: 26, title: "Chapter 26: XXVI · Parting", subtitle: "XXVI · Parting", startPage: 26, endPage: 26, schemaDetails: { scene: "XXVI · Parting" } },
    { id: "27", number: 27, title: "Chapter 27: XXVII · Toward Thrax", subtitle: "XXVII · Toward Thrax", startPage: 27, endPage: 27, schemaDetails: { scene: "XXVII · Toward Thrax" } },
    { id: "28", number: 28, title: "Chapter 28: XXVIII · The Odalisque of Abaia", subtitle: "XXVIII · The Odalisque of Abaia", startPage: 28, endPage: 28, schemaDetails: { scene: "XXVIII · The Odalisque of Abaia" } },
    { id: "29", number: 29, title: "Chapter 29: XXIX · The Herdsmen", subtitle: "XXIX · The Herdsmen", startPage: 29, endPage: 29, schemaDetails: { scene: "XXIX · The Herdsmen" } },
    { id: "30", number: 30, title: "Chapter 30: XXX · The Badger Again", subtitle: "XXX · The Badger Again", startPage: 30, endPage: 30, schemaDetails: { scene: "XXX · The Badger Again" } },
    { id: "31", number: 31, title: "Chapter 31: XXXI · The Cleansing", subtitle: "XXXI · The Cleansing", startPage: 31, endPage: 31, schemaDetails: { scene: "XXXI · The Cleansing" } }
  ],
  registers: CLAW_OF_THE_CONCILIATOR_REGISTERS,
};


/**
 * The Sword of the Lictor (1982), Gene Wolfe.
 * Indexing: chapter.line: page_number = chapter (1-38), line_number = synthetic coordinate spread through the chapter.
 * 228 annotations across 38 chapter units
 * (45 verbatim target phrases, 183 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const SWORD_OF_THE_LICTOR_REGISTERS: AnalyticalRegister[] = [
  { id: "severian-and-memory", name: "Severian and Memory", category: 'Analytical Register', description: "The narrator's claimed perfect recall, his formation, griefs, and growth from exiled torturer toward Autarch.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "torturers-and-guilds", name: "Torturers and Guilds", category: 'Analytical Register', description: "The Seekers for Truth and Penitence, the guilds and offices of Nessus and the Commonwealth, discipline and disobedience.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "urth-and-dying-sun", name: "Urth and the Dying Sun", category: 'Analytical Register', description: "The far-future earth under a failing sun: landscape, ruins, war, ice to come, and the promised New Sun.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "archaic-lexicon", name: "Archaic Lexicon", category: 'Analytical Register', description: "Wolfe's rescued vocabulary and the translation conceit: obsolete words for far-future things, names from saints and stars.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "religion-and-conciliator", name: "Religion and the Conciliator", category: 'Analytical Register', description: "The Conciliator, the Claw, the Pelerines, the Increate, miracles and their uncertain mechanisms.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" },
  { id: "alzabo-and-identity", name: "Alzabo and Identity", category: 'Analytical Register', description: "Memory transfer, composite selves, Thecla within Severian, doubles, masks, and the Autarch's hundreds of minds.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" },
  { id: "women-of-urth", name: "Women of Urth", category: 'Analytical Register', description: "Dorcas, Cyriaca, Casdoe, Agia, Foila, the Pelerines, Valeria: desire, kinship, judgment, and direction of the plot.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" },
  { id: "unreliable-narration", name: "Unreliable Narration", category: 'Analytical Register', description: "Selection, framing, and retrospective knowledge in Severian's memoir; embedded tales and what the telling conceals.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" }
];

export const SWORD_OF_THE_LICTOR: WorkDefinition = {
  id: "sword-of-the-lictor",
  title: "The Sword of the Lictor",
  shortTitle: "SOTL",
  author: "Gene Wolfe",
  year: 1982,
  language: 'en',
  description: "Wolfe's Book of the New Sun, volume three: 38 titled chapters through the mountains to Typhon, the alzabo, and the sword Terminus Est.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1982 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 38,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "SOTL {page}.{line}",
  epubFilename: "sword-of-the-lictor.epub",
  annotationsPath: "annotations/sword-of-the-lictor",
  coverColor: "cyan",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1: Master of the House of Chains", subtitle: "Master of the House of Chains", startPage: 1, endPage: 1, schemaDetails: { scene: "Master of the House of Chains" } },
    { id: "2", number: 2, title: "Chapter 2: Upon the Cataract", subtitle: "Upon the Cataract", startPage: 2, endPage: 2, schemaDetails: { scene: "Upon the Cataract" } },
    { id: "3", number: 3, title: "Chapter 3: Outside the Jacal", subtitle: "Outside the Jacal", startPage: 3, endPage: 3, schemaDetails: { scene: "Outside the Jacal" } },
    { id: "4", number: 4, title: "Chapter 4: In the Bartizan of the Vincula", subtitle: "In the Bartizan of the Vincula", startPage: 4, endPage: 4, schemaDetails: { scene: "In the Bartizan of the Vincula" } },
    { id: "5", number: 5, title: "Chapter 5: Cyriaca", subtitle: "Cyriaca", startPage: 5, endPage: 5, schemaDetails: { scene: "Cyriaca" } },
    { id: "6", number: 6, title: "Chapter 6: The Library of the Citadel", subtitle: "The Library of the Citadel", startPage: 6, endPage: 6, schemaDetails: { scene: "The Library of the Citadel" } },
    { id: "7", number: 7, title: "Chapter 7: Attractions", subtitle: "Attractions", startPage: 7, endPage: 7, schemaDetails: { scene: "Attractions" } },
    { id: "8", number: 8, title: "Chapter 8: Upon the Cliff", subtitle: "Upon the Cliff", startPage: 8, endPage: 8, schemaDetails: { scene: "Upon the Cliff" } },
    { id: "9", number: 9, title: "Chapter 9: The Salamander", subtitle: "The Salamander", startPage: 9, endPage: 9, schemaDetails: { scene: "The Salamander" } },
    { id: "10", number: 10, title: "Chapter 10: Lead", subtitle: "Lead", startPage: 10, endPage: 10, schemaDetails: { scene: "Lead" } },
    { id: "11", number: 11, title: "Chapter 11: The Hand of the Past", subtitle: "The Hand of the Past", startPage: 11, endPage: 11, schemaDetails: { scene: "The Hand of the Past" } },
    { id: "12", number: 12, title: "Chapter 12: Following the Flood", subtitle: "Following the Flood", startPage: 12, endPage: 12, schemaDetails: { scene: "Following the Flood" } },
    { id: "13", number: 13, title: "Chapter 13: Into the Mountains", subtitle: "Into the Mountains", startPage: 13, endPage: 13, schemaDetails: { scene: "Into the Mountains" } },
    { id: "14", number: 14, title: "Chapter 14: The Widow's House", subtitle: "The Widow's House", startPage: 14, endPage: 14, schemaDetails: { scene: "The Widow's House" } },
    { id: "15", number: 15, title: "Chapter 15: He Is Ahead of You!", subtitle: "He Is Ahead of You!", startPage: 15, endPage: 15, schemaDetails: { scene: "He Is Ahead of You!" } },
    { id: "16", number: 16, title: "Chapter 16: The Alzabo", subtitle: "The Alzabo", startPage: 16, endPage: 16, schemaDetails: { scene: "The Alzabo" } },
    { id: "17", number: 17, title: "Chapter 17: The Sword of the Lictor", subtitle: "The Sword of the Lictor", startPage: 17, endPage: 17, schemaDetails: { scene: "The Sword of the Lictor" } },
    { id: "18", number: 18, title: "Chapter 18: Severian and Severian", subtitle: "Severian and Severian", startPage: 18, endPage: 18, schemaDetails: { scene: "Severian and Severian" } },
    { id: "19", number: 19, title: "Chapter 19: The Tale of the Boy Called Frog", subtitle: "The Tale of the Boy Called Frog", startPage: 19, endPage: 19, schemaDetails: { scene: "The Tale of the Boy Called Frog" } },
    { id: "20", number: 20, title: "Chapter 20: The Circle of the Sorcerers", subtitle: "The Circle of the Sorcerers", startPage: 20, endPage: 20, schemaDetails: { scene: "The Circle of the Sorcerers" } },
    { id: "21", number: 21, title: "Chapter 21: The Duel of Magic", subtitle: "The Duel of Magic", startPage: 21, endPage: 21, schemaDetails: { scene: "The Duel of Magic" } },
    { id: "22", number: 22, title: "Chapter 22: The Skirts of the Mountain", subtitle: "The Skirts of the Mountain", startPage: 22, endPage: 22, schemaDetails: { scene: "The Skirts of the Mountain" } },
    { id: "23", number: 23, title: "Chapter 23: The Cursed Town", subtitle: "The Cursed Town", startPage: 23, endPage: 23, schemaDetails: { scene: "The Cursed Town" } },
    { id: "24", number: 24, title: "Chapter 24: The Corpse", subtitle: "The Corpse", startPage: 24, endPage: 24, schemaDetails: { scene: "The Corpse" } },
    { id: "25", number: 25, title: "Chapter 25: Typhon and Piaton", subtitle: "Typhon and Piaton", startPage: 25, endPage: 25, schemaDetails: { scene: "Typhon and Piaton" } },
    { id: "26", number: 26, title: "Chapter 26: The Eyes of the World", subtitle: "The Eyes of the World", startPage: 26, endPage: 26, schemaDetails: { scene: "The Eyes of the World" } },
    { id: "27", number: 27, title: "Chapter 27: On High Paths", subtitle: "On High Paths", startPage: 27, endPage: 27, schemaDetails: { scene: "On High Paths" } },
    { id: "28", number: 28, title: "Chapter 28: The Hetman's Dinner", subtitle: "The Hetman's Dinner", startPage: 28, endPage: 28, schemaDetails: { scene: "The Hetman's Dinner" } },
    { id: "29", number: 29, title: "Chapter 29: The Hetman's Boat", subtitle: "The Hetman's Boat", startPage: 29, endPage: 29, schemaDetails: { scene: "The Hetman's Boat" } },
    { id: "30", number: 30, title: "Chapter 30: Natrium", subtitle: "Natrium", startPage: 30, endPage: 30, schemaDetails: { scene: "Natrium" } },
    { id: "31", number: 31, title: "Chapter 31: The People of the Lake", subtitle: "The People of the Lake", startPage: 31, endPage: 31, schemaDetails: { scene: "The People of the Lake" } },
    { id: "32", number: 32, title: "Chapter 32: To the Castle", subtitle: "To the Castle", startPage: 32, endPage: 32, schemaDetails: { scene: "To the Castle" } },
    { id: "33", number: 33, title: "Chapter 33: Ossipago, Barbatus, and Famulimus", subtitle: "Ossipago, Barbatus, and Famulimus", startPage: 33, endPage: 33, schemaDetails: { scene: "Ossipago, Barbatus, and Famulimus" } },
    { id: "34", number: 34, title: "Chapter 34: Masks", subtitle: "Masks", startPage: 34, endPage: 34, schemaDetails: { scene: "Masks" } },
    { id: "35", number: 35, title: "Chapter 35: The Signal", subtitle: "The Signal", startPage: 35, endPage: 35, schemaDetails: { scene: "The Signal" } },
    { id: "36", number: 36, title: "Chapter 36: The Fight in the Bailey", subtitle: "The Fight in the Bailey", startPage: 36, endPage: 36, schemaDetails: { scene: "The Fight in the Bailey" } },
    { id: "37", number: 37, title: "Chapter 37: Terminus Est", subtitle: "Terminus Est", startPage: 37, endPage: 37, schemaDetails: { scene: "Terminus Est" } },
    { id: "38", number: 38, title: "Chapter 38: The Claw", subtitle: "The Claw", startPage: 38, endPage: 38, schemaDetails: { scene: "The Claw" } }
  ],
  registers: SWORD_OF_THE_LICTOR_REGISTERS,
};


/**
 * The Citadel of the Autarch (1983), Gene Wolfe.
 * Indexing: chapter.line: page_number = chapter (1-38), line_number = synthetic coordinate spread through the chapter.
 * 228 annotations across 38 chapter units
 * (50 verbatim target phrases, 178 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const CITADEL_OF_THE_AUTARCH_REGISTERS: AnalyticalRegister[] = [
  { id: "severian-and-memory", name: "Severian and Memory", category: 'Analytical Register', description: "The narrator's claimed perfect recall, his formation, griefs, and growth from exiled torturer toward Autarch.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "torturers-and-guilds", name: "Torturers and Guilds", category: 'Analytical Register', description: "The Seekers for Truth and Penitence, the guilds and offices of Nessus and the Commonwealth, discipline and disobedience.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "urth-and-dying-sun", name: "Urth and the Dying Sun", category: 'Analytical Register', description: "The far-future earth under a failing sun: landscape, ruins, war, ice to come, and the promised New Sun.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "archaic-lexicon", name: "Archaic Lexicon", category: 'Analytical Register', description: "Wolfe's rescued vocabulary and the translation conceit: obsolete words for far-future things, names from saints and stars.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" },
  { id: "religion-and-conciliator", name: "Religion and the Conciliator", category: 'Analytical Register', description: "The Conciliator, the Claw, the Pelerines, the Increate, miracles and their uncertain mechanisms.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" },
  { id: "alzabo-and-identity", name: "Alzabo and Identity", category: 'Analytical Register', description: "Memory transfer, composite selves, Thecla within Severian, doubles, masks, and the Autarch's hundreds of minds.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" },
  { id: "women-of-urth", name: "Women of Urth", category: 'Analytical Register', description: "Dorcas, Cyriaca, Casdoe, Agia, Foila, the Pelerines, Valeria: desire, kinship, judgment, and direction of the plot.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" },
  { id: "unreliable-narration", name: "Unreliable Narration", category: 'Analytical Register', description: "Selection, framing, and retrospective knowledge in Severian's memoir; embedded tales and what the telling conceals.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" }
];

export const CITADEL_OF_THE_AUTARCH: WorkDefinition = {
  id: "citadel-of-the-autarch",
  title: "The Citadel of the Autarch",
  shortTitle: "COTA",
  author: "Gene Wolfe",
  year: 1983,
  language: 'en',
  description: "Wolfe's Book of the New Sun, volume four: 38 titled chapters from the lazaret and the war to the Autarch's throne and resurrection. The later coda The Urth of the New Sun is out of scope.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1983 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 38,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "COTA {page}.{line}",
  epubFilename: "citadel-of-the-autarch.epub",
  annotationsPath: "annotations/citadel-of-the-autarch",
  coverColor: "rose",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1: The Dead Soldier", subtitle: "The Dead Soldier", startPage: 1, endPage: 1, schemaDetails: { scene: "The Dead Soldier" } },
    { id: "2", number: 2, title: "Chapter 2: The Living Soldier", subtitle: "The Living Soldier", startPage: 2, endPage: 2, schemaDetails: { scene: "The Living Soldier" } },
    { id: "3", number: 3, title: "Chapter 3: Through Dust", subtitle: "Through Dust", startPage: 3, endPage: 3, schemaDetails: { scene: "Through Dust" } },
    { id: "4", number: 4, title: "Chapter 4: Fever", subtitle: "Fever", startPage: 4, endPage: 4, schemaDetails: { scene: "Fever" } },
    { id: "5", number: 5, title: "Chapter 5: The Lazaret", subtitle: "The Lazaret", startPage: 5, endPage: 5, schemaDetails: { scene: "The Lazaret" } },
    { id: "6", number: 6, title: "Chapter 6: Miles, Foila, Melito, and Hallvard", subtitle: "Miles, Foila, Melito, and Hallvard", startPage: 6, endPage: 6, schemaDetails: { scene: "Miles, Foila, Melito, and Hallvard" } },
    { id: "7", number: 7, title: "Chapter 7: Hallvard's Story—The Two Sealers", subtitle: "Hallvard's Story—The Two Sealers", startPage: 7, endPage: 7, schemaDetails: { scene: "Hallvard's Story—The Two Sealers" } },
    { id: "8", number: 8, title: "Chapter 8: The Pelerine", subtitle: "The Pelerine", startPage: 8, endPage: 8, schemaDetails: { scene: "The Pelerine" } },
    { id: "9", number: 9, title: "Chapter 9: Melito's Story—The Cock, the Angel, and the Eagle", subtitle: "Melito's Story—The Cock, the Angel, and the Eagle", startPage: 9, endPage: 9, schemaDetails: { scene: "Melito's Story—The Cock, the Angel, and the Eagle" } },
    { id: "10", number: 10, title: "Chapter 10: Ava", subtitle: "Ava", startPage: 10, endPage: 10, schemaDetails: { scene: "Ava" } },
    { id: "11", number: 11, title: "Chapter 11: Loyal to the Group of Seventeen's Story—The Just Man", subtitle: "Loyal to the Group of Seventeen's Story—The Just Man", startPage: 11, endPage: 11, schemaDetails: { scene: "Loyal to the Group of Seventeen's Story—The Just Man" } },
    { id: "12", number: 12, title: "Chapter 12: Winnoc", subtitle: "Winnoc", startPage: 12, endPage: 12, schemaDetails: { scene: "Winnoc" } },
    { id: "13", number: 13, title: "Chapter 13: Foila's Story—The Armiger's Daughter", subtitle: "Foila's Story—The Armiger's Daughter", startPage: 13, endPage: 13, schemaDetails: { scene: "Foila's Story—The Armiger's Daughter" } },
    { id: "14", number: 14, title: "Chapter 14: Mannea", subtitle: "Mannea", startPage: 14, endPage: 14, schemaDetails: { scene: "Mannea" } },
    { id: "15", number: 15, title: "Chapter 15: The Last House", subtitle: "The Last House", startPage: 15, endPage: 15, schemaDetails: { scene: "The Last House" } },
    { id: "16", number: 16, title: "Chapter 16: The Anchorite", subtitle: "The Anchorite", startPage: 16, endPage: 16, schemaDetails: { scene: "The Anchorite" } },
    { id: "17", number: 17, title: "Chapter 17: Ragnarok—The Final Winter", subtitle: "Ragnarok—The Final Winter", startPage: 17, endPage: 17, schemaDetails: { scene: "Ragnarok—The Final Winter" } },
    { id: "18", number: 18, title: "Chapter 18: Foila's Request", subtitle: "Foila's Request", startPage: 18, endPage: 18, schemaDetails: { scene: "Foila's Request" } },
    { id: "19", number: 19, title: "Chapter 19: Guasacht", subtitle: "Guasacht", startPage: 19, endPage: 19, schemaDetails: { scene: "Guasacht" } },
    { id: "20", number: 20, title: "Chapter 20: Patrol", subtitle: "Patrol", startPage: 20, endPage: 20, schemaDetails: { scene: "Patrol" } },
    { id: "21", number: 21, title: "Chapter 21: Deployment", subtitle: "Deployment", startPage: 21, endPage: 21, schemaDetails: { scene: "Deployment" } },
    { id: "22", number: 22, title: "Chapter 22: Battle", subtitle: "Battle", startPage: 22, endPage: 22, schemaDetails: { scene: "Battle" } },
    { id: "23", number: 23, title: "Chapter 23: The Pelagic Argosy Sights Land", subtitle: "The Pelagic Argosy Sights Land", startPage: 23, endPage: 23, schemaDetails: { scene: "The Pelagic Argosy Sights Land" } },
    { id: "24", number: 24, title: "Chapter 24: The Flier", subtitle: "The Flier", startPage: 24, endPage: 24, schemaDetails: { scene: "The Flier" } },
    { id: "25", number: 25, title: "Chapter 25: The Mercy of Agia", subtitle: "The Mercy of Agia", startPage: 25, endPage: 25, schemaDetails: { scene: "The Mercy of Agia" } },
    { id: "26", number: 26, title: "Chapter 26: Above the Jungle", subtitle: "Above the Jungle", startPage: 26, endPage: 26, schemaDetails: { scene: "Above the Jungle" } },
    { id: "27", number: 27, title: "Chapter 27: Before Vodalus", subtitle: "Before Vodalus", startPage: 27, endPage: 27, schemaDetails: { scene: "Before Vodalus" } },
    { id: "28", number: 28, title: "Chapter 28: On the March", subtitle: "On the March", startPage: 28, endPage: 28, schemaDetails: { scene: "On the March" } },
    { id: "29", number: 29, title: "Chapter 29: Autarch of the Commonwealth", subtitle: "Autarch of the Commonwealth", startPage: 29, endPage: 29, schemaDetails: { scene: "Autarch of the Commonwealth" } },
    { id: "30", number: 30, title: "Chapter 30: The Corridors of Time", subtitle: "The Corridors of Time", startPage: 30, endPage: 30, schemaDetails: { scene: "The Corridors of Time" } },
    { id: "31", number: 31, title: "Chapter 31: The Sand Garden", subtitle: "The Sand Garden", startPage: 31, endPage: 31, schemaDetails: { scene: "The Sand Garden" } },
    { id: "32", number: 32, title: "Chapter 32: The Samru", subtitle: "The Samru", startPage: 32, endPage: 32, schemaDetails: { scene: "The Samru" } },
    { id: "33", number: 33, title: "Chapter 33: The Citadel of the Autarch", subtitle: "The Citadel of the Autarch", startPage: 33, endPage: 33, schemaDetails: { scene: "The Citadel of the Autarch" } },
    { id: "34", number: 34, title: "Chapter 34: The Key to the Universe", subtitle: "The Key to the Universe", startPage: 34, endPage: 34, schemaDetails: { scene: "The Key to the Universe" } },
    { id: "35", number: 35, title: "Chapter 35: Father Inire's Letter", subtitle: "Father Inire's Letter", startPage: 35, endPage: 35, schemaDetails: { scene: "Father Inire's Letter" } },
    { id: "36", number: 36, title: "Chapter 36: Of Bad Gold and Burning", subtitle: "Of Bad Gold and Burning", startPage: 36, endPage: 36, schemaDetails: { scene: "Of Bad Gold and Burning" } },
    { id: "37", number: 37, title: "Chapter 37: Across the River Again", subtitle: "Across the River Again", startPage: 37, endPage: 37, schemaDetails: { scene: "Across the River Again" } },
    { id: "38", number: 38, title: "Chapter 38: Resurrection", subtitle: "Resurrection", startPage: 38, endPage: 38, schemaDetails: { scene: "Resurrection" } }
  ],
  registers: CITADEL_OF_THE_AUTARCH_REGISTERS,
};


/**
 * A Canticle for Leibowitz (1959), Walter M. Miller Jr..
 * Indexing: chapter.line: page_number = chapter (1-30 continuous across Fiat Homo / Fiat Lux / Fiat Voluntas Tua), line_number = synthetic coordinate. Chapters are numbered (spelled out in many editions) and untitled.
 * 180 annotations across 30 chapter units
 * (9 verbatim target phrases, 171 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const CANTICLE_FOR_LEIBOWITZ_REGISTERS: AnalyticalRegister[] = [
  { id: "abbey-and-order", name: "Abbey and Order", category: 'Analytical Register', description: "The Albertian Order of Leibowitz, abbots Arkos/Paulo/Zerchi, monastic rule, obedience, canonization process, New Rome.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "memorabilia-and-texts", name: "Memorabilia and Texts", category: 'Analytical Register', description: "Bookleggers, the blueprint and its illumination, chained library, copying, preservation without understanding.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "latin-and-liturgy", name: "Latin and Liturgy", category: 'Analytical Register', description: "Vulgate and liturgical Latin tags, chant, sacraments, feast calendar, part titles as Genesis/Gethsemane echoes.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" },
  { id: "science-and-faith", name: "Science and Faith", category: 'Analytical Register', description: "Taddeo vs Paulo, Kornhoer's lamp, custody vs inquiry, euthanasia dispute, knowledge joined to moral restraint.", color: "teal", badgeClass: "bg-teal-950/60 text-teal-300 border-teal-500/40", icon: "Bridge" },
  { id: "cycles-of-history", name: "Cycles of History", category: 'Analytical Register', description: "Three parts six centuries apart, renaissance and relapse, feudalism/empire/starflight as rhyming ages.", color: "pink", badgeClass: "bg-pink-950/60 text-pink-300 border-pink-500/40", icon: "Star" },
  { id: "nuclear-war-and-fallout", name: "Nuclear War and Fallout", category: 'Analytical Register', description: "Flame Deluge, Great Simplification, deterrence, fallout isotopes, second exchange and exodus.", color: "orange", badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/40", icon: "Layers" },
  { id: "wandering-jew-figure", name: "Wandering Jew Figure", category: 'Analytical Register', description: "The pilgrim/Benjamin Eleazar/Lazarus witness across eighteen centuries, Shema, scapegoat warnings.", color: "blue", badgeClass: "bg-blue-950/60 text-blue-300 border-blue-500/40", icon: "Compass" },
  { id: "mutation-and-pope-children", name: "Mutation and Pope's Children", category: 'Analytical Register', description: "Misborn, Dei imago doctrine, Mrs Grales and Rachel, personhood beyond normality.", color: "slate", badgeClass: "bg-slate-950/60 text-slate-300 border-slate-500/40", icon: "Anchor" }
];

export const CANTICLE_FOR_LEIBOWITZ: WorkDefinition = {
  id: "canticle-for-leibowitz",
  title: "A Canticle for Leibowitz",
  shortTitle: "CFL",
  author: "Walter M. Miller Jr.",
  year: 1959,
  language: 'en',
  description: "Miller's post-nuclear abbey chronicle in three parts — Fiat Homo (ch. 1-11), Fiat Lux (12-23), Fiat Voluntas Tua (24-30) — 30 numbered, untitled chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1959 Walter M. Miller Jr.. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 30,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "CFL {page}.{line}",
  epubFilename: "canticle-for-leibowitz.epub",
  annotationsPath: "annotations/canticle-for-leibowitz",
  coverColor: "red",
  divisions: [
    { id: "1", number: 1, title: "Fiat Homo · Chapter 1", subtitle: "Fiat Homo · Chapter 1", startPage: 1, endPage: 1, schemaDetails: { scene: "Fiat Homo · Chapter 1" } },
    { id: "2", number: 2, title: "Fiat Homo · Chapter 2", subtitle: "Fiat Homo · Chapter 2", startPage: 2, endPage: 2, schemaDetails: { scene: "Fiat Homo · Chapter 2" } },
    { id: "3", number: 3, title: "Fiat Homo · Chapter 3", subtitle: "Fiat Homo · Chapter 3", startPage: 3, endPage: 3, schemaDetails: { scene: "Fiat Homo · Chapter 3" } },
    { id: "4", number: 4, title: "Fiat Homo · Chapter 4", subtitle: "Fiat Homo · Chapter 4", startPage: 4, endPage: 4, schemaDetails: { scene: "Fiat Homo · Chapter 4" } },
    { id: "5", number: 5, title: "Fiat Homo · Chapter 5", subtitle: "Fiat Homo · Chapter 5", startPage: 5, endPage: 5, schemaDetails: { scene: "Fiat Homo · Chapter 5" } },
    { id: "6", number: 6, title: "Fiat Homo · Chapter 6", subtitle: "Fiat Homo · Chapter 6", startPage: 6, endPage: 6, schemaDetails: { scene: "Fiat Homo · Chapter 6" } },
    { id: "7", number: 7, title: "Fiat Homo · Chapter 7", subtitle: "Fiat Homo · Chapter 7", startPage: 7, endPage: 7, schemaDetails: { scene: "Fiat Homo · Chapter 7" } },
    { id: "8", number: 8, title: "Fiat Homo · Chapter 8", subtitle: "Fiat Homo · Chapter 8", startPage: 8, endPage: 8, schemaDetails: { scene: "Fiat Homo · Chapter 8" } },
    { id: "9", number: 9, title: "Fiat Homo · Chapter 9", subtitle: "Fiat Homo · Chapter 9", startPage: 9, endPage: 9, schemaDetails: { scene: "Fiat Homo · Chapter 9" } },
    { id: "10", number: 10, title: "Fiat Homo · Chapter 10", subtitle: "Fiat Homo · Chapter 10", startPage: 10, endPage: 10, schemaDetails: { scene: "Fiat Homo · Chapter 10" } },
    { id: "11", number: 11, title: "Fiat Homo · Chapter 11", subtitle: "Fiat Homo · Chapter 11", startPage: 11, endPage: 11, schemaDetails: { scene: "Fiat Homo · Chapter 11" } },
    { id: "12", number: 12, title: "Fiat Lux · Chapter 12", subtitle: "Fiat Lux · Chapter 12", startPage: 12, endPage: 12, schemaDetails: { scene: "Fiat Lux · Chapter 12" } },
    { id: "13", number: 13, title: "Fiat Lux · Chapter 13", subtitle: "Fiat Lux · Chapter 13", startPage: 13, endPage: 13, schemaDetails: { scene: "Fiat Lux · Chapter 13" } },
    { id: "14", number: 14, title: "Fiat Lux · Chapter 14", subtitle: "Fiat Lux · Chapter 14", startPage: 14, endPage: 14, schemaDetails: { scene: "Fiat Lux · Chapter 14" } },
    { id: "15", number: 15, title: "Fiat Lux · Chapter 15", subtitle: "Fiat Lux · Chapter 15", startPage: 15, endPage: 15, schemaDetails: { scene: "Fiat Lux · Chapter 15" } },
    { id: "16", number: 16, title: "Fiat Lux · Chapter 16", subtitle: "Fiat Lux · Chapter 16", startPage: 16, endPage: 16, schemaDetails: { scene: "Fiat Lux · Chapter 16" } },
    { id: "17", number: 17, title: "Fiat Lux · Chapter 17", subtitle: "Fiat Lux · Chapter 17", startPage: 17, endPage: 17, schemaDetails: { scene: "Fiat Lux · Chapter 17" } },
    { id: "18", number: 18, title: "Fiat Lux · Chapter 18", subtitle: "Fiat Lux · Chapter 18", startPage: 18, endPage: 18, schemaDetails: { scene: "Fiat Lux · Chapter 18" } },
    { id: "19", number: 19, title: "Fiat Lux · Chapter 19", subtitle: "Fiat Lux · Chapter 19", startPage: 19, endPage: 19, schemaDetails: { scene: "Fiat Lux · Chapter 19" } },
    { id: "20", number: 20, title: "Fiat Lux · Chapter 20", subtitle: "Fiat Lux · Chapter 20", startPage: 20, endPage: 20, schemaDetails: { scene: "Fiat Lux · Chapter 20" } },
    { id: "21", number: 21, title: "Fiat Lux · Chapter 21", subtitle: "Fiat Lux · Chapter 21", startPage: 21, endPage: 21, schemaDetails: { scene: "Fiat Lux · Chapter 21" } },
    { id: "22", number: 22, title: "Fiat Lux · Chapter 22", subtitle: "Fiat Lux · Chapter 22", startPage: 22, endPage: 22, schemaDetails: { scene: "Fiat Lux · Chapter 22" } },
    { id: "23", number: 23, title: "Fiat Lux · Chapter 23", subtitle: "Fiat Lux · Chapter 23", startPage: 23, endPage: 23, schemaDetails: { scene: "Fiat Lux · Chapter 23" } },
    { id: "24", number: 24, title: "Fiat Voluntas Tua · Chapter 24", subtitle: "Fiat Voluntas Tua · Chapter 24", startPage: 24, endPage: 24, schemaDetails: { scene: "Fiat Voluntas Tua · Chapter 24" } },
    { id: "25", number: 25, title: "Fiat Voluntas Tua · Chapter 25", subtitle: "Fiat Voluntas Tua · Chapter 25", startPage: 25, endPage: 25, schemaDetails: { scene: "Fiat Voluntas Tua · Chapter 25" } },
    { id: "26", number: 26, title: "Fiat Voluntas Tua · Chapter 26", subtitle: "Fiat Voluntas Tua · Chapter 26", startPage: 26, endPage: 26, schemaDetails: { scene: "Fiat Voluntas Tua · Chapter 26" } },
    { id: "27", number: 27, title: "Fiat Voluntas Tua · Chapter 27", subtitle: "Fiat Voluntas Tua · Chapter 27", startPage: 27, endPage: 27, schemaDetails: { scene: "Fiat Voluntas Tua · Chapter 27" } },
    { id: "28", number: 28, title: "Fiat Voluntas Tua · Chapter 28", subtitle: "Fiat Voluntas Tua · Chapter 28", startPage: 28, endPage: 28, schemaDetails: { scene: "Fiat Voluntas Tua · Chapter 28" } },
    { id: "29", number: 29, title: "Fiat Voluntas Tua · Chapter 29", subtitle: "Fiat Voluntas Tua · Chapter 29", startPage: 29, endPage: 29, schemaDetails: { scene: "Fiat Voluntas Tua · Chapter 29" } },
    { id: "30", number: 30, title: "Fiat Voluntas Tua · Chapter 30", subtitle: "Fiat Voluntas Tua · Chapter 30", startPage: 30, endPage: 30, schemaDetails: { scene: "Fiat Voluntas Tua · Chapter 30" } }
  ],
  registers: CANTICLE_FOR_LEIBOWITZ_REGISTERS,
};


/**
 * The Iliad (1898), Homer (trans. Samuel Butler).
 * Indexing: book.paragraph: page_number = book (1-24), line_number = paragraph within the book in Gutenberg #2199 (Butler's descriptive book argument excluded).
 * 144 annotations across 24 book units
 * (144 verbatim target phrases, 0 topic anchors).
 * Public domain: canonical Gutenberg EPUB checksum-pinned.
 */
export const ILIAD_REGISTERS: AnalyticalRegister[] = [
  { id: "wrath-and-honour", name: "Wrath and honour", category: 'Analytical Register', description: "Menin and time: insult, prize, shame and the anger that drives the poem.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "kleos-and-mortality", name: "Kleos and mortality", category: 'Analytical Register', description: "Fame against death: short life, imperishable name, burial and remembrance.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "gods-and-fate", name: "Gods and fate", category: 'Analytical Register', description: "Olympian partisanship, omens, lots and the limits even Zeus observes.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "war-craft-and-duels", name: "War-craft and duels", category: 'Analytical Register', description: "Single combat, aristeiai, tactics and the named dead of each battle.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "supplication-and-ransom", name: "Supplication and ransom", category: 'Analytical Register', description: "Knees clasped, ransoms offered, refused and at last accepted.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "women-and-the-prize", name: "Women and the prize", category: 'Analytical Register', description: "Briseis, Helen, Andromache, Hecuba: women as prizes, mourners and witnesses.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "similes-and-the-natural-world", name: "Similes and the natural world", category: 'Analytical Register', description: "Leaves, lions, fire, snow and harvest: the poem's second, natural plot.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "odysseys-shadow", name: "Odyssey's shadow", category: 'Analytical Register', description: "Ulysses in the Iliad and the sequel the poem keeps foreshadowing.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const ILIAD: WorkDefinition = {
  id: "iliad",
  title: "The Iliad",
  shortTitle: "Iliad",
  author: "Homer (trans. Samuel Butler)",
  year: 1898,
  language: 'en',
  description: "Homer's epic of Achilles' wrath in Samuel Butler's prose: 24 books indexed by book and paragraph, from the quarrel over Briseis to Hector's funeral.",
  isPublicDomain: true,
  copyrightNotice: "Homer; Samuel Butler's prose translation (1898; Butler d. 1902) and Project Gutenberg #2199 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 24,
  startPage: 1,
  divisionType: "book",
  citationFormat: "IL {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/cache/epub/2199/pg2199.epub",
  archiveUrl: "https://www.gutenberg.org/cache/epub/2199/pg2199.epub",
  epubSha256: "f32b68a9a7a21c8c03a83f58f1d57329ffb9f069af8a1bfb4fe80b6e0511b7ec",
  epubSizeBytes: 452478,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/cache/epub/2199/pg2199.epub", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "f32b68a9a7a21c8c03a83f58f1d57329ffb9f069af8a1bfb4fe80b6e0511b7ec" },
  ],
  epubFilename: "pg2199.epub",
  annotationsPath: "annotations/iliad",
  coverColor: "amber",
  divisions: [
    { id: "1", number: 1, title: "Book 1 — The quarrel between Agamemnon and Achilles—Achilles withdraws from the war, and sends his mother Thetis to ask Jove to help the Trojans—Scene between Jove and Juno on Olympus.", subtitle: "Book 1 — The quarrel between Agamemnon and Achilles—Achilles withdraws from the war, and sends his mother Thetis to ask Jove to help the Trojans—Scene between Jove and Juno on Olympus.", startPage: 1, endPage: 1, schemaDetails: { scene: "Book 1 — The quarrel between Agamemnon and Achilles—Achilles withdraws from the war, and sends his mother Thetis to ask Jove to help the Trojans—Scene between Jove and Juno on Olympus." } },
    { id: "2", number: 2, title: "Book 2 — Jove sends a lying dream to Agamemnon, who thereon calls the chiefs in assembly, and proposes to sound the mind of his army—In the end they march to fight—Catalogue of the Achaean and Trojan forces.", subtitle: "Book 2 — Jove sends a lying dream to Agamemnon, who thereon calls the chiefs in assembly, and proposes to sound the mind of his army—In the end they march to fight—Catalogue of the Achaean and Trojan forces.", startPage: 2, endPage: 2, schemaDetails: { scene: "Book 2 — Jove sends a lying dream to Agamemnon, who thereon calls the chiefs in assembly, and proposes to sound the mind of his army—In the end they march to fight—Catalogue of the Achaean and Trojan forces." } },
    { id: "3", number: 3, title: "Book 3 — Alexandria, also called Paris, challenges Menelaus—Helen and Priam view the Achaeans from the wall—The covenant—Paris and Menelaus fight, and Paris is worsted—Venus carries him off to save him—Scene between him and Helen.", subtitle: "Book 3 — Alexandria, also called Paris, challenges Menelaus—Helen and Priam view the Achaeans from the wall—The covenant—Paris and Menelaus fight, and Paris is worsted—Venus carries him off to save him—Scene between him and Helen.", startPage: 3, endPage: 3, schemaDetails: { scene: "Book 3 — Alexandria, also called Paris, challenges Menelaus—Helen and Priam view the Achaeans from the wall—The covenant—Paris and Menelaus fight, and Paris is worsted—Venus carries him off to save him—Scene between him and Helen." } },
    { id: "4", number: 4, title: "Book 4 — A quarrel in Olympus—Minerva goes down and persuades Pandarus to violate the oaths by wounding Menelaus with an arrow—Agamemnon makes a speech and sends for Machaon—He then goes about among his captains and upbraids Ulysses and Sthenelus, who each of them retort fiercely—Diomed checks Sthenelus, and the two hosts then engage, with great slaughter on either side.", subtitle: "Book 4 — A quarrel in Olympus—Minerva goes down and persuades Pandarus to violate the oaths by wounding Menelaus with an arrow—Agamemnon makes a speech and sends for Machaon—He then goes about among his captains and upbraids Ulysses and Sthenelus, who each of them retort fiercely—Diomed checks Sthenelus, and the two hosts then engage, with great slaughter on either side.", startPage: 4, endPage: 4, schemaDetails: { scene: "Book 4 — A quarrel in Olympus—Minerva goes down and persuades Pandarus to violate the oaths by wounding Menelaus with an arrow—Agamemnon makes a speech and sends for Machaon—He then goes about among his captains and upbraids Ulysses and Sthenelus, who each of them retort fiercely—Diomed checks Sthenelus, and the two hosts then engage, with great slaughter on either side." } },
    { id: "5", number: 5, title: "Book 5 — The exploits of Diomed, who, though wounded by Pandarus, continues fighting—He kills Pandarus and wounds AEneas—Venus rescues AEneas, but being wounded by Diomed, commits him to the care of Apollo and goes to Olympus, where she is tended by her mother Dione—Mars encourages the Trojans, and AEneas returns to the fight cured of his wound—Minerva and Juno help the Achaeans, and by the advice of the former Diomed wounds Mars, who returns to Olympus to get cured.", subtitle: "Book 5 — The exploits of Diomed, who, though wounded by Pandarus, continues fighting—He kills Pandarus and wounds AEneas—Venus rescues AEneas, but being wounded by Diomed, commits him to the care of Apollo and goes to Olympus, where she is tended by her mother Dione—Mars encourages the Trojans, and AEneas returns to the fight cured of his wound—Minerva and Juno help the Achaeans, and by the advice of the former Diomed wounds Mars, who returns to Olympus to get cured.", startPage: 5, endPage: 5, schemaDetails: { scene: "Book 5 — The exploits of Diomed, who, though wounded by Pandarus, continues fighting—He kills Pandarus and wounds AEneas—Venus rescues AEneas, but being wounded by Diomed, commits him to the care of Apollo and goes to Olympus, where she is tended by her mother Dione—Mars encourages the Trojans, and AEneas returns to the fight cured of his wound—Minerva and Juno help the Achaeans, and by the advice of the former Diomed wounds Mars, who returns to Olympus to get cured." } },
    { id: "6", number: 6, title: "Book 6 — Glaucus and Diomed—The story of Bellerophon—Hector and Andromache.", subtitle: "Book 6 — Glaucus and Diomed—The story of Bellerophon—Hector and Andromache.", startPage: 6, endPage: 6, schemaDetails: { scene: "Book 6 — Glaucus and Diomed—The story of Bellerophon—Hector and Andromache." } },
    { id: "7", number: 7, title: "Book 7 — Hector and Ajax fight—Hector is getting worsted when night comes on and parts them—They exchange presents—The burial of the dead, and the building of a wall round their ships by the Achaeans—The Achaeans buy their wine of Agamemnon and Menelaus.", subtitle: "Book 7 — Hector and Ajax fight—Hector is getting worsted when night comes on and parts them—They exchange presents—The burial of the dead, and the building of a wall round their ships by the Achaeans—The Achaeans buy their wine of Agamemnon and Menelaus.", startPage: 7, endPage: 7, schemaDetails: { scene: "Book 7 — Hector and Ajax fight—Hector is getting worsted when night comes on and parts them—They exchange presents—The burial of the dead, and the building of a wall round their ships by the Achaeans—The Achaeans buy their wine of Agamemnon and Menelaus." } },
    { id: "8", number: 8, title: "Book 8 — Jove forbids the gods to interfere further—There is an even fight till midday, but then Jove inclines the scales of victory in favour of the Trojans, who eventually chase the Achaeans within their wall—Juno and Minerva set out to help the Trojans: Jove sends Iris to turn them back, but later on he promises Juno that she shall have her way in the end—Hector’s triumph is stayed by nightfall—The Trojans bivouac on the plain.", subtitle: "Book 8 — Jove forbids the gods to interfere further—There is an even fight till midday, but then Jove inclines the scales of victory in favour of the Trojans, who eventually chase the Achaeans within their wall—Juno and Minerva set out to help the Trojans: Jove sends Iris to turn them back, but later on he promises Juno that she shall have her way in the end—Hector’s triumph is stayed by nightfall—The Trojans bivouac on the plain.", startPage: 8, endPage: 8, schemaDetails: { scene: "Book 8 — Jove forbids the gods to interfere further—There is an even fight till midday, but then Jove inclines the scales of victory in favour of the Trojans, who eventually chase the Achaeans within their wall—Juno and Minerva set out to help the Trojans: Jove sends Iris to turn them back, but later on he promises Juno that she shall have her way in the end—Hector’s triumph is stayed by nightfall—The Trojans bivouac on the plain." } },
    { id: "9", number: 9, title: "Book 9 — The Embassy to Achilles.", subtitle: "Book 9 — The Embassy to Achilles.", startPage: 9, endPage: 9, schemaDetails: { scene: "Book 9 — The Embassy to Achilles." } },
    { id: "10", number: 10, title: "Book 10 — Ulysses and Diomed go out as spies, and meet Dolon, who gives them information: they then kill him, and profiting by what he had told them, kill Rhesus king of the Thracians and take his horses.", subtitle: "Book 10 — Ulysses and Diomed go out as spies, and meet Dolon, who gives them information: they then kill him, and profiting by what he had told them, kill Rhesus king of the Thracians and take his horses.", startPage: 10, endPage: 10, schemaDetails: { scene: "Book 10 — Ulysses and Diomed go out as spies, and meet Dolon, who gives them information: they then kill him, and profiting by what he had told them, kill Rhesus king of the Thracians and take his horses." } },
    { id: "11", number: 11, title: "Book 11 — In the forenoon the fight is equal, but Agamemnon turns the fortune of the day towards the Achaeans until he gets wounded and leaves the field—Hector then drives everything before him till he is wounded by Diomed—Paris wounds Diomed—Ulysses, Nestor, and Idomeneus perform prodigies of valour—Machaon is wounded—Nestor drives him off in his chariot—Achilles sees the pair driving towards the camp and sends Patroclus to ask who it is that is wounded—This is the beginning of evil for Patroclus—Nestor makes a long speech.", subtitle: "Book 11 — In the forenoon the fight is equal, but Agamemnon turns the fortune of the day towards the Achaeans until he gets wounded and leaves the field—Hector then drives everything before him till he is wounded by Diomed—Paris wounds Diomed—Ulysses, Nestor, and Idomeneus perform prodigies of valour—Machaon is wounded—Nestor drives him off in his chariot—Achilles sees the pair driving towards the camp and sends Patroclus to ask who it is that is wounded—This is the beginning of evil for Patroclus—Nestor makes a long speech.", startPage: 11, endPage: 11, schemaDetails: { scene: "Book 11 — In the forenoon the fight is equal, but Agamemnon turns the fortune of the day towards the Achaeans until he gets wounded and leaves the field—Hector then drives everything before him till he is wounded by Diomed—Paris wounds Diomed—Ulysses, Nestor, and Idomeneus perform prodigies of valour—Machaon is wounded—Nestor drives him off in his chariot—Achilles sees the pair driving towards the camp and sends Patroclus to ask who it is that is wounded—This is the beginning of evil for Patroclus—Nestor makes a long speech." } },
    { id: "12", number: 12, title: "Book 12 — The Trojans and their allies break the wall, led on by Hector.", subtitle: "Book 12 — The Trojans and their allies break the wall, led on by Hector.", startPage: 12, endPage: 12, schemaDetails: { scene: "Book 12 — The Trojans and their allies break the wall, led on by Hector." } },
    { id: "13", number: 13, title: "Book 13 — Neptune helps the Achaeans—The feats of Idomeneus—Hector at the ships.", subtitle: "Book 13 — Neptune helps the Achaeans—The feats of Idomeneus—Hector at the ships.", startPage: 13, endPage: 13, schemaDetails: { scene: "Book 13 — Neptune helps the Achaeans—The feats of Idomeneus—Hector at the ships." } },
    { id: "14", number: 14, title: "Book 14 — Agamemnon proposes that the Achaeans should sail home, and is rebuked by Ulysses—Juno beguiles Jupiter—Hector is wounded.", subtitle: "Book 14 — Agamemnon proposes that the Achaeans should sail home, and is rebuked by Ulysses—Juno beguiles Jupiter—Hector is wounded.", startPage: 14, endPage: 14, schemaDetails: { scene: "Book 14 — Agamemnon proposes that the Achaeans should sail home, and is rebuked by Ulysses—Juno beguiles Jupiter—Hector is wounded." } },
    { id: "15", number: 15, title: "Book 15 — Jove awakes, tells Apollo to heal Hector, and the Trojans again become victorious.", subtitle: "Book 15 — Jove awakes, tells Apollo to heal Hector, and the Trojans again become victorious.", startPage: 15, endPage: 15, schemaDetails: { scene: "Book 15 — Jove awakes, tells Apollo to heal Hector, and the Trojans again become victorious." } },
    { id: "16", number: 16, title: "Book 16 — Fire being now thrown on the ship of Protesilaus, Patroclus fights in the armour of Achilles—He drives the Trojans back, but is in the end killed by Euphorbus and Hector.", subtitle: "Book 16 — Fire being now thrown on the ship of Protesilaus, Patroclus fights in the armour of Achilles—He drives the Trojans back, but is in the end killed by Euphorbus and Hector.", startPage: 16, endPage: 16, schemaDetails: { scene: "Book 16 — Fire being now thrown on the ship of Protesilaus, Patroclus fights in the armour of Achilles—He drives the Trojans back, but is in the end killed by Euphorbus and Hector." } },
    { id: "17", number: 17, title: "Book 17 — The fight around the body of Patroclus.", subtitle: "Book 17 — The fight around the body of Patroclus.", startPage: 17, endPage: 17, schemaDetails: { scene: "Book 17 — The fight around the body of Patroclus." } },
    { id: "18", number: 18, title: "Book 18 — The grief of Achilles over Patroclus—The visit of Thetis to Vulcan and the armour that he made for Achilles.", subtitle: "Book 18 — The grief of Achilles over Patroclus—The visit of Thetis to Vulcan and the armour that he made for Achilles.", startPage: 18, endPage: 18, schemaDetails: { scene: "Book 18 — The grief of Achilles over Patroclus—The visit of Thetis to Vulcan and the armour that he made for Achilles." } },
    { id: "19", number: 19, title: "Book 19 — Achilles is reconciled with Agamemnon, puts on the armour which Vulcan had made him, and goes out to fight.", subtitle: "Book 19 — Achilles is reconciled with Agamemnon, puts on the armour which Vulcan had made him, and goes out to fight.", startPage: 19, endPage: 19, schemaDetails: { scene: "Book 19 — Achilles is reconciled with Agamemnon, puts on the armour which Vulcan had made him, and goes out to fight." } },
    { id: "20", number: 20, title: "Book 20 — The gods hold a council and determine to watch the fight, from the hill Callicolone, and the barrow of Hercules—A fight between Achilles and AEneas is interrupted by Neptune, who saves AEneas—Achilles kills many Trojans.", subtitle: "Book 20 — The gods hold a council and determine to watch the fight, from the hill Callicolone, and the barrow of Hercules—A fight between Achilles and AEneas is interrupted by Neptune, who saves AEneas—Achilles kills many Trojans.", startPage: 20, endPage: 20, schemaDetails: { scene: "Book 20 — The gods hold a council and determine to watch the fight, from the hill Callicolone, and the barrow of Hercules—A fight between Achilles and AEneas is interrupted by Neptune, who saves AEneas—Achilles kills many Trojans." } },
    { id: "21", number: 21, title: "Book 21 — The fight between Achilles and the river Scamander—The gods fight among themselves—Achilles drives the Trojans within their gates.", subtitle: "Book 21 — The fight between Achilles and the river Scamander—The gods fight among themselves—Achilles drives the Trojans within their gates.", startPage: 21, endPage: 21, schemaDetails: { scene: "Book 21 — The fight between Achilles and the river Scamander—The gods fight among themselves—Achilles drives the Trojans within their gates." } },
    { id: "22", number: 22, title: "Book 22 — The death of Hector.", subtitle: "Book 22 — The death of Hector.", startPage: 22, endPage: 22, schemaDetails: { scene: "Book 22 — The death of Hector." } },
    { id: "23", number: 23, title: "Book 23 — The funeral of Patroclus, and the funeral games.", subtitle: "Book 23 — The funeral of Patroclus, and the funeral games.", startPage: 23, endPage: 23, schemaDetails: { scene: "Book 23 — The funeral of Patroclus, and the funeral games." } },
    { id: "24", number: 24, title: "Book 24 — Priam ransoms the body of Hector—Hector’s funeral.", subtitle: "Book 24 — Priam ransoms the body of Hector—Hector’s funeral.", startPage: 24, endPage: 24, schemaDetails: { scene: "Book 24 — Priam ransoms the body of Hector—Hector’s funeral." } }
  ],
  registers: ILIAD_REGISTERS,
};


/**
 * The Aeneid (1885), Virgil (trans. J. W. Mackail).
 * Indexing: book.paragraph: page_number = book (1-12), line_number = paragraph within the book in Gutenberg #22456 (book subtitle and '* * *' separators excluded; bracketed Latin line-range markers are not paragraphs).
 * 72 annotations across 12 book units
 * (72 verbatim target phrases, 0 topic anchors).
 * Public domain: canonical Gutenberg EPUB checksum-pinned.
 */
export const AENEID_REGISTERS: AnalyticalRegister[] = [
  { id: "pietas-and-duty", name: "Pietas and duty", category: 'Analytical Register', description: "Duty to gods, father, son and mission, and what it costs others.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "fate-and-prophecy", name: "Fate and prophecy", category: 'Analytical Register', description: "Oracles, omens and a destiny that can be delayed, never defeated.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "empire-and-rome", name: "Empire and Rome", category: 'Analytical Register', description: "The unborn city: Alba, Romulus, Augustus and empire without end.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "war-and-rage", name: "War and rage", category: 'Analytical Register', description: "Furor in Italy: Turnus, Mezentius, Camilla and the Iliadic second half.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "love-and-loss", name: "Love and loss", category: 'Analytical Register', description: "Dido above all, and the people the mission requires Aeneas to leave.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "gods-and-juno", name: "Gods and Juno", category: 'Analytical Register', description: "Juno's historical wrath, Venus' counter-schemes and Jupiter's settlements.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "underworld-and-ancestors", name: "Underworld and ancestors", category: 'Analytical Register', description: "Anchises, the unburied, Elysium and the pageant of unborn Romans.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "homers-shadow", name: "Homer's shadow", category: 'Analytical Register', description: "Odyssey-half and Iliad-half: Virgil rewriting Homer scene by scene.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const AENEID: WorkDefinition = {
  id: "aeneid",
  title: "The Aeneid",
  shortTitle: "Aeneid",
  author: "Virgil (trans. J. W. Mackail)",
  year: 1885,
  language: 'en',
  description: "Virgil's epic of Aeneas in J. W. Mackail's prose: 12 books indexed by book and paragraph, from the fall of Troy to the founding violence in Italy.",
  isPublicDomain: true,
  copyrightNotice: "Virgil (70-19 BCE); J. W. Mackail's prose translation (1885; Mackail d. 1945) and Project Gutenberg #22456 text are in the public domain in the US. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 12,
  startPage: 1,
  divisionType: "book",
  citationFormat: "AEN {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/cache/epub/22456/pg22456.epub",
  archiveUrl: "https://www.gutenberg.org/cache/epub/22456/pg22456.epub",
  epubSha256: "3bbbf3be6655f56eb627ab12a5be2e14d4516e6278f08edd8aaa7636e1b4d78a",
  epubSizeBytes: 326410,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/cache/epub/22456/pg22456.epub", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "3bbbf3be6655f56eb627ab12a5be2e14d4516e6278f08edd8aaa7636e1b4d78a" },
  ],
  epubFilename: "pg22456.epub",
  annotationsPath: "annotations/aeneid",
  coverColor: "rose",
  divisions: [
    { id: "1", number: 1, title: "Book 1 — The Coming of Aeneas to Carthage", subtitle: "Book 1 — The Coming of Aeneas to Carthage", startPage: 1, endPage: 1, schemaDetails: { scene: "Book 1 — The Coming of Aeneas to Carthage" } },
    { id: "2", number: 2, title: "Book 2 — The Story of the Sack of Troy", subtitle: "Book 2 — The Story of the Sack of Troy", startPage: 2, endPage: 2, schemaDetails: { scene: "Book 2 — The Story of the Sack of Troy" } },
    { id: "3", number: 3, title: "Book 3 — The Story of the Seven Years' Wandering", subtitle: "Book 3 — The Story of the Seven Years' Wandering", startPage: 3, endPage: 3, schemaDetails: { scene: "Book 3 — The Story of the Seven Years' Wandering" } },
    { id: "4", number: 4, title: "Book 4 — The Love of Dido, and Her End", subtitle: "Book 4 — The Love of Dido, and Her End", startPage: 4, endPage: 4, schemaDetails: { scene: "Book 4 — The Love of Dido, and Her End" } },
    { id: "5", number: 5, title: "Book 5 — The Games of the Fleet", subtitle: "Book 5 — The Games of the Fleet", startPage: 5, endPage: 5, schemaDetails: { scene: "Book 5 — The Games of the Fleet" } },
    { id: "6", number: 6, title: "Book 6 — The Vision of the Under World", subtitle: "Book 6 — The Vision of the Under World", startPage: 6, endPage: 6, schemaDetails: { scene: "Book 6 — The Vision of the Under World" } },
    { id: "7", number: 7, title: "Book 7 — The Landing in Latium, and the Roll of the Armies of Italy", subtitle: "Book 7 — The Landing in Latium, and the Roll of the Armies of Italy", startPage: 7, endPage: 7, schemaDetails: { scene: "Book 7 — The Landing in Latium, and the Roll of the Armies of Italy" } },
    { id: "8", number: 8, title: "Book 8 — The Embassage to Evander", subtitle: "Book 8 — The Embassage to Evander", startPage: 8, endPage: 8, schemaDetails: { scene: "Book 8 — The Embassage to Evander" } },
    { id: "9", number: 9, title: "Book 9 — The Siege of the Trojan Camp", subtitle: "Book 9 — The Siege of the Trojan Camp", startPage: 9, endPage: 9, schemaDetails: { scene: "Book 9 — The Siege of the Trojan Camp" } },
    { id: "10", number: 10, title: "Book 10 — The Battle On the Beach", subtitle: "Book 10 — The Battle On the Beach", startPage: 10, endPage: 10, schemaDetails: { scene: "Book 10 — The Battle On the Beach" } },
    { id: "11", number: 11, title: "Book 11 — The Council of the Latins, and the Life and Death of Camilla", subtitle: "Book 11 — The Council of the Latins, and the Life and Death of Camilla", startPage: 11, endPage: 11, schemaDetails: { scene: "Book 11 — The Council of the Latins, and the Life and Death of Camilla" } },
    { id: "12", number: 12, title: "Book 12 — The Slaying of Turnus", subtitle: "Book 12 — The Slaying of Turnus", startPage: 12, endPage: 12, schemaDetails: { scene: "Book 12 — The Slaying of Turnus" } }
  ],
  registers: AENEID_REGISTERS,
};


/**
 * Don Quixote (1605), Miguel de Cervantes Saavedra.
 * Indexing: chapter.line: page_number = sequential chapter unit across both parts (1-52 = Part I Chapters I-LII, 53-126 = Part II Chapters I-LXXIV), line_number = synthetic coordinate 1/16/31/46/61/76. Folder chapter_NNN = sequential unit, not chapter-within-part; unit_title and part field carry the part/chapter.
 * 756 annotations across 126 chapter units
 * (756 verbatim target phrases, 0 topic anchors).
 * Public domain: canonical Gutenberg EPUB checksum-pinned.
 */
export const DON_QUIXOTE_REGISTERS: AnalyticalRegister[] = [
  { id: "chivalric-romance-parody", name: "Chivalric romance parody", category: 'Analytical Register', description: "Amadís and the romances Quixote imitates, inverts and outlives.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "knight-and-squire", name: "Knight & squire", category: 'Analytical Register', description: "Quixote and Sancho: idealism, appetite and their long dialogue.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "enchantment-vs-reality", name: "Enchantment vs reality", category: 'Analytical Register', description: "Windmills, inns, basins and the enchanters who explain every defeat.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "interpolated-tales", name: "Interpolated tales", category: 'Analytical Register', description: "The inset novellas and found stories woven through both parts.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "inns-roads-and-la-mancha", name: "Inns, roads & La Mancha", category: 'Analytical Register', description: "Ventas, roads, dust and the material Spain the knight rides through.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "honour-fame-and-madness", name: "Honour, fame & madness", category: 'Analytical Register', description: "Glory, reputation and a madness that is also a method.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "meta-fiction-and-cide-hamete", name: "Meta-fiction & Cide Hamete", category: 'Analytical Register', description: "Cide Hamete Benengeli, the found manuscript and Part II reading Part I.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" }
];

export const DON_QUIXOTE: WorkDefinition = {
  id: "don-quixote",
  title: "Don Quixote",
  shortTitle: "Don Quixote",
  author: "Miguel de Cervantes Saavedra",
  year: 1605,
  language: 'en',
  description: "Cervantes' knight and squire across both parts: 126 chapters (Part I 1-52, Part II 53-126) in Ormsby's translation, indexed by sequential chapter and synthetic line.",
  isPublicDomain: true,
  copyrightNotice: "Miguel de Cervantes Saavedra, Part I 1605 / Part II 1615; John Ormsby translation (1885), Project Gutenberg #996, public domain in the United States. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 126,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "DQ {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/cache/epub/996/pg996.epub",
  archiveUrl: "https://www.gutenberg.org/cache/epub/996/pg996.epub",
  epubSha256: "2f993477a379096b154b10512a6d752636496660c2d7f17668eafb277951c721",
  epubSizeBytes: 1195700,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/cache/epub/996/pg996.epub", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "2f993477a379096b154b10512a6d752636496660c2d7f17668eafb277951c721" },
  ],
  epubFilename: "pg996.epub",
  annotationsPath: "annotations/don-quixote",
  coverColor: "orange",
  divisions: [
    { id: "1", number: 1, title: "Part I · Chapter I — Which Treats of the Character and Pursuits of the Famous Gentleman Don Quixote of La Mancha", subtitle: "Part I · Chapter I — Which Treats of the Character and Pursuits of the Famous Gentleman Don Quixote of La Mancha", startPage: 1, endPage: 1, schemaDetails: { scene: "Part I · Chapter I — Which Treats of the Character and Pursuits of the Famous Gentleman Don Quixote of La Mancha" } },
    { id: "2", number: 2, title: "Part I · Chapter II — Which Treats of the First Sally the Ingenious Don Quixote Made from Home", subtitle: "Part I · Chapter II — Which Treats of the First Sally the Ingenious Don Quixote Made from Home", startPage: 2, endPage: 2, schemaDetails: { scene: "Part I · Chapter II — Which Treats of the First Sally the Ingenious Don Quixote Made from Home" } },
    { id: "3", number: 3, title: "Part I · Chapter III — Wherein is Related the Droll Way in which Don Quixote Had Himself Dubbed a Knight", subtitle: "Part I · Chapter III — Wherein is Related the Droll Way in which Don Quixote Had Himself Dubbed a Knight", startPage: 3, endPage: 3, schemaDetails: { scene: "Part I · Chapter III — Wherein is Related the Droll Way in which Don Quixote Had Himself Dubbed a Knight" } },
    { id: "4", number: 4, title: "Part I · Chapter IV — Of What Happened to Our Knight When he Left the Inn", subtitle: "Part I · Chapter IV — Of What Happened to Our Knight When he Left the Inn", startPage: 4, endPage: 4, schemaDetails: { scene: "Part I · Chapter IV — Of What Happened to Our Knight When he Left the Inn" } },
    { id: "5", number: 5, title: "Part I · Chapter V — In which the Narrative of Our Knight’s Mishap is Continued", subtitle: "Part I · Chapter V — In which the Narrative of Our Knight’s Mishap is Continued", startPage: 5, endPage: 5, schemaDetails: { scene: "Part I · Chapter V — In which the Narrative of Our Knight’s Mishap is Continued" } },
    { id: "6", number: 6, title: "Part I · Chapter VI — Of the Diverting and Important Scrutiny which the Curate and the Barber Made in the Library of Our Ingenious Gentleman", subtitle: "Part I · Chapter VI — Of the Diverting and Important Scrutiny which the Curate and the Barber Made in the Library of Our Ingenious Gentleman", startPage: 6, endPage: 6, schemaDetails: { scene: "Part I · Chapter VI — Of the Diverting and Important Scrutiny which the Curate and the Barber Made in the Library of Our Ingenious Gentleman" } },
    { id: "7", number: 7, title: "Part I · Chapter VII — Of the Second Sally of Our Worthy Knight Don Quixote of La Mancha", subtitle: "Part I · Chapter VII — Of the Second Sally of Our Worthy Knight Don Quixote of La Mancha", startPage: 7, endPage: 7, schemaDetails: { scene: "Part I · Chapter VII — Of the Second Sally of Our Worthy Knight Don Quixote of La Mancha" } },
    { id: "8", number: 8, title: "Part I · Chapter VIII — Of the Good Fortune which the Valiant Don Quixote Had in the Terrible and Undreamt-of Adventure of the Windmills, with Other Occurrences Worthy to Be Fitly Recorded", subtitle: "Part I · Chapter VIII — Of the Good Fortune which the Valiant Don Quixote Had in the Terrible and Undreamt-of Adventure of the Windmills, with Other Occurrences Worthy to Be Fitly Recorded", startPage: 8, endPage: 8, schemaDetails: { scene: "Part I · Chapter VIII — Of the Good Fortune which the Valiant Don Quixote Had in the Terrible and Undreamt-of Adventure of the Windmills, with Other Occurrences Worthy to Be Fitly Recorded" } },
    { id: "9", number: 9, title: "Part I · Chapter IX — In which is Concluded and Finished the Terrific Battle Between the Gallant Biscayan and the Valiant Manchegan", subtitle: "Part I · Chapter IX — In which is Concluded and Finished the Terrific Battle Between the Gallant Biscayan and the Valiant Manchegan", startPage: 9, endPage: 9, schemaDetails: { scene: "Part I · Chapter IX — In which is Concluded and Finished the Terrific Battle Between the Gallant Biscayan and the Valiant Manchegan" } },
    { id: "10", number: 10, title: "Part I · Chapter X — Of the Pleasant Discourse that Passed Between Don Quixote and his Squire Sancho Panza", subtitle: "Part I · Chapter X — Of the Pleasant Discourse that Passed Between Don Quixote and his Squire Sancho Panza", startPage: 10, endPage: 10, schemaDetails: { scene: "Part I · Chapter X — Of the Pleasant Discourse that Passed Between Don Quixote and his Squire Sancho Panza" } },
    { id: "11", number: 11, title: "Part I · Chapter XI — What Befell Don Quixote with Certain Goatherds", subtitle: "Part I · Chapter XI — What Befell Don Quixote with Certain Goatherds", startPage: 11, endPage: 11, schemaDetails: { scene: "Part I · Chapter XI — What Befell Don Quixote with Certain Goatherds" } },
    { id: "12", number: 12, title: "Part I · Chapter XII — Of What a Goatherd Related to Those with Don Quixote", subtitle: "Part I · Chapter XII — Of What a Goatherd Related to Those with Don Quixote", startPage: 12, endPage: 12, schemaDetails: { scene: "Part I · Chapter XII — Of What a Goatherd Related to Those with Don Quixote" } },
    { id: "13", number: 13, title: "Part I · Chapter XIII — In which is Ended the Story of the Shepherdess Marcela, with Other Incidents", subtitle: "Part I · Chapter XIII — In which is Ended the Story of the Shepherdess Marcela, with Other Incidents", startPage: 13, endPage: 13, schemaDetails: { scene: "Part I · Chapter XIII — In which is Ended the Story of the Shepherdess Marcela, with Other Incidents" } },
    { id: "14", number: 14, title: "Part I · Chapter XIV — Wherein Are Inserted the Despairing Verses of the Dead Shepherd, Together with Other Incidents Not Looked for", subtitle: "Part I · Chapter XIV — Wherein Are Inserted the Despairing Verses of the Dead Shepherd, Together with Other Incidents Not Looked for", startPage: 14, endPage: 14, schemaDetails: { scene: "Part I · Chapter XIV — Wherein Are Inserted the Despairing Verses of the Dead Shepherd, Together with Other Incidents Not Looked for" } },
    { id: "15", number: 15, title: "Part I · Chapter XV — In which is Related the Unfortunate Adventure that Don Quixote Fell in with When he Fell Out with Certain Heartless Yanguesans", subtitle: "Part I · Chapter XV — In which is Related the Unfortunate Adventure that Don Quixote Fell in with When he Fell Out with Certain Heartless Yanguesans", startPage: 15, endPage: 15, schemaDetails: { scene: "Part I · Chapter XV — In which is Related the Unfortunate Adventure that Don Quixote Fell in with When he Fell Out with Certain Heartless Yanguesans" } },
    { id: "16", number: 16, title: "Part I · Chapter XVI — Of What Happened to the Ingenious Gentleman in the Inn which he Took to Be a Castle", subtitle: "Part I · Chapter XVI — Of What Happened to the Ingenious Gentleman in the Inn which he Took to Be a Castle", startPage: 16, endPage: 16, schemaDetails: { scene: "Part I · Chapter XVI — Of What Happened to the Ingenious Gentleman in the Inn which he Took to Be a Castle" } },
    { id: "17", number: 17, title: "Part I · Chapter XVII — In which Are Contained the Innumerable Troubles which the Brave Don Quixote and his Good Squire Sancho Panza Endured in the Inn, which to his Misfortune he Took to Be a Castle", subtitle: "Part I · Chapter XVII — In which Are Contained the Innumerable Troubles which the Brave Don Quixote and his Good Squire Sancho Panza Endured in the Inn, which to his Misfortune he Took to Be a Castle", startPage: 17, endPage: 17, schemaDetails: { scene: "Part I · Chapter XVII — In which Are Contained the Innumerable Troubles which the Brave Don Quixote and his Good Squire Sancho Panza Endured in the Inn, which to his Misfortune he Took to Be a Castle" } },
    { id: "18", number: 18, title: "Part I · Chapter XVIII — In which is Related the Discourse Sancho Panza Held with his Master, Don Quixote, and Other Adventures Worth Relating", subtitle: "Part I · Chapter XVIII — In which is Related the Discourse Sancho Panza Held with his Master, Don Quixote, and Other Adventures Worth Relating", startPage: 18, endPage: 18, schemaDetails: { scene: "Part I · Chapter XVIII — In which is Related the Discourse Sancho Panza Held with his Master, Don Quixote, and Other Adventures Worth Relating" } },
    { id: "19", number: 19, title: "Part I · Chapter XIX — Of the Shrewd Discourse which Sancho Held with his Master, and of the Adventure that Befell Him with a Dead Body, Together with Other Notable Occurrences", subtitle: "Part I · Chapter XIX — Of the Shrewd Discourse which Sancho Held with his Master, and of the Adventure that Befell Him with a Dead Body, Together with Other Notable Occurrences", startPage: 19, endPage: 19, schemaDetails: { scene: "Part I · Chapter XIX — Of the Shrewd Discourse which Sancho Held with his Master, and of the Adventure that Befell Him with a Dead Body, Together with Other Notable Occurrences" } },
    { id: "20", number: 20, title: "Part I · Chapter XX — Of the Unexampled and Unheard-of Adventure which was Achieved by the Valiant Don Quixote of La Mancha with Less Peril Than Any Ever Achieved by Any Famous Knight in the World", subtitle: "Part I · Chapter XX — Of the Unexampled and Unheard-of Adventure which was Achieved by the Valiant Don Quixote of La Mancha with Less Peril Than Any Ever Achieved by Any Famous Knight in the World", startPage: 20, endPage: 20, schemaDetails: { scene: "Part I · Chapter XX — Of the Unexampled and Unheard-of Adventure which was Achieved by the Valiant Don Quixote of La Mancha with Less Peril Than Any Ever Achieved by Any Famous Knight in the World" } },
    { id: "21", number: 21, title: "Part I · Chapter XXI — Which Treats of the Exalted Adventure and Rich Prize of Mambrino’s Helmet, Together with Other Things that Happened to Our Invincible Knight", subtitle: "Part I · Chapter XXI — Which Treats of the Exalted Adventure and Rich Prize of Mambrino’s Helmet, Together with Other Things that Happened to Our Invincible Knight", startPage: 21, endPage: 21, schemaDetails: { scene: "Part I · Chapter XXI — Which Treats of the Exalted Adventure and Rich Prize of Mambrino’s Helmet, Together with Other Things that Happened to Our Invincible Knight" } },
    { id: "22", number: 22, title: "Part I · Chapter XXII — Of the Freedom Don Quixote Conferred on Several Unfortunates Who Against Their Will Were Being Carried Where They Had No Wish to Go", subtitle: "Part I · Chapter XXII — Of the Freedom Don Quixote Conferred on Several Unfortunates Who Against Their Will Were Being Carried Where They Had No Wish to Go", startPage: 22, endPage: 22, schemaDetails: { scene: "Part I · Chapter XXII — Of the Freedom Don Quixote Conferred on Several Unfortunates Who Against Their Will Were Being Carried Where They Had No Wish to Go" } },
    { id: "23", number: 23, title: "Part I · Chapter XXIII — Of What Befell Don Quixote in the Sierra Morena, which was One of the Rarest Adventures Related in This Veracious History", subtitle: "Part I · Chapter XXIII — Of What Befell Don Quixote in the Sierra Morena, which was One of the Rarest Adventures Related in This Veracious History", startPage: 23, endPage: 23, schemaDetails: { scene: "Part I · Chapter XXIII — Of What Befell Don Quixote in the Sierra Morena, which was One of the Rarest Adventures Related in This Veracious History" } },
    { id: "24", number: 24, title: "Part I · Chapter XXIV — In which is Continued the Adventure of the Sierra Morena", subtitle: "Part I · Chapter XXIV — In which is Continued the Adventure of the Sierra Morena", startPage: 24, endPage: 24, schemaDetails: { scene: "Part I · Chapter XXIV — In which is Continued the Adventure of the Sierra Morena" } },
    { id: "25", number: 25, title: "Part I · Chapter XXV — Which Treats of the Strange Things that Happened to the Stout Knight of La Mancha in the Sierra Morena, and of his Imitation of the Penance of Beltenebros", subtitle: "Part I · Chapter XXV — Which Treats of the Strange Things that Happened to the Stout Knight of La Mancha in the Sierra Morena, and of his Imitation of the Penance of Beltenebros", startPage: 25, endPage: 25, schemaDetails: { scene: "Part I · Chapter XXV — Which Treats of the Strange Things that Happened to the Stout Knight of La Mancha in the Sierra Morena, and of his Imitation of the Penance of Beltenebros" } },
    { id: "26", number: 26, title: "Part I · Chapter XXVI — In which Are Continued the Refinements Wherewith Don Quixote Played the Part of a Lover in the Sierra Morena", subtitle: "Part I · Chapter XXVI — In which Are Continued the Refinements Wherewith Don Quixote Played the Part of a Lover in the Sierra Morena", startPage: 26, endPage: 26, schemaDetails: { scene: "Part I · Chapter XXVI — In which Are Continued the Refinements Wherewith Don Quixote Played the Part of a Lover in the Sierra Morena" } },
    { id: "27", number: 27, title: "Part I · Chapter XXVII — Of How the Curate and the Barber Proceeded with Their Scheme; Together with Other Matters Worthy of Record in This Great History", subtitle: "Part I · Chapter XXVII — Of How the Curate and the Barber Proceeded with Their Scheme; Together with Other Matters Worthy of Record in This Great History", startPage: 27, endPage: 27, schemaDetails: { scene: "Part I · Chapter XXVII — Of How the Curate and the Barber Proceeded with Their Scheme; Together with Other Matters Worthy of Record in This Great History" } },
    { id: "28", number: 28, title: "Part I · Chapter XXVIII — Which Treats of the Strange and Delightful Adventure that Befell the Curate and the Barber in the Same Sierra", subtitle: "Part I · Chapter XXVIII — Which Treats of the Strange and Delightful Adventure that Befell the Curate and the Barber in the Same Sierra", startPage: 28, endPage: 28, schemaDetails: { scene: "Part I · Chapter XXVIII — Which Treats of the Strange and Delightful Adventure that Befell the Curate and the Barber in the Same Sierra" } },
    { id: "29", number: 29, title: "Part I · Chapter XXIX — Which Treats of the Droll Device and Method Adopted to Extricate Our Love-stricken Knight from the Severe Penance he Had Imposed upon Himself", subtitle: "Part I · Chapter XXIX — Which Treats of the Droll Device and Method Adopted to Extricate Our Love-stricken Knight from the Severe Penance he Had Imposed upon Himself", startPage: 29, endPage: 29, schemaDetails: { scene: "Part I · Chapter XXIX — Which Treats of the Droll Device and Method Adopted to Extricate Our Love-stricken Knight from the Severe Penance he Had Imposed upon Himself" } },
    { id: "30", number: 30, title: "Part I · Chapter XXX — Which Treats of Address Displayed by the Fair Dorothea, with Other Matters Pleasant and Amusing", subtitle: "Part I · Chapter XXX — Which Treats of Address Displayed by the Fair Dorothea, with Other Matters Pleasant and Amusing", startPage: 30, endPage: 30, schemaDetails: { scene: "Part I · Chapter XXX — Which Treats of Address Displayed by the Fair Dorothea, with Other Matters Pleasant and Amusing" } },
    { id: "31", number: 31, title: "Part I · Chapter XXXI — Of the Delectable Discussion Between Don Quixote and Sancho Panza, his Squire, Together with Other Incidents", subtitle: "Part I · Chapter XXXI — Of the Delectable Discussion Between Don Quixote and Sancho Panza, his Squire, Together with Other Incidents", startPage: 31, endPage: 31, schemaDetails: { scene: "Part I · Chapter XXXI — Of the Delectable Discussion Between Don Quixote and Sancho Panza, his Squire, Together with Other Incidents" } },
    { id: "32", number: 32, title: "Part I · Chapter XXXII — Which Treats of What Befell Don Quixote’s Party at the Inn", subtitle: "Part I · Chapter XXXII — Which Treats of What Befell Don Quixote’s Party at the Inn", startPage: 32, endPage: 32, schemaDetails: { scene: "Part I · Chapter XXXII — Which Treats of What Befell Don Quixote’s Party at the Inn" } },
    { id: "33", number: 33, title: "Part I · Chapter XXXIII — In which is Related the Novel of “the Ill-advised Curiosity”", subtitle: "Part I · Chapter XXXIII — In which is Related the Novel of “the Ill-advised Curiosity”", startPage: 33, endPage: 33, schemaDetails: { scene: "Part I · Chapter XXXIII — In which is Related the Novel of “the Ill-advised Curiosity”" } },
    { id: "34", number: 34, title: "Part I · Chapter XXXIV — In which is Continued the Novel of “the Ill-advised Curiosity”", subtitle: "Part I · Chapter XXXIV — In which is Continued the Novel of “the Ill-advised Curiosity”", startPage: 34, endPage: 34, schemaDetails: { scene: "Part I · Chapter XXXIV — In which is Continued the Novel of “the Ill-advised Curiosity”" } },
    { id: "35", number: 35, title: "Part I · Chapter XXXV — Which Treats of the Heroic and Prodigious Battle Don Quixote Had with Certain Skins of Red Wine, and Brings the Novel of “the Ill-advised Curiosity” to a Close", subtitle: "Part I · Chapter XXXV — Which Treats of the Heroic and Prodigious Battle Don Quixote Had with Certain Skins of Red Wine, and Brings the Novel of “the Ill-advised Curiosity” to a Close", startPage: 35, endPage: 35, schemaDetails: { scene: "Part I · Chapter XXXV — Which Treats of the Heroic and Prodigious Battle Don Quixote Had with Certain Skins of Red Wine, and Brings the Novel of “the Ill-advised Curiosity” to a Close" } },
    { id: "36", number: 36, title: "Part I · Chapter XXXVI — Which Treats of More Curious Incidents that Occurred at the Inn", subtitle: "Part I · Chapter XXXVI — Which Treats of More Curious Incidents that Occurred at the Inn", startPage: 36, endPage: 36, schemaDetails: { scene: "Part I · Chapter XXXVI — Which Treats of More Curious Incidents that Occurred at the Inn" } },
    { id: "37", number: 37, title: "Part I · Chapter XXXVII — In which is Continued the Story of the Famous Princess Micomicona, with Other Droll Adventures", subtitle: "Part I · Chapter XXXVII — In which is Continued the Story of the Famous Princess Micomicona, with Other Droll Adventures", startPage: 37, endPage: 37, schemaDetails: { scene: "Part I · Chapter XXXVII — In which is Continued the Story of the Famous Princess Micomicona, with Other Droll Adventures" } },
    { id: "38", number: 38, title: "Part I · Chapter XXXVIII — Which Treats of the Curious Discourse Don Quixote Delivered on Arms and Letters", subtitle: "Part I · Chapter XXXVIII — Which Treats of the Curious Discourse Don Quixote Delivered on Arms and Letters", startPage: 38, endPage: 38, schemaDetails: { scene: "Part I · Chapter XXXVIII — Which Treats of the Curious Discourse Don Quixote Delivered on Arms and Letters" } },
    { id: "39", number: 39, title: "Part I · Chapter XXXIX — Wherein the Captive Relates his Life and Adventures", subtitle: "Part I · Chapter XXXIX — Wherein the Captive Relates his Life and Adventures", startPage: 39, endPage: 39, schemaDetails: { scene: "Part I · Chapter XXXIX — Wherein the Captive Relates his Life and Adventures" } },
    { id: "40", number: 40, title: "Part I · Chapter XL — In which the Story of the Captive is Continued.", subtitle: "Part I · Chapter XL — In which the Story of the Captive is Continued.", startPage: 40, endPage: 40, schemaDetails: { scene: "Part I · Chapter XL — In which the Story of the Captive is Continued." } },
    { id: "41", number: 41, title: "Part I · Chapter XLI — In which the Captive Still Continues his Adventures", subtitle: "Part I · Chapter XLI — In which the Captive Still Continues his Adventures", startPage: 41, endPage: 41, schemaDetails: { scene: "Part I · Chapter XLI — In which the Captive Still Continues his Adventures" } },
    { id: "42", number: 42, title: "Part I · Chapter XLII — Which Treats of What Further Took Place in the Inn, and of Several Other Things Worth Knowing", subtitle: "Part I · Chapter XLII — Which Treats of What Further Took Place in the Inn, and of Several Other Things Worth Knowing", startPage: 42, endPage: 42, schemaDetails: { scene: "Part I · Chapter XLII — Which Treats of What Further Took Place in the Inn, and of Several Other Things Worth Knowing" } },
    { id: "43", number: 43, title: "Part I · Chapter XLIII — Wherein is Related the Pleasant Story of the Muleteer, Together with Other Strange Things that Came to Pass in the Inn", subtitle: "Part I · Chapter XLIII — Wherein is Related the Pleasant Story of the Muleteer, Together with Other Strange Things that Came to Pass in the Inn", startPage: 43, endPage: 43, schemaDetails: { scene: "Part I · Chapter XLIII — Wherein is Related the Pleasant Story of the Muleteer, Together with Other Strange Things that Came to Pass in the Inn" } },
    { id: "44", number: 44, title: "Part I · Chapter XLIV — In which Are Continued the Unheard-of Adventures of the Inn", subtitle: "Part I · Chapter XLIV — In which Are Continued the Unheard-of Adventures of the Inn", startPage: 44, endPage: 44, schemaDetails: { scene: "Part I · Chapter XLIV — In which Are Continued the Unheard-of Adventures of the Inn" } },
    { id: "45", number: 45, title: "Part I · Chapter XLV — In which the Doubtful Question of Mambrino’s Helmet and the Pack-saddle is Finally Settled, with Other Adventures that Occurred in Truth and Earnest", subtitle: "Part I · Chapter XLV — In which the Doubtful Question of Mambrino’s Helmet and the Pack-saddle is Finally Settled, with Other Adventures that Occurred in Truth and Earnest", startPage: 45, endPage: 45, schemaDetails: { scene: "Part I · Chapter XLV — In which the Doubtful Question of Mambrino’s Helmet and the Pack-saddle is Finally Settled, with Other Adventures that Occurred in Truth and Earnest" } },
    { id: "46", number: 46, title: "Part I · Chapter XLVI — Of the End of the Notable Adventure of the Officers of the Holy Brotherhood; and of the Great Ferocity of Our Worthy Knight, Don Quixote", subtitle: "Part I · Chapter XLVI — Of the End of the Notable Adventure of the Officers of the Holy Brotherhood; and of the Great Ferocity of Our Worthy Knight, Don Quixote", startPage: 46, endPage: 46, schemaDetails: { scene: "Part I · Chapter XLVI — Of the End of the Notable Adventure of the Officers of the Holy Brotherhood; and of the Great Ferocity of Our Worthy Knight, Don Quixote" } },
    { id: "47", number: 47, title: "Part I · Chapter XLVII — Of the Strange Manner in which Don Quixote of La Mancha was Carried Away Enchanted, Together with Other Remarkable Incidents", subtitle: "Part I · Chapter XLVII — Of the Strange Manner in which Don Quixote of La Mancha was Carried Away Enchanted, Together with Other Remarkable Incidents", startPage: 47, endPage: 47, schemaDetails: { scene: "Part I · Chapter XLVII — Of the Strange Manner in which Don Quixote of La Mancha was Carried Away Enchanted, Together with Other Remarkable Incidents" } },
    { id: "48", number: 48, title: "Part I · Chapter XLVIII — In which the Canon Pursues the Subject of the Books of Chivalry, with Other Matters Worthy of his Wit", subtitle: "Part I · Chapter XLVIII — In which the Canon Pursues the Subject of the Books of Chivalry, with Other Matters Worthy of his Wit", startPage: 48, endPage: 48, schemaDetails: { scene: "Part I · Chapter XLVIII — In which the Canon Pursues the Subject of the Books of Chivalry, with Other Matters Worthy of his Wit" } },
    { id: "49", number: 49, title: "Part I · Chapter XLIX — Which Treats of the Shrewd Conversation which Sancho Panza Held with his Master Don Quixote", subtitle: "Part I · Chapter XLIX — Which Treats of the Shrewd Conversation which Sancho Panza Held with his Master Don Quixote", startPage: 49, endPage: 49, schemaDetails: { scene: "Part I · Chapter XLIX — Which Treats of the Shrewd Conversation which Sancho Panza Held with his Master Don Quixote" } },
    { id: "50", number: 50, title: "Part I · Chapter L — Of the Shrewd Controversy which Don Quixote and the Canon Held, Together with Other Incidents", subtitle: "Part I · Chapter L — Of the Shrewd Controversy which Don Quixote and the Canon Held, Together with Other Incidents", startPage: 50, endPage: 50, schemaDetails: { scene: "Part I · Chapter L — Of the Shrewd Controversy which Don Quixote and the Canon Held, Together with Other Incidents" } },
    { id: "51", number: 51, title: "Part I · Chapter LI — Which Deals with What the Goatherd Told Those Who Were Carrying Off Don Quixote", subtitle: "Part I · Chapter LI — Which Deals with What the Goatherd Told Those Who Were Carrying Off Don Quixote", startPage: 51, endPage: 51, schemaDetails: { scene: "Part I · Chapter LI — Which Deals with What the Goatherd Told Those Who Were Carrying Off Don Quixote" } },
    { id: "52", number: 52, title: "Part I · Chapter LII — Of the Quarrel that Don Quixote Had with the Goatherd, Together with the Rare Adventure of the Penitents, which with an Expenditure of Sweat he Brought to a Happy Conclusion", subtitle: "Part I · Chapter LII — Of the Quarrel that Don Quixote Had with the Goatherd, Together with the Rare Adventure of the Penitents, which with an Expenditure of Sweat he Brought to a Happy Conclusion", startPage: 52, endPage: 52, schemaDetails: { scene: "Part I · Chapter LII — Of the Quarrel that Don Quixote Had with the Goatherd, Together with the Rare Adventure of the Penitents, which with an Expenditure of Sweat he Brought to a Happy Conclusion" } },
    { id: "53", number: 53, title: "Part II · Chapter I — Of the Interview the Curate and the Barber Had with Don Quixote About his Malady", subtitle: "Part II · Chapter I — Of the Interview the Curate and the Barber Had with Don Quixote About his Malady", startPage: 53, endPage: 53, schemaDetails: { scene: "Part II · Chapter I — Of the Interview the Curate and the Barber Had with Don Quixote About his Malady" } },
    { id: "54", number: 54, title: "Part II · Chapter II — Which Treats of the Notable Altercation which Sancho Panza Had with Don Quixote’s Niece, and Housekeeper, Together with Other Droll Matters", subtitle: "Part II · Chapter II — Which Treats of the Notable Altercation which Sancho Panza Had with Don Quixote’s Niece, and Housekeeper, Together with Other Droll Matters", startPage: 54, endPage: 54, schemaDetails: { scene: "Part II · Chapter II — Which Treats of the Notable Altercation which Sancho Panza Had with Don Quixote’s Niece, and Housekeeper, Together with Other Droll Matters" } },
    { id: "55", number: 55, title: "Part II · Chapter III — Of the Laughable Conversation that Passed Between Don Quixote, Sancho Panza, and the Bachelor Samson Carrasco", subtitle: "Part II · Chapter III — Of the Laughable Conversation that Passed Between Don Quixote, Sancho Panza, and the Bachelor Samson Carrasco", startPage: 55, endPage: 55, schemaDetails: { scene: "Part II · Chapter III — Of the Laughable Conversation that Passed Between Don Quixote, Sancho Panza, and the Bachelor Samson Carrasco" } },
    { id: "56", number: 56, title: "Part II · Chapter IV — In which Sancho Panza Gives a Satisfactory Reply to the Doubts and Questions of the Bachelor Samson Carrasco, Together with Other Matters Worth Knowing and Telling", subtitle: "Part II · Chapter IV — In which Sancho Panza Gives a Satisfactory Reply to the Doubts and Questions of the Bachelor Samson Carrasco, Together with Other Matters Worth Knowing and Telling", startPage: 56, endPage: 56, schemaDetails: { scene: "Part II · Chapter IV — In which Sancho Panza Gives a Satisfactory Reply to the Doubts and Questions of the Bachelor Samson Carrasco, Together with Other Matters Worth Knowing and Telling" } },
    { id: "57", number: 57, title: "Part II · Chapter V — Of the Shrewd and Droll Conversation that Passed Between Sancho Panza and his Wife Teresa Panza, and Other Matters Worthy of Being Duly Recorded", subtitle: "Part II · Chapter V — Of the Shrewd and Droll Conversation that Passed Between Sancho Panza and his Wife Teresa Panza, and Other Matters Worthy of Being Duly Recorded", startPage: 57, endPage: 57, schemaDetails: { scene: "Part II · Chapter V — Of the Shrewd and Droll Conversation that Passed Between Sancho Panza and his Wife Teresa Panza, and Other Matters Worthy of Being Duly Recorded" } },
    { id: "58", number: 58, title: "Part II · Chapter VI — Of What Took Place Between Don Quixote and his Niece and Housekeeper; One of the Most Important Chapters in the Whole History", subtitle: "Part II · Chapter VI — Of What Took Place Between Don Quixote and his Niece and Housekeeper; One of the Most Important Chapters in the Whole History", startPage: 58, endPage: 58, schemaDetails: { scene: "Part II · Chapter VI — Of What Took Place Between Don Quixote and his Niece and Housekeeper; One of the Most Important Chapters in the Whole History" } },
    { id: "59", number: 59, title: "Part II · Chapter VII — Of What Passed Between Don Quixote and his Squire, Together with Other Very Notable Incidents", subtitle: "Part II · Chapter VII — Of What Passed Between Don Quixote and his Squire, Together with Other Very Notable Incidents", startPage: 59, endPage: 59, schemaDetails: { scene: "Part II · Chapter VII — Of What Passed Between Don Quixote and his Squire, Together with Other Very Notable Incidents" } },
    { id: "60", number: 60, title: "Part II · Chapter VIII — Wherein is Related What Befell Don Quixote on his Way to See his Lady Dulcinea Del Toboso", subtitle: "Part II · Chapter VIII — Wherein is Related What Befell Don Quixote on his Way to See his Lady Dulcinea Del Toboso", startPage: 60, endPage: 60, schemaDetails: { scene: "Part II · Chapter VIII — Wherein is Related What Befell Don Quixote on his Way to See his Lady Dulcinea Del Toboso" } },
    { id: "61", number: 61, title: "Part II · Chapter IX — Wherein is Related What Will Be Seen There", subtitle: "Part II · Chapter IX — Wherein is Related What Will Be Seen There", startPage: 61, endPage: 61, schemaDetails: { scene: "Part II · Chapter IX — Wherein is Related What Will Be Seen There" } },
    { id: "62", number: 62, title: "Part II · Chapter X — Wherein is Related the Crafty Device Sancho Adopted to Enchant the Lady Dulcinea, and Other Incidents as Ludicrous as They Are True", subtitle: "Part II · Chapter X — Wherein is Related the Crafty Device Sancho Adopted to Enchant the Lady Dulcinea, and Other Incidents as Ludicrous as They Are True", startPage: 62, endPage: 62, schemaDetails: { scene: "Part II · Chapter X — Wherein is Related the Crafty Device Sancho Adopted to Enchant the Lady Dulcinea, and Other Incidents as Ludicrous as They Are True" } },
    { id: "63", number: 63, title: "Part II · Chapter XI — Of the Strange Adventure which the Valiant Don Quixote Had with the Car or Cart of “the Cortes of Death”", subtitle: "Part II · Chapter XI — Of the Strange Adventure which the Valiant Don Quixote Had with the Car or Cart of “the Cortes of Death”", startPage: 63, endPage: 63, schemaDetails: { scene: "Part II · Chapter XI — Of the Strange Adventure which the Valiant Don Quixote Had with the Car or Cart of “the Cortes of Death”" } },
    { id: "64", number: 64, title: "Part II · Chapter XII — Of the Strange Adventure which Befell the Valiant Don Quixote with the Bold Knight of the Mirrors", subtitle: "Part II · Chapter XII — Of the Strange Adventure which Befell the Valiant Don Quixote with the Bold Knight of the Mirrors", startPage: 64, endPage: 64, schemaDetails: { scene: "Part II · Chapter XII — Of the Strange Adventure which Befell the Valiant Don Quixote with the Bold Knight of the Mirrors" } },
    { id: "65", number: 65, title: "Part II · Chapter XIII — In which is Continued the Adventure of the Knight of the Grove, Together with the Sensible, Original, and Tranquil Colloquy that Passed Between the Two Squires", subtitle: "Part II · Chapter XIII — In which is Continued the Adventure of the Knight of the Grove, Together with the Sensible, Original, and Tranquil Colloquy that Passed Between the Two Squires", startPage: 65, endPage: 65, schemaDetails: { scene: "Part II · Chapter XIII — In which is Continued the Adventure of the Knight of the Grove, Together with the Sensible, Original, and Tranquil Colloquy that Passed Between the Two Squires" } },
    { id: "66", number: 66, title: "Part II · Chapter XIV — Wherein is Continued the Adventure of the Knight of the Grove", subtitle: "Part II · Chapter XIV — Wherein is Continued the Adventure of the Knight of the Grove", startPage: 66, endPage: 66, schemaDetails: { scene: "Part II · Chapter XIV — Wherein is Continued the Adventure of the Knight of the Grove" } },
    { id: "67", number: 67, title: "Part II · Chapter XV — Wherein it is Told and Known Who the Knight of the Mirrors and his Squire Were", subtitle: "Part II · Chapter XV — Wherein it is Told and Known Who the Knight of the Mirrors and his Squire Were", startPage: 67, endPage: 67, schemaDetails: { scene: "Part II · Chapter XV — Wherein it is Told and Known Who the Knight of the Mirrors and his Squire Were" } },
    { id: "68", number: 68, title: "Part II · Chapter XVI — Of What Befell Don Quixote with a Discreet Gentleman of La Mancha", subtitle: "Part II · Chapter XVI — Of What Befell Don Quixote with a Discreet Gentleman of La Mancha", startPage: 68, endPage: 68, schemaDetails: { scene: "Part II · Chapter XVI — Of What Befell Don Quixote with a Discreet Gentleman of La Mancha" } },
    { id: "69", number: 69, title: "Part II · Chapter XVII — Wherein is Shown the Furthest and Highest Point which the Unexampled Courage of Don Quixote Reached or Could Reach; Together with the Happily Achieved Adventure of the Lions", subtitle: "Part II · Chapter XVII — Wherein is Shown the Furthest and Highest Point which the Unexampled Courage of Don Quixote Reached or Could Reach; Together with the Happily Achieved Adventure of the Lions", startPage: 69, endPage: 69, schemaDetails: { scene: "Part II · Chapter XVII — Wherein is Shown the Furthest and Highest Point which the Unexampled Courage of Don Quixote Reached or Could Reach; Together with the Happily Achieved Adventure of the Lions" } },
    { id: "70", number: 70, title: "Part II · Chapter XVIII — Of What Happened Don Quixote in the Castle or House of the Knight of the Green Gaban, Together with Other Matters Out of the Common", subtitle: "Part II · Chapter XVIII — Of What Happened Don Quixote in the Castle or House of the Knight of the Green Gaban, Together with Other Matters Out of the Common", startPage: 70, endPage: 70, schemaDetails: { scene: "Part II · Chapter XVIII — Of What Happened Don Quixote in the Castle or House of the Knight of the Green Gaban, Together with Other Matters Out of the Common" } },
    { id: "71", number: 71, title: "Part II · Chapter XIX — In which is Related the Adventure of the Enamoured Shepherd, Together with Other Truly Droll Incidents", subtitle: "Part II · Chapter XIX — In which is Related the Adventure of the Enamoured Shepherd, Together with Other Truly Droll Incidents", startPage: 71, endPage: 71, schemaDetails: { scene: "Part II · Chapter XIX — In which is Related the Adventure of the Enamoured Shepherd, Together with Other Truly Droll Incidents" } },
    { id: "72", number: 72, title: "Part II · Chapter XX — Wherein an Account is Given of the Wedding of Camacho the Rich, Together with the Incident of Basilio the Poor", subtitle: "Part II · Chapter XX — Wherein an Account is Given of the Wedding of Camacho the Rich, Together with the Incident of Basilio the Poor", startPage: 72, endPage: 72, schemaDetails: { scene: "Part II · Chapter XX — Wherein an Account is Given of the Wedding of Camacho the Rich, Together with the Incident of Basilio the Poor" } },
    { id: "73", number: 73, title: "Part II · Chapter XXI — In which Camacho’s Wedding is Continued, with Other Delightful Incidents", subtitle: "Part II · Chapter XXI — In which Camacho’s Wedding is Continued, with Other Delightful Incidents", startPage: 73, endPage: 73, schemaDetails: { scene: "Part II · Chapter XXI — In which Camacho’s Wedding is Continued, with Other Delightful Incidents" } },
    { id: "74", number: 74, title: "Part II · Chapter XXII — Wherein is Related the Grand Adventure of the Cave of Montesinos in the Heart of La Mancha, which the Valiant Don Quixote Brought to a Happy Termination", subtitle: "Part II · Chapter XXII — Wherein is Related the Grand Adventure of the Cave of Montesinos in the Heart of La Mancha, which the Valiant Don Quixote Brought to a Happy Termination", startPage: 74, endPage: 74, schemaDetails: { scene: "Part II · Chapter XXII — Wherein is Related the Grand Adventure of the Cave of Montesinos in the Heart of La Mancha, which the Valiant Don Quixote Brought to a Happy Termination" } },
    { id: "75", number: 75, title: "Part II · Chapter XXIII — Of the Wonderful Things the Incomparable Don Quixote Said he Saw in the Profound Cave of Montesinos, the Impossibility and Magnitude of which Cause This Adventure to Be Deemed Apocryphal", subtitle: "Part II · Chapter XXIII — Of the Wonderful Things the Incomparable Don Quixote Said he Saw in the Profound Cave of Montesinos, the Impossibility and Magnitude of which Cause This Adventure to Be Deemed Apocryphal", startPage: 75, endPage: 75, schemaDetails: { scene: "Part II · Chapter XXIII — Of the Wonderful Things the Incomparable Don Quixote Said he Saw in the Profound Cave of Montesinos, the Impossibility and Magnitude of which Cause This Adventure to Be Deemed Apocryphal" } },
    { id: "76", number: 76, title: "Part II · Chapter XXIV — Wherein Are Related a Thousand Trifling Matters, as Trivial as They Are Necessary to the Right Understanding of This Great History", subtitle: "Part II · Chapter XXIV — Wherein Are Related a Thousand Trifling Matters, as Trivial as They Are Necessary to the Right Understanding of This Great History", startPage: 76, endPage: 76, schemaDetails: { scene: "Part II · Chapter XXIV — Wherein Are Related a Thousand Trifling Matters, as Trivial as They Are Necessary to the Right Understanding of This Great History" } },
    { id: "77", number: 77, title: "Part II · Chapter XXV — Wherein is Set Down the Braying Adventure, and the Droll One of the Puppet-showman, Together with the Memorable Divinations of the Divining Ape", subtitle: "Part II · Chapter XXV — Wherein is Set Down the Braying Adventure, and the Droll One of the Puppet-showman, Together with the Memorable Divinations of the Divining Ape", startPage: 77, endPage: 77, schemaDetails: { scene: "Part II · Chapter XXV — Wherein is Set Down the Braying Adventure, and the Droll One of the Puppet-showman, Together with the Memorable Divinations of the Divining Ape" } },
    { id: "78", number: 78, title: "Part II · Chapter XXVI — Wherein is Continued the Droll Adventure of the Puppet-showman, Together with Other Things in Truth Right Good", subtitle: "Part II · Chapter XXVI — Wherein is Continued the Droll Adventure of the Puppet-showman, Together with Other Things in Truth Right Good", startPage: 78, endPage: 78, schemaDetails: { scene: "Part II · Chapter XXVI — Wherein is Continued the Droll Adventure of the Puppet-showman, Together with Other Things in Truth Right Good" } },
    { id: "79", number: 79, title: "Part II · Chapter XXVII — Wherein it is Shown Who Master Pedro and his Ape Were, Together with the Mishap Don Quixote Had in the Braying Adventure, which he Did Not Conclude as he Would Have Liked or as he Had Expected", subtitle: "Part II · Chapter XXVII — Wherein it is Shown Who Master Pedro and his Ape Were, Together with the Mishap Don Quixote Had in the Braying Adventure, which he Did Not Conclude as he Would Have Liked or as he Had Expected", startPage: 79, endPage: 79, schemaDetails: { scene: "Part II · Chapter XXVII — Wherein it is Shown Who Master Pedro and his Ape Were, Together with the Mishap Don Quixote Had in the Braying Adventure, which he Did Not Conclude as he Would Have Liked or as he Had Expected" } },
    { id: "80", number: 80, title: "Part II · Chapter XXVIII — Of Matters that Benengeli Says he Who Reads Them Will Know, If he Reads Them with Attention", subtitle: "Part II · Chapter XXVIII — Of Matters that Benengeli Says he Who Reads Them Will Know, If he Reads Them with Attention", startPage: 80, endPage: 80, schemaDetails: { scene: "Part II · Chapter XXVIII — Of Matters that Benengeli Says he Who Reads Them Will Know, If he Reads Them with Attention" } },
    { id: "81", number: 81, title: "Part II · Chapter XXIX — Of the Famous Adventure of the Enchanted Bark", subtitle: "Part II · Chapter XXIX — Of the Famous Adventure of the Enchanted Bark", startPage: 81, endPage: 81, schemaDetails: { scene: "Part II · Chapter XXIX — Of the Famous Adventure of the Enchanted Bark" } },
    { id: "82", number: 82, title: "Part II · Chapter XXX — Of Don Quixote’s Adventure with a Fair Huntress", subtitle: "Part II · Chapter XXX — Of Don Quixote’s Adventure with a Fair Huntress", startPage: 82, endPage: 82, schemaDetails: { scene: "Part II · Chapter XXX — Of Don Quixote’s Adventure with a Fair Huntress" } },
    { id: "83", number: 83, title: "Part II · Chapter XXXI — Which Treats of Many and Great Matters", subtitle: "Part II · Chapter XXXI — Which Treats of Many and Great Matters", startPage: 83, endPage: 83, schemaDetails: { scene: "Part II · Chapter XXXI — Which Treats of Many and Great Matters" } },
    { id: "84", number: 84, title: "Part II · Chapter XXXII — Of the Reply Don Quixote Gave his Censurer, with Other Incidents, Grave and Droll", subtitle: "Part II · Chapter XXXII — Of the Reply Don Quixote Gave his Censurer, with Other Incidents, Grave and Droll", startPage: 84, endPage: 84, schemaDetails: { scene: "Part II · Chapter XXXII — Of the Reply Don Quixote Gave his Censurer, with Other Incidents, Grave and Droll" } },
    { id: "85", number: 85, title: "Part II · Chapter XXXIII — Of the Delectable Discourse which the Duchess and her Damsels Held with Sancho Panza, Well Worth Reading and Noting", subtitle: "Part II · Chapter XXXIII — Of the Delectable Discourse which the Duchess and her Damsels Held with Sancho Panza, Well Worth Reading and Noting", startPage: 85, endPage: 85, schemaDetails: { scene: "Part II · Chapter XXXIII — Of the Delectable Discourse which the Duchess and her Damsels Held with Sancho Panza, Well Worth Reading and Noting" } },
    { id: "86", number: 86, title: "Part II · Chapter XXXIV — Which Relates How They Learned the Way in which They Were to Disenchant the Peerless Dulcinea Del Toboso, which is One of the Rarest Adventures in This Book", subtitle: "Part II · Chapter XXXIV — Which Relates How They Learned the Way in which They Were to Disenchant the Peerless Dulcinea Del Toboso, which is One of the Rarest Adventures in This Book", startPage: 86, endPage: 86, schemaDetails: { scene: "Part II · Chapter XXXIV — Which Relates How They Learned the Way in which They Were to Disenchant the Peerless Dulcinea Del Toboso, which is One of the Rarest Adventures in This Book" } },
    { id: "87", number: 87, title: "Part II · Chapter XXXV — Wherein is Continued the Instruction Given to Don Quixote Touching the Disenchantment of Dulcinea, Together with Other Marvellous Incidents", subtitle: "Part II · Chapter XXXV — Wherein is Continued the Instruction Given to Don Quixote Touching the Disenchantment of Dulcinea, Together with Other Marvellous Incidents", startPage: 87, endPage: 87, schemaDetails: { scene: "Part II · Chapter XXXV — Wherein is Continued the Instruction Given to Don Quixote Touching the Disenchantment of Dulcinea, Together with Other Marvellous Incidents" } },
    { id: "88", number: 88, title: "Part II · Chapter XXXVI — Wherein is Related the Strange and Undreamt-of Adventure of the Distressed Duenna, Alias the Countess Trifaldi, Together with a Letter which Sancho Panza Wrote to his Wife, Teresa Panza", subtitle: "Part II · Chapter XXXVI — Wherein is Related the Strange and Undreamt-of Adventure of the Distressed Duenna, Alias the Countess Trifaldi, Together with a Letter which Sancho Panza Wrote to his Wife, Teresa Panza", startPage: 88, endPage: 88, schemaDetails: { scene: "Part II · Chapter XXXVI — Wherein is Related the Strange and Undreamt-of Adventure of the Distressed Duenna, Alias the Countess Trifaldi, Together with a Letter which Sancho Panza Wrote to his Wife, Teresa Panza" } },
    { id: "89", number: 89, title: "Part II · Chapter XXXVII — Wherein is Continued the Notable Adventure of the Distressed Duenna", subtitle: "Part II · Chapter XXXVII — Wherein is Continued the Notable Adventure of the Distressed Duenna", startPage: 89, endPage: 89, schemaDetails: { scene: "Part II · Chapter XXXVII — Wherein is Continued the Notable Adventure of the Distressed Duenna" } },
    { id: "90", number: 90, title: "Part II · Chapter XXXVIII — Wherein is Told the Distressed Duenna’s Tale of her Misfortunes", subtitle: "Part II · Chapter XXXVIII — Wherein is Told the Distressed Duenna’s Tale of her Misfortunes", startPage: 90, endPage: 90, schemaDetails: { scene: "Part II · Chapter XXXVIII — Wherein is Told the Distressed Duenna’s Tale of her Misfortunes" } },
    { id: "91", number: 91, title: "Part II · Chapter XXXIX — In which the Trifaldi Continues her Marvellous and Memorable Story", subtitle: "Part II · Chapter XXXIX — In which the Trifaldi Continues her Marvellous and Memorable Story", startPage: 91, endPage: 91, schemaDetails: { scene: "Part II · Chapter XXXIX — In which the Trifaldi Continues her Marvellous and Memorable Story" } },
    { id: "92", number: 92, title: "Part II · Chapter XL — Of Matters Relating and Belonging to This Adventure and to This Memorable History", subtitle: "Part II · Chapter XL — Of Matters Relating and Belonging to This Adventure and to This Memorable History", startPage: 92, endPage: 92, schemaDetails: { scene: "Part II · Chapter XL — Of Matters Relating and Belonging to This Adventure and to This Memorable History" } },
    { id: "93", number: 93, title: "Part II · Chapter XLI — Of the Arrival of Clavileño and the End of This Protracted Adventure", subtitle: "Part II · Chapter XLI — Of the Arrival of Clavileño and the End of This Protracted Adventure", startPage: 93, endPage: 93, schemaDetails: { scene: "Part II · Chapter XLI — Of the Arrival of Clavileño and the End of This Protracted Adventure" } },
    { id: "94", number: 94, title: "Part II · Chapter XLII — Of the Counsels which Don Quixote Gave Sancho Panza Before he Set Out to Govern the Island, Together with Other Well-considered Matters", subtitle: "Part II · Chapter XLII — Of the Counsels which Don Quixote Gave Sancho Panza Before he Set Out to Govern the Island, Together with Other Well-considered Matters", startPage: 94, endPage: 94, schemaDetails: { scene: "Part II · Chapter XLII — Of the Counsels which Don Quixote Gave Sancho Panza Before he Set Out to Govern the Island, Together with Other Well-considered Matters" } },
    { id: "95", number: 95, title: "Part II · Chapter XLIII — Of the Second Set of Counsels Don Quixote Gave Sancho Panza", subtitle: "Part II · Chapter XLIII — Of the Second Set of Counsels Don Quixote Gave Sancho Panza", startPage: 95, endPage: 95, schemaDetails: { scene: "Part II · Chapter XLIII — Of the Second Set of Counsels Don Quixote Gave Sancho Panza" } },
    { id: "96", number: 96, title: "Part II · Chapter XLIV — How Sancho Panza was Conducted to his Government, and of the Strange Adventure that Befell Don Quixote in the Castle", subtitle: "Part II · Chapter XLIV — How Sancho Panza was Conducted to his Government, and of the Strange Adventure that Befell Don Quixote in the Castle", startPage: 96, endPage: 96, schemaDetails: { scene: "Part II · Chapter XLIV — How Sancho Panza was Conducted to his Government, and of the Strange Adventure that Befell Don Quixote in the Castle" } },
    { id: "97", number: 97, title: "Part II · Chapter XLV — Of How the Great Sancho Panza Took Possession of his Island, and of How he Made a Beginning in Governing", subtitle: "Part II · Chapter XLV — Of How the Great Sancho Panza Took Possession of his Island, and of How he Made a Beginning in Governing", startPage: 97, endPage: 97, schemaDetails: { scene: "Part II · Chapter XLV — Of How the Great Sancho Panza Took Possession of his Island, and of How he Made a Beginning in Governing" } },
    { id: "98", number: 98, title: "Part II · Chapter XLVI — Of the Terrible Bell and Cat Fright that Don Quixote Got in the Course of the Enamoured Altisidora’s Wooing", subtitle: "Part II · Chapter XLVI — Of the Terrible Bell and Cat Fright that Don Quixote Got in the Course of the Enamoured Altisidora’s Wooing", startPage: 98, endPage: 98, schemaDetails: { scene: "Part II · Chapter XLVI — Of the Terrible Bell and Cat Fright that Don Quixote Got in the Course of the Enamoured Altisidora’s Wooing" } },
    { id: "99", number: 99, title: "Part II · Chapter XLVII — Wherein is Continued the Account of How Sancho Panza Conducted Himself in his Government", subtitle: "Part II · Chapter XLVII — Wherein is Continued the Account of How Sancho Panza Conducted Himself in his Government", startPage: 99, endPage: 99, schemaDetails: { scene: "Part II · Chapter XLVII — Wherein is Continued the Account of How Sancho Panza Conducted Himself in his Government" } },
    { id: "100", number: 100, title: "Part II · Chapter XLVIII — Of What Befell Don Quixote with Doña Rodriguez, the Duchess’s Duenna, Together with Other Occurrences Worthy of Record and Eternal Remembrance", subtitle: "Part II · Chapter XLVIII — Of What Befell Don Quixote with Doña Rodriguez, the Duchess’s Duenna, Together with Other Occurrences Worthy of Record and Eternal Remembrance", startPage: 100, endPage: 100, schemaDetails: { scene: "Part II · Chapter XLVIII — Of What Befell Don Quixote with Doña Rodriguez, the Duchess’s Duenna, Together with Other Occurrences Worthy of Record and Eternal Remembrance" } },
    { id: "101", number: 101, title: "Part II · Chapter XLIX — Of What Happened Sancho in Making the Round of his Island", subtitle: "Part II · Chapter XLIX — Of What Happened Sancho in Making the Round of his Island", startPage: 101, endPage: 101, schemaDetails: { scene: "Part II · Chapter XLIX — Of What Happened Sancho in Making the Round of his Island" } },
    { id: "102", number: 102, title: "Part II · Chapter L — Wherein is Set Forth Who the Enchanters and Executioners Were Who Flogged the Duenna and Pinched Don Quixote, and Also What Befell the Page Who Carried the Letter to Teresa Panza, Sancho Panza’s Wife", subtitle: "Part II · Chapter L — Wherein is Set Forth Who the Enchanters and Executioners Were Who Flogged the Duenna and Pinched Don Quixote, and Also What Befell the Page Who Carried the Letter to Teresa Panza, Sancho Panza’s Wife", startPage: 102, endPage: 102, schemaDetails: { scene: "Part II · Chapter L — Wherein is Set Forth Who the Enchanters and Executioners Were Who Flogged the Duenna and Pinched Don Quixote, and Also What Befell the Page Who Carried the Letter to Teresa Panza, Sancho Panza’s Wife" } },
    { id: "103", number: 103, title: "Part II · Chapter LI — Of the Progress of Sancho’s Government, and Other Such Entertaining Matters", subtitle: "Part II · Chapter LI — Of the Progress of Sancho’s Government, and Other Such Entertaining Matters", startPage: 103, endPage: 103, schemaDetails: { scene: "Part II · Chapter LI — Of the Progress of Sancho’s Government, and Other Such Entertaining Matters" } },
    { id: "104", number: 104, title: "Part II · Chapter LII — Wherein is Related the Adventure of the Second Distressed or Afflicted Duenna, Otherwise Called Doña Rodriguez", subtitle: "Part II · Chapter LII — Wherein is Related the Adventure of the Second Distressed or Afflicted Duenna, Otherwise Called Doña Rodriguez", startPage: 104, endPage: 104, schemaDetails: { scene: "Part II · Chapter LII — Wherein is Related the Adventure of the Second Distressed or Afflicted Duenna, Otherwise Called Doña Rodriguez" } },
    { id: "105", number: 105, title: "Part II · Chapter LIII — Of the Troublous End and Termination Sancho Panza’s Government Came to", subtitle: "Part II · Chapter LIII — Of the Troublous End and Termination Sancho Panza’s Government Came to", startPage: 105, endPage: 105, schemaDetails: { scene: "Part II · Chapter LIII — Of the Troublous End and Termination Sancho Panza’s Government Came to" } },
    { id: "106", number: 106, title: "Part II · Chapter LIV — Which Deals with Matters Relating to This History and No Other", subtitle: "Part II · Chapter LIV — Which Deals with Matters Relating to This History and No Other", startPage: 106, endPage: 106, schemaDetails: { scene: "Part II · Chapter LIV — Which Deals with Matters Relating to This History and No Other" } },
    { id: "107", number: 107, title: "Part II · Chapter LV — Of What Befell Sancho on the Road, and Other Things that Cannot Be Surpassed", subtitle: "Part II · Chapter LV — Of What Befell Sancho on the Road, and Other Things that Cannot Be Surpassed", startPage: 107, endPage: 107, schemaDetails: { scene: "Part II · Chapter LV — Of What Befell Sancho on the Road, and Other Things that Cannot Be Surpassed" } },
    { id: "108", number: 108, title: "Part II · Chapter LVI — Of the Prodigious and Unparalleled Battle that Took Place Between Don Quixote of La Mancha and the Lacquey Tosilos in Defence of the Daughter of Doña Rodriguez", subtitle: "Part II · Chapter LVI — Of the Prodigious and Unparalleled Battle that Took Place Between Don Quixote of La Mancha and the Lacquey Tosilos in Defence of the Daughter of Doña Rodriguez", startPage: 108, endPage: 108, schemaDetails: { scene: "Part II · Chapter LVI — Of the Prodigious and Unparalleled Battle that Took Place Between Don Quixote of La Mancha and the Lacquey Tosilos in Defence of the Daughter of Doña Rodriguez" } },
    { id: "109", number: 109, title: "Part II · Chapter LVII — Which Treats of How Don Quixote Took Leave of the Duke, and of What Followed with the Witty and Impudent Altisidora, One of the Duchess’s Damsels", subtitle: "Part II · Chapter LVII — Which Treats of How Don Quixote Took Leave of the Duke, and of What Followed with the Witty and Impudent Altisidora, One of the Duchess’s Damsels", startPage: 109, endPage: 109, schemaDetails: { scene: "Part II · Chapter LVII — Which Treats of How Don Quixote Took Leave of the Duke, and of What Followed with the Witty and Impudent Altisidora, One of the Duchess’s Damsels" } },
    { id: "110", number: 110, title: "Part II · Chapter LVIII — Which Tells How Adventures Came Crowding on Don Quixote in Such Numbers that They Gave One Another No Breathing-time", subtitle: "Part II · Chapter LVIII — Which Tells How Adventures Came Crowding on Don Quixote in Such Numbers that They Gave One Another No Breathing-time", startPage: 110, endPage: 110, schemaDetails: { scene: "Part II · Chapter LVIII — Which Tells How Adventures Came Crowding on Don Quixote in Such Numbers that They Gave One Another No Breathing-time" } },
    { id: "111", number: 111, title: "Part II · Chapter LIX — Wherein is Related the Strange Thing, which May Be Regarded as an Adventure, that Happened Don Quixote", subtitle: "Part II · Chapter LIX — Wherein is Related the Strange Thing, which May Be Regarded as an Adventure, that Happened Don Quixote", startPage: 111, endPage: 111, schemaDetails: { scene: "Part II · Chapter LIX — Wherein is Related the Strange Thing, which May Be Regarded as an Adventure, that Happened Don Quixote" } },
    { id: "112", number: 112, title: "Part II · Chapter LX — Of What Happened Don Quixote on his Way to Barcelona", subtitle: "Part II · Chapter LX — Of What Happened Don Quixote on his Way to Barcelona", startPage: 112, endPage: 112, schemaDetails: { scene: "Part II · Chapter LX — Of What Happened Don Quixote on his Way to Barcelona" } },
    { id: "113", number: 113, title: "Part II · Chapter LXI — Of What Happened Don Quixote on Entering Barcelona, Together with Other Matters that Partake of the True Rather Than of the Ingenious", subtitle: "Part II · Chapter LXI — Of What Happened Don Quixote on Entering Barcelona, Together with Other Matters that Partake of the True Rather Than of the Ingenious", startPage: 113, endPage: 113, schemaDetails: { scene: "Part II · Chapter LXI — Of What Happened Don Quixote on Entering Barcelona, Together with Other Matters that Partake of the True Rather Than of the Ingenious" } },
    { id: "114", number: 114, title: "Part II · Chapter LXII — Which Deals with the Adventure of the Enchanted Head, Together with Other Trivial Matters which Cannot Be Left Untold", subtitle: "Part II · Chapter LXII — Which Deals with the Adventure of the Enchanted Head, Together with Other Trivial Matters which Cannot Be Left Untold", startPage: 114, endPage: 114, schemaDetails: { scene: "Part II · Chapter LXII — Which Deals with the Adventure of the Enchanted Head, Together with Other Trivial Matters which Cannot Be Left Untold" } },
    { id: "115", number: 115, title: "Part II · Chapter LXIII — Of the Mishap that Befell Sancho Panza Through the Visit to the Galleys, and the Strange Adventure of the Fair Morisco", subtitle: "Part II · Chapter LXIII — Of the Mishap that Befell Sancho Panza Through the Visit to the Galleys, and the Strange Adventure of the Fair Morisco", startPage: 115, endPage: 115, schemaDetails: { scene: "Part II · Chapter LXIII — Of the Mishap that Befell Sancho Panza Through the Visit to the Galleys, and the Strange Adventure of the Fair Morisco" } },
    { id: "116", number: 116, title: "Part II · Chapter LXIV — Treating of the Adventure which Gave Don Quixote More Unhappiness Than All that Had Hitherto Befallen Him", subtitle: "Part II · Chapter LXIV — Treating of the Adventure which Gave Don Quixote More Unhappiness Than All that Had Hitherto Befallen Him", startPage: 116, endPage: 116, schemaDetails: { scene: "Part II · Chapter LXIV — Treating of the Adventure which Gave Don Quixote More Unhappiness Than All that Had Hitherto Befallen Him" } },
    { id: "117", number: 117, title: "Part II · Chapter LXV — Wherein is Made Known Who the Knight of the White Moon Was; Likewise Don Gregorio’s Release, and Other Events", subtitle: "Part II · Chapter LXV — Wherein is Made Known Who the Knight of the White Moon Was; Likewise Don Gregorio’s Release, and Other Events", startPage: 117, endPage: 117, schemaDetails: { scene: "Part II · Chapter LXV — Wherein is Made Known Who the Knight of the White Moon Was; Likewise Don Gregorio’s Release, and Other Events" } },
    { id: "118", number: 118, title: "Part II · Chapter LXVI — Which Treats of What he Who Reads Will See, or What he Who Has it Read to Him Will Hear", subtitle: "Part II · Chapter LXVI — Which Treats of What he Who Reads Will See, or What he Who Has it Read to Him Will Hear", startPage: 118, endPage: 118, schemaDetails: { scene: "Part II · Chapter LXVI — Which Treats of What he Who Reads Will See, or What he Who Has it Read to Him Will Hear" } },
    { id: "119", number: 119, title: "Part II · Chapter LXVII — Of the Resolution Don Quixote Formed to Turn Shepherd and Take to a Life in the Fields While the Year for which he Had Given his Word was Running Its Course; with Other Events Truly Delectable and Happy", subtitle: "Part II · Chapter LXVII — Of the Resolution Don Quixote Formed to Turn Shepherd and Take to a Life in the Fields While the Year for which he Had Given his Word was Running Its Course; with Other Events Truly Delectable and Happy", startPage: 119, endPage: 119, schemaDetails: { scene: "Part II · Chapter LXVII — Of the Resolution Don Quixote Formed to Turn Shepherd and Take to a Life in the Fields While the Year for which he Had Given his Word was Running Its Course; with Other Events Truly Delectable and Happy" } },
    { id: "120", number: 120, title: "Part II · Chapter LXVIII — Of the Bristly Adventure that Befell Don Quixote", subtitle: "Part II · Chapter LXVIII — Of the Bristly Adventure that Befell Don Quixote", startPage: 120, endPage: 120, schemaDetails: { scene: "Part II · Chapter LXVIII — Of the Bristly Adventure that Befell Don Quixote" } },
    { id: "121", number: 121, title: "Part II · Chapter LXIX — Of the Strangest and Most Extraordinary Adventure that Befell Don Quixote in the Whole Course of This Great History", subtitle: "Part II · Chapter LXIX — Of the Strangest and Most Extraordinary Adventure that Befell Don Quixote in the Whole Course of This Great History", startPage: 121, endPage: 121, schemaDetails: { scene: "Part II · Chapter LXIX — Of the Strangest and Most Extraordinary Adventure that Befell Don Quixote in the Whole Course of This Great History" } },
    { id: "122", number: 122, title: "Part II · Chapter LXX — Which Follows Sixty-nine and Deals with Matters Indispensable for the Clear Comprehension of This History", subtitle: "Part II · Chapter LXX — Which Follows Sixty-nine and Deals with Matters Indispensable for the Clear Comprehension of This History", startPage: 122, endPage: 122, schemaDetails: { scene: "Part II · Chapter LXX — Which Follows Sixty-nine and Deals with Matters Indispensable for the Clear Comprehension of This History" } },
    { id: "123", number: 123, title: "Part II · Chapter LXXI — Of What Passed Between Don Quixote and his Squire Sancho on the Way to Their Village", subtitle: "Part II · Chapter LXXI — Of What Passed Between Don Quixote and his Squire Sancho on the Way to Their Village", startPage: 123, endPage: 123, schemaDetails: { scene: "Part II · Chapter LXXI — Of What Passed Between Don Quixote and his Squire Sancho on the Way to Their Village" } },
    { id: "124", number: 124, title: "Part II · Chapter LXXII — Of How Don Quixote and Sancho Reached Their Village", subtitle: "Part II · Chapter LXXII — Of How Don Quixote and Sancho Reached Their Village", startPage: 124, endPage: 124, schemaDetails: { scene: "Part II · Chapter LXXII — Of How Don Quixote and Sancho Reached Their Village" } },
    { id: "125", number: 125, title: "Part II · Chapter LXXIII — Of the Omens Don Quixote Had as he Entered his Own Village, and Other Incidents that Embellish and Give a Colour to This Great History", subtitle: "Part II · Chapter LXXIII — Of the Omens Don Quixote Had as he Entered his Own Village, and Other Incidents that Embellish and Give a Colour to This Great History", startPage: 125, endPage: 125, schemaDetails: { scene: "Part II · Chapter LXXIII — Of the Omens Don Quixote Had as he Entered his Own Village, and Other Incidents that Embellish and Give a Colour to This Great History" } },
    { id: "126", number: 126, title: "Part II · Chapter LXXIV — Of How Don Quixote Fell Sick, and of the Will he Made, and How he Died", subtitle: "Part II · Chapter LXXIV — Of How Don Quixote Fell Sick, and of the Will he Made, and How he Died", startPage: 126, endPage: 126, schemaDetails: { scene: "Part II · Chapter LXXIV — Of How Don Quixote Fell Sick, and of the Will he Made, and How he Died" } }
  ],
  registers: DON_QUIXOTE_REGISTERS,
};


/**
 * The Life and Opinions of Tristram Shandy, Gentleman (1759), Laurence Sterne.
 * Indexing: chapter-group.line: page_number = sequential chapter-group unit 1-58 (never crossing a volume boundary), line_number = synthetic coordinate 1/16/31/46/61/76. Folder chapter_NNN = group unit; unit_title and book field carry volume and chapter range.
 * 348 annotations across 58 chapter-group units
 * (348 verbatim target phrases, 0 topic anchors).
 * Public domain: canonical Gutenberg EPUB checksum-pinned.
 */
export const TRISTRAM_SHANDY_REGISTERS: AnalyticalRegister[] = [
  { id: "digression-and-time", name: "Digression & time", category: 'Analytical Register', description: "A life that cannot get itself told for the digressions it requires.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "hobby-horses", name: "Hobby-horses", category: 'Analytical Register', description: "Walter's theories, Toby's fortifications and every man's ruling obsession.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "association-of-ideas", name: "Association of ideas", category: 'Analytical Register', description: "Locke's doctrine as narrative engine: one idea begetting the next.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "typographic-play", name: "Typographic play", category: 'Analytical Register', description: "Black pages, marbled pages, asterisks and the book as object.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "learned-wit-and-sermons", name: "Learned wit & sermons", category: 'Analytical Register', description: "Sermons, oaths, curses and eighteenth-century learned comedy.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "toby-trim-and-fortification", name: "Toby, Trim & fortification", category: 'Analytical Register', description: "Uncle Toby, Corporal Trim and the bowling-green sieges.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "body-accidents-and-names", name: "Body, accidents & names", category: 'Analytical Register', description: "Noses, windows, christenings and the accidents that make a life.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "reader-address", name: "Reader address", category: 'Analytical Register', description: "Madam, Sir: the reader buttonholed, scolded and made accomplice.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const TRISTRAM_SHANDY: WorkDefinition = {
  id: "tristram-shandy",
  title: "The Life and Opinions of Tristram Shandy, Gentleman",
  shortTitle: "Tristram Shandy",
  author: "Laurence Sterne",
  year: 1759,
  language: 'en',
  description: "Sterne's digressive life and opinions: nine volumes grouped length-scaled into 58 chapter-group units, indexed by group and synthetic line.",
  isPublicDomain: true,
  copyrightNotice: "Laurence Sterne, vols. I-IX 1759-1767; Everyman (1912) text with George Saintsbury introduction, Project Gutenberg #39270, public domain in the United States. Scholarly annotations distributed under CC BY-SA 4.0.",
  totalPages: 58,
  startPage: 1,
  divisionType: "chapter-group",
  citationFormat: "TS {page}.{line}",
  defaultEpubUrl: "https://www.gutenberg.org/cache/epub/39270/pg39270.epub",
  archiveUrl: "https://www.gutenberg.org/cache/epub/39270/pg39270.epub",
  epubSha256: "2bccb9b4e9a893dc1df47b2708c28f9e4c8794bf8776aa1fbbe452e362195fb2",
  epubSizeBytes: 594677,
  alternateEpubUrls: [
    { label: "Project Gutenberg canonical EPUB (checksum pin)", url: "https://www.gutenberg.org/cache/epub/39270/pg39270.epub", type: 'direct_download', note: "Pinned canonical file hashed 2026-12-28. Gutenberg regenerates EPUBs occasionally, so a future download may checksum-mismatch until the pin is refreshed; Gutenberg sends no CORS headers, so download it, then load the file locally — its SHA-256 is verified against the pin.", sha256: "2bccb9b4e9a893dc1df47b2708c28f9e4c8794bf8776aa1fbbe452e362195fb2" },
  ],
  epubFilename: "pg39270.epub",
  annotationsPath: "annotations/tristram-shandy",
  coverColor: "teal",
  divisions: [
    { id: "1", number: 1, title: "Volume I · Chapters I–VII", subtitle: "Volume I · Chapters I–VII", startPage: 1, endPage: 1, schemaDetails: { scene: "Volume I · Chapters I–VII" } },
    { id: "2", number: 2, title: "Volume I · Chapters VIII–X", subtitle: "Volume I · Chapters VIII–X", startPage: 2, endPage: 2, schemaDetails: { scene: "Volume I · Chapters VIII–X" } },
    { id: "3", number: 3, title: "Volume I · Chapters XI–XII", subtitle: "Volume I · Chapters XI–XII", startPage: 3, endPage: 3, schemaDetails: { scene: "Volume I · Chapters XI–XII" } },
    { id: "4", number: 4, title: "Volume I · Chapters XIII–XVI", subtitle: "Volume I · Chapters XIII–XVI", startPage: 4, endPage: 4, schemaDetails: { scene: "Volume I · Chapters XIII–XVI" } },
    { id: "5", number: 5, title: "Volume I · Chapters XVII–XIX", subtitle: "Volume I · Chapters XVII–XIX", startPage: 5, endPage: 5, schemaDetails: { scene: "Volume I · Chapters XVII–XIX" } },
    { id: "6", number: 6, title: "Volume I · Chapters XX–XXI", subtitle: "Volume I · Chapters XX–XXI", startPage: 6, endPage: 6, schemaDetails: { scene: "Volume I · Chapters XX–XXI" } },
    { id: "7", number: 7, title: "Volume I · Chapters XXII–XXV", subtitle: "Volume I · Chapters XXII–XXV", startPage: 7, endPage: 7, schemaDetails: { scene: "Volume I · Chapters XXII–XXV" } },
    { id: "8", number: 8, title: "Volume II · Chapters I–III", subtitle: "Volume II · Chapters I–III", startPage: 8, endPage: 8, schemaDetails: { scene: "Volume II · Chapters I–III" } },
    { id: "9", number: 9, title: "Volume II · Chapters IV–V", subtitle: "Volume II · Chapters IV–V", startPage: 9, endPage: 9, schemaDetails: { scene: "Volume II · Chapters IV–V" } },
    { id: "10", number: 10, title: "Volume II · Chapters VI–X", subtitle: "Volume II · Chapters VI–X", startPage: 10, endPage: 10, schemaDetails: { scene: "Volume II · Chapters VI–X" } },
    { id: "11", number: 11, title: "Volume II · Chapters XI–XIV", subtitle: "Volume II · Chapters XI–XIV", startPage: 11, endPage: 11, schemaDetails: { scene: "Volume II · Chapters XI–XIV" } },
    { id: "12", number: 12, title: "Volume II · Chapters XV–XVII", subtitle: "Volume II · Chapters XV–XVII", startPage: 12, endPage: 12, schemaDetails: { scene: "Volume II · Chapters XV–XVII" } },
    { id: "13", number: 13, title: "Volume II · Chapters XVIII–XIX", subtitle: "Volume II · Chapters XVIII–XIX", startPage: 13, endPage: 13, schemaDetails: { scene: "Volume II · Chapters XVIII–XIX" } },
    { id: "14", number: 14, title: "Volume III · Chapters I–VIII", subtitle: "Volume III · Chapters I–VIII", startPage: 14, endPage: 14, schemaDetails: { scene: "Volume III · Chapters I–VIII" } },
    { id: "15", number: 15, title: "Volume III · Chapters IX–XI", subtitle: "Volume III · Chapters IX–XI", startPage: 15, endPage: 15, schemaDetails: { scene: "Volume III · Chapters IX–XI" } },
    { id: "16", number: 16, title: "Volume III · Chapters XII–XVIII", subtitle: "Volume III · Chapters XII–XVIII", startPage: 16, endPage: 16, schemaDetails: { scene: "Volume III · Chapters XII–XVIII" } },
    { id: "17", number: 17, title: "Volume III · Chapters XIX–XX", subtitle: "Volume III · Chapters XIX–XX", startPage: 17, endPage: 17, schemaDetails: { scene: "Volume III · Chapters XIX–XX" } },
    { id: "18", number: 18, title: "Volume III · Chapters XXI–XXIV", subtitle: "Volume III · Chapters XXI–XXIV", startPage: 18, endPage: 18, schemaDetails: { scene: "Volume III · Chapters XXI–XXIV" } },
    { id: "19", number: 19, title: "Volume III · Chapters XXV–XXXIII", subtitle: "Volume III · Chapters XXV–XXXIII", startPage: 19, endPage: 19, schemaDetails: { scene: "Volume III · Chapters XXV–XXXIII" } },
    { id: "20", number: 20, title: "Volume III · Chapters XXXIV–XXXVIII", subtitle: "Volume III · Chapters XXXIV–XXXVIII", startPage: 20, endPage: 20, schemaDetails: { scene: "Volume III · Chapters XXXIV–XXXVIII" } },
    { id: "21", number: 21, title: "Volume III · Chapters XXXIX–XLII", subtitle: "Volume III · Chapters XXXIX–XLII", startPage: 21, endPage: 21, schemaDetails: { scene: "Volume III · Chapters XXXIX–XLII" } },
    { id: "22", number: 22, title: "Volume IV · Slawkenbergius’s Tale", subtitle: "Volume IV · Slawkenbergius’s Tale", startPage: 22, endPage: 22, schemaDetails: { scene: "Volume IV · Slawkenbergius’s Tale" } },
    { id: "23", number: 23, title: "Volume IV · Chapters I–IX", subtitle: "Volume IV · Chapters I–IX", startPage: 23, endPage: 23, schemaDetails: { scene: "Volume IV · Chapters I–IX" } },
    { id: "24", number: 24, title: "Volume IV · Chapters X–XV", subtitle: "Volume IV · Chapters X–XV", startPage: 24, endPage: 24, schemaDetails: { scene: "Volume IV · Chapters X–XV" } },
    { id: "25", number: 25, title: "Volume IV · Chapters XVI–XXI", subtitle: "Volume IV · Chapters XVI–XXI", startPage: 25, endPage: 25, schemaDetails: { scene: "Volume IV · Chapters XVI–XXI" } },
    { id: "26", number: 26, title: "Volume IV · Chapters XXII–XXVII", subtitle: "Volume IV · Chapters XXII–XXVII", startPage: 26, endPage: 26, schemaDetails: { scene: "Volume IV · Chapters XXII–XXVII" } },
    { id: "27", number: 27, title: "Volume IV · Chapters XXVIII–XXXII", subtitle: "Volume IV · Chapters XXVIII–XXXII", startPage: 27, endPage: 27, schemaDetails: { scene: "Volume IV · Chapters XXVIII–XXXII" } },
    { id: "28", number: 28, title: "Volume V · Chapters I–II", subtitle: "Volume V · Chapters I–II", startPage: 28, endPage: 28, schemaDetails: { scene: "Volume V · Chapters I–II" } },
    { id: "29", number: 29, title: "Volume V · Chapters III–VI", subtitle: "Volume V · Chapters III–VI", startPage: 29, endPage: 29, schemaDetails: { scene: "Volume V · Chapters III–VI" } },
    { id: "30", number: 30, title: "Volume V · Chapters VII–XII", subtitle: "Volume V · Chapters VII–XII", startPage: 30, endPage: 30, schemaDetails: { scene: "Volume V · Chapters VII–XII" } },
    { id: "31", number: 31, title: "Volume V · Chapters XIII–XIX", subtitle: "Volume V · Chapters XIII–XIX", startPage: 31, endPage: 31, schemaDetails: { scene: "Volume V · Chapters XIII–XIX" } },
    { id: "32", number: 32, title: "Volume V · Chapters XX–XXIX", subtitle: "Volume V · Chapters XX–XXIX", startPage: 32, endPage: 32, schemaDetails: { scene: "Volume V · Chapters XX–XXIX" } },
    { id: "33", number: 33, title: "Volume V · Chapters XXX–XXXVII", subtitle: "Volume V · Chapters XXX–XXXVII", startPage: 33, endPage: 33, schemaDetails: { scene: "Volume V · Chapters XXX–XXXVII" } },
    { id: "34", number: 34, title: "Volume V · Chapters XXXVIII–XLIII", subtitle: "Volume V · Chapters XXXVIII–XLIII", startPage: 34, endPage: 34, schemaDetails: { scene: "Volume V · Chapters XXXVIII–XLIII" } },
    { id: "35", number: 35, title: "Volume VI · Chapters I–VI", subtitle: "Volume VI · Chapters I–VI", startPage: 35, endPage: 35, schemaDetails: { scene: "Volume VI · Chapters I–VI" } },
    { id: "36", number: 36, title: "Volume VI · Chapters VII–X", subtitle: "Volume VI · Chapters VII–X", startPage: 36, endPage: 36, schemaDetails: { scene: "Volume VI · Chapters VII–X" } },
    { id: "37", number: 37, title: "Volume VI · Chapters XI–XVII", subtitle: "Volume VI · Chapters XI–XVII", startPage: 37, endPage: 37, schemaDetails: { scene: "Volume VI · Chapters XI–XVII" } },
    { id: "38", number: 38, title: "Volume VI · Chapters XVIII–XXII", subtitle: "Volume VI · Chapters XVIII–XXII", startPage: 38, endPage: 38, schemaDetails: { scene: "Volume VI · Chapters XVIII–XXII" } },
    { id: "39", number: 39, title: "Volume VI · Chapters XXIII–XXIX", subtitle: "Volume VI · Chapters XXIII–XXIX", startPage: 39, endPage: 39, schemaDetails: { scene: "Volume VI · Chapters XXIII–XXIX" } },
    { id: "40", number: 40, title: "Volume VI · Chapters XXX–XXXIV", subtitle: "Volume VI · Chapters XXX–XXXIV", startPage: 40, endPage: 40, schemaDetails: { scene: "Volume VI · Chapters XXX–XXXIV" } },
    { id: "41", number: 41, title: "Volume VI · Chapters XXXV–XL", subtitle: "Volume VI · Chapters XXXV–XL", startPage: 41, endPage: 41, schemaDetails: { scene: "Volume VI · Chapters XXXV–XL" } },
    { id: "42", number: 42, title: "Volume VII · Chapters I–VII", subtitle: "Volume VII · Chapters I–VII", startPage: 42, endPage: 42, schemaDetails: { scene: "Volume VII · Chapters I–VII" } },
    { id: "43", number: 43, title: "Volume VII · Chapters VIII–XVI", subtitle: "Volume VII · Chapters VIII–XVI", startPage: 43, endPage: 43, schemaDetails: { scene: "Volume VII · Chapters VIII–XVI" } },
    { id: "44", number: 44, title: "Volume VII · Chapters XVII–XXI", subtitle: "Volume VII · Chapters XVII–XXI", startPage: 44, endPage: 44, schemaDetails: { scene: "Volume VII · Chapters XVII–XXI" } },
    { id: "45", number: 45, title: "Volume VII · Chapters XXII–XXIX", subtitle: "Volume VII · Chapters XXII–XXIX", startPage: 45, endPage: 45, schemaDetails: { scene: "Volume VII · Chapters XXII–XXIX" } },
    { id: "46", number: 46, title: "Volume VII · Chapters XXX–XXXV", subtitle: "Volume VII · Chapters XXX–XXXV", startPage: 46, endPage: 46, schemaDetails: { scene: "Volume VII · Chapters XXX–XXXV" } },
    { id: "47", number: 47, title: "Volume VII · Chapters XXXVI–XLIII", subtitle: "Volume VII · Chapters XXXVI–XLIII", startPage: 47, endPage: 47, schemaDetails: { scene: "Volume VII · Chapters XXXVI–XLIII" } },
    { id: "48", number: 48, title: "Volume VIII · Chapters I–IX", subtitle: "Volume VIII · Chapters I–IX", startPage: 48, endPage: 48, schemaDetails: { scene: "Volume VIII · Chapters I–IX" } },
    { id: "49", number: 49, title: "Volume VIII · Chapters X–XVIII", subtitle: "Volume VIII · Chapters X–XVIII", startPage: 49, endPage: 49, schemaDetails: { scene: "Volume VIII · Chapters X–XVIII" } },
    { id: "50", number: 50, title: "Volume VIII · Chapter XIX", subtitle: "Volume VIII · Chapter XIX", startPage: 50, endPage: 50, schemaDetails: { scene: "Volume VIII · Chapter XIX" } },
    { id: "51", number: 51, title: "Volume VIII · Chapters XX–XXV", subtitle: "Volume VIII · Chapters XX–XXV", startPage: 51, endPage: 51, schemaDetails: { scene: "Volume VIII · Chapters XX–XXV" } },
    { id: "52", number: 52, title: "Volume VIII · Chapters XXVI–XXXIII", subtitle: "Volume VIII · Chapters XXVI–XXXIII", startPage: 52, endPage: 52, schemaDetails: { scene: "Volume VIII · Chapters XXVI–XXXIII" } },
    { id: "53", number: 53, title: "Volume VIII · Chapters XXXIV–XXXV", subtitle: "Volume VIII · Chapters XXXIV–XXXV", startPage: 53, endPage: 53, schemaDetails: { scene: "Volume VIII · Chapters XXXIV–XXXV" } },
    { id: "54", number: 54, title: "Volume IX · Chapters I–VII", subtitle: "Volume IX · Chapters I–VII", startPage: 54, endPage: 54, schemaDetails: { scene: "Volume IX · Chapters I–VII" } },
    { id: "55", number: 55, title: "Volume IX · Chapters VIII–XIV", subtitle: "Volume IX · Chapters VIII–XIV", startPage: 55, endPage: 55, schemaDetails: { scene: "Volume IX · Chapters VIII–XIV" } },
    { id: "56", number: 56, title: "Volume IX · Chapters XV–XXIV", subtitle: "Volume IX · Chapters XV–XXIV", startPage: 56, endPage: 56, schemaDetails: { scene: "Volume IX · Chapters XV–XXIV" } },
    { id: "57", number: 57, title: "Volume IX · Chapters XXV–XXX", subtitle: "Volume IX · Chapters XXV–XXX", startPage: 57, endPage: 57, schemaDetails: { scene: "Volume IX · Chapters XXV–XXX" } },
    { id: "58", number: 58, title: "Volume IX · Chapters XXXI–XXXIII", subtitle: "Volume IX · Chapters XXXI–XXXIII", startPage: 58, endPage: 58, schemaDetails: { scene: "Volume IX · Chapters XXXI–XXXIII" } }
  ],
  registers: TRISTRAM_SHANDY_REGISTERS,
};


/**
 * 2666 (2004), Roberto Bolaño.
 * Indexing: section.line: page_number = section (1-50), line_number = synthetic coordinate spread through the section. 
 * 300 annotations across 50 section units
 * (0 verbatim target phrases, 300 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const TWENTY_SIX_SIXTY_SIX_REGISTERS: AnalyticalRegister[] = [
  { id: "critics-and-archimboldi", name: "Critics & Archimboldi", category: 'Analytical Register', description: "The four critics, the reclusive novelist and the hunt for an author who will not be found.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "literature-and-violence", name: "Literature & violence", category: 'Analytical Register', description: "Writing, reading and the violence literature records, aestheticises or fails to stop.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "santa-teresa-border", name: "Santa Teresa & the border", category: 'Analytical Register', description: "The fictional border city, its factories, desert and impunity.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "femicide-and-impunity", name: "Femicide & impunity", category: 'Analytical Register', description: "The murdered women of Santa Teresa and the institutions that do not answer.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "exile-and-madness", name: "Exile & madness", category: 'Analytical Register', description: "Exiles, visionaries and minds broken by history, art or the border.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "journalism-and-witness", name: "Journalism & witness", category: 'Analytical Register', description: "Reporters, witnesses and what testimony can and cannot carry.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "war-and-history", name: "War & history", category: 'Analytical Register', description: "The twentieth century's wars and their long tail into the novel's present.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "form-and-fragment", name: "Form & fragment", category: 'Analytical Register', description: "Five parts, lists, digressions and the fragment as the novel's unit of truth.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const TWENTY_SIX_SIXTY_SIX: WorkDefinition = {
  id: "2666",
  title: "2666",
  shortTitle: "2666",
  author: "Roberto Bolaño",
  year: 2004,
  language: 'en',
  description: "Bolaño's five-part novel of critics, Santa Teresa and Archimboldi: 50 sequential sections across the five parts, indexed by section and synthetic line.",
  isPublicDomain: false,
  copyrightNotice: "Copyright the estate of Roberto Bolano (Anagrama 2004; English translation Natasha Wimmer 2008). Scholarly annotations distributed under CC BY-SA 4.0. No reproduced text; reader-supplied EPUB only; no canonical edition or checksum/hash pin is registered.",
  totalPages: 50,
  startPage: 1,
  divisionType: "section",
  citationFormat: "2666 {page}.{line}",
  epubFilename: "2666.epub",
  annotationsPath: "annotations/2666",
  coverColor: "red",
  divisions: [
    { id: "1", number: 1, title: "Part 1, Section 1 — Four critics find Archimboldi (The Part About the Critics)", subtitle: "Part 1, Section 1 — Four critics find Archimboldi (The Part About the Critics)", startPage: 1, endPage: 1, schemaDetails: { scene: "Part 1, Section 1 — Four critics find Archimboldi (The Part About the Critics)" } },
    { id: "2", number: 2, title: "Part 1, Section 2 — Careers, translations and reputation", subtitle: "Part 1, Section 2 — Careers, translations and reputation", startPage: 2, endPage: 2, schemaDetails: { scene: "Part 1, Section 2 — Careers, translations and reputation" } },
    { id: "3", number: 3, title: "Part 1, Section 3 — Norton, Pelletier, Espinoza, Morini", subtitle: "Part 1, Section 3 — Norton, Pelletier, Espinoza, Morini", startPage: 3, endPage: 3, schemaDetails: { scene: "Part 1, Section 3 — Norton, Pelletier, Espinoza, Morini" } },
    { id: "4", number: 4, title: "Part 1, Section 4 — London and the taxi driver", subtitle: "Part 1, Section 4 — London and the taxi driver", startPage: 4, endPage: 4, schemaDetails: { scene: "Part 1, Section 4 — London and the taxi driver" } },
    { id: "5", number: 5, title: "Part 1, Section 5 — Traces, publishers and a rumour from Mexico", subtitle: "Part 1, Section 5 — Traces, publishers and a rumour from Mexico", startPage: 5, endPage: 5, schemaDetails: { scene: "Part 1, Section 5 — Traces, publishers and a rumour from Mexico" } },
    { id: "6", number: 6, title: "Part 1, Section 6 — Arrival in Santa Teresa", subtitle: "Part 1, Section 6 — Arrival in Santa Teresa", startPage: 6, endPage: 6, schemaDetails: { scene: "Part 1, Section 6 — Arrival in Santa Teresa" } },
    { id: "7", number: 7, title: "Part 1, Section 7 — The critics in the border city", subtitle: "Part 1, Section 7 — The critics in the border city", startPage: 7, endPage: 7, schemaDetails: { scene: "Part 1, Section 7 — The critics in the border city" } },
    { id: "8", number: 8, title: "Part 1, Section 8 — Departure without Archimboldi", subtitle: "Part 1, Section 8 — Departure without Archimboldi", startPage: 8, endPage: 8, schemaDetails: { scene: "Part 1, Section 8 — Departure without Archimboldi" } },
    { id: "9", number: 9, title: "Part 1, Section 9 — Bookends: critics and the final part", subtitle: "Part 1, Section 9 — Bookends: critics and the final part", startPage: 9, endPage: 9, schemaDetails: { scene: "Part 1, Section 9 — Bookends: critics and the final part" } },
    { id: "10", number: 10, title: "Part 2, Section 1 — Amalfitano, Rosa and exile (The Part About Amalfitano)", subtitle: "Part 2, Section 1 — Amalfitano, Rosa and exile (The Part About Amalfitano)", startPage: 10, endPage: 10, schemaDetails: { scene: "Part 2, Section 1 — Amalfitano, Rosa and exile (The Part About Amalfitano)" } },
    { id: "11", number: 11, title: "Part 2, Section 2 — The geometry book on the clothesline", subtitle: "Part 2, Section 2 — The geometry book on the clothesline", startPage: 11, endPage: 11, schemaDetails: { scene: "Part 2, Section 2 — The geometry book on the clothesline" } },
    { id: "12", number: 12, title: "Part 2, Section 3 — The voice", subtitle: "Part 2, Section 3 — The voice", startPage: 12, endPage: 12, schemaDetails: { scene: "Part 2, Section 3 — The voice" } },
    { id: "13", number: 13, title: "Part 2, Section 4 — Fear for Rosa", subtitle: "Part 2, Section 4 — Fear for Rosa", startPage: 13, endPage: 13, schemaDetails: { scene: "Part 2, Section 4 — Fear for Rosa" } },
    { id: "14", number: 14, title: "Part 3, Section 1 — Oscar Fate in New York (The Part About Fate)", subtitle: "Part 3, Section 1 — Oscar Fate in New York (The Part About Fate)", startPage: 14, endPage: 14, schemaDetails: { scene: "Part 3, Section 1 — Oscar Fate in New York (The Part About Fate)" } },
    { id: "15", number: 15, title: "Part 3, Section 2 — Journey to Santa Teresa", subtitle: "Part 3, Section 2 — Journey to Santa Teresa", startPage: 15, endPage: 15, schemaDetails: { scene: "Part 3, Section 2 — Journey to Santa Teresa" } },
    { id: "16", number: 16, title: "Part 3, Section 3 — The fight and the journalists", subtitle: "Part 3, Section 3 — The fight and the journalists", startPage: 16, endPage: 16, schemaDetails: { scene: "Part 3, Section 3 — The fight and the journalists" } },
    { id: "17", number: 17, title: "Part 3, Section 4 — Rosa and danger", subtitle: "Part 3, Section 4 — Rosa and danger", startPage: 17, endPage: 17, schemaDetails: { scene: "Part 3, Section 4 — Rosa and danger" } },
    { id: "18", number: 18, title: "Part 3, Section 5 — Klaus Haas in prison", subtitle: "Part 3, Section 5 — Klaus Haas in prison", startPage: 18, endPage: 18, schemaDetails: { scene: "Part 3, Section 5 — Klaus Haas in prison" } },
    { id: "19", number: 19, title: "Part 3, Section 6 — Getting Rosa out", subtitle: "Part 3, Section 6 — Getting Rosa out", startPage: 19, endPage: 19, schemaDetails: { scene: "Part 3, Section 6 — Getting Rosa out" } },
    { id: "20", number: 20, title: "Part 3, Section 7 — Fate as hinge", subtitle: "Part 3, Section 7 — Fate as hinge", startPage: 20, endPage: 20, schemaDetails: { scene: "Part 3, Section 7 — Fate as hinge" } },
    { id: "21", number: 21, title: "Part 4, Section 1 — 1993: the catalogue begins (The Part About the Crimes)", subtitle: "Part 4, Section 1 — 1993: the catalogue begins (The Part About the Crimes)", startPage: 21, endPage: 21, schemaDetails: { scene: "Part 4, Section 1 — 1993: the catalogue begins (The Part About the Crimes)" } },
    { id: "22", number: 22, title: "Part 4, Section 2 — 1993 continued: dumps, lots, maquiladoras", subtitle: "Part 4, Section 2 — 1993 continued: dumps, lots, maquiladoras", startPage: 22, endPage: 22, schemaDetails: { scene: "Part 4, Section 2 — 1993 continued: dumps, lots, maquiladoras" } },
    { id: "23", number: 23, title: "Part 4, Section 3 — Investigators: Martinez and Elvira", subtitle: "Part 4, Section 3 — Investigators: Martinez and Elvira", startPage: 23, endPage: 23, schemaDetails: { scene: "Part 4, Section 3 — Investigators: Martinez and Elvira" } },
    { id: "24", number: 24, title: "Part 4, Section 4 — 1994: the new dump and unidentified remains", subtitle: "Part 4, Section 4 — 1994: the new dump and unidentified remains", startPage: 24, endPage: 24, schemaDetails: { scene: "Part 4, Section 4 — 1994: the new dump and unidentified remains" } },
    { id: "25", number: 25, title: "Part 4, Section 5 — Klaus Haas arrested", subtitle: "Part 4, Section 5 — Klaus Haas arrested", startPage: 25, endPage: 25, schemaDetails: { scene: "Part 4, Section 5 — Klaus Haas arrested" } },
    { id: "26", number: 26, title: "Part 4, Section 6 — Haas press conference and the Uribe claim", subtitle: "Part 4, Section 6 — Haas press conference and the Uribe claim", startPage: 26, endPage: 26, schemaDetails: { scene: "Part 4, Section 6 — Haas press conference and the Uribe claim" } },
    { id: "27", number: 27, title: "Part 4, Section 7 — Sergio, the press and the power system", subtitle: "Part 4, Section 7 — Sergio, the press and the power system", startPage: 27, endPage: 27, schemaDetails: { scene: "Part 4, Section 7 — Sergio, the press and the power system" } },
    { id: "28", number: 28, title: "Part 4, Section 8 — Lalo Cura", subtitle: "Part 4, Section 8 — Lalo Cura", startPage: 28, endPage: 28, schemaDetails: { scene: "Part 4, Section 8 — Lalo Cura" } },
    { id: "29", number: 29, title: "Part 4, Section 9 — Los Bisontes", subtitle: "Part 4, Section 9 — Los Bisontes", startPage: 29, endPage: 29, schemaDetails: { scene: "Part 4, Section 9 — Los Bisontes" } },
    { id: "30", number: 30, title: "Part 4, Section 10 — 1995: the list lengthens", subtitle: "Part 4, Section 10 — 1995: the list lengthens", startPage: 30, endPage: 30, schemaDetails: { scene: "Part 4, Section 10 — 1995: the list lengthens" } },
    { id: "31", number: 31, title: "Part 4, Section 11 — 1996: fifty-seven and counting", subtitle: "Part 4, Section 11 — 1996: fifty-seven and counting", startPage: 31, endPage: 31, schemaDetails: { scene: "Part 4, Section 11 — 1996: fifty-seven and counting" } },
    { id: "32", number: 32, title: "Part 4, Section 12 — Kessler and outside expertise", subtitle: "Part 4, Section 12 — Kessler and outside expertise", startPage: 32, endPage: 32, schemaDetails: { scene: "Part 4, Section 12 — Kessler and outside expertise" } },
    { id: "33", number: 33, title: "Part 4, Section 13 — Police, protection and corruption", subtitle: "Part 4, Section 13 — Police, protection and corruption", startPage: 33, endPage: 33, schemaDetails: { scene: "Part 4, Section 13 — Police, protection and corruption" } },
    { id: "34", number: 34, title: "Part 4, Section 14 — 1997: cases closed, list unfinished", subtitle: "Part 4, Section 14 — 1997: cases closed, list unfinished", startPage: 34, endPage: 34, schemaDetails: { scene: "Part 4, Section 14 — 1997: cases closed, list unfinished" } },
    { id: "35", number: 35, title: "Part 4, Section 15 — Form: catalogue, reportage, mercy", subtitle: "Part 4, Section 15 — Form: catalogue, reportage, mercy", startPage: 35, endPage: 35, schemaDetails: { scene: "Part 4, Section 15 — Form: catalogue, reportage, mercy" } },
    { id: "36", number: 36, title: "Part 4, Section 16 — Juarez behind Santa Teresa", subtitle: "Part 4, Section 16 — Juarez behind Santa Teresa", startPage: 36, endPage: 36, schemaDetails: { scene: "Part 4, Section 16 — Juarez behind Santa Teresa" } },
    { id: "37", number: 37, title: "Part 5, Section 1 — Hans Reiter, Prussian childhood (The Part About Archimboldi)", subtitle: "Part 5, Section 1 — Hans Reiter, Prussian childhood (The Part About Archimboldi)", startPage: 37, endPage: 37, schemaDetails: { scene: "Part 5, Section 1 — Hans Reiter, Prussian childhood (The Part About Archimboldi)" } },
    { id: "38", number: 38, title: "Part 5, Section 2 — Lotte and the Zumpe estate", subtitle: "Part 5, Section 2 — Lotte and the Zumpe estate", startPage: 38, endPage: 38, schemaDetails: { scene: "Part 5, Section 2 — Lotte and the Zumpe estate" } },
    { id: "39", number: 39, title: "Part 5, Section 3 — Berlin and Ingeborg", subtitle: "Part 5, Section 3 — Berlin and Ingeborg", startPage: 39, endPage: 39, schemaDetails: { scene: "Part 5, Section 3 — Berlin and Ingeborg" } },
    { id: "40", number: 40, title: "Part 5, Section 4 — The Eastern Front", subtitle: "Part 5, Section 4 — The Eastern Front", startPage: 40, endPage: 40, schemaDetails: { scene: "Part 5, Section 4 — The Eastern Front" } },
    { id: "41", number: 41, title: "Part 5, Section 5 — Ansky's notebook", subtitle: "Part 5, Section 5 — Ansky's notebook", startPage: 41, endPage: 41, schemaDetails: { scene: "Part 5, Section 5 — Ansky's notebook" } },
    { id: "42", number: 42, title: "Part 5, Section 6 — POW camp and Sammer", subtitle: "Part 5, Section 6 — POW camp and Sammer", startPage: 42, endPage: 42, schemaDetails: { scene: "Part 5, Section 6 — POW camp and Sammer" } },
    { id: "43", number: 43, title: "Part 5, Section 7 — Cologne and Ingeborg again", subtitle: "Part 5, Section 7 — Cologne and Ingeborg again", startPage: 43, endPage: 43, schemaDetails: { scene: "Part 5, Section 7 — Cologne and Ingeborg again" } },
    { id: "44", number: 44, title: "Part 5, Section 8 — Becoming Archimboldi", subtitle: "Part 5, Section 8 — Becoming Archimboldi", startPage: 44, endPage: 44, schemaDetails: { scene: "Part 5, Section 8 — Becoming Archimboldi" } },
    { id: "45", number: 45, title: "Part 5, Section 9 — Ingeborg's death and the travelling writer", subtitle: "Part 5, Section 9 — Ingeborg's death and the travelling writer", startPage: 45, endPage: 45, schemaDetails: { scene: "Part 5, Section 9 — Ingeborg's death and the travelling writer" } },
    { id: "46", number: 46, title: "Part 5, Section 10 — Fame, Mrs Bubis and disappearance", subtitle: "Part 5, Section 10 — Fame, Mrs Bubis and disappearance", startPage: 46, endPage: 46, schemaDetails: { scene: "Part 5, Section 10 — Fame, Mrs Bubis and disappearance" } },
    { id: "47", number: 47, title: "Part 5, Section 11 — Lotte, Werner and Klaus", subtitle: "Part 5, Section 11 — Lotte, Werner and Klaus", startPage: 47, endPage: 47, schemaDetails: { scene: "Part 5, Section 11 — Lotte, Werner and Klaus" } },
    { id: "48", number: 48, title: "Part 5, Section 12 — Klaus in America and Mexico", subtitle: "Part 5, Section 12 — Klaus in America and Mexico", startPage: 48, endPage: 48, schemaDetails: { scene: "Part 5, Section 12 — Klaus in America and Mexico" } },
    { id: "49", number: 49, title: "Part 5, Section 13 — Lotte finds her brother", subtitle: "Part 5, Section 13 — Lotte finds her brother", startPage: 49, endPage: 49, schemaDetails: { scene: "Part 5, Section 13 — Lotte finds her brother" } },
    { id: "50", number: 50, title: "Part 5, Section 14 — Departure for Santa Teresa: the novel stops", subtitle: "Part 5, Section 14 — Departure for Santa Teresa: the novel stops", startPage: 50, endPage: 50, schemaDetails: { scene: "Part 5, Section 14 — Departure for Santa Teresa: the novel stops" } }
  ],
  registers: TWENTY_SIX_SIXTY_SIX_REGISTERS,
};


/**
 * Underworld (1997), Don DeLillo.
 * Indexing: chapter.line: page_number = chapter (1-45), line_number = synthetic coordinate spread through the chapter. 
 * 270 annotations across 45 chapter units
 * (0 verbatim target phrases, 270 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const UNDERWORLD_REGISTERS: AnalyticalRegister[] = [
  { id: "baseball-and-memory", name: "Baseball & memory", category: 'Analytical Register', description: "The 1951 pennant game, the ball's journey and memory as national relic.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "waste-and-landfill", name: "Waste & landfill", category: 'Analytical Register', description: "Garbage, landfills and what a culture throws away and cannot bury.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "cold-war-nuclear", name: "Cold War & the nuclear", category: 'Analytical Register', description: "Bomb, fallout, deterrence and the underground twin of the American century.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "art-and-commodity", name: "Art & commodity", category: 'Analytical Register', description: "Painting, advertising, graffiti and art inside the market.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "faith-and-bronx", name: "Faith & the Bronx", category: 'Analytical Register', description: "Catholic schooling, Sister Edgar and the old neighbourhood's theology.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "media-and-video", name: "Media & video", category: 'Analytical Register', description: "Video, television and the mediated image of death and history.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "family-and-fathers", name: "Family & fathers", category: 'Analytical Register', description: "Nick and Matt, the vanished father, and the Bronx household.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "history-and-connection", name: "History & connection", category: 'Analytical Register', description: "Everything is connected: systems, coincidences and DeLillo's connective tissue.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const UNDERWORLD: WorkDefinition = {
  id: "underworld",
  title: "Underworld",
  shortTitle: "Underworld",
  author: "Don DeLillo",
  year: 1997,
  language: 'en',
  description: "DeLillo's Cold War epic of baseball, waste and connection: prologue, 40 chapters, Manx Martin interludes and epilogue as 45 sequential units.",
  isPublicDomain: false,
  copyrightNotice: "Copyright 1997 Don DeLillo (Scribner). Scholarly annotations distributed under CC BY-SA 4.0. No reproduced text; reader-supplied EPUB only; no canonical edition or checksum/hash pin is registered.",
  totalPages: 45,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "UW {page}.{line}",
  epubFilename: "underworld.epub",
  annotationsPath: "annotations/underworld",
  coverColor: "slate",
  divisions: [
    { id: "1", number: 1, title: "Prologue — The Triumph of Death, October 3, 1951", subtitle: "Prologue — The Triumph of Death, October 3, 1951", startPage: 1, endPage: 1, schemaDetails: { scene: "Prologue — The Triumph of Death, October 3, 1951" } },
    { id: "2", number: 2, title: "Part 1, Chapter 1 — Long Tall Sally: Nick seeks Klara (Spring-Summer 1992)", subtitle: "Part 1, Chapter 1 — Long Tall Sally: Nick seeks Klara (Spring-Summer 1992)", startPage: 2, endPage: 2, schemaDetails: { scene: "Part 1, Chapter 1 — Long Tall Sally: Nick seeks Klara (Spring-Summer 1992)" } },
    { id: "3", number: 3, title: "Part 1, Chapter 2 — Long Tall Sally: desert art and marriage", subtitle: "Part 1, Chapter 2 — Long Tall Sally: desert art and marriage", startPage: 3, endPage: 3, schemaDetails: { scene: "Part 1, Chapter 2 — Long Tall Sally: desert art and marriage" } },
    { id: "4", number: 4, title: "Part 1, Chapter 3 — Long Tall Sally: Dodgers game, company box", subtitle: "Part 1, Chapter 3 — Long Tall Sally: Dodgers game, company box", startPage: 4, endPage: 4, schemaDetails: { scene: "Part 1, Chapter 3 — Long Tall Sally: Dodgers game, company box" } },
    { id: "5", number: 5, title: "Part 1, Chapter 4 — Long Tall Sally: work, waste, talk", subtitle: "Part 1, Chapter 4 — Long Tall Sally: work, waste, talk", startPage: 5, endPage: 5, schemaDetails: { scene: "Part 1, Chapter 4 — Long Tall Sally: work, waste, talk" } },
    { id: "6", number: 6, title: "Part 1, Chapter 5 — Long Tall Sally: Condomology", subtitle: "Part 1, Chapter 5 — Long Tall Sally: Condomology", startPage: 6, endPage: 6, schemaDetails: { scene: "Part 1, Chapter 5 — Long Tall Sally: Condomology" } },
    { id: "7", number: 7, title: "Part 1, Chapter 6 — Long Tall Sally: Klara's project", subtitle: "Part 1, Chapter 6 — Long Tall Sally: Klara's project", startPage: 7, endPage: 7, schemaDetails: { scene: "Part 1, Chapter 6 — Long Tall Sally: Klara's project" } },
    { id: "8", number: 8, title: "Part 1, Chapter 7 — Long Tall Sally: 1951 flashback, the ball taken", subtitle: "Part 1, Chapter 7 — Long Tall Sally: 1951 flashback, the ball taken", startPage: 8, endPage: 8, schemaDetails: { scene: "Part 1, Chapter 7 — Long Tall Sally: 1951 flashback, the ball taken" } },
    { id: "9", number: 9, title: "Manx Martin 1 — October 3, 1951: selling the ball", subtitle: "Manx Martin 1 — October 3, 1951: selling the ball", startPage: 9, endPage: 9, schemaDetails: { scene: "Manx Martin 1 — October 3, 1951: selling the ball" } },
    { id: "10", number: 10, title: "Part 2, Chapter 1 — Elegy for Left Hand Alone: Texas Highway Killer video", subtitle: "Part 2, Chapter 1 — Elegy for Left Hand Alone: Texas Highway Killer video", startPage: 10, endPage: 10, schemaDetails: { scene: "Part 2, Chapter 1 — Elegy for Left Hand Alone: Texas Highway Killer video" } },
    { id: "11", number: 11, title: "Part 2, Chapter 2 — Elegy for Left Hand Alone: replay and dread", subtitle: "Part 2, Chapter 2 — Elegy for Left Hand Alone: replay and dread", startPage: 11, endPage: 11, schemaDetails: { scene: "Part 2, Chapter 2 — Elegy for Left Hand Alone: replay and dread" } },
    { id: "12", number: 12, title: "Part 2, Chapter 3 — Elegy for Left Hand Alone: Brian visits Marvin Lundy", subtitle: "Part 2, Chapter 3 — Elegy for Left Hand Alone: Brian visits Marvin Lundy", startPage: 12, endPage: 12, schemaDetails: { scene: "Part 2, Chapter 3 — Elegy for Left Hand Alone: Brian visits Marvin Lundy" } },
    { id: "13", number: 13, title: "Part 2, Chapter 4 — Elegy for Left Hand Alone: Lundy's history of the ball", subtitle: "Part 2, Chapter 4 — Elegy for Left Hand Alone: Lundy's history of the ball", startPage: 13, endPage: 13, schemaDetails: { scene: "Part 2, Chapter 4 — Elegy for Left Hand Alone: Lundy's history of the ball" } },
    { id: "14", number: 14, title: "Part 2, Chapter 5 — Elegy for Left Hand Alone: Nick buys the ball", subtitle: "Part 2, Chapter 5 — Elegy for Left Hand Alone: Nick buys the ball", startPage: 14, endPage: 14, schemaDetails: { scene: "Part 2, Chapter 5 — Elegy for Left Hand Alone: Nick buys the ball" } },
    { id: "15", number: 15, title: "Part 2, Chapter 6 — Elegy for Left Hand Alone: Matt visits Bronzini", subtitle: "Part 2, Chapter 6 — Elegy for Left Hand Alone: Matt visits Bronzini", startPage: 15, endPage: 15, schemaDetails: { scene: "Part 2, Chapter 6 — Elegy for Left Hand Alone: Matt visits Bronzini" } },
    { id: "16", number: 16, title: "Part 2, Chapter 7 — Elegy for Left Hand Alone: Bronzini and the neighbourhood", subtitle: "Part 2, Chapter 7 — Elegy for Left Hand Alone: Bronzini and the neighbourhood", startPage: 16, endPage: 16, schemaDetails: { scene: "Part 2, Chapter 7 — Elegy for Left Hand Alone: Bronzini and the neighbourhood" } },
    { id: "17", number: 17, title: "Part 2, Chapter 8 — Elegy for Left Hand Alone: Sister Edgar", subtitle: "Part 2, Chapter 8 — Elegy for Left Hand Alone: Sister Edgar", startPage: 17, endPage: 17, schemaDetails: { scene: "Part 2, Chapter 8 — Elegy for Left Hand Alone: Sister Edgar" } },
    { id: "18", number: 18, title: "Part 2, Chapter 9 — Elegy for Left Hand Alone: Marian and Brian", subtitle: "Part 2, Chapter 9 — Elegy for Left Hand Alone: Marian and Brian", startPage: 18, endPage: 18, schemaDetails: { scene: "Part 2, Chapter 9 — Elegy for Left Hand Alone: Marian and Brian" } },
    { id: "19", number: 19, title: "Part 2, Chapter 10 — Elegy for Left Hand Alone: Richard and the forty miles", subtitle: "Part 2, Chapter 10 — Elegy for Left Hand Alone: Richard and the forty miles", startPage: 19, endPage: 19, schemaDetails: { scene: "Part 2, Chapter 10 — Elegy for Left Hand Alone: Richard and the forty miles" } },
    { id: "20", number: 20, title: "Part 3, Chapter 1 — The Cloud of Unknowing: Nick and Donna, 1978", subtitle: "Part 3, Chapter 1 — The Cloud of Unknowing: Nick and Donna, 1978", startPage: 20, endPage: 20, schemaDetails: { scene: "Part 3, Chapter 1 — The Cloud of Unknowing: Nick and Donna, 1978" } },
    { id: "21", number: 21, title: "Part 3, Chapter 2 — The Cloud of Unknowing: Marvin in San Francisco", subtitle: "Part 3, Chapter 2 — The Cloud of Unknowing: Marvin in San Francisco", startPage: 21, endPage: 21, schemaDetails: { scene: "Part 3, Chapter 2 — The Cloud of Unknowing: Marvin in San Francisco" } },
    { id: "22", number: 22, title: "Part 3, Chapter 3 — The Cloud of Unknowing: fight and return", subtitle: "Part 3, Chapter 3 — The Cloud of Unknowing: fight and return", startPage: 22, endPage: 22, schemaDetails: { scene: "Part 3, Chapter 3 — The Cloud of Unknowing: fight and return" } },
    { id: "23", number: 23, title: "Manx Martin 2 — October 3, 1951: ball in pocket", subtitle: "Manx Martin 2 — October 3, 1951: ball in pocket", startPage: 23, endPage: 23, schemaDetails: { scene: "Manx Martin 2 — October 3, 1951: ball in pocket" } },
    { id: "24", number: 24, title: "Part 4, Chapter 1 — Cocksucker Blues: Klara in New York, summer 1974", subtitle: "Part 4, Chapter 1 — Cocksucker Blues: Klara in New York, summer 1974", startPage: 24, endPage: 24, schemaDetails: { scene: "Part 4, Chapter 1 — Cocksucker Blues: Klara in New York, summer 1974" } },
    { id: "25", number: 25, title: "Part 4, Chapter 2 — Cocksucker Blues: art, film, city", subtitle: "Part 4, Chapter 2 — Cocksucker Blues: art, film, city", startPage: 25, endPage: 25, schemaDetails: { scene: "Part 4, Chapter 2 — Cocksucker Blues: art, film, city" } },
    { id: "26", number: 26, title: "Part 4, Chapter 3 — Cocksucker Blues: cinema and Matt in New Mexico", subtitle: "Part 4, Chapter 3 — Cocksucker Blues: cinema and Matt in New Mexico", startPage: 26, endPage: 26, schemaDetails: { scene: "Part 4, Chapter 3 — Cocksucker Blues: cinema and Matt in New Mexico" } },
    { id: "27", number: 27, title: "Part 4, Chapter 4 — Cocksucker Blues: Matt and Janet camping", subtitle: "Part 4, Chapter 4 — Cocksucker Blues: Matt and Janet camping", startPage: 27, endPage: 27, schemaDetails: { scene: "Part 4, Chapter 4 — Cocksucker Blues: Matt and Janet camping" } },
    { id: "28", number: 28, title: "Part 4, Chapter 5 — Cocksucker Blues: Klara chooses, 1974 closes", subtitle: "Part 4, Chapter 5 — Cocksucker Blues: Klara chooses, 1974 closes", startPage: 28, endPage: 28, schemaDetails: { scene: "Part 4, Chapter 5 — Cocksucker Blues: Klara chooses, 1974 closes" } },
    { id: "29", number: 29, title: "Part 5, Chapter 1 — Better Things: Nick in detention, Lenny Bruce", subtitle: "Part 5, Chapter 1 — Better Things: Nick in detention, Lenny Bruce", startPage: 29, endPage: 29, schemaDetails: { scene: "Part 5, Chapter 1 — Better Things: Nick in detention, Lenny Bruce" } },
    { id: "30", number: 30, title: "Part 5, Chapter 2 — Better Things: Demings, Sputnik, Jell-O", subtitle: "Part 5, Chapter 2 — Better Things: Demings, Sputnik, Jell-O", startPage: 30, endPage: 30, schemaDetails: { scene: "Part 5, Chapter 2 — Better Things: Demings, Sputnik, Jell-O" } },
    { id: "31", number: 31, title: "Part 5, Chapter 3 — Better Things: Father Paulus, 1955", subtitle: "Part 5, Chapter 3 — Better Things: Father Paulus, 1955", startPage: 31, endPage: 31, schemaDetails: { scene: "Part 5, Chapter 3 — Better Things: Father Paulus, 1955" } },
    { id: "32", number: 32, title: "Part 5, Chapter 4 — Better Things: Hoover and Tolson, 1966", subtitle: "Part 5, Chapter 4 — Better Things: Hoover and Tolson, 1966", startPage: 32, endPage: 32, schemaDetails: { scene: "Part 5, Chapter 4 — Better Things: Hoover and Tolson, 1966" } },
    { id: "33", number: 33, title: "Part 5, Chapter 5 — Better Things: Lenny Bruce and other fragments", subtitle: "Part 5, Chapter 5 — Better Things: Lenny Bruce and other fragments", startPage: 33, endPage: 33, schemaDetails: { scene: "Part 5, Chapter 5 — Better Things: Lenny Bruce and other fragments" } },
    { id: "34", number: 34, title: "Part 5, Chapter 6 — Better Things: Marian meets Nick, Vietnam", subtitle: "Part 5, Chapter 6 — Better Things: Marian meets Nick, Vietnam", startPage: 34, endPage: 34, schemaDetails: { scene: "Part 5, Chapter 6 — Better Things: Marian meets Nick, Vietnam" } },
    { id: "35", number: 35, title: "Part 5, Chapter 7 — Better Things: 1953 and the fragments close", subtitle: "Part 5, Chapter 7 — Better Things: 1953 and the fragments close", startPage: 35, endPage: 35, schemaDetails: { scene: "Part 5, Chapter 7 — Better Things: 1953 and the fragments close" } },
    { id: "36", number: 36, title: "Manx Martin 3 — October 3, 1951: the crowd of buyers", subtitle: "Manx Martin 3 — October 3, 1951: the crowd of buyers", startPage: 36, endPage: 36, schemaDetails: { scene: "Manx Martin 3 — October 3, 1951: the crowd of buyers" } },
    { id: "37", number: 37, title: "Part 6, Chapter 1 — Arrangement in Gray and Black: Bronzini, 1951", subtitle: "Part 6, Chapter 1 — Arrangement in Gray and Black: Bronzini, 1951", startPage: 37, endPage: 37, schemaDetails: { scene: "Part 6, Chapter 1 — Arrangement in Gray and Black: Bronzini, 1951" } },
    { id: "38", number: 38, title: "Part 6, Chapter 2 — Arrangement in Gray and Black: neighbourhood lives", subtitle: "Part 6, Chapter 2 — Arrangement in Gray and Black: neighbourhood lives", startPage: 38, endPage: 38, schemaDetails: { scene: "Part 6, Chapter 2 — Arrangement in Gray and Black: neighbourhood lives" } },
    { id: "39", number: 39, title: "Part 6, Chapter 3 — Arrangement in Gray and Black: chess lesson", subtitle: "Part 6, Chapter 3 — Arrangement in Gray and Black: chess lesson", startPage: 39, endPage: 39, schemaDetails: { scene: "Part 6, Chapter 3 — Arrangement in Gray and Black: chess lesson" } },
    { id: "40", number: 40, title: "Part 6, Chapter 4 — Arrangement in Gray and Black: Nick bored", subtitle: "Part 6, Chapter 4 — Arrangement in Gray and Black: Nick bored", startPage: 40, endPage: 40, schemaDetails: { scene: "Part 6, Chapter 4 — Arrangement in Gray and Black: Nick bored" } },
    { id: "41", number: 41, title: "Part 6, Chapter 5 — Arrangement in Gray and Black: Klara and Nick, 1952", subtitle: "Part 6, Chapter 5 — Arrangement in Gray and Black: Klara and Nick, 1952", startPage: 41, endPage: 41, schemaDetails: { scene: "Part 6, Chapter 5 — Arrangement in Gray and Black: Klara and Nick, 1952" } },
    { id: "42", number: 42, title: "Part 6, Chapter 6 — Arrangement in Gray and Black: after the affair", subtitle: "Part 6, Chapter 6 — Arrangement in Gray and Black: after the affair", startPage: 42, endPage: 42, schemaDetails: { scene: "Part 6, Chapter 6 — Arrangement in Gray and Black: after the affair" } },
    { id: "43", number: 43, title: "Part 6, Chapter 7 — Arrangement in Gray and Black: Carmela and gossip", subtitle: "Part 6, Chapter 7 — Arrangement in Gray and Black: Carmela and gossip", startPage: 43, endPage: 43, schemaDetails: { scene: "Part 6, Chapter 7 — Arrangement in Gray and Black: Carmela and gossip" } },
    { id: "44", number: 44, title: "Part 6, Chapter 8 — Arrangement in Gray and Black: Nick shoots George", subtitle: "Part 6, Chapter 8 — Arrangement in Gray and Black: Nick shoots George", startPage: 44, endPage: 44, schemaDetails: { scene: "Part 6, Chapter 8 — Arrangement in Gray and Black: Nick shoots George" } },
    { id: "45", number: 45, title: "Epilogue — Das Kapital: Kazakhstan and the billboard", subtitle: "Epilogue — Das Kapital: Kazakhstan and the billboard", startPage: 45, endPage: 45, schemaDetails: { scene: "Epilogue — Das Kapital: Kazakhstan and the billboard" } }
  ],
  registers: UNDERWORLD_REGISTERS,
};


/**
 * The Recognitions (1955), William Gaddis.
 * Indexing: chapter.line: page_number = chapter (1-22), line_number = synthetic coordinate spread through the chapter. Part I 7 chapters + Part II 9 + Part III 5 + unnumbered Epilogue (indexed part_03/chapter_06 pseudo-chapter) = 22 units
 * 132 annotations across 22 chapter units
 * (2 verbatim target phrases, 130 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const THE_RECOGNITIONS_REGISTERS: AnalyticalRegister[] = [
  { id: "forgery-and-authenticity", name: "Forgery & authenticity", category: 'Analytical Register', description: "Wyatt's old-master forgeries and what makes a work, or a self, real.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "religion-and-mithraism", name: "Religion & Mithraism", category: 'Analytical Register', description: "The Reverend Gwyon, Mithraic ritual and counterfeit faiths.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "art-and-old-masters", name: "Art & the old masters", category: 'Analytical Register', description: "Flemish painting, restoration and art as recognition.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "counterfeit-money", name: "Counterfeit money", category: 'Analytical Register', description: "False bills, false values and the economy of the fake.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "village-and-parties", name: "The Village & parties", category: 'Analytical Register', description: "New York bohemia, endless parties and everyone an artist.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "alchemy-and-allusion", name: "Alchemy & allusion", category: 'Analytical Register', description: "Alchemy, Faust and the novel's dense allusive machinery.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "identity-and-recognition", name: "Identity & recognition", category: 'Analytical Register', description: "Recognitions: selves, mothers, works and gods recognised too late.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "music-and-stanley", name: "Music & Stanley", category: 'Analytical Register', description: "Stanley's organ music and composition as the novel's counter-art.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const THE_RECOGNITIONS: WorkDefinition = {
  id: "the-recognitions",
  title: "The Recognitions",
  shortTitle: "TR",
  author: "William Gaddis",
  year: 1955,
  language: 'en',
  description: "Gaddis's novel of forgery and recognition: Part I 7 chapters, Part II 9, Part III 5 and the epilogue as 22 sequential units.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1955 William Gaddis. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 22,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "TR {page}.{line}",
  epubFilename: "the-recognitions.epub",
  annotationsPath: "annotations/the-recognitions",
  coverColor: "violet",
  divisions: [
    { id: "1", number: 1, title: "Part 1 · Chapter 1 — The First Turn of the Screw — Camilla's death and Wyatt's childhood", subtitle: "Part 1 · Chapter 1 — The First Turn of the Screw — Camilla's death and Wyatt's childhood", startPage: 1, endPage: 1, schemaDetails: { scene: "Part 1 · Chapter 1 — The First Turn of the Screw — Camilla's death and Wyatt's childhood" } },
    { id: "2", number: 2, title: "Part 1 · Chapter 2 — Paris — the apprentice painter", subtitle: "Part 1 · Chapter 2 — Paris — the apprentice painter", startPage: 2, endPage: 2, schemaDetails: { scene: "Part 1 · Chapter 2 — Paris — the apprentice painter" } },
    { id: "3", number: 3, title: "Part 1 · Chapter 3 — New York marriage — hack work", subtitle: "Part 1 · Chapter 3 — New York marriage — hack work", startPage: 3, endPage: 3, schemaDetails: { scene: "Part 1 · Chapter 3 — New York marriage — hack work" } },
    { id: "4", number: 4, title: "Part 1 · Chapter 4 — Otto in Central America — the play", subtitle: "Part 1 · Chapter 4 — Otto in Central America — the play", startPage: 4, endPage: 4, schemaDetails: { scene: "Part 1 · Chapter 4 — Otto in Central America — the play" } },
    { id: "5", number: 5, title: "Part 1 · Chapter 5 — The Village party — everyone an artist", subtitle: "Part 1 · Chapter 5 — The Village party — everyone an artist", startPage: 5, endPage: 5, schemaDetails: { scene: "Part 1 · Chapter 5 — The Village party — everyone an artist" } },
    { id: "6", number: 6, title: "Part 1 · Chapter 6 — Otto and Esme — the morning after", subtitle: "Part 1 · Chapter 6 — Otto and Esme — the morning after", startPage: 6, endPage: 6, schemaDetails: { scene: "Part 1 · Chapter 6 — Otto and Esme — the morning after" } },
    { id: "7", number: 7, title: "Part 1 · Chapter 7 — Wyatt's return — Brown's proposal", subtitle: "Part 1 · Chapter 7 — Wyatt's return — Brown's proposal", startPage: 7, endPage: 7, schemaDetails: { scene: "Part 1 · Chapter 7 — Wyatt's return — Brown's proposal" } },
    { id: "8", number: 8, title: "Part 2 · Chapter 1 — Esme working — the model as Virgin", subtitle: "Part 2 · Chapter 1 — Esme working — the model as Virgin", startPage: 8, endPage: 8, schemaDetails: { scene: "Part 2 · Chapter 1 — Esme working — the model as Virgin" } },
    { id: "9", number: 9, title: "Part 2 · Chapter 2 — The forgery business — production", subtitle: "Part 2 · Chapter 2 — The forgery business — production", startPage: 9, endPage: 9, schemaDetails: { scene: "Part 2 · Chapter 2 — The forgery business — production" } },
    { id: "10", number: 10, title: "Part 2 · Chapter 3 — Otto's father — the green scarf", subtitle: "Part 2 · Chapter 3 — Otto's father — the green scarf", startPage: 10, endPage: 10, schemaDetails: { scene: "Part 2 · Chapter 3 — Otto's father — the green scarf" } },
    { id: "11", number: 11, title: "Part 2 · Chapter 4 — Stanley and his mother — the organ work", subtitle: "Part 2 · Chapter 4 — Stanley and his mother — the organ work", startPage: 11, endPage: 11, schemaDetails: { scene: "Part 2 · Chapter 4 — Stanley and his mother — the organ work" } },
    { id: "12", number: 12, title: "Part 2 · Chapter 5 — Village entanglements — Anselm and after", subtitle: "Part 2 · Chapter 5 — Village entanglements — Anselm and after", startPage: 12, endPage: 12, schemaDetails: { scene: "Part 2 · Chapter 5 — Village entanglements — Anselm and after" } },
    { id: "13", number: 13, title: "Part 2 · Chapter 6 — Valentine's criticism — authentication", subtitle: "Part 2 · Chapter 6 — Valentine's criticism — authentication", startPage: 13, endPage: 13, schemaDetails: { scene: "Part 2 · Chapter 6 — Valentine's criticism — authentication" } },
    { id: "14", number: 14, title: "Part 2 · Chapter 7 — The long middle — parties and pressures", subtitle: "Part 2 · Chapter 7 — The long middle — parties and pressures", startPage: 14, endPage: 14, schemaDetails: { scene: "Part 2 · Chapter 7 — The long middle — parties and pressures" } },
    { id: "15", number: 15, title: "Part 2 · Chapter 8 — Wyatt's crisis — canvas fragments", subtitle: "Part 2 · Chapter 8 — Wyatt's crisis — canvas fragments", startPage: 15, endPage: 15, schemaDetails: { scene: "Part 2 · Chapter 8 — Wyatt's crisis — canvas fragments" } },
    { id: "16", number: 16, title: "Part 2 · Chapter 9 — Collapse at Brown's — armour and flight", subtitle: "Part 2 · Chapter 9 — Collapse at Brown's — armour and flight", startPage: 16, endPage: 16, schemaDetails: { scene: "Part 2 · Chapter 9 — Collapse at Brown's — armour and flight" } },
    { id: "17", number: 17, title: "Part 3 · Chapter 1 — Otto as Gordon — revolution witnessed", subtitle: "Part 3 · Chapter 1 — Otto as Gordon — revolution witnessed", startPage: 17, endPage: 17, schemaDetails: { scene: "Part 3 · Chapter 1 — Otto as Gordon — revolution witnessed" } },
    { id: "18", number: 18, title: "Part 3 · Chapter 2 — Home — the father's Mithraic sermon", subtitle: "Part 3 · Chapter 2 — Home — the father's Mithraic sermon", startPage: 18, endPage: 18, schemaDetails: { scene: "Part 3 · Chapter 2 — Home — the father's Mithraic sermon" } },
    { id: "19", number: 19, title: "Part 3 · Chapter 3 — The Last Turn of the Screw — Spain", subtitle: "Part 3 · Chapter 3 — The Last Turn of the Screw — Spain", startPage: 19, endPage: 19, schemaDetails: { scene: "Part 3 · Chapter 3 — The Last Turn of the Screw — Spain" } },
    { id: "20", number: 20, title: "Part 3 · Chapter 4 — Stanley at sea — palimpsests", subtitle: "Part 3 · Chapter 4 — Stanley at sea — palimpsests", startPage: 20, endPage: 20, schemaDetails: { scene: "Part 3 · Chapter 4 — Stanley at sea — palimpsests" } },
    { id: "21", number: 21, title: "Part 3 · Chapter 5 — Aftermath — Esme and the dispersed cast", subtitle: "Part 3 · Chapter 5 — Aftermath — Esme and the dispersed cast", startPage: 21, endPage: 21, schemaDetails: { scene: "Part 3 · Chapter 5 — Aftermath — Esme and the dispersed cast" } },
    { id: "22", number: 22, title: "Part 3 · Chapter 6 — Epilogue — Stanley at Fenestrula", subtitle: "Part 3 · Chapter 6 — Epilogue — Stanley at Fenestrula", startPage: 22, endPage: 22, schemaDetails: { scene: "Part 3 · Chapter 6 — Epilogue — Stanley at Fenestrula" } }
  ],
  registers: THE_RECOGNITIONS_REGISTERS,
};


/**
 * Ada, or Ardor: A Family Chronicle (1969), Vladimir Nabokov.
 * Indexing: chapter.line: page_number = chapter (1-69), line_number = synthetic coordinate spread through the chapter. Part 1: 43 chapters (1863-1888) + Part 2: 11 (1888-1893) + Part 3: 8 (1893-1922) + Part 4: unsubdivided, 1 unit (1922) + Part 5: 6 (1922-1967) = 69 units. Part 1 = 43 VERIFIED.
 * 414 annotations across 69 chapter units
 * (1 verbatim target phrases, 413 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const ADA_REGISTERS: AnalyticalRegister[] = [
  { id: "ardis-and-memory", name: "Ardis & memory", category: 'Analytical Register', description: "Ardis Hall, the summers of 1884 and 1888, and memory's reconstructions.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "time-and-texture", name: "Time & texture", category: 'Analytical Register', description: "Van's Texture of Time and the novel's philosophy of duration.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "terra-and-antiterra", name: "Terra & Antiterra", category: 'Analytical Register', description: "The twin worlds, their history and the forbidden knowledge of Terra.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "family-and-incest", name: "Family & incest", category: 'Analytical Register', description: "The Veen family tree and the sibling love at its centre.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "lucette-and-loss", name: "Lucette & loss", category: 'Analytical Register', description: "Lucette, exclusion, and the novel's gathering losses.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "wordplay-and-languages", name: "Wordplay & languages", category: 'Analytical Register', description: "English, French and Russian wordplay, anagrams and invented tongues.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "art-film-and-stage", name: "Art, film & stage", category: 'Analytical Register', description: "Painting, cinema, theatre and Ada as actress and model.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "nature-and-lepidoptera", name: "Nature & lepidoptera", category: 'Analytical Register', description: "Orchids, butterflies, botany and Nabokov's naturalist eye.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const ADA: WorkDefinition = {
  id: "ada",
  title: "Ada, or Ardor: A Family Chronicle",
  shortTitle: "Ada",
  author: "Vladimir Nabokov",
  year: 1969,
  language: 'en',
  description: "Nabokov's family chronicle of Van and Ada on Antiterra: five parts as 69 sequential units, indexed by unit and annotation slot.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1969 Vladimir Nabokov. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 69,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Ada {page}.{line}",
  epubFilename: "ada.epub",
  annotationsPath: "annotations/ada",
  coverColor: "fuchsia",
  divisions: [
    { id: "1", number: 1, title: "Part 1 · Chapter 1 — Genealogy and the attic discovery", subtitle: "Part 1 · Chapter 1 — Genealogy and the attic discovery", startPage: 1, endPage: 1, schemaDetails: { scene: "Part 1 · Chapter 1 — Genealogy and the attic discovery" } },
    { id: "2", number: 2, title: "Part 1 · Chapter 2 — Demon and Marina — the parents' affair", subtitle: "Part 1 · Chapter 2 — Demon and Marina — the parents' affair", startPage: 2, endPage: 2, schemaDetails: { scene: "Part 1 · Chapter 2 — Demon and Marina — the parents' affair" } },
    { id: "3", number: 3, title: "Part 1 · Chapter 3 — Aqua — Terra, water and madness", subtitle: "Part 1 · Chapter 3 — Aqua — Terra, water and madness", startPage: 3, endPage: 3, schemaDetails: { scene: "Part 1 · Chapter 3 — Aqua — Terra, water and madness" } },
    { id: "4", number: 4, title: "Part 1 · Chapter 4 — Van's first love and schooling", subtitle: "Part 1 · Chapter 4 — Van's first love and schooling", startPage: 4, endPage: 4, schemaDetails: { scene: "Part 1 · Chapter 4 — Van's first love and schooling" } },
    { id: "5", number: 5, title: "Part 1 · Chapter 5 — Arrival at Ardis, 1884", subtitle: "Part 1 · Chapter 5 — Arrival at Ardis, 1884", startPage: 5, endPage: 5, schemaDetails: { scene: "Part 1 · Chapter 5 — Arrival at Ardis, 1884" } },
    { id: "6", number: 6, title: "Part 1 · Chapter 6 — Ada's tour of the manor", subtitle: "Part 1 · Chapter 6 — Ada's tour of the manor", startPage: 6, endPage: 6, schemaDetails: { scene: "Part 1 · Chapter 6 — Ada's tour of the manor" } },
    { id: "7", number: 7, title: "Part 1 · Chapter 7 — Blanche and the servants' world", subtitle: "Part 1 · Chapter 7 — Blanche and the servants' world", startPage: 7, endPage: 7, schemaDetails: { scene: "Part 1 · Chapter 7 — Blanche and the servants' world" } },
    { id: "8", number: 8, title: "Part 1 · Chapter 8 — Ardis days — games, botany, desire", subtitle: "Part 1 · Chapter 8 — Ardis days — games, botany, desire", startPage: 8, endPage: 8, schemaDetails: { scene: "Part 1 · Chapter 8 — Ardis days — games, botany, desire" } },
    { id: "9", number: 9, title: "Part 1 · Chapter 9 — The library and forbidden reading", subtitle: "Part 1 · Chapter 9 — The library and forbidden reading", startPage: 9, endPage: 9, schemaDetails: { scene: "Part 1 · Chapter 9 — The library and forbidden reading" } },
    { id: "10", number: 10, title: "Part 1 · Chapter 10 — Lucette intruding — the third child", subtitle: "Part 1 · Chapter 10 — Lucette intruding — the third child", startPage: 10, endPage: 10, schemaDetails: { scene: "Part 1 · Chapter 10 — Lucette intruding — the third child" } },
    { id: "11", number: 11, title: "Part 1 · Chapter 11 — Nights at Ardis — longing", subtitle: "Part 1 · Chapter 11 — Nights at Ardis — longing", startPage: 11, endPage: 11, schemaDetails: { scene: "Part 1 · Chapter 11 — Nights at Ardis — longing" } },
    { id: "12", number: 12, title: "Part 1 · Chapter 12 — First breakfast alone — nearness", subtitle: "Part 1 · Chapter 12 — First breakfast alone — nearness", startPage: 12, endPage: 12, schemaDetails: { scene: "Part 1 · Chapter 12 — First breakfast alone — nearness" } },
    { id: "13", number: 13, title: "Part 1 · Chapter 13 — Ada's twelfth birthday picnic", subtitle: "Part 1 · Chapter 13 — Ada's twelfth birthday picnic", startPage: 13, endPage: 13, schemaDetails: { scene: "Part 1 · Chapter 13 — Ada's twelfth birthday picnic" } },
    { id: "14", number: 14, title: "Part 1 · Chapter 14 — After the picnic — Greg Erminin", subtitle: "Part 1 · Chapter 14 — After the picnic — Greg Erminin", startPage: 14, endPage: 14, schemaDetails: { scene: "Part 1 · Chapter 14 — After the picnic — Greg Erminin" } },
    { id: "15", number: 15, title: "Part 1 · Chapter 15 — Ardis the First — deepening summer", subtitle: "Part 1 · Chapter 15 — Ardis the First — deepening summer", startPage: 15, endPage: 15, schemaDetails: { scene: "Part 1 · Chapter 15 — Ardis the First — deepening summer" } },
    { id: "16", number: 16, title: "Part 1 · Chapter 16 — Mlle Larivière and the governess world", subtitle: "Part 1 · Chapter 16 — Mlle Larivière and the governess world", startPage: 16, endPage: 16, schemaDetails: { scene: "Part 1 · Chapter 16 — Mlle Larivière and the governess world" } },
    { id: "17", number: 17, title: "Part 1 · Chapter 17 — Marina and the film world", subtitle: "Part 1 · Chapter 17 — Marina and the film world", startPage: 17, endPage: 17, schemaDetails: { scene: "Part 1 · Chapter 17 — Marina and the film world" } },
    { id: "18", number: 18, title: "Part 1 · Chapter 18 — The burning barn — consummation approached", subtitle: "Part 1 · Chapter 18 — The burning barn — consummation approached", startPage: 18, endPage: 18, schemaDetails: { scene: "Part 1 · Chapter 18 — The burning barn — consummation approached" } },
    { id: "19", number: 19, title: "Part 1 · Chapter 19 — Lovers at Ardis — the idyll at full stretch", subtitle: "Part 1 · Chapter 19 — Lovers at Ardis — the idyll at full stretch", startPage: 19, endPage: 19, schemaDetails: { scene: "Part 1 · Chapter 19 — Lovers at Ardis — the idyll at full stretch" } },
    { id: "20", number: 20, title: "Part 1 · Chapter 20 — Kim Beauharnais — the camera", subtitle: "Part 1 · Chapter 20 — Kim Beauharnais — the camera", startPage: 20, endPage: 20, schemaDetails: { scene: "Part 1 · Chapter 20 — Kim Beauharnais — the camera" } },
    { id: "21", number: 21, title: "Part 1 · Chapter 21 — Ardis rituals — orchids and albums", subtitle: "Part 1 · Chapter 21 — Ardis rituals — orchids and albums", startPage: 21, endPage: 21, schemaDetails: { scene: "Part 1 · Chapter 21 — Ardis rituals — orchids and albums" } },
    { id: "22", number: 22, title: "Part 1 · Chapter 22 — End of the first summer approaches", subtitle: "Part 1 · Chapter 22 — End of the first summer approaches", startPage: 22, endPage: 22, schemaDetails: { scene: "Part 1 · Chapter 22 — End of the first summer approaches" } },
    { id: "23", number: 23, title: "Part 1 · Chapter 23 — Lucette foreshadowed — water and falling", subtitle: "Part 1 · Chapter 23 — Lucette foreshadowed — water and falling", startPage: 23, endPage: 23, schemaDetails: { scene: "Part 1 · Chapter 23 — Lucette foreshadowed — water and falling" } },
    { id: "24", number: 24, title: "Part 1 · Chapter 24 — Parting from Ardis, 1884", subtitle: "Part 1 · Chapter 24 — Parting from Ardis, 1884", startPage: 24, endPage: 24, schemaDetails: { scene: "Part 1 · Chapter 24 — Parting from Ardis, 1884" } },
    { id: "25", number: 25, title: "Part 1 · Chapter 25 — Close of Ardis the First", subtitle: "Part 1 · Chapter 25 — Close of Ardis the First", startPage: 25, endPage: 25, schemaDetails: { scene: "Part 1 · Chapter 25 — Close of Ardis the First" } },
    { id: "26", number: 26, title: "Part 1 · Chapter 26 — School years — letters and distance", subtitle: "Part 1 · Chapter 26 — School years — letters and distance", startPage: 26, endPage: 26, schemaDetails: { scene: "Part 1 · Chapter 26 — School years — letters and distance" } },
    { id: "27", number: 27, title: "Part 1 · Chapter 27 — Van's studies and other women", subtitle: "Part 1 · Chapter 27 — Van's studies and other women", startPage: 27, endPage: 27, schemaDetails: { scene: "Part 1 · Chapter 27 — Van's studies and other women" } },
    { id: "28", number: 28, title: "Part 1 · Chapter 28 — Ada's schooling and suitors", subtitle: "Part 1 · Chapter 28 — Ada's schooling and suitors", startPage: 28, endPage: 28, schemaDetails: { scene: "Part 1 · Chapter 28 — Ada's schooling and suitors" } },
    { id: "29", number: 29, title: "Part 1 · Chapter 29 — Between summers — the family disperses", subtitle: "Part 1 · Chapter 29 — Between summers — the family disperses", startPage: 29, endPage: 29, schemaDetails: { scene: "Part 1 · Chapter 29 — Between summers — the family disperses" } },
    { id: "30", number: 30, title: "Part 1 · Chapter 30 — Return to Ardis, 1888", subtitle: "Part 1 · Chapter 30 — Return to Ardis, 1888", startPage: 30, endPage: 30, schemaDetails: { scene: "Part 1 · Chapter 30 — Return to Ardis, 1888" } },
    { id: "31", number: 31, title: "Part 1 · Chapter 31 — Ardis replayed — Lucette at twelve", subtitle: "Part 1 · Chapter 31 — Ardis replayed — Lucette at twelve", startPage: 31, endPage: 31, schemaDetails: { scene: "Part 1 · Chapter 31 — Ardis replayed — Lucette at twelve" } },
    { id: "32", number: 32, title: "Part 1 · Chapter 32 — Jealousy — Percy de Prey", subtitle: "Part 1 · Chapter 32 — Jealousy — Percy de Prey", startPage: 32, endPage: 32, schemaDetails: { scene: "Part 1 · Chapter 32 — Jealousy — Percy de Prey" } },
    { id: "33", number: 33, title: "Part 1 · Chapter 33 — Ada's secrets — Rack and the music lessons", subtitle: "Part 1 · Chapter 33 — Ada's secrets — Rack and the music lessons", startPage: 33, endPage: 33, schemaDetails: { scene: "Part 1 · Chapter 33 — Ada's secrets — Rack and the music lessons" } },
    { id: "34", number: 34, title: "Part 1 · Chapter 34 — Lucette the pest — shooting gallery and pavilion", subtitle: "Part 1 · Chapter 34 — Lucette the pest — shooting gallery and pavilion", startPage: 34, endPage: 34, schemaDetails: { scene: "Part 1 · Chapter 34 — Lucette the pest — shooting gallery and pavilion" } },
    { id: "35", number: 35, title: "Part 1 · Chapter 35 — Games replayed — leaptoad and surveillance", subtitle: "Part 1 · Chapter 35 — Games replayed — leaptoad and surveillance", startPage: 35, endPage: 35, schemaDetails: { scene: "Part 1 · Chapter 35 — Games replayed — leaptoad and surveillance" } },
    { id: "36", number: 36, title: "Part 1 · Chapter 36 — Demon visits — the father at Ardis", subtitle: "Part 1 · Chapter 36 — Demon visits — the father at Ardis", startPage: 36, endPage: 36, schemaDetails: { scene: "Part 1 · Chapter 36 — Demon visits — the father at Ardis" } },
    { id: "37", number: 37, title: "Part 1 · Chapter 37 — The sixteenth birthday approaches", subtitle: "Part 1 · Chapter 37 — The sixteenth birthday approaches", startPage: 37, endPage: 37, schemaDetails: { scene: "Part 1 · Chapter 37 — The sixteenth birthday approaches" } },
    { id: "38", number: 38, title: "Part 1 · Chapter 38 — The 1888 picnic — ride home with Lucette", subtitle: "Part 1 · Chapter 38 — The 1888 picnic — ride home with Lucette", startPage: 38, endPage: 38, schemaDetails: { scene: "Part 1 · Chapter 38 — The 1888 picnic — ride home with Lucette" } },
    { id: "39", number: 39, title: "Part 1 · Chapter 39 — Percy's assault and Van's rage", subtitle: "Part 1 · Chapter 39 — Percy's assault and Van's rage", startPage: 39, endPage: 39, schemaDetails: { scene: "Part 1 · Chapter 39 — Percy's assault and Van's rage" } },
    { id: "40", number: 40, title: "Part 1 · Chapter 40 — Film-party dinner — the note and the necklace", subtitle: "Part 1 · Chapter 40 — Film-party dinner — the note and the necklace", startPage: 40, endPage: 40, schemaDetails: { scene: "Part 1 · Chapter 40 — Film-party dinner — the note and the necklace" } },
    { id: "41", number: 41, title: "Part 1 · Chapter 41 — Discovery and flight from Ardis", subtitle: "Part 1 · Chapter 41 — Discovery and flight from Ardis", startPage: 41, endPage: 41, schemaDetails: { scene: "Part 1 · Chapter 41 — Discovery and flight from Ardis" } },
    { id: "42", number: 42, title: "Part 1 · Chapter 42 — Duel, hospital, Rack dying", subtitle: "Part 1 · Chapter 42 — Duel, hospital, Rack dying", startPage: 42, endPage: 42, schemaDetails: { scene: "Part 1 · Chapter 42 — Duel, hospital, Rack dying" } },
    { id: "43", number: 43, title: "Part 1 · Chapter 43 — Cordula in Manhattan — recovery", subtitle: "Part 1 · Chapter 43 — Cordula in Manhattan — recovery", startPage: 43, endPage: 43, schemaDetails: { scene: "Part 1 · Chapter 43 — Cordula in Manhattan — recovery" } },
    { id: "44", number: 44, title: "Part 2 · Chapter 1 — Ada's letters — the desperate correspondence", subtitle: "Part 2 · Chapter 1 — Ada's letters — the desperate correspondence", startPage: 44, endPage: 44, schemaDetails: { scene: "Part 2 · Chapter 1 — Ada's letters — the desperate correspondence" } },
    { id: "45", number: 45, title: "Part 2 · Chapter 2 — Letters from Terra — Van's novel", subtitle: "Part 2 · Chapter 2 — Letters from Terra — Van's novel", startPage: 45, endPage: 45, schemaDetails: { scene: "Part 2 · Chapter 2 — Letters from Terra — Van's novel" } },
    { id: "46", number: 46, title: "Part 2 · Chapter 3 — Villa Venus — the brothel chain", subtitle: "Part 2 · Chapter 3 — Villa Venus — the brothel chain", startPage: 46, endPage: 46, schemaDetails: { scene: "Part 2 · Chapter 3 — Villa Venus — the brothel chain" } },
    { id: "47", number: 47, title: "Part 2 · Chapter 4 — Lectures on dreams — Van's career", subtitle: "Part 2 · Chapter 4 — Lectures on dreams — Van's career", startPage: 47, endPage: 47, schemaDetails: { scene: "Part 2 · Chapter 4 — Lectures on dreams — Van's career" } },
    { id: "48", number: 48, title: "Part 2 · Chapter 5 — Lucette brings Ada's letter — Vinelander's offer", subtitle: "Part 2 · Chapter 5 — Lucette brings Ada's letter — Vinelander's offer", startPage: 48, endPage: 48, schemaDetails: { scene: "Part 2 · Chapter 5 — Lucette brings Ada's letter — Vinelander's offer" } },
    { id: "49", number: 49, title: "Part 2 · Chapter 6 — Manhattan together — Cordula's apartment", subtitle: "Part 2 · Chapter 6 — Manhattan together — Cordula's apartment", startPage: 49, endPage: 49, schemaDetails: { scene: "Part 2 · Chapter 6 — Manhattan together — Cordula's apartment" } },
    { id: "50", number: 50, title: "Part 2 · Chapter 7 — Kim's blackmail — Jones the policeman", subtitle: "Part 2 · Chapter 7 — Kim's blackmail — Jones the policeman", startPage: 50, endPage: 50, schemaDetails: { scene: "Part 2 · Chapter 7 — Kim's blackmail — Jones the policeman" } },
    { id: "51", number: 51, title: "Part 2 · Chapter 8 — Van, Ada, Lucette — Ursus dinner", subtitle: "Part 2 · Chapter 8 — Van, Ada, Lucette — Ursus dinner", startPage: 51, endPage: 51, schemaDetails: { scene: "Part 2 · Chapter 8 — Van, Ada, Lucette — Ursus dinner" } },
    { id: "52", number: 52, title: "Part 2 · Chapter 9 — Ada the actress — films and Chekhov", subtitle: "Part 2 · Chapter 9 — Ada the actress — films and Chekhov", startPage: 52, endPage: 52, schemaDetails: { scene: "Part 2 · Chapter 9 — Ada the actress — films and Chekhov" } },
    { id: "53", number: 53, title: "Part 2 · Chapter 10 — Demon discovers them — Dan's death", subtitle: "Part 2 · Chapter 10 — Demon discovers them — Dan's death", startPage: 53, endPage: 53, schemaDetails: { scene: "Part 2 · Chapter 10 — Demon discovers them — Dan's death" } },
    { id: "54", number: 54, title: "Part 2 · Chapter 11 — Demon's ultimatum — separation imposed", subtitle: "Part 2 · Chapter 11 — Demon's ultimatum — separation imposed", startPage: 54, endPage: 54, schemaDetails: { scene: "Part 2 · Chapter 11 — Demon's ultimatum — separation imposed" } },
    { id: "55", number: 55, title: "Part 3 · Chapter 1 — Empty years — travel, work, Marina's death", subtitle: "Part 3 · Chapter 1 — Empty years — travel, work, Marina's death", startPage: 55, endPage: 55, schemaDetails: { scene: "Part 3 · Chapter 1 — Empty years — travel, work, Marina's death" } },
    { id: "56", number: 56, title: "Part 3 · Chapter 2 — Ada married — Vinelander and distance", subtitle: "Part 3 · Chapter 2 — Ada married — Vinelander and distance", startPage: 56, endPage: 56, schemaDetails: { scene: "Part 3 · Chapter 2 — Ada married — Vinelander and distance" } },
    { id: "57", number: 57, title: "Part 3 · Chapter 3 — Lucette in England — 1901", subtitle: "Part 3 · Chapter 3 — Lucette in England — 1901", startPage: 57, endPage: 57, schemaDetails: { scene: "Part 3 · Chapter 3 — Lucette in England — 1901" } },
    { id: "58", number: 58, title: "Part 3 · Chapter 4 — Admiral Tobakoff — Don Juan's Last Fling", subtitle: "Part 3 · Chapter 4 — Admiral Tobakoff — Don Juan's Last Fling", startPage: 58, endPage: 58, schemaDetails: { scene: "Part 3 · Chapter 4 — Admiral Tobakoff — Don Juan's Last Fling" } },
    { id: "59", number: 59, title: "Part 3 · Chapter 5 — Lucette's suicide — pills and the Atlantic", subtitle: "Part 3 · Chapter 5 — Lucette's suicide — pills and the Atlantic", startPage: 59, endPage: 59, schemaDetails: { scene: "Part 3 · Chapter 5 — Lucette's suicide — pills and the Atlantic" } },
    { id: "60", number: 60, title: "Part 3 · Chapter 6 — Demon's death — plane crash, 1905", subtitle: "Part 3 · Chapter 6 — Demon's death — plane crash, 1905", startPage: 60, endPage: 60, schemaDetails: { scene: "Part 3 · Chapter 6 — Demon's death — plane crash, 1905" } },
    { id: "61", number: 61, title: "Part 3 · Chapter 7 — Switzerland 1905 — affair resumed, Andrey ill", subtitle: "Part 3 · Chapter 7 — Switzerland 1905 — affair resumed, Andrey ill", startPage: 61, endPage: 61, schemaDetails: { scene: "Part 3 · Chapter 7 — Switzerland 1905 — affair resumed, Andrey ill" } },
    { id: "62", number: 62, title: "Part 3 · Chapter 8 — Seventeen years — Andrey's illness and death", subtitle: "Part 3 · Chapter 8 — Seventeen years — Andrey's illness and death", startPage: 62, endPage: 62, schemaDetails: { scene: "Part 3 · Chapter 8 — Seventeen years — Andrey's illness and death" } },
    { id: "63", number: 63, title: "Part 4 · Chapter 1 — The Texture of Time — lecture and reunion drive", subtitle: "Part 4 · Chapter 1 — The Texture of Time — lecture and reunion drive", startPage: 63, endPage: 63, schemaDetails: { scene: "Part 4 · Chapter 1 — The Texture of Time — lecture and reunion drive" } },
    { id: "64", number: 64, title: "Part 5 · Chapter 1 — Old age together — the memoir completed", subtitle: "Part 5 · Chapter 1 — Old age together — the memoir completed", startPage: 64, endPage: 64, schemaDetails: { scene: "Part 5 · Chapter 1 — Old age together — the memoir completed" } },
    { id: "65", number: 65, title: "Part 5 · Chapter 2 — Marginalia — Ada in the margins", subtitle: "Part 5 · Chapter 2 — Marginalia — Ada in the margins", startPage: 65, endPage: 65, schemaDetails: { scene: "Part 5 · Chapter 2 — Marginalia — Ada in the margins" } },
    { id: "66", number: 66, title: "Part 5 · Chapter 3 — Death discussed — the lovers' conversation", subtitle: "Part 5 · Chapter 3 — Death discussed — the lovers' conversation", startPage: 66, endPage: 66, schemaDetails: { scene: "Part 5 · Chapter 3 — Death discussed — the lovers' conversation" } },
    { id: "67", number: 67, title: "Part 5 · Chapter 4 — Vaniada — names merging", subtitle: "Part 5 · Chapter 4 — Vaniada — names merging", startPage: 67, endPage: 67, schemaDetails: { scene: "Part 5 · Chapter 4 — Vaniada — names merging" } },
    { id: "68", number: 68, title: "Part 5 · Chapter 5 — The book as body — pain and persistence", subtitle: "Part 5 · Chapter 5 — The book as body — pain and persistence", startPage: 68, endPage: 68, schemaDetails: { scene: "Part 5 · Chapter 5 — The book as body — pain and persistence" } },
    { id: "69", number: 69, title: "Part 5 · Chapter 6 — Coda — family chronicle closed", subtitle: "Part 5 · Chapter 6 — Coda — family chronicle closed", startPage: 69, endPage: 69, schemaDetails: { scene: "Part 5 · Chapter 6 — Coda — family chronicle closed" } }
  ],
  registers: ADA_REGISTERS,
};


/**
 * Pattern Recognition (2003), William Gibson.
 * Indexing: chapter.line: page_number = chapter, line_number = synthetic coordinate spread 1/19/37/55/73/91.
 * 258 annotations across 43 chapter units
 * (43 verbatim target phrases, 215 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const PATTERN_RECOGNITION_REGISTERS: AnalyticalRegister[] = [
  { id: "pattern-and-data", name: "Pattern & data", category: 'Analytical Register', description: "Pattern recognition, data trails and apophenia in a networked world.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "media-and-celebrity", name: "Media & celebrity", category: 'Analytical Register', description: "Brands, footage, fame and the manufacture of attention.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "corporate-and-state-power", name: "Corporate & state power", category: 'Analytical Register', description: "Agencies, corporations and the contractors who serve both.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "bodies-and-identity", name: "Bodies & identity", category: 'Analytical Register', description: "Allergies, addictions, prostheses and selves under pressure.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "hardboiled-noir-intertext", name: "Hardboiled & noir intertext", category: 'Analytical Register', description: "Chandler, Hammett and the detective machinery under Gibson's surfaces.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "street-tech-and-slang", name: "Street tech & slang", category: 'Analytical Register', description: "Uses found for things: street technology and Gibson's slang.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "footage-and-apophenia", name: "Footage & apophenia", category: 'Analytical Register', description: "The mysterious footage and the compulsion to find the pattern.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "grief-and-september-11", name: "Grief & September 11", category: 'Analytical Register', description: "Cayce's missing father and the wound under Pattern Recognition.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const PATTERN_RECOGNITION: WorkDefinition = {
  id: "pattern-recognition",
  title: "Pattern Recognition",
  shortTitle: "PR",
  author: "William Gibson",
  year: 2003,
  language: 'en',
  description: "Gibson's Blue Ant opener: Cayce Pollard, the footage and a logo allergy, in 43 titled chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 2003 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 43,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "PR {page}.{line}",
  epubFilename: "pattern-recognition.epub",
  annotationsPath: "annotations/pattern-recognition",
  coverColor: "cyan",
  divisions: [
    { id: "1", number: 1, title: "THE WEBSITE OF DREADFUL NIGHT", subtitle: "THE WEBSITE OF DREADFUL NIGHT", startPage: 1, endPage: 1, schemaDetails: { scene: "THE WEBSITE OF DREADFUL NIGHT" } },
    { id: "2", number: 2, title: "BITCH", subtitle: "BITCH", startPage: 2, endPage: 2, schemaDetails: { scene: "BITCH" } },
    { id: "3", number: 3, title: "THE ATTACHMENT", subtitle: "THE ATTACHMENT", startPage: 3, endPage: 3, schemaDetails: { scene: "THE ATTACHMENT" } },
    { id: "4", number: 4, title: "MATH GRENADES", subtitle: "MATH GRENADES", startPage: 4, endPage: 4, schemaDetails: { scene: "MATH GRENADES" } },
    { id: "5", number: 5, title: "WHAT THEY DESERVE", subtitle: "WHAT THEY DESERVE", startPage: 5, endPage: 5, schemaDetails: { scene: "WHAT THEY DESERVE" } },
    { id: "6", number: 6, title: "THE MATCH FACTORY", subtitle: "THE MATCH FACTORY", startPage: 6, endPage: 6, schemaDetails: { scene: "THE MATCH FACTORY" } },
    { id: "7", number: 7, title: "THE PROPOSITION", subtitle: "THE PROPOSITION", startPage: 7, endPage: 7, schemaDetails: { scene: "THE PROPOSITION" } },
    { id: "8", number: 8, title: "WATERMARK", subtitle: "WATERMARK", startPage: 8, endPage: 8, schemaDetails: { scene: "WATERMARK" } },
    { id: "9", number: 9, title: "TRANS", subtitle: "TRANS", startPage: 9, endPage: 9, schemaDetails: { scene: "TRANS" } },
    { id: "10", number: 10, title: "JACK MOVES, JANE FACES", subtitle: "JACK MOVES, JANE FACES", startPage: 10, endPage: 10, schemaDetails: { scene: "JACK MOVES, JANE FACES" } },
    { id: "11", number: 11, title: "BOONE CHU", subtitle: "BOONE CHU", startPage: 11, endPage: 11, schemaDetails: { scene: "BOONE CHU" } },
    { id: "12", number: 12, title: "APOPHENIA", subtitle: "APOPHENIA", startPage: 12, endPage: 12, schemaDetails: { scene: "APOPHENIA" } },
    { id: "13", number: 13, title: "LITTLE BOAT", subtitle: "LITTLE BOAT", startPage: 13, endPage: 13, schemaDetails: { scene: "LITTLE BOAT" } },
    { id: "14", number: 14, title: "THE GAIJIN FACE OF BIKKLE", subtitle: "THE GAIJIN FACE OF BIKKLE", startPage: 14, endPage: 14, schemaDetails: { scene: "THE GAIJIN FACE OF BIKKLE" } },
    { id: "15", number: 15, title: "SINGULARITY", subtitle: "SINGULARITY", startPage: 15, endPage: 15, schemaDetails: { scene: "SINGULARITY" } },
    { id: "16", number: 16, title: "GOING MOBILE", subtitle: "GOING MOBILE", startPage: 16, endPage: 16, schemaDetails: { scene: "GOING MOBILE" } },
    { id: "17", number: 17, title: "MAKING MAYHEM", subtitle: "MAKING MAYHEM", startPage: 17, endPage: 17, schemaDetails: { scene: "MAKING MAYHEM" } },
    { id: "18", number: 18, title: "HONGO", subtitle: "HONGO", startPage: 18, endPage: 18, schemaDetails: { scene: "HONGO" } },
    { id: "19", number: 19, title: "INTO THE MYSTIC", subtitle: "INTO THE MYSTIC", startPage: 19, endPage: 19, schemaDetails: { scene: "INTO THE MYSTIC" } },
    { id: "20", number: 20, title: "UBER-BONES", subtitle: "UBER-BONES", startPage: 20, endPage: 20, schemaDetails: { scene: "UBER-BONES" } },
    { id: "21", number: 21, title: "THE DEAD REMEMBER", subtitle: "THE DEAD REMEMBER", startPage: 21, endPage: 21, schemaDetails: { scene: "THE DEAD REMEMBER" } },
    { id: "22", number: 22, title: "TARN", subtitle: "TARN", startPage: 22, endPage: 22, schemaDetails: { scene: "TARN" } },
    { id: "23", number: 23, title: "DICKHEADS", subtitle: "DICKHEADS", startPage: 23, endPage: 23, schemaDetails: { scene: "DICKHEADS" } },
    { id: "24", number: 24, title: "CYPRUS", subtitle: "CYPRUS", startPage: 24, endPage: 24, schemaDetails: { scene: "CYPRUS" } },
    { id: "25", number: 25, title: "SIGIL", subtitle: "SIGIL", startPage: 25, endPage: 25, schemaDetails: { scene: "SIGIL" } },
    { id: "26", number: 26, title: "SIGINT", subtitle: "SIGINT", startPage: 26, endPage: 26, schemaDetails: { scene: "SIGINT" } },
    { id: "27", number: 27, title: "THE SHAPE OF THE ENTHUSIAST", subtitle: "THE SHAPE OF THE ENTHUSIAST", startPage: 27, endPage: 27, schemaDetails: { scene: "THE SHAPE OF THE ENTHUSIAST" } },
    { id: "28", number: 28, title: "WITHIN THE MEANING", subtitle: "WITHIN THE MEANING", startPage: 28, endPage: 28, schemaDetails: { scene: "WITHIN THE MEANING" } },
    { id: "29", number: 29, title: "PROTOCOL", subtitle: "PROTOCOL", startPage: 29, endPage: 29, schemaDetails: { scene: "PROTOCOL" } },
    { id: "30", number: 30, title: ".RU", subtitle: ".RU", startPage: 30, endPage: 30, schemaDetails: { scene: ".RU" } },
    { id: "31", number: 31, title: "THE PROTOTYPE", subtitle: "THE PROTOTYPE", startPage: 31, endPage: 31, schemaDetails: { scene: "THE PROTOTYPE" } },
    { id: "32", number: 32, title: "PARTICIPATION MYSTIQUE", subtitle: "PARTICIPATION MYSTIQUE", startPage: 32, endPage: 32, schemaDetails: { scene: "PARTICIPATION MYSTIQUE" } },
    { id: "33", number: 33, title: "BOT", subtitle: "BOT", startPage: 33, endPage: 33, schemaDetails: { scene: "BOT" } },
    { id: "34", number: 34, title: "ZAMOSKVARECH", subtitle: "ZAMOSKVARECH", startPage: 34, endPage: 34, schemaDetails: { scene: "ZAMOSKVARECH" } },
    { id: "35", number: 35, title: "KDOEMN", subtitle: "KDOEMN", startPage: 35, endPage: 35, schemaDetails: { scene: "KDOEMN" } },
    { id: "36", number: 36, title: "THE DIG", subtitle: "THE DIG", startPage: 36, endPage: 36, schemaDetails: { scene: "THE DIG" } },
    { id: "37", number: 37, title: "KINO", subtitle: "KINO", startPage: 37, endPage: 37, schemaDetails: { scene: "KINO" } },
    { id: "38", number: 38, title: "PUPPENKOPF", subtitle: "PUPPENKOPF", startPage: 38, endPage: 38, schemaDetails: { scene: "PUPPENKOPF" } },
    { id: "39", number: 39, title: "RED DUST", subtitle: "RED DUST", startPage: 39, endPage: 39, schemaDetails: { scene: "RED DUST" } },
    { id: "40", number: 40, title: "THE DREAM ACADEMY", subtitle: "THE DREAM ACADEMY", startPage: 40, endPage: 40, schemaDetails: { scene: "THE DREAM ACADEMY" } },
    { id: "41", number: 41, title: "A TOAST TO MR. POLLARD", subtitle: "A TOAST TO MR. POLLARD", startPage: 41, endPage: 41, schemaDetails: { scene: "A TOAST TO MR. POLLARD" } },
    { id: "42", number: 42, title: "HIS MISSINGNESS", subtitle: "HIS MISSINGNESS", startPage: 42, endPage: 42, schemaDetails: { scene: "HIS MISSINGNESS" } },
    { id: "43", number: 43, title: "MAIL", subtitle: "MAIL", startPage: 43, endPage: 43, schemaDetails: { scene: "MAIL" } }
  ],
  registers: PATTERN_RECOGNITION_REGISTERS,
};


/**
 * Spook Country (2007), William Gibson.
 * Indexing: chapter.line: page_number = chapter, line_number = synthetic coordinate spread 1/19/37/55/73/91.
 * 504 annotations across 84 chapter units
 * (84 verbatim target phrases, 420 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const SPOOK_COUNTRY_REGISTERS: AnalyticalRegister[] = [
  { id: "pattern-and-data", name: "Pattern & data", category: 'Analytical Register', description: "Pattern recognition, data trails and apophenia in a networked world.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "media-and-celebrity", name: "Media & celebrity", category: 'Analytical Register', description: "Brands, footage, fame and the manufacture of attention.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "corporate-and-state-power", name: "Corporate & state power", category: 'Analytical Register', description: "Agencies, corporations and the contractors who serve both.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "bodies-and-identity", name: "Bodies & identity", category: 'Analytical Register', description: "Allergies, addictions, prostheses and selves under pressure.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "hardboiled-noir-intertext", name: "Hardboiled & noir intertext", category: 'Analytical Register', description: "Chandler, Hammett and the detective machinery under Gibson's surfaces.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "locative-and-everted-cyberspace", name: "Locative & everted cyberspace", category: 'Analytical Register', description: "Cyberspace turned inside out: locative art and tagged space.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "espionage-and-surveillance", name: "Espionage & surveillance", category: 'Analytical Register', description: "Spooks, watchers and the intelligence economy.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "street-tech-and-slang", name: "Street tech & slang", category: 'Analytical Register', description: "Uses found for things: street technology and Gibson's slang.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const SPOOK_COUNTRY: WorkDefinition = {
  id: "spook-country",
  title: "Spook Country",
  shortTitle: "SC",
  author: "William Gibson",
  year: 2007,
  language: 'en',
  description: "Gibson's Blue Ant middle volume: locative art, containers and espionage in 84 titled chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 2007 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 84,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "SC {page}.{line}",
  epubFilename: "spook-country.epub",
  annotationsPath: "annotations/spook-country",
  coverColor: "indigo",
  divisions: [
    { id: "1", number: 1, title: "WHITE LEGO", subtitle: "WHITE LEGO", startPage: 1, endPage: 1, schemaDetails: { scene: "WHITE LEGO" } },
    { id: "2", number: 2, title: "ANTS IN THE WATER", subtitle: "ANTS IN THE WATER", startPage: 2, endPage: 2, schemaDetails: { scene: "ANTS IN THE WATER" } },
    { id: "3", number: 3, title: "VOLAPUK", subtitle: "VOLAPUK", startPage: 3, endPage: 3, schemaDetails: { scene: "VOLAPUK" } },
    { id: "4", number: 4, title: "INTO THE LOCATIVE", subtitle: "INTO THE LOCATIVE", startPage: 4, endPage: 4, schemaDetails: { scene: "INTO THE LOCATIVE" } },
    { id: "5", number: 5, title: "TWO KINDS OF EMPTY", subtitle: "TWO KINDS OF EMPTY", startPage: 5, endPage: 5, schemaDetails: { scene: "TWO KINDS OF EMPTY" } },
    { id: "6", number: 6, title: "RIZE", subtitle: "RIZE", startPage: 6, endPage: 6, schemaDetails: { scene: "RIZE" } },
    { id: "7", number: 7, title: "BUENOS AIRES", subtitle: "BUENOS AIRES", startPage: 7, endPage: 7, schemaDetails: { scene: "BUENOS AIRES" } },
    { id: "8", number: 8, title: "CREEPING HER OUT", subtitle: "CREEPING HER OUT", startPage: 8, endPage: 8, schemaDetails: { scene: "CREEPING HER OUT" } },
    { id: "9", number: 9, title: "A COLD CIVIL WAR", subtitle: "A COLD CIVIL WAR", startPage: 9, endPage: 9, schemaDetails: { scene: "A COLD CIVIL WAR" } },
    { id: "10", number: 10, title: "NEW DEVONIAN", subtitle: "NEW DEVONIAN", startPage: 10, endPage: 10, schemaDetails: { scene: "NEW DEVONIAN" } },
    { id: "11", number: 11, title: "BOBBYLAND", subtitle: "BOBBYLAND", startPage: 11, endPage: 11, schemaDetails: { scene: "BOBBYLAND" } },
    { id: "12", number: 12, title: "THE SOURCE", subtitle: "THE SOURCE", startPage: 12, endPage: 12, schemaDetails: { scene: "THE SOURCE" } },
    { id: "13", number: 13, title: "BOXES", subtitle: "BOXES", startPage: 13, endPage: 13, schemaDetails: { scene: "BOXES" } },
    { id: "14", number: 14, title: "JUANA", subtitle: "JUANA", startPage: 14, endPage: 14, schemaDetails: { scene: "JUANA" } },
    { id: "15", number: 15, title: "SPIV", subtitle: "SPIV", startPage: 15, endPage: 15, schemaDetails: { scene: "SPIV" } },
    { id: "16", number: 16, title: "KNOWN EXITS", subtitle: "KNOWN EXITS", startPage: 16, endPage: 16, schemaDetails: { scene: "KNOWN EXITS" } },
    { id: "17", number: 17, title: "PIRATES AND TEAMS", subtitle: "PIRATES AND TEAMS", startPage: 17, endPage: 17, schemaDetails: { scene: "PIRATES AND TEAMS" } },
    { id: "18", number: 18, title: "ELEGGUA'S WINDOW", subtitle: "ELEGGUA'S WINDOW", startPage: 18, endPage: 18, schemaDetails: { scene: "ELEGGUA'S WINDOW" } },
    { id: "19", number: 19, title: "FISH", subtitle: "FISH", startPage: 19, endPage: 19, schemaDetails: { scene: "FISH" } },
    { id: "20", number: 20, title: "TULPA", subtitle: "TULPA", startPage: 20, endPage: 20, schemaDetails: { scene: "TULPA" } },
    { id: "21", number: 21, title: "SALT OF SOFIA", subtitle: "SALT OF SOFIA", startPage: 21, endPage: 21, schemaDetails: { scene: "SALT OF SOFIA" } },
    { id: "22", number: 22, title: "DRUM AND BASS", subtitle: "DRUM AND BASS", startPage: 22, endPage: 22, schemaDetails: { scene: "DRUM AND BASS" } },
    { id: "23", number: 23, title: "TWO MOORS", subtitle: "TWO MOORS", startPage: 23, endPage: 23, schemaDetails: { scene: "TWO MOORS" } },
    { id: "24", number: 24, title: "POPPIES", subtitle: "POPPIES", startPage: 24, endPage: 24, schemaDetails: { scene: "POPPIES" } },
    { id: "25", number: 25, title: "SUNSET PARK", subtitle: "SUNSET PARK", startPage: 25, endPage: 25, schemaDetails: { scene: "SUNSET PARK" } },
    { id: "26", number: 26, title: "GRAY'S PAPAYA", subtitle: "GRAY'S PAPAYA", startPage: 26, endPage: 26, schemaDetails: { scene: "GRAY'S PAPAYA" } },
    { id: "27", number: 27, title: "THE INTERNATIONAL CURRENCY OF BAD SHIT", subtitle: "THE INTERNATIONAL CURRENCY OF BAD SHIT", startPage: 27, endPage: 27, schemaDetails: { scene: "THE INTERNATIONAL CURRENCY OF BAD SHIT" } },
    { id: "28", number: 28, title: "BROTHERMAN", subtitle: "BROTHERMAN", startPage: 28, endPage: 28, schemaDetails: { scene: "BROTHERMAN" } },
    { id: "29", number: 29, title: "INSULATION", subtitle: "INSULATION", startPage: 29, endPage: 29, schemaDetails: { scene: "INSULATION" } },
    { id: "30", number: 30, title: "FOOTPRINT", subtitle: "FOOTPRINT", startPage: 30, endPage: 30, schemaDetails: { scene: "FOOTPRINT" } },
    { id: "31", number: 31, title: "PURO", subtitle: "PURO", startPage: 31, endPage: 31, schemaDetails: { scene: "PURO" } },
    { id: "32", number: 32, title: "MR. SIPPEE", subtitle: "MR. SIPPEE", startPage: 32, endPage: 32, schemaDetails: { scene: "MR. SIPPEE" } },
    { id: "33", number: 33, title: "COUNTERPANE", subtitle: "COUNTERPANE", startPage: 33, endPage: 33, schemaDetails: { scene: "COUNTERPANE" } },
    { id: "34", number: 34, title: "SPOOK COUNTRY", subtitle: "SPOOK COUNTRY", startPage: 34, endPage: 34, schemaDetails: { scene: "SPOOK COUNTRY" } },
    { id: "35", number: 35, title: "GUERREROS", subtitle: "GUERREROS", startPage: 35, endPage: 35, schemaDetails: { scene: "GUERREROS" } },
    { id: "36", number: 36, title: "SPECTACLES, TESTICLES, WALLET, AND WATCH", subtitle: "SPECTACLES, TESTICLES, WALLET, AND WATCH", startPage: 36, endPage: 36, schemaDetails: { scene: "SPECTACLES, TESTICLES, WALLET, AND WATCH" } },
    { id: "37", number: 37, title: "FREERUNNERS", subtitle: "FREERUNNERS", startPage: 37, endPage: 37, schemaDetails: { scene: "FREERUNNERS" } },
    { id: "38", number: 38, title: "TUBAL", subtitle: "TUBAL", startPage: 38, endPage: 38, schemaDetails: { scene: "TUBAL" } },
    { id: "39", number: 39, title: "TOOLMAKER", subtitle: "TOOLMAKER", startPage: 39, endPage: 39, schemaDetails: { scene: "TOOLMAKER" } },
    { id: "40", number: 40, title: "DANCING", subtitle: "DANCING", startPage: 40, endPage: 40, schemaDetails: { scene: "DANCING" } },
    { id: "41", number: 41, title: "HOUDINI", subtitle: "HOUDINI", startPage: 41, endPage: 41, schemaDetails: { scene: "HOUDINI" } },
    { id: "42", number: 42, title: "GOING AWAY", subtitle: "GOING AWAY", startPage: 42, endPage: 42, schemaDetails: { scene: "GOING AWAY" } },
    { id: "43", number: 43, title: "PONG", subtitle: "PONG", startPage: 43, endPage: 43, schemaDetails: { scene: "PONG" } },
    { id: "44", number: 44, title: "EXIT STRATEGY", subtitle: "EXIT STRATEGY", startPage: 44, endPage: 44, schemaDetails: { scene: "EXIT STRATEGY" } },
    { id: "45", number: 45, title: "BREAKBULK", subtitle: "BREAKBULK", startPage: 45, endPage: 45, schemaDetails: { scene: "BREAKBULK" } },
    { id: "46", number: 46, title: "VIP", subtitle: "VIP", startPage: 46, endPage: 46, schemaDetails: { scene: "VIP" } },
    { id: "47", number: 47, title: "N STREET", subtitle: "N STREET", startPage: 47, endPage: 47, schemaDetails: { scene: "N STREET" } },
    { id: "48", number: 48, title: "MONTAUK", subtitle: "MONTAUK", startPage: 48, endPage: 48, schemaDetails: { scene: "MONTAUK" } },
    { id: "49", number: 49, title: "ROTCH", subtitle: "ROTCH", startPage: 49, endPage: 49, schemaDetails: { scene: "ROTCH" } },
    { id: "50", number: 50, title: "WHISPERING GALLERY", subtitle: "WHISPERING GALLERY", startPage: 50, endPage: 50, schemaDetails: { scene: "WHISPERING GALLERY" } },
    { id: "51", number: 51, title: "CESSNA", subtitle: "CESSNA", startPage: 51, endPage: 51, schemaDetails: { scene: "CESSNA" } },
    { id: "52", number: 52, title: "SCHOOL CLOTHES", subtitle: "SCHOOL CLOTHES", startPage: 52, endPage: 52, schemaDetails: { scene: "SCHOOL CLOTHES" } },
    { id: "53", number: 53, title: "TO GIVE THEM THE PLEASURE", subtitle: "TO GIVE THEM THE PLEASURE", startPage: 53, endPage: 53, schemaDetails: { scene: "TO GIVE THEM THE PLEASURE" } },
    { id: "54", number: 54, title: "ICE", subtitle: "ICE", startPage: 54, endPage: 54, schemaDetails: { scene: "ICE" } },
    { id: "55", number: 55, title: "PHANTOM GUN SYNDROME", subtitle: "PHANTOM GUN SYNDROME", startPage: 55, endPage: 55, schemaDetails: { scene: "PHANTOM GUN SYNDROME" } },
    { id: "56", number: 56, title: "HENRY AND RICHARD", subtitle: "HENRY AND RICHARD", startPage: 56, endPage: 56, schemaDetails: { scene: "HENRY AND RICHARD" } },
    { id: "57", number: 57, title: "POPCORN", subtitle: "POPCORN", startPage: 57, endPage: 57, schemaDetails: { scene: "POPCORN" } },
    { id: "58", number: 58, title: "ALPHABET TALK", subtitle: "ALPHABET TALK", startPage: 58, endPage: 58, schemaDetails: { scene: "ALPHABET TALK" } },
    { id: "59", number: 59, title: "BLACK ZODIAC", subtitle: "BLACK ZODIAC", startPage: 59, endPage: 59, schemaDetails: { scene: "BLACK ZODIAC" } },
    { id: "60", number: 60, title: "ROLLING THE CODES", subtitle: "ROLLING THE CODES", startPage: 60, endPage: 60, schemaDetails: { scene: "ROLLING THE CODES" } },
    { id: "61", number: 61, title: "THE PELICAN CASE", subtitle: "THE PELICAN CASE", startPage: 61, endPage: 61, schemaDetails: { scene: "THE PELICAN CASE" } },
    { id: "62", number: 62, title: "SISTER", subtitle: "SISTER", startPage: 62, endPage: 62, schemaDetails: { scene: "SISTER" } },
    { id: "63", number: 63, title: "SURVIVAL, EVASION, RESISTANCE, AND ESCAPE", subtitle: "SURVIVAL, EVASION, RESISTANCE, AND ESCAPE", startPage: 63, endPage: 63, schemaDetails: { scene: "SURVIVAL, EVASION, RESISTANCE, AND ESCAPE" } },
    { id: "64", number: 64, title: "GLOCKING", subtitle: "GLOCKING", startPage: 64, endPage: 64, schemaDetails: { scene: "GLOCKING" } },
    { id: "65", number: 65, title: "EAST VAN HALEN", subtitle: "EAST VAN HALEN", startPage: 65, endPage: 65, schemaDetails: { scene: "EAST VAN HALEN" } },
    { id: "66", number: 66, title: "PING", subtitle: "PING", startPage: 66, endPage: 66, schemaDetails: { scene: "PING" } },
    { id: "67", number: 67, title: "WARDRIVING", subtitle: "WARDRIVING", startPage: 67, endPage: 67, schemaDetails: { scene: "WARDRIVING" } },
    { id: "68", number: 68, title: "SNAP", subtitle: "SNAP", startPage: 68, endPage: 68, schemaDetails: { scene: "SNAP" } },
    { id: "69", number: 69, title: "MAGNETS", subtitle: "MAGNETS", startPage: 69, endPage: 69, schemaDetails: { scene: "MAGNETS" } },
    { id: "70", number: 70, title: "PHO", subtitle: "PHO", startPage: 70, endPage: 70, schemaDetails: { scene: "PHO" } },
    { id: "71", number: 71, title: "HARD TO BE ONE", subtitle: "HARD TO BE ONE", startPage: 71, endPage: 71, schemaDetails: { scene: "HARD TO BE ONE" } },
    { id: "72", number: 72, title: "EVENT HORIZON", subtitle: "EVENT HORIZON", startPage: 72, endPage: 72, schemaDetails: { scene: "EVENT HORIZON" } },
    { id: "73", number: 73, title: "SPECIAL FORCES", subtitle: "SPECIAL FORCES", startPage: 73, endPage: 73, schemaDetails: { scene: "SPECIAL FORCES" } },
    { id: "74", number: 74, title: "AS DIRECTED", subtitle: "AS DIRECTED", startPage: 74, endPage: 74, schemaDetails: { scene: "AS DIRECTED" } },
    { id: "75", number: 75, title: "HEY, BUDDY", subtitle: "HEY, BUDDY", startPage: 75, endPage: 75, schemaDetails: { scene: "HEY, BUDDY" } },
    { id: "76", number: 76, title: "LOCATION SHOOT", subtitle: "LOCATION SHOOT", startPage: 76, endPage: 76, schemaDetails: { scene: "LOCATION SHOOT" } },
    { id: "77", number: 77, title: "SLACK ROPE", subtitle: "SLACK ROPE", startPage: 77, endPage: 77, schemaDetails: { scene: "SLACK ROPE" } },
    { id: "78", number: 78, title: "THEIR DIFFERENT DRUMMER", subtitle: "THEIR DIFFERENT DRUMMER", startPage: 78, endPage: 78, schemaDetails: { scene: "THEIR DIFFERENT DRUMMER" } },
    { id: "79", number: 79, title: "ARTIST AND REPERTOIRE", subtitle: "ARTIST AND REPERTOIRE", startPage: 79, endPage: 79, schemaDetails: { scene: "ARTIST AND REPERTOIRE" } },
    { id: "80", number: 80, title: "MONGOLIAN DEATH WORM", subtitle: "MONGOLIAN DEATH WORM", startPage: 80, endPage: 80, schemaDetails: { scene: "MONGOLIAN DEATH WORM" } },
    { id: "81", number: 81, title: "IN BETWEEN EVERYTHING", subtitle: "IN BETWEEN EVERYTHING", startPage: 81, endPage: 81, schemaDetails: { scene: "IN BETWEEN EVERYTHING" } },
    { id: "82", number: 82, title: "BEENIE'S", subtitle: "BEENIE'S", startPage: 82, endPage: 82, schemaDetails: { scene: "BEENIE'S" } },
    { id: "83", number: 83, title: "STRATHCONA", subtitle: "STRATHCONA", startPage: 83, endPage: 83, schemaDetails: { scene: "STRATHCONA" } },
    { id: "84", number: 84, title: "THE MAN WHO SHOT WALT DISNEY", subtitle: "THE MAN WHO SHOT WALT DISNEY", startPage: 84, endPage: 84, schemaDetails: { scene: "THE MAN WHO SHOT WALT DISNEY" } }
  ],
  registers: SPOOK_COUNTRY_REGISTERS,
};


/**
 * Zero History (2010), William Gibson.
 * Indexing: chapter.line: page_number = chapter, line_number = synthetic coordinate spread 1/19/37/55/73/91.
 * 522 annotations across 87 chapter units
 * (87 verbatim target phrases, 435 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const ZERO_HISTORY_REGISTERS: AnalyticalRegister[] = [
  { id: "pattern-and-data", name: "Pattern & data", category: 'Analytical Register', description: "Pattern recognition, data trails and apophenia in a networked world.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "media-and-celebrity", name: "Media & celebrity", category: 'Analytical Register', description: "Brands, footage, fame and the manufacture of attention.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "corporate-and-state-power", name: "Corporate & state power", category: 'Analytical Register', description: "Agencies, corporations and the contractors who serve both.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "bodies-and-identity", name: "Bodies & identity", category: 'Analytical Register', description: "Allergies, addictions, prostheses and selves under pressure.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "hardboiled-noir-intertext", name: "Hardboiled & noir intertext", category: 'Analytical Register', description: "Chandler, Hammett and the detective machinery under Gibson's surfaces.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "secret-brand-and-fashion", name: "Secret brand & fashion", category: 'Analytical Register', description: "The Gabriel Hounds, secret brands and fashion as code.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "military-contracting", name: "Military contracting", category: 'Analytical Register', description: "Contractors, security firms and the privatised war machine.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "street-tech-and-slang", name: "Street tech & slang", category: 'Analytical Register', description: "Uses found for things: street technology and Gibson's slang.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const ZERO_HISTORY: WorkDefinition = {
  id: "zero-history",
  title: "Zero History",
  shortTitle: "ZH",
  author: "William Gibson",
  year: 2010,
  language: 'en',
  description: "Gibson's Blue Ant finale: the secret brand, Gabriel Hounds and Milgrim in 87 titled chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 2010 William Gibson. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 87,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "ZH {page}.{line}",
  epubFilename: "zero-history.epub",
  annotationsPath: "annotations/zero-history",
  coverColor: "emerald",
  divisions: [
    { id: "1", number: 1, title: "Cabinet", subtitle: "Cabinet", startPage: 1, endPage: 1, schemaDetails: { scene: "Cabinet" } },
    { id: "2", number: 2, title: "Edge City", subtitle: "Edge City", startPage: 2, endPage: 2, schemaDetails: { scene: "Edge City" } },
    { id: "3", number: 3, title: "Slut's Wool", subtitle: "Slut's Wool", startPage: 3, endPage: 3, schemaDetails: { scene: "Slut's Wool" } },
    { id: "4", number: 4, title: "Paradoxical Antagonist", subtitle: "Paradoxical Antagonist", startPage: 4, endPage: 4, schemaDetails: { scene: "Paradoxical Antagonist" } },
    { id: "5", number: 5, title: "Thin on the Ground", subtitle: "Thin on the Ground", startPage: 5, endPage: 5, schemaDetails: { scene: "Thin on the Ground" } },
    { id: "6", number: 6, title: "After the Gyratory", subtitle: "After the Gyratory", startPage: 6, endPage: 6, schemaDetails: { scene: "After the Gyratory" } },
    { id: "7", number: 7, title: "A Herf Gun in Frith Street", subtitle: "A Herf Gun in Frith Street", startPage: 7, endPage: 7, schemaDetails: { scene: "A Herf Gun in Frith Street" } },
    { id: "8", number: 8, title: "Curettage", subtitle: "Curettage", startPage: 8, endPage: 8, schemaDetails: { scene: "Curettage" } },
    { id: "9", number: 9, title: "Fuckstick", subtitle: "Fuckstick", startPage: 9, endPage: 9, schemaDetails: { scene: "Fuckstick" } },
    { id: "10", number: 10, title: "Eigenblich", subtitle: "Eigenblich", startPage: 10, endPage: 10, schemaDetails: { scene: "Eigenblich" } },
    { id: "11", number: 11, title: "Unpacking", subtitle: "Unpacking", startPage: 11, endPage: 11, schemaDetails: { scene: "Unpacking" } },
    { id: "12", number: 12, title: "Compliance Tool", subtitle: "Compliance Tool", startPage: 12, endPage: 12, schemaDetails: { scene: "Compliance Tool" } },
    { id: "13", number: 13, title: "Muskrat", subtitle: "Muskrat", startPage: 13, endPage: 13, schemaDetails: { scene: "Muskrat" } },
    { id: "14", number: 14, title: "Yellow Helmet", subtitle: "Yellow Helmet", startPage: 14, endPage: 14, schemaDetails: { scene: "Yellow Helmet" } },
    { id: "15", number: 15, title: "The Drop", subtitle: "The Drop", startPage: 15, endPage: 15, schemaDetails: { scene: "The Drop" } },
    { id: "16", number: 16, title: "Honor Bar", subtitle: "Honor Bar", startPage: 16, endPage: 16, schemaDetails: { scene: "Honor Bar" } },
    { id: "17", number: 17, title: "Homunculi", subtitle: "Homunculi", startPage: 17, endPage: 17, schemaDetails: { scene: "Homunculi" } },
    { id: "18", number: 18, title: "140", subtitle: "140", startPage: 18, endPage: 18, schemaDetails: { scene: "140" } },
    { id: "19", number: 19, title: "Presences", subtitle: "Presences", startPage: 19, endPage: 19, schemaDetails: { scene: "Presences" } },
    { id: "20", number: 20, title: "Augmented", subtitle: "Augmented", startPage: 20, endPage: 20, schemaDetails: { scene: "Augmented" } },
    { id: "21", number: 21, title: "Minus One", subtitle: "Minus One", startPage: 21, endPage: 21, schemaDetails: { scene: "Minus One" } },
    { id: "22", number: 22, title: "Foley", subtitle: "Foley", startPage: 22, endPage: 22, schemaDetails: { scene: "Foley" } },
    { id: "23", number: 23, title: "Meredith", subtitle: "Meredith", startPage: 23, endPage: 23, schemaDetails: { scene: "Meredith" } },
    { id: "24", number: 24, title: "Hunch", subtitle: "Hunch", startPage: 24, endPage: 24, schemaDetails: { scene: "Hunch" } },
    { id: "25", number: 25, title: "Tinfoil", subtitle: "Tinfoil", startPage: 25, endPage: 25, schemaDetails: { scene: "Tinfoil" } },
    { id: "26", number: 26, title: "Mother Russia", subtitle: "Mother Russia", startPage: 26, endPage: 26, schemaDetails: { scene: "Mother Russia" } },
    { id: "27", number: 27, title: "Japanese Baseball", subtitle: "Japanese Baseball", startPage: 27, endPage: 27, schemaDetails: { scene: "Japanese Baseball" } },
    { id: "28", number: 28, title: "White Pear Tea", subtitle: "White Pear Tea", startPage: 28, endPage: 28, schemaDetails: { scene: "White Pear Tea" } },
    { id: "29", number: 29, title: "Shiver", subtitle: "Shiver", startPage: 29, endPage: 29, schemaDetails: { scene: "Shiver" } },
    { id: "30", number: 30, title: "Sighting", subtitle: "Sighting", startPage: 30, endPage: 30, schemaDetails: { scene: "Sighting" } },
    { id: "31", number: 31, title: "Secret Machineries", subtitle: "Secret Machineries", startPage: 31, endPage: 31, schemaDetails: { scene: "Secret Machineries" } },
    { id: "32", number: 32, title: "Post-Acute", subtitle: "Post-Acute", startPage: 32, endPage: 32, schemaDetails: { scene: "Post-Acute" } },
    { id: "33", number: 33, title: "Burj", subtitle: "Burj", startPage: 33, endPage: 33, schemaDetails: { scene: "Burj" } },
    { id: "34", number: 34, title: "The Order Flow", subtitle: "The Order Flow", startPage: 34, endPage: 34, schemaDetails: { scene: "The Order Flow" } },
    { id: "35", number: 35, title: "Dongle", subtitle: "Dongle", startPage: 35, endPage: 35, schemaDetails: { scene: "Dongle" } },
    { id: "36", number: 36, title: "Vinegar and Brown Paper", subtitle: "Vinegar and Brown Paper", startPage: 36, endPage: 36, schemaDetails: { scene: "Vinegar and Brown Paper" } },
    { id: "37", number: 37, title: "Ajay", subtitle: "Ajay", startPage: 37, endPage: 37, schemaDetails: { scene: "Ajay" } },
    { id: "38", number: 38, title: "Getting Hotter", subtitle: "Getting Hotter", startPage: 38, endPage: 38, schemaDetails: { scene: "Getting Hotter" } },
    { id: "39", number: 39, title: "The Number", subtitle: "The Number", startPage: 39, endPage: 39, schemaDetails: { scene: "The Number" } },
    { id: "40", number: 40, title: "Enigma Rotors", subtitle: "Enigma Rotors", startPage: 40, endPage: 40, schemaDetails: { scene: "Enigma Rotors" } },
    { id: "41", number: 41, title: "Gear-Queer", subtitle: "Gear-Queer", startPage: 41, endPage: 41, schemaDetails: { scene: "Gear-Queer" } },
    { id: "42", number: 42, title: "Elvis, Graceland", subtitle: "Elvis, Graceland", startPage: 42, endPage: 42, schemaDetails: { scene: "Elvis, Graceland" } },
    { id: "43", number: 43, title: "Ichinomiya", subtitle: "Ichinomiya", startPage: 43, endPage: 43, schemaDetails: { scene: "Ichinomiya" } },
    { id: "44", number: 44, title: "The Verbals", subtitle: "The Verbals", startPage: 44, endPage: 44, schemaDetails: { scene: "The Verbals" } },
    { id: "45", number: 45, title: "Shrapnel, Supersonic", subtitle: "Shrapnel, Supersonic", startPage: 45, endPage: 45, schemaDetails: { scene: "Shrapnel, Supersonic" } },
    { id: "46", number: 46, title: "Tortoiseshell and Pinstripes", subtitle: "Tortoiseshell and Pinstripes", startPage: 46, endPage: 46, schemaDetails: { scene: "Tortoiseshell and Pinstripes" } },
    { id: "47", number: 47, title: "In the Cuisinart Atrium", subtitle: "In the Cuisinart Atrium", startPage: 47, endPage: 47, schemaDetails: { scene: "In the Cuisinart Atrium" } },
    { id: "48", number: 48, title: "Shotgun", subtitle: "Shotgun", startPage: 48, endPage: 48, schemaDetails: { scene: "Shotgun" } },
    { id: "49", number: 49, title: "Great Marlborough", subtitle: "Great Marlborough", startPage: 49, endPage: 49, schemaDetails: { scene: "Great Marlborough" } },
    { id: "50", number: 50, title: "Bank-Monument", subtitle: "Bank-Monument", startPage: 50, endPage: 50, schemaDetails: { scene: "Bank-Monument" } },
    { id: "51", number: 51, title: "Someone", subtitle: "Someone", startPage: 51, endPage: 51, schemaDetails: { scene: "Someone" } },
    { id: "52", number: 52, title: "The Matter in Greater Detail", subtitle: "The Matter in Greater Detail", startPage: 52, endPage: 52, schemaDetails: { scene: "The Matter in Greater Detail" } },
    { id: "53", number: 53, title: "Cricket", subtitle: "Cricket", startPage: 53, endPage: 53, schemaDetails: { scene: "Cricket" } },
    { id: "54", number: 54, title: "Air Glow", subtitle: "Air Glow", startPage: 54, endPage: 54, schemaDetails: { scene: "Air Glow" } },
    { id: "55", number: 55, title: "Mr. Wilson", subtitle: "Mr. Wilson", startPage: 55, endPage: 55, schemaDetails: { scene: "Mr. Wilson" } },
    { id: "56", number: 56, title: "Always is Genius", subtitle: "Always is Genius", startPage: 56, endPage: 56, schemaDetails: { scene: "Always is Genius" } },
    { id: "57", number: 57, title: "Something off the Shelf", subtitle: "Something off the Shelf", startPage: 57, endPage: 57, schemaDetails: { scene: "Something off the Shelf" } },
    { id: "58", number: 58, title: "Douche Baggage", subtitle: "Douche Baggage", startPage: 58, endPage: 58, schemaDetails: { scene: "Douche Baggage" } },
    { id: "59", number: 59, title: "The Art of the Thing", subtitle: "The Art of the Thing", startPage: 59, endPage: 59, schemaDetails: { scene: "The Art of the Thing" } },
    { id: "60", number: 60, title: "Ray", subtitle: "Ray", startPage: 60, endPage: 60, schemaDetails: { scene: "Ray" } },
    { id: "61", number: 61, title: "Facial Recognition", subtitle: "Facial Recognition", startPage: 61, endPage: 61, schemaDetails: { scene: "Facial Recognition" } },
    { id: "62", number: 62, title: "Walking", subtitle: "Walking", startPage: 62, endPage: 62, schemaDetails: { scene: "Walking" } },
    { id: "63", number: 63, title: "Curly Stays, Slow Food", subtitle: "Curly Stays, Slow Food", startPage: 63, endPage: 63, schemaDetails: { scene: "Curly Stays, Slow Food" } },
    { id: "64", number: 64, title: "Threat Management", subtitle: "Threat Management", startPage: 64, endPage: 64, schemaDetails: { scene: "Threat Management" } },
    { id: "65", number: 65, title: "Leopard Skin in Miniature", subtitle: "Leopard Skin in Miniature", startPage: 65, endPage: 65, schemaDetails: { scene: "Leopard Skin in Miniature" } },
    { id: "66", number: 66, title: "Zip", subtitle: "Zip", startPage: 66, endPage: 66, schemaDetails: { scene: "Zip" } },
    { id: "67", number: 67, title: "A Crushed Mouse", subtitle: "A Crushed Mouse", startPage: 67, endPage: 67, schemaDetails: { scene: "A Crushed Mouse" } },
    { id: "68", number: 68, title: "Hand-Eye", subtitle: "Hand-Eye", startPage: 68, endPage: 68, schemaDetails: { scene: "Hand-Eye" } },
    { id: "69", number: 69, title: "The Gifting Suite", subtitle: "The Gifting Suite", startPage: 69, endPage: 69, schemaDetails: { scene: "The Gifting Suite" } },
    { id: "70", number: 70, title: "Dazzle", subtitle: "Dazzle", startPage: 70, endPage: 70, schemaDetails: { scene: "Dazzle" } },
    { id: "71", number: 71, title: "The Ugly T-Shirt", subtitle: "The Ugly T-Shirt", startPage: 71, endPage: 71, schemaDetails: { scene: "The Ugly T-Shirt" } },
    { id: "72", number: 72, title: "Smithfield", subtitle: "Smithfield", startPage: 72, endPage: 72, schemaDetails: { scene: "Smithfield" } },
    { id: "73", number: 73, title: "The Patchwork Boyfriend", subtitle: "The Patchwork Boyfriend", startPage: 73, endPage: 73, schemaDetails: { scene: "The Patchwork Boyfriend" } },
    { id: "74", number: 74, title: "Map, Territory", subtitle: "Map, Territory", startPage: 74, endPage: 74, schemaDetails: { scene: "Map, Territory" } },
    { id: "75", number: 75, title: "Down the Darknets", subtitle: "Down the Darknets", startPage: 75, endPage: 75, schemaDetails: { scene: "Down the Darknets" } },
    { id: "76", number: 76, title: "Gone-Away Girl", subtitle: "Gone-Away Girl", startPage: 76, endPage: 76, schemaDetails: { scene: "Gone-Away Girl" } },
    { id: "77", number: 77, title: "Green Screen", subtitle: "Green Screen", startPage: 77, endPage: 77, schemaDetails: { scene: "Green Screen" } },
    { id: "78", number: 78, title: "El Lissitzky", subtitle: "El Lissitzky", startPage: 78, endPage: 78, schemaDetails: { scene: "El Lissitzky" } },
    { id: "79", number: 79, title: "Dungeon Master", subtitle: "Dungeon Master", startPage: 79, endPage: 79, schemaDetails: { scene: "Dungeon Master" } },
    { id: "80", number: 80, title: "Figures in a Landscape", subtitle: "Figures in a Landscape", startPage: 80, endPage: 80, schemaDetails: { scene: "Figures in a Landscape" } },
    { id: "81", number: 81, title: "On Site", subtitle: "On Site", startPage: 81, endPage: 81, schemaDetails: { scene: "On Site" } },
    { id: "82", number: 82, title: "London Eye", subtitle: "London Eye", startPage: 82, endPage: 82, schemaDetails: { scene: "London Eye" } },
    { id: "83", number: 83, title: "Please Go", subtitle: "Please Go", startPage: 83, endPage: 83, schemaDetails: { scene: "Please Go" } },
    { id: "84", number: 84, title: "New One", subtitle: "New One", startPage: 84, endPage: 84, schemaDetails: { scene: "New One" } },
    { id: "85", number: 85, title: "To Get a Handle on it", subtitle: "To Get a Handle on it", startPage: 85, endPage: 85, schemaDetails: { scene: "To Get a Handle on it" } },
    { id: "86", number: 86, title: "Doilies", subtitle: "Doilies", startPage: 86, endPage: 86, schemaDetails: { scene: "Doilies" } },
    { id: "87", number: 87, title: "The Other Side", subtitle: "The Other Side", startPage: 87, endPage: 87, schemaDetails: { scene: "The Other Side" } }
  ],
  registers: ZERO_HISTORY_REGISTERS,
};


/**
 * Dune Messiah (1969), Frank Herbert.
 * Indexing: chapter.line: page_number = chapter (1-26), line_number = synthetic coordinate spread through the chapter. 
 * 156 annotations across 26 chapter units
 * (5 verbatim target phrases, 151 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const DUNE_MESSIAH_REGISTERS: AnalyticalRegister[] = [
  { id: "houses-imperium-politics", name: "Houses & Imperium politics", category: 'Analytical Register', description: "Imperial throne, Landsraad remnants and the old power groups conspiring against Paul.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "bene-gesserit-breeding", name: "Bene Gesserit & breeding", category: 'Analytical Register', description: "Mohiam, Irulan and the Sisterhood's attempt to recover the Atreides bloodline.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "fremen-desert-ecology", name: "Fremen & desert ecology", category: 'Analytical Register', description: "Sietch law, veterans, water and the desert that finally receives Paul.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "spice-guild-choam", name: "Spice, Guild & CHOAM", category: 'Analytical Register', description: "Edric's Guild, spice leverage and the economics of empire.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "religion-manufactured-prophecy", name: "Religion & manufactured prophecy", category: 'Analytical Register', description: "Qizarate, jihad and a messiah imprisoned by worship.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "epigraphs-histories", name: "Epigraphs & rival histories", category: 'Analytical Register', description: "Bronso, Irulan, Stilgar and Tleilaxu documents framing Paul retrospectively.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "conspiracy-gholas-face-dancers", name: "Conspiracy, gholas & Face Dancers", category: 'Analytical Register', description: "Scytale, Hayt/Duncan, Bijaz and Tleilaxu biological statecraft.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "prescience-and-jihad", name: "Prescience & jihad", category: 'Analytical Register', description: "Oracle sight as trap; sixty-one billion dead in Muad'dib's name.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const DUNE_MESSIAH: WorkDefinition = {
  id: "dune-messiah",
  title: "Dune Messiah",
  shortTitle: "Messiah",
  author: "Frank Herbert",
  year: 1969,
  language: 'en',
  description: "Herbert's sequel: Bronso's prologue, 24 epigraph chapters and the Ghola's Hymn epilogue as 26 units, twelve years into Paul's jihad.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1969 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 26,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Dune Messiah {page}.{line}",
  epubFilename: "dune-messiah.epub",
  annotationsPath: "annotations/dune-messiah",
  coverColor: "yellow",
  divisions: [
    { id: "1", number: 1, title: "Prologue: Bronso of Ix death-cell interview", subtitle: "Prologue: Bronso of Ix death-cell interview", startPage: 1, endPage: 1, schemaDetails: { scene: "Prologue: Bronso of Ix death-cell interview" } },
    { id: "2", number: 2, title: "Chapter 1 — Muad'dib Concordance dedication", subtitle: "Chapter 1 — Muad'dib Concordance dedication", startPage: 2, endPage: 2, schemaDetails: { scene: "Chapter 1 — Muad'dib Concordance dedication" } },
    { id: "3", number: 3, title: "Chapter 2 — Proverbs of Muad'dib", subtitle: "Chapter 2 — Proverbs of Muad'dib", startPage: 3, endPage: 3, schemaDetails: { scene: "Chapter 2 — Proverbs of Muad'dib" } },
    { id: "4", number: 4, title: "Chapter 3 — Tleilaxu Theorem", subtitle: "Chapter 3 — Tleilaxu Theorem", startPage: 4, endPage: 4, schemaDetails: { scene: "Chapter 3 — Tleilaxu Theorem" } },
    { id: "5", number: 5, title: "Chapter 4 — Stilgar Chronicle, War College lecture", subtitle: "Chapter 4 — Stilgar Chronicle, War College lecture", startPage: 5, endPage: 5, schemaDetails: { scene: "Chapter 4 — Stilgar Chronicle, War College lecture" } },
    { id: "6", number: 6, title: "Chapter 5 — Irulan, Words of Muad'dib", subtitle: "Chapter 5 — Irulan, Words of Muad'dib", startPage: 6, endPage: 6, schemaDetails: { scene: "Chapter 5 — Irulan, Words of Muad'dib" } },
    { id: "7", number: 7, title: "Chapter 6 — Paul on his ascension", subtitle: "Chapter 6 — Paul on his ascension", startPage: 7, endPage: 7, schemaDetails: { scene: "Chapter 6 — Paul on his ascension" } },
    { id: "8", number: 8, title: "Chapter 7 — Ancient Fremen Saying", subtitle: "Chapter 7 — Ancient Fremen Saying", startPage: 8, endPage: 8, schemaDetails: { scene: "Chapter 7 — Ancient Fremen Saying" } },
    { id: "9", number: 9, title: "Chapter 8 — Irulan Report on St Alia", subtitle: "Chapter 8 — Irulan Report on St Alia", startPage: 9, endPage: 9, schemaDetails: { scene: "Chapter 8 — Irulan Report on St Alia" } },
    { id: "10", number: 10, title: "Chapter 9 — Steersman's Guide, Orgy as Tool of Statecraft", subtitle: "Chapter 9 — Steersman's Guide, Orgy as Tool of Statecraft", startPage: 10, endPage: 10, schemaDetails: { scene: "Chapter 9 — Steersman's Guide, Orgy as Tool of Statecraft" } },
    { id: "11", number: 11, title: "Chapter 10 — Tleilaxu Epigram", subtitle: "Chapter 10 — Tleilaxu Epigram", startPage: 11, endPage: 11, schemaDetails: { scene: "Chapter 10 — Tleilaxu Epigram" } },
    { id: "12", number: 12, title: "Chapter 11 — The Ghola Speaks, Alia's Commentary", subtitle: "Chapter 11 — The Ghola Speaks, Alia's Commentary", startPage: 12, endPage: 12, schemaDetails: { scene: "Chapter 11 — The Ghola Speaks, Alia's Commentary" } },
    { id: "13", number: 13, title: "Chapter 12 — Stilgar Commentary, Muad'dib's Travail", subtitle: "Chapter 12 — Stilgar Commentary, Muad'dib's Travail", startPage: 13, endPage: 13, schemaDetails: { scene: "Chapter 12 — Stilgar Commentary, Muad'dib's Travail" } },
    { id: "14", number: 14, title: "Chapter 13 — Hayt Chronicle, Book of Diatribes", subtitle: "Chapter 13 — Hayt Chronicle, Book of Diatribes", startPage: 14, endPage: 14, schemaDetails: { scene: "Chapter 13 — Hayt Chronicle, Book of Diatribes" } },
    { id: "15", number: 15, title: "Chapter 14 — Wormsong, the Dunebook", subtitle: "Chapter 14 — Wormsong, the Dunebook", startPage: 15, endPage: 15, schemaDetails: { scene: "Chapter 14 — Wormsong, the Dunebook" } },
    { id: "16", number: 16, title: "Chapter 15 — Yiam-el-Din, Book of Judgment", subtitle: "Chapter 15 — Yiam-el-Din, Book of Judgment", startPage: 16, endPage: 16, schemaDetails: { scene: "Chapter 15 — Yiam-el-Din, Book of Judgment" } },
    { id: "17", number: 17, title: "Chapter 16 — Tleilaxu Godbuk", subtitle: "Chapter 16 — Tleilaxu Godbuk", startPage: 17, endPage: 17, schemaDetails: { scene: "Chapter 16 — Tleilaxu Godbuk" } },
    { id: "18", number: 18, title: "Chapter 17 — Order in Council, Emperor Paul", subtitle: "Chapter 17 — Order in Council, Emperor Paul", startPage: 18, endPage: 18, schemaDetails: { scene: "Chapter 17 — Order in Council, Emperor Paul" } },
    { id: "19", number: 19, title: "Chapter 18 — Addenda to Orders in Council", subtitle: "Chapter 18 — Addenda to Orders in Council", startPage: 19, endPage: 19, schemaDetails: { scene: "Chapter 18 — Addenda to Orders in Council" } },
    { id: "20", number: 20, title: "Chapter 19 — Songs of Muad'dib, The Moon Falls Down", subtitle: "Chapter 19 — Songs of Muad'dib, The Moon Falls Down", startPage: 20, endPage: 20, schemaDetails: { scene: "Chapter 19 — Songs of Muad'dib, The Moon Falls Down" } },
    { id: "21", number: 21, title: "Chapter 20 — Dunebuk of Irulan, on Tibana", subtitle: "Chapter 20 — Dunebuk of Irulan, on Tibana", startPage: 21, endPage: 21, schemaDetails: { scene: "Chapter 20 — Dunebuk of Irulan, on Tibana" } },
    { id: "22", number: 22, title: "Chapter 21 — The Dune Gospels", subtitle: "Chapter 21 — The Dune Gospels", startPage: 22, endPage: 22, schemaDetails: { scene: "Chapter 21 — The Dune Gospels" } },
    { id: "23", number: 23, title: "Chapter 22 — Stilgar Commentary, Muad'dib on Law", subtitle: "Chapter 22 — Stilgar Commentary, Muad'dib on Law", startPage: 23, endPage: 23, schemaDetails: { scene: "Chapter 22 — Stilgar Commentary, Muad'dib on Law" } },
    { id: "24", number: 24, title: "Chapter 23 — History of Muad'dib, Children's Verse", subtitle: "Chapter 23 — History of Muad'dib, Children's Verse", startPage: 24, endPage: 24, schemaDetails: { scene: "Chapter 23 — History of Muad'dib, Children's Verse" } },
    { id: "25", number: 25, title: "Chapter 24 — Preamble to the Qizarate Creed", subtitle: "Chapter 24 — Preamble to the Qizarate Creed", startPage: 25, endPage: 25, schemaDetails: { scene: "Chapter 24 — Preamble to the Qizarate Creed" } },
    { id: "26", number: 26, title: "Epilogue: The Ghola's Hymn", subtitle: "Epilogue: The Ghola's Hymn", startPage: 26, endPage: 26, schemaDetails: { scene: "Epilogue: The Ghola's Hymn" } }
  ],
  registers: DUNE_MESSIAH_REGISTERS,
};


/**
 * Children of Dune (1976), Frank Herbert.
 * Indexing: chapter.line: page_number = chapter (1-64), line_number = synthetic coordinate spread through the chapter. 
 * 384 annotations across 64 chapter units
 * (5 verbatim target phrases, 379 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const CHILDREN_OF_DUNE_REGISTERS: AnalyticalRegister[] = [
  { id: "houses-imperium-politics", name: "Houses & Imperium politics", category: 'Analytical Register', description: "Atreides regency, Corrino restoration plots and Landsraad pressure.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "bene-gesserit-breeding", name: "Bene Gesserit & breeding", category: 'Analytical Register', description: "Jessica, Alia and the Sisterhood's Abomination verdict.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "fremen-desert-ecology", name: "Fremen & desert ecology", category: 'Analytical Register', description: "Greening Arrakis, sietch decline and sandtrout ecology.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "spice-guild-choam", name: "Spice, Guild & CHOAM", category: 'Analytical Register', description: "Spice control as the lever of Leto's coming tyranny.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "religion-manufactured-prophecy", name: "Religion & manufactured prophecy", category: 'Analytical Register', description: "The Preacher against Muad'Dib's church.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "epigraphs-histories", name: "Epigraphs & rival histories", category: 'Analytical Register', description: "Harq al-Ada's retrospective histories framing the twins.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "abomination-and-possession", name: "Abomination & possession", category: 'Analytical Register', description: "Pre-born memory: Alia possessed, Ghanima shielded, Leto allied with Harum.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "twins-and-golden-path", name: "Twins & the Golden Path", category: 'Analytical Register', description: "Leto's metamorphosis chosen over Paul's refusal.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const CHILDREN_OF_DUNE: WorkDefinition = {
  id: "children-of-dune",
  title: "Children of Dune",
  shortTitle: "Children",
  author: "Frank Herbert",
  year: 1976,
  language: 'en',
  description: "Herbert's third Dune novel: Leto and Ghanima, Alia's possession and the Golden Path in 64 epigraph chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1976 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 64,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Children of Dune {page}.{line}",
  epubFilename: "children-of-dune.epub",
  annotationsPath: "annotations/children-of-dune",
  coverColor: "lime",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1 — Words of the Mentat Duncan Idaho", subtitle: "Chapter 1 — Words of the Mentat Duncan Idaho", startPage: 1, endPage: 1, schemaDetails: { scene: "Chapter 1 — Words of the Mentat Duncan Idaho" } },
    { id: "2", number: 2, title: "Chapter 2 — Riddles of Arrakis, Harq al-Ada", subtitle: "Chapter 2 — Riddles of Arrakis, Harq al-Ada", startPage: 2, endPage: 2, schemaDetails: { scene: "Chapter 2 — Riddles of Arrakis, Harq al-Ada" } },
    { id: "3", number: 3, title: "Chapter 3 — Fremen song", subtitle: "Chapter 3 — Fremen song", startPage: 3, endPage: 3, schemaDetails: { scene: "Chapter 3 — Fremen song" } },
    { id: "4", number: 4, title: "Chapter 4 — Dictionary Royal", subtitle: "Chapter 4 — Dictionary Royal", startPage: 4, endPage: 4, schemaDetails: { scene: "Chapter 4 — Dictionary Royal" } },
    { id: "5", number: 5, title: "Chapter 5 — The Preacher at Arrakeen", subtitle: "Chapter 5 — The Preacher at Arrakeen", startPage: 5, endPage: 5, schemaDetails: { scene: "Chapter 5 — The Preacher at Arrakeen" } },
    { id: "6", number: 6, title: "Chapter 6 — Hayt Chronicle, Book of Diatribes", subtitle: "Chapter 6 — Hayt Chronicle, Book of Diatribes", startPage: 6, endPage: 6, schemaDetails: { scene: "Chapter 6 — Hayt Chronicle, Book of Diatribes" } },
    { id: "7", number: 7, title: "Chapter 7 — C.E.T. Commentaries", subtitle: "Chapter 7 — C.E.T. Commentaries", startPage: 7, endPage: 7, schemaDetails: { scene: "Chapter 7 — C.E.T. Commentaries" } },
    { id: "8", number: 8, title: "Chapter 8 — Revised Orange Catholic Bible", subtitle: "Chapter 8 — Revised Orange Catholic Bible", startPage: 8, endPage: 8, schemaDetails: { scene: "Chapter 8 — Revised Orange Catholic Bible" } },
    { id: "9", number: 9, title: "Chapter 9 — The Pedant Heresy", subtitle: "Chapter 9 — The Pedant Heresy", startPage: 9, endPage: 9, schemaDetails: { scene: "Chapter 9 — The Pedant Heresy" } },
    { id: "10", number: 10, title: "Chapter 10 — Lectures on Prescience, Harq al-Ada", subtitle: "Chapter 10 — Lectures on Prescience, Harq al-Ada", startPage: 10, endPage: 10, schemaDetails: { scene: "Chapter 10 — Lectures on Prescience, Harq al-Ada" } },
    { id: "11", number: 11, title: "Chapter 11 — Leto's Vow, after Harq al-Ada", subtitle: "Chapter 11 — Leto's Vow, after Harq al-Ada", startPage: 11, endPage: 11, schemaDetails: { scene: "Chapter 11 — Leto's Vow, after Harq al-Ada" } },
    { id: "12", number: 12, title: "Chapter 12 — Missionaria Protectiva Instruction Manual", subtitle: "Chapter 12 — Missionaria Protectiva Instruction Manual", startPage: 12, endPage: 12, schemaDetails: { scene: "Chapter 12 — Missionaria Protectiva Instruction Manual" } },
    { id: "13", number: 13, title: "Chapter 13 — Leto Commentary, after Harq al-Ada", subtitle: "Chapter 13 — Leto Commentary, after Harq al-Ada", startPage: 13, endPage: 13, schemaDetails: { scene: "Chapter 13 — Leto Commentary, after Harq al-Ada" } },
    { id: "14", number: 14, title: "Chapter 14 — Testament of Arrakis, Harq al-Ada", subtitle: "Chapter 14 — Testament of Arrakis, Harq al-Ada", startPage: 14, endPage: 14, schemaDetails: { scene: "Chapter 14 — Testament of Arrakis, Harq al-Ada" } },
    { id: "15", number: 15, title: "Chapter 15 — Book of Ghanima", subtitle: "Chapter 15 — Book of Ghanima", startPage: 15, endPage: 15, schemaDetails: { scene: "Chapter 15 — Book of Ghanima" } },
    { id: "16", number: 16, title: "Chapter 16 — Apocrypha of Muad'Dib", subtitle: "Chapter 16 — Apocrypha of Muad'Dib", startPage: 16, endPage: 16, schemaDetails: { scene: "Chapter 16 — Apocrypha of Muad'Dib" } },
    { id: "17", number: 17, title: "Chapter 17 — The Preacher at Arrakeen", subtitle: "Chapter 17 — The Preacher at Arrakeen", startPage: 17, endPage: 17, schemaDetails: { scene: "Chapter 17 — The Preacher at Arrakeen" } },
    { id: "18", number: 18, title: "Chapter 18 — Book of Leto, after Harq al-Ada", subtitle: "Chapter 18 — Book of Leto, after Harq al-Ada", startPage: 18, endPage: 18, schemaDetails: { scene: "Chapter 18 — Book of Leto, after Harq al-Ada" } },
    { id: "19", number: 19, title: "Chapter 19 — Stilgar, the Commentaries", subtitle: "Chapter 19 — Stilgar, the Commentaries", startPage: 19, endPage: 19, schemaDetails: { scene: "Chapter 19 — Stilgar, the Commentaries" } },
    { id: "20", number: 20, title: "Chapter 20 — Habbanya Lament", subtitle: "Chapter 20 — Habbanya Lament", startPage: 20, endPage: 20, schemaDetails: { scene: "Chapter 20 — Habbanya Lament" } },
    { id: "21", number: 21, title: "Chapter 21 — Book of Leto, after Harq al-Ada", subtitle: "Chapter 21 — Book of Leto, after Harq al-Ada", startPage: 21, endPage: 21, schemaDetails: { scene: "Chapter 21 — Book of Leto, after Harq al-Ada" } },
    { id: "22", number: 22, title: "Chapter 22 — Spacing Guild Manual, Law and Governance", subtitle: "Chapter 22 — Spacing Guild Manual, Law and Governance", startPage: 22, endPage: 22, schemaDetails: { scene: "Chapter 22 — Spacing Guild Manual, Law and Governance" } },
    { id: "23", number: 23, title: "Chapter 23 — The Preacher at Arrakeen", subtitle: "Chapter 23 — The Preacher at Arrakeen", startPage: 23, endPage: 23, schemaDetails: { scene: "Chapter 23 — The Preacher at Arrakeen" } },
    { id: "24", number: 24, title: "Chapter 24 — Ancient philosopher via Harq al-Ada", subtitle: "Chapter 24 — Ancient philosopher via Harq al-Ada", startPage: 24, endPage: 24, schemaDetails: { scene: "Chapter 24 — Ancient philosopher via Harq al-Ada" } },
    { id: "25", number: 25, title: "Chapter 25 — Preacher's Message to the Sisterhood", subtitle: "Chapter 25 — Preacher's Message to the Sisterhood", startPage: 25, endPage: 25, schemaDetails: { scene: "Chapter 25 — Preacher's Message to the Sisterhood" } },
    { id: "26", number: 26, title: "Chapter 26 — Muad'Dib to his Fedaykin", subtitle: "Chapter 26 — Muad'Dib to his Fedaykin", startPage: 26, endPage: 26, schemaDetails: { scene: "Chapter 26 — Muad'Dib to his Fedaykin" } },
    { id: "27", number: 27, title: "Chapter 27 — The Commentaries", subtitle: "Chapter 27 — The Commentaries", startPage: 27, endPage: 27, schemaDetails: { scene: "Chapter 27 — The Commentaries" } },
    { id: "28", number: 28, title: "Chapter 28 — Bene Gesserit Training Manual", subtitle: "Chapter 28 — Bene Gesserit Training Manual", startPage: 28, endPage: 28, schemaDetails: { scene: "Chapter 28 — Bene Gesserit Training Manual" } },
    { id: "29", number: 29, title: "Chapter 29 — Handbook of the Hajj", subtitle: "Chapter 29 — Handbook of the Hajj", startPage: 29, endPage: 29, schemaDetails: { scene: "Chapter 29 — Handbook of the Hajj" } },
    { id: "30", number: 30, title: "Chapter 30 — Irulan, Arrakeen War College lecture", subtitle: "Chapter 30 — Irulan, Arrakeen War College lecture", startPage: 30, endPage: 30, schemaDetails: { scene: "Chapter 30 — Irulan, Arrakeen War College lecture" } },
    { id: "31", number: 31, title: "Chapter 31 — Tagir Mohandis, Conversations with a Friend", subtitle: "Chapter 31 — Tagir Mohandis, Conversations with a Friend", startPage: 31, endPage: 31, schemaDetails: { scene: "Chapter 31 — Tagir Mohandis, Conversations with a Friend" } },
    { id: "32", number: 32, title: "Chapter 32 — Stilgar's Report to the Landsraad", subtitle: "Chapter 32 — Stilgar's Report to the Landsraad", startPage: 32, endPage: 32, schemaDetails: { scene: "Chapter 32 — Stilgar's Report to the Landsraad" } },
    { id: "33", number: 33, title: "Chapter 33 — Mentat Handbook", subtitle: "Chapter 33 — Mentat Handbook", startPage: 33, endPage: 33, schemaDetails: { scene: "Chapter 33 — Mentat Handbook" } },
    { id: "34", number: 34, title: "Chapter 34 — Azhar Book, Shamra", subtitle: "Chapter 34 — Azhar Book, Shamra", startPage: 34, endPage: 34, schemaDetails: { scene: "Chapter 34 — Azhar Book, Shamra" } },
    { id: "35", number: 35, title: "Chapter 35 — Pallmbasha, Lectures at Sietch Tabr", subtitle: "Chapter 35 — Pallmbasha, Lectures at Sietch Tabr", startPage: 35, endPage: 35, schemaDetails: { scene: "Chapter 35 — Pallmbasha, Lectures at Sietch Tabr" } },
    { id: "36", number: 36, title: "Chapter 36 — Leo Atreides II, His Voice", subtitle: "Chapter 36 — Leo Atreides II, His Voice", startPage: 36, endPage: 36, schemaDetails: { scene: "Chapter 36 — Leo Atreides II, His Voice" } },
    { id: "37", number: 37, title: "Chapter 37 — Panoplia Prophetica, Open-Ended Proof", subtitle: "Chapter 37 — Panoplia Prophetica, Open-Ended Proof", startPage: 37, endPage: 37, schemaDetails: { scene: "Chapter 37 — Panoplia Prophetica, Open-Ended Proof" } },
    { id: "38", number: 38, title: "Chapter 38 — Liet-Kynes, Arrakis Workbook", subtitle: "Chapter 38 — Liet-Kynes, Arrakis Workbook", startPage: 38, endPage: 38, schemaDetails: { scene: "Chapter 38 — Liet-Kynes, Arrakis Workbook" } },
    { id: "39", number: 39, title: "Chapter 39 — Mentat Handbook", subtitle: "Chapter 39 — Mentat Handbook", startPage: 39, endPage: 39, schemaDetails: { scene: "Chapter 39 — Mentat Handbook" } },
    { id: "40", number: 40, title: "Chapter 40 — Songs of Muad'Dib", subtitle: "Chapter 40 — Songs of Muad'Dib", startPage: 40, endPage: 40, schemaDetails: { scene: "Chapter 40 — Songs of Muad'Dib" } },
    { id: "41", number: 41, title: "Chapter 41 — Book of Kreos", subtitle: "Chapter 41 — Book of Kreos", startPage: 41, endPage: 41, schemaDetails: { scene: "Chapter 41 — Book of Kreos" } },
    { id: "42", number: 42, title: "Chapter 42 — Leto II to His Memory-Lives", subtitle: "Chapter 42 — Leto II to His Memory-Lives", startPage: 42, endPage: 42, schemaDetails: { scene: "Chapter 42 — Leto II to His Memory-Lives" } },
    { id: "43", number: 43, title: "Chapter 43 — Apocrypha of Muad'Dib", subtitle: "Chapter 43 — Apocrypha of Muad'Dib", startPage: 43, endPage: 43, schemaDetails: { scene: "Chapter 43 — Apocrypha of Muad'Dib" } },
    { id: "44", number: 44, title: "Chapter 44 — Dune Catastrophe, after Harq al-Ada", subtitle: "Chapter 44 — Dune Catastrophe, after Harq al-Ada", startPage: 44, endPage: 44, schemaDetails: { scene: "Chapter 44 — Dune Catastrophe, after Harq al-Ada" } },
    { id: "45", number: 45, title: "Chapter 45 — Lament for Leto II", subtitle: "Chapter 45 — Lament for Leto II", startPage: 45, endPage: 45, schemaDetails: { scene: "Chapter 45 — Lament for Leto II" } },
    { id: "46", number: 46, title: "Chapter 46 — Words of My Father, via Harq al-Ada", subtitle: "Chapter 46 — Words of My Father, via Harq al-Ada", startPage: 46, endPage: 46, schemaDetails: { scene: "Chapter 46 — Words of My Father, via Harq al-Ada" } },
    { id: "47", number: 47, title: "Chapter 47 — Lines at the Shrine of an Atreides Duke", subtitle: "Chapter 47 — Lines at the Shrine of an Atreides Duke", startPage: 47, endPage: 47, schemaDetails: { scene: "Chapter 47 — Lines at the Shrine of an Atreides Duke" } },
    { id: "48", number: 48, title: "Chapter 48 — Dune Catastrophe, after Harq al-Ada", subtitle: "Chapter 48 — Dune Catastrophe, after Harq al-Ada", startPage: 48, endPage: 48, schemaDetails: { scene: "Chapter 48 — Dune Catastrophe, after Harq al-Ada" } },
    { id: "49", number: 49, title: "Chapter 49 — Letter to CHOAM attributed to the Preacher", subtitle: "Chapter 49 — Letter to CHOAM attributed to the Preacher", startPage: 49, endPage: 49, schemaDetails: { scene: "Chapter 49 — Letter to CHOAM attributed to the Preacher" } },
    { id: "50", number: 50, title: "Chapter 50 — Kalima, Shuloch Commentary", subtitle: "Chapter 50 — Kalima, Shuloch Commentary", startPage: 50, endPage: 50, schemaDetails: { scene: "Chapter 50 — Kalima, Shuloch Commentary" } },
    { id: "51", number: 51, title: "Chapter 51 — Bene Gesserit Private Reports", subtitle: "Chapter 51 — Bene Gesserit Private Reports", startPage: 51, endPage: 51, schemaDetails: { scene: "Chapter 51 — Bene Gesserit Private Reports" } },
    { id: "52", number: 52, title: "Chapter 52 — Fedaykin Compact", subtitle: "Chapter 52 — Fedaykin Compact", startPage: 52, endPage: 52, schemaDetails: { scene: "Chapter 52 — Fedaykin Compact" } },
    { id: "53", number: 53, title: "Chapter 53 — Arrakis, the Transformation, Harq al-Ada", subtitle: "Chapter 53 — Arrakis, the Transformation, Harq al-Ada", startPage: 53, endPage: 53, schemaDetails: { scene: "Chapter 53 — Arrakis, the Transformation, Harq al-Ada" } },
    { id: "54", number: 54, title: "Chapter 54 — Revised Orange Catholic Bible, Arran", subtitle: "Chapter 54 — Revised Orange Catholic Bible, Arran", startPage: 54, endPage: 54, schemaDetails: { scene: "Chapter 54 — Revised Orange Catholic Bible, Arran" } },
    { id: "55", number: 55, title: "Chapter 55 — Story of Liet-Kynes, Harq al-Ada", subtitle: "Chapter 55 — Story of Liet-Kynes, Harq al-Ada", startPage: 55, endPage: 55, schemaDetails: { scene: "Chapter 55 — Story of Liet-Kynes, Harq al-Ada" } },
    { id: "56", number: 56, title: "Chapter 56 — Arrakeen Catastrophe, after Harq al-Ada", subtitle: "Chapter 56 — Arrakeen Catastrophe, after Harq al-Ada", startPage: 56, endPage: 56, schemaDetails: { scene: "Chapter 56 — Arrakeen Catastrophe, after Harq al-Ada" } },
    { id: "57", number: 57, title: "Chapter 57 — Spacing Guild Handbook", subtitle: "Chapter 57 — Spacing Guild Handbook", startPage: 57, endPage: 57, schemaDetails: { scene: "Chapter 57 — Spacing Guild Handbook" } },
    { id: "58", number: 58, title: "Chapter 58 — Holy Metamorphosis, Harq al-Ada", subtitle: "Chapter 58 — Holy Metamorphosis, Harq al-Ada", startPage: 58, endPage: 58, schemaDetails: { scene: "Chapter 58 — Holy Metamorphosis, Harq al-Ada" } },
    { id: "59", number: 59, title: "Chapter 59 — Mahdinate analysis, Harq al-Ada", subtitle: "Chapter 59 — Mahdinate analysis, Harq al-Ada", startPage: 59, endPage: 59, schemaDetails: { scene: "Chapter 59 — Mahdinate analysis, Harq al-Ada" } },
    { id: "60", number: 60, title: "Chapter 60 — Preacher at Arrakeen, after Harq al-Ada", subtitle: "Chapter 60 — Preacher at Arrakeen, after Harq al-Ada", startPage: 60, endPage: 60, schemaDetails: { scene: "Chapter 60 — Preacher at Arrakeen, after Harq al-Ada" } },
    { id: "61", number: 61, title: "Chapter 61 — Prescient Vision, Harq al-Ada", subtitle: "Chapter 61 — Prescient Vision, Harq al-Ada", startPage: 61, endPage: 61, schemaDetails: { scene: "Chapter 61 — Prescient Vision, Harq al-Ada" } },
    { id: "62", number: 62, title: "Chapter 62 — Harq al-Ada Biography of Leto", subtitle: "Chapter 62 — Harq al-Ada Biography of Leto", startPage: 62, endPage: 62, schemaDetails: { scene: "Chapter 62 — Harq al-Ada Biography of Leto" } },
    { id: "63", number: 63, title: "Chapter 63 — Butlerian Jihad, Harq al-Ada", subtitle: "Chapter 63 — Butlerian Jihad, Harq al-Ada", startPage: 63, endPage: 63, schemaDetails: { scene: "Chapter 63 — Butlerian Jihad, Harq al-Ada" } },
    { id: "64", number: 64, title: "Chapter 64 — Saying attributed to Lu Tung-pin", subtitle: "Chapter 64 — Saying attributed to Lu Tung-pin", startPage: 64, endPage: 64, schemaDetails: { scene: "Chapter 64 — Saying attributed to Lu Tung-pin" } }
  ],
  registers: CHILDREN_OF_DUNE_REGISTERS,
};


/**
 * God Emperor of Dune (1981), Frank Herbert.
 * Indexing: chapter.line: page_number = chapter (1-52), line_number = synthetic coordinate spread through the chapter. 
 * 312 annotations across 52 chapter units
 * (5 verbatim target phrases, 307 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const GOD_EMPEROR_OF_DUNE_REGISTERS: AnalyticalRegister[] = [
  { id: "houses-imperium-politics", name: "Houses & Imperium politics", category: 'Analytical Register', description: "Atreides majordomo, Ix, Guild and Sisterhood under one tyrant.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "bene-gesserit-breeding", name: "Bene Gesserit & breeding", category: 'Analytical Register', description: "Three millennia of Leto-run breeding toward Siona.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "fremen-desert-ecology", name: "Fremen & desert ecology", category: 'Analytical Register', description: "Green Rakis, Museum Fremen, Sareer and returning desert.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "spice-guild-choam", name: "Spice, Guild & CHOAM", category: 'Analytical Register', description: "Leto's spice monopoly starving Guild and Sisterhood alike.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "religion-manufactured-prophecy", name: "Religion & manufactured prophecy", category: 'Analytical Register', description: "Divided God, Fish Speaker faith and Siaynoq.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "epigraphs-histories", name: "Epigraphs & rival histories", category: 'Analytical Register', description: "Stolen Journals and Oral History against priestly record.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "golden-path-tyranny", name: "Golden Path & tyranny", category: 'Analytical Register', description: "Enforced peace as lesson humanity's bones remember.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "fish-speakers-and-siona", name: "Fish Speakers & Siona", category: 'Analytical Register', description: "Women's army, Nayla's obedience and the prescience-proof line.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const GOD_EMPEROR_OF_DUNE: WorkDefinition = {
  id: "god-emperor-of-dune",
  title: "God Emperor of Dune",
  shortTitle: "God Emperor",
  author: "Frank Herbert",
  year: 1981,
  language: 'en',
  description: "Herbert's fourth Dune novel: Hadi Benotto's prologue, 50 epigraph chapters and the secret summation, 3,500 years into Leto's tyranny.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1981 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 52,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "God Emperor {page}.{line}",
  epubFilename: "god-emperor-of-dune.epub",
  annotationsPath: "annotations/god-emperor-of-dune",
  coverColor: "amber",
  divisions: [
    { id: "1", number: 1, title: "Prologue: Hadi Benotto speech at Dar-es-Balat", subtitle: "Prologue: Hadi Benotto speech at Dar-es-Balat", startPage: 1, endPage: 1, schemaDetails: { scene: "Prologue: Hadi Benotto speech at Dar-es-Balat" } },
    { id: "2", number: 2, title: "Chapter 1 — Stolen Journals", subtitle: "Chapter 1 — Stolen Journals", startPage: 2, endPage: 2, schemaDetails: { scene: "Chapter 1 — Stolen Journals" } },
    { id: "3", number: 3, title: "Chapter 2 — Stolen Journals", subtitle: "Chapter 2 — Stolen Journals", startPage: 3, endPage: 3, schemaDetails: { scene: "Chapter 2 — Stolen Journals" } },
    { id: "4", number: 4, title: "Chapter 3 — Stolen Journals", subtitle: "Chapter 3 — Stolen Journals", startPage: 4, endPage: 4, schemaDetails: { scene: "Chapter 3 — Stolen Journals" } },
    { id: "5", number: 5, title: "Chapter 4 — Stolen Journals", subtitle: "Chapter 4 — Stolen Journals", startPage: 5, endPage: 5, schemaDetails: { scene: "Chapter 4 — Stolen Journals" } },
    { id: "6", number: 6, title: "Chapter 5 — Stolen Journals", subtitle: "Chapter 5 — Stolen Journals", startPage: 6, endPage: 6, schemaDetails: { scene: "Chapter 5 — Stolen Journals" } },
    { id: "7", number: 7, title: "Chapter 6 — Stolen Journals", subtitle: "Chapter 6 — Stolen Journals", startPage: 7, endPage: 7, schemaDetails: { scene: "Chapter 6 — Stolen Journals" } },
    { id: "8", number: 8, title: "Chapter 7 — Stolen Journals", subtitle: "Chapter 7 — Stolen Journals", startPage: 8, endPage: 8, schemaDetails: { scene: "Chapter 7 — Stolen Journals" } },
    { id: "9", number: 9, title: "Chapter 8 — Stolen Journals", subtitle: "Chapter 8 — Stolen Journals", startPage: 9, endPage: 9, schemaDetails: { scene: "Chapter 8 — Stolen Journals" } },
    { id: "10", number: 10, title: "Chapter 9 — Oral History", subtitle: "Chapter 9 — Oral History", startPage: 10, endPage: 10, schemaDetails: { scene: "Chapter 9 — Oral History" } },
    { id: "11", number: 11, title: "Chapter 10 — Stolen Journals", subtitle: "Chapter 10 — Stolen Journals", startPage: 11, endPage: 11, schemaDetails: { scene: "Chapter 10 — Stolen Journals" } },
    { id: "12", number: 12, title: "Chapter 11 — Stolen Journals", subtitle: "Chapter 11 — Stolen Journals", startPage: 12, endPage: 12, schemaDetails: { scene: "Chapter 11 — Stolen Journals" } },
    { id: "13", number: 13, title: "Chapter 12 — Stolen Journals", subtitle: "Chapter 12 — Stolen Journals", startPage: 13, endPage: 13, schemaDetails: { scene: "Chapter 12 — Stolen Journals" } },
    { id: "14", number: 14, title: "Chapter 13 — Stolen Journals", subtitle: "Chapter 13 — Stolen Journals", startPage: 14, endPage: 14, schemaDetails: { scene: "Chapter 13 — Stolen Journals" } },
    { id: "15", number: 15, title: "Chapter 14 — Stolen Journals", subtitle: "Chapter 14 — Stolen Journals", startPage: 15, endPage: 15, schemaDetails: { scene: "Chapter 14 — Stolen Journals" } },
    { id: "16", number: 16, title: "Chapter 15 — Stolen Journals", subtitle: "Chapter 15 — Stolen Journals", startPage: 16, endPage: 16, schemaDetails: { scene: "Chapter 15 — Stolen Journals" } },
    { id: "17", number: 17, title: "Chapter 16 — Oral History", subtitle: "Chapter 16 — Oral History", startPage: 17, endPage: 17, schemaDetails: { scene: "Chapter 16 — Oral History" } },
    { id: "18", number: 18, title: "Chapter 17 — Stolen Journals", subtitle: "Chapter 17 — Stolen Journals", startPage: 18, endPage: 18, schemaDetails: { scene: "Chapter 17 — Stolen Journals" } },
    { id: "19", number: 19, title: "Chapter 18 — Stolen Journals", subtitle: "Chapter 18 — Stolen Journals", startPage: 19, endPage: 19, schemaDetails: { scene: "Chapter 18 — Stolen Journals" } },
    { id: "20", number: 20, title: "Chapter 19 — Oral History", subtitle: "Chapter 19 — Oral History", startPage: 20, endPage: 20, schemaDetails: { scene: "Chapter 19 — Oral History" } },
    { id: "21", number: 21, title: "Chapter 20 — Stolen Journals", subtitle: "Chapter 20 — Stolen Journals", startPage: 21, endPage: 21, schemaDetails: { scene: "Chapter 20 — Stolen Journals" } },
    { id: "22", number: 22, title: "Chapter 21 — Stolen Journals", subtitle: "Chapter 21 — Stolen Journals", startPage: 22, endPage: 22, schemaDetails: { scene: "Chapter 21 — Stolen Journals" } },
    { id: "23", number: 23, title: "Chapter 22 — Stolen Journals", subtitle: "Chapter 22 — Stolen Journals", startPage: 23, endPage: 23, schemaDetails: { scene: "Chapter 22 — Stolen Journals" } },
    { id: "24", number: 24, title: "Chapter 23 — Stolen Journals", subtitle: "Chapter 23 — Stolen Journals", startPage: 24, endPage: 24, schemaDetails: { scene: "Chapter 23 — Stolen Journals" } },
    { id: "25", number: 25, title: "Chapter 24 — Stolen Journals", subtitle: "Chapter 24 — Stolen Journals", startPage: 25, endPage: 25, schemaDetails: { scene: "Chapter 24 — Stolen Journals" } },
    { id: "26", number: 26, title: "Chapter 25 — Oral History", subtitle: "Chapter 25 — Oral History", startPage: 26, endPage: 26, schemaDetails: { scene: "Chapter 25 — Oral History" } },
    { id: "27", number: 27, title: "Chapter 26 — Stolen Journals", subtitle: "Chapter 26 — Stolen Journals", startPage: 27, endPage: 27, schemaDetails: { scene: "Chapter 26 — Stolen Journals" } },
    { id: "28", number: 28, title: "Chapter 27 — Stolen Journals", subtitle: "Chapter 27 — Stolen Journals", startPage: 28, endPage: 28, schemaDetails: { scene: "Chapter 27 — Stolen Journals" } },
    { id: "29", number: 29, title: "Chapter 28 — Stolen Journals", subtitle: "Chapter 28 — Stolen Journals", startPage: 29, endPage: 29, schemaDetails: { scene: "Chapter 28 — Stolen Journals" } },
    { id: "30", number: 30, title: "Chapter 29 — Stolen Journals", subtitle: "Chapter 29 — Stolen Journals", startPage: 30, endPage: 30, schemaDetails: { scene: "Chapter 29 — Stolen Journals" } },
    { id: "31", number: 31, title: "Chapter 30 — Stolen Journals", subtitle: "Chapter 30 — Stolen Journals", startPage: 31, endPage: 31, schemaDetails: { scene: "Chapter 30 — Stolen Journals" } },
    { id: "32", number: 32, title: "Chapter 31 — Stolen Journals", subtitle: "Chapter 31 — Stolen Journals", startPage: 32, endPage: 32, schemaDetails: { scene: "Chapter 31 — Stolen Journals" } },
    { id: "33", number: 33, title: "Chapter 32 — Oral History", subtitle: "Chapter 32 — Oral History", startPage: 33, endPage: 33, schemaDetails: { scene: "Chapter 32 — Oral History" } },
    { id: "34", number: 34, title: "Chapter 33 — Stolen Journals", subtitle: "Chapter 33 — Stolen Journals", startPage: 34, endPage: 34, schemaDetails: { scene: "Chapter 33 — Stolen Journals" } },
    { id: "35", number: 35, title: "Chapter 34 — Stolen Journals", subtitle: "Chapter 34 — Stolen Journals", startPage: 35, endPage: 35, schemaDetails: { scene: "Chapter 34 — Stolen Journals" } },
    { id: "36", number: 36, title: "Chapter 35 — Stolen Journals", subtitle: "Chapter 35 — Stolen Journals", startPage: 36, endPage: 36, schemaDetails: { scene: "Chapter 35 — Stolen Journals" } },
    { id: "37", number: 37, title: "Chapter 36 — Stolen Journals", subtitle: "Chapter 36 — Stolen Journals", startPage: 37, endPage: 37, schemaDetails: { scene: "Chapter 36 — Stolen Journals" } },
    { id: "38", number: 38, title: "Chapter 37 — Stolen Journals", subtitle: "Chapter 37 — Stolen Journals", startPage: 38, endPage: 38, schemaDetails: { scene: "Chapter 37 — Stolen Journals" } },
    { id: "39", number: 39, title: "Chapter 38 — Stolen Journals", subtitle: "Chapter 38 — Stolen Journals", startPage: 39, endPage: 39, schemaDetails: { scene: "Chapter 38 — Stolen Journals" } },
    { id: "40", number: 40, title: "Chapter 39 — Stolen Journals", subtitle: "Chapter 39 — Stolen Journals", startPage: 40, endPage: 40, schemaDetails: { scene: "Chapter 39 — Stolen Journals" } },
    { id: "41", number: 41, title: "Chapter 40 — Stolen Journals", subtitle: "Chapter 40 — Stolen Journals", startPage: 41, endPage: 41, schemaDetails: { scene: "Chapter 40 — Stolen Journals" } },
    { id: "42", number: 42, title: "Chapter 41 — Stolen Journals", subtitle: "Chapter 41 — Stolen Journals", startPage: 42, endPage: 42, schemaDetails: { scene: "Chapter 41 — Stolen Journals" } },
    { id: "43", number: 43, title: "Chapter 42 — Stolen Journals", subtitle: "Chapter 42 — Stolen Journals", startPage: 43, endPage: 43, schemaDetails: { scene: "Chapter 42 — Stolen Journals" } },
    { id: "44", number: 44, title: "Chapter 43 — Stolen Journals", subtitle: "Chapter 43 — Stolen Journals", startPage: 44, endPage: 44, schemaDetails: { scene: "Chapter 43 — Stolen Journals" } },
    { id: "45", number: 45, title: "Chapter 44 — Stolen Journals", subtitle: "Chapter 44 — Stolen Journals", startPage: 45, endPage: 45, schemaDetails: { scene: "Chapter 44 — Stolen Journals" } },
    { id: "46", number: 46, title: "Chapter 45 — Stolen Journals", subtitle: "Chapter 45 — Stolen Journals", startPage: 46, endPage: 46, schemaDetails: { scene: "Chapter 45 — Stolen Journals" } },
    { id: "47", number: 47, title: "Chapter 46 — Stolen Journals", subtitle: "Chapter 46 — Stolen Journals", startPage: 47, endPage: 47, schemaDetails: { scene: "Chapter 46 — Stolen Journals" } },
    { id: "48", number: 48, title: "Chapter 47 — Stolen Journals", subtitle: "Chapter 47 — Stolen Journals", startPage: 48, endPage: 48, schemaDetails: { scene: "Chapter 47 — Stolen Journals" } },
    { id: "49", number: 49, title: "Chapter 48 — Stolen Journals", subtitle: "Chapter 48 — Stolen Journals", startPage: 49, endPage: 49, schemaDetails: { scene: "Chapter 48 — Stolen Journals" } },
    { id: "50", number: 50, title: "Chapter 49 — Stolen Journals", subtitle: "Chapter 49 — Stolen Journals", startPage: 50, endPage: 50, schemaDetails: { scene: "Chapter 49 — Stolen Journals" } },
    { id: "51", number: 51, title: "Chapter 50 — Stolen Journals", subtitle: "Chapter 50 — Stolen Journals", startPage: 51, endPage: 51, schemaDetails: { scene: "Chapter 50 — Stolen Journals" } },
    { id: "52", number: 52, title: "Epilogue: Hadi Benotto secret summation", subtitle: "Epilogue: Hadi Benotto secret summation", startPage: 52, endPage: 52, schemaDetails: { scene: "Epilogue: Hadi Benotto secret summation" } }
  ],
  registers: GOD_EMPEROR_OF_DUNE_REGISTERS,
};


/**
 * Heretics of Dune (1984), Frank Herbert.
 * Indexing: chapter.line: page_number = chapter (1-47), line_number = synthetic coordinate spread through the chapter. 
 * 282 annotations across 47 chapter units
 * (5 verbatim target phrases, 277 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const HERETICS_OF_DUNE_REGISTERS: AnalyticalRegister[] = [
  { id: "houses-imperium-politics", name: "Houses & Imperium politics", category: 'Analytical Register', description: "Old Empire factions after the Scattering's return.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "bene-gesserit-breeding", name: "Bene Gesserit & breeding", category: 'Analytical Register', description: "Taraza, Odrade and the Sisterhood's survival breeding.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "fremen-desert-ecology", name: "Fremen & desert ecology", category: 'Analytical Register', description: "Rakis desert, priesthood and the last worms.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "spice-guild-choam", name: "Spice, Guild & CHOAM", category: 'Analytical Register', description: "Melange scarcity, Ixian navigation and Tleilaxu synthesis.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "religion-manufactured-prophecy", name: "Religion & manufactured prophecy", category: 'Analytical Register', description: "Divided God priesthood and the Atreides Manifesto.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "epigraphs-histories", name: "Epigraphs & rival histories", category: 'Analytical Register', description: "BG archives, Dar-es-Balat records and Leto's voice.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "honored-matres-scattering", name: "Honored Matres & Scattering", category: 'Analytical Register', description: "Returnees from the Scattering hunting the Sisterhood.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "teg-sheeana-no-ships", name: "Teg, Sheeana & no-ships", category: 'Analytical Register', description: "Bashar's speed, worm-riding girl and prescience-proof ships.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const HERETICS_OF_DUNE: WorkDefinition = {
  id: "heretics-of-dune",
  title: "Heretics of Dune",
  shortTitle: "Heretics",
  author: "Frank Herbert",
  year: 1984,
  language: 'en',
  description: "Herbert's fifth Dune novel: the Scattering returns — Honored Matres, Teg and Sheeana in 47 epigraph chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1984 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 47,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Heretics {page}.{line}",
  epubFilename: "heretics-of-dune.epub",
  annotationsPath: "annotations/heretics-of-dune",
  coverColor: "orange",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1 — Apocrypha of Arrakis", subtitle: "Chapter 1 — Apocrypha of Arrakis", startPage: 1, endPage: 1, schemaDetails: { scene: "Chapter 1 — Apocrypha of Arrakis" } },
    { id: "2", number: 2, title: "Chapter 2 — Leto II", subtitle: "Chapter 2 — Leto II", startPage: 2, endPage: 2, schemaDetails: { scene: "Chapter 2 — Leto II" } },
    { id: "3", number: 3, title: "Chapter 3 — Bene Gesserit Analysis", subtitle: "Chapter 3 — Bene Gesserit Analysis", startPage: 3, endPage: 3, schemaDetails: { scene: "Chapter 3 — Bene Gesserit Analysis" } },
    { id: "4", number: 4, title: "Chapter 4 — Bene Gesserit Teaching", subtitle: "Chapter 4 — Bene Gesserit Teaching", startPage: 4, endPage: 4, schemaDetails: { scene: "Chapter 4 — Bene Gesserit Teaching" } },
    { id: "5", number: 5, title: "Chapter 5 — Tleilaxu Question, Muad'dib Speaks", subtitle: "Chapter 5 — Tleilaxu Question, Muad'dib Speaks", startPage: 5, endPage: 5, schemaDetails: { scene: "Chapter 5 — Tleilaxu Question, Muad'dib Speaks" } },
    { id: "6", number: 6, title: "Chapter 6 — Rakian Aphorism", subtitle: "Chapter 6 — Rakian Aphorism", startPage: 6, endPage: 6, schemaDetails: { scene: "Chapter 6 — Rakian Aphorism" } },
    { id: "7", number: 7, title: "Chapter 7 — Teachings of the Golden Path, BG Archives", subtitle: "Chapter 7 — Teachings of the Golden Path, BG Archives", startPage: 7, endPage: 7, schemaDetails: { scene: "Chapter 7 — Teachings of the Golden Path, BG Archives" } },
    { id: "8", number: 8, title: "Chapter 8 — Metamorphosis of Leto II peroration", subtitle: "Chapter 8 — Metamorphosis of Leto II peroration", startPage: 8, endPage: 8, schemaDetails: { scene: "Chapter 8 — Metamorphosis of Leto II peroration" } },
    { id: "9", number: 9, title: "Chapter 9 — Assessment of Ix, BG Archives", subtitle: "Chapter 9 — Assessment of Ix, BG Archives", startPage: 9, endPage: 9, schemaDetails: { scene: "Chapter 9 — Assessment of Ix, BG Archives" } },
    { id: "10", number: 10, title: "Chapter 10 — Taraza conversational record", subtitle: "Chapter 10 — Taraza conversational record", startPage: 10, endPage: 10, schemaDetails: { scene: "Chapter 10 — Taraza conversational record" } },
    { id: "11", number: 11, title: "Chapter 11 — Bene Gesserit Analysis", subtitle: "Chapter 11 — Bene Gesserit Analysis", startPage: 11, endPage: 11, schemaDetails: { scene: "Chapter 11 — Bene Gesserit Analysis" } },
    { id: "12", number: 12, title: "Chapter 12 — BG response to Ixian probe proposal", subtitle: "Chapter 12 — BG response to Ixian probe proposal", startPage: 12, endPage: 12, schemaDetails: { scene: "Chapter 12 — BG response to Ixian probe proposal" } },
    { id: "13", number: 13, title: "Chapter 13 — BG Council notes", subtitle: "Chapter 13 — BG Council notes", startPage: 13, endPage: 13, schemaDetails: { scene: "Chapter 13 — BG Council notes" } },
    { id: "14", number: 14, title: "Chapter 14 — Analysis of the Tyrant, Taraza File", subtitle: "Chapter 14 — Analysis of the Tyrant, Taraza File", startPage: 14, endPage: 14, schemaDetails: { scene: "Chapter 14 — Analysis of the Tyrant, Taraza File" } },
    { id: "15", number: 15, title: "Chapter 15 — Chenoeh, Conversations with Leto II", subtitle: "Chapter 15 — Chenoeh, Conversations with Leto II", startPage: 15, endPage: 15, schemaDetails: { scene: "Chapter 15 — Chenoeh, Conversations with Leto II" } },
    { id: "16", number: 16, title: "Chapter 16 — BG Council Proceedings", subtitle: "Chapter 16 — BG Council Proceedings", startPage: 16, endPage: 16, schemaDetails: { scene: "Chapter 16 — BG Council Proceedings" } },
    { id: "17", number: 17, title: "Chapter 17 — Bene Gesserit Coda", subtitle: "Chapter 17 — Bene Gesserit Coda", startPage: 17, endPage: 17, schemaDetails: { scene: "Chapter 17 — Bene Gesserit Coda" } },
    { id: "18", number: 18, title: "Chapter 18 — Leto II, Dar-es-Balat Records", subtitle: "Chapter 18 — Leto II, Dar-es-Balat Records", startPage: 18, endPage: 18, schemaDetails: { scene: "Chapter 18 — Leto II, Dar-es-Balat Records" } },
    { id: "19", number: 19, title: "Chapter 19 — BG Analysis", subtitle: "Chapter 19 — BG Analysis", startPage: 19, endPage: 19, schemaDetails: { scene: "Chapter 19 — BG Analysis" } },
    { id: "20", number: 20, title: "Chapter 20 — The Scattering, BG Analysis", subtitle: "Chapter 20 — The Scattering, BG Analysis", startPage: 20, endPage: 20, schemaDetails: { scene: "Chapter 20 — The Scattering, BG Analysis" } },
    { id: "21", number: 21, title: "Chapter 21 — Leto II, Dar-es-Balat Records", subtitle: "Chapter 21 — Leto II, Dar-es-Balat Records", startPage: 21, endPage: 21, schemaDetails: { scene: "Chapter 21 — Leto II, Dar-es-Balat Records" } },
    { id: "22", number: 22, title: "Chapter 22 — Assessment of Ix, BG Archives", subtitle: "Chapter 22 — Assessment of Ix, BG Archives", startPage: 22, endPage: 22, schemaDetails: { scene: "Chapter 22 — Assessment of Ix, BG Archives" } },
    { id: "23", number: 23, title: "Chapter 23 — Guide to Trial and Error, BG Archives", subtitle: "Chapter 23 — Guide to Trial and Error, BG Archives", startPage: 23, endPage: 23, schemaDetails: { scene: "Chapter 23 — Guide to Trial and Error, BG Archives" } },
    { id: "24", number: 24, title: "Chapter 24 — Dar-es-Balat museum display", subtitle: "Chapter 24 — Dar-es-Balat museum display", startPage: 24, endPage: 24, schemaDetails: { scene: "Chapter 24 — Dar-es-Balat museum display" } },
    { id: "25", number: 25, title: "Chapter 25 — Leadership Secrets of the Bene Gesserit", subtitle: "Chapter 25 — Leadership Secrets of the Bene Gesserit", startPage: 25, endPage: 25, schemaDetails: { scene: "Chapter 25 — Leadership Secrets of the Bene Gesserit" } },
    { id: "26", number: 26, title: "Chapter 26 — Jokes of Ancient Dune, BG Archives", subtitle: "Chapter 26 — Jokes of Ancient Dune, BG Archives", startPage: 26, endPage: 26, schemaDetails: { scene: "Chapter 26 — Jokes of Ancient Dune, BG Archives" } },
    { id: "27", number: 27, title: "Chapter 27 — Atreides Manifesto, first draft", subtitle: "Chapter 27 — Atreides Manifesto, first draft", startPage: 27, endPage: 27, schemaDetails: { scene: "Chapter 27 — Atreides Manifesto, first draft" } },
    { id: "28", number: 28, title: "Chapter 28 — Taraza, Argument in Council", subtitle: "Chapter 28 — Taraza, Argument in Council", startPage: 28, endPage: 28, schemaDetails: { scene: "Chapter 28 — Taraza, Argument in Council" } },
    { id: "29", number: 29, title: "Chapter 29 — Atreides Manifesto, BG Archives", subtitle: "Chapter 29 — Atreides Manifesto, BG Archives", startPage: 29, endPage: 29, schemaDetails: { scene: "Chapter 29 — Atreides Manifesto, BG Archives" } },
    { id: "30", number: 30, title: "Chapter 30 — Dar-es-Balat museum guide", subtitle: "Chapter 30 — Dar-es-Balat museum guide", startPage: 30, endPage: 30, schemaDetails: { scene: "Chapter 30 — Dar-es-Balat museum guide" } },
    { id: "31", number: 31, title: "Chapter 31 — Songs of Gurney Halleck, Dar-es-Balat", subtitle: "Chapter 31 — Songs of Gurney Halleck, Dar-es-Balat", startPage: 31, endPage: 31, schemaDetails: { scene: "Chapter 31 — Songs of Gurney Halleck, Dar-es-Balat" } },
    { id: "32", number: 32, title: "Chapter 32 — Missionaria Protectiva inner teachings", subtitle: "Chapter 32 — Missionaria Protectiva inner teachings", startPage: 32, endPage: 32, schemaDetails: { scene: "Chapter 32 — Missionaria Protectiva inner teachings" } },
    { id: "33", number: 33, title: "Chapter 33 — Songs of the Scattering", subtitle: "Chapter 33 — Songs of the Scattering", startPage: 33, endPage: 33, schemaDetails: { scene: "Chapter 33 — Songs of the Scattering" } },
    { id: "34", number: 34, title: "Chapter 34 — Leto II, Voice of Dar-es-Balat", subtitle: "Chapter 34 — Leto II, Voice of Dar-es-Balat", startPage: 34, endPage: 34, schemaDetails: { scene: "Chapter 34 — Leto II, Voice of Dar-es-Balat" } },
    { id: "35", number: 35, title: "Chapter 35 — Leto II to Hwi Noree, Dar-es-Balat", subtitle: "Chapter 35 — Leto II to Hwi Noree, Dar-es-Balat", startPage: 35, endPage: 35, schemaDetails: { scene: "Chapter 35 — Leto II to Hwi Noree, Dar-es-Balat" } },
    { id: "36", number: 36, title: "Chapter 36 — Stories of Hidden Wisdom, Oral History of Rakis", subtitle: "Chapter 36 — Stories of Hidden Wisdom, Oral History of Rakis", startPage: 36, endPage: 36, schemaDetails: { scene: "Chapter 36 — Stories of Hidden Wisdom, Oral History of Rakis" } },
    { id: "37", number: 37, title: "Chapter 37 — Leto II, Dar-es-Balat", subtitle: "Chapter 37 — Leto II, Dar-es-Balat", startPage: 37, endPage: 37, schemaDetails: { scene: "Chapter 37 — Leto II, Dar-es-Balat" } },
    { id: "38", number: 38, title: "Chapter 38 — Atreides assertion, BG Archives", subtitle: "Chapter 38 — Atreides assertion, BG Archives", startPage: 38, endPage: 38, schemaDetails: { scene: "Chapter 38 — Atreides assertion, BG Archives" } },
    { id: "39", number: 39, title: "Chapter 39 — Mentat Handbook", subtitle: "Chapter 39 — Mentat Handbook", startPage: 39, endPage: 39, schemaDetails: { scene: "Chapter 39 — Mentat Handbook" } },
    { id: "40", number: 40, title: "Chapter 40 — Darwi Odrade, Argument in Council", subtitle: "Chapter 40 — Darwi Odrade, Argument in Council", startPage: 40, endPage: 40, schemaDetails: { scene: "Chapter 40 — Darwi Odrade, Argument in Council" } },
    { id: "41", number: 41, title: "Chapter 41 — Lady Jessica, Wisdom of Arrakis", subtitle: "Chapter 41 — Lady Jessica, Wisdom of Arrakis", startPage: 41, endPage: 41, schemaDetails: { scene: "Chapter 41 — Lady Jessica, Wisdom of Arrakis" } },
    { id: "42", number: 42, title: "Chapter 42 — Ancient Drinking Toast", subtitle: "Chapter 42 — Ancient Drinking Toast", startPage: 42, endPage: 42, schemaDetails: { scene: "Chapter 42 — Ancient Drinking Toast" } },
    { id: "43", number: 43, title: "Chapter 43 — Lessons of Arrakis", subtitle: "Chapter 43 — Lessons of Arrakis", startPage: 43, endPage: 43, schemaDetails: { scene: "Chapter 43 — Lessons of Arrakis" } },
    { id: "44", number: 44, title: "Chapter 44 — Sign over Arrakeen Landing Field", subtitle: "Chapter 44 — Sign over Arrakeen Landing Field", startPage: 44, endPage: 44, schemaDetails: { scene: "Chapter 44 — Sign over Arrakeen Landing Field" } },
    { id: "45", number: 45, title: "Chapter 45 — Theodore Roethke, Dar-es-Balat", subtitle: "Chapter 45 — Theodore Roethke, Dar-es-Balat", startPage: 45, endPage: 45, schemaDetails: { scene: "Chapter 45 — Theodore Roethke, Dar-es-Balat" } },
    { id: "46", number: 46, title: "Chapter 46 — Leto I, BG Archives", subtitle: "Chapter 46 — Leto I, BG Archives", startPage: 46, endPage: 46, schemaDetails: { scene: "Chapter 46 — Leto I, BG Archives" } },
    { id: "47", number: 47, title: "Chapter 47 — Taraza, Argument in Council", subtitle: "Chapter 47 — Taraza, Argument in Council", startPage: 47, endPage: 47, schemaDetails: { scene: "Chapter 47 — Taraza, Argument in Council" } }
  ],
  registers: HERETICS_OF_DUNE_REGISTERS,
};


/**
 * Chapterhouse: Dune (1985), Frank Herbert.
 * Indexing: chapter.line: page_number = chapter (1-48), line_number = synthetic coordinate spread through the chapter. 
 * 288 annotations across 48 chapter units
 * (5 verbatim target phrases, 283 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const CHAPTERHOUSE_DUNE_REGISTERS: AnalyticalRegister[] = [
  { id: "houses-imperium-politics", name: "Houses & Imperium politics", category: 'Analytical Register', description: "Old Empire collapsing under Honored Matre conquest.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "bene-gesserit-breeding", name: "Bene Gesserit & breeding", category: 'Analytical Register', description: "Odrade, Murbella and survival through synthesis.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "fremen-desert-ecology", name: "Fremen & desert ecology", category: 'Analytical Register', description: "Chapterhouse desertified; worms return under Sisterhood control.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "spice-guild-choam", name: "Spice, Guild & CHOAM", category: 'Analytical Register', description: "Melange after Rakis: hoards, synthesis and new worms.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "religion-manufactured-prophecy", name: "Religion & manufactured prophecy", category: 'Analytical Register', description: "Missionaria teachings turned against fanaticism.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "epigraphs-histories", name: "Epigraphs & rival histories", category: 'Analytical Register', description: "Coda, Odrade and Teg as archival voices.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "honored-matres-scattering", name: "Honored Matres & Scattering", category: 'Analytical Register', description: "Dama, Logno, Junction and the enemy behind them.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "odrade-murbella-net", name: "Odrade, Murbella & the Net", category: 'Analytical Register', description: "Succession, Duncan's visions and Daniel and Marty.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const CHAPTERHOUSE_DUNE: WorkDefinition = {
  id: "chapterhouse-dune",
  title: "Chapterhouse: Dune",
  shortTitle: "Chapterhouse",
  author: "Frank Herbert",
  year: 1985,
  language: 'en',
  description: "Herbert's sixth Dune novel: Odrade, Murbella and the Bene Gesserit net in 48 epigraph chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1985 Frank Herbert. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 48,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Chapterhouse {page}.{line}",
  epubFilename: "chapterhouse-dune.epub",
  annotationsPath: "annotations/chapterhouse-dune",
  coverColor: "rose",
  divisions: [
    { id: "1", number: 1, title: "Chapter 1 — Bene Gesserit Coda", subtitle: "Chapter 1 — Bene Gesserit Coda", startPage: 1, endPage: 1, schemaDetails: { scene: "Chapter 1 — Bene Gesserit Coda" } },
    { id: "2", number: 2, title: "Chapter 2 — Leto II, God Emperor", subtitle: "Chapter 2 — Leto II, God Emperor", startPage: 2, endPage: 2, schemaDetails: { scene: "Chapter 2 — Leto II, God Emperor" } },
    { id: "3", number: 3, title: "Chapter 3 — Zensufi Master", subtitle: "Chapter 3 — Zensufi Master", startPage: 3, endPage: 3, schemaDetails: { scene: "Chapter 3 — Zensufi Master" } },
    { id: "4", number: 4, title: "Chapter 4 — Bene Gesserit Coda", subtitle: "Chapter 4 — Bene Gesserit Coda", startPage: 4, endPage: 4, schemaDetails: { scene: "Chapter 4 — Bene Gesserit Coda" } },
    { id: "5", number: 5, title: "Chapter 5 — Bene Gesserit Coda", subtitle: "Chapter 5 — Bene Gesserit Coda", startPage: 5, endPage: 5, schemaDetails: { scene: "Chapter 5 — Bene Gesserit Coda" } },
    { id: "6", number: 6, title: "Chapter 6 — Leto II via Vether Bebe", subtitle: "Chapter 6 — Leto II via Vether Bebe", startPage: 6, endPage: 6, schemaDetails: { scene: "Chapter 6 — Leto II via Vether Bebe" } },
    { id: "7", number: 7, title: "Chapter 7 — Zensunni Whip", subtitle: "Chapter 7 — Zensunni Whip", startPage: 7, endPage: 7, schemaDetails: { scene: "Chapter 7 — Zensunni Whip" } },
    { id: "8", number: 8, title: "Chapter 8 — Darwi Odrade", subtitle: "Chapter 8 — Darwi Odrade", startPage: 8, endPage: 8, schemaDetails: { scene: "Chapter 8 — Darwi Odrade" } },
    { id: "9", number: 9, title: "Chapter 9 — Missionaria Protectiva Text QIV", subtitle: "Chapter 9 — Missionaria Protectiva Text QIV", startPage: 9, endPage: 9, schemaDetails: { scene: "Chapter 9 — Missionaria Protectiva Text QIV" } },
    { id: "10", number: 10, title: "Chapter 10 — The Bashar Teg", subtitle: "Chapter 10 — The Bashar Teg", startPage: 10, endPage: 10, schemaDetails: { scene: "Chapter 10 — The Bashar Teg" } },
    { id: "11", number: 11, title: "Chapter 11 — Tleilaxu Thu-zen", subtitle: "Chapter 11 — Tleilaxu Thu-zen", startPage: 11, endPage: 11, schemaDetails: { scene: "Chapter 11 — Tleilaxu Thu-zen" } },
    { id: "12", number: 12, title: "Chapter 12 — Mentat Text One", subtitle: "Chapter 12 — Mentat Text One", startPage: 12, endPage: 12, schemaDetails: { scene: "Chapter 12 — Mentat Text One" } },
    { id: "13", number: 13, title: "Chapter 13 — Mentat Text Two", subtitle: "Chapter 13 — Mentat Text Two", startPage: 13, endPage: 13, schemaDetails: { scene: "Chapter 13 — Mentat Text Two" } },
    { id: "14", number: 14, title: "Chapter 14 — Bene Gesserit Credo", subtitle: "Chapter 14 — Bene Gesserit Credo", startPage: 14, endPage: 14, schemaDetails: { scene: "Chapter 14 — Bene Gesserit Credo" } },
    { id: "15", number: 15, title: "Chapter 15 — Bene Gesserit Coda", subtitle: "Chapter 15 — Bene Gesserit Coda", startPage: 15, endPage: 15, schemaDetails: { scene: "Chapter 15 — Bene Gesserit Coda" } },
    { id: "16", number: 16, title: "Chapter 16 — Bene Gesserit Panoplia Propheticus", subtitle: "Chapter 16 — Bene Gesserit Panoplia Propheticus", startPage: 16, endPage: 16, schemaDetails: { scene: "Chapter 16 — Bene Gesserit Panoplia Propheticus" } },
    { id: "17", number: 17, title: "Chapter 17 — Darwi Odrade", subtitle: "Chapter 17 — Darwi Odrade", startPage: 17, endPage: 17, schemaDetails: { scene: "Chapter 17 — Darwi Odrade" } },
    { id: "18", number: 18, title: "Chapter 18 — Octun Politicus, BG Archives", subtitle: "Chapter 18 — Octun Politicus, BG Archives", startPage: 18, endPage: 18, schemaDetails: { scene: "Chapter 18 — Octun Politicus, BG Archives" } },
    { id: "19", number: 19, title: "Chapter 19 — Alma Mavis Taraza", subtitle: "Chapter 19 — Alma Mavis Taraza", startPage: 19, endPage: 19, schemaDetails: { scene: "Chapter 19 — Alma Mavis Taraza" } },
    { id: "20", number: 20, title: "Chapter 20 — Bene Gesserit Commentary", subtitle: "Chapter 20 — Bene Gesserit Commentary", startPage: 20, endPage: 20, schemaDetails: { scene: "Chapter 20 — Bene Gesserit Commentary" } },
    { id: "21", number: 21, title: "Chapter 21 — Mentat Fixe", subtitle: "Chapter 21 — Mentat Fixe", startPage: 21, endPage: 21, schemaDetails: { scene: "Chapter 21 — Mentat Fixe" } },
    { id: "22", number: 22, title: "Chapter 22 — Darwi Odrade", subtitle: "Chapter 22 — Darwi Odrade", startPage: 22, endPage: 22, schemaDetails: { scene: "Chapter 22 — Darwi Odrade" } },
    { id: "23", number: 23, title: "Chapter 23 — Leto II, the Tyrant", subtitle: "Chapter 23 — Leto II, the Tyrant", startPage: 23, endPage: 23, schemaDetails: { scene: "Chapter 23 — Leto II, the Tyrant" } },
    { id: "24", number: 24, title: "Chapter 24 — Missionaria Protectiva Text", subtitle: "Chapter 24 — Missionaria Protectiva Text", startPage: 24, endPage: 24, schemaDetails: { scene: "Chapter 24 — Missionaria Protectiva Text" } },
    { id: "25", number: 25, title: "Chapter 25 — Darwi Odrade", subtitle: "Chapter 25 — Darwi Odrade", startPage: 25, endPage: 25, schemaDetails: { scene: "Chapter 25 — Darwi Odrade" } },
    { id: "26", number: 26, title: "Chapter 26 — Mentat Zensufi", subtitle: "Chapter 26 — Mentat Zensufi", startPage: 26, endPage: 26, schemaDetails: { scene: "Chapter 26 — Mentat Zensufi" } },
    { id: "27", number: 27, title: "Chapter 27 — The Coda", subtitle: "Chapter 27 — The Coda", startPage: 27, endPage: 27, schemaDetails: { scene: "Chapter 27 — The Coda" } },
    { id: "28", number: 28, title: "Chapter 28 — Darwi Odrade", subtitle: "Chapter 28 — Darwi Odrade", startPage: 28, endPage: 28, schemaDetails: { scene: "Chapter 28 — Darwi Odrade" } },
    { id: "29", number: 29, title: "Chapter 29 — The Coda", subtitle: "Chapter 29 — The Coda", startPage: 29, endPage: 29, schemaDetails: { scene: "Chapter 29 — The Coda" } },
    { id: "30", number: 30, title: "Chapter 30 — Missionaria Protectiva Primary Teaching", subtitle: "Chapter 30 — Missionaria Protectiva Primary Teaching", startPage: 30, endPage: 30, schemaDetails: { scene: "Chapter 30 — Missionaria Protectiva Primary Teaching" } },
    { id: "31", number: 31, title: "Chapter 31 — Archival Summary", subtitle: "Chapter 31 — Archival Summary", startPage: 31, endPage: 31, schemaDetails: { scene: "Chapter 31 — Archival Summary" } },
    { id: "32", number: 32, title: "Chapter 32 — Darwi Odrade", subtitle: "Chapter 32 — Darwi Odrade", startPage: 32, endPage: 32, schemaDetails: { scene: "Chapter 32 — Darwi Odrade" } },
    { id: "33", number: 33, title: "Chapter 33 — Bene Gesserit Commentary, Dortujla Record", subtitle: "Chapter 33 — Bene Gesserit Commentary, Dortujla Record", startPage: 33, endPage: 33, schemaDetails: { scene: "Chapter 33 — Bene Gesserit Commentary, Dortujla Record" } },
    { id: "34", number: 34, title: "Chapter 34 — The Bashar Teg", subtitle: "Chapter 34 — The Bashar Teg", startPage: 34, endPage: 34, schemaDetails: { scene: "Chapter 34 — The Bashar Teg" } },
    { id: "35", number: 35, title: "Chapter 35 — Missionaria Protectiva Primary Teaching", subtitle: "Chapter 35 — Missionaria Protectiva Primary Teaching", startPage: 35, endPage: 35, schemaDetails: { scene: "Chapter 35 — Missionaria Protectiva Primary Teaching" } },
    { id: "36", number: 36, title: "Chapter 36 — Darwi Odrade", subtitle: "Chapter 36 — Darwi Odrade", startPage: 36, endPage: 36, schemaDetails: { scene: "Chapter 36 — Darwi Odrade" } },
    { id: "37", number: 37, title: "Chapter 37 — Tylwyth Waff, Master of Masters", subtitle: "Chapter 37 — Tylwyth Waff, Master of Masters", startPage: 37, endPage: 37, schemaDetails: { scene: "Chapter 37 — Tylwyth Waff, Master of Masters" } },
    { id: "38", number: 38, title: "Chapter 38 — The Coda", subtitle: "Chapter 38 — The Coda", startPage: 38, endPage: 38, schemaDetails: { scene: "Chapter 38 — The Coda" } },
    { id: "39", number: 39, title: "Chapter 39 — Darwi Odrade", subtitle: "Chapter 39 — Darwi Odrade", startPage: 39, endPage: 39, schemaDetails: { scene: "Chapter 39 — Darwi Odrade" } },
    { id: "40", number: 40, title: "Chapter 40 — Zensunni koan", subtitle: "Chapter 40 — Zensunni koan", startPage: 40, endPage: 40, schemaDetails: { scene: "Chapter 40 — Zensunni koan" } },
    { id: "41", number: 41, title: "Chapter 41 — Zensunni Whip", subtitle: "Chapter 41 — Zensunni Whip", startPage: 41, endPage: 41, schemaDetails: { scene: "Chapter 41 — Zensunni Whip" } },
    { id: "42", number: 42, title: "Chapter 42 — The Bashar Teg", subtitle: "Chapter 42 — The Bashar Teg", startPage: 42, endPage: 42, schemaDetails: { scene: "Chapter 42 — The Bashar Teg" } },
    { id: "43", number: 43, title: "Chapter 43 — BG Advice to Postulants", subtitle: "Chapter 43 — BG Advice to Postulants", startPage: 43, endPage: 43, schemaDetails: { scene: "Chapter 43 — BG Advice to Postulants" } },
    { id: "44", number: 44, title: "Chapter 44 — Stories from Gammu", subtitle: "Chapter 44 — Stories from Gammu", startPage: 44, endPage: 44, schemaDetails: { scene: "Chapter 44 — Stories from Gammu" } },
    { id: "45", number: 45, title: "Chapter 45 — Tleilaxu Doctrine", subtitle: "Chapter 45 — Tleilaxu Doctrine", startPage: 45, endPage: 45, schemaDetails: { scene: "Chapter 45 — Tleilaxu Doctrine" } },
    { id: "46", number: 46, title: "Chapter 46 — Darwi Odrade", subtitle: "Chapter 46 — Darwi Odrade", startPage: 46, endPage: 46, schemaDetails: { scene: "Chapter 46 — Darwi Odrade" } },
    { id: "47", number: 47, title: "Chapter 47 — Darwi Odrade", subtitle: "Chapter 47 — Darwi Odrade", startPage: 47, endPage: 47, schemaDetails: { scene: "Chapter 47 — Darwi Odrade" } },
    { id: "48", number: 48, title: "Chapter 48 — Zensunni Whip", subtitle: "Chapter 48 — Zensunni Whip", startPage: 48, endPage: 48, schemaDetails: { scene: "Chapter 48 — Zensunni Whip" } }
  ],
  registers: CHAPTERHOUSE_DUNE_REGISTERS,
};


/**
 * The Urth of the New Sun (1987), Gene Wolfe.
 * Indexing: chapter.line: page_number = chapter (1-51), line_number = synthetic coordinate spread through the chapter. 
 * 306 annotations across 51 chapter units
 * (51 verbatim target phrases, 255 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const URTH_OF_THE_NEW_SUN_REGISTERS: AnalyticalRegister[] = [
  { id: "severian-and-memory", name: "Severian and Memory", category: 'Analytical Register', description: "Memoir rewritten aboard ship; recognition across time.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "torturers-and-guilds", name: "Torturers and Guilds", category: 'Analytical Register', description: "Guild past against Autarch and ambassador roles.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "urth-and-dying-sun", name: "Urth and the Dying Sun", category: 'Analytical Register', description: "Briah, Yesod, flood and Ushas renewed.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "archaic-lexicon", name: "Archaic Lexicon", category: 'Analytical Register', description: "Hierodules, hierogrammates, eidolon and translation conceit.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "religion-and-conciliator", name: "Religion and the Conciliator", category: 'Analytical Register', description: "New Sun judgment, Apu-Punchau cult and the Sleeper.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "alzabo-and-identity", name: "Alzabo and Identity", category: 'Analytical Register', description: "Eidolon Severian, doubles, Zak/Tzadkiel and cenotaph self.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "women-of-urth", name: "Women of Urth", category: 'Analytical Register', description: "Gunnie, Burgundofara, Juturna and remembered Dorcas/Thecla.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "unreliable-narration", name: "Unreliable Narration", category: 'Analytical Register', description: "Second manuscript, omissions and retrospective patterning.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const URTH_OF_THE_NEW_SUN: WorkDefinition = {
  id: "urth-of-the-new-sun",
  title: "The Urth of the New Sun",
  shortTitle: "UONS",
  author: "Gene Wolfe",
  year: 1987,
  language: 'en',
  description: "Wolfe's coda to the Book of the New Sun: Severian's voyage to Yesod in 51 Roman-numeral titled chapters.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1987 Gene Wolfe. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 51,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "UONS {page}.{line}",
  epubFilename: "urth-of-the-new-sun.epub",
  annotationsPath: "annotations/urth-of-the-new-sun",
  coverColor: "sky",
  divisions: [
    { id: "1", number: 1, title: "I · The Mainmast", subtitle: "I · The Mainmast", startPage: 1, endPage: 1, schemaDetails: { scene: "I · The Mainmast" } },
    { id: "2", number: 2, title: "II · The Fifth Sailor", subtitle: "II · The Fifth Sailor", startPage: 2, endPage: 2, schemaDetails: { scene: "II · The Fifth Sailor" } },
    { id: "3", number: 3, title: "III · The Cabin", subtitle: "III · The Cabin", startPage: 3, endPage: 3, schemaDetails: { scene: "III · The Cabin" } },
    { id: "4", number: 4, title: "IV · The Citizens of the Sails", subtitle: "IV · The Citizens of the Sails", startPage: 4, endPage: 4, schemaDetails: { scene: "IV · The Citizens of the Sails" } },
    { id: "5", number: 5, title: "V · The Hero and the Hierodules", subtitle: "V · The Hero and the Hierodules", startPage: 5, endPage: 5, schemaDetails: { scene: "V · The Hero and the Hierodules" } },
    { id: "6", number: 6, title: "VI · A Death and the Dark", subtitle: "VI · A Death and the Dark", startPage: 6, endPage: 6, schemaDetails: { scene: "VI · A Death and the Dark" } },
    { id: "7", number: 7, title: "VII · A Death in the Light", subtitle: "VII · A Death in the Light", startPage: 7, endPage: 7, schemaDetails: { scene: "VII · A Death in the Light" } },
    { id: "8", number: 8, title: "VIII · The Empty Sleeve", subtitle: "VIII · The Empty Sleeve", startPage: 8, endPage: 8, schemaDetails: { scene: "VIII · The Empty Sleeve" } },
    { id: "9", number: 9, title: "IX · The Empty Air", subtitle: "IX · The Empty Air", startPage: 9, endPage: 9, schemaDetails: { scene: "IX · The Empty Air" } },
    { id: "10", number: 10, title: "X · Interlude", subtitle: "X · Interlude", startPage: 10, endPage: 10, schemaDetails: { scene: "X · Interlude" } },
    { id: "11", number: 11, title: "XI · Skirmish", subtitle: "XI · Skirmish", startPage: 11, endPage: 11, schemaDetails: { scene: "XI · Skirmish" } },
    { id: "12", number: 12, title: "XII · The Semblance", subtitle: "XII · The Semblance", startPage: 12, endPage: 12, schemaDetails: { scene: "XII · The Semblance" } },
    { id: "13", number: 13, title: "XIII · The Battles", subtitle: "XIII · The Battles", startPage: 13, endPage: 13, schemaDetails: { scene: "XIII · The Battles" } },
    { id: "14", number: 14, title: "XIV · The End of the Universe", subtitle: "XIV · The End of the Universe", startPage: 14, endPage: 14, schemaDetails: { scene: "XIV · The End of the Universe" } },
    { id: "15", number: 15, title: "XV · Yesod", subtitle: "XV · Yesod", startPage: 15, endPage: 15, schemaDetails: { scene: "XV · Yesod" } },
    { id: "16", number: 16, title: "XVI · The Epitome", subtitle: "XVI · The Epitome", startPage: 16, endPage: 16, schemaDetails: { scene: "XVI · The Epitome" } },
    { id: "17", number: 17, title: "XVII · The Isle", subtitle: "XVII · The Isle", startPage: 17, endPage: 17, schemaDetails: { scene: "XVII · The Isle" } },
    { id: "18", number: 18, title: "XVIII · The Examination", subtitle: "XVIII · The Examination", startPage: 18, endPage: 18, schemaDetails: { scene: "XVIII · The Examination" } },
    { id: "19", number: 19, title: "XIX · Silence", subtitle: "XIX · Silence", startPage: 19, endPage: 19, schemaDetails: { scene: "XIX · Silence" } },
    { id: "20", number: 20, title: "XX · The Coiled Room", subtitle: "XX · The Coiled Room", startPage: 20, endPage: 20, schemaDetails: { scene: "XX · The Coiled Room" } },
    { id: "21", number: 21, title: "XXI · Tzadkiel", subtitle: "XXI · Tzadkiel", startPage: 21, endPage: 21, schemaDetails: { scene: "XXI · Tzadkiel" } },
    { id: "22", number: 22, title: "XXII · Descent", subtitle: "XXII · Descent", startPage: 22, endPage: 22, schemaDetails: { scene: "XXII · Descent" } },
    { id: "23", number: 23, title: "XXIII · The Ship", subtitle: "XXIII · The Ship", startPage: 23, endPage: 23, schemaDetails: { scene: "XXIII · The Ship" } },
    { id: "24", number: 24, title: "XXIV · The Captain", subtitle: "XXIV · The Captain", startPage: 24, endPage: 24, schemaDetails: { scene: "XXIV · The Captain" } },
    { id: "25", number: 25, title: "XXV · Passion and the Passageway", subtitle: "XXV · Passion and the Passageway", startPage: 25, endPage: 25, schemaDetails: { scene: "XXV · Passion and the Passageway" } },
    { id: "26", number: 26, title: "XXVI · Gunnie and Burgundofara", subtitle: "XXVI · Gunnie and Burgundofara", startPage: 26, endPage: 26, schemaDetails: { scene: "XXVI · Gunnie and Burgundofara" } },
    { id: "27", number: 27, title: "XXVII · The Return to Urth", subtitle: "XXVII · The Return to Urth", startPage: 27, endPage: 27, schemaDetails: { scene: "XXVII · The Return to Urth" } },
    { id: "28", number: 28, title: "XXVIII · The Village Beside the Stream", subtitle: "XXVIII · The Village Beside the Stream", startPage: 28, endPage: 28, schemaDetails: { scene: "XXVIII · The Village Beside the Stream" } },
    { id: "29", number: 29, title: "XXIX · Among the Villagers", subtitle: "XXIX · Among the Villagers", startPage: 29, endPage: 29, schemaDetails: { scene: "XXIX · Among the Villagers" } },
    { id: "30", number: 30, title: "XXX · Ceryx", subtitle: "XXX · Ceryx", startPage: 30, endPage: 30, schemaDetails: { scene: "XXX · Ceryx" } },
    { id: "31", number: 31, title: "XXXI · Zama", subtitle: "XXXI · Zama", startPage: 31, endPage: 31, schemaDetails: { scene: "XXXI · Zama" } },
    { id: "32", number: 32, title: "XXXII · To the Alcyone", subtitle: "XXXII · To the Alcyone", startPage: 32, endPage: 32, schemaDetails: { scene: "XXXII · To the Alcyone" } },
    { id: "33", number: 33, title: "XXXIII · Aboard the Alcyone", subtitle: "XXXIII · Aboard the Alcyone", startPage: 33, endPage: 33, schemaDetails: { scene: "XXXIII · Aboard the Alcyone" } },
    { id: "34", number: 34, title: "XXXIV · Saltus Again", subtitle: "XXXIV · Saltus Again", startPage: 34, endPage: 34, schemaDetails: { scene: "XXXIV · Saltus Again" } },
    { id: "35", number: 35, title: "XXXV · Nessus Again", subtitle: "XXXV · Nessus Again", startPage: 35, endPage: 35, schemaDetails: { scene: "XXXV · Nessus Again" } },
    { id: "36", number: 36, title: "XXXVI · The Citadel Again", subtitle: "XXXVI · The Citadel Again", startPage: 36, endPage: 36, schemaDetails: { scene: "XXXVI · The Citadel Again" } },
    { id: "37", number: 37, title: "XXXVII · The Book of the New Sun", subtitle: "XXXVII · The Book of the New Sun", startPage: 37, endPage: 37, schemaDetails: { scene: "XXXVII · The Book of the New Sun" } },
    { id: "38", number: 38, title: "XXXVIII · To the Tomb of the Monarch", subtitle: "XXXVIII · To the Tomb of the Monarch", startPage: 38, endPage: 38, schemaDetails: { scene: "XXXVIII · To the Tomb of the Monarch" } },
    { id: "39", number: 39, title: "XXXIX · The Claw of the Conciliator Again", subtitle: "XXXIX · The Claw of the Conciliator Again", startPage: 39, endPage: 39, schemaDetails: { scene: "XXXIX · The Claw of the Conciliator Again" } },
    { id: "40", number: 40, title: "XL · The Brook Beyond Briah", subtitle: "XL · The Brook Beyond Briah", startPage: 40, endPage: 40, schemaDetails: { scene: "XL · The Brook Beyond Briah" } },
    { id: "41", number: 41, title: "XLI · Severian from His Cenotaph", subtitle: "XLI · Severian from His Cenotaph", startPage: 41, endPage: 41, schemaDetails: { scene: "XLI · Severian from His Cenotaph" } },
    { id: "42", number: 42, title: "XLII · Ding, Dong, Ding!", subtitle: "XLII · Ding, Dong, Ding!", startPage: 42, endPage: 42, schemaDetails: { scene: "XLII · Ding, Dong, Ding!" } },
    { id: "43", number: 43, title: "XLIII · The Evening Tide", subtitle: "XLIII · The Evening Tide", startPage: 43, endPage: 43, schemaDetails: { scene: "XLIII · The Evening Tide" } },
    { id: "44", number: 44, title: "XLIV · The Morning Tide", subtitle: "XLIV · The Morning Tide", startPage: 44, endPage: 44, schemaDetails: { scene: "XLIV · The Morning Tide" } },
    { id: "45", number: 45, title: "XLV · The Boat", subtitle: "XLV · The Boat", startPage: 45, endPage: 45, schemaDetails: { scene: "XLV · The Boat" } },
    { id: "46", number: 46, title: "XLVI · The Runaway", subtitle: "XLVI · The Runaway", startPage: 46, endPage: 46, schemaDetails: { scene: "XLVI · The Runaway" } },
    { id: "47", number: 47, title: "XLVII · The Sunken City", subtitle: "XLVII · The Sunken City", startPage: 47, endPage: 47, schemaDetails: { scene: "XLVII · The Sunken City" } },
    { id: "48", number: 48, title: "XLVIII · Old Lands and New", subtitle: "XLVIII · Old Lands and New", startPage: 48, endPage: 48, schemaDetails: { scene: "XLVIII · Old Lands and New" } },
    { id: "49", number: 49, title: "XLIX · Apu-Punchau", subtitle: "XLIX · Apu-Punchau", startPage: 49, endPage: 49, schemaDetails: { scene: "XLIX · Apu-Punchau" } },
    { id: "50", number: 50, title: "L · Darkness in the House of Day", subtitle: "L · Darkness in the House of Day", startPage: 50, endPage: 50, schemaDetails: { scene: "L · Darkness in the House of Day" } },
    { id: "51", number: 51, title: "LI · The Urth of the New Sun", subtitle: "LI · The Urth of the New Sun", startPage: 51, endPage: 51, schemaDetails: { scene: "LI · The Urth of the New Sun" } }
  ],
  registers: URTH_OF_THE_NEW_SUN_REGISTERS,
};


/**
 * The Silmarillion (1977), J. R. R. Tolkien.
 * Indexing: chapter.line: page_number = chapter (1-28), line_number = synthetic coordinate spread through the chapter. 
 * 168 annotations across 28 chapter units
 * (28 verbatim target phrases, 140 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const THE_SILMARILLION_REGISTERS: AnalyticalRegister[] = [
  { id: "creation-music", name: "Creation & the Music", category: 'Analytical Register', description: "Ainulindalë, Ilúvatar, the Flame Imperishable, and sub-creation.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "valar-maiar", name: "Valar & Maiar", category: 'Analytical Register', description: "The powers of Arda, their provinces, counsel, and withdrawals.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "elves-exile", name: "Elves, sundering & exile", category: 'Analytical Register', description: "Awakening, summons, kindreds, kingdoms, and the Flight of the Noldor.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "feanor-oath", name: "Fëanor, Silmarils & the Oath", category: 'Analytical Register', description: "Making, possession, the Oath, and the Kinslayings.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "men-mortality", name: "Men & mortality", category: 'Analytical Register', description: "The Gift of Men, the Edain, Númenor, and the choice of the Half-elven.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "beleriand-wars", name: "Beleriand & its wars", category: 'Analytical Register', description: "Realms, sieges, and the five great battles of the First Age.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "language-names", name: "Language & names", category: 'Analytical Register', description: "Quenya and Sindarin, naming as judgment, and transmitted lore.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "doom-providence", name: "Doom & providence", category: 'Analytical Register', description: "Curses, prophecies, foresight, and the working of fate through character.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const THE_SILMARILLION: WorkDefinition = {
  id: "the-silmarillion",
  title: "The Silmarillion",
  shortTitle: "The Silmarillion",
  author: "J. R. R. Tolkien",
  year: 1977,
  language: 'en',
  description: "Tolkien's legendarium history: Ainulindalë, Valaquenta, the 24 Quenta chapters, Akallabêth and Of the Rings of Power as 28 units.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1977 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 28,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Silmarillion {page}.{line}",
  epubFilename: "the-silmarillion.epub",
  annotationsPath: "annotations/the-silmarillion",
  coverColor: "emerald",
  divisions: [
    { id: "1", number: 1, title: "Ainulindalë — The Music of the Ainur", subtitle: "Ainulindalë — The Music of the Ainur", startPage: 1, endPage: 1, schemaDetails: { scene: "Ainulindalë — The Music of the Ainur" } },
    { id: "2", number: 2, title: "Valaquenta — Account of the Valar and Maiar According to the Lore of the Eldar", subtitle: "Valaquenta — Account of the Valar and Maiar According to the Lore of the Eldar", startPage: 2, endPage: 2, schemaDetails: { scene: "Valaquenta — Account of the Valar and Maiar According to the Lore of the Eldar" } },
    { id: "3", number: 3, title: "Quenta Silmarillion · Chapter 1 — Of the Beginning of Days", subtitle: "Quenta Silmarillion · Chapter 1 — Of the Beginning of Days", startPage: 3, endPage: 3, schemaDetails: { scene: "Quenta Silmarillion · Chapter 1 — Of the Beginning of Days" } },
    { id: "4", number: 4, title: "Quenta Silmarillion · Chapter 2 — Of Aulë and Yavanna", subtitle: "Quenta Silmarillion · Chapter 2 — Of Aulë and Yavanna", startPage: 4, endPage: 4, schemaDetails: { scene: "Quenta Silmarillion · Chapter 2 — Of Aulë and Yavanna" } },
    { id: "5", number: 5, title: "Quenta Silmarillion · Chapter 3 — Of the Coming of the Elves and the Captivity of Melkor", subtitle: "Quenta Silmarillion · Chapter 3 — Of the Coming of the Elves and the Captivity of Melkor", startPage: 5, endPage: 5, schemaDetails: { scene: "Quenta Silmarillion · Chapter 3 — Of the Coming of the Elves and the Captivity of Melkor" } },
    { id: "6", number: 6, title: "Quenta Silmarillion · Chapter 4 — Of Thingol and Melian", subtitle: "Quenta Silmarillion · Chapter 4 — Of Thingol and Melian", startPage: 6, endPage: 6, schemaDetails: { scene: "Quenta Silmarillion · Chapter 4 — Of Thingol and Melian" } },
    { id: "7", number: 7, title: "Quenta Silmarillion · Chapter 5 — Of Eldamar and the Princes of the Eldalië", subtitle: "Quenta Silmarillion · Chapter 5 — Of Eldamar and the Princes of the Eldalië", startPage: 7, endPage: 7, schemaDetails: { scene: "Quenta Silmarillion · Chapter 5 — Of Eldamar and the Princes of the Eldalië" } },
    { id: "8", number: 8, title: "Quenta Silmarillion · Chapter 6 — Of Fëanor and the Unchaining of Melkor", subtitle: "Quenta Silmarillion · Chapter 6 — Of Fëanor and the Unchaining of Melkor", startPage: 8, endPage: 8, schemaDetails: { scene: "Quenta Silmarillion · Chapter 6 — Of Fëanor and the Unchaining of Melkor" } },
    { id: "9", number: 9, title: "Quenta Silmarillion · Chapter 7 — Of the Silmarils and the Unrest of the Noldor", subtitle: "Quenta Silmarillion · Chapter 7 — Of the Silmarils and the Unrest of the Noldor", startPage: 9, endPage: 9, schemaDetails: { scene: "Quenta Silmarillion · Chapter 7 — Of the Silmarils and the Unrest of the Noldor" } },
    { id: "10", number: 10, title: "Quenta Silmarillion · Chapter 8 — Of the Darkening of Valinor", subtitle: "Quenta Silmarillion · Chapter 8 — Of the Darkening of Valinor", startPage: 10, endPage: 10, schemaDetails: { scene: "Quenta Silmarillion · Chapter 8 — Of the Darkening of Valinor" } },
    { id: "11", number: 11, title: "Quenta Silmarillion · Chapter 9 — Of the Flight of the Noldor", subtitle: "Quenta Silmarillion · Chapter 9 — Of the Flight of the Noldor", startPage: 11, endPage: 11, schemaDetails: { scene: "Quenta Silmarillion · Chapter 9 — Of the Flight of the Noldor" } },
    { id: "12", number: 12, title: "Quenta Silmarillion · Chapter 10 — Of the Sindar", subtitle: "Quenta Silmarillion · Chapter 10 — Of the Sindar", startPage: 12, endPage: 12, schemaDetails: { scene: "Quenta Silmarillion · Chapter 10 — Of the Sindar" } },
    { id: "13", number: 13, title: "Quenta Silmarillion · Chapter 11 — Of the Sun and Moon and the Hiding of Valinor", subtitle: "Quenta Silmarillion · Chapter 11 — Of the Sun and Moon and the Hiding of Valinor", startPage: 13, endPage: 13, schemaDetails: { scene: "Quenta Silmarillion · Chapter 11 — Of the Sun and Moon and the Hiding of Valinor" } },
    { id: "14", number: 14, title: "Quenta Silmarillion · Chapter 12 — Of Men", subtitle: "Quenta Silmarillion · Chapter 12 — Of Men", startPage: 14, endPage: 14, schemaDetails: { scene: "Quenta Silmarillion · Chapter 12 — Of Men" } },
    { id: "15", number: 15, title: "Quenta Silmarillion · Chapter 13 — Of the Return of the Noldor", subtitle: "Quenta Silmarillion · Chapter 13 — Of the Return of the Noldor", startPage: 15, endPage: 15, schemaDetails: { scene: "Quenta Silmarillion · Chapter 13 — Of the Return of the Noldor" } },
    { id: "16", number: 16, title: "Quenta Silmarillion · Chapter 14 — Of Beleriand and Its Realms", subtitle: "Quenta Silmarillion · Chapter 14 — Of Beleriand and Its Realms", startPage: 16, endPage: 16, schemaDetails: { scene: "Quenta Silmarillion · Chapter 14 — Of Beleriand and Its Realms" } },
    { id: "17", number: 17, title: "Quenta Silmarillion · Chapter 15 — Of the Noldor in Beleriand", subtitle: "Quenta Silmarillion · Chapter 15 — Of the Noldor in Beleriand", startPage: 17, endPage: 17, schemaDetails: { scene: "Quenta Silmarillion · Chapter 15 — Of the Noldor in Beleriand" } },
    { id: "18", number: 18, title: "Quenta Silmarillion · Chapter 16 — Of Maeglin", subtitle: "Quenta Silmarillion · Chapter 16 — Of Maeglin", startPage: 18, endPage: 18, schemaDetails: { scene: "Quenta Silmarillion · Chapter 16 — Of Maeglin" } },
    { id: "19", number: 19, title: "Quenta Silmarillion · Chapter 17 — Of the Coming of Men into the West", subtitle: "Quenta Silmarillion · Chapter 17 — Of the Coming of Men into the West", startPage: 19, endPage: 19, schemaDetails: { scene: "Quenta Silmarillion · Chapter 17 — Of the Coming of Men into the West" } },
    { id: "20", number: 20, title: "Quenta Silmarillion · Chapter 18 — Of the Ruin of Beleriand and the Fall of Fingolfin", subtitle: "Quenta Silmarillion · Chapter 18 — Of the Ruin of Beleriand and the Fall of Fingolfin", startPage: 20, endPage: 20, schemaDetails: { scene: "Quenta Silmarillion · Chapter 18 — Of the Ruin of Beleriand and the Fall of Fingolfin" } },
    { id: "21", number: 21, title: "Quenta Silmarillion · Chapter 19 — Of Beren and Lúthien", subtitle: "Quenta Silmarillion · Chapter 19 — Of Beren and Lúthien", startPage: 21, endPage: 21, schemaDetails: { scene: "Quenta Silmarillion · Chapter 19 — Of Beren and Lúthien" } },
    { id: "22", number: 22, title: "Quenta Silmarillion · Chapter 20 — Of the Fifth Battle: Nirnaeth Arnoediad", subtitle: "Quenta Silmarillion · Chapter 20 — Of the Fifth Battle: Nirnaeth Arnoediad", startPage: 22, endPage: 22, schemaDetails: { scene: "Quenta Silmarillion · Chapter 20 — Of the Fifth Battle: Nirnaeth Arnoediad" } },
    { id: "23", number: 23, title: "Quenta Silmarillion · Chapter 21 — Of Túrin Turambar", subtitle: "Quenta Silmarillion · Chapter 21 — Of Túrin Turambar", startPage: 23, endPage: 23, schemaDetails: { scene: "Quenta Silmarillion · Chapter 21 — Of Túrin Turambar" } },
    { id: "24", number: 24, title: "Quenta Silmarillion · Chapter 22 — Of the Ruin of Doriath", subtitle: "Quenta Silmarillion · Chapter 22 — Of the Ruin of Doriath", startPage: 24, endPage: 24, schemaDetails: { scene: "Quenta Silmarillion · Chapter 22 — Of the Ruin of Doriath" } },
    { id: "25", number: 25, title: "Quenta Silmarillion · Chapter 23 — Of Tuor and the Fall of Gondolin", subtitle: "Quenta Silmarillion · Chapter 23 — Of Tuor and the Fall of Gondolin", startPage: 25, endPage: 25, schemaDetails: { scene: "Quenta Silmarillion · Chapter 23 — Of Tuor and the Fall of Gondolin" } },
    { id: "26", number: 26, title: "Quenta Silmarillion · Chapter 24 — Of the Voyage of Eärendil and the War of Wrath", subtitle: "Quenta Silmarillion · Chapter 24 — Of the Voyage of Eärendil and the War of Wrath", startPage: 26, endPage: 26, schemaDetails: { scene: "Quenta Silmarillion · Chapter 24 — Of the Voyage of Eärendil and the War of Wrath" } },
    { id: "27", number: 27, title: "Akallabêth — The Downfall of Númenor", subtitle: "Akallabêth — The Downfall of Númenor", startPage: 27, endPage: 27, schemaDetails: { scene: "Akallabêth — The Downfall of Númenor" } },
    { id: "28", number: 28, title: "Of the Rings of Power and the Third Age", subtitle: "Of the Rings of Power and the Third Age", startPage: 28, endPage: 28, schemaDetails: { scene: "Of the Rings of Power and the Third Age" } }
  ],
  registers: THE_SILMARILLION_REGISTERS,
};


/**
 * The Fellowship of the Ring (1954), J. R. R. Tolkien.
 * Indexing: chapter.line: page_number = chapter (1-22), line_number = synthetic coordinate spread through the chapter. 
 * 132 annotations across 22 chapter units
 * (22 verbatim target phrases, 110 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const FELLOWSHIP_OF_THE_RING_REGISTERS: AnalyticalRegister[] = [
  { id: "shire-hobbits", name: "Shire & hobbits", category: 'Analytical Register', description: "Domestic life, inheritance, gossip, food, and what is being defended.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "ring-temptation", name: "The Ring & temptation", category: 'Analytical Register', description: "The Ring's history, its offers, and refusals by the wise and the small.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "journey-landscape", name: "Journey & landscape", category: 'Analytical Register', description: "Roads, rivers, forests, weather, and country that remembers.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "ancient-world", name: "Elves, Dwarves & the ancient world", category: 'Analytical Register', description: "Rivendell, Moria, Lothlórien, ruins, and the fading Elder Days.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "shadow-enemy", name: "The Shadow & the Enemy", category: 'Analytical Register', description: "Black Riders, Orcs, spies, and Sauron's search.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "fellowship-company", name: "The Fellowship & companionship", category: 'Analytical Register', description: "The Company's forming, counsel, leadership, and breaking.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "language-song", name: "Language, song & lore", category: 'Analytical Register', description: "Tales told on the road, Elvish tongues, and memory kept in verse.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "pity-and-providence", name: "Pity, mercy & providence", category: 'Analytical Register', description: "Pity for Gollum, dreams, foresight, chance meetings, and gifts that arrive in time.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const FELLOWSHIP_OF_THE_RING: WorkDefinition = {
  id: "fellowship-of-the-ring",
  title: "The Fellowship of the Ring",
  shortTitle: "The Fellowship of the Ring",
  author: "J. R. R. Tolkien",
  year: 1954,
  language: 'en',
  description: "Tolkien's first volume: Books I-II, 22 titled chapters from the Long-expected Party to the breaking of the Fellowship.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1954 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 22,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Fellowship {page}.{line}",
  epubFilename: "fellowship-of-the-ring.epub",
  annotationsPath: "annotations/fellowship-of-the-ring",
  coverColor: "green",
  divisions: [
    { id: "1", number: 1, title: "Book I · Chapter 1 — A Long-expected Party", subtitle: "Book I · Chapter 1 — A Long-expected Party", startPage: 1, endPage: 1, schemaDetails: { scene: "Book I · Chapter 1 — A Long-expected Party" } },
    { id: "2", number: 2, title: "Book I · Chapter 2 — The Shadow of the Past", subtitle: "Book I · Chapter 2 — The Shadow of the Past", startPage: 2, endPage: 2, schemaDetails: { scene: "Book I · Chapter 2 — The Shadow of the Past" } },
    { id: "3", number: 3, title: "Book I · Chapter 3 — Three is Company", subtitle: "Book I · Chapter 3 — Three is Company", startPage: 3, endPage: 3, schemaDetails: { scene: "Book I · Chapter 3 — Three is Company" } },
    { id: "4", number: 4, title: "Book I · Chapter 4 — A Short Cut to Mushrooms", subtitle: "Book I · Chapter 4 — A Short Cut to Mushrooms", startPage: 4, endPage: 4, schemaDetails: { scene: "Book I · Chapter 4 — A Short Cut to Mushrooms" } },
    { id: "5", number: 5, title: "Book I · Chapter 5 — A Conspiracy Unmasked", subtitle: "Book I · Chapter 5 — A Conspiracy Unmasked", startPage: 5, endPage: 5, schemaDetails: { scene: "Book I · Chapter 5 — A Conspiracy Unmasked" } },
    { id: "6", number: 6, title: "Book I · Chapter 6 — The Old Forest", subtitle: "Book I · Chapter 6 — The Old Forest", startPage: 6, endPage: 6, schemaDetails: { scene: "Book I · Chapter 6 — The Old Forest" } },
    { id: "7", number: 7, title: "Book I · Chapter 7 — In the House of Tom Bombadil", subtitle: "Book I · Chapter 7 — In the House of Tom Bombadil", startPage: 7, endPage: 7, schemaDetails: { scene: "Book I · Chapter 7 — In the House of Tom Bombadil" } },
    { id: "8", number: 8, title: "Book I · Chapter 8 — Fog on the Barrow-downs", subtitle: "Book I · Chapter 8 — Fog on the Barrow-downs", startPage: 8, endPage: 8, schemaDetails: { scene: "Book I · Chapter 8 — Fog on the Barrow-downs" } },
    { id: "9", number: 9, title: "Book I · Chapter 9 — At the Sign of The Prancing Pony", subtitle: "Book I · Chapter 9 — At the Sign of The Prancing Pony", startPage: 9, endPage: 9, schemaDetails: { scene: "Book I · Chapter 9 — At the Sign of The Prancing Pony" } },
    { id: "10", number: 10, title: "Book I · Chapter 10 — Strider", subtitle: "Book I · Chapter 10 — Strider", startPage: 10, endPage: 10, schemaDetails: { scene: "Book I · Chapter 10 — Strider" } },
    { id: "11", number: 11, title: "Book I · Chapter 11 — A Knife in the Dark", subtitle: "Book I · Chapter 11 — A Knife in the Dark", startPage: 11, endPage: 11, schemaDetails: { scene: "Book I · Chapter 11 — A Knife in the Dark" } },
    { id: "12", number: 12, title: "Book I · Chapter 12 — Flight to the Ford", subtitle: "Book I · Chapter 12 — Flight to the Ford", startPage: 12, endPage: 12, schemaDetails: { scene: "Book I · Chapter 12 — Flight to the Ford" } },
    { id: "13", number: 13, title: "Book II · Chapter 1 — Many Meetings", subtitle: "Book II · Chapter 1 — Many Meetings", startPage: 13, endPage: 13, schemaDetails: { scene: "Book II · Chapter 1 — Many Meetings" } },
    { id: "14", number: 14, title: "Book II · Chapter 2 — The Council of Elrond", subtitle: "Book II · Chapter 2 — The Council of Elrond", startPage: 14, endPage: 14, schemaDetails: { scene: "Book II · Chapter 2 — The Council of Elrond" } },
    { id: "15", number: 15, title: "Book II · Chapter 3 — The Ring Goes South", subtitle: "Book II · Chapter 3 — The Ring Goes South", startPage: 15, endPage: 15, schemaDetails: { scene: "Book II · Chapter 3 — The Ring Goes South" } },
    { id: "16", number: 16, title: "Book II · Chapter 4 — A Journey in the Dark", subtitle: "Book II · Chapter 4 — A Journey in the Dark", startPage: 16, endPage: 16, schemaDetails: { scene: "Book II · Chapter 4 — A Journey in the Dark" } },
    { id: "17", number: 17, title: "Book II · Chapter 5 — The Bridge of Khazad-dûm", subtitle: "Book II · Chapter 5 — The Bridge of Khazad-dûm", startPage: 17, endPage: 17, schemaDetails: { scene: "Book II · Chapter 5 — The Bridge of Khazad-dûm" } },
    { id: "18", number: 18, title: "Book II · Chapter 6 — Lothlórien", subtitle: "Book II · Chapter 6 — Lothlórien", startPage: 18, endPage: 18, schemaDetails: { scene: "Book II · Chapter 6 — Lothlórien" } },
    { id: "19", number: 19, title: "Book II · Chapter 7 — The Mirror of Galadriel", subtitle: "Book II · Chapter 7 — The Mirror of Galadriel", startPage: 19, endPage: 19, schemaDetails: { scene: "Book II · Chapter 7 — The Mirror of Galadriel" } },
    { id: "20", number: 20, title: "Book II · Chapter 8 — Farewell to Lórien", subtitle: "Book II · Chapter 8 — Farewell to Lórien", startPage: 20, endPage: 20, schemaDetails: { scene: "Book II · Chapter 8 — Farewell to Lórien" } },
    { id: "21", number: 21, title: "Book II · Chapter 9 — The Great River", subtitle: "Book II · Chapter 9 — The Great River", startPage: 21, endPage: 21, schemaDetails: { scene: "Book II · Chapter 9 — The Great River" } },
    { id: "22", number: 22, title: "Book II · Chapter 10 — The Breaking of the Fellowship", subtitle: "Book II · Chapter 10 — The Breaking of the Fellowship", startPage: 22, endPage: 22, schemaDetails: { scene: "Book II · Chapter 10 — The Breaking of the Fellowship" } }
  ],
  registers: FELLOWSHIP_OF_THE_RING_REGISTERS,
};


/**
 * The Two Towers (1954), J. R. R. Tolkien.
 * Indexing: chapter.line: page_number = chapter (1-21), line_number = synthetic coordinate spread through the chapter. 
 * 126 annotations across 21 chapter units
 * (21 verbatim target phrases, 105 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const THE_TWO_TOWERS_REGISTERS: AnalyticalRegister[] = [
  { id: "rohan", name: "Rohan & the horse-lords", category: 'Analytical Register', description: "Théoden, Éomer, Éowyn, Meduseld, and the muster of the Rohirrim.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "ents-and-isengard", name: "Ents, Fangorn & Isengard", category: 'Analytical Register', description: "Treebeard, the Entmoot, Saruman the fallen wizard, his voice, industry, and ruin.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "gollum", name: "Gollum & Sméagol", category: 'Analytical Register', description: "The guide, the oath, the split soul, and the betrayal at Cirith Ungol.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "war-and-kingship", name: "War, strategy & kingship", category: 'Analytical Register', description: "Pursuit, siege, ambush, Aragorn claim, Théoden healing, Faramir, and Gondor decline.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "journey-landscape", name: "Journey, landscape & lore", category: 'Analytical Register', description: "Plains, marshes, Ithilien, the stairs of Cirith Ungol, Entish and tale-telling.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "shadow-enemy", name: "The Shadow & the Enemy", category: 'Analytical Register', description: "Uruk-hai, Nazgûl, palantír, Minas Morgul, and Shelob.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "companionship-and-pity", name: "Companionship, pity & providence", category: 'Analytical Register', description: "The Three Hunters, the hobbit growth, Sam loyalty, mercy offered and refused.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "ring-temptation", name: "The Ring & temptation", category: 'Analytical Register', description: "Pippin and the stone, Faramir refusal, Sam vision.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const THE_TWO_TOWERS: WorkDefinition = {
  id: "the-two-towers",
  title: "The Two Towers",
  shortTitle: "The Two Towers",
  author: "J. R. R. Tolkien",
  year: 1954,
  language: 'en',
  description: "Tolkien's second volume: Books III-IV, 21 titled chapters from Boromir's departure to Shelob's lair.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1954 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 21,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Two Towers {page}.{line}",
  epubFilename: "the-two-towers.epub",
  annotationsPath: "annotations/the-two-towers",
  coverColor: "stone",
  divisions: [
    { id: "1", number: 1, title: "Book III · Chapter 1 — The Departure of Boromir", subtitle: "Book III · Chapter 1 — The Departure of Boromir", startPage: 1, endPage: 1, schemaDetails: { scene: "Book III · Chapter 1 — The Departure of Boromir" } },
    { id: "2", number: 2, title: "Book III · Chapter 2 — The Riders of Rohan", subtitle: "Book III · Chapter 2 — The Riders of Rohan", startPage: 2, endPage: 2, schemaDetails: { scene: "Book III · Chapter 2 — The Riders of Rohan" } },
    { id: "3", number: 3, title: "Book III · Chapter 3 — The Uruk-hai", subtitle: "Book III · Chapter 3 — The Uruk-hai", startPage: 3, endPage: 3, schemaDetails: { scene: "Book III · Chapter 3 — The Uruk-hai" } },
    { id: "4", number: 4, title: "Book III · Chapter 4 — Treebeard", subtitle: "Book III · Chapter 4 — Treebeard", startPage: 4, endPage: 4, schemaDetails: { scene: "Book III · Chapter 4 — Treebeard" } },
    { id: "5", number: 5, title: "Book III · Chapter 5 — The White Rider", subtitle: "Book III · Chapter 5 — The White Rider", startPage: 5, endPage: 5, schemaDetails: { scene: "Book III · Chapter 5 — The White Rider" } },
    { id: "6", number: 6, title: "Book III · Chapter 6 — The King of the Golden Hall", subtitle: "Book III · Chapter 6 — The King of the Golden Hall", startPage: 6, endPage: 6, schemaDetails: { scene: "Book III · Chapter 6 — The King of the Golden Hall" } },
    { id: "7", number: 7, title: "Book III · Chapter 7 — Helm's Deep", subtitle: "Book III · Chapter 7 — Helm's Deep", startPage: 7, endPage: 7, schemaDetails: { scene: "Book III · Chapter 7 — Helm's Deep" } },
    { id: "8", number: 8, title: "Book III · Chapter 8 — The Road to Isengard", subtitle: "Book III · Chapter 8 — The Road to Isengard", startPage: 8, endPage: 8, schemaDetails: { scene: "Book III · Chapter 8 — The Road to Isengard" } },
    { id: "9", number: 9, title: "Book III · Chapter 9 — Flotsam and Jetsam", subtitle: "Book III · Chapter 9 — Flotsam and Jetsam", startPage: 9, endPage: 9, schemaDetails: { scene: "Book III · Chapter 9 — Flotsam and Jetsam" } },
    { id: "10", number: 10, title: "Book III · Chapter 10 — The Voice of Saruman", subtitle: "Book III · Chapter 10 — The Voice of Saruman", startPage: 10, endPage: 10, schemaDetails: { scene: "Book III · Chapter 10 — The Voice of Saruman" } },
    { id: "11", number: 11, title: "Book III · Chapter 11 — The Palantír", subtitle: "Book III · Chapter 11 — The Palantír", startPage: 11, endPage: 11, schemaDetails: { scene: "Book III · Chapter 11 — The Palantír" } },
    { id: "12", number: 12, title: "Book IV · Chapter 1 — The Taming of Sméagol", subtitle: "Book IV · Chapter 1 — The Taming of Sméagol", startPage: 12, endPage: 12, schemaDetails: { scene: "Book IV · Chapter 1 — The Taming of Sméagol" } },
    { id: "13", number: 13, title: "Book IV · Chapter 2 — The Passage of the Marshes", subtitle: "Book IV · Chapter 2 — The Passage of the Marshes", startPage: 13, endPage: 13, schemaDetails: { scene: "Book IV · Chapter 2 — The Passage of the Marshes" } },
    { id: "14", number: 14, title: "Book IV · Chapter 3 — The Black Gate is Closed", subtitle: "Book IV · Chapter 3 — The Black Gate is Closed", startPage: 14, endPage: 14, schemaDetails: { scene: "Book IV · Chapter 3 — The Black Gate is Closed" } },
    { id: "15", number: 15, title: "Book IV · Chapter 4 — Of Herbs and Stewed Rabbit", subtitle: "Book IV · Chapter 4 — Of Herbs and Stewed Rabbit", startPage: 15, endPage: 15, schemaDetails: { scene: "Book IV · Chapter 4 — Of Herbs and Stewed Rabbit" } },
    { id: "16", number: 16, title: "Book IV · Chapter 5 — The Window on the West", subtitle: "Book IV · Chapter 5 — The Window on the West", startPage: 16, endPage: 16, schemaDetails: { scene: "Book IV · Chapter 5 — The Window on the West" } },
    { id: "17", number: 17, title: "Book IV · Chapter 6 — The Forbidden Pool", subtitle: "Book IV · Chapter 6 — The Forbidden Pool", startPage: 17, endPage: 17, schemaDetails: { scene: "Book IV · Chapter 6 — The Forbidden Pool" } },
    { id: "18", number: 18, title: "Book IV · Chapter 7 — Journey to the Cross-roads", subtitle: "Book IV · Chapter 7 — Journey to the Cross-roads", startPage: 18, endPage: 18, schemaDetails: { scene: "Book IV · Chapter 7 — Journey to the Cross-roads" } },
    { id: "19", number: 19, title: "Book IV · Chapter 8 — The Stairs of Cirith Ungol", subtitle: "Book IV · Chapter 8 — The Stairs of Cirith Ungol", startPage: 19, endPage: 19, schemaDetails: { scene: "Book IV · Chapter 8 — The Stairs of Cirith Ungol" } },
    { id: "20", number: 20, title: "Book IV · Chapter 9 — Shelob's Lair", subtitle: "Book IV · Chapter 9 — Shelob's Lair", startPage: 20, endPage: 20, schemaDetails: { scene: "Book IV · Chapter 9 — Shelob's Lair" } },
    { id: "21", number: 21, title: "Book IV · Chapter 10 — The Choices of Master Samwise", subtitle: "Book IV · Chapter 10 — The Choices of Master Samwise", startPage: 21, endPage: 21, schemaDetails: { scene: "Book IV · Chapter 10 — The Choices of Master Samwise" } }
  ],
  registers: THE_TWO_TOWERS_REGISTERS,
};


/**
 * The Return of the King (1955), J. R. R. Tolkien.
 * Indexing: chapter.line: page_number = chapter (1-19), line_number = synthetic coordinate spread through the chapter. 
 * 114 annotations across 19 chapter units
 * (19 verbatim target phrases, 95 topic anchors).
 * In copyright: no canonical EPUB and no checksum pin; reader-supplied file only, never hash-refused.
 */
export const RETURN_OF_THE_KING_REGISTERS: AnalyticalRegister[] = [
  { id: "gondor", name: "Gondor, Denethor & the Stewards", category: 'Analytical Register', description: "Minas Tirith, the Stewards' pride and fall, Faramir and Éowyn.", color: "yellow", badgeClass: "bg-yellow-950/60 text-yellow-300 border-yellow-500/40", icon: "Globe" },
  { id: "kingship", name: "Kingship & the return", category: 'Analytical Register', description: "Aragorn's claim, healing hands, coronation, and the White Tree.", color: "indigo", badgeClass: "bg-indigo-950/60 text-indigo-300 border-indigo-500/40", icon: "Sword" },
  { id: "war", name: "War & strategy", category: 'Analytical Register', description: "Siege, Pelennor, the feint at the Black Gate, and the musters.", color: "emerald", badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/40", icon: "Gem" },
  { id: "rohan", name: "Rohan & the horse-lords", category: 'Analytical Register', description: "Théoden's last ride, Éowyn, Éomer, and the Rohirrim.", color: "cyan", badgeClass: "bg-cyan-950/60 text-cyan-300 border-cyan-500/40", icon: "Mountain" },
  { id: "shadow", name: "The Shadow & the Enemy", category: 'Analytical Register', description: "Nazgûl, palantír-despair, Orcs, and Mordor's waste.", color: "rose", badgeClass: "bg-rose-950/60 text-rose-300 border-rose-500/40", icon: "Crown" },
  { id: "companionship", name: "Companionship & loyalty", category: 'Analytical Register', description: "Sam and Frodo, the hobbits' service, and rescue by friendship.", color: "red", badgeClass: "bg-red-950/60 text-red-300 border-red-500/40", icon: "BookOpen" },
  { id: "ring", name: "The Ring & its cost", category: 'Analytical Register', description: "Frodo's claim, Sam's refusal, wounds that do not heal.", color: "amber", badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/40", icon: "Sparkles" },
  { id: "doom", name: "Doom, pity & providence", category: 'Analytical Register', description: "Prophecies fulfilled, pity's chain, signs, and departures.", color: "sky", badgeClass: "bg-sky-950/60 text-sky-300 border-sky-500/40", icon: "Sun" }
];

export const RETURN_OF_THE_KING: WorkDefinition = {
  id: "return-of-the-king",
  title: "The Return of the King",
  shortTitle: "The Return of the King",
  author: "J. R. R. Tolkien",
  year: 1955,
  language: 'en',
  description: "Tolkien's third volume: Books V-VI, 19 titled chapters from Minas Tirith to the Grey Havens.",
  isPublicDomain: false,
  copyrightNotice: "Copyright © 1955 J. R. R. Tolkien. Scholarly annotations distributed under CC BY-SA 4.0. Source EPUB must be supplied locally by the reader; no canonical edition or checksum pin is registered, so any supplied file loads without a hash refusal.",
  totalPages: 19,
  startPage: 1,
  divisionType: "chapter",
  citationFormat: "Return of the King {page}.{line}",
  epubFilename: "return-of-the-king.epub",
  annotationsPath: "annotations/return-of-the-king",
  coverColor: "amber",
  divisions: [
    { id: "1", number: 1, title: "Book V · Chapter 1 — Minas Tirith", subtitle: "Book V · Chapter 1 — Minas Tirith", startPage: 1, endPage: 1, schemaDetails: { scene: "Book V · Chapter 1 — Minas Tirith" } },
    { id: "2", number: 2, title: "Book V · Chapter 2 — The Passing of the Grey Company", subtitle: "Book V · Chapter 2 — The Passing of the Grey Company", startPage: 2, endPage: 2, schemaDetails: { scene: "Book V · Chapter 2 — The Passing of the Grey Company" } },
    { id: "3", number: 3, title: "Book V · Chapter 3 — The Muster of Rohan", subtitle: "Book V · Chapter 3 — The Muster of Rohan", startPage: 3, endPage: 3, schemaDetails: { scene: "Book V · Chapter 3 — The Muster of Rohan" } },
    { id: "4", number: 4, title: "Book V · Chapter 4 — The Siege of Gondor", subtitle: "Book V · Chapter 4 — The Siege of Gondor", startPage: 4, endPage: 4, schemaDetails: { scene: "Book V · Chapter 4 — The Siege of Gondor" } },
    { id: "5", number: 5, title: "Book V · Chapter 5 — The Ride of the Rohirrim", subtitle: "Book V · Chapter 5 — The Ride of the Rohirrim", startPage: 5, endPage: 5, schemaDetails: { scene: "Book V · Chapter 5 — The Ride of the Rohirrim" } },
    { id: "6", number: 6, title: "Book V · Chapter 6 — The Battle of the Pelennor Fields", subtitle: "Book V · Chapter 6 — The Battle of the Pelennor Fields", startPage: 6, endPage: 6, schemaDetails: { scene: "Book V · Chapter 6 — The Battle of the Pelennor Fields" } },
    { id: "7", number: 7, title: "Book V · Chapter 7 — The Pyre of Denethor", subtitle: "Book V · Chapter 7 — The Pyre of Denethor", startPage: 7, endPage: 7, schemaDetails: { scene: "Book V · Chapter 7 — The Pyre of Denethor" } },
    { id: "8", number: 8, title: "Book V · Chapter 8 — The Houses of Healing", subtitle: "Book V · Chapter 8 — The Houses of Healing", startPage: 8, endPage: 8, schemaDetails: { scene: "Book V · Chapter 8 — The Houses of Healing" } },
    { id: "9", number: 9, title: "Book V · Chapter 9 — The Last Debate", subtitle: "Book V · Chapter 9 — The Last Debate", startPage: 9, endPage: 9, schemaDetails: { scene: "Book V · Chapter 9 — The Last Debate" } },
    { id: "10", number: 10, title: "Book V · Chapter 10 — The Black Gate Opens", subtitle: "Book V · Chapter 10 — The Black Gate Opens", startPage: 10, endPage: 10, schemaDetails: { scene: "Book V · Chapter 10 — The Black Gate Opens" } },
    { id: "11", number: 11, title: "Book VI · Chapter 1 — The Tower of Cirith Ungol", subtitle: "Book VI · Chapter 1 — The Tower of Cirith Ungol", startPage: 11, endPage: 11, schemaDetails: { scene: "Book VI · Chapter 1 — The Tower of Cirith Ungol" } },
    { id: "12", number: 12, title: "Book VI · Chapter 2 — The Land of Shadow", subtitle: "Book VI · Chapter 2 — The Land of Shadow", startPage: 12, endPage: 12, schemaDetails: { scene: "Book VI · Chapter 2 — The Land of Shadow" } },
    { id: "13", number: 13, title: "Book VI · Chapter 3 — Mount Doom", subtitle: "Book VI · Chapter 3 — Mount Doom", startPage: 13, endPage: 13, schemaDetails: { scene: "Book VI · Chapter 3 — Mount Doom" } },
    { id: "14", number: 14, title: "Book VI · Chapter 4 — The Field of Cormallen", subtitle: "Book VI · Chapter 4 — The Field of Cormallen", startPage: 14, endPage: 14, schemaDetails: { scene: "Book VI · Chapter 4 — The Field of Cormallen" } },
    { id: "15", number: 15, title: "Book VI · Chapter 5 — The Steward and the King", subtitle: "Book VI · Chapter 5 — The Steward and the King", startPage: 15, endPage: 15, schemaDetails: { scene: "Book VI · Chapter 5 — The Steward and the King" } },
    { id: "16", number: 16, title: "Book VI · Chapter 6 — Many Partings", subtitle: "Book VI · Chapter 6 — Many Partings", startPage: 16, endPage: 16, schemaDetails: { scene: "Book VI · Chapter 6 — Many Partings" } },
    { id: "17", number: 17, title: "Book VI · Chapter 7 — Homeward Bound", subtitle: "Book VI · Chapter 7 — Homeward Bound", startPage: 17, endPage: 17, schemaDetails: { scene: "Book VI · Chapter 7 — Homeward Bound" } },
    { id: "18", number: 18, title: "Book VI · Chapter 8 — The Scouring of the Shire", subtitle: "Book VI · Chapter 8 — The Scouring of the Shire", startPage: 18, endPage: 18, schemaDetails: { scene: "Book VI · Chapter 8 — The Scouring of the Shire" } },
    { id: "19", number: 19, title: "Book VI · Chapter 9 — The Grey Havens", subtitle: "Book VI · Chapter 9 — The Grey Havens", startPage: 19, endPage: 19, schemaDetails: { scene: "Book VI · Chapter 9 — The Grey Havens" } }
  ],
  registers: RETURN_OF_THE_KING_REGISTERS,
};

/**
 * Universal Library Catalog
 */
const LIBRARY_WORKS: Map<string, WorkDefinition> = new Map([
  [FINNEGANS_WAKE.id, FINNEGANS_WAKE],
  ['finneganswake', FINNEGANS_WAKE],
  ['finnegans-wake', FINNEGANS_WAKE],
  ['fw', FINNEGANS_WAKE],
  [ULYSSES.id, ULYSSES],
  ['ulysses', ULYSSES],
  ['u', ULYSSES],
  [NEUROMANCER.id, NEUROMANCER],
  ['neuromancer', NEUROMANCER],
  ['nm', NEUROMANCER],
  [INFERNO.id, INFERNO],
  ['inferno', INFERNO],
  [COUNT_ZERO.id, COUNT_ZERO],
  ['count-zero', COUNT_ZERO],
  ['countzero', COUNT_ZERO],
  ['cz', COUNT_ZERO],
  [MONA_LISA_OVERDRIVE.id, MONA_LISA_OVERDRIVE],
  ['mona-lisa-overdrive', MONA_LISA_OVERDRIVE],
  ['monalisaoverdrive', MONA_LISA_OVERDRIVE],
  ['mlo', MONA_LISA_OVERDRIVE],
  [PURGATORIO.id, PURGATORIO],
  ["purgatorio", PURGATORIO],
  [PARADISO.id, PARADISO],
  ["paradiso", PARADISO],
  [VIRTUAL_LIGHT.id, VIRTUAL_LIGHT],
  ["virtual-light", VIRTUAL_LIGHT],
  [IDORU.id, IDORU],
  ["idoru", IDORU],
  [ALL_TOMORROWS_PARTIES.id, ALL_TOMORROWS_PARTIES],
  ["all-tomorrows-parties", ALL_TOMORROWS_PARTIES],
  [ODYSSEY.id, ODYSSEY],
  ["odyssey", ODYSSEY],
  [MOBY_DICK.id, MOBY_DICK],
  ["moby-dick", MOBY_DICK],
  [WASTE_LAND.id, WASTE_LAND],
  ["waste-land", WASTE_LAND],
  [GRAVITYS_RAINBOW.id, GRAVITYS_RAINBOW],
  ["gravitys-rainbow", GRAVITYS_RAINBOW],
  [INFINITE_JEST.id, INFINITE_JEST],
  ["infinite-jest", INFINITE_JEST],
  [PALE_FIRE.id, PALE_FIRE],
  ["pale-fire", PALE_FIRE],
  [HOUSE_OF_LEAVES.id, HOUSE_OF_LEAVES],
  ["house-of-leaves", HOUSE_OF_LEAVES],
  [DUNE.id, DUNE],
  ["dune", DUNE],
  [SHADOW_OF_THE_TORTURER.id, SHADOW_OF_THE_TORTURER],
  ["shadow-of-the-torturer", SHADOW_OF_THE_TORTURER],
  [CLAW_OF_THE_CONCILIATOR.id, CLAW_OF_THE_CONCILIATOR],
  ["claw-of-the-conciliator", CLAW_OF_THE_CONCILIATOR],
  [SWORD_OF_THE_LICTOR.id, SWORD_OF_THE_LICTOR],
  ["sword-of-the-lictor", SWORD_OF_THE_LICTOR],
  [CITADEL_OF_THE_AUTARCH.id, CITADEL_OF_THE_AUTARCH],
  ["citadel-of-the-autarch", CITADEL_OF_THE_AUTARCH],
  [CANTICLE_FOR_LEIBOWITZ.id, CANTICLE_FOR_LEIBOWITZ],
  ["canticle-for-leibowitz", CANTICLE_FOR_LEIBOWITZ],
  [ILIAD.id, ILIAD],
  ["iliad", ILIAD],
  [AENEID.id, AENEID],
  ["aeneid", AENEID],
  [DON_QUIXOTE.id, DON_QUIXOTE],
  ["don-quixote", DON_QUIXOTE],
  [TRISTRAM_SHANDY.id, TRISTRAM_SHANDY],
  ["tristram-shandy", TRISTRAM_SHANDY],
  [TWENTY_SIX_SIXTY_SIX.id, TWENTY_SIX_SIXTY_SIX],
  ["2666", TWENTY_SIX_SIXTY_SIX],
  [UNDERWORLD.id, UNDERWORLD],
  ["underworld", UNDERWORLD],
  [THE_RECOGNITIONS.id, THE_RECOGNITIONS],
  ["the-recognitions", THE_RECOGNITIONS],
  [ADA.id, ADA],
  ["ada", ADA],
  [PATTERN_RECOGNITION.id, PATTERN_RECOGNITION],
  ["pattern-recognition", PATTERN_RECOGNITION],
  [SPOOK_COUNTRY.id, SPOOK_COUNTRY],
  ["spook-country", SPOOK_COUNTRY],
  [ZERO_HISTORY.id, ZERO_HISTORY],
  ["zero-history", ZERO_HISTORY],
  [DUNE_MESSIAH.id, DUNE_MESSIAH],
  ["dune-messiah", DUNE_MESSIAH],
  [CHILDREN_OF_DUNE.id, CHILDREN_OF_DUNE],
  ["children-of-dune", CHILDREN_OF_DUNE],
  [GOD_EMPEROR_OF_DUNE.id, GOD_EMPEROR_OF_DUNE],
  ["god-emperor-of-dune", GOD_EMPEROR_OF_DUNE],
  [HERETICS_OF_DUNE.id, HERETICS_OF_DUNE],
  ["heretics-of-dune", HERETICS_OF_DUNE],
  [CHAPTERHOUSE_DUNE.id, CHAPTERHOUSE_DUNE],
  ["chapterhouse-dune", CHAPTERHOUSE_DUNE],
  [URTH_OF_THE_NEW_SUN.id, URTH_OF_THE_NEW_SUN],
  ["urth-of-the-new-sun", URTH_OF_THE_NEW_SUN],
  [THE_SILMARILLION.id, THE_SILMARILLION],
  ["the-silmarillion", THE_SILMARILLION],
  [FELLOWSHIP_OF_THE_RING.id, FELLOWSHIP_OF_THE_RING],
  ["fellowship-of-the-ring", FELLOWSHIP_OF_THE_RING],
  [THE_TWO_TOWERS.id, THE_TWO_TOWERS],
  ["the-two-towers", THE_TWO_TOWERS],
  [RETURN_OF_THE_KING.id, RETURN_OF_THE_KING],
  ["return-of-the-king", RETURN_OF_THE_KING],
]);

/**
 * Retrieve a work by its unique identifier.
 * Defaults to Finnegans Wake if work not found or omitted.
 */
export function getWork(id?: string): WorkDefinition {
  if (!id) return FINNEGANS_WAKE;
  const cleanId = id.toLowerCase().trim();
  const match = LIBRARY_WORKS.get(cleanId) || LIBRARY_WORKS.get(cleanId.replace(/[-_\s]/g, ''));
  return match || FINNEGANS_WAKE;
}

/**
 * Retrieve all registered works in the library.
 */
export function getAllWorks(): WorkDefinition[] {
  return [FINNEGANS_WAKE, ULYSSES, NEUROMANCER, INFERNO, COUNT_ZERO, MONA_LISA_OVERDRIVE, PURGATORIO, PARADISO, VIRTUAL_LIGHT, IDORU, ALL_TOMORROWS_PARTIES, ODYSSEY, MOBY_DICK, WASTE_LAND, GRAVITYS_RAINBOW, INFINITE_JEST, PALE_FIRE, HOUSE_OF_LEAVES, DUNE, SHADOW_OF_THE_TORTURER, CLAW_OF_THE_CONCILIATOR, SWORD_OF_THE_LICTOR, CITADEL_OF_THE_AUTARCH, CANTICLE_FOR_LEIBOWITZ, ILIAD, AENEID, DON_QUIXOTE, TRISTRAM_SHANDY, TWENTY_SIX_SIXTY_SIX, UNDERWORLD, THE_RECOGNITIONS, ADA, PATTERN_RECOGNITION, SPOOK_COUNTRY, ZERO_HISTORY, DUNE_MESSIAH, CHILDREN_OF_DUNE, GOD_EMPEROR_OF_DUNE, HERETICS_OF_DUNE, CHAPTERHOUSE_DUNE, URTH_OF_THE_NEW_SUN, THE_SILMARILLION, FELLOWSHIP_OF_THE_RING, THE_TWO_TOWERS, RETURN_OF_THE_KING];
}

/**
 * Register a new work into the universal library catalog at runtime.
 */
export function registerWork(work: WorkDefinition): void {
  LIBRARY_WORKS.set(work.id.toLowerCase().trim(), work);
}

/**
 * Look up division/chapter metadata for a given page number in a work.
 */
export function getWorkDivision(work: WorkDefinition, page: number): DivisionInfo {
  const match = work.divisions.find((d) => page >= d.startPage && page <= d.endPage);
  if (match) return match;
  return work.divisions[0];
}

/**
 * Factory helper to construct a fully validated WorkDefinition with sensible defaults.
 */
export function createWork(
  definition: Partial<WorkDefinition> & Pick<WorkDefinition, 'id' | 'title' | 'author' | 'totalPages' | 'divisions'>
): WorkDefinition {
  const id = definition.id.toLowerCase().trim();
  const shortTitle = definition.shortTitle || definition.title.slice(0, 4).toUpperCase();
  const defaults: Omit<WorkDefinition, 'id' | 'title' | 'author' | 'totalPages' | 'divisions'> = {
    shortTitle,
    year: new Date().getFullYear(),
    language: 'en',
    description: `Scholarly digital edition of ${definition.title}`,
    isPublicDomain: true,
    copyrightNotice: 'Scholarly annotations distributed under CC BY-SA 4.0.',
    startPage: 1,
    divisionType: 'chapter',
    registers: FINNEGANS_WAKE_REGISTERS,
    citationFormat: `${shortTitle} {page}.{line}`,
    annotationsPath: `annotations/${id}`,
    coverColor: 'indigo',
  };

  return {
    ...defaults,
    ...definition,
    id,
  };
}


/**
 * Determine the canonical filesystem annotation JSON path for a given page in a work.
 */
export function getPageFilePath(page: number, work?: WorkDefinition): string {
  const currentWork = work || getWork('finnegans-wake');
  const padPage = String(page).padStart(3, '0');
  const normId = (currentWork.id || '').replace(/[-_\s]/g, '').toLowerCase();

  if (normId === 'finneganswake' || normId === 'fw') {
    const div = getWorkDivision(currentWork, page);
    const parts = String(div.id).split('.');
    const book = parts[0] || '1';
    const chapter = parts[1] || '1';
    return `annotations/finneganswake/book_${book}/chapter_${chapter}/page_${padPage}.json`;
  }

  if (normId === 'neuromancer' || normId === 'nm') {
    const div = getWorkDivision(currentWork, page);
    const chNum = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 1;
    let partNum = 1;
    if (chNum >= 3 && chNum <= 7) partNum = 2;
    else if (chNum >= 8 && chNum <= 12) partNum = 3;
    else if (chNum >= 13) partNum = 4;
    return `annotations/neuromancer/part_${String(partNum).padStart(2, '0')}/chapter_${String(chNum).padStart(2, '0')}/page_${padPage}.json`;
  }

  if (normId === 'ulysses' || normId === 'u') {
    const div = getWorkDivision(currentWork, page);
    const ep = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 1;
    const part = ep >= 16 ? 3 : ep >= 4 ? 2 : 1;
    return `annotations/ulysses/part_${part}/episode_${String(ep).padStart(2, '0')}/page_${padPage}.json`;
  }

  // Ada / The Recognitions: part_XX/chapter_YY dirs, page_number is the
  // global unit (Ada parts 43/11/8/1/6; Recognitions parts 7/9/5+epilogue).
  if (currentWork.id === 'ada' || currentWork.id === 'the-recognitions') {
    const partSizes = currentWork.id === 'ada' ? [43, 11, 8, 1, 6] : [7, 9, 6];
    let rest = page;
    for (let p = 0; p < partSizes.length; p++) {
      if (rest <= partSizes[p]) {
        return `${currentWork.annotationsPath}/part_${String(p + 1).padStart(2, '0')}/chapter_${String(rest).padStart(2, '0')}/page_${padPage}.json`;
      }
      rest -= partSizes[p];
    }
  }

  // Unit-directory naming per work: canto_XX, chapter_XX (chapter_XXX for
  // Moby-Dick units 0-136 and for Don Quixote / Tristram Shandy groups),
  // book_XX, section_X (Waste Land) / section_XXX
  // (Infinite Jest), episode_XX, note_XXX (Pale Fire).
  const div = getWorkDivision(currentWork, page);
  const basePath = currentWork.annotationsPath || `annotations/${currentWork.id}`;
  const divName = currentWork.divisionType || 'section';
  const pad = currentWork.id === 'waste-land' ? 1 : ['moby-dick', 'infinite-jest', 'pale-fire', 'don-quixote', 'tristram-shandy'].includes(currentWork.id) ? 3 : 2;
  const divDir = currentWork.divisionType === 'chapter-group' ? 'chapter' : divName;
  const divNum = typeof div.number === 'number' ? String(div.number).padStart(pad, '0') : String(div.number);

  return `${basePath}/${divDir}_${divNum}/page_${padPage}.json`;
}

/**
 * Detailed book, chapter, or division metadata for a given page in any registered work.
 */
export function getBookAndChapterInfo(
  page: number,
  workId: string = 'finnegans-wake'
): {
  book: number;
  chapter: number;
  bookRoman: string;
  chapterTitle: string;
  subtitle?: string;
  schemaDetails?: Record<string, string | undefined>;
} {
  const work = getWork(workId);
  const normId = (work.id || '').replace(/[-_\s]/g, '').toLowerCase();

  if (normId === 'neuromancer' || normId === 'nm') {
    const div = getWorkDivision(work, page);
    const chNum = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 1;
    let partNum = 1;
    if (chNum >= 3 && chNum <= 7) partNum = 2;
    else if (chNum >= 8 && chNum <= 12) partNum = 3;
    else if (chNum >= 13) partNum = 4;
    const romans = ['I', 'II', 'III', 'IV'];

    return {
      book: partNum,
      chapter: chNum,
      bookRoman: romans[partNum - 1] || 'I',
      chapterTitle: div.title,
      subtitle: div.subtitle,
      schemaDetails: div.schemaDetails,
    };
  }

  if (normId === 'inferno' || normId === 'inf') {
    // page = canto number (see INFERNO indexing design)
    const div = getWorkDivision(work, page);
    const cantoNum = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 1;
    return {
      book: 1,
      chapter: cantoNum,
      bookRoman: 'I',
      chapterTitle: div.title,
      subtitle: div.subtitle,
      schemaDetails: div.schemaDetails,
    };
  }

  if (normId === 'countzero' || normId === 'cz' || normId === 'monalisaoverdrive' || normId === 'mlo') {
    // page = chapter number (chapter-unit indexing, as Inferno's canto)
    const div = getWorkDivision(work, page);
    const chNum = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 1;
    return {
      book: 1,
      chapter: chNum,
      bookRoman: 'I',
      chapterTitle: div.title,
      subtitle: div.subtitle,
      schemaDetails: div.schemaDetails,
    };
  }

  if (normId === 'ulysses' || normId === 'u') {
    const div = getWorkDivision(work, page);
    const epNumber = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 1;
    let partNum = 1;
    if (epNumber >= 4 && epNumber <= 15) partNum = 2;
    else if (epNumber >= 16) partNum = 3;
    const romans = ['I', 'II', 'III'];

    return {
      book: partNum,
      chapter: epNumber,
      bookRoman: romans[partNum - 1] || 'I',
      chapterTitle: `Episode ${epNumber}: ${div.title}`,
      subtitle: div.subtitle,
      schemaDetails: div.schemaDetails,
    };
  }

  if (normId === 'finneganswake' || normId === 'fw') {
    const div = getWorkDivision(work, page);
    const parts = String(div.id).split('.');
    const b = parseInt(parts[0] || '1', 10);
    const c = parseInt(parts[1] || '1', 10);
    const romans = ['I', 'II', 'III', 'IV'];

    return {
      book: b,
      chapter: c,
      bookRoman: romans[b - 1] || 'I',
      chapterTitle: `Book ${romans[b - 1] || 'I'} Chapter ${c}: ${div.title}`,
      subtitle: div.subtitle,
      schemaDetails: div.schemaDetails,
    };
  }

  // Universal fallback: unit works (canto/chapter/book/section/episode/
  // note = page unit) and any custom registered work. Division titles
  // already carry their unit label where one applies.
  const div = getWorkDivision(work, page);
  const divNum = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 0;

  return {
    book: 1,
    chapter: divNum,
    bookRoman: 'I',
    chapterTitle: div.title,
    subtitle: div.subtitle,
    schemaDetails: div.schemaDetails,
  };
}

export const ARCHIVE_EPUB_URL = "https://archive.org/download/finneganswake00joycuoft/finneganswake00joycuoft.epub";
export const FW_FALLBACK_EPUB_URL = "https://archive.org/download/finnegans-wake-joyce-james/FinnegansWakeJoyceJames.epub";
export const ULYSSES_EPUB_URL = "https://archive.org/download/ulysses00joyc_1/ulysses00joyc_1.epub";
export const NEUROMANCER_EPUB_URL = "https://bdebooks.com/en/books/neuromancer-by-william-gibson/";
export const GITHUB_REPO_URL = "https://github.com/WinnegansFake/WinnegansFake";


