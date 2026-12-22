import type { Metadata } from 'next';
import Link from 'next/link';
import { GREEK_PASSAGES, STAGE_LABELS } from '@/data/greek/passages';
import type { GreekStage } from '@/data/greek/types';
import { Page, PageHeader, Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Greek reading room' };

const STAGES: GreekStage[] = [1, 2, 3, 4];

export default function GreekReadIndex() {
  return (
    <Page>
      <PageHeader
        eyebrow="Greek · Reading room"
        title="Reading room"
        lede="The New Testament passages every reader should know, then the classics: Aesop, Plato, Lysias, Herodotus, Thucydides, Homer, Hesiod and Sophocles. Every word is analysed. Tap one for its dictionary form, meaning and parsing."
      />
      {STAGES.map((stage) => {
        const list = GREEK_PASSAGES.filter((p) => p.stage === stage);
        if (!list.length) return null;
        return (
          <Section key={stage} className="mb-12">
            <h2 className="mb-1" style={{ fontSize: '1.375rem' }}>{STAGE_LABELS[stage]}</h2>
            <ol className="pl-0" style={{ listStyle: 'none' }}>
              {list.map((p) => (
                <li key={p.id} className="border-t" style={{ borderColor: 'var(--rule)' }}>
                  <Link href={`/greek/read/${p.id}`} className="row-hover flex items-baseline gap-4 py-3.5">
                    <span className="min-w-0 flex-1">
                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.125rem' }}>{p.title}</span>
                      <span className="block" style={{ fontFamily: 'var(--font-latin)', fontSize: '0.975rem', color: 'var(--fg-muted)' }}>{p.summary}</span>
                    </span>
                    <span className="slab-sm shrink-0" style={{ color: 'var(--fg-muted)' }}>{p.citation}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </Section>
        );
      })}
    </Page>
  );
}
