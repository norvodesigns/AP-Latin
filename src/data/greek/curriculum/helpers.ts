/**
 * Building the Greek course's lessons.
 *
 * The lessons are the same plain data as the Latin course's (types in
 * src/data/curriculum/types.ts), so one lesson player runs both. These
 * helpers only make them shorter to write, and keep two promises:
 *
 *   - Every reading is real Greek, copied from the SBL Greek New Testament
 *     or a Perseus text by reference (`ntRead`, `textRead`), never typed in.
 *   - Every reading glosses each word the course hasn't taught yet, so a
 *     passage can come early. The course registers its words as its lessons
 *     are built, in order, so "taught" means taught in an earlier lesson or
 *     this one.
 */

import type {
  BuildStep,
  ChoiceStep,
  Example,
  Lesson,
  LessonStep,
  LessonWord,
  MatchStep,
  ParadigmTable,
  ReadStep,
  TeachStep,
  TranslateStep,
  TypeStep,
} from '@/data/curriculum/types';
import { GREEK_VOCAB } from '../vocabulary.generated.ts';
import { NT_TEXTS } from '../nt.generated.ts';
import { CLASSICAL_TEXTS } from '../classical.generated.ts';
import { NT_LEXICON, CLASSICAL_LEXICON } from '../lexicon.generated.ts';
import { COURSE_VERSES } from '../courseVerses.generated.ts';
import type { GreekLine, GreekPassageText } from '../types.ts';

const byLemma = new Map(GREEK_VOCAB.map((w) => [w.lemma, w]));

/** Lemmas taught so far, in course order. */
const taught = new Set<string>();

/** Words every reading takes for granted from the first one: the article. */
for (const l of ['ὁ']) taught.add(l);

/**
 * A word a lesson teaches. `lemma` is the dictionary headword as the New
 * Testament lexicon spells it (λόγος, εἰμί); when it is on the frequency
 * list, the word joins the student's Greek flashcards when the lesson is
 * done. `entry` is what the lesson shows: "λόγος, -ου, ὁ".
 */
export function word(entry: string, english: string, lemma?: string, derivatives?: string[]): LessonWord {
  const head = lemma ?? entry.split(/[,\s]/)[0];
  const v = byLemma.get(head);
  return {
    latin: entry,
    english,
    ...(v ? { vocabId: v.id } : {}),
    ...(derivatives?.length ? { derivatives } : {}),
    // The lemma rides along for the registry below; it isn't part of the type.
    ...({ lemma: head } as object),
  } as LessonWord;
}

interface LessonMeta {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  objectives: string[];
  /** Lemmas the lesson uses as known without listing them as its words
   *  (forms of a word already taught under another headword, say). */
  alsoKnown?: string[];
}

/**
 * A lesson. Its words count as taught before its steps are built, so its
 * own readings don't gloss them.
 */
export function lesson(meta: LessonMeta, words: LessonWord[], steps: () => LessonStep[]): Lesson {
  for (const w of words) taught.add((w as LessonWord & { lemma?: string }).lemma ?? w.latin);
  for (const l of meta.alsoKnown ?? []) taught.add(l);
  const built = steps();
  const { alsoKnown: _ignored, ...rest } = meta;
  void _ignored;
  return {
    ...rest,
    words: words.map((w) => {
      const { lemma: _l, ...clean } = w as LessonWord & { lemma?: string };
      void _l;
      return clean;
    }),
    steps: built,
  };
}

/** Marks lemmas as known without a lesson teaching them (proper names). */
export function assumeKnown(...lemmas: string[]) {
  for (const l of lemmas) taught.add(l);
}

/* ------------------------------------------------------------------ */
/* Steps                                                               */
/* ------------------------------------------------------------------ */

export function teach(
  title: string,
  body: string[],
  more: { table?: ParadigmTable; examples?: Example[]; tip?: string } = {},
): TeachStep {
  return { kind: 'teach', title, body, ...more };
}

