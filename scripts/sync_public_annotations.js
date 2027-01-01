#!/usr/bin/env node
/**
 * scripts/sync_public_annotations.js
 *
 * Synchronizes all page annotation JSON files from annotations/book_<B>/chapter_<C>/page_<PPP>.json
 * into web/public/annotations/page_<PPP>.json for static site export.
 */

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '..');
const SOURCE_DIR = path.join(REPO_ROOT, 'annotations');
const TARGET_DIR = path.join(REPO_ROOT, 'web', 'public', 'annotations');

function syncAnnotations() {
  if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR, { recursive: true });
  }

  let count = 0;
  const searchIndex = [];
  const workCounts = {};

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full);
      } else if (ent.isFile() && ent.name.endsWith('.json')) {
        const rel = path.relative(SOURCE_DIR, full).split(path.sep).join('/');
        const isLegacyFW = rel.startsWith('book_');
        const rawWorkId = isLegacyFW ? 'finneganswake' : rel.split('/')[0];
        const isFW = isLegacyFW || rawWorkId === 'finneganswake' || rawWorkId === 'finnegans-wake';
        const workId = isFW ? 'finneganswake' : rawWorkId;

        workCounts[workId] = (workCounts[workId] || 0) + 1;

        // 1. If FW, copy directly to web/public/annotations/page_PPP.json and finnegans-wake/ for backward compat
        if (isFW) {
          const destLegacy = path.join(TARGET_DIR, ent.name);
          fs.copyFileSync(full, destLegacy);

          const fwHyphenDir = path.join(TARGET_DIR, 'finnegans-wake');
          if (!fs.existsSync(fwHyphenDir)) {
            fs.mkdirSync(fwHyphenDir, { recursive: true });
          }
          fs.copyFileSync(full, path.join(fwHyphenDir, ent.name));
        }

        // 2. Always copy to work-scoped destination: web/public/annotations/<workId>/page_PPP.json
        const workTargetDir = path.join(TARGET_DIR, workId);
        if (!fs.existsSync(workTargetDir)) {
          fs.mkdirSync(workTargetDir, { recursive: true });
        }
        const workDest = path.join(workTargetDir, ent.name);
        fs.copyFileSync(full, workDest);

        count++;

        try {
          const raw = fs.readFileSync(full, 'utf8');
          const content = JSON.parse(raw);
          const pageMatch = ent.name.match(/page_(\d+)\.json/);
          const pageNum = pageMatch ? parseInt(pageMatch[1], 10) : content.page_number;

          if (content.annotations && Array.isArray(content.annotations)) {
            for (const ann of content.annotations) {
              const scholars = [];
              if (ann.author) scholars.push(ann.author);
              if (ann.contributors && Array.isArray(ann.contributors)) {
                scholars.push(...ann.contributors);
              }
              if (ann.citations && Array.isArray(ann.citations)) {
                for (const cit of ann.citations) {
                  if (typeof cit === 'string') {
                    scholars.push(cit);
                  } else if (cit && cit.author) {
                    scholars.push(cit.author);
                  }
                }
              }
              if (ann.sources && Array.isArray(ann.sources)) {
                for (const src of ann.sources) {
                  scholars.push(src.split('.')[0]);
                }
              }

              const lemma = ann.target_phrase || ann.target_text || '';
              const gloss = ann.annotation_text || ann.note || '';
              const registers = ann.categories || ann.registers || [];
              const tags = ann.tags || ann.categories || [];

              searchIndex.push({
                id: ann.id,
                work: workId,
                page: pageNum,
                line: ann.line_number,
                episode: content.episode !== undefined ? content.episode : undefined,
                part: content.part !== undefined ? content.part : undefined,
                chapter: content.chapter !== undefined ? content.chapter : undefined,
                canto: content.canto !== undefined ? content.canto : undefined,
                book: content.book !== undefined ? content.book : undefined,
                section: content.section !== undefined ? content.section : undefined,
                note: content.note !== undefined ? content.note : undefined,
                title: content.title || content.unit_title || undefined,
                poemLine: content.poem_line !== undefined ? content.poem_line : undefined,
                lemma,
                quote: ann.quote || lemma,
                gloss,
                registers,
                tags,
                scholars: Array.from(new Set(scholars)),
                hasExternalLinks: Boolean(ann.external_links && ann.external_links.length > 0),
                externalLinks: ann.external_links || [],
                displayAuthor:
                  ann.author ||
                  (ann.contributors && ann.contributors[0]) ||
                  (ann.citations && ann.citations[0]
                    ? typeof ann.citations[0] === 'string'
                      ? ann.citations[0]
                      : ann.citations[0].author
                    : undefined),
              });
            }
          }
        } catch (err) {
          // ignore parse errors for non-page JSONs
        }
      }
    }
  }

  walk(SOURCE_DIR);
  console.log(`✅ Synchronized ${count} annotation files across works:`, workCounts);

  // Compile coverage matrix for all works
  const coverageMatrix = {
    generatedAt: new Date().toISOString(),
    stats: {},
    pages: {}
  };

  const canonicalTotals = {
    finneganswake: 628,
    ulysses: 732,
    neuromancer: 290,
    inferno: 34, // canto = page unit
    'count-zero': 36, // chapter = page unit
    'mona-lisa-overdrive': 45, // chapter = page unit
    'purgatorio': 33, // canto = page unit
    'paradiso': 33, // canto = page unit
    'virtual-light': 39, // chapter = page unit
    'idoru': 46, // chapter = page unit
    'all-tomorrows-parties': 73, // chapter = page unit
    'odyssey': 24, // book = page unit
    'moby-dick': 137, // chapter = page unit
    'waste-land': 5, // section = page unit
    'gravitys-rainbow': 73, // episode = page unit
    'infinite-jest': 192, // section = page unit
    'pale-fire': 129, // note = page unit
    'house-of-leaves': 39, // chapter = page unit
    'dune': 48, // chapter = page unit
    'shadow-of-the-torturer': 35, // chapter = page unit
    'claw-of-the-conciliator': 31, // chapter = page unit
    'sword-of-the-lictor': 38, // chapter = page unit
    'citadel-of-the-autarch': 38, // chapter = page unit
    'canticle-for-leibowitz': 30, // chapter = page unit
    'iliad': 24, // book = page unit
    'aeneid': 12, // book = page unit
    'don-quixote': 126, // chapter = page unit
    'tristram-shandy': 58, // chapter-group = page unit
    '2666': 50, // section = page unit
    'underworld': 45, // chapter = page unit
    'the-recognitions': 22, // chapter = page unit
    'ada': 69, // chapter = page unit
    'pattern-recognition': 43, // chapter = page unit
    'spook-country': 84, // chapter = page unit
    'zero-history': 87, // chapter = page unit
    'dune-messiah': 26, // chapter = page unit
    'children-of-dune': 64, // chapter = page unit
    'god-emperor-of-dune': 52, // chapter = page unit
    'heretics-of-dune': 47, // chapter = page unit
    'chapterhouse-dune': 48, // chapter = page unit
    'urth-of-the-new-sun': 51, // chapter = page unit
    'the-silmarillion': 28, // chapter = page unit
    'fellowship-of-the-ring': 22, // chapter = page unit
    'the-two-towers': 21, // chapter = page unit
    'return-of-the-king': 19, // chapter = page unit
  };

  for (const [wId, total] of Object.entries(canonicalTotals)) {
    coverageMatrix.stats[wId] = {
      totalPages: total,
      annotatedPages: 0,
      totalAnnotations: 0,
      richPages: 0,     // 5+
      standardPages: 0, // 2-4
      sparsePages: 0,   // 1
      emptyPages: 0,    // 0
      coveragePercentage: 0,
    };
    coverageMatrix.pages[wId] = [];
  }

  // Populate coverage matrix from files
  function indexCoverage(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        indexCoverage(full);
      } else if (ent.isFile() && ent.name.endsWith('.json')) {
        const rel = path.relative(SOURCE_DIR, full).split(path.sep).join('/');
        const isLegacyFW = rel.startsWith('book_');
        const rawWorkId = isLegacyFW ? 'finneganswake' : rel.split('/')[0];
        const isFW = isLegacyFW || rawWorkId === 'finneganswake' || rawWorkId === 'finnegans-wake';
        const workId = isFW ? 'finneganswake' : rawWorkId;

        try {
          const raw = fs.readFileSync(full, 'utf8');
          const content = JSON.parse(raw);
          const pageMatch = ent.name.match(/page_(\d+)\.json/);
          const pageNum = pageMatch ? parseInt(pageMatch[1], 10) : content.page_number;
          const annotations = Array.isArray(content.annotations) ? content.annotations : [];
          const count = annotations.length;

          const registers = new Set();
          const scholars = new Set();
          const lines = new Set();

          for (const a of annotations) {
            if (a.line_number) lines.add(a.line_number);
            const cats = a.categories || a.registers || [];
            cats.forEach(c => registers.add(c));
            if (a.author) scholars.add(a.author);
            if (a.contributors) a.contributors.forEach(c => scholars.add(c));
            if (a.sources) a.sources.forEach(s => scholars.add(s.split('.')[0]));
          }

          const density = count >= 5 ? 'rich' : count >= 2 ? 'standard' : count === 1 ? 'sparse' : 'empty';

          if (coverageMatrix.pages[workId]) {
            coverageMatrix.pages[workId].push({
              page: pageNum,
              book: content.book || content.part,
              chapter: content.chapter ?? content.episode ?? content.canto ?? content.section ?? content.note ?? content.book,
              count,
              density,
              annotatedLines: Array.from(lines).sort((a,b) => a-b),
              registers: Array.from(registers).slice(0, 5),
              scholars: Array.from(scholars).slice(0, 5)
            });
          }
        } catch (e) {
          // ignore
        }
      }
    }
  }

  indexCoverage(SOURCE_DIR);

  for (const [wId, pageList] of Object.entries(coverageMatrix.pages)) {
    pageList.sort((a,b) => a.page - b.page);
    const stat = coverageMatrix.stats[wId];
    if (stat) {
      stat.annotatedPages = pageList.length;
      stat.emptyPages = Math.max(0, stat.totalPages - pageList.length);
      stat.coveragePercentage = Number(((stat.annotatedPages / stat.totalPages) * 100).toFixed(1));
      for (const p of pageList) {
        stat.totalAnnotations += p.count;
        if (p.density === 'rich') stat.richPages++;
        else if (p.density === 'standard') stat.standardPages++;
        else if (p.density === 'sparse') stat.sparsePages++;
      }
    }
  }

  const coverageDest = path.join(REPO_ROOT, 'web', 'public', 'coverage_matrix.json');
  fs.writeFileSync(coverageDest, JSON.stringify(coverageMatrix, null, 2), 'utf8');
  console.log(`✅ Built coverage matrix at web/public/coverage_matrix.json`);

  // Write compiled search index (monolithic and per-work chunked)
  const indexDest = path.join(REPO_ROOT, 'web', 'public', 'search_index.json');
  fs.writeFileSync(indexDest, JSON.stringify(searchIndex), 'utf8');

  const perWorkCounts = {};
  for (const wId of Object.keys(canonicalTotals)) {
    const items = searchIndex.filter((item) => item.work === wId);
    perWorkCounts[wId] = items.length;
    fs.writeFileSync(path.join(REPO_ROOT, 'web', 'public', `search_index_${wId}.json`), JSON.stringify(items), 'utf8');
  }
  console.log(`✅ Built search index with ${searchIndex.length} annotations at web/public/search_index.json (${Object.entries(perWorkCounts).map(([k, v]) => `${k}: ${v}`).join(', ')})`);

  // Write works.json catalog
  let allWorks = [];
  try {
    const core = require('../packages/core/dist/index.js');
    if (core && typeof core.getAllWorks === 'function') {
      allWorks = core.getAllWorks();
    }
  } catch {
    // fallback if core dist is not yet built
    allWorks = [
      { id: 'finnegans-wake', title: 'Finnegans Wake', totalPages: 628 },
      { id: 'ulysses', title: 'Ulysses', totalPages: 732 },
      { id: 'neuromancer', title: 'Neuromancer', totalPages: 290 },
      { id: 'inferno', title: "Dante's Inferno", totalPages: 34 },
      { id: 'count-zero', title: 'Count Zero', totalPages: 36 },
      { id: 'mona-lisa-overdrive', title: 'Mona Lisa Overdrive', totalPages: 45 },
      { id: 'purgatorio', title: "Dante's Purgatorio", totalPages: 33 },
      { id: 'paradiso', title: "Dante's Paradiso", totalPages: 33 },
      { id: 'virtual-light', title: "Virtual Light", totalPages: 39 },
      { id: 'idoru', title: "Idoru", totalPages: 46 },
      { id: 'all-tomorrows-parties', title: "All Tomorrow's Parties", totalPages: 73 },
      { id: 'odyssey', title: "The Odyssey", totalPages: 24 },
      { id: 'moby-dick', title: "Moby-Dick; or, The Whale", totalPages: 136 },
      { id: 'waste-land', title: "The Waste Land", totalPages: 5 },
      { id: 'gravitys-rainbow', title: "Gravity's Rainbow", totalPages: 73 },
      { id: 'infinite-jest', title: "Infinite Jest", totalPages: 192 },
      { id: 'pale-fire', title: "Pale Fire", totalPages: 129 },
      { id: 'house-of-leaves', title: "House of Leaves", totalPages: 39 },
      { id: 'dune', title: "Dune", totalPages: 48 },
      { id: 'shadow-of-the-torturer', title: "The Shadow of the Torturer", totalPages: 35 },
      { id: 'claw-of-the-conciliator', title: "The Claw of the Conciliator", totalPages: 31 },
      { id: 'sword-of-the-lictor', title: "The Sword of the Lictor", totalPages: 38 },
      { id: 'citadel-of-the-autarch', title: "The Citadel of the Autarch", totalPages: 38 },
      { id: 'canticle-for-leibowitz', title: "A Canticle for Leibowitz", totalPages: 30 },
      { id: 'iliad', title: "The Iliad", totalPages: 24 },
      { id: 'aeneid', title: "The Aeneid", totalPages: 12 },
      { id: 'don-quixote', title: "Don Quixote", totalPages: 126 },
      { id: 'tristram-shandy', title: "The Life and Opinions of Tristram Shandy, Gentleman", totalPages: 58 },
      { id: '2666', title: "2666", totalPages: 50 },
      { id: 'underworld', title: "Underworld", totalPages: 45 },
      { id: 'the-recognitions', title: "The Recognitions", totalPages: 22 },
      { id: 'ada', title: "Ada, or Ardor: A Family Chronicle", totalPages: 69 },
      { id: 'pattern-recognition', title: "Pattern Recognition", totalPages: 43 },
      { id: 'spook-country', title: "Spook Country", totalPages: 84 },
      { id: 'zero-history', title: "Zero History", totalPages: 87 },
      { id: 'dune-messiah', title: "Dune Messiah", totalPages: 26 },
      { id: 'children-of-dune', title: "Children of Dune", totalPages: 64 },
      { id: 'god-emperor-of-dune', title: "God Emperor of Dune", totalPages: 52 },
      { id: 'heretics-of-dune', title: "Heretics of Dune", totalPages: 47 },
      { id: 'chapterhouse-dune', title: "Chapterhouse: Dune", totalPages: 48 },
      { id: 'urth-of-the-new-sun', title: "The Urth of the New Sun", totalPages: 51 },
      { id: 'the-silmarillion', title: "The Silmarillion", totalPages: 28 },
      { id: 'fellowship-of-the-ring', title: "The Fellowship of the Ring", totalPages: 22 },
      { id: 'the-two-towers', title: "The Two Towers", totalPages: 21 },
      { id: 'return-of-the-king', title: "The Return of the King", totalPages: 19 },
    ];
  }

  const worksCatalogDest = path.join(REPO_ROOT, 'web', 'public', 'works.json');
  fs.writeFileSync(worksCatalogDest, JSON.stringify(allWorks, null, 2), 'utf8');
  console.log(`✅ Exported library catalog with ${allWorks.length} works at web/public/works.json`);

  // Write dissertations.json catalog
  let allDissertations = [];
  try {
    const core = require('../packages/core/dist/index.js');
    if (core && typeof core.getAllDissertations === 'function') {
      allDissertations = core.getAllDissertations();
    }
  } catch {
    allDissertations = [
      {
        id: 'the-architecture-of-the-night-mind',
        title: 'The Architecture of the Night Mind',
        subtitle: "A Polyphonic Dissertation on James Joyce's Finnegans Wake",
        author: 'Dr. Alistair H. C. MacCool & The Open Wake Consortium',
        year: 2026,
        targetWorks: ['finnegans-wake'],
      },
    ];
  }

  const dissertationsCatalogDest = path.join(REPO_ROOT, 'web', 'public', 'dissertations.json');
  fs.writeFileSync(dissertationsCatalogDest, JSON.stringify(allDissertations, null, 2), 'utf8');
  console.log(`✅ Exported dissertations catalog with ${allDissertations.length} monographs at web/public/dissertations.json`);

  // Synchronize dissertations/ directory into web/public/dissertations/
  const dissertationsSrcDir = path.join(REPO_ROOT, 'dissertations');
  const dissertationsTargetDir = path.join(REPO_ROOT, 'web', 'public', 'dissertations');
  if (fs.existsSync(dissertationsSrcDir)) {
    if (!fs.existsSync(dissertationsTargetDir)) {
      fs.mkdirSync(dissertationsTargetDir, { recursive: true });
    }
    const dissDirs = fs.readdirSync(dissertationsSrcDir, { withFileTypes: true });
    let dissCount = 0;
    for (const d of dissDirs) {
      if (d.isDirectory()) {
        const itemSrcDir = path.join(dissertationsSrcDir, d.name);
        const itemDestDir = path.join(dissertationsTargetDir, d.name);
        if (!fs.existsSync(itemDestDir)) {
          fs.mkdirSync(itemDestDir, { recursive: true });
        }
        const files = fs.readdirSync(itemSrcDir);
        for (const file of files) {
          fs.copyFileSync(path.join(itemSrcDir, file), path.join(itemDestDir, file));
        }
        dissCount++;
      }
    }
    console.log(`✅ Synchronized ${dissCount} dissertations into web/public/dissertations/`);
  }

  // Backward compatibility: copy flagship dissertation to web/public/dissertation.md
  const flagshipSrc = path.join(dissertationsSrcDir, 'the-architecture-of-the-night-mind', 'dissertation.md');
  const fallbackSrc = path.join(REPO_ROOT, 'dissertation.md');
  const dissDest = path.join(REPO_ROOT, 'web', 'public', 'dissertation.md');
  if (fs.existsSync(flagshipSrc)) {
    fs.copyFileSync(flagshipSrc, dissDest);
    console.log(`✅ Copied flagship dissertation to web/public/dissertation.md`);
  } else if (fs.existsSync(fallbackSrc)) {
    fs.copyFileSync(fallbackSrc, dissDest);
    console.log(`✅ Copied root dissertation.md to web/public/dissertation.md`);
  }

  const figuresSrc = path.join(REPO_ROOT, 'figures');
  const figuresDest = path.join(REPO_ROOT, 'web', 'public', 'figures');
  if (fs.existsSync(figuresSrc)) {
    if (!fs.existsSync(figuresDest)) {
      fs.mkdirSync(figuresDest, { recursive: true });
    }
    const figs = fs.readdirSync(figuresSrc);
    for (const f of figs) {
      if (f.endsWith('.svg') || f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.webp')) {
        fs.copyFileSync(path.join(figuresSrc, f), path.join(figuresDest, f));
      }
    }
    console.log(`✅ Synchronized ${figs.length} figures to web/public/figures/`);
  }

  // Synchronize images/ directory into web/public/images/
  const imagesSrc = path.join(REPO_ROOT, 'images');
  const imagesDest = path.join(REPO_ROOT, 'web', 'public', 'images');
  if (fs.existsSync(imagesSrc)) {
    if (!fs.existsSync(imagesDest)) {
      fs.mkdirSync(imagesDest, { recursive: true });
    }
    const imgs = fs.readdirSync(imagesSrc);
    let imgCount = 0;
    for (const img of imgs) {
      if (img.endsWith('.jpg') || img.endsWith('.jpeg') || img.endsWith('.png') || img.endsWith('.webp') || img.endsWith('.svg')) {
        fs.copyFileSync(path.join(imagesSrc, img), path.join(imagesDest, img));
        imgCount++;
      }
    }
    console.log(`✅ Synchronized ${imgCount} images to web/public/images/`);
  }

  // Synchronize metadata/ directory into web/public/metadata/
  const metadataSrcDir = path.join(REPO_ROOT, 'metadata');
  const metadataTargetDir = path.join(REPO_ROOT, 'web', 'public', 'metadata');
  if (fs.existsSync(metadataSrcDir)) {
    if (!fs.existsSync(metadataTargetDir)) {
      fs.mkdirSync(metadataTargetDir, { recursive: true });
    }
    const metaFiles = fs.readdirSync(metadataSrcDir);
    let metaCount = 0;
    for (const f of metaFiles) {
      const srcFile = path.join(metadataSrcDir, f);
      if (fs.statSync(srcFile).isFile()) {
        fs.copyFileSync(srcFile, path.join(metadataTargetDir, f));
        metaCount++;
      }
    }
    console.log(`✅ Synchronized ${metaCount} metadata files to web/public/metadata/`);
  }
}

syncAnnotations();
