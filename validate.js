#!/usr/bin/env node
/**
 * validate.js
 *
 * Validation script for crowdsourced Finnegans Wake annotations.
 * Enforces:
 *   1. JSON validity & conformity to schemas/page-annotation.schema.json
 *   2. Structural & path integrity (book, chapter, page matching directory & filename)
 *   3. Strict zero-copyright safeguards (target phrases kept to short identification tokens,
 *      strict character length checks, forbidding reproduction of full sentences/paragraphs)
 *   4. Logical sequence and unique IDs across all annotation entries
 */

const fs = require('fs');
const path = require('path');
const { Validator } = require('jsonschema');

const REPO_ROOT = path.resolve(__dirname);
const DEFAULT_SCHEMA_PATH = path.join(REPO_ROOT, 'schemas', 'page-annotation.schema.json');
const ANNOTATIONS_DIR = path.join(REPO_ROOT, 'annotations');

// Guardrail: Maximum characters permitted in target_phrase to prevent text leak
const MAX_TARGET_PHRASE_LEN = 150;

// Guardrail: Maximum characters permitted in annotation_text. Corpus max
// at cap introduction was 876 chars; 2000 leaves >2x headroom while
// keeping glosses gloss-sized. Mirrors schemas/page-annotation.schema.json
// (the schema check alone would catch this; the explicit check gives a
// clearer contributor-facing message).
const MAX_ANNOTATION_TEXT_LEN = 2000;

// Regex patterns for directory and file conventions
const PAGE_FILE_PATTERN = /^page_(\d{3,4})\.json$/;
const DIR_BOOK_PATTERN = /^book_([1-4])$/;
const DIR_CHAPTER_PATTERN = /^chapter_([1-8])$/;

// Canonical page boundaries per chapter/episode. Finnegans Wake uses the
// physical filing canon (Book II from p.217, III from p.400, IV from p.591,
// divider pages included) that the annotation dirs and works.ts follow;
// scholarly text-start pages (219/403/593) are recorded in metadata only.
const FW_CHAPTER_PAGE_RANGES = {
  '1:1': [1, 29],
  '1:2': [30, 47],
  '1:3': [48, 74],
  '1:4': [75, 103],
  '1:5': [104, 125],
  '1:6': [126, 168],
  '1:7': [169, 195],
  '1:8': [196, 216],
  '2:1': [217, 259],
  '2:2': [260, 308],
  '2:3': [309, 382],
  '2:4': [383, 399],
  '3:1': [400, 428],
  '3:2': [429, 473],
  '3:3': [474, 554],
  '3:4': [555, 590],
  '4:1': [591, 628],
};

// Canonical Ulysses pagination (one canon, enforced): episodes 1-4 use the
// Wikibooks/1922 pagination the filed corpus actually follows (Calypso
// starts p.53); episodes 5-18 keep the existing episode-start scheme.
// Ranges are contiguous and non-overlapping; the old loose overlapping
// ranges accepted both paginations and hid the misfiling.
const ULYSSES_EPISODE_PAGE_RANGES = {
  1: [1, 27],
  2: [28, 37],
  3: [38, 52],
  4: [53, 94],
  5: [95, 116],
  6: [117, 152],
  7: [153, 198],
  8: [199, 242],
  9: [243, 282],
  10: [283, 328],
  11: [329, 372],
  12: [373, 444],
  13: [445, 486],
  14: [487, 538],
  15: [539, 658],
  16: [659, 702],
  17: [703, 720],
  18: [721, 732],
};

// Dante's Inferno: canto = page unit (page_number = canto 1-34),
// line_number = verse line. Line counts per canto (Longfellow lineation =
// Italian lineation; 4,720 lines total, each canto 3n+1 lines).
const INFERNO_CANTO_LINE_COUNTS = {
  1: 136, 2: 142, 3: 136, 4: 151, 5: 142, 6: 115, 7: 130, 8: 130,
  9: 133, 10: 136, 11: 115, 12: 139, 13: 151, 14: 142, 15: 124, 16: 136,
  17: 136, 18: 136, 19: 133, 20: 130, 21: 139, 22: 151, 23: 148, 24: 151,
  25: 151, 26: 142, 27: 136, 28: 142, 29: 139, 30: 148, 31: 145, 32: 139,
  33: 157, 34: 139,
};

