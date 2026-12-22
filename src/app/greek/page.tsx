import type { Metadata } from 'next';
import { GREEK_COURSE } from '@/data/greek/curriculum';
import { GREEK_EXAMS } from '@/data/greek/curriculum/exams';
import { outlineOf } from '@/data/curriculum/outlineOf';
import GreekCourseMap from './GreekCourseMap';

export const metadata: Metadata = {
  title: 'Greek course',
  description: 'Koine Greek from the alphabet to reading the New Testament, then Plato, Herodotus and Homer: short lessons, each with practice, and real Greek from the first unit.',
};

export default function GreekPage() {
  const outline = outlineOf(GREEK_COURSE);
  const exams = GREEK_EXAMS.map(({ exam, level }) => ({ id: exam.id, levelId: level.id, title: exam.title, summary: exam.summary, minutes: exam.minutes }));
  return <GreekCourseMap outline={outline} exams={exams} />;
}
