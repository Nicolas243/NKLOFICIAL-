'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getPortalSurface } from '@/lib/income-portal';

const PortalHomeParallax = dynamic(
  () => import('@/components/portal-home-parallax').then((module) => module.PortalHomeParallax),
  { ssr: false },
);

const LUTHIERS_AND_VIOLINS: ReadonlyArray<string> = [
  'Antonio Stradivari', 'Messiah 1716', 'Soil 1714', 'Betts 1704',
  'Giuseppe Guarneri', 'Il Cannone 1743', 'Lord Wilton 1742', 'Vieuxtemps 1741',
  'Nicolò Amati', 'Alard 1649', 'King Henry IV 1595', 'Hammerle 1658',
  'Andrea Amati', 'Charles IX 1564', 'The King 1572', 'Kurtz 1560',
  'Gasparo da Salò', 'Kievman 1590', 'Treasury 1580', 'Hussey 1585',
  'G.P. Maggini', 'Dumas 1615', 'De Bériot 1620', 'Sainte Cecile 1625',
  'Jacob Stainer', 'Stainer 1658', 'Stainer 1668', 'Stainer 1679',
  'Carlo Bergonzi', 'Kreisler 1740', 'Baron Knoop 1733', 'Perlman 1735',
  'G.B. Guadagnini', 'Ex-Vieuxtemps 1750', 'Wieniawski 1753', 'Grumiaux 1773',
  'J.B. Vuillaume', 'Evangéliste 1845', 'Ysaÿe 1865', 'Carrodus 1850',
];

const MUSIC_SYMBOLS: ReadonlyArray<string> = [
  '𝄞', '𝄡', '𝄢', '♩', '♪', '♫', '♬', '𝄾', '𝄿', '𝅀', '♯', '♭', '♮', '𝄆', '𝄇', '𝄐', '𝄪',
];

const CELL_WIDTH = 360;
const CELL_HEIGHT = 110;
const BASE_HORIZONTAL_SPEED = 18;
const MAX_HORIZONTAL_SPEED = 26;
const VERTICAL_SPEED = 6;
const SCROLL_MULTIPLIER = 0.65;

type HoneycombNode = {
  id: string;
  label: string;
  isSymbol: boolean;
  left: number;
  top: number;
  rotate: number;
};

type HoneycombLayer = {
  layerWidth: number;
  layerHeight: number;
  nodes: HoneycombNode[];
};

type HoneycombAnimation = {
  x: number;
  y: number;
  vx: number;
  targetVx: number;
};

