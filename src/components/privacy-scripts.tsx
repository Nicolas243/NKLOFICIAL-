'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { getPortalAnalyticsArea } from '@/lib/analytics';
import { createPageViewEvent } from '@/lib/analytics-pageview';

export const CONSENT_STORAGE_KEY = 'nkl_privacy_consent';
export const CONSENT_EVENT = 'nkl:privacy-consent';
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com';
const UTM_STORAGE_KEY = 'nkl_utm_attribution_v1';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
type Consent = 'accepted' | 'rejected';

type PostHogClient = typeof import('posthog-js').default;

let posthogClient: PostHogClient | null = null;
let posthogInitialized = false;

export function getPostHogClient(): PostHogClient | null {
  return posthogClient;
}

export function capturePostHogClientException(
  error: unknown,
  additionalProperties?: Record<string, unknown>,
): void {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return;

  if (posthogClient) {
    posthogClient.captureException(error, additionalProperties);
    return;
  }

  try {
    if (window.localStorage.getItem(CONSENT_STORAGE_KEY) !== 'accepted') return;
  } catch {
    return;
  }

  void import('posthog-js')
    .then(({ default: posthog }) => {
      if (!posthogInitialized) {
        posthog.init(POSTHOG_KEY, {
          api_host: POSTHOG_HOST,
          capture_pageview: false,
          capture_pageleave: true,
          capture_exceptions: true,
          persistence: 'localStorage',
          respect_dnt: true,
        });
        posthogInitialized = true;
      }
      posthogClient = posthog;
      posthog.captureException(error, additionalProperties);
    })
    .catch(() => {
      // Ignore dynamic import failures inside error boundaries.
    });
}

function readOrCaptureUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const search = new URLSearchParams(window.location.search);
    const fresh: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const value = search.get(key)?.trim();
      if (value) fresh[key] = value.slice(0, 120);
    }
    if (Object.keys(fresh).length > 0) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const stored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Record<string, unknown>;
      return Object.fromEntries(
        Object.entries(parsed).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
      );
    }
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return {};
}

function ConsentAnalytics({ consent, portalArea }: { consent: Consent | null; portalArea: string }) {
  const pathname = usePathname();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (consent !== 'accepted') {
      if (posthogClient) {
        posthogClient.opt_out_capturing();
        posthogClient.reset();
        posthogClient = null;
        posthogInitialized = false;
      }
      lastTrackedPathRef.current = null;
      return;
    }

    const utms = readOrCaptureUtmParams();
    window.clarity?.('set', 'portal_area', portalArea);
    for (const [utmKey, utmValue] of Object.entries(utms)) {
      window.clarity?.('set', utmKey, utmValue);
    }

    if (!POSTHOG_KEY) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const loadPostHog = (): void => {
      void import('posthog-js')
        .then(({ default: posthog }) => {
          if (cancelled) return;

          if (!posthogInitialized) {
            posthog.init(POSTHOG_KEY, {
              api_host: POSTHOG_HOST,
              capture_pageview: false,
              capture_pageleave: true,
              capture_exceptions: true,
              persistence: 'localStorage',
              respect_dnt: true,
            });
            posthogInitialized = true;
          }

          posthogClient = posthog;
          posthog.register({ portal_area: portalArea, ...utms });
          if (lastTrackedPathRef.current !== pathname) {
            lastTrackedPathRef.current = pathname;
            posthog.capture('$pageview', { $current_url: window.location.href, portal_area: portalArea });
          }
        })
        .catch((error: unknown) => {
          console.error('Não foi possível inicializar o PostHog.', error);
        });
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(loadPostHog, { timeout: 800 });
    } else {
      timeoutId = window.setTimeout(loadPostHog, 300);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [consent, pathname, portalArea]);

  useEffect(() => {
    if (consent !== 'accepted') return;

    const pageView = createPageViewEvent(pathname);
    if (!window.gtag) {
      window.dataLayer = window.dataLayer ?? [];
      window.gtag = (command, eventName, params) => {
        window.dataLayer?.push([command, eventName, params]);
      };
    }
    window.gtag?.('event', pageView.eventName, { ...pageView.params, portal_area: portalArea });
    window.clarity?.('set', 'portal_area', portalArea);
    if (posthogInitialized && lastTrackedPathRef.current !== pathname) {
      lastTrackedPathRef.current = pathname;
      getPostHogClient()?.capture('$pageview', { $current_url: window.location.href, portal_area: portalArea });
    }
  }, [consent, pathname, portalArea]);

  if (consent !== 'accepted') return null;

  return (
    <>
      <Analytics />
      {CLARITY_PROJECT_ID && (
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", ${JSON.stringify(CLARITY_PROJECT_ID)});
          `}
        </Script>
      )}
    </>
  );
}

export function PrivacyScripts() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent | null>(null);
  const portalArea = getPortalAnalyticsArea(pathname);

  useEffect(() => {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'accepted' || stored === 'rejected') {
      const frame = window.requestAnimationFrame(() => setConsent(stored));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  function saveConsent(value: Consent) {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    setConsent(value);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  }

  return (
    <>
      <ConsentAnalytics consent={consent} portalArea={portalArea} />
      {consent === 'accepted' && (
        <>
          <Script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8249438839607534"
            crossOrigin="anonymous"
            strategy="lazyOnload"
          />
          <Script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-QD0HQJFWVW"
            strategy="lazyOnload"
          />
          <Script id="google-analytics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-QD0HQJFWVW', { send_page_view: false });
            `}
          </Script>
        </>
      )}

      {consent === null && (
        <aside
          className="fixed inset-x-3 bottom-3 z-[100000] mx-auto max-w-2xl rounded-2xl border border-border bg-background/95 p-4 shadow-2xl backdrop-blur-md"
          aria-label="Preferências de privacidade"
        >
          <p className="text-sm leading-relaxed">
            Usamos recursos necessários para o funcionamento do site. Com sua autorização,
            também ativamos Google Analytics, Microsoft Clarity, PostHog, Vercel Analytics e anúncios
            para medir audiência, melhorar a experiência e manter o Portal NKL.
            Saiba mais na <Link href="/privacidade" className="font-bold text-neon hover:underline">Política de Privacidade</Link>.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => saveConsent('accepted')} className="rounded-lg bg-neon px-4 py-2 text-sm font-bold text-background">
              Aceitar não essenciais
            </button>
            <button type="button" onClick={() => saveConsent('rejected')} className="rounded-lg border border-border px-4 py-2 text-sm font-bold hover:bg-surface">
              Recusar não essenciais
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
