/**
 * The Greek course: Koine Greek from the alphabet to reading the New
 * Testament, then on to Plato, Herodotus and Homer.
 *
 *   Level (Alpha… Epsilon) → Unit → Lesson → Steps
 *
 * Built from the same parts as the Latin course (src/data/curriculum), so
 * one lesson player, one answer checker and one set of unit tests serve
 * both. The Greek course has no separate vocabulary track: its lessons are
 * ordered by how often the New Testament uses each word, so the words come
 * with the grammar.
 */

import type { CurriculumLevel, CurriculumUnit, Lesson } from '../../curriculum/types.ts';
import { withUnitTests } from '../../curriculum/unitTest.ts';
import { indexCourse, type Place } from '../../curriculum/places.ts';
import { alpha } from './alpha/index.ts';
import { beta } from './beta/index.ts';
import { gamma } from './gamma/index.ts';
import { delta } from './delta/index.ts';
import { epsilon } from './epsilon/index.ts';

export const GREEK_COURSE: CurriculumLevel[] = [alpha, beta, gamma, delta, epsilon]
  .filter((l) => l.units.length > 0)
  .map(withUnitTests);

export type GreekLessonPlace = Place<Lesson, CurriculumUnit, CurriculumLevel>;

const course = indexCourse(GREEK_COURSE);

export const GREEK_LESSONS: GreekLessonPlace[] = course.all;
export const greekLessonPlace = course.place;
export const nextGreekLesson = course.next;
export const greekLessonAfter = course.after;
