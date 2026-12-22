import { GREEK_COURSE } from './index.ts';
import { levelExamFor } from '../../curriculum/levelExam.ts';
import type { CurriculumLevel, Lesson } from '../../curriculum/types.ts';

/** The Greek course's level exams, one per level (see curriculum/levelExam.ts). */
export const GREEK_EXAMS: Array<{ exam: Lesson; level: CurriculumLevel }> = GREEK_COURSE.flatMap((level) => {
  const exam = levelExamFor(level);
  return exam ? [{ exam, level }] : [];
});

export const greekExam = (id: string) => GREEK_EXAMS.find((e) => e.exam.id === id);
