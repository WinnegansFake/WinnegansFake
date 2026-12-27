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
  divisionType: 'book' | 'part' | 'episode' | 'act' | 'canto' | 'chapter';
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
  return [FINNEGANS_WAKE, ULYSSES, NEUROMANCER, INFERNO, COUNT_ZERO, MONA_LISA_OVERDRIVE];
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

  const div = getWorkDivision(currentWork, page);
  const basePath = currentWork.annotationsPath || `annotations/${currentWork.id}`;
  const divName = currentWork.divisionType || 'section';
  const divNum = typeof div.number === 'number' ? String(div.number).padStart(2, '0') : String(div.number);

  return `${basePath}/${divName}_${divNum}/page_${padPage}.json`;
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

  // Universal fallback for any custom registered work
  const div = getWorkDivision(work, page);
  const divNum = typeof div.number === 'number' ? div.number : parseInt(String(div.number), 10) || 1;
  const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  const roman = romans[divNum - 1] || String(divNum);

  return {
    book: 1,
    chapter: divNum,
    bookRoman: roman,
    chapterTitle: `${work.divisionType ? work.divisionType.toUpperCase() + ' ' : ''}${divNum}: ${div.title}`,
    subtitle: div.subtitle,
    schemaDetails: div.schemaDetails,
  };
}

export const ARCHIVE_EPUB_URL = "https://archive.org/download/finneganswake00joycuoft/finneganswake00joycuoft.epub";
export const FW_FALLBACK_EPUB_URL = "https://archive.org/download/finnegans-wake-joyce-james/FinnegansWakeJoyceJames.epub";
export const ULYSSES_EPUB_URL = "https://archive.org/download/ulysses00joyc_1/ulysses00joyc_1.epub";
export const NEUROMANCER_EPUB_URL = "https://bdebooks.com/en/books/neuromancer-by-william-gibson/";
export const GITHUB_REPO_URL = "https://github.com/WinnegansFake/WinnegansFake";