function shuffle<T>(source: ReadonlyArray<T>): T[] {
  const arr = [...source];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildHoneycombLayer(viewportW: number, viewportH: number): HoneycombLayer {
  const minWidth = viewportW * 2;
  const minHeight = viewportH * 2;
  const cols = Math.ceil(minWidth / CELL_WIDTH) + 1;
  const rows = Math.ceil(minHeight / CELL_HEIGHT);
  const layerWidth = cols * CELL_WIDTH;
  const layerHeight = rows * CELL_HEIGHT;

  let poolLuthiers = shuffle(LUTHIERS_AND_VIOLINS);
  let poolSymbols = shuffle(MUSIC_SYMBOLS);

  const nextItem = (): { label: string; isSymbol: boolean } => {
    if (poolLuthiers.length === 0) poolLuthiers = shuffle(LUTHIERS_AND_VIOLINS);
    if (poolSymbols.length === 0) poolSymbols = shuffle(MUSIC_SYMBOLS);
    if (Math.random() < 0.75) {
      return { label: poolLuthiers.pop() as string, isSymbol: false };
    }
    return { label: poolSymbols.pop() as string, isSymbol: true };
  };

  const nodes: HoneycombNode[] = [];
  for (let r = 0; r < rows; r += 1) {
    const isOddRow = r % 2 === 1;
    const rowCols = isOddRow ? cols - 1 : cols;
    for (let c = 0; c < rowCols; c += 1) {
      const { label, isSymbol } = nextItem();
      const offsetX = Math.random() * 30 - 15;
      const offsetY = Math.random() * 20 - 10;
      const rotate = Math.floor(Math.random() * 20) - 10;
      const left = c * CELL_WIDTH + CELL_WIDTH / 2 + (isOddRow ? CELL_WIDTH / 2 : 0) + offsetX;
      const top = r * CELL_HEIGHT + CELL_HEIGHT / 2 + offsetY;
      nodes.push({ id: `${r}-${c}`, label, isSymbol, left, top, rotate });
    }
  }

  return { layerWidth, layerHeight, nodes };
}

export function ParallaxBackground() {
  const pathname = usePathname();
  const surface = getPortalSurface(pathname);
  const layer1Ref = useRef<HTMLDivElement | null>(null);
  const layer2Ref = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<HoneycombAnimation>({
    x: 0,
    y: 0,
    vx: BASE_HORIZONTAL_SPEED,
    targetVx: BASE_HORIZONTAL_SPEED,
  });
  const [ecosystemReady, setEcosystemReady] = useState(false);
  const [honeycomb, setHoneycomb] = useState<HoneycombLayer | null>(null);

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

    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    let resizeTimer: number | undefined;

    const generate = () => {
      lastW = window.innerWidth;
      lastH = window.innerHeight;
      setHoneycomb(buildHoneycombLayer(lastW, lastH));
    };

    const rafId = window.requestAnimationFrame(generate);

    const handleResize = () => {
      if (resizeTimer !== undefined) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (
          Math.abs(window.innerWidth - lastW) >= 160 ||
          Math.abs(window.innerHeight - lastH) >= 160
        ) {
          generate();
        }
      }, 220);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeTimer !== undefined) window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [surface]);

  useEffect(() => {
    if (surface !== 'music' || !honeycomb) return;
    const { layerWidth, layerHeight } = honeycomb;
    const animation = animationRef.current;
    let scrollOffset =
      (window.scrollY || document.documentElement.scrollTop) * SCROLL_MULTIPLIER;
    let previousTimestamp: number | undefined;
    let frame = 0;

    const wrap = (value: number, length: number): number =>
      length > 0 ? ((value % length) + length) % length : 0;

    const applyTransform = (timestamp: number) => {
      const delta =
        previousTimestamp === undefined
          ? 0
          : Math.min((timestamp - previousTimestamp) / 1000, 0.05);
      previousTimestamp = timestamp;

      if (delta > 0) {
        animation.vx +=
          (animation.targetVx - animation.vx) * (1 - Math.exp(-6 * delta));
        animation.x = wrap(animation.x + animation.vx * delta, layerWidth);
        animation.y = wrap(animation.y - VERTICAL_SPEED * delta, layerHeight);
      }

      const moveY = wrap(scrollOffset + animation.y, layerHeight);
      const l1 = layer1Ref.current;
      const l2 = layer2Ref.current;
      if (l1) {
        l1.style.transform = `translate3d(${-animation.x}px, ${moveY}px, 0)`;
      }
      if (l2) {
        l2.style.transform = `translate3d(${-animation.x}px, ${moveY - layerHeight}px, 0)`;
      }
      frame = window.requestAnimationFrame(applyTransform);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const halfWidth = Math.max(window.innerWidth / 2, 1);
      const horizontalPosition = (halfWidth - event.clientX) / halfWidth;
      animation.targetVx =
        Math.max(-1, Math.min(1, horizontalPosition)) * MAX_HORIZONTAL_SPEED;
    };

    const handleScroll = () => {
      const sc = window.scrollY || document.documentElement.scrollTop;
      scrollOffset = sc * SCROLL_MULTIPLIER;
    };

    frame = window.requestAnimationFrame(applyTransform);
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [surface, honeycomb]);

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

  const renderNodes = (prefix: string, horizontalOffset = 0) =>
    honeycomb?.nodes.map((node) => (
      <span
        key={`${prefix}-${node.id}`}
        className={node.isSymbol ? 'music-symbol' : 'violin-name'}
        style={{
          position: 'absolute',
          left: `${node.left + horizontalOffset}px`,
          top: `${node.top}px`,
          transform: `translate(-50%, -50%) rotate(${node.rotate}deg)`,
          whiteSpace: 'nowrap',
        }}
      >
        {node.label}
      </span>
    ));

  return (
    <div
      id="parallax-bg-dynamic"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {honeycomb && (
        <>
          <div
            ref={layer1Ref}
            data-parallax-layer="1"
            style={{
              position: 'absolute',
              width: `${honeycomb.layerWidth * 2}px`,
              height: `${honeycomb.layerHeight}px`,
              left: '50%',
              marginLeft: `-${honeycomb.layerWidth / 2}px`,
              willChange: 'transform',
            }}
          >
            {renderNodes('l1')}
            {renderNodes('l1-copy', honeycomb.layerWidth)}
          </div>
          <div
            ref={layer2Ref}
            data-parallax-layer="2"
            style={{
              position: 'absolute',
              width: `${honeycomb.layerWidth * 2}px`,
              height: `${honeycomb.layerHeight}px`,
              left: '50%',
              marginLeft: `-${honeycomb.layerWidth / 2}px`,
              willChange: 'transform',
            }}
          >
            {renderNodes('l2')}
            {renderNodes('l2-copy', honeycomb.layerWidth)}
          </div>
        </>
      )}
    </div>
  );
}