/** A Greek example: `gr` may mark an ending with a bar, as in λόγ|ος. */
export const ex = (gr: string, en: string, note?: string): Example => ({ la: gr, en, ...(note ? { note } : {}) });

/**
 * Multiple choice. Options are shown in the order given, so a course whose
 * right answers were mostly written first could be passed by always picking
 * the first: the right option goes to the next slot in turn (the same slot
 * every build, since the course is built in order), the rest keeping their
 * order.
 */
let choices = 0;
export function choice(prompt: string, options: string[], answer: number, explain: string, greek?: string): ChoiceStep {
  const slot = choices++ % options.length;
  const rest = options.filter((_, i) => i !== answer);
  const placed = [...rest.slice(0, slot), options[answer], ...rest.slice(slot)];
  return { kind: 'choice', prompt, options: placed, answer: slot, explain, ...(greek ? { latin: greek } : {}) };
}

export function typed(prompt: string, answers: string[], explain: string, greek?: string, hint?: string): TypeStep {
  return { kind: 'type', prompt, answers, explain, ...(greek ? { latin: greek } : {}), ...(hint ? { hint } : {}) };
}

export function translate(greek: string, answers: string[], explain?: string): TranslateStep {
  return { kind: 'translate', latin: greek, answers, ...(explain ? { explain } : {}) };
}

/** Build the Greek for an English sentence from tiles. */
export function buildGreek(
  prompt: string,
  english: string,
  answer: string[],
  extra: string[],
  opts: { anyOrder?: boolean; explain?: string } = {},
): BuildStep {
  return { kind: 'build', prompt, source: english, lang: 'grc', answer, extra, ...opts };
}

/** Build the English for a Greek sentence from tiles. */
export function buildEnglish(
  prompt: string,
  greek: string,
  answer: string[],
  extra: string[],
  opts: { explain?: string } = {},
): BuildStep {
  return { kind: 'build', prompt, source: greek, lang: 'en', answer, extra, ...opts };
}

export function match(prompt: string, pairs: Array<[string, string]>): MatchStep {
  return { kind: 'match', prompt, pairs };
}

/** A table: `rows` as [label, ...cells]. */
export function table(cols: string[], rows: string[][], caption?: string): ParadigmTable {
  return { ...(caption ? { caption } : {}), cols, rows: rows.map(([label, ...cells]) => ({ label, cells })) };
}

/* ------------------------------------------------------------------ */
/* Readings from the real texts                                        */
/* ------------------------------------------------------------------ */

const TEXTS = new Map<string, GreekPassageText>([...NT_TEXTS, ...CLASSICAL_TEXTS].map((p) => [p.id, p]));

export function textById(id: string): GreekPassageText {
  const p = TEXTS.get(id);
  if (!p) throw new Error(`Greek course: no text ${id}`);
  return p;
}

export const lineText = (l: GreekLine) => l.w.map((t) => t[0]).join(' ');

/** The English for line `n`: its own chunk, or (for a chunk covering several
 *  lines) the chunk it falls in, given only on the chunk's first line. */
function englishFor(p: GreekPassageText, n: string): string {
  return p.english.find((e) => e.n === n)?.en ?? '';
}

/** Glosses for every lemma in `lines` the course hasn't taught yet. */
function glossLines(lines: GreekLine[], corpus: 'nt' | 'classical'): Array<{ word: string; meaning: string }> {
  const lex = corpus === 'nt' ? NT_LEXICON : CLASSICAL_LEXICON;
  const seen = new Set<string>();
  const gloss: Array<{ word: string; meaning: string }> = [];
  for (const l of lines) {
    for (const [, lemma] of l.w) {
      if (!lemma || taught.has(lemma) || seen.has(lemma)) continue;
      seen.add(lemma);
      const g = lex[lemma];
      if (g) gloss.push({ word: lemma, meaning: g.g });
    }
  }
  return gloss;
}

