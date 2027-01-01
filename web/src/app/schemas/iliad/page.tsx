import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * The Iliad dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/iliad-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "iliad",
  "title": "The Iliad",
  "author": "Homer (trans. Samuel Butler)",
  "year": 1898,
  "shortTitle": "Iliad",
  "totalUnits": 24,
  "unitType": "book",
  "totalAnnotations": 144,
  "verbatim": 144,
  "anchors": 0,
  "description": "Homer's epic of Achilles' wrath in Samuel Butler's prose: 24 books indexed by book and paragraph, from the quarrel over Briseis to Hector's funeral.",
  "indexing": "book.paragraph: page_number = book (1-24), line_number = paragraph within the book in Gutenberg #2199 (Butler's descriptive book argument excluded).",
  "rights": "Homer; Samuel Butler's prose translation (1898; Butler d. 1902) and Project Gutenberg #2199 text are in the public domain. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Mirror of odyssey (Butler prose, book.paragraph): annotations/iliad/book_NN/page_NNN.json, page_number=book, chapter=book, line_number=blank-line-separated body paragraph in PG #2199 plain text, Butler's argument paragraph after each BOOK heading excluded and used as unit_title (PG typo 'Fandarus' corrected to 'Pandarus' in book 4 title). 6 annotations/book = 144, all verbatim target phrases verified in the claimed paragraph (curly apostrophes normalised). Butler uses Roman names (Jove, Juno, Minerva, Ulysses). year=translation year 1898 per odyssey precedent (1900). Validator/metadata wiring still needed outside this slice: UNIT_WORKS entry iliad {unit:'book',min:1,max:24,maxLine:1000} and metadata/iliad.json. Cross-references are named intertexts (Odyssey/Aeneid/Inferno/Ulysses), as in odyssey files.",
  "epub": {
    "filename": "pg2199.epub",
    "sha256": "f32b68a9a7a21c8c03a83f58f1d57329ffb9f069af8a1bfb4fe80b6e0511b7ec",
    "size": 452478,
    "url": "https://www.gutenberg.org/cache/epub/2199/pg2199.epub"
  },
  "registers": [
    {
      "id": "wrath-and-honour",
      "name": "Wrath and honour",
      "description": "Menin and time: insult, prize, shame and the anger that drives the poem.",
      "count": 46
    },
    {
      "id": "kleos-and-mortality",
      "name": "Kleos and mortality",
      "description": "Fame against death: short life, imperishable name, burial and remembrance.",
      "count": 80
    },
    {
      "id": "gods-and-fate",
      "name": "Gods and fate",
      "description": "Olympian partisanship, omens, lots and the limits even Zeus observes.",
      "count": 57
    },
    {
      "id": "war-craft-and-duels",
      "name": "War-craft and duels",
      "description": "Single combat, aristeiai, tactics and the named dead of each battle.",
      "count": 46
    },
    {
      "id": "supplication-and-ransom",
      "name": "Supplication and ransom",
      "description": "Knees clasped, ransoms offered, refused and at last accepted.",
      "count": 16
    },
    {
      "id": "women-and-the-prize",
      "name": "Women and the prize",
      "description": "Briseis, Helen, Andromache, Hecuba: women as prizes, mourners and witnesses.",
      "count": 16
    },
    {
      "id": "similes-and-the-natural-world",
      "name": "Similes and the natural world",
      "description": "Leaves, lions, fire, snow and harvest: the poem's second, natural plot.",
      "count": 23
    },
    {
      "id": "odysseys-shadow",
      "name": "Odyssey's shadow",
      "description": "Ulysses in the Iliad and the sequel the poem keeps foreshadowing.",
      "count": 4
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Book 1 — The quarrel between Agamemnon and Achilles—Achilles withdraws from the war, and sends his mother Thetis to ask Jove to help the Trojans—Scene between Jove and Juno on Olympus."
    },
    {
      "n": 2,
      "title": "Book 2 — Jove sends a lying dream to Agamemnon, who thereon calls the chiefs in assembly, and proposes to sound the mind of his army—In the end they march to fight—Catalogue of the Achaean and Trojan forces."
    },
    {
      "n": 3,
      "title": "Book 3 — Alexandria, also called Paris, challenges Menelaus—Helen and Priam view the Achaeans from the wall—The covenant—Paris and Menelaus fight, and Paris is worsted—Venus carries him off to save him—Scene between him and Helen."
    },
    {
      "n": 4,
      "title": "Book 4 — A quarrel in Olympus—Minerva goes down and persuades Pandarus to violate the oaths by wounding Menelaus with an arrow—Agamemnon makes a speech and sends for Machaon—He then goes about among his captains and upbraids Ulysses and Sthenelus, who each of them retort fiercely—Diomed checks Sthenelus, and the two hosts then engage, with great slaughter on either side."
    },
    {
      "n": 5,
      "title": "Book 5 — The exploits of Diomed, who, though wounded by Pandarus, continues fighting—He kills Pandarus and wounds AEneas—Venus rescues AEneas, but being wounded by Diomed, commits him to the care of Apollo and goes to Olympus, where she is tended by her mother Dione—Mars encourages the Trojans, and AEneas returns to the fight cured of his wound—Minerva and Juno help the Achaeans, and by the advice of the former Diomed wounds Mars, who returns to Olympus to get cured."
    },
    {
      "n": 6,
      "title": "Book 6 — Glaucus and Diomed—The story of Bellerophon—Hector and Andromache."
    },
    {
      "n": 7,
      "title": "Book 7 — Hector and Ajax fight—Hector is getting worsted when night comes on and parts them—They exchange presents—The burial of the dead, and the building of a wall round their ships by the Achaeans—The Achaeans buy their wine of Agamemnon and Menelaus."
    },
    {
      "n": 8,
      "title": "Book 8 — Jove forbids the gods to interfere further—There is an even fight till midday, but then Jove inclines the scales of victory in favour of the Trojans, who eventually chase the Achaeans within their wall—Juno and Minerva set out to help the Trojans: Jove sends Iris to turn them back, but later on he promises Juno that she shall have her way in the end—Hector’s triumph is stayed by nightfall—The Trojans bivouac on the plain."
    },
    {
      "n": 9,
      "title": "Book 9 — The Embassy to Achilles."
    },
    {
      "n": 10,
      "title": "Book 10 — Ulysses and Diomed go out as spies, and meet Dolon, who gives them information: they then kill him, and profiting by what he had told them, kill Rhesus king of the Thracians and take his horses."
    },
    {
      "n": 11,
      "title": "Book 11 — In the forenoon the fight is equal, but Agamemnon turns the fortune of the day towards the Achaeans until he gets wounded and leaves the field—Hector then drives everything before him till he is wounded by Diomed—Paris wounds Diomed—Ulysses, Nestor, and Idomeneus perform prodigies of valour—Machaon is wounded—Nestor drives him off in his chariot—Achilles sees the pair driving towards the camp and sends Patroclus to ask who it is that is wounded—This is the beginning of evil for Patroclus—Nestor makes a long speech."
    },
    {
      "n": 12,
      "title": "Book 12 — The Trojans and their allies break the wall, led on by Hector."
    },
    {
      "n": 13,
      "title": "Book 13 — Neptune helps the Achaeans—The feats of Idomeneus—Hector at the ships."
    },
    {
      "n": 14,
      "title": "Book 14 — Agamemnon proposes that the Achaeans should sail home, and is rebuked by Ulysses—Juno beguiles Jupiter—Hector is wounded."
    },
    {
      "n": 15,
      "title": "Book 15 — Jove awakes, tells Apollo to heal Hector, and the Trojans again become victorious."
    },
    {
      "n": 16,
      "title": "Book 16 — Fire being now thrown on the ship of Protesilaus, Patroclus fights in the armour of Achilles—He drives the Trojans back, but is in the end killed by Euphorbus and Hector."
    },
    {
      "n": 17,
      "title": "Book 17 — The fight around the body of Patroclus."
    },
    {
      "n": 18,
      "title": "Book 18 — The grief of Achilles over Patroclus—The visit of Thetis to Vulcan and the armour that he made for Achilles."
    },
    {
      "n": 19,
      "title": "Book 19 — Achilles is reconciled with Agamemnon, puts on the armour which Vulcan had made him, and goes out to fight."
    },
    {
      "n": 20,
      "title": "Book 20 — The gods hold a council and determine to watch the fight, from the hill Callicolone, and the barrow of Hercules—A fight between Achilles and AEneas is interrupted by Neptune, who saves AEneas—Achilles kills many Trojans."
    },
    {
      "n": 21,
      "title": "Book 21 — The fight between Achilles and the river Scamander—The gods fight among themselves—Achilles drives the Trojans within their gates."
    },
    {
      "n": 22,
      "title": "Book 22 — The death of Hector."
    },
    {
      "n": 23,
      "title": "Book 23 — The funeral of Patroclus, and the funeral games."
    },
    {
      "n": 24,
      "title": "Book 24 — Priam ransoms the body of Hector—Hector’s funeral."
    }
  ],
  "series": {
    "title": "Classical Epics",
    "position": 1,
    "total": 3,
    "next": {
      "id": "odyssey",
      "title": "The Odyssey"
    }
  }
};

export const metadata: Metadata = {
  title: `${WORK.title} Dossier | WinnegansFake`,
  description: WORK.description,
};

export default function SchemaPage() {
  return <WorkDossier work={WORK} />;
}
