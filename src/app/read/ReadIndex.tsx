'use client';

import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { allPassages, authorLabel, citesByLine, courseProjectPassages, UNIT_TITLES } from '@/data/passages';
import { Page, PageHeader, SourceNote } from '@/components/ui';
import type { Passage, UnitId } from '@/data/types';
import { useStore } from '@/store/useStore';
import { countWords, glossCoverage, importedHref, liveImports, type ImportedText } from '@/lib/imports';

type View = 'text' | 'unit';

/** Reading order for the "By text" view — the two required authors first
 *  (Vergil, then Pliny, matching the CED's own emphasis), the teacher's-
 *  choice supplementary-only texts after. */
const WORK_ORDER = ['Aeneid', 'Letters', 'De Bello Gallico', 'Carmina'];
const WORK_LABELS: Record<string, string> = {
  Aeneid: "Vergil's Aeneid",
  Letters: "Pliny's Letters",
  'De Bello Gallico': "Caesar's De Bello Gallico",
  Carmina: "Catullus's Carmina",
};

export default function ReadIndex() {
  const [view, setView] = useState<View>('text');
  const [query, setQuery] = useState('');
  const searching = terms(query).length > 0;
  const units = ['2', '3', '4', '5'] as UnitId[];
  const required = allPassages.filter((p) => p.required);
  const supplementary = allPassages.filter((p) => !p.required && !p.project);

  return (
    <Page wide>
      <PageHeader
        eyebrow="Syllabus reading"
        title="Reading Room"
        lede={
          <>
            Every passage on the official reading list, with the Latin, a click-any-word glossary,
            highlighting and sentence marks, a line-by-line literal translation and context. {required.length} required passages,{' '}
            {courseProjectPassages.length} Course Project passages and {supplementary.length} supplementary.
          </>
        }
        actions={
          <div className="flex flex-wrap gap-1.5">
            <Link href="/read/import" className="btn btn-primary">
              Import a text
            </Link>
            <Link href="/read/notes" className="btn btn-ghost">
              My notes
            </Link>
            <div className="flex gap-1.5" role="tablist" aria-label="Organize by">
              {(['text', 'unit'] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={view === v}
                  onClick={() => setView(v)}
                  className={view === v ? 'btn btn-rubric' : 'btn'}
                >
                  {v === 'text' ? 'By text' : 'By unit'}
                </button>
              ))}
            </div>
          </div>
        }
      />

      <SearchBox query={query} onChange={setQuery} />

      {searching ? (
        <SearchResults query={query} />
      ) : (
        <>
          <YourTexts />
          {view === 'text' ? <ByText /> : <ByUnit units={units} required={required} supplementary={supplementary} />}
        </>
      )}

      <SourceNote to="requiredReading">
        The required list is the CED&rsquo;s own. Latin texts are public domain, from The Latin
        Library and Perseus; nothing here is paraphrased or reconstructed.
      </SourceNote>
    </Page>
  );
}

/* — Search ———————————————————————————————————————————————————————— */

/** One character folded to its search form: lowercase, no macrons or other
 *  marks, and j/v onto i/u, so "Iuno", "Jūnō" and "juno" all meet. */
function foldChar(c: string): string {
  return c
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/j/g, 'i')
    .replace(/v/g, 'u');
}
function fold(s: string): string {
  let out = '';
  for (const c of s) out += foldChar(c);
  return out;
}
function terms(q: string): string[] {
  return fold(q).split(/[\s,;:]+/).filter(Boolean);
}

/** Wraps every occurrence of the terms in `text` in a mark. Matching runs on
 *  the folded text, mapped back character by character, so a macron in the
 *  Latin never breaks a match or shifts the highlight. */
function Highlight({ text, ts }: { text: string; ts: string[] }) {
  const chars = [...text];
  let folded = '';
  const owner: number[] = [];
  chars.forEach((c, i) => {
    const f = foldChar(c);
    folded += f;
    for (let k = 0; k < f.length; k++) owner.push(i);
  });
  const hit = new Array<boolean>(chars.length).fill(false);
  for (const t of ts) {
    let from = 0;
    for (;;) {
      const at = folded.indexOf(t, from);
      if (at === -1) break;
      for (let k = at; k < at + t.length; k++) hit[owner[k]] = true;
      from = at + t.length;
    }
  }
  const parts: ReactNode[] = [];
  let i = 0;
  while (i < chars.length) {
    let j = i;
    while (j < chars.length && hit[j] === hit[i]) j++;
    const run = chars.slice(i, j).join('');
    parts.push(hit[i] ? <mark key={i} className="search-hit">{run}</mark> : run);
    i = j;
  }
  return <>{parts}</>;
}

