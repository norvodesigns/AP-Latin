import type { CurriculumLevel } from '../../../curriculum/types.ts';
import { unit as unit1 } from './unit1.ts';
import { unit as unit2 } from './unit2.ts';
import { unit as unit3 } from './unit3.ts';
import { unit as unit4 } from './unit4.ts';
import { unit as unit5 } from './unit5.ts';
import { unit as unit6 } from './unit6.ts';

/** Level Α: from the alphabet to reading simple sentences of the New Testament. */
export const alpha: CurriculumLevel = {
  id: 'alpha',
  numeral: 'Α',
  title: 'Alpha',
  subtitle: 'First steps',
  blurb:
    'The alphabet, the article, nouns of the first and second declensions, the present tense and pronouns, with a real verse of the New Testament to read in every unit.',
  units: [unit1, unit2, unit3, unit4, unit5, unit6],
};
