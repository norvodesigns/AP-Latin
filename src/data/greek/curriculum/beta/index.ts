import type { CurriculumLevel } from '../../../curriculum/types.ts';
import { unit as unit1 } from './unit1.ts';
import { unit as unit2 } from './unit2.ts';
import { unit as unit3 } from './unit3.ts';
import { unit as unit4 } from './unit4.ts';
import { unit as unit5 } from './unit5.ts';
import { unit as unit6 } from './unit6.ts';

/** Level Β: The verb system. */
export const beta: CurriculumLevel = {
  id: 'beta',
  numeral: 'Β',
  title: 'Beta',
  subtitle: 'The verb system',
  blurb: 'Past and future: the imperfect, the future, the aorist and the perfect, the third declension, and the passive voice.',
  units: [unit1, unit2, unit3, unit4, unit5, unit6],
};
