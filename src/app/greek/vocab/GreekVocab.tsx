'use client';

import SpeakButton from '@/components/greek/SpeakButton';
import { useEffect, useMemo, useState } from 'react';
import { useStore, dueVocab } from '@/store/useStore';
import type { GreekWord } from '@/data/greek/types';
import { foldGreek, partOfSpeech, transliterate } from '@/lib/greek';
import { Page, PageHeader, Section, CalledOut } from '@/components/ui';

/** Running words of the New Testament, ~138,000; the list's frequencies cover most of them. */
const NT_WORDS = 138_020;
const BATCH = 10;

/**
 * Greek flashcards: the 1,125 words used ten times or more in the New
 * Testament, commonest first, on the same spaced repetition as the Latin
 * deck. Lessons add the words they teach; "Add the next ten" adds more by
 * frequency.
 */
export default function GreekVocab({ words }: { words: GreekWord[] }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const deck = useStore((s) => s.greekVocab);
  const review = useStore((s) => s.reviewGreekVocab);
  const seed = useStore((s) => s.seedGreekVocab);
  const markStudied = useStore((s) => s.markStudied);

  const byId = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]);
  const due = mounted ? dueVocab(deck).filter((c) => byId.has(c.id)) : [];
  const inDeck = mounted ? words.filter((w) => deck[w.id]) : [];
  const coverage = inDeck.reduce((a, w) => a + w.freq, 0) / NT_WORDS;
  const nextBatch = words.filter((w) => !deck[w.id]).slice(0, BATCH);

  const [queue, setQueue] = useState<string[] | null>(null);
  const [cursor, setCursor] = useState(0);
  const [shown, setShown] = useState(false);
  const [toEnglish, setToEnglish] = useState(true);
  const [query, setQuery] = useState('');

  function start(ids: string[]) {
    if (!ids.length) return;
    setQueue(ids);
    setCursor(0);
    setShown(false);
    markStudied();
  }

  function grade(quality: number) {
    if (!queue) return;
    const id = queue[cursor];
    review(id, quality);
    if (quality < 3) setQueue([...queue, id]);
    setCursor((c) => c + 1);
    setShown(false);
  }

  useEffect(() => {
    if (!queue) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === ' ') {
        e.preventDefault();
        setShown(true);
      } else if (shown && e.key === '1') grade(0);
      else if (shown && e.key === '2') grade(4);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const current = queue && queue[cursor] ? byId.get(queue[cursor]) : undefined;

  if (queue) {
    return (
      <Page>
        <div className="mb-6 flex items-center justify-between">
          <span className="slab-sm" style={{ color: 'var(--fg-muted)' }}>
            {current ? `${queue.length - cursor} to go` : 'Done'}
          </span>
          <button type="button" className="link-rule slab-sm" onClick={() => setQueue(null)}>End session</button>
        </div>
        {current ? (
          <div className="mx-auto max-w-xl text-center">
            <div className="rounded-[var(--r-md,10px)] border px-6 py-12" style={{ borderColor: 'var(--rule-strong)' }}>
              {toEnglish ? (
                <>
                  <div lang="grc" style={{ fontFamily: 'var(--font-latin)', fontSize: '2.5rem', lineHeight: 1.2 }}>{current.lemma}</div>
                  <div className="mt-3"><SpeakButton text={current.lemma} rate={0.7} /></div>
                </>
              ) : (
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', lineHeight: 1.3 }}>{current.gloss}</div>
              )}
              {shown && (
                <div className="mt-6 border-t pt-6" style={{ borderColor: 'var(--rule)' }}>
                  <div lang="grc" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.5rem' }}>{current.entry}</div>
                  {!toEnglish && <div className="my-2"><SpeakButton text={current.lemma} rate={0.7} /></div>}
                  <div className="slab-sm" style={{ color: 'var(--fg-faint)' }}>{transliterate(current.lemma)} · {partOfSpeech(current.pos)}</div>
                  <div className="mt-2" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>{current.gloss}</div>
                  <div className="slab-sm mt-2" style={{ color: 'var(--fg-muted)' }}>Used {current.freq.toLocaleString()} times in the New Testament</div>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-center gap-3">
              {shown ? (
                <>
                  <button type="button" className="btn" onClick={() => grade(0)}>Practice again</button>
                  <button type="button" className="btn btn-primary" onClick={() => grade(4)}>Got it</button>
                </>
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => setShown(true)}>Show answer</button>
              )}
            </div>
            <p className="slab-sm mt-4" style={{ color: 'var(--fg-faint)' }}>Space shows the answer; 1 practice again, 2 got it.</p>
          </div>
        ) : (
          <CalledOut rubric="Session done">
            <p style={{ margin: 0 }}>That is every card in this session. Come back tomorrow for the next ones due.</p>
          </CalledOut>
        )}
      </Page>
    );
  }

  const q = foldGreek(query);
  const ql = query.trim().toLowerCase();
  const listed = query
    ? words.filter((w) => (q && foldGreek(w.lemma).startsWith(q)) || (ql && w.gloss.toLowerCase().includes(ql))).slice(0, 60)
    : words.slice(0, 60);

  return (
    <Page>
      <PageHeader
        eyebrow="Greek · Flashcards"
        title="Greek vocabulary"
        lede="The words of the New Testament by frequency. The 100 commonest make up two thirds of the text; the 300 commonest, nearly four fifths. Learn them in that order and every reading gets easier."
      />

      <div className="mb-10 grid gap-6 sm:grid-cols-3">
        <Stat label="Due today" value={String(due.length)} />
        <Stat label="In your deck" value={`${inDeck.length} / ${words.length}`} />
        <Stat label="Of the New Testament" value={`${Math.round(coverage * 100)}%`} note="of its running words are in your deck" />
      </div>

      <div className="mb-10 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary" disabled={!due.length} onClick={() => start(due.map((c) => c.id))}>
          {due.length ? `Review ${due.length} due` : 'Nothing due'}
        </button>
        {nextBatch.length > 0 && (
          <button
            type="button"
            className="btn"
            onClick={() => {
              const ids = nextBatch.map((w) => w.id);
              seed(ids);
              start(ids);
            }}
          >
            Learn the next {nextBatch.length}
          </button>
        )}
        <label className="ml-auto flex items-center gap-2 slab-sm" style={{ color: 'var(--fg-muted)' }}>
          <input type="checkbox" checked={!toEnglish} onChange={(e) => setToEnglish(!e.target.checked)} />
          English first
        </label>
      </div>

      <Section>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-4">
          <h2 style={{ fontSize: '1.375rem' }}>The word list</h2>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Greek or English"
            aria-label="Search the word list"
            className="rounded-[var(--r-sm)] border px-3 py-1.5"
            style={{ borderColor: 'var(--rule-strong)', background: 'transparent' }}
          />
        </div>
        <table className="w-full" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr className="slab-sm text-left" style={{ color: 'var(--fg-muted)' }}>
              <th className="py-2 pr-3 font-normal">#</th>
              <th className="py-2 pr-3 font-normal">Word</th>
              <th className="py-2 pr-3 font-normal">Meaning</th>
              <th className="py-2 text-right font-normal">Uses</th>
            </tr>
          </thead>
          <tbody>
            {listed.map((w) => (
              <tr key={w.id} className="border-t" style={{ borderColor: 'var(--rule)' }}>
                <td className="py-2 pr-3 slab-sm tabular-nums" style={{ color: mounted && deck[w.id] ? 'var(--correct)' : 'var(--fg-faint)' }}>{w.rank}</td>
                <td lang="grc" className="py-2 pr-3" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.125rem' }}>{w.entry}</td>
                <td className="py-2 pr-3" style={{ fontFamily: 'var(--font-serif)' }}>{w.gloss}</td>
                <td className="py-2 text-right slab-sm tabular-nums" style={{ color: 'var(--fg-muted)' }}>{w.freq.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!query && <p className="slab-sm mt-3" style={{ color: 'var(--fg-muted)' }}>The 60 commonest shown. Search to find any of the {words.length.toLocaleString()}.</p>}
      </Section>
    </Page>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="border-t pt-4" style={{ borderColor: 'var(--rule-strong)' }}>
      <div className="slab-sm mb-1" style={{ color: 'var(--fg-muted)' }}>{label}</div>
      <div className="numeral" style={{ fontSize: '2.25rem', lineHeight: 1.1 }}>{value}</div>
      {note && <div style={{ fontFamily: 'var(--font-latin)', fontSize: '0.95rem', color: 'var(--fg-muted)' }}>{note}</div>}
    </div>
  );
}