interface ReadOpts {
  intro?: string;
  /** A more literal English for some lines, by line number. */
  english?: Record<string, string>;
  extraGloss?: Array<{ word: string; meaning: string }>;
}

function readStep(title: string, lines: GreekLine[], english: (n: string) => string, corpus: 'nt' | 'classical', opts: ReadOpts): ReadStep {
  const gloss = [...(opts.extraGloss ?? []), ...glossLines(lines, corpus)];
  return {
    kind: 'read',
    title,
    ...(opts.intro ? { intro: opts.intro } : {}),
    lines: lines.map((l) => ({ la: lineText(l), en: opts.english?.[l.n] ?? (english(l.n) || '…') })),
    ...(gloss.length ? { gloss } : {}),
  };
}

/**
 * A reading step from one of the reading-room texts: the lines `from` to
 * `to` (by their numbers, "1" to "5", inclusive), each with its English, and
 * a gloss for every word not yet taught.
 */
export function textRead(id: string, from: string, to: string, title: string, opts: ReadOpts = {}): ReadStep {
  const p = textById(id);
  const a = p.lines.findIndex((l) => l.n === from);
  const b = p.lines.findIndex((l) => l.n === to);
  if (a < 0 || b < a) throw new Error(`Greek course: ${id} has no lines ${from}–${to}`);
  return readStep(title, p.lines.slice(a, b + 1), (n) => englishFor(p, n), p.corpus, opts);
}

/* ------------------------------------------------------------------ */
/* Any verse of the New Testament, by reference                         */
/* ------------------------------------------------------------------ */

/**
 * A verse (or verses) of the New Testament, quoted from the SBL Greek New
 * Testament by reference: "Jn 3:16", "Mk 1:1-3". The build script finds
 * every `verse('…')` in the course and writes its text to
 * courseVerses.generated.ts, so a new reference needs a rebuild
 * (scripts/greek/build_greek_texts.py) before it works.
 */
export function verse(ref: string): { greek: string; english: string; cite: string; lines: GreekLine[] } {
  const v = COURSE_VERSES[ref];
  if (!v) throw new Error(`Greek course: no verse "${ref}"; rerun scripts/greek/build_greek_texts.py`);
  return {
    greek: v.lines.map(lineText).join(' '),
    english: v.english.map((e) => e.en).join(' '),
    cite: v.cite,
    lines: v.lines,
  };
}

/** A reading step of any verses of the New Testament, glossed like `textRead`. */
export function verseRead(ref: string, title: string, opts: ReadOpts = {}): ReadStep {
  const v = COURSE_VERSES[ref];
  if (!v) throw new Error(`Greek course: no verse "${ref}"; rerun scripts/greek/build_greek_texts.py`);
  return readStep(title, v.lines, (n) => v.english.find((e) => e.n === n)?.en ?? '', 'nt', opts);
}

/** A one-verse example for a teaching card: the Greek and its English, with the reference. */
export function vex(ref: string, english?: string, note?: string): Example {
  const v = verse(ref);
  return { la: v.greek, en: `${english ?? tidyQuotes(v.english)} (${v.cite})`, ...(note ? { note } : {}) };
}

/** Drop quote marks a verse lifted out of its passage leaves unpaired. */
function tidyQuotes(s: string): string {
  const opens = (s.match(/[“‘]/g) ?? []).length;
  const closes = (s.match(/[”’](?![a-z])/g) ?? []).length;
  if (opens === closes) return s;
  return s.replace(/^[“‘]+/, '').replace(/(?<=[.,;:!?])[”’]+$/, '').trim();
}

/** The Greek of one line of a text, for a question to quote. */
export function quote(id: string, n: string): string {
  const l = textById(id).lines.find((x) => x.n === n);
  if (!l) throw new Error(`Greek course: ${id} has no line ${n}`);
  return lineText(l);
}

/** Every lemma taught so far (for the verifier). */
export function taughtLemmas(): string[] {
  return [...taught];
}
