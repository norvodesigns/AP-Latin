import type { Metadata } from 'next';
import { GREEK_PASSAGES, glossesFor } from '@/data/greek/passages';
import ParseDrill, { type ParseItem } from './ParseDrill';

export const metadata: Metadata = { title: 'Greek parsing drill' };

/** Forms taken from each reading, enough for variety without a heavy page. */
const PER_READING = 40;

/**
 * Verbs, participles, nouns, adjectives, articles and pronouns from every
 * reading, each form once, spread evenly through each reading.
 */
function items(): ParseItem[] {
  const out: ParseItem[] = [];
  const seen = new Set<string>();
  for (const p of GREEK_PASSAGES) {
    const glosses = glossesFor(p);
    const mine: ParseItem[] = [];
    for (const line of p.lines) {
      line.w.forEach(([text, lemma, tag], i) => {
        if (!/^[vtnalp]/.test(tag) || tag.length !== 9) return;
        const key = `${text}|${tag}`;
        if (seen.has(key)) return;
        seen.add(key);
        const from = Math.max(0, i - 4);
        mine.push({
          text,
          lemma,
          tag,
          gloss: glosses[lemma]?.g ?? '',
          before: line.w.slice(from, i).map((t) => t[0]).join(' '),
          after: line.w.slice(i + 1, i + 5).map((t) => t[0]).join(' '),
          ref: `${p.citation.replace(/[\d:–.a-e]+$/, '').trim()} ${line.n}`,
          corpus: p.corpus,
          stage: p.stage,
        });
      });
    }
    const step = Math.max(1, mine.length / PER_READING);
    for (let k = 0; k < mine.length; k += step) out.push(mine[Math.floor(k)]);
  }
  return out;
}

export default function ParsePage() {
  return <ParseDrill items={items()} />;
}
