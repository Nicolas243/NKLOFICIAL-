'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import {
  DEFAULT_MUSIC_INSTRUMENT,
  MUSIC_INSTRUMENT_EVENT,
  MUSIC_INSTRUMENT_STORAGE_KEY,
  getMusicInstrumentMeta,
  normalizeMusicInstrument,
  type MusicInstrumentSlug,
} from '@/lib/music-instrument-context';

function subscribeSelectedInstrument(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === MUSIC_INSTRUMENT_STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();
  window.addEventListener('storage', handleStorage);
  window.addEventListener(MUSIC_INSTRUMENT_EVENT, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(MUSIC_INSTRUMENT_EVENT, handleCustom);
  };
}

function getSelectedInstrumentSnapshot(): MusicInstrumentSlug {
  if (typeof window === 'undefined') return DEFAULT_MUSIC_INSTRUMENT;
  try {
    const raw = window.localStorage.getItem(MUSIC_INSTRUMENT_STORAGE_KEY);
    return normalizeMusicInstrument(raw) ?? DEFAULT_MUSIC_INSTRUMENT;
  } catch {
    return DEFAULT_MUSIC_INSTRUMENT;
  }
}

function getSelectedInstrumentServerSnapshot(): MusicInstrumentSlug {
  return DEFAULT_MUSIC_INSTRUMENT;
}

export function setSelectedMusicInstrument(slug: MusicInstrumentSlug): void {
  if (typeof window === 'undefined') return;
  try {
    const current = normalizeMusicInstrument(
      window.localStorage.getItem(MUSIC_INSTRUMENT_STORAGE_KEY),
    );
    if (current === slug) return;
    window.localStorage.setItem(MUSIC_INSTRUMENT_STORAGE_KEY, slug);
    window.dispatchEvent(
      new CustomEvent(MUSIC_INSTRUMENT_EVENT, { detail: { instrument: slug } }),
    );
  } catch {
    // Storage unavailable (private mode or restricted quota)
  }
}

export function useSelectedMusicInstrument() {
  const instrument = useSyncExternalStore(
    subscribeSelectedInstrument,
    getSelectedInstrumentSnapshot,
    getSelectedInstrumentServerSnapshot,
  );

  const meta = useMemo(() => getMusicInstrumentMeta(instrument), [instrument]);

  const setInstrument = useCallback((slug: MusicInstrumentSlug) => {
    setSelectedMusicInstrument(slug);
  }, []);

  return { instrument, setInstrument, meta };
}
