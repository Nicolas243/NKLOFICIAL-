'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';

const SLOW_NAV_PILL_DELAY_MS = 220;
const NAV_FAILSAFE_TIMEOUT_MS = 8_000;

function RouteProgressBarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const barRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const activeRef = useRef(false);
  const intervalRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const pillTimerRef = useRef<number | null>(null);
  const failsafeTimerRef = useRef<number | null>(null);
  const [showSlowPill, setShowSlowPill] = useState(false);

  useEffect(() => {
    const clearAllTimers = () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (pillTimerRef.current) {
        window.clearTimeout(pillTimerRef.current);
        pillTimerRef.current = null;
      }
      if (failsafeTimerRef.current) {
        window.clearTimeout(failsafeTimerRef.current);
        failsafeTimerRef.current = null;
      }
    };

    const finishNavigation = () => {
      clearAllTimers();
      delete document.documentElement.dataset.navigating;
      setShowSlowPill(false);

      const bar = barRef.current;
      if (activeRef.current && bar) {
        activeRef.current = false;
        progressRef.current = 1;
        bar.style.transform = 'scaleX(1)';
        bar.style.opacity = '1';

        hideTimerRef.current = window.setTimeout(() => {
          if (!barRef.current) return;
          barRef.current.style.opacity = '0';
          window.setTimeout(() => {
            if (!barRef.current || activeRef.current) return;
            progressRef.current = 0;
            barRef.current.style.transform = 'scaleX(0)';
          }, 200);
        }, 140);
      }
    };

    finishNavigation();

    return () => {
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };
  }, [pathname, searchParams]);

  useEffect(() => {
    const startNavigation = () => {
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (pillTimerRef.current) {
        window.clearTimeout(pillTimerRef.current);
        pillTimerRef.current = null;
      }
      if (failsafeTimerRef.current) {
        window.clearTimeout(failsafeTimerRef.current);
        failsafeTimerRef.current = null;
      }

      const bar = barRef.current;
      if (!bar) return;

      activeRef.current = true;
      progressRef.current = 0.28;
      document.documentElement.dataset.navigating = 'true';
      bar.style.opacity = '1';
      bar.style.transform = 'scaleX(0.28)';

      pillTimerRef.current = window.setTimeout(() => {
        if (activeRef.current) {
          setShowSlowPill(true);
        }
      }, SLOW_NAV_PILL_DELAY_MS);

      intervalRef.current = window.setInterval(() => {
        if (!barRef.current || !activeRef.current) return;
        if (progressRef.current < 0.88) {
          progressRef.current = Math.min(
            0.88,
            progressRef.current + Math.max(0.02, (0.9 - progressRef.current) * 0.18),
          );
          barRef.current.style.transform = `scaleX(${progressRef.current.toFixed(3)})`;
        }
      }, 180);

      failsafeTimerRef.current = window.setTimeout(() => {
        if (!activeRef.current) return;
        activeRef.current = false;
        delete document.documentElement.dataset.navigating;
        setShowSlowPill(false);
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        if (barRef.current) {
          barRef.current.style.opacity = '0';
          barRef.current.style.transform = 'scaleX(0)';
        }
      }, NAV_FAILSAFE_TIMEOUT_MS);
    };

    function handleClick(event: MouseEvent): void {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        const current = `${window.location.pathname}${window.location.search}`;
        const next = `${nextUrl.pathname}${nextUrl.search}`;
        if (current === next) return;
      } catch {
        return;
      }

      startNavigation();
    }

    function handlePopState(): void {
      startNavigation();
    }

    document.addEventListener('click', handleClick, true);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('popstate', handlePopState);
      delete document.documentElement.dataset.navigating;
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      if (pillTimerRef.current) window.clearTimeout(pillTimerRef.current);
      if (failsafeTimerRef.current) window.clearTimeout(failsafeTimerRef.current);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[400] h-[3px] overflow-hidden bg-transparent"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-neon shadow-[0_0_10px_rgba(34,211,238,0.85)] will-change-transform transition-[transform,opacity] duration-200 ease-out"
          style={{ transform: 'scaleX(0)', opacity: 0 }}
        />
      </div>
      {showSlowPill && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-5 left-1/2 z-[400] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-border bg-surface/95 px-4 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur-md"
        >
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-orange/30 border-t-orange"
          />
          <span>Carregando página...</span>
        </div>
      )}
    </>
  );
}

export function RouteProgressBar() {
  return (
    <Suspense fallback={null}>
      <RouteProgressBarInner />
    </Suspense>
  );
}