type Hit = { p: Passage; score: number; line?: { n: number; latin: string } };

/** Every passage, Course Project included, indexed once: its citation,
 *  title, author and work, themes and summary, and each line of the Latin. */
const SEARCH_INDEX = allPassages.map((p) => ({
  p,
  meta: fold([p.citation, p.title, authorLabel(p), WORK_LABELS[p.work] ?? p.work, p.salutation ?? '', p.project ? `course project ${p.project}` : '', p.cedReading ? `reading ${p.cedReading}` : '', `unit ${p.unit}`].join(' · ')),
  about: fold([...p.themes, p.summary].join(' · ')),
  lines: p.lines.map((l) => ({ l, f: fold(l.latin) })),
}));

function search(query: string): Hit[] {
  const ts = terms(query);
  if (ts.length === 0) return [];
  const hits: Hit[] = [];
  for (const { p, meta, about, lines } of SEARCH_INDEX) {
    const all = `${meta} ${about} ${lines.map((x) => x.f).join(' ')}`;
    if (!ts.every((t) => all.includes(t))) continue;
    // Title and citation matches first, then themes and summary, then the
    // Latin, where the line that holds the most terms is shown.
    let score = 0;
    if (ts.every((t) => meta.includes(t))) score = 3;
    else if (ts.every((t) => meta.includes(t) || about.includes(t))) score = 2;
    let best: Hit['line'];
    let bestCount = 0;
    for (const { l, f } of lines) {
      const c = ts.filter((t) => f.includes(t)).length;
      if (c > bestCount) {
        best = l;
        bestCount = c;
        if (c === ts.length) break;
      }
    }
    hits.push({ p, score, line: score < 3 ? best : undefined });
  }
  // Ties in reading order: by work as the contents list them, then book,
  // letter and line.
  const rank = (w: string) => {
    const i = WORK_ORDER.indexOf(w);
    return i === -1 ? WORK_ORDER.length : i;
  };
  return hits.sort(
    (a, b) =>
      b.score - a.score ||
      rank(a.p.work) - rank(b.p.work) ||
      a.p.book - b.p.book ||
      (a.p.letter ?? 0) - (b.p.letter ?? 0) ||
      (a.p.lines[0]?.n ?? 0) - (b.p.lines[0]?.n ?? 0),
  );
}

function SearchBox({ query, onChange }: { query: string; onChange: (q: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  // "/" jumps to the search, as on most reading sites, unless the reader is
  // already typing somewhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      e.preventDefault();
      ref.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div className="relative mb-10">
      <input
        ref={ref}
        type="search"
        className="input"
        style={{ paddingRight: '2.75rem' }}
        placeholder="Search passages: a title, a citation like 4.305, a theme, or Latin words…"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onChange('');
        }}
        aria-label="Search the passages"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
      />
      {!query && (
        <span className="kbd pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 sm:inline-flex" aria-hidden="true">
          /
        </span>
      )}
    </div>
  );
}

function SearchResults({ query }: { query: string }) {
  const hits = useMemo(() => search(query), [query]);
  const ts = terms(query);
  return (
    <section className="mb-12" aria-live="polite">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3" style={{ borderColor: 'var(--rule)' }}>
        <h2 className="rubric">
          {hits.length === 0 ? 'No passages found' : `${hits.length} ${hits.length === 1 ? 'passage' : 'passages'}`}
        </h2>
        <span style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--fg-muted)' }}>
          Macrons and j/v don&rsquo;t matter
        </span>
      </div>
      {hits.length === 0 ? (
        <p className="measure py-4" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', lineHeight: 1.55, color: 'var(--ink2)', margin: 0 }}>
          Nothing on the reading list matches every word of that. Try fewer words, or part of one.
        </p>
      ) : (
        <ul>
          {hits.map((h) => (
            <PassageRow key={h.p.id} p={h.p} ts={ts} line={h.line} />
          ))}
        </ul>
      )}
    </section>
  );
}

/** The texts the reader imported, newest first, above the syllabus. Nothing
 *  at all until there is one: the header's button is the way in. */
function YourTexts() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const all = useStore((s) => s.importedTexts);
  const texts = useMemo(() => liveImports(all), [all]);
  if (!mounted || texts.length === 0) return null;
  return (
    <section className="mb-12">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3" style={{ borderColor: 'var(--rule)' }}>
        <h2 className="rubric">Your texts</h2>
        <Link href="/read/import" className="link-rule slab-sm">
          Import another
        </Link>
      </div>
      <ul>
        {texts.map((t) => (
          <ImportedRow key={t.id} t={t} />
        ))}
      </ul>
    </section>
  );
}

