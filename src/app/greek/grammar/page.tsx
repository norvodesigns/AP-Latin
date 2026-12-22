import type { Metadata } from 'next';
import Link from 'next/link';
import { GREEK_COURSE } from '@/data/greek/curriculum';
import type { TeachStep } from '@/data/curriculum/types';
import { Page, PageHeader, Section } from '@/components/ui';
import { Rich } from '@/components/Rich';

export const metadata: Metadata = { title: 'Greek grammar' };

/**
 * Every paradigm and rule the Greek course teaches, gathered from its
 * lessons in course order: each teaching card with a table, and a link back
 * to the lesson it comes from.
 */
export default function GreekGrammarPage() {
  const sections = GREEK_COURSE.flatMap((level) =>
    level.units.map((unit) => ({
      key: unit.id,
      heading: `${level.title} · Unit ${unit.n} · ${unit.title}`,
      cards: unit.lessons
        .filter((l) => !l.test)
        .flatMap((l) =>
          l.steps
            .filter((s): s is TeachStep => s.kind === 'teach' && !!s.table)
            .map((s, i) => ({ key: `${l.id}-${i}`, lesson: l, step: s })),
        ),
    })),
  ).filter((s) => s.cards.length);

  return (
    <Page>
      <PageHeader
        eyebrow="Greek · Grammar"
        title="Grammar reference"
        lede="The paradigms and rules from the Greek lessons, in the order the course teaches them. Each links back to its lesson."
      />
      {sections.length === 0 && <p style={{ color: 'var(--fg-muted)' }}>The tables appear here as you reach them in the course.</p>}
      {sections.map((sec) => (
        <Section key={sec.key} className="mb-12">
          <h2 className="mb-4" style={{ fontSize: '1.375rem' }}>{sec.heading}</h2>
          {sec.cards.map(({ key, lesson, step }) => (
            <div key={key} className="mb-8 border-t pt-4" style={{ borderColor: 'var(--rule)' }}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="slab">{step.title}</h3>
                <Link href={`/greek/learn/${lesson.id}`} className="link-rule slab-sm"><Rich text={lesson.title} /></Link>
              </div>
              {step.body.slice(0, 2).map((p, i) => (
                <p key={i} className="measure" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--ink2)' }}><Rich text={p} /></p>
              ))}
              {step.table && (
                <div className="overflow-x-auto">
                  <table className="mt-2" style={{ borderCollapse: 'collapse' }}>
                    {step.table.caption && <caption className="slab-sm mb-1 text-left" style={{ color: 'var(--fg-muted)' }}>{step.table.caption}</caption>}
                    <thead>
                      <tr>
                        <th />
                        {step.table.cols.map((c) => (
                          <th key={c} className="slab-sm px-3 py-1.5 text-left font-normal" style={{ color: 'var(--fg-muted)' }}>{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {step.table.rows.map((r) => (
                        <tr key={r.label} className="border-t" style={{ borderColor: 'var(--rule)' }}>
                          <th className="slab-sm py-1.5 pr-3 text-left font-normal" style={{ color: 'var(--fg-muted)' }}>{r.label}</th>
                          {r.cells.map((c, i) => (
                            <td key={i} lang="grc" className="px-3 py-1.5" style={{ fontFamily: 'var(--font-latin)', fontSize: '1.125rem' }}><Rich text={c} /></td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </Section>
      ))}
    </Page>
  );
}
