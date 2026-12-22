import type { CurriculumLevel } from '../../../curriculum/types.ts';
import { unit as unit1 } from './unit1.ts';

/** Level Α: from the alphabet to reading simple sentences of the New Testament. */
export const alpha: CurriculumLevel = {
  id: 'alpha',
  numeral: 'Α',
  title: 'Alpha',
  subtitle: 'First steps',
  blurb:
    'The alphabet, the article, nouns of the first and second declensions, the present tense and pronouns, with a real verse of the New Testament to read in every unit.',
  units: [unit1],
};
