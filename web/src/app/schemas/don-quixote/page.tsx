import React from 'react';
import type { Metadata } from 'next';
import { WorkDossier, type WorkDossierData } from '@/components/WorkDossier';

/**
 * Don Quixote dossier — generated from the v5.0.0 work spec
 * (unit titles, registers, indexing/rights notes) mirroring the
 * Count Zero / Inferno tabbed dossier pattern
 * (threads/registers/units/indexing). Hero: /images/don-quixote-hero.jpg.
 */
const WORK: WorkDossierData = {
  "id": "don-quixote",
  "title": "Don Quixote",
  "author": "Miguel de Cervantes Saavedra",
  "year": 1605,
  "shortTitle": "Don Quixote",
  "totalUnits": 126,
  "unitType": "chapter",
  "totalAnnotations": 756,
  "verbatim": 756,
  "anchors": 0,
  "description": "Cervantes' knight and squire across both parts: 126 chapters (Part I 1-52, Part II 53-126) in Ormsby's translation, indexed by sequential chapter and synthetic line.",
  "indexing": "chapter.line: page_number = sequential chapter unit across both parts (1-52 = Part I Chapters I-LII, 53-126 = Part II Chapters I-LXXIV), line_number = synthetic coordinate 1/16/31/46/61/76. Folder chapter_NNN = sequential unit, not chapter-within-part; unit_title and part field carry the part/chapter.",
  "rights": "Miguel de Cervantes Saavedra, Part I 1605 / Part II 1615; John Ormsby translation (1885), Project Gutenberg #996, public domain in the United States. Scholarly annotations distributed under CC BY-SA 4.0.",
  "art": "Original generated hero artwork for this dossier (no text, logos, cover compositions, or copyrighted characters).",
  "notes": "Public domain (Cervantes 1605/1615; Ormsby trans. 1885); base text Project Gutenberg #996. 126 chapters (Part I 52 + Part II 74, verified against both contents and body heading sequences in #996) x 6 = 756 verbatim-phrase annotations, sequential units 1-126 across parts.",
  "epub": {
    "filename": "pg996.epub",
    "sha256": "2f993477a379096b154b10512a6d752636496660c2d7f17668eafb277951c721",
    "size": 1195700,
    "url": "https://www.gutenberg.org/cache/epub/996/pg996.epub"
  },
  "registers": [
    {
      "id": "chivalric-romance-parody",
      "name": "Chivalric romance parody",
      "description": "Amadís and the romances Quixote imitates, inverts and outlives.",
      "count": 216
    },
    {
      "id": "knight-and-squire",
      "name": "Knight & squire",
      "description": "Quixote and Sancho: idealism, appetite and their long dialogue.",
      "count": 216
    },
    {
      "id": "enchantment-vs-reality",
      "name": "Enchantment vs reality",
      "description": "Windmills, inns, basins and the enchanters who explain every defeat.",
      "count": 216
    },
    {
      "id": "interpolated-tales",
      "name": "Interpolated tales",
      "description": "The inset novellas and found stories woven through both parts.",
      "count": 216
    },
    {
      "id": "inns-roads-and-la-mancha",
      "name": "Inns, roads & La Mancha",
      "description": "Ventas, roads, dust and the material Spain the knight rides through.",
      "count": 216
    },
    {
      "id": "honour-fame-and-madness",
      "name": "Honour, fame & madness",
      "description": "Glory, reputation and a madness that is also a method.",
      "count": 216
    },
    {
      "id": "meta-fiction-and-cide-hamete",
      "name": "Meta-fiction & Cide Hamete",
      "description": "Cide Hamete Benengeli, the found manuscript and Part II reading Part I.",
      "count": 216
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Part I · Chapter I — Which Treats of the Character and Pursuits of the Famous Gentleman Don Quixote of La Mancha"
    },
    {
      "n": 2,
      "title": "Part I · Chapter II — Which Treats of the First Sally the Ingenious Don Quixote Made from Home"
    },
    {
      "n": 3,
      "title": "Part I · Chapter III — Wherein is Related the Droll Way in which Don Quixote Had Himself Dubbed a Knight"
    },
    {
      "n": 4,
      "title": "Part I · Chapter IV — Of What Happened to Our Knight When he Left the Inn"
    },
    {
      "n": 5,
      "title": "Part I · Chapter V — In which the Narrative of Our Knight’s Mishap is Continued"
    },
    {
      "n": 6,
      "title": "Part I · Chapter VI — Of the Diverting and Important Scrutiny which the Curate and the Barber Made in the Library of Our Ingenious Gentleman"
    },
    {
      "n": 7,
      "title": "Part I · Chapter VII — Of the Second Sally of Our Worthy Knight Don Quixote of La Mancha"
    },
    {
      "n": 8,
      "title": "Part I · Chapter VIII — Of the Good Fortune which the Valiant Don Quixote Had in the Terrible and Undreamt-of Adventure of the Windmills, with Other Occurrences Worthy to Be Fitly Recorded"
    },
    {
      "n": 9,
      "title": "Part I · Chapter IX — In which is Concluded and Finished the Terrific Battle Between the Gallant Biscayan and the Valiant Manchegan"
    },
    {
      "n": 10,
      "title": "Part I · Chapter X — Of the Pleasant Discourse that Passed Between Don Quixote and his Squire Sancho Panza"
    },
    {
      "n": 11,
      "title": "Part I · Chapter XI — What Befell Don Quixote with Certain Goatherds"
    },
    {
      "n": 12,
      "title": "Part I · Chapter XII — Of What a Goatherd Related to Those with Don Quixote"
    },
    {
      "n": 13,
      "title": "Part I · Chapter XIII — In which is Ended the Story of the Shepherdess Marcela, with Other Incidents"
    },
    {
      "n": 14,
      "title": "Part I · Chapter XIV — Wherein Are Inserted the Despairing Verses of the Dead Shepherd, Together with Other Incidents Not Looked for"
    },
    {
      "n": 15,
      "title": "Part I · Chapter XV — In which is Related the Unfortunate Adventure that Don Quixote Fell in with When he Fell Out with Certain Heartless Yanguesans"
    },
    {
      "n": 16,
      "title": "Part I · Chapter XVI — Of What Happened to the Ingenious Gentleman in the Inn which he Took to Be a Castle"
    },
    {
      "n": 17,
      "title": "Part I · Chapter XVII — In which Are Contained the Innumerable Troubles which the Brave Don Quixote and his Good Squire Sancho Panza Endured in the Inn, which to his Misfortune he Took to Be a Castle"
    },
    {
      "n": 18,
      "title": "Part I · Chapter XVIII — In which is Related the Discourse Sancho Panza Held with his Master, Don Quixote, and Other Adventures Worth Relating"
    },
    {
      "n": 19,
      "title": "Part I · Chapter XIX — Of the Shrewd Discourse which Sancho Held with his Master, and of the Adventure that Befell Him with a Dead Body, Together with Other Notable Occurrences"
    },
    {
      "n": 20,
      "title": "Part I · Chapter XX — Of the Unexampled and Unheard-of Adventure which was Achieved by the Valiant Don Quixote of La Mancha with Less Peril Than Any Ever Achieved by Any Famous Knight in the World"
    },
    {
      "n": 21,
      "title": "Part I · Chapter XXI — Which Treats of the Exalted Adventure and Rich Prize of Mambrino’s Helmet, Together with Other Things that Happened to Our Invincible Knight"
    },
    {
      "n": 22,
      "title": "Part I · Chapter XXII — Of the Freedom Don Quixote Conferred on Several Unfortunates Who Against Their Will Were Being Carried Where They Had No Wish to Go"
    },
    {
      "n": 23,
      "title": "Part I · Chapter XXIII — Of What Befell Don Quixote in the Sierra Morena, which was One of the Rarest Adventures Related in This Veracious History"
    },
    {
      "n": 24,
      "title": "Part I · Chapter XXIV — In which is Continued the Adventure of the Sierra Morena"
    },
    {
      "n": 25,
      "title": "Part I · Chapter XXV — Which Treats of the Strange Things that Happened to the Stout Knight of La Mancha in the Sierra Morena, and of his Imitation of the Penance of Beltenebros"
    },
    {
      "n": 26,
      "title": "Part I · Chapter XXVI — In which Are Continued the Refinements Wherewith Don Quixote Played the Part of a Lover in the Sierra Morena"
    },
    {
      "n": 27,
      "title": "Part I · Chapter XXVII — Of How the Curate and the Barber Proceeded with Their Scheme; Together with Other Matters Worthy of Record in This Great History"
    },
    {
      "n": 28,
      "title": "Part I · Chapter XXVIII — Which Treats of the Strange and Delightful Adventure that Befell the Curate and the Barber in the Same Sierra"
    },
    {
      "n": 29,
      "title": "Part I · Chapter XXIX — Which Treats of the Droll Device and Method Adopted to Extricate Our Love-stricken Knight from the Severe Penance he Had Imposed upon Himself"
    },
    {
      "n": 30,
      "title": "Part I · Chapter XXX — Which Treats of Address Displayed by the Fair Dorothea, with Other Matters Pleasant and Amusing"
    },
    {
      "n": 31,
      "title": "Part I · Chapter XXXI — Of the Delectable Discussion Between Don Quixote and Sancho Panza, his Squire, Together with Other Incidents"
    },
    {
      "n": 32,
      "title": "Part I · Chapter XXXII — Which Treats of What Befell Don Quixote’s Party at the Inn"
    },
    {
      "n": 33,
      "title": "Part I · Chapter XXXIII — In which is Related the Novel of “the Ill-advised Curiosity”"
    },
    {
      "n": 34,
      "title": "Part I · Chapter XXXIV — In which is Continued the Novel of “the Ill-advised Curiosity”"
    },
    {
      "n": 35,
      "title": "Part I · Chapter XXXV — Which Treats of the Heroic and Prodigious Battle Don Quixote Had with Certain Skins of Red Wine, and Brings the Novel of “the Ill-advised Curiosity” to a Close"
    },
    {
      "n": 36,
      "title": "Part I · Chapter XXXVI — Which Treats of More Curious Incidents that Occurred at the Inn"
    },
    {
      "n": 37,
      "title": "Part I · Chapter XXXVII — In which is Continued the Story of the Famous Princess Micomicona, with Other Droll Adventures"
    },
    {
      "n": 38,
      "title": "Part I · Chapter XXXVIII — Which Treats of the Curious Discourse Don Quixote Delivered on Arms and Letters"
    },
    {
      "n": 39,
      "title": "Part I · Chapter XXXIX — Wherein the Captive Relates his Life and Adventures"
    },
    {
      "n": 40,
      "title": "Part I · Chapter XL — In which the Story of the Captive is Continued."
    },
    {
      "n": 41,
      "title": "Part I · Chapter XLI — In which the Captive Still Continues his Adventures"
    },
    {
      "n": 42,
      "title": "Part I · Chapter XLII — Which Treats of What Further Took Place in the Inn, and of Several Other Things Worth Knowing"
    },
    {
      "n": 43,
      "title": "Part I · Chapter XLIII — Wherein is Related the Pleasant Story of the Muleteer, Together with Other Strange Things that Came to Pass in the Inn"
    },
    {
      "n": 44,
      "title": "Part I · Chapter XLIV — In which Are Continued the Unheard-of Adventures of the Inn"
    },
    {
      "n": 45,
      "title": "Part I · Chapter XLV — In which the Doubtful Question of Mambrino’s Helmet and the Pack-saddle is Finally Settled, with Other Adventures that Occurred in Truth and Earnest"
    },
    {
      "n": 46,
      "title": "Part I · Chapter XLVI — Of the End of the Notable Adventure of the Officers of the Holy Brotherhood; and of the Great Ferocity of Our Worthy Knight, Don Quixote"
    },
    {
      "n": 47,
      "title": "Part I · Chapter XLVII — Of the Strange Manner in which Don Quixote of La Mancha was Carried Away Enchanted, Together with Other Remarkable Incidents"
    },
    {
      "n": 48,
      "title": "Part I · Chapter XLVIII — In which the Canon Pursues the Subject of the Books of Chivalry, with Other Matters Worthy of his Wit"
    },
    {
      "n": 49,
      "title": "Part I · Chapter XLIX — Which Treats of the Shrewd Conversation which Sancho Panza Held with his Master Don Quixote"
    },
    {
      "n": 50,
      "title": "Part I · Chapter L — Of the Shrewd Controversy which Don Quixote and the Canon Held, Together with Other Incidents"
    },
    {
      "n": 51,
      "title": "Part I · Chapter LI — Which Deals with What the Goatherd Told Those Who Were Carrying Off Don Quixote"
    },
    {
      "n": 52,
      "title": "Part I · Chapter LII — Of the Quarrel that Don Quixote Had with the Goatherd, Together with the Rare Adventure of the Penitents, which with an Expenditure of Sweat he Brought to a Happy Conclusion"
    },
    {
      "n": 53,
      "title": "Part II · Chapter I — Of the Interview the Curate and the Barber Had with Don Quixote About his Malady"
    },
    {
      "n": 54,
      "title": "Part II · Chapter II — Which Treats of the Notable Altercation which Sancho Panza Had with Don Quixote’s Niece, and Housekeeper, Together with Other Droll Matters"
    },
    {
      "n": 55,
      "title": "Part II · Chapter III — Of the Laughable Conversation that Passed Between Don Quixote, Sancho Panza, and the Bachelor Samson Carrasco"
    },
    {
      "n": 56,
      "title": "Part II · Chapter IV — In which Sancho Panza Gives a Satisfactory Reply to the Doubts and Questions of the Bachelor Samson Carrasco, Together with Other Matters Worth Knowing and Telling"
    },
    {
      "n": 57,
      "title": "Part II · Chapter V — Of the Shrewd and Droll Conversation that Passed Between Sancho Panza and his Wife Teresa Panza, and Other Matters Worthy of Being Duly Recorded"
    },
    {
      "n": 58,
      "title": "Part II · Chapter VI — Of What Took Place Between Don Quixote and his Niece and Housekeeper; One of the Most Important Chapters in the Whole History"
    },
    {
      "n": 59,
      "title": "Part II · Chapter VII — Of What Passed Between Don Quixote and his Squire, Together with Other Very Notable Incidents"
    },
    {
      "n": 60,
      "title": "Part II · Chapter VIII — Wherein is Related What Befell Don Quixote on his Way to See his Lady Dulcinea Del Toboso"
    },
    {
      "n": 61,
      "title": "Part II · Chapter IX — Wherein is Related What Will Be Seen There"
    },
    {
      "n": 62,
      "title": "Part II · Chapter X — Wherein is Related the Crafty Device Sancho Adopted to Enchant the Lady Dulcinea, and Other Incidents as Ludicrous as They Are True"
    },
    {
      "n": 63,
      "title": "Part II · Chapter XI — Of the Strange Adventure which the Valiant Don Quixote Had with the Car or Cart of “the Cortes of Death”"
    },
    {
      "n": 64,
      "title": "Part II · Chapter XII — Of the Strange Adventure which Befell the Valiant Don Quixote with the Bold Knight of the Mirrors"
    },
    {
      "n": 65,
      "title": "Part II · Chapter XIII — In which is Continued the Adventure of the Knight of the Grove, Together with the Sensible, Original, and Tranquil Colloquy that Passed Between the Two Squires"
    },
    {
      "n": 66,
      "title": "Part II · Chapter XIV — Wherein is Continued the Adventure of the Knight of the Grove"
    },
    {
      "n": 67,
      "title": "Part II · Chapter XV — Wherein it is Told and Known Who the Knight of the Mirrors and his Squire Were"
    },
    {
      "n": 68,
      "title": "Part II · Chapter XVI — Of What Befell Don Quixote with a Discreet Gentleman of La Mancha"
    },
    {
      "n": 69,
      "title": "Part II · Chapter XVII — Wherein is Shown the Furthest and Highest Point which the Unexampled Courage of Don Quixote Reached or Could Reach; Together with the Happily Achieved Adventure of the Lions"
    },
    {
      "n": 70,
      "title": "Part II · Chapter XVIII — Of What Happened Don Quixote in the Castle or House of the Knight of the Green Gaban, Together with Other Matters Out of the Common"
    },
    {
      "n": 71,
      "title": "Part II · Chapter XIX — In which is Related the Adventure of the Enamoured Shepherd, Together with Other Truly Droll Incidents"
    },
    {
      "n": 72,
      "title": "Part II · Chapter XX — Wherein an Account is Given of the Wedding of Camacho the Rich, Together with the Incident of Basilio the Poor"
    },
    {
      "n": 73,
      "title": "Part II · Chapter XXI — In which Camacho’s Wedding is Continued, with Other Delightful Incidents"
    },
    {
      "n": 74,
      "title": "Part II · Chapter XXII — Wherein is Related the Grand Adventure of the Cave of Montesinos in the Heart of La Mancha, which the Valiant Don Quixote Brought to a Happy Termination"
    },
    {
      "n": 75,
      "title": "Part II · Chapter XXIII — Of the Wonderful Things the Incomparable Don Quixote Said he Saw in the Profound Cave of Montesinos, the Impossibility and Magnitude of which Cause This Adventure to Be Deemed Apocryphal"
    },
    {
      "n": 76,
      "title": "Part II · Chapter XXIV — Wherein Are Related a Thousand Trifling Matters, as Trivial as They Are Necessary to the Right Understanding of This Great History"
    },
    {
      "n": 77,
      "title": "Part II · Chapter XXV — Wherein is Set Down the Braying Adventure, and the Droll One of the Puppet-showman, Together with the Memorable Divinations of the Divining Ape"
    },
    {
      "n": 78,
      "title": "Part II · Chapter XXVI — Wherein is Continued the Droll Adventure of the Puppet-showman, Together with Other Things in Truth Right Good"
    },
    {
      "n": 79,
      "title": "Part II · Chapter XXVII — Wherein it is Shown Who Master Pedro and his Ape Were, Together with the Mishap Don Quixote Had in the Braying Adventure, which he Did Not Conclude as he Would Have Liked or as he Had Expected"
    },
    {
      "n": 80,
      "title": "Part II · Chapter XXVIII — Of Matters that Benengeli Says he Who Reads Them Will Know, If he Reads Them with Attention"
    },
    {
      "n": 81,
      "title": "Part II · Chapter XXIX — Of the Famous Adventure of the Enchanted Bark"
    },
    {
      "n": 82,
      "title": "Part II · Chapter XXX — Of Don Quixote’s Adventure with a Fair Huntress"
    },
    {
      "n": 83,
      "title": "Part II · Chapter XXXI — Which Treats of Many and Great Matters"
    },
    {
      "n": 84,
      "title": "Part II · Chapter XXXII — Of the Reply Don Quixote Gave his Censurer, with Other Incidents, Grave and Droll"
    },
    {
      "n": 85,
      "title": "Part II · Chapter XXXIII — Of the Delectable Discourse which the Duchess and her Damsels Held with Sancho Panza, Well Worth Reading and Noting"
    },
    {
      "n": 86,
      "title": "Part II · Chapter XXXIV — Which Relates How They Learned the Way in which They Were to Disenchant the Peerless Dulcinea Del Toboso, which is One of the Rarest Adventures in This Book"
    },
    {
      "n": 87,
      "title": "Part II · Chapter XXXV — Wherein is Continued the Instruction Given to Don Quixote Touching the Disenchantment of Dulcinea, Together with Other Marvellous Incidents"
    },
    {
      "n": 88,
      "title": "Part II · Chapter XXXVI — Wherein is Related the Strange and Undreamt-of Adventure of the Distressed Duenna, Alias the Countess Trifaldi, Together with a Letter which Sancho Panza Wrote to his Wife, Teresa Panza"
    },
    {
      "n": 89,
      "title": "Part II · Chapter XXXVII — Wherein is Continued the Notable Adventure of the Distressed Duenna"
    },
    {
      "n": 90,
      "title": "Part II · Chapter XXXVIII — Wherein is Told the Distressed Duenna’s Tale of her Misfortunes"
    },
    {
      "n": 91,
      "title": "Part II · Chapter XXXIX — In which the Trifaldi Continues her Marvellous and Memorable Story"
    },
    {
      "n": 92,
      "title": "Part II · Chapter XL — Of Matters Relating and Belonging to This Adventure and to This Memorable History"
    },
    {
      "n": 93,
      "title": "Part II · Chapter XLI — Of the Arrival of Clavileño and the End of This Protracted Adventure"
    },
    {
      "n": 94,
      "title": "Part II · Chapter XLII — Of the Counsels which Don Quixote Gave Sancho Panza Before he Set Out to Govern the Island, Together with Other Well-considered Matters"
    },
    {
      "n": 95,
      "title": "Part II · Chapter XLIII — Of the Second Set of Counsels Don Quixote Gave Sancho Panza"
    },
    {
      "n": 96,
      "title": "Part II · Chapter XLIV — How Sancho Panza was Conducted to his Government, and of the Strange Adventure that Befell Don Quixote in the Castle"
    },
    {
      "n": 97,
      "title": "Part II · Chapter XLV — Of How the Great Sancho Panza Took Possession of his Island, and of How he Made a Beginning in Governing"
    },
    {
      "n": 98,
      "title": "Part II · Chapter XLVI — Of the Terrible Bell and Cat Fright that Don Quixote Got in the Course of the Enamoured Altisidora’s Wooing"
    },
    {
      "n": 99,
      "title": "Part II · Chapter XLVII — Wherein is Continued the Account of How Sancho Panza Conducted Himself in his Government"
    },
    {
      "n": 100,
      "title": "Part II · Chapter XLVIII — Of What Befell Don Quixote with Doña Rodriguez, the Duchess’s Duenna, Together with Other Occurrences Worthy of Record and Eternal Remembrance"
    },
    {
      "n": 101,
      "title": "Part II · Chapter XLIX — Of What Happened Sancho in Making the Round of his Island"
    },
    {
      "n": 102,
      "title": "Part II · Chapter L — Wherein is Set Forth Who the Enchanters and Executioners Were Who Flogged the Duenna and Pinched Don Quixote, and Also What Befell the Page Who Carried the Letter to Teresa Panza, Sancho Panza’s Wife"
    },
    {
      "n": 103,
      "title": "Part II · Chapter LI — Of the Progress of Sancho’s Government, and Other Such Entertaining Matters"
    },
    {
      "n": 104,
      "title": "Part II · Chapter LII — Wherein is Related the Adventure of the Second Distressed or Afflicted Duenna, Otherwise Called Doña Rodriguez"
    },
    {
      "n": 105,
      "title": "Part II · Chapter LIII — Of the Troublous End and Termination Sancho Panza’s Government Came to"
    },
    {
      "n": 106,
      "title": "Part II · Chapter LIV — Which Deals with Matters Relating to This History and No Other"
    },
    {
      "n": 107,
      "title": "Part II · Chapter LV — Of What Befell Sancho on the Road, and Other Things that Cannot Be Surpassed"
    },
    {
      "n": 108,
      "title": "Part II · Chapter LVI — Of the Prodigious and Unparalleled Battle that Took Place Between Don Quixote of La Mancha and the Lacquey Tosilos in Defence of the Daughter of Doña Rodriguez"
    },
    {
      "n": 109,
      "title": "Part II · Chapter LVII — Which Treats of How Don Quixote Took Leave of the Duke, and of What Followed with the Witty and Impudent Altisidora, One of the Duchess’s Damsels"
    },
    {
      "n": 110,
      "title": "Part II · Chapter LVIII — Which Tells How Adventures Came Crowding on Don Quixote in Such Numbers that They Gave One Another No Breathing-time"
    },
    {
      "n": 111,
      "title": "Part II · Chapter LIX — Wherein is Related the Strange Thing, which May Be Regarded as an Adventure, that Happened Don Quixote"
    },
    {
      "n": 112,
      "title": "Part II · Chapter LX — Of What Happened Don Quixote on his Way to Barcelona"
    },
    {
      "n": 113,
      "title": "Part II · Chapter LXI — Of What Happened Don Quixote on Entering Barcelona, Together with Other Matters that Partake of the True Rather Than of the Ingenious"
    },
    {
      "n": 114,
      "title": "Part II · Chapter LXII — Which Deals with the Adventure of the Enchanted Head, Together with Other Trivial Matters which Cannot Be Left Untold"
    },
    {
      "n": 115,
      "title": "Part II · Chapter LXIII — Of the Mishap that Befell Sancho Panza Through the Visit to the Galleys, and the Strange Adventure of the Fair Morisco"
    },
    {
      "n": 116,
      "title": "Part II · Chapter LXIV — Treating of the Adventure which Gave Don Quixote More Unhappiness Than All that Had Hitherto Befallen Him"
    },
    {
      "n": 117,
      "title": "Part II · Chapter LXV — Wherein is Made Known Who the Knight of the White Moon Was; Likewise Don Gregorio’s Release, and Other Events"
    },
    {
      "n": 118,
      "title": "Part II · Chapter LXVI — Which Treats of What he Who Reads Will See, or What he Who Has it Read to Him Will Hear"
    },
    {
      "n": 119,
      "title": "Part II · Chapter LXVII — Of the Resolution Don Quixote Formed to Turn Shepherd and Take to a Life in the Fields While the Year for which he Had Given his Word was Running Its Course; with Other Events Truly Delectable and Happy"
    },
    {
      "n": 120,
      "title": "Part II · Chapter LXVIII — Of the Bristly Adventure that Befell Don Quixote"
    },
    {
      "n": 121,
      "title": "Part II · Chapter LXIX — Of the Strangest and Most Extraordinary Adventure that Befell Don Quixote in the Whole Course of This Great History"
    },
    {
      "n": 122,
      "title": "Part II · Chapter LXX — Which Follows Sixty-nine and Deals with Matters Indispensable for the Clear Comprehension of This History"
    },
    {
      "n": 123,
      "title": "Part II · Chapter LXXI — Of What Passed Between Don Quixote and his Squire Sancho on the Way to Their Village"
    },
    {
      "n": 124,
      "title": "Part II · Chapter LXXII — Of How Don Quixote and Sancho Reached Their Village"
    },
    {
      "n": 125,
      "title": "Part II · Chapter LXXIII — Of the Omens Don Quixote Had as he Entered his Own Village, and Other Incidents that Embellish and Give a Colour to This Great History"
    },
    {
      "n": 126,
      "title": "Part II · Chapter LXXIV — Of How Don Quixote Fell Sick, and of the Will he Made, and How he Died"
    }
  ]
};

export const metadata: Metadata = {
  title: `${WORK.title} Dossier | WinnegansFake`,
  description: WORK.description,
};

export default function SchemaPage() {
  return <WorkDossier work={WORK} />;
}
