export type MusicInstrumentSlug =
  | 'violino'
  | 'viola'
  | 'violoncelo'
  | 'contrabaixo'
  | 'violino-eletrico';

export type SoundChartInstrumentKey =
  | 'violino'
  | 'viola'
  | 'cello'
  | 'contrabaixo'
  | 'violino-eletrico';

export type StudioToolInstrumentKey =
  | 'violino'
  | 'viola'
  | 'violoncelo'
  | 'contrabaixo';

export type RecomendadosInstrumentKey = 'todos' | 'violino' | 'viola' | 'cello';

export type MusicInstrumentMeta = {
  slug: MusicInstrumentSlug;
  label: string;
  shortLabel: string;
  soundChartKey: SoundChartInstrumentKey;
  studioToolKey: StudioToolInstrumentKey;
  recomendadosKey: RecomendadosInstrumentKey;
};

export const MUSIC_INSTRUMENT_STORAGE_KEY = 'nkl_selected_music_instrument_v1';
export const MUSIC_INSTRUMENT_EVENT = 'nkl:music-instrument-changed';
export const DEFAULT_MUSIC_INSTRUMENT: MusicInstrumentSlug = 'violino';

export const MUSIC_INSTRUMENTS: ReadonlyArray<MusicInstrumentMeta> = [
  {
    slug: 'violino',
    label: 'Violino',
    shortLabel: 'Violino',
    soundChartKey: 'violino',
    studioToolKey: 'violino',
    recomendadosKey: 'violino',
  },
  {
    slug: 'viola',
    label: 'Viola',
    shortLabel: 'Viola',
    soundChartKey: 'viola',
    studioToolKey: 'viola',
    recomendadosKey: 'viola',
  },
  {
    slug: 'violoncelo',
    label: 'Violoncelo',
    shortLabel: 'Cello',
    soundChartKey: 'cello',
    studioToolKey: 'violoncelo',
    recomendadosKey: 'cello',
  },
  {
    slug: 'contrabaixo',
    label: 'Contrabaixo',
    shortLabel: 'Contrabaixo',
    soundChartKey: 'contrabaixo',
    studioToolKey: 'contrabaixo',
    recomendadosKey: 'todos',
  },
  {
    slug: 'violino-eletrico',
    label: 'Violino Elétrico',
    shortLabel: 'V. Elétrico',
    soundChartKey: 'violino-eletrico',
    studioToolKey: 'violino',
    recomendadosKey: 'violino',
  },
];

const INSTRUMENT_ROUTES = new Set<string>([
  '/guia-de-cordas',
  '/professores',
  '/luthiers',
  '/lojas',
  '/musica/diagnostico',
  '/musica/ferramentas',
]);

function stripAccents(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function normalizeMusicInstrument(
  raw: string | null | undefined,
): MusicInstrumentSlug | null {
  if (!raw) return null;
  const normalized = stripAccents(raw.trim().toLowerCase())
    .replace(/\s+/g, '-')
    .replace(/_/g, '-');

  if (normalized === 'violino') return 'violino';
  if (normalized === 'viola') return 'viola';
  if (normalized === 'violoncelo' || normalized === 'cello') return 'violoncelo';
  if (normalized === 'contrabaixo' || normalized === 'baixo') return 'contrabaixo';
  if (normalized === 'violino-eletrico' || normalized === 'eletrico') {
    return 'violino-eletrico';
  }
  return null;
}

export function getMusicInstrumentMeta(
  slug: MusicInstrumentSlug,
): MusicInstrumentMeta {
  return (
    MUSIC_INSTRUMENTS.find((item) => item.slug === slug) ?? MUSIC_INSTRUMENTS[0]
  );
}

export function isInstrumentAwareRoute(pathname: string): boolean {
  return pathname === '/recomendados' || INSTRUMENT_ROUTES.has(pathname);
}

export function withMusicInstrumentHref(
  href: string,
  instrument: MusicInstrumentSlug,
): string {
  const hashIndex = href.indexOf('#');
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const queryIndex = withoutHash.indexOf('?');
  const path = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const rawQuery = queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : '';

  if (path === '/recomendados') {
    const meta = getMusicInstrumentMeta(instrument);
    const params = new URLSearchParams(rawQuery);
    params.delete('instrument');
    if (meta.recomendadosKey === 'todos') {
      params.delete('categoria');
    } else {
      params.set('categoria', meta.recomendadosKey);
    }
    const qs = params.toString();
    return `${path}${qs ? `?${qs}` : ''}${hash}`;
  }

  if (!INSTRUMENT_ROUTES.has(path)) {
    return href;
  }

  const params = new URLSearchParams(rawQuery);
  params.set('instrument', instrument);
  const qs = params.toString();
  return `${path}${qs ? `?${qs}` : ''}${hash}`;
}

export function matchesMusicInstrumentText(
  text: string | null | undefined,
  instrument: MusicInstrumentSlug,
): boolean {
  if (!text) return false;
  const normalized = stripAccents(text.toLowerCase());
  if (!normalized.trim()) return false;

  if (
    normalized.includes('cordas friccionadas') ||
    normalized.includes('instrumentos de arco') ||
    /\btodos\b/.test(normalized)
  ) {
    return true;
  }

  switch (instrument) {
    case 'violino':
      return /\bviolino\b/.test(normalized);
    case 'viola':
      return /\bviola\b/.test(normalized);
    case 'violoncelo':
      return /\b(violoncelo|cello)\b/.test(normalized);
    case 'contrabaixo':
      return /\b(contrabaixo|baixo)\b/.test(normalized);
    case 'violino-eletrico':
      return /\b(violino\s+eletrico|eletrico|violino)\b/.test(normalized);
    default:
      return false;
  }
}
