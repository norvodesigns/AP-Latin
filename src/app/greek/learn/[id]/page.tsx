import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GREEK_LESSONS, greekLessonAfter, greekLessonPlace } from '@/data/greek/curriculum';
import { GREEK_EXAMS, greekExam } from '@/data/greek/curriculum/exams';
import { pathLessons } from '@/lib/path';
import LessonPlayer, { type CourseLesson } from '@/app/learn/[id]/LessonPlayer';

export function generateStaticParams() {
  return [...GREEK_LESSONS.map((p) => ({ id: p.lesson.id })), ...GREEK_EXAMS.map((e) => ({ id: e.exam.id }))];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const lesson = greekLessonPlace(id)?.lesson ?? greekExam(id)?.exam;
  if (!lesson) return {};
  return { title: `${lesson.title.replace(/\*/g, '')} · Greek`, description: lesson.summary.replace(/\*/g, '') };
}

export default async function GreekLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exam = greekExam(id);
  if (exam) {
    const course: CourseLesson = { lesson: exam.exam, eyebrow: `Greek · ${exam.level.title} · Level exam`, next: null, exam: true, course: 'greek' };
    return <LessonPlayer course={course} />;
  }
  const place = greekLessonPlace(id);
  if (!place) notFound();
  const after = greekLessonAfter(id);
  const n = place.unit.lessons.indexOf(place.lesson) + 1;
  const course: CourseLesson = {
    lesson: place.lesson,
    eyebrow: `Greek · ${place.level.title} · Unit ${place.unit.n} · ${place.lesson.test ? 'Unit test' : `Lesson ${n}`}`,
    next: after ? { id: after.lesson.id, title: after.lesson.title } : null,
    unitLessons: place.lesson.test ? pathLessons(place.unit) : undefined,
    course: 'greek',
  };
  return <LessonPlayer course={course} />;
}
