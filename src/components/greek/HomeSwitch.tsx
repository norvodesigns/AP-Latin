'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useStore } from '@/store/useStore';
import type { OutlineLevel } from '@/data/curriculum/types';
import type { GradedCourse } from '@/lib/grades';
import type { VerseOfTheDay } from '@/data/greek/verses';
import { CourseSwitch } from '@/components/AppShell';
import GreekDashboard from './GreekDashboard';

/**
 * The home screen of whichever course the student is studying, with the
 * switch between them at the top. Until the stored choice has loaded, the
 * Latin dashboard renders, as it always has.
 */
export default function HomeSwitch({
  latin,
  greek,
  latinGradebook,
}: {
  latin: ReactNode;
  greek: { outline: OutlineLevel[]; gradebook: GradedCourse; verses: VerseOfTheDay[] };
  latinGradebook: GradedCourse;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const course = useStore((s) => s.course);
  const setCourse = useStore((s) => s.setCourse);
  const showGreek = mounted && course === 'greek';
  void latinGradebook;

  return (
    <>
      <div className="no-print mx-auto flex w-full max-w-6xl items-center justify-end gap-3 px-5 pt-5 sm:px-10">
        <span className="slab-sm" style={{ color: 'var(--fg-muted)' }}>Studying</span>
        <CourseSwitch course={showGreek ? 'greek' : 'latin'} onCourse={setCourse} stay />
      </div>
      {showGreek ? <GreekDashboard {...greek} /> : latin}
    </>
  );
}
