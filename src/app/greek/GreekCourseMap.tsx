'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { indexCourse } from '@/data/curriculum/places';
import { unitProgress } from '@/data/curriculum/places';
import type { OutlineLevel } from '@/data/curriculum/types';
import { shakyLesson } from '@/lib/path';
import { Page, PageHeader, Section, CalledOut } from '@/components/ui';
import { Rich } from '@/components/Rich';

export interface ExamMeta {
  id: string;
  levelId: string;
  title: string;
  summary: string;
  minutes: number;
}

/** The levels still being written, so the map shows where the course goes. */
const ALL_LEVELS = [
  { id: 'alpha', numeral: 'Α', title: 'Alpha', subtitle: 'First steps' },
  { id: 'beta', numeral: 'Β', title: 'Beta', subtitle: 'The verb system' },
  { id: 'gamma', numeral: 'Γ', title: 'Gamma', subtitle: 'Participles and moods' },
  { id: 'delta', numeral: 'Δ', title: 'Delta', subtitle: 'Reading the New Testament' },
  { id: 'epsilon', numeral: 'Ε', title: 'Epsilon', subtitle: 'Beyond the New Testament' },
];

export default function GreekCourseMap({ outline, exams }: { outline: OutlineLevel[]; exams: ExamMeta[] }) {
  const lessons = useStore((s) => s.lessons);
  const setCourse = useStore((s) => s.setCourse);
  const course = indexCourse(outline);
  const next = course.next(lessons);
  const doneCount = course.all.filter((p) => !p.lesson.test && lessons[p.lesson.id]).length;
  const shakyId = shakyLesson(course.all.filter((p) => !p.lesson.test).map((p) => p.lesson.id), lessons);
  const shaky = shakyId ? course.place(shakyId) : undefined;
  const coming = ALL_LEVELS.filter((l) => !outline.some((o) => o.id === l.id));

  // Opening the Greek course makes it the course the app shows.
  useEffect(() => setCourse('greek'), [setCourse]);

  return (
    <Page>
      <PageHeader
        eyebrow="The Greek course"
        title="Koine Greek, from the first letter"
        lede="Short lessons in order, the commonest words of the New Testament first, and a real passage to read in every unit. By the end of the first level you are reading John; by the end of the course, Plato and Homer."
      />

      {next && (
        <CalledOut rubric={doneCount === 0 ? 'Start here' : 'Continue'} className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="min-w-0">
              <div className="slab-sm mb-1.5" style={{ color: 'var(--fg-muted)' }}>
                {next.level.title} · Unit {next.unit.n} · Lesson {next.unit.lessons.indexOf(next.lesson) + 1}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', lineHeight: 1.2 }}>
                <Rich text={next.lesson.title} />
              </div>
              <p className="measure mt-1.5" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--ink2)', margin: 0 }}>
                <Rich text={next.lesson.summary} />
              </p>
            </div>
            <Link href={`/greek/learn/${next.lesson.id}`} className="btn btn-primary">
              {doneCount === 0 ? 'Begin' : 'Continue'} · {next.lesson.minutes} min
            </Link>
          </div>
        </CalledOut>
      )}

      {shaky && (
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
          <p className="measure" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--ink2)', margin: 0 }}>
            <span className="slab-sm" style={{ color: 'var(--fg-muted)' }}>Worth another go · </span>
            <Rich text={shaky.lesson.title} />, best {Math.round((lessons[shaky.lesson.id]?.best ?? 0) * 100)}%.
          </p>
          <Link href={`/greek/learn/${shaky.lesson.id}`} className="btn">Try it again</Link>
        </div>
      )}

      <div className="mb-12 border-y" style={{ borderColor: 'var(--rule)' }}>
        <Row title="Reading room" body="The New Testament passages everyone reads, then Aesop, Plato, Herodotus, Homer and Sophocles. Tap any word for its meaning and parsing." href="/greek/read" cta="Read" />
        <Row title="Flashcards" body="The words of the New Testament by frequency, on spaced repetition. The words your lessons teach join automatically." href="/greek/vocab" cta="Review" ruled />
        <Row title="Parsing drill" body="Real words from the readings: name the tense, voice, mood, case and number." href="/greek/parse" cta="Parse" ruled />
        <Row title="Grammar reference" body="Every paradigm and rule the course teaches, in one place." href="/greek/grammar" cta="Look it up" ruled />
        <Row title="Grades" body="Unit tests and level exams, graded, with your course grade." href="/grades" cta="See grades" ruled />
      </div>

      {outline.map((level) => {
        const exam = exams.find((e) => e.levelId === level.id);
        return (
          <Section key={level.id} className="mb-14">
            <div className="mb-6 flex items-baseline gap-4">
              <span className="numeral" style={{ fontSize: '2.5rem', lineHeight: 1, color: 'var(--accent)' }}>{level.numeral}</span>
              <div>
                <h2 style={{ fontSize: '1.625rem', lineHeight: 1.15 }}>
                  {level.title} <span style={{ color: 'var(--fg-muted)', fontWeight: 400 }}>· {level.subtitle}</span>
                </h2>
                <p className="measure mt-1" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--ink2)', margin: 0 }}>
                  {level.blurb}
                </p>
              </div>
            </div>
            {level.units.map((unit) => {
              const pct = Math.round(unitProgress(unit, lessons) * 100);
              return (
                <div key={unit.id} className="mb-9">
                  <div className="mb-2 flex items-baseline justify-between gap-4">
                    <h3 className="slab">Unit {unit.n} · {unit.title}</h3>
                    <span className="slab-sm" style={{ color: pct === 100 ? 'var(--correct)' : 'var(--fg-muted)' }}>{pct}%</span>
                  </div>
                  <p className="measure mb-3" style={{ fontFamily: 'var(--font-latin)', fontSize: '1rem', color: 'var(--fg-muted)', margin: '0 0 0.75rem' }}>
                    <Rich text={unit.blurb} />
                  </p>
                  <div className="meter meter-thin mb-3" role="meter" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Unit ${unit.n} progress`}>
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <ol className="pl-0" style={{ listStyle: 'none' }}>
                    {unit.lessons.map((lesson, i) => {
                      const done = lessons[lesson.id];
                      const isNext = next?.lesson.id === lesson.id;
                      return (
                        <li key={lesson.id} className="border-t" style={{ borderColor: 'var(--rule)' }}>
                          <Link href={`/greek/learn/${lesson.id}`} className="row-hover flex items-baseline gap-4 py-3.5">
                            <span className="numeral w-6 shrink-0 tabular-nums" style={{ color: done ? 'var(--correct)' : isNext ? 'var(--accent)' : 'var(--fg-faint)' }} aria-hidden="true">
                              {done ? '✓' : lesson.test ? '§' : i + 1}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.125rem' }}><Rich text={lesson.title} /></span>
                              <span className="block" style={{ fontFamily: 'var(--font-latin)', fontSize: '0.975rem', color: 'var(--fg-muted)' }}>
                                <Rich text={lesson.summary} />
                              </span>
                            </span>
                            <span className="slab-sm shrink-0" style={{ color: done ? 'var(--correct)' : 'var(--fg-faint)' }}>
                              {done ? `${Math.round(done.best * 100)}%` : `${lesson.minutes} min`}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              );
            })}
            {exam && (
              <CalledOut rubric="Level exam" className="mt-2">
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <div className="min-w-0">
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>{exam.title}</div>
                    <p className="measure mt-1" style={{ fontFamily: 'var(--font-latin)', fontSize: '1rem', color: 'var(--ink2)', margin: 0 }}>{exam.summary}</p>
                  </div>
                  <Link href={`/greek/learn/${exam.id}`} className="btn">
                    {lessons[exam.id] ? `Best ${Math.round(lessons[exam.id].best * 100)}% · Retake` : `Take it · ${exam.minutes} min`}
                  </Link>
                </div>
              </CalledOut>
            )}
          </Section>
        );
      })}

      {coming.map((l) => (
        <div key={l.id} className="mb-8 flex items-baseline gap-4" style={{ opacity: 0.7 }}>
          <span className="numeral" style={{ fontSize: '2rem', lineHeight: 1, color: 'var(--fg-faint)' }}>{l.numeral}</span>
          <div style={{ fontSize: '1.25rem' }}>
            {l.title} <span style={{ color: 'var(--fg-muted)' }}>· {l.subtitle}</span>{' '}
            <span className="slab-sm" style={{ color: 'var(--fg-faint)' }}>in preparation</span>
          </div>
        </div>
      ))}
    </Page>
  );
}

function Row({ title, body, href, cta, ruled = false }: { title: string; body: string; href: string; cta: string; ruled?: boolean }) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-4 py-5 ${ruled ? 'border-t' : ''}`} style={{ borderColor: 'var(--rule)' }}>
      <div className="min-w-0">
        <div className="slab mb-1">{title}</div>
        <p className="measure" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--ink2)', margin: 0 }}>{body}</p>
      </div>
      <Link href={href} className="btn">{cta}</Link>
    </div>
  );
}
