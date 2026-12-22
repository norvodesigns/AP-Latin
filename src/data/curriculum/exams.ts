import { GRAMMAR_LEVELS } from './index';
import { levelExamFor } from './levelExam';
import type { CurriculumLevel, Lesson } from './types';

/** The Latin course's level exams, one per grammar level (see levelExam.ts). */
export const LATIN_EXAMS: Array<{ exam: Lesson; level: CurriculumLevel }> = GRAMMAR_LEVELS.flatMap((level) => {
  const exam = levelExamFor(level);
  return exam ? [{ exam, level }] : [];
});

export const latinExam = (id: string) => LATIN_EXAMS.find((e) => e.exam.id === id);
