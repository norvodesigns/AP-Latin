import type { Metadata } from 'next';
import { GREEK_VOCAB } from '@/data/greek/vocabulary.generated';
import GreekVocab from './GreekVocab';

export const metadata: Metadata = { title: 'Greek flashcards' };

export default function GreekVocabPage() {
  return <GreekVocab words={GREEK_VOCAB} />;
}