// Count Zero / Mona Lisa Overdrive: chapter = page unit (page_number =
// chapter, 1-36 / 1-45), line_number is a synthetic coordinate within
// the chapter (corpus spreads lines 1-91; bound is generous).
const CHAPTER_UNIT_WORKS = {
  countzero: { title: 'Count Zero', chapters: 36 },
  monalisaoverdrive: { title: 'Mona Lisa Overdrive', chapters: 45 },
};
const CHAPTER_UNIT_MAX_LINE = 200;

// v4.0.0 + v5.0.0 unit works: page_number = unit (canto/chapter/book/section/
// episode/note), line_number bounded per work — Pale Fire poem line
// <=1000, Waste Land global line <=434, Moby-Dick/Odyssey paragraph
// generous (<=1000), Dante canto verse lines exact, others <=200.
const UNIT_WORKS = {
  purgatorio: { title: "Dante's Purgatorio", unit: 'canto', min: 1, max: 33, maxLine: 160 },
  paradiso: { title: "Dante's Paradiso", unit: 'canto', min: 1, max: 33, maxLine: 154 },
  virtuallight: { title: "Virtual Light", unit: 'chapter', min: 1, max: 39, maxLine: 200 },
  idoru: { title: "Idoru", unit: 'chapter', min: 1, max: 46, maxLine: 200 },
  alltomorrowsparties: { title: "All Tomorrow's Parties", unit: 'chapter', min: 1, max: 73, maxLine: 200 },
  odyssey: { title: "The Odyssey", unit: 'book', min: 1, max: 24, maxLine: 1000 },
  mobydick: { title: "Moby-Dick; or, The Whale", unit: 'chapter', min: 0, max: 136, maxLine: 1000 },
  wasteland: { title: "The Waste Land", unit: 'section', min: 1, max: 5, maxLine: 434 },
  gravitysrainbow: { title: "Gravity's Rainbow", unit: 'episode', min: 1, max: 73, maxLine: 200 },
  infinitejest: { title: "Infinite Jest", unit: 'section', min: 1, max: 192, maxLine: 200 },
  palefire: { title: "Pale Fire", unit: 'note', min: 1, max: 129, maxLine: 1000 },
  houseofleaves: { title: "House of Leaves", unit: 'chapter', min: 1, max: 39, maxLine: 200 },
  dune: { title: "Dune", unit: 'chapter', min: 1, max: 48, maxLine: 200 },
  shadowofthetorturer: { title: "The Shadow of the Torturer", unit: 'chapter', min: 1, max: 35, maxLine: 200 },
  clawoftheconciliator: { title: "The Claw of the Conciliator", unit: 'chapter', min: 1, max: 31, maxLine: 200 },
  swordofthelictor: { title: "The Sword of the Lictor", unit: 'chapter', min: 1, max: 38, maxLine: 200 },
  citadeloftheautarch: { title: "The Citadel of the Autarch", unit: 'chapter', min: 1, max: 38, maxLine: 200 },
  canticleforleibowitz: { title: "A Canticle for Leibowitz", unit: 'chapter', min: 1, max: 30, maxLine: 200 },
  iliad: { title: "The Iliad", unit: 'book', min: 1, max: 24, maxLine: 1000 },
  aeneid: { title: "The Aeneid", unit: 'book', min: 1, max: 12, maxLine: 1000 },
  donquixote: { title: "Don Quixote", unit: 'chapter', min: 1, max: 126, maxLine: 200 },
  tristramshandy: { title: "The Life and Opinions of Tristram Shandy, Gentleman", unit: 'chapter', min: 1, max: 58, maxLine: 200 },
  2666: { title: "2666", unit: 'section', min: 1, max: 50, maxLine: 200 },
  underworld: { title: "Underworld", unit: 'chapter', min: 1, max: 45, maxLine: 200 },
  therecognitions: { title: "The Recognitions", unit: 'unit', min: 1, max: 22, maxLine: 200 },
  ada: { title: "Ada, or Ardor: A Family Chronicle", unit: 'unit', min: 1, max: 69, maxLine: 200 },
  patternrecognition: { title: "Pattern Recognition", unit: 'chapter', min: 1, max: 43, maxLine: 200 },
  spookcountry: { title: "Spook Country", unit: 'chapter', min: 1, max: 84, maxLine: 200 },
  zerohistory: { title: "Zero History", unit: 'chapter', min: 1, max: 87, maxLine: 200 },
  dunemessiah: { title: "Dune Messiah", unit: 'chapter', min: 1, max: 26, maxLine: 200 },
  childrenofdune: { title: "Children of Dune", unit: 'chapter', min: 1, max: 64, maxLine: 200 },
  godemperorofdune: { title: "God Emperor of Dune", unit: 'chapter', min: 1, max: 52, maxLine: 200 },
  hereticsofdune: { title: "Heretics of Dune", unit: 'chapter', min: 1, max: 47, maxLine: 200 },
  chapterhousedune: { title: "Chapterhouse: Dune", unit: 'chapter', min: 1, max: 48, maxLine: 200 },
  urthofthenewsun: { title: "The Urth of the New Sun", unit: 'chapter', min: 1, max: 51, maxLine: 200 },
  thesilmarillion: { title: "The Silmarillion", unit: 'chapter', min: 1, max: 28, maxLine: 200 },
  fellowshipofthering: { title: "The Fellowship of the Ring", unit: 'chapter', min: 1, max: 22, maxLine: 200 },
  thetwotowers: { title: "The Two Towers", unit: 'chapter', min: 1, max: 21, maxLine: 200 },
  returnoftheking: { title: "The Return of the King", unit: 'chapter', min: 1, max: 19, maxLine: 200 },
};

