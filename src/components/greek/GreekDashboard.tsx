'use client';

import Link from 'next/link';
import { useStore, dueVocab } from '@/store/useStore';
import { indexCourse } from '@/data/curriculum/places';
import type { OutlineLevel } from '@/data/curriculum/types';
import { courseGrade, type GradedCourse } from '@/lib/grades';
import type { VerseOfTheDay } from '@/data/greek/verses';
import { dayNumber, localDay } from '@/lib/daily';
import { Page, PageHeader, CalledOut } from '@/components/ui';
import { Rich } from '@/components/Rich';

/** The home screen of the Greek course. */
export default function GreekDashboard({
  outline,
  gradebook,
  verses,
}: {
  outline: OutlineLevel[];
  gradebook: GradedCourse;
  verses: VerseOfTheDay[];
}) {
  const lessons = useStore((s) => s.lessons);
  const greekVocab = useStore((s) => s.greekVocab);
  const course = indexCourse(outline);
  const next = course.next(lessons);
  const doneCount = course.all.filter((p) => !p.lesson.test && lessons[p.lesson.id]).length;
  const lessonCount = course.all.filter((p) => !p.lesson.test).length;
  const grade = courseGrade(gradebook, lessons);
  const due = dueVocab(greekVocab).length;
  const known = Object.keys(greekVocab).length;
  const verse = verses.length ? verses[((dayNumber(localDay()) % verses.length) + verses.length) % verses.length] : null;

  return (
    <Page>
      <PageHeader
        eyebrow="Koine Greek"
        title={doneCount === 0 ? 'Χαῖρε. Welcome to Greek.' : 'Χαῖρε.'}
        lede="Read the New Testament in the language it was written in, then go on to Plato, Herodotus and Homer."
      />

      {next ? (
        <CalledOut rubric={doneCount === 0 ? 'Start here' : 'Next lesson'} className="mb-10">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="min-w-0">
              <div className="slab-sm mb-1.5" style={{ color: 'var(--fg-muted)' }}>
                {next.level.title} · Unit {next.unit.n} · {next.unit.title}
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
      ) : (
        <CalledOut rubric="Course" className="mb-10">
          <p style={{ margin: 0 }}>You have finished every lesson written so far. Keep your words fresh in the flashcards, and read on in the reading room.</p>
        </CalledOut>
      )}

      <div className="mb-10 grid gap-6 sm:grid-cols-3">
        <Stat label="Course grade" value={grade.letter ?? '—'} note={grade.score === null ? 'Take a unit test to start your grade' : `${Math.round(grade.score * 100)}%`} href="/grades" />
        <Stat label="Lessons" value={`${doneCount}/${lessonCount}`} note="in the course so far" href="/greek" />
        <Stat
          label="Flashcards due"
          value={String(due)}
          note={known ? `${known} words in your deck` : 'Lessons add their words here'}
          href="/greek/vocab"
        />
      </div>

      {verse && (
        <section className="mb-10 border-y py-7" style={{ borderColor: 'var(--rule)' }}>
          <div className="rubric mb-3">Verse of the day · {verse.ref}</div>
          <p lang="grc" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.5rem', lineHeight: 1.45, margin: 0 }}>{verse.greek}</p>
          <p className="measure mt-2" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.0625rem', color: 'var(--fg-muted)', margin: '0.5rem 0 0' }}>{verse.english}</p>
          <Link href={`/greek/read/${verse.passageId}`} className="link-rule mt-3 inline-block slab-sm">Read it in context</Link>
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        <Link href="/greek/read" className="btn">Reading room</Link>
        <Link href="/greek/parse" className="btn">Parsing drill</Link>
        <Link href="/greek/grammar" className="btn">Grammar</Link>
      </div>
    </Page>
  );
}

function Stat({ label, value, note, href }: { label: string; value: string; note: string; href: string }) {
  return (
    <Link href={href} className="row-hover block border-t pt-4" style={{ borderColor: 'var(--rule-strong)' }}>
      <div className="slab-sm mb-1" style={{ color: 'var(--fg-muted)' }}>{label}</div>
      <div className="numeral" style={{ fontSize: '2.25rem', lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontFamily: 'var(--font-latin)', fontSize: '0.975rem', color: 'var(--fg-muted)' }}>{note}</div>
    </Link>
  );
}
