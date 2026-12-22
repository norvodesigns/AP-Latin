import type { CurriculumLevel } from '../../../curriculum/types.ts';
import { unit as unit1 } from './unit1.ts';
import { unit as unit2 } from './unit2.ts';
import { unit as unit3 } from './unit3.ts';
import { unit as unit4 } from './unit4.ts';
import { unit as unit5 } from './unit5.ts';

/** Level Δ: Reading the New Testament. */
export const delta: CurriculumLevel = {
  id: 'delta',
  numeral: 'Δ',
  title: 'Delta',
  subtitle: 'Reading the New Testament',
  blurb: 'Whole passages of the Gospels and Paul, read with help, then on your own.',
  units: [unit1, unit2, unit3, unit4, unit5],
};
