import type { CurriculumLevel } from '../../../curriculum/types.ts';
import { unit as unit1 } from './unit1.ts';
import { unit as unit2 } from './unit2.ts';
import { unit as unit3 } from './unit3.ts';
import { unit as unit4 } from './unit4.ts';
import { unit as unit5 } from './unit5.ts';
import { unit as unit6 } from './unit6.ts';

/** Level Γ: Participles and moods. */
export const gamma: CurriculumLevel = {
  id: 'gamma',
  numeral: 'Γ',
  title: 'Gamma',
  subtitle: 'Participles and moods',
  blurb: 'Participles, the genitive absolute, the subjunctive, infinitives and commands, and the -μι verbs.',
  units: [unit1, unit2, unit3, unit4, unit5, unit6],
};