function ImportedRow({ t }: { t: ImportedText }) {
  const words = useMemo(() => countWords(t.lines), [t.lines]);
  const cover = useMemo(() => glossCoverage(t), [t]);
  const pct = cover.total ? Math.round((cover.glossed / cover.total) * 100) : 0;
  return (
    <li>
      <Link
        href={importedHref(t.id)}
        className="row-hover -mx-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b px-3 py-4"
        style={{ borderColor: 'var(--hair)' }}
      >
        <span style={{ fontFamily: 'var(--font-latin)', fontSize: '1.375rem', lineHeight: 1.2, color: 'var(--fg)', minWidth: '9rem' }}>
          {t.title}
        </span>
        <span className="min-w-0 flex-[1_1_10rem]" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.125rem', color: 'var(--ink2)' }}>
          {[t.author, t.source].filter(Boolean).join(', ')}
        </span>
        <span className="slab-sm flex shrink-0 items-baseline gap-3">
          <span style={{ color: t.genre === 'poetry' ? 'var(--accent)' : undefined }}>{t.genre === 'poetry' ? 'verse' : 'prose'}</span>
          <span>
            {t.lines.length} {t.lines.length === 1 ? 'line' : 'lines'}
          </span>
          <span>{words} words</span>
          <span style={{ color: pct < 100 ? 'var(--gilt)' : undefined }}>{pct}% glossed</span>
        </span>
      </Link>
    </li>
  );
}

/** Every passage, required and supplementary together, grouped by the work
 *  it comes from and then by book — the order a reader would meet them on
 *  the page, so a passage like a connective supplementary scene sits right
 *  next to the required passages either side of it instead of being routed
 *  to a separate section entirely. */
function ByText() {
  const works = [...new Set(allPassages.filter((p) => !p.project).map((p) => p.work))].sort((a, b) => {
    const rank = (w: string) => {
      const i = WORK_ORDER.indexOf(w);
      return i === -1 ? WORK_ORDER.length : i;
    };
    return rank(a) - rank(b);
  });
  // The Course Project comes after the two required authors: two of the
  // exam's essays are on it.
  const afterRequired = works.filter((w) => w === 'Aeneid' || w === 'Letters').length;

  return (
    <>
      {works.map((work, wi) => {
        const passages = allPassages
          .filter((p) => p.work === work)
          .sort((a, b) => {
            if (a.book !== b.book) return a.book - b.book;
            const al = a.letter ?? 0;
            const bl = b.letter ?? 0;
            if (al !== bl) return al - bl;
            return (a.lines[0]?.n ?? 0) - (b.lines[0]?.n ?? 0);
          });
        const books = [...new Set(passages.map((p) => p.book))];

        return (
          <Fragment key={work}>
            {wi === afterRequired && <CourseProject />}
            <section className="mb-12">
              <div
                className="mb-1 border-b pb-3"
                style={{ borderColor: 'var(--rule)' }}
              >
                <h2 className="rubric">{WORK_LABELS[work] ?? work}</h2>
              </div>
              {books.length > 1 ? (
                books.map((book) => (
                  <div key={book} className="mb-2">
                    <h3 className="slab-sm mt-5 mb-1" style={{ color: 'var(--fg-faint)' }}>
                      Book {book}
                    </h3>
                    <ul>
                      {passages
                        .filter((p) => p.book === book)
                        .map((p) => (
                          <PassageRow key={p.id} p={p} />
                        ))}
                    </ul>
                  </div>
                ))
              ) : (
                <ul>
                  {passages.map((p) => (
                    <PassageRow key={p.id} p={p} />
                  ))}
                </ul>
              )}
            </section>
          </Fragment>
        );
      })}
    </>
  );
}

/** The Course Project passages, each year's set together in College
 *  Board's own order, with who wrote each one. */
