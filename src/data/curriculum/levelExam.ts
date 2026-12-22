import type { CurriculumLevel, Lesson, LessonStep } from './types';

/**
 * A level exam: the final for one level of a course, graded, drawn from
 * every unit of the level. Where a unit test (unitTest.ts) takes each
 * lesson's closing exercises, the exam takes from the middle of each lesson,
 * so the two ask different questions of the same material.
 *
 * The exams are the website's: they live beside the course rather than in
 * it, so the apps' copy of the course (npm run export:content) is unchanged.
 * Their scores are ordinary lesson records, keyed `<level>-exam`, and count
 * toward the course grade (src/lib/grades.ts).
 */

export const LEVEL_EXAM_LENGTH = 30;
const LEVEL_EXAM_MIN = 10;

function testable(lesson: Lesson): LessonStep[] {
  const reading = lesson.steps.some((s) => s.kind === 'read');
  return lesson.steps.filter(
    (s) => (s.kind === 'choice' && (!reading || Boolean(s.latin))) || s.kind === 'type' || s.kind === 'match' || s.kind === 'build',
  );
}

/** Up to `n` items from the middle of a list, keeping their order. */
function middle<T>(xs: T[], n: number): T[] {
  if (xs.length <= n) return xs;
  const start = Math.floor((xs.length - n) / 2);
  return xs.slice(start, start + n);
}

export function levelExamFor(level: CurriculumLevel): Lesson | null {
  const lessons = level.units.flatMap((u) => u.lessons.filter((l) => !l.test));
  const pools = lessons.map(testable).filter((p) => p.length > 0);
  if (pools.length === 0) return null;
  const per = Math.max(1, Math.ceil(LEVEL_EXAM_LENGTH / pools.length));
  let steps = pools.flatMap((p) => middle(p, per));
  // Spread evenly over the level when there are more than the exam holds.
  if (steps.length > LEVEL_EXAM_LENGTH) {
    const stride = steps.length / LEVEL_EXAM_LENGTH;
    steps = Array.from({ length: LEVEL_EXAM_LENGTH }, (_, i) => steps[Math.floor(i * stride)]);
  }
  if (steps.length < LEVEL_EXAM_MIN) return null;
  const n = steps.length;
  const units = level.units.length;
  return {
    id: `${level.id}-exam`,
    title: `${level.title} exam`,
    summary: `The final for ${level.title}: ${n} questions from all ${units} unit${units === 1 ? '' : 's'}. Your best score counts toward your course grade.`,
    minutes: Math.max(10, Math.round(n / 2)),
    test: true,
    objectives: [`Show what you have learned in ${level.title}, for a grade`],
    words: [],
    steps: [
      {
        kind: 'teach',
        title: `The ${level.title} exam`,
        body: [
          `${n} questions from across the level, one or two from each lesson.`,
          'Only your first answer to each question counts. Your best score is what counts toward your course grade (the level exams together are 35% of it), so you can take it again whenever you like.',
          'There is no pass mark: the score is your grade for the level.',
        ],
        tip: 'Take it once you have finished the level’s lessons, or before, to see where you stand.',
      },
      ...steps,
    ],
  };
}
