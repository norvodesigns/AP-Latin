/**
 * Greek data shapes.
 *
 * The readings come from open sources (scripts/greek/build_greek_texts.py):
 * every word carries its lemma and a nine-place morphology tag in the
 * Perseus treebank's format, which `describeTag` (src/lib/greek.ts) turns
 * into words: "aorist active indicative, 3rd person singular".
 */

/** A word of the Greek New Testament's frequency list. */
export interface GreekWord {
  /** "grc-3056": Strong's number where Dodson's lexicon has one. */
  id: string;
  /** "λόγος". */
  lemma: string;
  /** Dictionary entry: "λόγος, ου, ὁ". */
  entry: string;
  gloss: string;
  /** Part of speech, one letter of the tag alphabet (n noun, v verb, a adjective…). */
  pos: string;
  /** Times used in the Greek New Testament. */
  freq: number;
  /** 1 for the commonest word (ὁ). */
  rank: number;
}

/** A lemma's gloss in a reading's lexicon. */
export interface GreekGloss {
  g: string;
  /** The dictionary entry, when it says more than the lemma. */
  e?: string;
}

/** One word of a reading: as printed (punctuation included), lemma, tag. */
export type GreekToken = [text: string, lemma: string, tag: string];

export interface GreekLine {
  /** Verse, line, or section ("16", "332", "17a", "1.1"). */
  n: string;
  w: GreekToken[];
}

/** English for the lines from `n` up to the next chunk. */
export interface GreekEnglish {
  n: string;
  en: string;
}

export type GreekCorpus = 'nt' | 'classical';

/** A reading as the builder writes it. */
export interface GreekPassageText {
  id: string;
  corpus: GreekCorpus;
  author: string;
  work: string;
  title: string;
  citation: string;
  /** Lines are verses or verse lines (true), or prose sections (false). */
  verse: boolean;
  /** Where the Greek and its analysis come from. */
  source: string;
  /** Who translated the English, or null when the English is Lectio's own. */
  translation: string | null;
  lines: GreekLine[];
  english: GreekEnglish[];
}

/** How hard a reading is, for ordering the reading room. */
export type GreekStage = 1 | 2 | 3 | 4;

/** A reading with what Lectio says about it. */
export interface GreekPassage extends GreekPassageText {
  stage: GreekStage;
  summary: string;
  context: string;
  /** Points to notice, shown under the reading. */
  notice?: string[];
  /** The course lesson that prepares for it, if any. */
  lesson?: string;
}