const NEUROMANCER_CHAPTER_PAGE_RANGES = {
  1: [1, 29],
  2: [30, 45],
  3: [46, 59],
  4: [60, 76],
  5: [77, 86],
  6: [87, 92],
  7: [93, 107],
  8: [108, 120],
  9: [121, 131],
  10: [132, 147],
  11: [148, 163],
  12: [164, 170],
  13: [171, 177],
  14: [178, 189],
  15: [190, 202],
  16: [203, 217],
  17: [218, 229],
  18: [230, 242],
  19: [243, 249],
  20: [250, 260],
  21: [261, 265],
  22: [266, 274],
  23: [275, 285],
  24: [286, 290], // printed novel ends p.290; no pp.291-292 coda (former overflow annotations refiled to p.290)
};

/**
 * Recursively collects all JSON files under a directory.
 */
function getJsonFiles(dir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...getJsonFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      results.push(fullPath);
    }
  }

  return results.sort();
}

/**
 * Validates a single annotation JSON file against schema, path conventions, and copyright rules.
 */
function validateFile(filePath, validator, schema) {
  const errors = [];
  const relPath = path.relative(REPO_ROOT, filePath).split(path.sep).join('/');
  const parts = relPath.split('/');

  if (parts.length < 3 || parts[0] !== 'annotations') {
    errors.push(
      `File path '${relPath}' is invalid. Must be inside 'annotations/' with valid book/work hierarchy.`
    );
    return errors;
  }

  let expectedWork = null;
  let expectedBook = null;
  let expectedChap = null;
  let expectedPart = null;
  let expectedEpisode = null;
  let expectedCanto = null;
  let expectedSection = null;
  let expectedNote = null;
  let expectedPage = null;

  const isLegacyFW = DIR_BOOK_PATTERN.test(parts[1]);

  if (isLegacyFW) {
    // Legacy Finnegans Wake format: annotations/book_<B>/chapter_<C>/page_<PPP>.json
    if (parts.length !== 4) {
      errors.push(
        `File path '${relPath}' is invalid. Expected format: 'annotations/book_<B>/chapter_<C>/page_<PPP>.json'`
      );
      return errors;
    }

    const bookMatch = DIR_BOOK_PATTERN.exec(parts[1]);
    const chapMatch = DIR_CHAPTER_PATTERN.exec(parts[2]);
    const pageMatch = PAGE_FILE_PATTERN.exec(parts[3]);

    if (!bookMatch) {
      errors.push(`Invalid book folder '${parts[1]}'. Expected 'book_1' through 'book_4'.`);
    }
    if (!chapMatch) {
      errors.push(`Invalid chapter folder '${parts[2]}'. Expected 'chapter_1' through 'chapter_8'.`);
    }
    if (!pageMatch) {
      errors.push(`Invalid page filename '${parts[3]}'. Expected 3-digit zero-padded name like 'page_003.json'.`);
    }

    expectedBook = bookMatch ? parseInt(bookMatch[1], 10) : null;
    expectedChap = chapMatch ? parseInt(chapMatch[1], 10) : null;
    expectedPage = pageMatch ? parseInt(pageMatch[1], 10) : null;
  } else {
    // Multi-work library format: annotations/<workId>/...
    expectedWork = parts[1];
    const fileName = parts[parts.length - 1];
    const pageMatch = PAGE_FILE_PATTERN.exec(fileName);
    if (!pageMatch) {
      errors.push(`Invalid page filename '${fileName}'. Expected zero-padded name like 'page_001.json'.`);
    } else {
      expectedPage = parseInt(pageMatch[1], 10);
    }

    for (let i = 2; i < parts.length - 1; i++) {
      const seg = parts[i];
      const partM = /^part_(\d+)$/.exec(seg);
      const epM = /^episode_(\d+)$/.exec(seg);
      const bookM = /^book_(\d+)$/.exec(seg);
      const chapM = /^chapter_(\d+)$/.exec(seg);
      const cantoM = /^canto_(\d+)$/.exec(seg);
      const sectionM = /^section_(\d+)$/.exec(seg);
      const noteM = /^note_(\d+)$/.exec(seg);
      if (partM) expectedPart = parseInt(partM[1], 10);
      else if (epM) expectedEpisode = parseInt(epM[1], 10);
      else if (bookM) expectedBook = parseInt(bookM[1], 10);
      else if (chapM) expectedChap = parseInt(chapM[1], 10);
      else if (cantoM) expectedCanto = parseInt(cantoM[1], 10);
      else if (sectionM) expectedSection = parseInt(sectionM[1], 10);
      else if (noteM) expectedNote = parseInt(noteM[1], 10);
    }
  }

  // 2. JSON Parse and Schema Validation
  let data;
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    data = JSON.parse(fileContent);
  } catch (exc) {
    return [`Malformed JSON in '${relPath}': ${exc.message}`];
  }

  const validationResult = validator.validate(data, schema);
  if (!validationResult.valid) {
    for (const err of validationResult.errors) {
      const loc = err.property ? err.property : 'root';
      errors.push(`Schema violation in '${relPath}' at [${loc}]: ${err.message}`);
    }
    return errors;
  }

  // 3. Path vs Content Coherence
  const norm = (w) => (w || '').replace(/[-_]/g, '').toLowerCase();
  if (isLegacyFW) {
    if (data.work && norm(data.work) !== 'finneganswake') {
      errors.push(`Mismatch in '${relPath}': legacy Finnegans Wake folder cannot have work '${data.work}'.`);
    }
    if (expectedBook !== null && data.book !== expectedBook) {
      errors.push(`Mismatch in '${relPath}': book folder is ${expectedBook} but JSON 'book' is ${data.book}.`);
    }
    if (expectedChap !== null && data.chapter !== expectedChap) {
      errors.push(`Mismatch in '${relPath}': chapter folder is ${expectedChap} but JSON 'chapter' is ${data.chapter}.`);
    }
  } else {
    if (expectedWork) {
      const normExpected = norm(expectedWork);
      const normData = norm(data.work);
      if (!data.work && normExpected !== 'finneganswake') {
        errors.push(`Missing 'work' in '${relPath}': expected '${expectedWork}'.`);
      } else if (data.work && normData !== normExpected) {
        errors.push(`Mismatch in '${relPath}': directory work is '${expectedWork}' but JSON 'work' is '${data.work}'.`);
      }
    }
    if (expectedPart !== null && data.part !== undefined && data.part !== expectedPart) {
      errors.push(`Mismatch in '${relPath}': part folder is ${expectedPart} but JSON 'part' is ${data.part}.`);
    }
    if (expectedEpisode !== null && data.episode !== undefined && data.episode !== expectedEpisode) {
      errors.push(`Mismatch in '${relPath}': episode folder is ${expectedEpisode} but JSON 'episode' is ${data.episode}.`);
    }
    if (expectedBook !== null && typeof data.book === 'number' && data.book !== expectedBook) {
      errors.push(`Mismatch in '${relPath}': book folder is ${expectedBook} but JSON 'book' is ${data.book}.`);
    }
    if (expectedChap !== null && data.chapter !== undefined && data.chapter !== expectedChap) {
      errors.push(`Mismatch in '${relPath}': chapter folder is ${expectedChap} but JSON 'chapter' is ${data.chapter}.`);
    }
    if (expectedCanto !== null && data.canto !== undefined && data.canto !== expectedCanto && norm(expectedWork) !== 'palefire') {
      errors.push(`Mismatch in '${relPath}': canto folder is ${expectedCanto} but JSON 'canto' is ${data.canto}.`);
    }
    if (expectedSection !== null && data.section !== undefined && data.section !== expectedSection) {
      errors.push(`Mismatch in '${relPath}': section folder is ${expectedSection} but JSON 'section' is ${data.section}.`);
    }
    if (expectedNote !== null && data.note !== undefined && data.note !== expectedNote) {
      errors.push(`Mismatch in '${relPath}': note folder is ${expectedNote} but JSON 'note' is ${data.note}.`);
    }
  }

  if (expectedPage !== null && data.page_number !== expectedPage) {
    errors.push(
      `Mismatch in '${relPath}': file name implies page ${expectedPage} but JSON 'page_number' is ${data.page_number}.`
    );
  }

  // Canonical Page Boundary Verification
  const workNormalized = norm(data.work || expectedWork || (isLegacyFW ? 'finneganswake' : ''));
  if (workNormalized === 'finneganswake' && data.book && data.chapter) {
    const key = `${data.book}:${data.chapter}`;
    const range = FW_CHAPTER_PAGE_RANGES[key];
    if (range && (data.page_number < range[0] || data.page_number > range[1])) {
      errors.push(
        `Boundary violation in '${relPath}': page ${data.page_number} is outside canonical range for Book ${data.book} Chapter ${data.chapter} (${range[0]}–${range[1]}).`
      );
    }
  } else if (workNormalized === 'ulysses' && data.episode) {
    const range = ULYSSES_EPISODE_PAGE_RANGES[data.episode];
    if (range && (data.page_number < range[0] || data.page_number > range[1])) {
      errors.push(
        `Boundary violation in '${relPath}': page ${data.page_number} is outside canonical range for Episode ${data.episode} (${range[0]}–${range[1]}).`
      );
    }
  } else if (workNormalized === 'inferno') {
    // Canto = page unit: page_number must equal canto, 1-34.
    if (!data.canto || data.page_number !== data.canto || !INFERNO_CANTO_LINE_COUNTS[data.canto]) {
      errors.push(
        `Boundary violation in '${relPath}': Inferno page_number (${data.page_number}) must equal canto (${data.canto}), 1-34.`
      );
    }
  } else if (CHAPTER_UNIT_WORKS[workNormalized]) {
    const spec = CHAPTER_UNIT_WORKS[workNormalized];
    if (!data.chapter || data.page_number !== data.chapter || data.chapter < 1 || data.chapter > spec.chapters) {
      errors.push(
        `Boundary violation in '${relPath}': ${spec.title} page_number (${data.page_number}) must equal chapter (${data.chapter}), 1-${spec.chapters}.`
      );
    }
  } else if (UNIT_WORKS[workNormalized]) {
    const spec = UNIT_WORKS[workNormalized];
    // Infinite Jest sections 97-192 carry Carlisle circle-chapter in
    // 'chapter' and no 'section' field; the section_XXX folder (checked
    // above in validate.js) is then the unit authority.
    const unitVal = data[spec.unit] !== undefined ? data[spec.unit] : data.page_number;
    if (unitVal === undefined || data.page_number !== unitVal || unitVal < spec.min || unitVal > spec.max) {
      errors.push(
        `Boundary violation in '${relPath}': ${spec.title} page_number (${data.page_number}) must equal ${spec.unit} (${unitVal}), ${spec.min}-${spec.max}.`
      );
    }
  } else if (workNormalized === 'neuromancer' && data.chapter) {
    const range = NEUROMANCER_CHAPTER_PAGE_RANGES[data.chapter];
    if (range && (data.page_number < range[0] || data.page_number > range[1])) {
      errors.push(
        `Boundary violation in '${relPath}': page ${data.page_number} is outside canonical range for Chapter ${data.chapter} (${range[0]}–${range[1]}).`
      );
    }
  }

  // 4. Copyright Guardrails & Semantic Annotation Checks
  const seenIds = new Set();
  let prevLine = 0;
  const annotations = Array.isArray(data.annotations) ? data.annotations : [];

  for (let idx = 0; idx < annotations.length; idx++) {
    const ann = annotations[idx];
    const annId = ann.id || '';
    const lineNum = typeof ann.line_number === 'number' ? ann.line_number : 0;
    const target = ann.target_phrase || '';

    // Uniqueness of ID within the page file
    if (seenIds.has(annId)) {
      errors.push(`Duplicate annotation id '${annId}' in '${relPath}' at index ${idx}.`);
    }
    seenIds.add(annId);

    // ID prefix consistency: ID should start with PPP.LL
    const expectedPrefix = `${String(data.page_number).padStart(3, '0')}.${String(lineNum).padStart(2, '0')}`;
    const expectedPrefix3 = `${String(data.page_number).padStart(3, '0')}.${String(lineNum).padStart(3, '0')}`;
    if (!annId.startsWith(expectedPrefix) && !annId.startsWith(expectedPrefix3)) {
      errors.push(
        `Annotation id '${annId}' in '${relPath}' does not start with expected page/line prefix '${expectedPrefix}'.`
      );
    }

    // Non-decreasing line order check for readability & DB indexing
    if (lineNum < prevLine) {
      errors.push(
        `Annotations in '${relPath}' should be in non-decreasing order of line_number (found line ${lineNum} after line ${prevLine}).`
      );
    }
    prevLine = lineNum;

    // Inferno: verse line must exist in the canto
    if (workNormalized === 'inferno' && data.canto && INFERNO_CANTO_LINE_COUNTS[data.canto]) {
      if (lineNum < 1 || lineNum > INFERNO_CANTO_LINE_COUNTS[data.canto]) {
        errors.push(
          `Boundary violation in '${relPath}': line ${lineNum} is outside Inferno Canto ${data.canto} (1-${INFERNO_CANTO_LINE_COUNTS[data.canto]}).`
        );
      }
    }

    // Chapter-unit works: synthetic line coordinate bound (generous)
    if (CHAPTER_UNIT_WORKS[workNormalized] && (lineNum < 1 || lineNum > CHAPTER_UNIT_MAX_LINE)) {
      errors.push(
        `Boundary violation in '${relPath}': line ${lineNum} is outside ${CHAPTER_UNIT_WORKS[workNormalized].title} chapter ${data.chapter} (1-${CHAPTER_UNIT_MAX_LINE}).`
      );
    }

    // Unit works: per-work line bound (see UNIT_WORKS)
    if (UNIT_WORKS[workNormalized] && (lineNum < 1 || lineNum > UNIT_WORKS[workNormalized].maxLine)) {
      errors.push(
        `Boundary violation in '${relPath}': line ${lineNum} is outside ${UNIT_WORKS[workNormalized].title} (1-${UNIT_WORKS[workNormalized].maxLine}).`
      );
    }

    // Strict target_phrase length safeguard to avoid pasting copyrighted chunks
    if (target.length > MAX_TARGET_PHRASE_LEN) {
      errors.push(
        `target_phrase in '${relPath}' for ID '${annId}' exceeds maximum allowed length of ${MAX_TARGET_PHRASE_LEN} chars. ` +
          'Do NOT store full sentences or book passages (U.S. copyright protection).'
      );
    }

    // annotation_text length cap
    const annotationText = typeof ann.annotation_text === 'string' ? ann.annotation_text : '';
    if (annotationText.length > MAX_ANNOTATION_TEXT_LEN) {
      errors.push(
        `annotation_text in '${relPath}' for ID '${annId}' exceeds maximum allowed length of ${MAX_ANNOTATION_TEXT_LEN} chars (${annotationText.length} chars). ` +
          'Keep glosses concise; split long analysis across annotations or link a source.'
      );
    }

    // Guard against multiline blocks in target_phrase
    if (target.includes('\n') || target.includes('\r')) {
      errors.push(
        `target_phrase in '${relPath}' for ID '${annId}' contains newlines. ` +
          'Keep target_phrase to short single-line lemmas or anchor phrases.'
      );
    }

    // Strict isolation safeguard: annotation item work must match file work
    const targetWorkForFile = isLegacyFW ? 'finnegans-wake' : (expectedWork || data.work);
    if (ann.work && targetWorkForFile && ann.work !== targetWorkForFile) {
      errors.push(
        `Annotation id '${annId}' in '${relPath}' specifies work '${ann.work}' which does not match expected file work '${targetWorkForFile}'.`
      );
    }
  }

  return errors;
}

