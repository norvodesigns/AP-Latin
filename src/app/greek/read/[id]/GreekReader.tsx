'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useStore } from '@/store/useStore';
import type { GreekGloss, GreekPassage, GreekToken } from '@/data/greek/types';
import { describeTag, partOfSpeech, transliterate } from '@/lib/greek';
import { BackLink, Page } from '@/components/ui';

interface Pick {
  line: number;
  word: number;
}

/**
 * A Greek reading, every word tappable: its dictionary form, meaning, part
 * of speech and full parsing. The English can be shown verse by verse, or
 * hidden for a cold read; words already in the student's flashcard deck can
 * be marked so they see how much they know.
 */
export default function GreekReader({
  passage,
  glosses,
  vocabIds,
  prev,
  next,
}: {
  passage: GreekPassage;
  glosses: Record<string, GreekGloss>;
  vocabIds: Record<string, string>;
  prev: { id: string; title: string } | null;
  next: { id: string; title: string } | null;
}) {
  const [pick, setPick] = useState<Pick | null>(null);
  const [showEnglish, setShowEnglish] = useState(false);
  const [markKnown, setMarkKnown] = useState(false);
  const greekVocab = useStore((s) => s.greekVocab);
  const seed = useStore((s) => s.seedGreekVocab);

  // English chunks start at a line and run to the next chunk.
  const englishAt = useMemo(() => new Map(passage.english.map((e) => [e.n, e.en])), [passage.english]);

  const known = (lemma: string) => {
    const id = vocabIds[lemma];
    return !!id && !!greekVocab[id];
  };
  const tokens = passage.lines.flatMap((l) => l.w);
  const knownShare = tokens.length ? tokens.filter((t) => known(t[1])).length / tokens.length : 0;

  const picked: GreekToken | null = pick ? passage.lines[pick.line]?.w[pick.word] ?? null : null;

  return (
    <Page>
      <div className="mb-6">
        <BackLink href="/greek/read">Reading room</BackLink>
      </div>
      <header className="mb-7 border-b pb-6" style={{ borderColor: 'var(--rule)' }}>
        <div className="rubric mb-3">{passage.author} · {passage.citation}</div>
        <h1 style={{ fontSize: 'clamp(1.75rem, 1.3rem + 2vw, 2.5rem)', lineHeight: 1.1 }}>{passage.title}</h1>
        <p className="measure mt-3" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.125rem', color: 'var(--ink2)' }}>{passage.context}</p>
      </header>

      <div className="no-print mb-6 flex flex-wrap items-center gap-2">
        <Toggle on={showEnglish} onClick={() => setShowEnglish((v) => !v)}>English</Toggle>
        <Toggle on={markKnown} onClick={() => setMarkKnown((v) => !v)}>Mark words I know</Toggle>
        {markKnown && (
          <span className="slab-sm" style={{ color: 'var(--fg-muted)' }}>
            You know {Math.round(knownShare * 100)}% of the words here
          </span>
        )}
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-10">
        <article lang="grc" aria-label="Greek text">
          {passage.lines.map((line, li) => {
            const en = englishAt.get(line.n);
            return (
              <div key={`${line.n}-${li}`} className={passage.verse ? 'mb-2' : 'mb-4'}>
                <p style={{ fontFamily: 'var(--font-latin)', fontSize: '1.375rem', lineHeight: 1.7, margin: 0 }}>
                  <sup className="slab-sm mr-1.5 select-none" style={{ color: 'var(--fg-faint)' }} aria-label={`line ${line.n}`}>{line.n}</sup>
                  {line.w.map((t, wi) => {
                    const active = pick?.line === li && pick.word === wi;
                    const isKnown = markKnown && known(t[1]);
                    return (
                      <span key={wi}>
                        <button
                          type="button"
                          onClick={() => setPick(active ? null : { line: li, word: wi })}
                          className="rounded-sm px-[1px]"
                          aria-pressed={active}
                          style={{
                            background: active ? 'var(--accent-soft, rgba(160,60,40,0.15))' : 'transparent',
                            color: isKnown ? 'var(--correct)' : 'inherit',
                            textDecoration: active ? 'underline' : 'none',
                            textUnderlineOffset: '0.2em',
                          }}
                        >
                          {t[0]}
                        </button>{' '}
                      </span>
                    );
                  })}
                </p>
                {showEnglish && en && (
                  <p lang="en" className="measure" style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--fg-muted)', margin: '0.25rem 0 0.75rem' }}>{en}</p>
                )}
              </div>
            );
          })}
        </article>

        <aside className="mt-8 lg:mt-0">
          <div className="lg:sticky lg:top-6">
            {picked ? (
              <WordCard
                token={picked}
                gloss={glosses[picked[1]]}
                vocabId={vocabIds[picked[1]]}
                inDeck={known(picked[1])}
                onAdd={(id) => seed([id])}
              />
            ) : (
              <p className="slab-sm" style={{ color: 'var(--fg-muted)' }}>Tap a word for its meaning and parsing.</p>
            )}
          </div>
        </aside>
      </div>

      {passage.notice && passage.notice.length > 0 && (
        <section className="mt-10 border-t pt-6" style={{ borderColor: 'var(--rule)' }}>
          <div className="rubric mb-3">Things to notice</div>
          <ul className="measure" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', paddingLeft: '1.25rem' }}>
            {passage.notice.map((n, i) => <li key={i} className="mb-1.5">{n}</li>)}
          </ul>
        </section>
      )}

      <footer className="mt-10 border-t pt-5 slab-sm" style={{ borderColor: 'var(--rule)', color: 'var(--fg-muted)' }}>
        <div>Greek: {passage.source}.</div>
        <div>English: {passage.translation ?? 'Lectio’s own translation'}.</div>
        <div className="mt-5 flex flex-wrap justify-between gap-4">
          {prev ? <Link href={`/greek/read/${prev.id}`} className="link-rule">← {prev.title}</Link> : <span />}
          {next ? <Link href={`/greek/read/${next.id}`} className="link-rule">{next.title} →</Link> : <span />}
        </div>
      </footer>
    </Page>
  );
}

