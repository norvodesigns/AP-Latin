'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useStore, type Course } from '@/store/useStore';
import { courseGrade, letterGrade, CATEGORY_LABELS, type CourseGrade } from '@/lib/grades';
import type { GradeBook, GradedItem } from '@/data/grading';
import { Page, PageHeader, Section } from '@/components/ui';
import { CourseSwitch } from '@/components/AppShell';

const pct = (x: number) => `${Math.round(x * 100)}%`;

/**
 * The gradebook: a course grade for Latin or Greek, built from classwork
 * (20%), unit tests (45%) and level exams (35%), with every test and exam
 * listed by its best score.
 */
export default function GradesView({ latin, greek }: { latin: GradeBook; greek: GradeBook }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stored = useStore((s) => s.course);
  const setCourse = useStore((s) => s.setCourse);
  const lessons = useStore((s) => s.lessons);
  const course: Course = mounted ? stored : 'latin';
  const book = course === 'greek' ? greek : latin;
  const grade = courseGrade(book.course, mounted ? lessons : {});

  return (
    <Page>
      <PageHeader
        eyebrow="Grades"
        title={course === 'greek' ? 'Your Greek grade' : 'Your Latin grade'}
        lede="Each course gives you a grade. Classwork (your lessons) counts 20%, unit tests 45% and level exams 35%. Your best score on each counts, so you can always retake one to raise it. Until you have done something in a category, the others carry its weight."
      />
      <div className="mb-10 flex items-center gap-3">
        <span className="slab-sm" style={{ color: 'var(--fg-muted)' }}>Course</span>
        <CourseSwitch course={course} onCourse={setCourse} stay />
      </div>

      <Summary grade={grade} />

      <Section className="mb-12">
        <h2 className="mb-3" style={{ fontSize: '1.375rem' }}>Level exams</h2>
        <Items items={book.exams} lessons={lessons} mounted={mounted} empty="The level exams open as each level is written." />
      </Section>

      <Section className="mb-12">
        <h2 className="mb-3" style={{ fontSize: '1.375rem' }}>Unit tests</h2>
        <Items items={book.tests} lessons={lessons} mounted={mounted} empty="No unit tests yet." />
      </Section>
    </Page>
  );
}

function Summary({ grade }: { grade: CourseGrade }) {
  return (
    <section className="mb-12 border-y py-7" style={{ borderColor: 'var(--rule)' }}>
      <div className="flex flex-wrap items-end gap-x-10 gap-y-6">
        <div>
          <div className="rubric mb-1">Course grade</div>
          <div className="numeral" style={{ fontSize: '3.5rem', lineHeight: 1, color: 'var(--accent)' }}>{grade.letter ?? '—'}</div>
          <div className="slab-sm mt-1" style={{ color: 'var(--fg-muted)' }}>
            {grade.score === null ? 'No graded work yet' : `${pct(grade.score)} · ${pct(grade.completion)} of graded work done`}
          </div>
        </div>
        {grade.categories.map((c) => (
          <div key={c.id} className="min-w-[9rem]">
            <div className="slab-sm mb-1" style={{ color: 'var(--fg-muted)' }}>{CATEGORY_LABELS[c.id]} · {Math.round(c.weight * 100)}%</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
              {c.average === null ? '—' : `${pct(c.average)} ${letterGrade(c.average)}`}
            </div>
            <div style={{ fontFamily: 'var(--font-latin)', fontSize: '0.95rem', color: 'var(--fg-muted)' }}>{c.done} of {c.total} done</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Items({
  items,
  lessons,
  mounted,
  empty,
}: {
  items: GradedItem[];
  lessons: Record<string, { best: number; attempts: number } | undefined>;
  mounted: boolean;
  empty: string;
}) {
  if (items.length === 0) return <p style={{ color: 'var(--fg-muted)' }}>{empty}</p>;
  return (
    <ol className="pl-0" style={{ listStyle: 'none' }}>
      {items.map((item) => {
        const r = mounted ? lessons[item.id] : undefined;
        return (
          <li key={item.id} className="border-t" style={{ borderColor: 'var(--rule)' }}>
            <Link href={item.href} className="row-hover flex items-baseline gap-4 py-3">
              <span className="min-w-0 flex-1">
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.0625rem' }}>{item.title}</span>
                <span className="block slab-sm" style={{ color: 'var(--fg-muted)' }}>{item.where}</span>
              </span>
              <span className="slab-sm shrink-0" style={{ color: r ? 'var(--fg)' : 'var(--fg-faint)' }}>
                {r ? `${pct(r.best)} · ${letterGrade(r.best)}` : 'Not taken'}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