/**
 * Parses command line arguments.
 */
function parseArgs(argv) {
  let schemaPath = DEFAULT_SCHEMA_PATH;
  let targetPath = ANNOTATIONS_DIR;

  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--schema' && i + 1 < argv.length) {
      schemaPath = path.resolve(argv[++i]);
    } else if (arg === '--path' && i + 1 < argv.length) {
      targetPath = path.resolve(argv[++i]);
    } else if (arg === '-h' || arg === '--help') {
      console.log('Usage: node validate.js [options]');
      console.log('Options:');
      console.log('  --schema <file>   Path to JSON Schema file (default: schemas/page-annotation.schema.json)');
      console.log('  --path <path>     Path to annotation directory or individual JSON file (default: annotations/)');
      console.log('  -h, --help        Show this help message');
      process.exit(0);
    } else if (!arg.startsWith('-')) {
      targetPath = path.resolve(arg);
    }
  }

  return { schemaPath, targetPath };
}

function main() {
  const { schemaPath, targetPath } = parseArgs(process.argv);

  if (!fs.existsSync(schemaPath) || !fs.statSync(schemaPath).isFile()) {
    console.error(`ERROR: Schema not found at ${schemaPath}`);
    process.exit(1);
  }

  let schema;
  try {
    schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
  } catch (err) {
    console.error(`ERROR: Failed to parse schema JSON: ${err.message}`);
    process.exit(1);
  }

  const validator = new Validator();

  let targetFiles = [];
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: Target path does not exist: ${targetPath}`);
    process.exit(1);
  }

  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    targetFiles.push(targetPath);
  } else if (stat.isDirectory()) {
    targetFiles = getJsonFiles(targetPath);
  }

  if (targetFiles.length === 0) {
    console.log(`No JSON files found to validate in '${targetPath}'.`);
    process.exit(0);
  }

  console.log(`Validating ${targetFiles.length} annotation file(s)...`);
  const allErrors = {};

  for (const filePath of targetFiles) {
    const errs = validateFile(filePath, validator, schema);
    if (errs && errs.length > 0) {
      const rel = path.relative(REPO_ROOT, filePath).split(path.sep).join('/');
      allErrors[rel] = errs;
    }
  }

  const errorFileCount = Object.keys(allErrors).length;
  if (errorFileCount > 0) {
    console.error(`\n❌ Validation FAILED with errors in ${errorFileCount} file(s):\n`);
    for (const [fpath, errs] of Object.entries(allErrors)) {
      console.error(`  File: ${fpath}`);
      for (const e of errs) {
        console.error(`    - ${e}`);
      }
      console.error();
    }
    process.exit(1);
  }

  console.log(`✅ All ${targetFiles.length} annotation file(s) passed validation successfully!`);
  process.exit(0);
}

if (require.main === module) {
  main();
}

module.exports = {
  validateFile,
  getJsonFiles,
  MAX_TARGET_PHRASE_LEN,
  UNIT_WORKS,
};
