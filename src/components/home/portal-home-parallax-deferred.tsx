'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const PortalHomeParallax = dynamic(
  () => import('@/components/portal-home-parallax').then((mod) => mod.PortalHomeParallax),
  { ssr: false },
);

export function PortalHomeParallaxDeferred() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const activate = (): void => setReady(true);

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(activate, { timeout: 900 });
    } else {
      timeoutId = window.setTimeout(activate, 300);
    }

    return () => {
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!ready) return null;
  return <PortalHomeParallax />;
}
