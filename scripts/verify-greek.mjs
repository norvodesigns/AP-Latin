/**
 * Checks the Greek course and reading room (src/data/greek), as
 * verify-content.mjs checks the Latin:
 *
 *   - every reading is complete: each word has a lemma, a nine-place tag and
 *     a gloss, and the English covers the passage;
 *   - every lesson is well formed, its ids in order, with at least three
 *     exercises, each of which accepts its own model answer;
 *   - every word a lesson teaches links to a real entry of the Greek word list;
 *   - the unit tests and level exams build.
 *
 * Run with `npm run verify` (which runs this after verify-content).
 */

import { readdirSync, existsSync } from 'fs';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, join } from 'path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const notes = [];
const fail = (m) => failures.push(m);
const load = (rel) => import(pathToFileURL(join(root, rel)).href);

const { GREEK_VOCAB } = await load('src/data/greek/vocabulary.generated.ts');
const { GREEK_PASSAGES } = await load('src/data/greek/passages.ts');
const { NT_LEXICON, CLASSICAL_LEXICON } = await load('src/data/greek/lexicon.generated.ts');
const { checkTyped, checkTranslation, checkBuild } = await load('src/lib/lessonCheck.ts');
const { foldGreek } = await load('src/lib/greek.ts');

/* --- the word list ------------------------------------------------ */
const vocabIds = new Set();
for (const w of GREEK_VOCAB) {
  if (vocabIds.has(w.id)) fail(`Greek vocabulary: duplicate id ${w.id}`);
  vocabIds.add(w.id);
  if (!w.lemma || !w.entry || !w.gloss) fail(`Greek vocabulary ${w.id}: missing lemma, entry or gloss`);
}
notes.push(`${GREEK_VOCAB.length} Greek words`);

/* --- the readings ------------------------------------------------- */
const seen = new Set();
let words = 0;
for (const p of GREEK_PASSAGES) {
  if (seen.has(p.id)) fail(`Greek reading: duplicate id ${p.id}`);
  seen.add(p.id);
  if (!p.title || !p.citation || !p.summary || !p.context) fail(`${p.id}: missing title, citation, summary or context`);
  if (!p.lines.length) fail(`${p.id}: no lines`);
  const lex = p.corpus === 'nt' ? NT_LEXICON : CLASSICAL_LEXICON;
  const lineNs = new Set(p.lines.map((l) => l.n));
  for (const l of p.lines) {
    if (!l.w.length) fail(`${p.id} ${l.n}: empty line`);
    for (const [text, lemma, tag] of l.w) {
      words += 1;
      if (!text) fail(`${p.id} ${l.n}: empty word`);
      if (!lemma) fail(`${p.id} ${l.n}: "${text}" has no lemma`);
      else if (!lex[lemma]?.g) fail(`${p.id} ${l.n}: lemma ${lemma} has no gloss`);
      if (typeof tag !== 'string' || tag.length !== 9) fail(`${p.id} ${l.n}: "${text}" has a bad tag "${tag}"`);
    }
  }
  if (!p.english.length) fail(`${p.id}: no English`);
  if (p.english.length && p.english[0].n !== p.lines[0].n) fail(`${p.id}: English starts at ${p.english[0].n}, Greek at ${p.lines[0].n}`);
  for (const e of p.english) {
    if (!e.en?.trim()) fail(`${p.id} ${e.n}: empty English`);
    if (!lineNs.has(e.n)) fail(`${p.id}: English chunk ${e.n} matches no Greek line`);
  }
}
notes.push(`${GREEK_PASSAGES.length} Greek readings, ${words.toLocaleString()} words, every one analysed`);

/* --- the course --------------------------------------------------- */
const checkMarkup = (where, text) => {
  if (typeof text !== 'string' || !text.trim()) return fail(`${where}: empty text`);
  if ((text.match(/\*/g) ?? []).length % 2) fail(`${where}: unbalanced * in "${text}"`);
};
const noBar = (where, text) => {
  if (text.includes('|')) fail(`${where}: a | ending marker outside a table or example`);
};
const enFold = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