function CourseProject() {
  if (courseProjectPassages.length === 0) return null;
  const years = [...new Set(courseProjectPassages.map((p) => p.project!))];
  return (
    <>
      {years.map((year) => (
        <section key={year} className="mb-12">
          <div
            className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3"
            style={{ borderColor: 'var(--rule)' }}
          >
            <h2 className="rubric">Course Project · {year}</h2>
            <span style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--fg-muted)' }}>
              Two prose, two poetry
            </span>
          </div>
          <p
            className="measure py-4"
            style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', lineHeight: 1.55, color: 'var(--ink2)', margin: 0 }}
          >
            College Board sets four new Course Project passages every year, and two of the exam&rsquo;s
            free-response essays are on the current year&rsquo;s. These are the {year} set, here to
            practise on; lines are numbered as College Board prints them.
          </p>
          <ul>
            {courseProjectPassages
              .filter((p) => p.project === year)
              .map((p) => (
                <PassageRow key={p.id} p={p} />
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}

/** The original grouping: required passages by syllabus unit, then every
 *  supplementary passage together underneath with its own explanation. */
function ByUnit({
  units,
  required,
  supplementary,
}: {
  units: UnitId[];
  required: Passage[];
  supplementary: Passage[];
}) {
  return (
    <>
      {units.map((u) => {
        const ps = required.filter((p) => p.unit === u);
        if (ps.length === 0) return null;
        return (
          <section key={u} className="mb-12">
            <div
              className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3"
              style={{ borderColor: 'var(--rule)' }}
            >
              <h2 className="rubric">Unit {u}</h2>
              <span
                style={{
                  fontFamily: 'var(--font-latin)',
                  fontSize: '1.0625rem',
                  color: 'var(--fg-muted)',
                }}
              >
                {UNIT_TITLES[u]}
              </span>
            </div>
            <ul>
              {ps.map((p) => (
                <PassageRow key={p.id} p={p} />
              ))}
            </ul>
          </section>
        );
      })}

      <CourseProject />

      <section className="mb-8">
        <div
          className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3"
          style={{ borderColor: 'var(--rule)' }}
        >
          <h2 className="slab" style={{ color: 'var(--gilt)' }}>
            Supplementary
          </h2>
          <span
            style={{
              fontFamily: 'var(--font-latin)',
              fontSize: '1.0625rem',
              color: 'var(--fg-muted)',
            }}
          >
            Not on the 2025 required list
          </span>
        </div>
        <p
          className="measure py-4"
          style={{
            fontFamily: 'var(--font-latin)',
            fontSize: '1.0625rem',
            lineHeight: 1.55,
            color: 'var(--ink2)',
          }}
        >
          These were required under the previous AP Latin syllabus. They are worth reading for
          context — several sit immediately beside required passages — but they will not appear as
          syllabus reading on the exam.
        </p>
        <ul>
          {supplementary.map((p) => (
            <PassageRow key={p.id} p={p} tag={false} />
          ))}
        </ul>
      </section>
    </>
  );
}

/** One entry in the contents: citation, title, and its measurements. `tag`
 *  shows an inline "supplementary" label — on by default, since the by-text
 *  view interleaves required and supplementary passages together, but
 *  turned off inside the by-unit view's own "Supplementary" section, where
 *  the section heading already says as much. */
function PassageRow({
  p,
  tag = true,
  ts,
  line,
}: {
  p: Passage;
  tag?: boolean;
  /** Search terms to highlight, and the line of Latin that matched. */
  ts?: string[];
  line?: { n: number; latin: string };
}) {
  const mark = (text: string) => (ts ? <Highlight text={text} ts={ts} /> : text);
  return (
    <li>
      <Link
        href={line ? `/read/${p.id}#line-${line.n}` : `/read/${p.id}`}
        className="row-hover -mx-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b px-3 py-4"
        style={{ borderColor: 'var(--hair)' }}
      >
        <span
          style={{
            fontFamily: 'var(--font-latin)',
            fontSize: '1.375rem',
            lineHeight: 1.2,
            color: 'var(--fg)',
            minWidth: '9rem',
          }}
        >
          {mark(p.project ? `${authorLabel(p)}, ${p.citation}` : p.citation)}
        </span>
        {/* A 10rem basis, not 0: on a phone the title then drops to its own
            line instead of being squeezed beside the citation and spilling
            out of the row. */}
        <span
          className="min-w-0 flex-[1_1_10rem]"
          style={{
            fontFamily: 'var(--font-latin)',
            fontSize: '1.125rem',
            color: 'var(--ink2)',
          }}
        >
          {mark(p.title)}
        </span>
        <span className="slab-sm flex shrink-0 items-baseline gap-3">
          {tag && !p.required && !p.project && <span style={{ color: 'var(--gilt)' }}>supplementary</span>}
          {p.macronized && <span style={{ color: 'var(--gilt)' }}>macrons</span>}
          <span style={{ color: p.genre === 'poetry' ? 'var(--accent)' : undefined }}>
            {p.genre}
          </span>
          <span>
            {p.lines.length} {citesByLine(p) ? 'lines' : '§§'}
          </span>
          <span>{p.wordCount} words</span>
        </span>
        {line && (
          <span
            className="basis-full"
            style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', lineHeight: 1.5, color: 'var(--fg-muted)', textWrap: 'pretty' }}
          >
            <span className="slab-sm mr-2" style={{ color: 'var(--fg-faint)' }}>
              {citesByLine(p) ? 'line' : '§'} {line.n}
            </span>
            {mark(line.latin)}
          </span>
        )}
      </Link>
    </li>
  );
}
