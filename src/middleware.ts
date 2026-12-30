import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

/**
 * Refreshes the Supabase auth session so that the pages reading it on the
 * server see a valid user, and guards the routes that require one.
 *
 * In solo mode (no Supabase env vars) this is a no-op passthrough: every
 * study route stays open, exactly as it behaved before accounts existed.
 *
 * It's billed for every request it runs on, so it runs on few — see
 * `config.matcher` below.
 */
export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  // Revalidates and refreshes the session cookie. Must run before any
  // redirect decision below.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isAuthRoute = path.startsWith('/login') || path.startsWith('/signup');
  // Only the social features require an account. Every study section stays
  // reachable signed out, so the app never becomes useless without a login.
  const requiresAccount =
    path.startsWith('/classroom') || path.startsWith('/teach') || path.startsWith('/account');

  if (!user && requiresAccount) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = '/login';
    redirect.searchParams.set('next', path);
    return NextResponse.redirect(redirect);
  }

  if (user && isAuthRoute) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = '/';
    redirect.search = '';
    return NextResponse.redirect(redirect);
  }

  return response;
}

/*
 * Two kinds of request:
 *
 * 1. The pages that need an account, always.
 * 2. Any other page, only when it's opened by someone with a session cookie.
 *    They don't need it to see the page, but a session refreshed here is
 *    kept for months, where Safari drops one refreshed in the browser after
 *    a week. Moving between pages and prefetching links (the two headers)
 *    don't count as opening one, except for the sign-in pages, which send a
 *    signed-in person home.
 *
 * Someone without an account, or a search engine, never sets this off.
 *
 * The cookie is named for the Supabase project, and split in two (.0, .1)
 * when it's long. These have to be written out: Next reads them at build
 * time. A new Supabase project needs a new name here.
 */
export const config = {
  matcher: [
    '/classroom/:path*',
    '/teach/:path*',
    '/account/:path*',
    {
      source: '/(login|signup|reset-password)',
      has: [{ type: 'cookie', key: 'sb-sxohsxjfrlfziuxvlqvi-auth-token' }],
    },
    {
      source: '/(login|signup|reset-password)',
      has: [{ type: 'cookie', key: 'sb-sxohsxjfrlfziuxvlqvi-auth-token.0' }],
    },
    {
      source: '/((?!_next/|api/|content/|auth/|.*\\.[a-z0-9]+$).*)',
      has: [{ type: 'cookie', key: 'sb-sxohsxjfrlfziuxvlqvi-auth-token' }],
      missing: [
        { type: 'header', key: 'rsc' },
        { type: 'header', key: 'next-router-prefetch' },
      ],
    },
    {
      source: '/((?!_next/|api/|content/|auth/|.*\\.[a-z0-9]+$).*)',
      has: [{ type: 'cookie', key: 'sb-sxohsxjfrlfziuxvlqvi-auth-token.0' }],
      missing: [
        { type: 'header', key: 'rsc' },
        { type: 'header', key: 'next-router-prefetch' },
      ],
    },
  ],
};