function checkStep(at, s) {
  switch (s.kind) {
    case 'teach':
      checkMarkup(`${at} title`, s.title);
      if (!s.body?.length) fail(`${at}: no body`);
      s.body?.forEach((p) => { checkMarkup(at, p); noBar(at, p); });
      if (s.tip) { checkMarkup(`${at} tip`, s.tip); noBar(at, s.tip); }
      for (const r of s.table?.rows ?? []) {
        if (r.cells.length !== s.table.cols.length) fail(`${at}: table row "${r.label}" has ${r.cells.length} cells for ${s.table.cols.length} columns`);
      }
      for (const e of s.examples ?? []) if (!e.la?.trim() || !e.en?.trim()) fail(`${at}: an example is missing its Greek or English`);
      break;
    case 'read':
      if ((s.lines?.length ?? 0) < 2) fail(`${at}: a reading needs at least two lines`);
      for (const l of s.lines ?? []) if (!l.la?.trim() || !l.en?.trim()) fail(`${at}: a line is missing its Greek or English`);
      for (const t of [...(s.lines ?? []).flatMap((l) => [l.la, l.en]), ...(s.gloss ?? []).flatMap((g) => [g.word, g.meaning])]) {
        if (/[*|]/.test(t ?? '')) fail(`${at}: markup in plain text "${t}"`);
      }
      break;
    case 'choice': {
      checkMarkup(`${at} prompt`, s.prompt);
      checkMarkup(`${at} explain`, s.explain);
      if (s.options.length < 2) fail(`${at}: fewer than two options`);
      const trimmed = s.options.map((o) => o.trim());
      if (new Set(trimmed).size !== trimmed.length) fail(`${at}: duplicate options`);
      s.options.forEach((o) => checkMarkup(`${at} option`, o));
      if (!Number.isInteger(s.answer) || s.answer < 0 || s.answer >= s.options.length) fail(`${at}: answer ${s.answer} is not an option`);
      break;
    }
    case 'type':
      checkMarkup(`${at} prompt`, s.prompt);
      checkMarkup(`${at} explain`, s.explain);
      if (!s.answers?.length || s.answers.some((a) => !a.trim())) fail(`${at}: needs at least one non-empty answer`);
      else if (!s.answers.every((a) => checkTyped(a, s.answers))) fail(`${at}: an answer is rejected by the checker`);
      break;
    case 'translate':
      if (!s.latin?.trim()) fail(`${at}: no Greek`);
      if (!s.answers?.length || s.answers.some((a) => !a.trim())) fail(`${at}: needs at least one translation`);
      else if (!s.answers.every((a) => checkTranslation(a, s.answers))) fail(`${at}: a translation is rejected by the checker`);
      if (s.explain) checkMarkup(`${at} explain`, s.explain);
      break;
    case 'build': {
      checkMarkup(`${at} prompt`, s.prompt);
      if (!s.answer?.length) fail(`${at}: no answer tiles`);
      if (s.lang !== 'grc' && s.lang !== 'en') fail(`${at}: lang must be grc or en`);
      const fold = s.lang === 'grc' ? foldGreek : enFold;
      const needed = new Set(s.answer.map(fold));
      for (const x of s.extra ?? []) if (needed.has(fold(x))) fail(`${at}: decoy "${x}" is also a word of the answer`);
      if (!checkBuild(s.answer, s)) fail(`${at}: the answer, in order, is rejected by the checker`);
      if (s.explain) checkMarkup(`${at} explain`, s.explain);
      break;
    }
    case 'match': {
      checkMarkup(`${at} prompt`, s.prompt);
      if (s.pairs.length < 3 || s.pairs.length > 6) fail(`${at}: 3 to 6 pairs, not ${s.pairs.length}`);
      const l = s.pairs.map((p) => p[0]);
      const r = s.pairs.map((p) => p[1]);
      if (new Set(l).size !== l.length || new Set(r).size !== r.length) fail(`${at}: a left or right side repeats`);
      break;
    }
    default:
      fail(`${at}: unknown step kind`);
  }
}

function checkSpread(label, positions) {
  if (positions.length < 10) return;
  const counts = new Map();
  for (const p of positions) counts.set(p, (counts.get(p) ?? 0) + 1);
  const [slot, most] = [...counts].sort((a, b) => b[1] - a[1])[0];
  if (most / positions.length > 0.5) fail(`${label}: ${most} of ${positions.length} right answers are option ${slot + 1}; spread them`);
}

