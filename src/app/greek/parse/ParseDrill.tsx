'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useStore } from '@/store/useStore';
import { describeTag, partOfSpeech } from '@/lib/greek';
import { Page, PageHeader } from '@/components/ui';

export interface ParseItem {
  text: string;
  lemma: string;
  tag: string;
  gloss: string;
  before: string;
  after: string;
  ref: string;
  corpus: 'nt' | 'classical';
  stage: number;
}

type Kind = 'verbs' | 'nouns' | 'all';
type Corpus = 'nt' | 'classical' | 'all';

/* The values each slot of a tag can take, to make wrong answers from. */
const SLOTS: Record<number, string[]> = {
  1: ['1', '2', '3'],
  2: ['s', 'p'],
  3: ['p', 'i', 'f', 'a', 'r'],
  5: ['a', 'm', 'p'],
  6: ['m', 'f', 'n'],
  7: ['n', 'g', 'd', 'a'],
};
const VERB_SLOTS = [1, 2, 3, 5];
const PART_SLOTS = [3, 5, 6, 7, 2];
const NOUN_SLOTS = [7, 2, 6];

function slotsFor(tag: string): number[] {
  if (tag[0] === 't' || tag[4] === 'p') return PART_SLOTS;
  if (tag[0] === 'v') return tag[4] === 'n' ? [3, 5] : VERB_SLOTS;
  return NOUN_SLOTS;
}

/** Four parses, the right one among three that differ from it in one or two places. */
function options(tag: string, rand: () => number): string[] {
  const right = describeTag(tag);
  const seen = new Set([right]);
  const out = [right];
  const slots = slotsFor(tag);
  for (let tries = 0; out.length < 4 && tries < 60; tries++) {
    const t = tag.split('');
    const changes = tries < 30 ? 1 : 2;
    for (let c = 0; c < changes; c++) {
      const s = slots[Math.floor(rand() * slots.length)];
      const vals = SLOTS[s].filter((v) => v !== tag[s]);
      if (t[s] === '-' || !vals.length) continue;
      t[s] = vals[Math.floor(rand() * vals.length)];
    }
    const d = describeTag(t.join(''));
    if (d && !seen.has(d)) {
      seen.add(d);
      out.push(d);
    }
  }
  return out.sort(() => rand() - 0.5);
}

/**
 * Parsing practice on real words: a form from one of the readings, in its
 * context, and four parses to choose from. Pick verbs, nouns or both, from
 * the New Testament or the classical readings.
 */
export default function ParseDrill({ items }: { items: ParseItem[] }) {
  const markStudied = useStore((s) => s.markStudied);
  const [kind, setKind] = useState<Kind>('verbs');
  const [corpus, setCorpus] = useState<Corpus>('nt');
  const [item, setItem] = useState<ParseItem | null>(null);
  const [opts, setOpts] = useState<string[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const pool = useMemo(
    () =>
      items.filter(
        (i) =>
          (corpus === 'all' || i.corpus === corpus) &&
          (kind === 'all' || (kind === 'verbs' ? /^[vt]/.test(i.tag) : /^[nalp]/.test(i.tag))) &&
          describeTag(i.tag),
      ),
    [items, kind, corpus],
  );

  const deal = useCallback(() => {
    if (!pool.length) return setItem(null);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setItem(next);
    setOpts(options(next.tag, Math.random));
    setChosen(null);
  }, [pool]);

  useEffect(() => deal(), [deal]);

  function choose(o: string) {
    if (chosen || !item) return;
    setChosen(o);
    const right = o === describeTag(item.tag);
    setScore((s) => ({ right: s.right + (right ? 1 : 0), total: s.total + 1 }));
    if (score.total === 0) markStudied();
  }

  const answer = item ? describeTag(item.tag) : '';

  return (
    <Page>
      <PageHeader
        eyebrow="Greek · Parsing drill"
        title="Parse it"
        lede="A word from the readings, in its sentence. Choose its parsing. Every form here is real, and every answer comes from the treebank analysis of the text."
      />
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {(['verbs', 'nouns', 'all'] as Kind[]).map((k) => (
          <Chip key={k} on={kind === k} onClick={() => setKind(k)}>{k === 'verbs' ? 'Verbs' : k === 'nouns' ? 'Nouns & adjectives' : 'Everything'}</Chip>
        ))}
        <span className="mx-2" style={{ color: 'var(--rule-strong)' }}>|</span>
        {(['nt', 'classical', 'all'] as Corpus[]).map((c) => (
          <Chip key={c} on={corpus === c} onClick={() => setCorpus(c)}>{c === 'nt' ? 'New Testament' : c === 'classical' ? 'Classical' : 'Both'}</Chip>
        ))}
        <span className="ml-auto slab-sm" style={{ color: 'var(--fg-muted)' }}>
          {score.total ? `${score.right} / ${score.total}` : `${pool.length.toLocaleString()} forms`}
        </span>
      </div>

      {item && (
        <div className="mx-auto max-w-2xl">
          <p lang="grc" className="mb-1 text-center" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.25rem', color: 'var(--fg-muted)' }}>
            {item.before && <>… {item.before} </>}
            <strong style={{ color: 'var(--fg)', fontWeight: 600 }}>{item.text}</strong>
            {item.after && <> {item.after} …</>}
          </p>
          <p className="slab-sm mb-6 text-center" style={{ color: 'var(--fg-faint)' }}>{item.ref}</p>
          <div className="mb-2 text-center slab-sm" style={{ color: 'var(--fg-muted)' }}>
            A {partOfSpeech(item.tag)}{chosen ? <> of <span lang="grc" style={{ fontFamily: 'var(--font-latin)' }}>{item.lemma}</span>, “{item.gloss}”</> : ''}
          </div>
          <div className="grid gap-2">
            {opts.map((o) => {
              const isRight = o === answer;
              const state = chosen ? (isRight ? 'right' : o === chosen ? 'wrong' : 'idle') : 'idle';
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => choose(o)}
                  disabled={!!chosen}
                  className="squish rounded-[var(--r-sm)] border px-4 py-3 text-left"
                  style={{
                    borderColor: state === 'right' ? 'var(--correct)' : state === 'wrong' ? 'var(--incorrect, #b33)' : 'var(--rule-strong)',
                    color: state === 'right' ? 'var(--correct)' : state === 'wrong' ? 'var(--incorrect, #b33)' : 'var(--fg)',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.0625rem',
                  }}
                >
                  {o}
                </button>
              );
            })}
          </div>
          {chosen && (
            <div className="mt-6 text-center">
              <button type="button" className="btn btn-primary" onClick={deal} autoFocus>Next word</button>
            </div>
          )}
        </div>
      )}
    </Page>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="squish rounded-full border px-3.5 py-1"
      style={{ borderColor: on ? 'var(--accent)' : 'var(--rule-strong)', color: on ? 'var(--accent)' : 'var(--fg-muted)', fontFamily: 'var(--font-sans)', fontSize: '0.75rem' }}
    >
      {children}
    </button>
  );
}
