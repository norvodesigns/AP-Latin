/**
 * What each course grades (src/lib/grades.ts): its lessons, unit tests and
 * level exams. Built on the server from the full courses; pages hand the
 * client only these lists.
 */

import { COURSE } from './curriculum';
import { LATIN_EXAMS } from './curriculum/exams';
import { GREEK_COURSE } from './greek/curriculum';
import { GREEK_EXAMS } from './greek/curriculum/exams';
import type { CurriculumLevel, Lesson } from './curriculum/types';
import type { GradedCourse } from '@/lib/grades';

/** A graded item as the grades page lists it. */
export interface GradedItem {
  id: string;
  title: string;
  /** "Prīma · Unit 3". */
  where: string;
  href: string;
}

export interface GradeBook {
  course: GradedCourse;
  tests: GradedItem[];
  exams: GradedItem[];
}

function book(levels: CurriculumLevel[], exams: Array<{ exam: Lesson; level: CurriculumLevel }>, base: string): GradeBook {
  const classwork: string[] = [];
  const tests: GradedItem[] = [];
  for (const level of levels) {
    for (const unit of level.units) {
      for (const l of unit.lessons) {
        if (l.test) {
          tests.push({
            id: l.id,
            title: unit.title,
            where: level.track === 'vocabulary' ? `${level.title} · ${unit.title}` : `${level.title} · Unit ${unit.n}`,
            href: `${base}/${l.id}`,
          });
        } else classwork.push(l.id);
      }
    }
  }
  const examItems = exams.map(({ exam, level }) => ({
    id: exam.id,
    title: exam.title,
    where: `${level.title} · ${level.subtitle}`,
    href: `${base}/${exam.id}`,
  }));
  return { course: { classwork, tests: tests.map((t) => t.id), exams: examItems.map((e) => e.id) }, tests, exams: examItems };
}

export const LATIN_GRADEBOOK: GradeBook = book(COURSE, LATIN_EXAMS, '/learn');
export const GREEK_GRADEBOOK: GradeBook = book(GREEK_COURSE, GREEK_EXAMS, '/greek/learn');
