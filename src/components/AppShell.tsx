'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { NAV_GROUPS, navFor, navForCourse, courseOfPath, type NavItem } from '@/lib/nav';
import { useStore, daysUntilExam, prefersDarkDefault } from '@/store/useStore';
import { useStudyTimeSync } from '@/hooks/useStudyTimeSync';
import { useCloudSync } from '@/hooks/useCloudSync';
import { AccountProvider, useAccountLoader } from '@/hooks/useAccount';
import CommandPalette from './CommandPalette';
import AccountMenu from './AccountMenu';
import WelcomeGate from './WelcomeGate';
import FirstLoginWelcome from './FirstLoginWelcome';
import SplashScreen from './SplashScreen';
import { needsOnboarding } from '@/lib/onboarding';
import DailyGoalToast from './DailyGoalToast';
import AppBanner from './AppBanner';

// The first run carries the whole course (for the placement check), so it is
// fetched only for the visitor who will see it.
const Onboarding = dynamic(() => import('./Onboarding'), { ssr: false });

/**
 * The five sections a student moves between constantly. These are always on
 * screen — inline beside the wordmark from `lg` up, and on their own strip
 * under it below that. Reaching the work should never cost a tap on a menu.
 *
 * Everything else lives in the index. The dashboard is deliberately absent:
 * the wordmark already links there, and a "Dashboard" link beside a logo that
 * goes to the same place is a wasted slot. Same reasoning keeps the theme
 * toggle, the search button, the exam countdown and the tagline out of this
 * row — each is either duplicated elsewhere or belongs in the index.
 */
const PRIMARY = ['/learn', '/read', '/vocab', '/quiz', '/scansion'];
/** The Greek course's five, shown while Greek is the course. */
const GREEK_PRIMARY = ['/greek', '/greek/read', '/greek/vocab', '/greek/parse', '/grades'];

