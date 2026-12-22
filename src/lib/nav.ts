export interface NavItem {
  href: string;
  label: string;
  /** Single-key shortcut, pressed with `g` first (e.g. g then r). */
  key: string;
  group: 'study' | 'drill' | 'reference' | 'exam';
  blurb: string;
  /**
   * A shorter label for the narrow nav strip, where five sections have to
   * share a phone's width. Only the sections that appear in that strip carry
   * one; everything else falls back to `label`.
   */
  short?: string;
}

export const NAV: NavItem[] = [
  { href: '/', label: 'Dashboard', key: 'd', group: 'study', blurb: 'Countdown, mastery, what to study next' },
  { href: '/learn', label: 'Course', key: 'o', group: 'study', blurb: 'Latin from the first word: short lessons, in order, up to AP', short: 'Course' },
  { href: '/daily', label: 'Sententia of the day', key: 'y', group: 'study', blurb: 'One famous line of Latin a day, and three quick questions on it' },
  { href: '/read', label: 'Reading Room', key: 'r', group: 'study', blurb: 'Every syllabus passage with glossary and notes', short: 'Read' },
  { href: '/translate', label: 'Translate', key: 't', group: 'drill', blurb: 'Literal translation drills with AP scoring segments', short: 'Translate' },
  { href: '/sight', label: 'Sight Reading', key: 'i', group: 'drill', blurb: 'Timed unseen prose and poetry' },
  { href: '/quiz', label: 'Quiz Engine', key: 'q', group: 'drill', blurb: 'Configurable AP-style multiple choice', short: 'Quiz' },
  { href: '/forge', label: 'Forms Forge', key: 'm', group: 'drill', blurb: 'Every ending, drilled: fill the chart, make the form, name the form' },
  { href: '/vocab', label: 'Vocabulary', key: 'v', group: 'drill', blurb: 'Spaced repetition over every word the passages use', short: 'Vocab' },
  { href: '/grammar', label: 'Grammar & Syntax', key: 'g', group: 'reference', blurb: 'The constructions AP actually tests' },
  { href: '/scansion', label: 'Scansion Lab', key: 's', group: 'drill', blurb: 'Mark quantities, elisions and caesurae', short: 'Scansion' },
  { href: '/devices', label: 'Literary Devices', key: 'l', group: 'reference', blurb: 'Style reference and spot-the-device drill' },
  { href: '/context', label: 'Context & Culture', key: 'c', group: 'reference', blurb: 'Vergil, Augustan Rome, Pliny’s world' },
  { href: '/frq', label: 'FRQ Workshop', key: 'f', group: 'exam', blurb: 'All five free-response types, timed' },
  { href: '/exam', label: 'Practice Exam', key: 'e', group: 'exam', blurb: 'Full 52 MCQ + 5 FRQ, section timers' },
  { href: '/grades', label: 'Grades', key: 'k', group: 'exam', blurb: 'Unit tests and level exams, and your grade in each course' },
  { href: '/laurels', label: 'Laurels', key: 'u', group: 'study', blurb: 'Achievements across everything you do here' },
  { href: '/plan', label: 'Study Plan', key: 'p', group: 'study', blurb: 'A schedule built from your exam date' },
  { href: '/settings', label: 'Settings', key: ',', group: 'reference', blurb: 'Theme, data export, AI usage meter' },
];

/** The Greek course's sections, shown in place of the Latin ones while
 *  Greek is the course the app is showing. */
export const GREEK_NAV: NavItem[] = [
  { href: '/', label: 'Dashboard', key: 'd', group: 'study', blurb: 'What to study next, your grade, cards due' },
  { href: '/greek', label: 'Course', key: 'o', group: 'study', blurb: 'Koine Greek from the first letter: short lessons, in order', short: 'Course' },
  { href: '/greek/read', label: 'Reading Room', key: 'r', group: 'study', blurb: 'The New Testament and the classics, every word glossed and parsed', short: 'Read' },
  { href: '/greek/vocab', label: 'Vocabulary', key: 'v', group: 'drill', blurb: 'The words of the New Testament by frequency, on spaced repetition', short: 'Vocab' },
  { href: '/greek/parse', label: 'Parsing drill', key: 'm', group: 'drill', blurb: 'Name the form of real words from the readings', short: 'Parse' },
  { href: '/greek/grammar', label: 'Grammar', key: 'g', group: 'reference', blurb: 'Every paradigm and rule the course teaches' },
  { href: '/grades', label: 'Grades', key: 'k', group: 'exam', blurb: 'Unit tests and level exams, and your grade in each course', short: 'Grades' },
  { href: '/plan', label: 'Study Plan', key: 'p', group: 'study', blurb: 'Minutes a day and the days you study' },
  { href: '/settings', label: 'Settings', key: ',', group: 'reference', blurb: 'Theme, data export, AI usage meter' },
];

/** The sections for a course. */
export function navForCourse(course: 'latin' | 'greek'): NavItem[] {
  return course === 'greek' ? GREEK_NAV : NAV;
}

/** Routes that belong to one course, so opening one makes it the course shown. */
export function courseOfPath(pathname: string): 'latin' | 'greek' | null {
  if (pathname === '/greek' || pathname.startsWith('/greek/')) return 'greek';
  if (/^\/(learn|read|vocab|quiz|scansion|translate|sight|forge|grammar|devices|context|frq|exam|daily)(\/|$)/.test(pathname)) return 'latin';
  return null;
}

/**
 * What the index says about the home screen depends on who is reading it —
 * a teacher's home is their classrooms, not a countdown to an exam they are
 * not sitting. Only the dashboard row differs, so this patches that one
 * entry rather than keeping a second copy of the whole list.
 */
export function navFor(role: 'student' | 'teacher' | null, course: 'latin' | 'greek' = 'latin'): NavItem[] {
  const nav = navForCourse(course);
  if (role !== 'teacher') return nav;
  return nav.map((n) =>
    n.href === '/'
      ? { ...n, blurb: 'Your classrooms, who is working, what is due' }
      : n,
  );
}

export const NAV_GROUPS: Array<{ id: NavItem['group']; label: string }> = [
  { id: 'study', label: 'Study' },
  { id: 'drill', label: 'Drill' },
  { id: 'reference', label: 'Reference' },
  { id: 'exam', label: 'Exam' },
];

/** The nav label for an assignable section id (e.g. "read" -> "Reading Room"),
 *  used wherever a classroom assignment names a section — the teacher's
 *  assignment form and both the student and teacher classroom views. */
export function sectionLabel(section: string): string {
  return NAV.find((n) => n.href === `/${section}`)?.label ?? section;
}
