import type { Metadata } from 'next';
import { GREEK_GRADEBOOK, LATIN_GRADEBOOK } from '@/data/grading';
import GradesView from './GradesView';

export const metadata: Metadata = { title: 'Grades' };

export default function GradesPage() {
  return <GradesView latin={LATIN_GRADEBOOK} greek={GREEK_GRADEBOOK} />;
}