export default function AppShell({
  children,
  accountsEnabled,
}: {
  children: React.ReactNode;
  accountsEnabled: boolean;
}) {
  const pathname = usePathname();
  /** Undefined until it's known, a moment after the page. */
  const profile = useAccountLoader();
  const router = useRouter();
  const setAuthUserId = useStore((s) => s.setAuthUserId);

  // The store's authUserId always tracks the account the masthead shows.
  useEffect(() => {
    setAuthUserId(profile?.id ?? null);
  }, [profile?.id, setAuthUserId]);

  useStudyTimeSync();
  // Cross-device sync: reconciles local progress with the signed-in user's
  // cloud copy on sign-in, then keeps the two in step. A no-op in solo
  // mode or while signed out — see the hook's own doc comment.
  useCloudSync();
  const [indexOpen, setIndexOpen] = useState(false);
  /** Held true for the length of the exit animation, so the panel can play it
   *  before unmounting. Without this the index vanishes on the frame the
   *  button is pressed, which is what made opening feel animated and closing
   *  feel like a bug. */
  const [indexClosing, setIndexClosing] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const theme = useStore((s) => s.theme);
  const setTheme = useStore((s) => s.setTheme);
  const storedCourse = useStore((s) => s.course);
  const setCourse = useStore((s) => s.setCourse);
  // Before the store has loaded, the route decides (the server render can't
  // know the stored choice); after, a course's own pages make it the course.
  const pathCourse = courseOfPath(pathname);
  const course = mounted ? (pathCourse ?? storedCourse ?? 'latin') : (pathCourse ?? 'latin');
  useEffect(() => {
    if (mounted && pathCourse && pathCourse !== storedCourse) setCourse(pathCourse);
  }, [mounted, pathCourse, storedCourse, setCourse]);
  const NAV = navForCourse(course);

  useEffect(() => setMounted(true), []);

  // Decided once, after the store has loaded from this browser and it's known
  // whether anyone is signed in. Not on a lesson or legal page, so a shared
  // link opens straight to what was shared.
  const [onboarding, setOnboarding] = useState<boolean | null>(null);
  useEffect(() => {
    if (!mounted || profile === undefined || onboarding !== null) return;
    const quietRoute = /^\/(learn\/.+|privacy|support)/.test(pathname);
    setOnboarding(!quietRoute && needsOnboarding(Boolean(profile)));
  }, [mounted, onboarding, pathname, profile]);

  /** Close with no animation at all — used when the route changes, where the
   *  page underneath is being replaced and an exit animation would play over
   *  the top of the new one. */
  const closeIndexNow = useCallback(() => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    setIndexClosing(false);
    setIndexOpen(false);
  }, []);

  /** Close by playing the exit animation first. Skipped entirely when the
   *  reader has asked for reduced motion: the CSS collapses the animation to
   *  nothing, so waiting out its duration would just be an unexplained delay. */
  const closeIndex = useCallback(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      closeIndexNow();
      return;
    }
    setIndexClosing(true);
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setIndexClosing(false);
      setIndexOpen(false);
    }, 170);
  }, [closeIndexNow]);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  /**
   * The index docks directly beneath the masthead, whose height varies with
   * the clamped wordmark. Measuring beats hardcoding: the wordmark is fluid,
   * so any fixed offset would be wrong at most viewport widths.
   */
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const apply = () =>
      document.documentElement.style.setProperty('--masthead', `${el.offsetHeight}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /**
   * `--vw`: the viewport's content width, which is what every anchored
   * popover in the app (the glossary, the annotate bar) needs to clamp
   * itself against. CSS's own `100vw` is the wrong number for that — it
   * includes a classic scrollbar's width, so a popover clamped against it
   * can still end up a scrollbar's width past the right edge. `clientWidth`
   * is the honest measurement, so it is published once here rather than
   * re-measured by each popover.
   */
  useEffect(() => {
    const apply = () =>
      document.documentElement.style.setProperty(
        '--vw',
        `${document.documentElement.clientWidth}px`,
      );
    apply();
    window.addEventListener('resize', apply);
    const ro = new ResizeObserver(apply);
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener('resize', apply);
      ro.disconnect();
    };
  }, []);

  /**
   * Keeps the DOM attribute in sync once the store rehydrates from
   * localStorage, and heals a value left over from the retired "system"
   * mode: a theme persisted before that removal is still, literally, the
   * string 'system' in someone's localStorage, and JSON does not enforce
   * the narrower type. Coercing it to a concrete choice here — once, the
   * first time it is seen — is cheaper than a version-bumped migration and
   * touches no one who was never on that build.
   */
  useEffect(() => {
    if (!mounted) return;
    if (theme !== 'light' && theme !== 'dark') {
      setTheme(prefersDarkDefault() ? 'dark' : 'light');
      return;
    }
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme, mounted, setTheme]);

  useEffect(() => closeIndexNow(), [pathname, closeIndexNow]);

  // The index is a full-screen overlay on touch layouts, so the page beneath
  // must not scroll under it.
  useEffect(() => {
    if (!indexOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [indexOpen]);

  /* Keyboard: cmd/ctrl-K opens the palette; `g` then a key jumps to a section. */
  const [gPending, setGPending] = useState(false);
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing =
        el &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.isContentEditable ||
          el.getAttribute('role') === 'textbox');

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape' && indexOpen) {
        closeIndex();
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '?') {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (gPending) {
        const item = NAV.find((n) => n.key === e.key.toLowerCase());
        setGPending(false);
        if (item) {
          e.preventDefault();
          router.push(item.href);
        }
        return;
      }
      if (e.key.toLowerCase() === 'g') {
        setGPending(true);
        window.setTimeout(() => setGPending(false), 1600);
      }
    },
    [gPending, router, indexOpen, closeIndex, NAV],
  );

  useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKey]);

  const days = daysUntilExam();
  const isActive = (href: string) => activeFor(pathname, href);
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/signup');

  const primaryItems = (course === 'greek' ? GREEK_PRIMARY : PRIMARY).map((href) => NAV.find((n) => n.href === href)).filter(
    (n): n is (typeof NAV)[number] => Boolean(n),
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <header
        ref={headerRef}
        className="no-print sticky top-0 z-30 border-b"
        style={{
          borderColor: 'var(--rule)',
          background: 'color-mix(in srgb, var(--bg) 92%, transparent)',
          backdropFilter: 'saturate(1.4) blur(8px)',
        }}
      >
        {/* Inside the masthead, so the index (docked at --masthead) still
            lines up beneath everything above it. */}
        <AppBanner />
        <div className="mx-auto flex w-full max-w-[1160px] items-center justify-between gap-6 px-5 py-3.5 sm:px-10 sm:py-4">
          {/* Wordmark — also the link home, which is why no "Dashboard" item
              appears in the nav beside it. `.home-link` draws the same
              underline the section links use, active on "/" exactly the way
              theirs is active on their own route — so the logo reads as one
              of the row's own page links rather than as separate decoration,
              with no caption needed to say so. */}
          <Link
            href="/"
            data-active={isActive('/')}
            className="squish home-link shrink-0"
          >
            <span
              className="wordmark"
              style={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 2.875rem)' }}
            >
              Lectio
            </span>
          </Link>

          {/* Wide nav. Full labels, since there is room for them. */}
          <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
            {primaryItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive(item.href)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className="nav-item whitespace-nowrap"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Controls. Search and the theme toggle are here rather than only
              inside the index: both are things you reach for while reading,
              and needing to open a menu first to find either one is a tax on
              the two controls most likely to be wanted mid-sentence. They are
              icon-only so that four controls still clear a 360px phone. */}
          {/* The gap is tight because each control now carries its own 36px
              hit box (see `.icon-btn`); a wider gap on top of that would
              push four controls past the edge of a 360px phone. */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="icon-btn"
              title="Search everything (⌘K)"
              aria-label="Search passages, words and drills"
            >
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>

            <ThemeToggle theme={theme} setTheme={setTheme} mounted={mounted} />

            <AccountMenu profile={profile} accountsEnabled={accountsEnabled} />

            <button
              type="button"
              onClick={() => (indexOpen ? closeIndex() : setIndexOpen(true))}
              aria-expanded={indexOpen}
              aria-controls="section-index"
              className="icon-btn gap-2.5"
              style={{ color: indexOpen ? 'var(--fg)' : undefined }}
            >
              <span className="slab-sm hidden sm:inline" style={{ color: 'inherit' }}>
                {indexOpen ? 'Close' : 'Index'}
              </span>
              {/* Three rules that fold into the cross — see `.burger` in
                  globals.css. Kept as one persistent set of paths rather than
                  two icons swapped on state, because only the first can be
                  animated between the two shapes. */}
              <svg
                className="burger"
                data-open={indexOpen}
                width="19"
                height="19"
                viewBox="0 0 19 19"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2.5 5.5h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M2.5 9.5h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M2.5 13.5h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <span className="sr-only">{indexOpen ? 'Close index' : 'Open index of all sections'}</span>
            </button>
          </div>
        </div>

        {/* Narrow nav. The same five sections, on their own strip under the
            wordmark, using each one's short label so all five fit a phone
            without scrolling. It scrolls if they ever do not — a section the
            strip cannot show is still one tap away in the index, but it should
            never come to that. */}
        <nav
          aria-label="Sections"
          className="nav-strip mx-auto flex w-full max-w-[1160px] items-center gap-4 overflow-x-auto px-5 pb-2.5 sm:gap-7 sm:px-10 lg:hidden"
        >
          {primaryItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={isActive(item.href)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="nav-item whitespace-nowrap"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                fontWeight: 500,
                /* Tighter than the wide nav's 0.1em. All five have to clear a
                   360px phone, and tracking is the cheapest width to give
                   back before the labels themselves start to suffer. */
                letterSpacing: '0.055em',
                textTransform: 'uppercase',
              }}
            >
              {item.short ?? item.label}
            </Link>
          ))}
        </nav>
      </header>

      {indexOpen && (
        <SectionIndex
          pathname={pathname}
          nav={navFor(profile?.role ?? null, course)}
          course={course}
          onCourse={setCourse}
          days={days}
          mounted={mounted}
          theme={theme}
          setTheme={setTheme}
          closing={indexClosing}
          onOpenPalette={() => {
            closeIndexNow();
            setPaletteOpen(true);
          }}
          onClose={closeIndexNow}
          onDismiss={closeIndex}
        />
      )}

      <main id="main" className="min-w-0 flex-1">
        <AccountProvider value={profile}>{children}</AccountProvider>
      </main>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      {/* A brand-new visitor gets the first-run questions instead of the
          welcome splash and the sign-in invitation; everyone else gets those
          as before. */}
      {mounted && !isAuthRoute && onboarding && (
        <Onboarding accountsEnabled={accountsEnabled} onDone={() => setOnboarding(false)} />
      )}
      {mounted && !isAuthRoute && onboarding === false && <SplashScreen />}
      {mounted && !isAuthRoute && <DailyGoalToast />}
      {mounted && accountsEnabled && profile === null && !isAuthRoute && onboarding === false && <WelcomeGate />}
      {mounted && accountsEnabled && profile && (
        <FirstLoginWelcome userId={profile.id} displayName={profile.display_name} role={profile.role} />
      )}
    </div>
  );
}

/**
 * The index: everything the app has, one layer above the page rather than
 * instead of it.
 *
 * It used to replace the whole viewport below the masthead — press the button
 * and the page you were reading simply vanished, with nothing to say an
 * overlay had opened or how to get back. That is what made it alarming. It is
 * now a panel: a scrim dims the page behind it (and dismisses it on a click),
 * the panel is bounded, rounded and shadowed so it reads as something laid on
 * top, and the page stays visible underneath the whole time.
 *
 * Finding things got two fixes. The five sections a student uses constantly
 * are now in the masthead itself, so this list is no longer the only way to
 * navigate — it is the overflow. And search leads it, because typing three
 * letters beats reading fourteen labels whenever you already know what you
 * want.
 *
 * On a wide screen the entries carry their blurbs, four columns of them. On a
 * phone that same content is a wall, so the narrow layout shows labels alone
 * and drops every keyboard affordance — the per-item shortcut chips, the ⌘K
 * badge, the "press g" hint. A touch device has no keyboard to press them on.
 */
function SectionIndex({
  pathname,
  nav,
  days,
  mounted,
  theme,
  setTheme,
  closing,
  onOpenPalette,
  onClose,
  onDismiss,
  course,
  onCourse,
}: {
  course: 'latin' | 'greek';
  onCourse: (c: 'latin' | 'greek') => void;
  pathname: string;
  /** Role-adjusted — a teacher's home screen is their classrooms. */
  nav: NavItem[];
  days: number;
  mounted: boolean;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  closing: boolean;
  onOpenPalette: () => void;
  /** Instant close, for following a link out of the panel. */
  onClose: () => void;
  /** Animated close, for dismissing the panel and staying put. */
  onDismiss: () => void;
}) {
  const isActive = (href: string) => activeFor(pathname, href);

  return (
    <>
      {/* The scrim is what turns this from a replacement into an overlay. It
          starts below the masthead so the close button it came from stays lit
          and reachable. */}
      <div
        className="index-scrim no-print fixed inset-x-0 bottom-0 z-20"
        data-closing={closing}
        style={{ top: 'var(--masthead, 64px)' }}
        onClick={onDismiss}
        aria-hidden="true"
      />

      <div
        id="section-index"
        data-closing={closing}
        className="index-panel no-print fixed inset-x-0 z-[25] mx-auto w-full max-w-[1160px] overflow-y-auto border-b sm:border-x"
        style={{
          top: 'var(--masthead, 64px)',
          maxHeight: 'calc(100dvh - var(--masthead, 64px) - 1.25rem)',
          background: 'var(--panel)',
          borderColor: 'var(--rule)',
          borderBottomLeftRadius: 'var(--r-lg)',
          borderBottomRightRadius: 'var(--r-lg)',
          boxShadow: '0 24px 60px -24px var(--shadow), 0 2px 8px -4px var(--shadow2)',
        }}
      >
        <div className="px-5 pb-8 pt-5 sm:px-9 sm:pb-10 sm:pt-7">
          {/* Search leads, because it is the fastest route to any of the
              fourteen things below it. */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="squish mb-7 flex w-full items-center gap-3 rounded-[var(--r-md)] border px-4 py-3 text-left sm:mb-9"
            style={{
              borderColor: 'var(--rule-strong)',
              background: 'var(--bg)',
              color: 'var(--fg-muted)',
              transition: 'border-color var(--dur-2) var(--ease-io)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem' }}>
              Search passages, words and drills
            </span>
            <span className="kbd !hidden sm:!inline-flex ml-auto" aria-hidden="true">⌘K</span>
          </button>

          <div className="mb-7 flex flex-wrap items-center gap-3 sm:mb-9">
            <span className="slab-sm" style={{ color: 'var(--fg-muted)' }}>Course</span>
            <CourseSwitch course={course} onCourse={(c) => { onCourse(c); onClose(); }} />
          </div>

          <div className="grid gap-x-10 gap-y-7 sm:gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.id}>
                <div
                  className="rubric mb-1.5 border-b pb-2 sm:mb-3 sm:pb-2.5"
                  style={{ borderColor: 'var(--rule)' }}
                >
                  {group.label}
                </div>
                <ul className="stagger flex flex-col">
                  {nav.filter((n) => n.group === group.id).map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={active ? 'page' : undefined}
                          data-active={active}
                          className="index-row -mx-2.5 block rounded-[var(--r-sm)] px-2.5 py-2.5 sm:py-3"
                        >
                          <span className="flex items-baseline justify-between gap-3">
                            <span
                              style={{
                                fontFamily: 'var(--font-latin)',
                                fontSize: '1.3125rem',
                                lineHeight: 1.2,
                                color: active ? 'var(--accent)' : 'var(--fg)',
                              }}
                            >
                              {item.label}
                            </span>
                            <span className="kbd !hidden shrink-0 sm:!inline-flex" aria-hidden="true">
                              {item.key}
                            </span>
                          </span>
                          <span
                            className="mt-1 hidden sm:block"
                            style={{
                              fontFamily: 'var(--font-latin)',
                              fontSize: '0.9375rem',
                              lineHeight: 1.45,
                              color: 'var(--fg-muted)',
                            }}
                          >
                            {item.blurb}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t pt-5 sm:mt-10"
            style={{ borderColor: 'var(--rule)' }}
          >
            <div className="inline-flex items-center gap-2.5">
              <ThemeToggle theme={theme} setTheme={setTheme} mounted={mounted} />
              <span style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--fg-muted)' }}>
                {!mounted ? 'Theme' : theme === 'dark' ? 'Dark theme' : 'Light theme'}
              </span>
            </div>

            {/* Keyboard-only, so it is not shown where there is no keyboard. */}
            <span
              className="hidden sm:inline"
              style={{ fontFamily: 'var(--font-latin)', fontSize: '1.0625rem', color: 'var(--fg-muted)' }}
            >
              Press <span className="kbd">g</span> then a letter to jump from anywhere.
            </span>

            <Link
              href="/plan"
              onClick={onClose}
              className="squish inline-flex items-baseline gap-2 sm:ml-auto"
              title="Days until the exam"
            >
              <span
                style={{ fontFamily: 'var(--font-serif)', fontSize: '1.375rem', lineHeight: 1, color: 'var(--fg)' }}
              >
                {mounted ? days : '—'}
              </span>
              <span className="slab-sm">days to the exam</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

/** A plain two-way toggle — light or dark, chosen once and kept until
 *  changed again. There is no third "system" state to cycle through. */
function ThemeToggle({
  theme,
  setTheme,
  mounted,
}: {
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  mounted: boolean;
}) {
  /*
   * Both gated on `mounted`, not just `theme` — `theme` itself can
   * legitimately differ between the server render (always the SSR-safe
   * 'light' fallback) and the client's first render (whatever
   * `prefersDarkDefault()` resolves to right now, e.g. 'dark' outside
   * 6am-6pm local time), which is exactly the kind of per-request state a
   * server can't know and hydration mismatches are made of. Freezing both
   * to one fixed string until `mounted` flips true post-hydration keeps
   * the very first client render textually identical to the server's.
   */
  const next = !mounted ? 'dark' : theme === 'light' ? 'dark' : 'light';
  const label = !mounted ? 'Theme' : theme === 'dark' ? 'Dark theme' : 'Light theme';
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      title={`${label} — click for ${next}`}
      aria-label={`${label}. Switch to ${next}.`}
      /* Shares `.icon-btn` with the search and index buttons beside it, so
         all three warm and sink identically; `.theme-toggle` adds the turn
         of the glyph on top. It used to rotate on hover and then answer a
         real press with nothing at all. */
      className="icon-btn theme-toggle"
    >
      <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        {mounted && theme === 'dark' ? (
          <path
            d="M13.2 9.6A5.6 5.6 0 016.4 2.8a5.6 5.6 0 106.8 6.8z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.3" />
            <path
              d="M8 1.5v1.2M8 13.3v1.2M14.5 8h-1.2M2.7 8H1.5M12.6 3.4l-.85.85M4.25 11.75l-.85.85M12.6 12.6l-.85-.85M4.25 4.25l-.85-.85"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </button>
  );
}

/** Whether a nav item is the current section. The Greek course's map is
 *  active on its lessons too, but not on the Greek reading room. */
function activeFor(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  if (href === '/greek') return pathname === '/greek' || pathname.startsWith('/greek/learn');
  return pathname.startsWith(href);
}

/** Latin or Greek: which course the app shows. Switching goes to that
 *  course's map, where its lessons are, unless `stay`. */
export function CourseSwitch({
  course,
  onCourse,
  stay = false,
}: {
  course: 'latin' | 'greek';
  onCourse: (c: 'latin' | 'greek') => void;
  /** Switch in place (the dashboard), rather than going to the course map. */
  stay?: boolean;
}) {
  const router = useRouter();
  const pick = (c: 'latin' | 'greek') => {
    onCourse(c);
    if (!stay) router.push(c === 'greek' ? '/greek' : '/learn');
  };
  return (
    <div role="radiogroup" aria-label="Course" className="inline-flex rounded-full border p-0.5" style={{ borderColor: 'var(--rule-strong)' }}>
      {(['latin', 'greek'] as const).map((c) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={course === c}
          onClick={() => pick(c)}
          className="squish rounded-full px-3.5 py-1"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            background: course === c ? 'var(--fg)' : 'transparent',
            color: course === c ? 'var(--bg)' : 'var(--fg-muted)',
          }}
        >
          {c === 'latin' ? 'Latin' : 'Greek'}
        </button>
      ))}
    </div>
  );
}