function WordCard({
  token,
  gloss,
  vocabId,
  inDeck,
  onAdd,
}: {
  token: GreekToken;
  gloss?: GreekGloss;
  vocabId?: string;
  inDeck: boolean;
  onAdd: (id: string) => void;
}) {
  const [text, lemma, tag] = token;
  const form = text.replace(/[.,;·:!?’'“”"()—]+/g, '');
  const parse = describeTag(tag);
  return (
    <div className="rounded-[var(--r-sm)] border p-4" style={{ borderColor: 'var(--rule-strong)' }} aria-live="polite">
      <div lang="grc" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.625rem', lineHeight: 1.2 }}>{form}</div>
      <div className="slab-sm mb-3" style={{ color: 'var(--fg-faint)' }}>{transliterate(form)}</div>
      <div className="slab-sm" style={{ color: 'var(--fg-muted)' }}>Dictionary form</div>
      <div lang="grc" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.25rem' }}>{gloss?.e ?? lemma}</div>
      <div className="mb-3" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.0625rem' }}>{gloss?.g ?? '—'}</div>
      <div className="slab-sm" style={{ color: 'var(--fg-muted)' }}>{partOfSpeech(tag)}</div>
      {parse && <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>{parse}</div>}
      {vocabId && (
        <div className="mt-4">
          {inDeck ? (
            <span className="slab-sm" style={{ color: 'var(--correct)' }}>In your flashcards</span>
          ) : (
            <button type="button" className="btn" onClick={() => onAdd(vocabId)}>Add to flashcards</button>
          )}
        </div>
      )}
    </div>
  );
}

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="squish rounded-full border px-3.5 py-1"
      style={{
        borderColor: on ? 'var(--accent)' : 'var(--rule-strong)',
        color: on ? 'var(--accent)' : 'var(--fg-muted)',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.75rem',
      }}
    >
      {children}
    </button>
  );
}
