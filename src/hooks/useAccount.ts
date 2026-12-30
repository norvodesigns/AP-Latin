'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getSupabaseBrowser } from '@/lib/supabase/client';
import { supabaseConfigured } from '@/lib/supabase/config';
import type { Profile } from '@/lib/supabase/types';

/**
 * Who is signed in, for showing the right chrome: their profile, null when
 * nobody is, undefined until that's known (a moment after the page).
 *
 * The browser finds this out itself so that pages can be built once and
 * served to everyone. When the root layout asked instead, no page could be:
 * each visit, and each link a page prefetched, ran the server.
 *
 * It decides what to show and nothing more. What a person may read or change
 * is decided by row-level security, and the classroom and teacher pages still
 * check the session on the server.
 */
export type Account = Profile | null | undefined;

const AccountContext = createContext<Account>(null);
export const AccountProvider = AccountContext.Provider;
export const useAccount = () => useContext(AccountContext);

/** For AppShell, which hands the answer down through AccountProvider. */
export function useAccountLoader(): Account {
  const [account, setAccount] = useState<Account>(supabaseConfigured ? undefined : null);
  const current = useRef<Account>(account);
  const pathname = usePathname();

  // Signing in and out happens in Server Actions, which set the session
  // cookie and then always send the person to another page. So each new page
  // is when to look again. Looking reads the cookie; it only asks the
  // database when it's someone else than before.
  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    let stale = false;
    const settle = (next: Profile | null) => {
      if (stale) return;
      current.current = next;
      setAccount(next);
    };

    void (async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session) return settle(null);
        if (current.current?.id === session.user.id) return;
        const { data } = await supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
        settle(data ?? null);
      } catch {
        // No connection: carry on as before, and look again on the next page.
        if (current.current === undefined) settle(null);
      }
    })();

    return () => {
      stale = true;
    };
  }, [pathname]);

  return account;
}
