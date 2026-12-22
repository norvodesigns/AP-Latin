/**
 * Greek text helpers: folding for answer checking and lookups, reading a
 * morphology tag aloud, and transliteration.
 */

const GREEK = /[\u0370-\u03ff\u1f00-\u1fff]/;

/** Whether a string contains any Greek letter. */
export function hasGreek(s: string): boolean {
  return GREEK.test(s);
}

/**
 * Greek as typed, folded for comparison: no accents, breathings, iota
 * subscripts or diaeresis; lower case; final sigma as σ; elision marks and
 * punctuation dropped; single spaces. A student who types λογος has typed
 * λόγος: accents are taught, but never what an answer turns on.
 */
export function foldGreek(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[ςϲ]/g, 'σ')
    .replace(/[\u02bc\u2019\u1fbd\u1fbf'’᾽]/g, '')
    .replace(/[^\u0370-\u03ff\u1f00-\u1fffa-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* ------------------------------------------------------------------ */
/* Morphology                                                          */
/* ------------------------------------------------------------------ */

const POS: Record<string, string> = {
  n: 'noun', v: 'verb', t: 'participle', a: 'adjective', d: 'adverb', l: 'article',
  g: 'particle', c: 'conjunction', r: 'preposition', p: 'pronoun', m: 'numeral',
  i: 'interjection', e: 'exclamation', x: 'word',
};
const PERSON: Record<string, string> = { '1': '1st person', '2': '2nd person', '3': '3rd person' };
const NUMBER: Record<string, string> = { s: 'singular', p: 'plural', d: 'dual' };
const TENSE: Record<string, string> = {
  p: 'present', i: 'imperfect', r: 'perfect', l: 'pluperfect', t: 'future perfect', f: 'future', a: 'aorist',
};
const MOOD: Record<string, string> = {
  i: 'indicative', s: 'subjunctive', o: 'optative', n: 'infinitive', m: 'imperative', p: 'participle',
};
const VOICE: Record<string, string> = { a: 'active', p: 'passive', m: 'middle', e: 'middle or passive' };
const GENDER: Record<string, string> = { m: 'masculine', f: 'feminine', n: 'neuter' };
const CASE: Record<string, string> = { n: 'nominative', g: 'genitive', d: 'dative', a: 'accusative', v: 'vocative' };
const DEGREE: Record<string, string> = { c: 'comparative', s: 'superlative' };

export const PART_OF_SPEECH = POS;

/** The part of speech a tag names: "verb", "noun". */
export function partOfSpeech(tag: string): string {
  return POS[tag?.[0]] ?? 'word';
}

/**
 * A nine-place tag read out: "aorist active indicative, 3rd person singular",
 * "genitive singular masculine", "present active participle, nominative
 * plural feminine". Empty for words with nothing to parse (καί, ἐν).
 */
export function describeTag(tag: string): string {
  if (!tag || tag.length < 9) return '';
  const [pos, person, number, tense, mood, voice, gender, kase, degree] = tag.split('');
  const parts: string[] = [];
  if (pos === 'v' || pos === 't') {
    const verb = [TENSE[tense], VOICE[voice], MOOD[mood] ?? (pos === 't' ? 'participle' : '')].filter(Boolean).join(' ');
    if (verb) parts.push(verb);
    if (mood === 'p' || pos === 't') {
      const noun = [CASE[kase], NUMBER[number], GENDER[gender]].filter(Boolean).join(' ');
      if (noun) parts.push(noun);
    } else if (mood !== 'n') {
      const pn = [PERSON[person], NUMBER[number]].filter(Boolean).join(' ');
      if (pn) parts.push(pn);
    }
    return parts.join(', ');
  }
  const noun = [CASE[kase], NUMBER[number], GENDER[gender]].filter(Boolean).join(' ');
  if (PERSON[person] && pos === 'p') parts.push(PERSON[person]);
  if (noun) parts.push(noun);
  if (DEGREE[degree]) parts.push(DEGREE[degree]);
  return parts.join(', ');
}

/** A short parse for a chip: "aor act ind 3s", "gen sg m". */
export function shortTag(tag: string): string {
  if (!tag || tag.length < 9) return '';
  const [pos, person, number, tense, mood, voice, gender, kase] = tag.split('');
  const ab = (m: Record<string, string>, k: string, n = 3) => (m[k] ? m[k].slice(0, n) : '');
  if (pos === 'v' || pos === 't') {
    const base = [ab(TENSE, tense, 4), ab(VOICE, voice), ab(MOOD, mood, 4)].filter(Boolean).join(' ');
    if (mood === 'p' || pos === 't') return [base, ab(CASE, kase), number === 's' ? 'sg' : number === 'p' ? 'pl' : '', gender].filter(Boolean).join(' ');
    if (mood === 'n') return base;
    return `${base} ${person !== '-' ? person : ''}${number !== '-' ? number : ''}`.trim();
  }
  return [ab(CASE, kase), number === 's' ? 'sg' : number === 'p' ? 'pl' : number === 'd' ? 'du' : '', gender !== '-' ? gender : ''].filter(Boolean).join(' ');
}

/* ------------------------------------------------------------------ */
/* Transliteration                                                     */
/* ------------------------------------------------------------------ */

const TRANS: Record<string, string> = {
  α: 'a', β: 'b', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'ē', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm',
  ν: 'n', ξ: 'x', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'u', φ: 'ph', χ: 'ch', ψ: 'ps', ω: 'ō',
};

/**
 * Greek in Latin letters, the scholarly way: η ē, ω ō, rough breathing h,
 * γγ ng, υ in a diphthong u and alone y. "λόγος" → "logos", "ἡμέρα" → "hēmera".
 */
export function transliterate(s: string): string {
  const d = s.normalize('NFD');
  let out = '';
  let prev = '';
  for (let i = 0; i < d.length; i++) {
    const c = d[i];
    if (c === '\u0314') {
      // Rough breathing: an h before the vowel (or after ρ).
      const lastWordStart = out.search(/[a-zāēīōūȳ]+$/i);
      if (prev === 'ρ') out += 'h';
      else if (lastWordStart >= 0) out = out.slice(0, lastWordStart) + 'h' + out.slice(lastWordStart);
      continue;
    }
    if (/[\u0300-\u036f]/.test(c)) continue;
    const lower = c.toLowerCase();
    const isUpper = c !== lower;
    let t = TRANS[lower];
    if (t === undefined) {
      out += c;
      prev = '';
      continue;
    }
    if (lower === 'γ' && /[γκξχ]/.test(d[i + 1]?.toLowerCase() ?? '')) t = 'n';
    if (lower === 'υ' && !/[αεηοω]/.test(prev)) t = 'y';
    if (isUpper) t = t.charAt(0).toUpperCase() + t.slice(1);
    out += t;
    prev = lower;
  }
  return out.normalize('NFC');
}
