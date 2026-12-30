'use client';

import Link from 'next/link';
import type { Account } from '@/hooks/useAccount';

/**
 * The masthead's only auth-aware element — always exactly one compact chip,
 * at every viewport width, so it slots into the header the same way the
 * rest of this row does (nothing here is hidden below a breakpoint the way
 * the days-count and search are, so it needs to stay that small).
 *
 * Four states, the last three matched to those the rest of the app already
 * distinguishes (see supabase/config.ts and the middleware):
 *
 *   not known yet   — the chip's room is kept, empty, so nothing in the row
 *                     moves when it fills in a moment after the page.
 *   not configured  — nothing renders. Solo mode has no account concept.
 *   configured, signed out — a "Sign in" link.
 *   configured, signed in  — a link into the student or teacher home
 *                            (whichever the account's role is for).
 *
 * Sign-out lives on /classroom and /teach themselves, not here — it is not
 * a frequent-enough action to earn a permanent second element in a header
 * that every other control on this row goes out of its way to keep lean.
 *
 * `profile` comes from AppShell — see useAccount.ts for how it stays in sync
 * with sign-in/out. The links aren't prefetched: this is on every page, and
 * these are pages the server builds per person.
 */
export default function AccountMenu({
  profile,
  accountsEnabled,
}: {
  profile: Account;
  accountsEnabled: boolean;
}) {
  if (!accountsEnabled) return null;

  if (profile === undefined) {
    return (
      <span className="chip" style={{ visibility: 'hidden' }} aria-hidden="true">
        Sign in
      </span>
    );
  }

  if (!profile) {
    return (
      <Link href="/login" prefetch={false} className="chip squish">
        Sign in
      </Link>
    );
  }

  const home = profile.role === 'teacher' ? '/teach' : '/classroom';
  const label = profile.role === 'teacher' ? 'Classrooms' : 'Classroom';

  return (
    <Link href={home} prefetch={false} className="chip squish" title={`Signed in as ${profile.display_name}`}>
      {label}
    </Link>
  );
}
