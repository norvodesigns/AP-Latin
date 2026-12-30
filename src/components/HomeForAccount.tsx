'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, type ReactNode } from 'react';
import { useAccount } from '@/hooks/useAccount';
import { getTeacherOverview, type TeacherOverview } from '@/lib/supabase/dashboard';

const TeacherDashboard = dynamic(() => import('./TeacherDashboard'), { ssr: false });

/** Remembers, in this browser, that a teacher is signed in. The boot script
 *  in layout.tsx reads it. */
const TEACHER_KEY = 'ap-latin-teacher';

function rememberTeacher(teacher: boolean) {
  try {
    if (teacher) localStorage.setItem(TEACHER_KEY, '1');
    else localStorage.removeItem(TEACHER_KEY);
  } catch {
    // Storage unavailable: a teacher sees the student page for a moment.
  }
  if (!teacher) document.documentElement.removeAttribute('data-teacher');
}

/**
 * The home screen is a different page for a teacher: their classrooms, their
 * students and their assignments. Everyone else gets `children`, the student
 * dashboard, which is also what the page is built with.
 *
 * A returning teacher would otherwise see the student dashboard until their
 * own has loaded, so the boot script marks the page (`data-teacher`) and
 * globals.css keeps the student one unseen while the mark is there.
 */
export default function HomeForAccount({ children }: { children: ReactNode }) {
  const account = useAccount();
  const teacher = account?.role === 'teacher' ? account : null;
  const [overview, setOverview] = useState<TeacherOverview | null>(null);

  useEffect(() => {
    if (account === undefined) return;
    if (!teacher) {
      setOverview(null);
      rememberTeacher(false);
      return;
    }
    let stale = false;
    rememberTeacher(true);
    getTeacherOverview(teacher)
      .then((o) => {
        if (!stale) setOverview(o);
      })
      .catch(() => {
        // Their classrooms are still one tap away in the masthead.
        document.documentElement.removeAttribute('data-teacher');
      });
    return () => {
      stale = true;
    };
  }, [account, teacher]);

  if (teacher && overview) return <TeacherDashboard overview={overview} />;
  return <div data-student-home>{children}</div>;
}
