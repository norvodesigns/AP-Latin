import type { CurriculumLevel } from '../../../curriculum/types.ts';
import { unit as unit1 } from './unit1.ts';
import { unit as unit2 } from './unit2.ts';
import { unit as unit3 } from './unit3.ts';
import { unit as unit4 } from './unit4.ts';
import { unit as unit5 } from './unit5.ts';

/** Level Ε: Beyond the New Testament. */
export const epsilon: CurriculumLevel = {
  id: 'epsilon',
  numeral: 'Ε',
  title: 'Epsilon',
  subtitle: 'Beyond the New Testament',
  blurb: 'From Koine to Attic and Homeric Greek: Aesop, Plato, Lysias, Herodotus, Thucydides, Homer, Hesiod and Sophocles.',
  units: [unit1, unit2, unit3, unit4, unit5],
};
