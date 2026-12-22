import { NT_PASSAGES } from './passages.ts';

export interface VerseOfTheDay {
  passageId: string;
  ref: string;
  greek: string;
  english: string;
}

/**
 * Verses for the dashboard's verse of the day: every verse of the New
 * Testament readings short enough to take in at a glance.
 */
export function verseOfTheDayPool(): VerseOfTheDay[] {
  return NT_PASSAGES.flatMap((p) => {
    const book = p.citation.replace(/\s+\d+:.*$/, '');
    const chapter = p.citation.match(/(\d+):/)?.[1] ?? '';
    return p.lines.flatMap((l) => {
      const greek = l.w.map((t) => t[0]).join(' ');
      const english = tidyQuotes(p.english.find((e) => e.n === l.n)?.en ?? '');
      return l.w.length >= 5 && l.w.length <= 16 && english
        ? [{ passageId: p.id, ref: `${book} ${chapter}:${l.n}`, greek, english }]
        : [];
    });
  });
}

/**
 * A verse lifted out of its passage can carry half of a quotation that
 * opens or closes in another verse: drop quote marks left without a partner.
 */
function tidyQuotes(s: string): string {
  const opens = (s.match(/[“‘]/g) ?? []).length;
  const closes = (s.match(/[”’](?![a-z])/g) ?? []).length;
  if (opens === closes) return s;
  return s.replace(/^[“‘]+/, '').replace(/(?<=[.,;:!?])[”’]+$/, '').trim();
}
