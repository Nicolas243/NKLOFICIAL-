'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getPortalSurface } from '@/lib/income-portal';

const PortalHomeParallax = dynamic(
  () => import('@/components/portal-home-parallax').then((module) => module.PortalHomeParallax),
  { ssr: false },
);

const MUSIC_PARALLAX_SPEEDS = [-0.08, -0.18, -0.26] as const;

export function ParallaxBackground() {
  const pathname = usePathname();
  const layers = useRef<Array<HTMLDivElement | null>>([]);
  const surface = getPortalSurface(pathname);
  const [ecosystemReady, setEcosystemReady] = useState(false);

  useEffect(() => {
    if (surface !== 'ecosystem') {
      const frame = window.requestAnimationFrame(() => setEcosystemReady(false));
      return () => window.cancelAnimationFrame(frame);
    }

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const activate = (): void => setEcosystemReady(true);

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(activate, { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(activate, 350);
    }

    return () => {
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [surface]);

  useEffect(() => {
    if (surface !== 'music') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame: number | undefined;

    const updateLayers = (): void => {
      frame = undefined;
      const scrollY = window.scrollY;
      layers.current.forEach((layer, index) => {
        if (!layer) return;
        const speed = MUSIC_PARALLAX_SPEEDS[index] ?? 0;
        const offsetY = reducedMotion ? 0 : Math.round(scrollY * speed * 100) / 100;
        layer.style.backgroundPositionY = `${offsetY}px`;
      });
    };

    const handleScroll = (): void => {
      if (frame === undefined) {
        frame = window.requestAnimationFrame(updateLayers);
      }
    };

    updateLayers();
    if (reducedMotion) return;

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [surface]);

  if (surface === 'home') {
    return null;
  }

  if (surface === 'ecosystem') {
    if (!ecosystemReady) return null;
    return (
      <div className="income-parallax-field fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <PortalHomeParallax variant="ecosystem" />
      </div>
    );
  }

  // Tres camadas infinitas em SVG data-URI (pentagramas, notas/claves e particulas acusticas)
  // estilizadas em globals.css com suporte a tema claro e escuro, movidas via backgroundPositionY.
  return (
    <div className="music-parallax-field fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        ref={(layer) => {
          layers.current[0] = layer;
        }}
        className="music-parallax-layer music-parallax-staves"
      />
      <div
        ref={(layer) => {
          layers.current[1] = layer;
        }}
        className="music-parallax-layer music-parallax-notes"
      />
      <div
        ref={(layer) => {
          layers.current[2] = layer;
        }}
        className="music-parallax-layer music-parallax-particles"
      />
      <div className="site-texture site-texture-music fixed inset-0" />
    </div>
  );
}
