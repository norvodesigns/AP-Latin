/**
 * The Greek reading room: every reading with what Lectio says about it.
 * The texts are generated (scripts/greek/build_greek_texts.py); the notes are
 * written by hand (notes.ts).
 */

import { NT_TEXTS } from './nt.generated.ts';
import { CLASSICAL_TEXTS } from './classical.generated.ts';
import { NT_LEXICON, CLASSICAL_LEXICON } from './lexicon.generated.ts';
import { GREEK_NOTES } from './notes.ts';
import type { GreekGloss, GreekPassage, GreekPassageText } from './types.ts';

function withNotes(p: GreekPassageText): GreekPassage {
  const n = GREEK_NOTES[p.id];
  if (!n) throw new Error(`Greek reading ${p.id} has no notes`);
  return {
    ...p,
    stage: n.stage,
    summary: n.summary,
    context: n.context,
    ...(n.notice ? { notice: n.notice } : {}),
    english: p.english.length ? p.english : (n.english ?? []),
    translation: p.english.length ? p.translation : (n.translation ?? null),
  };
}

export const NT_PASSAGES: GreekPassage[] = NT_TEXTS.map(withNotes);
export const CLASSICAL_PASSAGES: GreekPassage[] = CLASSICAL_TEXTS.map(withNotes);
export const GREEK_PASSAGES: GreekPassage[] = [...NT_PASSAGES, ...CLASSICAL_PASSAGES];

const byId = new Map(GREEK_PASSAGES.map((p) => [p.id, p]));
export const greekPassage = (id: string) => byId.get(id);

/** The glosses a reading needs, and no others, for its page to send. */
export function glossesFor(p: GreekPassageText): Record<string, GreekGloss> {
  const lex = p.corpus === 'nt' ? NT_LEXICON : CLASSICAL_LEXICON;
  const out: Record<string, GreekGloss> = {};
  for (const l of p.lines) for (const [, lemma] of l.w) if (lemma && lex[lemma]) out[lemma] = lex[lemma];
  return out;
}

export const STAGE_LABELS: Record<GreekPassage['stage'], string> = {
  1: 'First readings',
  2: 'Narrative',
  3: 'Paul, Plato and prose',
  4: 'Advanced: Hebrews, Homer, Thucydides and tragedy',
};
