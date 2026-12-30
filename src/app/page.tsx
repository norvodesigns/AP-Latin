import Dashboard from '@/components/Dashboard';
import HomeForAccount from '@/components/HomeForAccount';
import HomeSwitch from '@/components/greek/HomeSwitch';
import { GREEK_COURSE } from '@/data/greek/curriculum';
import { outlineOf } from '@/data/curriculum/outlineOf';
import { GREEK_GRADEBOOK, LATIN_GRADEBOOK } from '@/data/grading';
import { verseOfTheDayPool } from '@/data/greek/verses';

/**
 * The home screen: the student dashboard of the course they are studying,
 * Latin or Greek. A signed-in teacher gets their classrooms, their students
 * and their assignments instead, which HomeForAccount loads in the browser,
 * so that this page is built once for everyone.
 */
export default function Home() {
  return (
    <HomeForAccount>
      <HomeSwitch
        latin={<Dashboard />}
        greek={{ outline: outlineOf(GREEK_COURSE), gradebook: GREEK_GRADEBOOK.course, verses: verseOfTheDayPool() }}
        latinGradebook={LATIN_GRADEBOOK.course}
      />
    </HomeForAccount>
  );
}
