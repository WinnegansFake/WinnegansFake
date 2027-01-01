/**
 * validator.ts
 * Book-agnostic linter and schema validation engine for literary annotation files.
 */

import fs from 'fs';
import path from 'path';
import { Validator as JsonSchemaValidator } from 'jsonschema';
import { getPageAnnotationJsonSchema } from '@winnegans/core';

export interface ValidationIssue {
  filePath?: string;
  id?: string;
  property?: string;
  message: string;
  severity: 'error' | 'warning';
}

export const FW_CHAPTER_PAGE_RANGES: Record<string, [number, number]> = {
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
export const ULYSSES_EPISODE_PAGE_RANGES: Record<number, [number, number]> = {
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

export const NEUROMANCER_CHAPTER_PAGE_RANGES: Record<number, [number, number]> = {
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

export const INFERNO_CANTO_LINE_COUNTS: Record<number, number> = {
  1: 136, 2: 142, 3: 136, 4: 151, 5: 142, 6: 115, 7: 130, 8: 130,
  9: 133, 10: 136, 11: 115, 12: 139, 13: 151, 14: 142, 15: 124, 16: 136,
  17: 136, 18: 136, 19: 133, 20: 130, 21: 139, 22: 151, 23: 148, 24: 151,
  25: 151, 26: 142, 27: 136, 28: 142, 29: 139, 30: 148, 31: 145, 32: 139,
  33: 157, 34: 139,
};

// Count Zero / Mona Lisa Overdrive: chapter = page unit (page_number =
// chapter, 1-36 / 1-45), line_number a synthetic coordinate within the
// chapter (corpus spreads lines 1-91; bound is generous).
export const CHAPTER_UNIT_WORKS: Record<string, { title: string; chapters: number }> = {
  countzero: { title: 'Count Zero', chapters: 36 },
  monalisaoverdrive: { title: 'Mona Lisa Overdrive', chapters: 45 },
};
export const CHAPTER_UNIT_MAX_LINE = 200;

// v4.0.0 + v5.0.0 unit works (mirrors validate.js UNIT_WORKS): page_number = unit,
// line bound per work (Pale Fire <=1000, Waste Land <=434, Moby-Dick/
// Odyssey paragraph generous, Dante exact canto lines, others <=200).
export const UNIT_WORKS: Record<string, { title: string; unit: string; min: number; max: number; maxLine: number }> = {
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

export function validatePageBoundaries(data: any): string[] {
  const errors: string[] = [];
  const norm = (w: string | undefined) => (w || '').replace(/[-_]/g, '').toLowerCase();
  const work = norm(data?.work || 'finneganswake');
  const pageNum = data?.page_number;

  if (typeof pageNum !== 'number') return errors;

  if (work === 'finneganswake' && data.book && data.chapter) {
    const key = `${data.book}:${data.chapter}`;
    const range = FW_CHAPTER_PAGE_RANGES[key];
    if (range && (pageNum < range[0] || pageNum > range[1])) {
      errors.push(`Page ${pageNum} is outside canonical range for Book ${data.book} Chapter ${data.chapter} (${range[0]}–${range[1]}).`);
    }
  } else if (work === 'ulysses' && data.episode) {
    const range = ULYSSES_EPISODE_PAGE_RANGES[data.episode];
    if (range && (pageNum < range[0] || pageNum > range[1])) {
      errors.push(`Page ${pageNum} is outside canonical range for Episode ${data.episode} (${range[0]}–${range[1]}).`);
    }
  } else if (work === 'inferno') {
    if (!data.canto || pageNum !== data.canto || !INFERNO_CANTO_LINE_COUNTS[data.canto]) {
      errors.push(`Inferno page_number (${pageNum}) must equal canto (${data.canto}), 1-34.`);
    } else if (Array.isArray(data.annotations)) {
      for (const ann of data.annotations) {
        if (typeof ann?.line_number === 'number' &&
            (ann.line_number < 1 || ann.line_number > INFERNO_CANTO_LINE_COUNTS[data.canto])) {
          errors.push(`Line ${ann.line_number} is outside Inferno Canto ${data.canto} (1-${INFERNO_CANTO_LINE_COUNTS[data.canto]}).`);
        }
      }
    }
  } else if (CHAPTER_UNIT_WORKS[work]) {
    const spec = CHAPTER_UNIT_WORKS[work];
    if (!data.chapter || pageNum !== data.chapter || data.chapter < 1 || data.chapter > spec.chapters) {
      errors.push(`${spec.title} page_number (${pageNum}) must equal chapter (${data.chapter}), 1-${spec.chapters}.`);
    } else if (Array.isArray(data.annotations)) {
      for (const ann of data.annotations) {
        if (typeof ann?.line_number === 'number' &&
            (ann.line_number < 1 || ann.line_number > CHAPTER_UNIT_MAX_LINE)) {
          errors.push(`Line ${ann.line_number} is outside ${spec.title} Chapter ${data.chapter} (1-${CHAPTER_UNIT_MAX_LINE}).`);
        }
      }
    }
  } else if (UNIT_WORKS[work]) {
    const spec = UNIT_WORKS[work];
    // Infinite Jest sections 97-192 carry Carlisle circle-chapter in
    // 'chapter' and no 'section' field; the section_XXX folder (checked
    // above in validate.js) is then the unit authority.
    const unitVal = data[spec.unit] !== undefined ? data[spec.unit] : data.page_number;
    if (unitVal === undefined || pageNum !== unitVal || unitVal < spec.min || unitVal > spec.max) {
      errors.push(`${spec.title} page_number (${pageNum}) must equal ${spec.unit} (${unitVal}), ${spec.min}-${spec.max}.`);
    } else if (Array.isArray(data.annotations)) {
      for (const ann of data.annotations) {
        if (typeof ann?.line_number === 'number' &&
            (ann.line_number < 1 || ann.line_number > spec.maxLine)) {
          errors.push(`Line ${ann.line_number} is outside ${spec.title} (1-${spec.maxLine}).`);
        }
      }
    }
  } else if (work === 'neuromancer' && data.chapter) {
    const range = NEUROMANCER_CHAPTER_PAGE_RANGES[data.chapter];
    if (range && (pageNum < range[0] || pageNum > range[1])) {
      errors.push(`Page ${pageNum} is outside canonical range for Chapter ${data.chapter} (${range[0]}–${range[1]}).`);
    }
  }
  return errors;
}

export interface ValidatorOptions {
  /**
   * Custom JSON Schema. Defaults to @winnegans/core standard schema.
   */
  schema?: Record<string, unknown>;

  /**
   * Maximum characters permitted in target_phrase to prevent copyright infringement.
   * Default: 150.
   */
  maxTargetPhraseLength?: number;

  /**
   * Minimum characters required for annotation gloss text.
   * Default: 10.
   */
  minAnnotationTextLength?: number;

  /**
   * Maximum characters permitted in annotation gloss text.
   * Default: 2000 (corpus max at cap introduction: 876).
   */
  maxAnnotationTextLength?: number;

  /**
   * Maximum allowed line number on a page.
   * Default: 200 (Inferno cantos run 115-157 verse lines).
   */
  maxLinesPerPage?: number;

  /**
   * Forbid multiline strings in target phrases.
   * Default: true.
   */
  forbidNewlinesInPhrase?: boolean;

  /**
   * Require annotations to appear in non-decreasing line order.
   * Default: true.
   */
  requireNonDecreasingLines?: boolean;

  /**
   * Validate that annotation IDs start with standard page/line coordinate prefix (e.g. PPP.LL).
   * Default: true.
   */
  requireCoordinatePrefix?: boolean;

  /**
   * Enforce canonical page boundary limits per chapter or episode.
   * Default: true.
   */
  enforcePageBoundaries?: boolean;

  /**
   * Optional custom function to validate directory and filename paths.
   */
  validatePath?: (filePath: string, parsedData: any) => string[];
}

export class AnnotationValidator {
  private options: Required<Omit<ValidatorOptions, 'schema' | 'validatePath'>> & {
    schema: Record<string, unknown>;
    validatePath?: (filePath: string, parsedData: any) => string[];
  };
  private jsonValidator: JsonSchemaValidator;

  constructor(options: ValidatorOptions = {}) {
    const maxTargetPhraseLength = options.maxTargetPhraseLength ?? 150;
    const minAnnotationTextLength = options.minAnnotationTextLength ?? 10;
    const maxAnnotationTextLength = options.maxAnnotationTextLength ?? 2000;
    const maxLinesPerPage = options.maxLinesPerPage ?? 1000; // Pale Fire poem lines run to 1000; per-work bounds in UNIT_WORKS

    const schema = options.schema ?? getPageAnnotationJsonSchema({
      maxTargetPhraseLength,
      minAnnotationTextLength,
      maxAnnotationTextLength,
      maxLinesPerPage,
    });

    this.options = {
      schema,
      maxTargetPhraseLength,
      minAnnotationTextLength,
      maxAnnotationTextLength,
      maxLinesPerPage,
      forbidNewlinesInPhrase: options.forbidNewlinesInPhrase ?? true,
      requireNonDecreasingLines: options.requireNonDecreasingLines ?? true,
      requireCoordinatePrefix: options.requireCoordinatePrefix ?? true,
      enforcePageBoundaries: options.enforcePageBoundaries ?? true,
      validatePath: options.validatePath,
    };

    this.jsonValidator = new JsonSchemaValidator();
  }

  /**
   * Validates parsed JSON page data against schema and linguistic/copyright rules.
   */
  public validateData(data: any, filePath?: string): ValidationIssue[] {
    const issues: ValidationIssue[] = [];

    // 1. JSON Schema validation
    const schemaResult = this.jsonValidator.validate(data, this.options.schema);
    if (!schemaResult.valid) {
      for (const err of schemaResult.errors) {
        issues.push({
          filePath,
          property: err.property || 'root',
          message: `Schema violation: ${err.message}`,
          severity: 'error',
        });
      }
      if (!Array.isArray(data?.annotations)) {
        return issues;
      }
    }

    // 2. Canonical page boundary validation
    if (this.options.enforcePageBoundaries) {
      const boundaryErrs = validatePageBoundaries(data);
      for (const bErr of boundaryErrs) {
        issues.push({
          filePath,
          property: 'page_number',
          message: `Boundary violation: ${bErr}`,
          severity: 'error',
        });
      }
    }

    // 3. Custom path coherence validation if handler provided
    if (filePath && this.options.validatePath) {
      const pathErrs = this.options.validatePath(filePath, data);
      for (const msg of pathErrs) {
        issues.push({ filePath, message: msg, severity: 'error' });
      }
    }

    // 3. Semantic & copyright checks on annotations array
    const annotations = Array.isArray(data.annotations) ? data.annotations : [];
    const seenIds = new Set<string>();
    let prevLine = 0;

    for (let idx = 0; idx < annotations.length; idx++) {
      const ann = annotations[idx];
      const annId = ann.id || `index_${idx}`;
      const lineNum = typeof ann.line_number === 'number' ? ann.line_number : 0;
      const target = ann.target_phrase || '';

      // ID uniqueness
      if (seenIds.has(annId)) {
        issues.push({
          filePath,
          id: annId,
          message: `Duplicate annotation id '${annId}' at index ${idx}.`,
          severity: 'error',
        });
      }
      seenIds.add(annId);

      // Coordinate prefix check
      if (this.options.requireCoordinatePrefix && typeof data.page_number === 'number') {
        const expectedPrefix = `${String(data.page_number).padStart(3, '0')}.${String(lineNum).padStart(2, '0')}`;
        const expectedPrefix3 = `${String(data.page_number).padStart(3, '0')}.${String(lineNum).padStart(3, '0')}`;
        if (!annId.startsWith(expectedPrefix) && !annId.startsWith(expectedPrefix3)) {
          issues.push({
            filePath,
            id: annId,
            message: `Annotation id '${annId}' does not start with expected coordinate prefix '${expectedPrefix}'.`,
            severity: 'error',
          });
        }
      }

      // Line ordering
      if (this.options.requireNonDecreasingLines && lineNum < prevLine) {
        issues.push({
          filePath,
          id: annId,
          message: `Annotation line order error: found line ${lineNum} after line ${prevLine}. Annotations must be sorted by line_number.`,
          severity: 'error',
        });
      }
      prevLine = lineNum;

      // Copyright safeguard: target phrase length
      if (target.length > this.options.maxTargetPhraseLength) {
        issues.push({
          filePath,
          id: annId,
          message: `Target phrase exceeds max allowed length of ${this.options.maxTargetPhraseLength} characters (${target.length} chars). Do not include full copyrighted sentences.`,
          severity: 'error',
        });
      }

      // annotation_text length cap (schema also enforces; explicit
      // check gives a clearer message and covers custom schemas)
      const annotationText = typeof ann.annotation_text === 'string' ? ann.annotation_text : '';
      if (annotationText.length > this.options.maxAnnotationTextLength) {
        issues.push({
          filePath,
          id: annId,
          message: `Annotation text exceeds max allowed length of ${this.options.maxAnnotationTextLength} characters (${annotationText.length} chars). Keep glosses concise.`,
          severity: 'error',
        });
      }

      // Multiline check
      if (this.options.forbidNewlinesInPhrase && (target.includes('\n') || target.includes('\r'))) {
        issues.push({
          filePath,
          id: annId,
          message: `Target phrase for '${annId}' contains newlines. Anchor phrases must be single-line tokens.`,
          severity: 'error',
        });
      }
    }

    return issues;
  }

  /**
   * Validates a single annotation JSON file from disk.
   */
  public validateFile(filePath: string): ValidationIssue[] {
    let data: any;
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      data = JSON.parse(content);
    } catch (err: any) {
      return [{
        filePath,
        message: `Malformed JSON: ${err.message}`,
        severity: 'error',
      }];
    }

    return this.validateData(data, filePath);
  }

  /**
   * Validates an entire directory of annotation files recursively.
   */
  public validateDirectory(dirPath: string): Map<string, ValidationIssue[]> {
    const results = new Map<string, ValidationIssue[]>();
    const files = this.collectJsonFiles(dirPath);

    for (const file of files) {
      const issues = this.validateFile(file);
      if (issues.length > 0) {
        results.set(file, issues);
      }
    }

    return results;
  }

  /**
   * Recursively finds all .json files in a directory.
   */
  public collectJsonFiles(dirPath: string): string[] {
    const files: string[] = [];
    if (!fs.existsSync(dirPath)) return files;

    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dirPath, ent.name);
      if (ent.isDirectory()) {
        files.push(...this.collectJsonFiles(full));
      } else if (ent.isFile() && ent.name.endsWith('.json')) {
        files.push(full);
      }
    }

    return files.sort();
  }
}