// Units load in course order, because each lesson registers the words it
// teaches and later readings gloss only what is still new.
const LEVELS = ['alpha', 'beta', 'gamma', 'delta', 'epsilon'];
const levelsDir = join(root, 'src/data/greek/curriculum');
const seenLessons = new Set();
let lessonCount = 0;
let exerciseCount = 0;
for (const levelId of LEVELS) {
  if (!existsSync(join(levelsDir, levelId, 'index.ts'))) fail(`greek/curriculum/${levelId}: no index.ts`);
  const files = readdirSync(join(levelsDir, levelId))
    .filter((f) => /^unit\d+\.ts$/.test(f))
    .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));
  for (const file of files) {
    const { unit } = await load(`src/data/greek/curriculum/${levelId}/${file}`);
    const n = Number(file.match(/\d+/)[0]);
    if (unit.id !== `${levelId}-${n}` || unit.n !== n) fail(`greek ${levelId}/${file}: unit id should be ${levelId}-${n}`);
    if (!unit.title?.trim() || !unit.blurb?.trim()) fail(`${unit.id}: missing title or blurb`);
    unit.lessons.forEach((lesson, li) => {
      lessonCount += 1;
      const id = lesson.id;
      if (id !== `${unit.id}-${li + 1}`) fail(`${id}: lesson ids run in order; expected ${unit.id}-${li + 1}`);
      if (seenLessons.has(id)) fail(`duplicate lesson id ${id}`);
      seenLessons.add(id);
      if (!lesson.title?.trim() || !lesson.summary?.trim()) fail(`${id}: missing title or summary`);
      if (!(lesson.minutes >= 1 && lesson.minutes <= 30)) fail(`${id}: minutes out of range`);
      if (!lesson.objectives?.length) fail(`${id}: no objectives`);
      for (const w of lesson.words) {
        if (!w.latin?.trim() || !w.english?.trim()) fail(`${id}: a word is missing its Greek or English`);
        if (w.vocabId && !vocabIds.has(w.vocabId)) fail(`${id}: word "${w.latin}" links to unknown id "${w.vocabId}"`);
      }
      const exercises = lesson.steps.filter((s) => s.kind !== 'teach' && s.kind !== 'read');
      exerciseCount += exercises.length;
      if (exercises.length < 3) fail(`${id}: only ${exercises.length} exercises`);
      lesson.steps.forEach((s, si) => checkStep(`${id} step ${si + 1} (${s.kind})`, s));
    });
    checkSpread(unit.id, unit.lessons.flatMap((l) => l.steps.filter((s) => s.kind === 'choice').map((s) => s.answer)));
  }
}
notes.push(`${lessonCount} Greek lessons, ${exerciseCount} exercises`);

/* --- unit tests and level exams ----------------------------------- */
const { GREEK_COURSE } = await load('src/data/greek/curriculum/index.ts');
const { GREEK_EXAMS } = await load('src/data/greek/curriculum/exams.ts');
let tests = 0;
for (const level of GREEK_COURSE) {
  for (const unit of level.units) {
    for (const l of unit.lessons.filter((x) => x.test)) {
      tests += 1;
      if (l.steps.filter((s) => s.kind !== 'teach').length < 8) fail(`${l.id}: a unit test needs at least 8 questions`);
      l.steps.forEach((s, si) => checkStep(`${l.id} step ${si + 1} (${s.kind})`, s));
    }
  }
}
for (const { exam } of GREEK_EXAMS) {
  if (exam.steps.filter((s) => s.kind !== 'teach').length < 10) fail(`${exam.id}: a level exam needs at least 10 questions`);
  exam.steps.forEach((s, si) => checkStep(`${exam.id} step ${si + 1} (${s.kind})`, s));
}
notes.push(`${tests} Greek unit tests, ${GREEK_EXAMS.length} level exams`);

for (const n of notes) console.log(`  ${n}`);
if (failures.length) {
  console.error(`\n${failures.length} Greek content problem${failures.length === 1 ? '' : 's'}:`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log('Greek content OK');
