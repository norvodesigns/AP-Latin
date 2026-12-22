import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GREEK_PASSAGES, greekPassage, glossesFor } from '@/data/greek/passages';
import { GREEK_VOCAB } from '@/data/greek/vocabulary.generated';
import GreekReader from './GreekReader';

export function generateStaticParams() {
  return GREEK_PASSAGES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = greekPassage(id);
  return { title: p ? `${p.citation} — ${p.title}` : 'Greek reading' };
}

const VOCAB_ID = new Map(GREEK_VOCAB.map((w) => [w.lemma, w.id]));

export default async function GreekReadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const passage = greekPassage(id);
  if (!passage) notFound();
  const idx = GREEK_PASSAGES.findIndex((p) => p.id === id);
  const prev = idx > 0 ? GREEK_PASSAGES[idx - 1] : null;
  const next = idx < GREEK_PASSAGES.length - 1 ? GREEK_PASSAGES[idx + 1] : null;
  const glosses = glossesFor(passage);
  // Which lemmas are on the flashcard list, so a tapped word can be added.
  const vocabIds: Record<string, string> = {};
  for (const lemma of Object.keys(glosses)) {
    const v = VOCAB_ID.get(lemma);
    if (v) vocabIds[lemma] = v;
  }
  return (
    <GreekReader
      passage={passage}
      glosses={glosses}
      vocabIds={vocabIds}
      prev={prev ? { id: prev.id, title: prev.title } : null}
      next={next ? { id: next.id, title: next.title } : null}
    />
  );
}
