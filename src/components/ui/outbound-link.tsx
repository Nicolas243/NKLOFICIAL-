'use client';

import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { trackAnalyticsEvent } from '@/lib/analytics';

export type ProgramClickTracking = {
  programId?: string;
  programSlug: string;
  placement: string;
  subid?: string | null;
};

export function sendProgramClickBeacon(
  tracking: ProgramClickTracking | undefined,
  targetUrl: string,
): void {
  if (!tracking || typeof window === 'undefined') return;
  try {
    const body = JSON.stringify({
      ...(tracking.programId ? { programId: tracking.programId } : {}),
      programSlug: tracking.programSlug,
      placement: tracking.placement,
      subid: tracking.subid ?? null,
      targetUrl,
    });
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      if (navigator.sendBeacon('/api/programs/click', blob)) return;
    }
    void fetch('/api/programs/click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // tracking must never block outbound navigation
  }
}

type OutboundLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  trackingId: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  title?: string;
  style?: CSSProperties;
  sponsored?: boolean;
  clickTracking?: ProgramClickTracking;
};

export function OutboundLink({
  href,
  children,
  className,
  trackingId,
  onClick,
  title,
  style,
  sponsored = false,
  clickTracking,
}: OutboundLinkProps) {
  function handleClick(): void {
    const event = {
      trackingId,
      href,
      timestamp: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem('nkl_last_outbound_click', JSON.stringify(event));
    } catch (error) {
      console.info('[ANALYTICS] Click registrado:', trackingId, error instanceof Error ? error.message : 'storage indisponível');
    }

    sendProgramClickBeacon(clickTracking, href);

    trackAnalyticsEvent('outbound_click', {
      destination: href,
      sponsored,
      tracking_id: trackingId,
      ...(clickTracking?.placement ? { placement: clickTracking.placement } : {}),
      ...(clickTracking?.subid ? { subid: clickTracking.subid } : {}),
    });
  }

  return (
    <a href={href} target="_blank" rel={sponsored ? 'noopener noreferrer sponsored' : 'noopener noreferrer'} className={className} style={style} title={title} onClick={(event) => {
      handleClick();
      onClick?.(event);
    }}>
      {children}
    </a>
  );
}
