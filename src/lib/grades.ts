/**
 * A course grade, the way a school would give one: graded work in three
 * categories, each averaged, then weighted.
 *
 *   Classwork   20%  every lesson finished, at its best score
 *   Unit tests  45%  every unit test taken, at its best score
 *   Exams       35%  every level exam taken, at its best score
 *
 * Only work done counts: a test not yet taken is not a zero, it is not yet
 * part of the grade. A category with nothing in it yet gives its weight to
 * the others, so the grade is always a fair picture of the work so far.
 * Alongside it, `completion` says how much of the course's graded work has
 * been done, so a high grade on a little work reads as exactly that.
 *
 * Lessons a passed unit test counted as done (attempts 0) are not
 * classwork: they were never done as lessons.
 */

export interface GradeRecord {
  best: number;
  attempts: number;
}

export interface GradedCourse {
  /** Lesson ids that count as classwork. */
  classwork: string[];
  /** Unit test ids. */
  tests: string[];
  /** Level exam ids. */
  exams: string[];
}

export type CategoryId = 'classwork' | 'tests' | 'exams';

export const WEIGHTS: Record<CategoryId, number> = { classwork: 0.2, tests: 0.45, exams: 0.35 };

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  classwork: 'Classwork',
  tests: 'Unit tests',
  exams: 'Level exams',
};

export interface CategoryGrade {
  id: CategoryId;
  weight: number;
  /** Average best score, 0–1, or null when nothing in it is done. */
  average: number | null;
  done: number;
  total: number;
}

export interface CourseGrade {
  /** 0–1, or null before any graded work. */
  score: number | null;
  letter: string | null;
  categories: CategoryGrade[];
  /** Share of all graded work done, 0–1. */
  completion: number;
}

function category(id: CategoryId, ids: string[], records: Record<string, GradeRecord | undefined>): CategoryGrade {
  const scores = ids.flatMap((x) => {
    const r = records[x];
    if (!r) return [];
    if (id === 'classwork' && r.attempts < 1) return [];
    return [Math.max(0, Math.min(1, r.best))];
  });
  return {
    id,
    weight: WEIGHTS[id],
    average: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null,
    done: scores.length,
    total: ids.length,
  };
}

export function courseGrade(course: GradedCourse, records: Record<string, GradeRecord | undefined>): CourseGrade {
  const categories = (['classwork', 'tests', 'exams'] as CategoryId[]).map((id) => category(id, course[id], records));
  const live = categories.filter((c) => c.average !== null);
  const weight = live.reduce((a, c) => a + c.weight, 0);
  const score = weight > 0 ? live.reduce((a, c) => a + c.weight * (c.average as number), 0) / weight : null;
  const total = categories.reduce((a, c) => a + c.total, 0);
  const done = categories.reduce((a, c) => a + c.done, 0);
  return {
    score: score === null ? null : Math.round(score * 1000) / 1000,
    letter: score === null ? null : letterGrade(score),
    categories,
    completion: total ? done / total : 0,
  };
}

/** The usual American scale: 93 an A, 90 an A−, 87 a B+, and so on. */
export function letterGrade(score: number): string {
  const p = Math.round(score * 100);
  if (p >= 93) return 'A';
  if (p >= 90) return 'A−';
  if (p >= 87) return 'B+';
  if (p >= 83) return 'B';
  if (p >= 80) return 'B−';
  if (p >= 77) return 'C+';
  if (p >= 73) return 'C';
  if (p >= 70) return 'C−';
  if (p >= 67) return 'D+';
  if (p >= 63) return 'D';
  if (p >= 60) return 'D−';
  return 'F';
}
