'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getMusicInstrumentMeta,
  normalizeMusicInstrument,
} from '@/lib/music-instrument-context';
import {
  setSelectedMusicInstrument,
  useSelectedMusicInstrument,
} from './use-selected-instrument';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Droplets,
  Gauge,
  Mic,
  MicOff,
  Minus,
  Music2,
  Play,
  Plus,
  Radio,
  RotateCcw,
  SlidersHorizontal,
  Square,
  Volume2,
  Wrench,
} from 'lucide-react';

type StudioTab = 'afinador' | 'metronomo' | 'drone' | 'calculadora';
type ReferenceHz = 415 | 440 | 442;
type InstrumentKey = 'violino' | 'viola' | 'violoncelo' | 'contrabaixo';
type TimeSignatureKey = '2/4' | '3/4' | '4/4' | '6/8';
type SubdivisionKey = 1 | 2 | 3 | 4;
type SweatLevel = 'baixa' | 'media' | 'alta';
type ClimateType = 'litoral' | 'seco' | 'temperado';
type CoreMaterial = 'sintetico' | 'aco' | 'tripa';

interface ReferenceString {
  label: string;
  noteName: string;
  stringOrder: string;
  midi: number;
}

interface InstrumentDef {
  key: InstrumentKey;
  label: string;
  shortLabel: string;
  highStringName: string;
  strings: ReferenceString[];
}

interface DetectedPitch {
  freq: number;
  noteName: string;
  octave: number;
  label: string;
  targetFreq: number;
  cents: number;
}

interface TabMeta {
  key: StudioTab;
  label: string;
  shortLabel: string;
  subtitle: string;
  icon: typeof Mic;
}

const REFERENCE_OPTIONS: ReadonlyArray<{ hz: ReferenceHz; label: string; context: string }> = [
  { hz: 415, label: '415 Hz', context: 'Barroco' },
  { hz: 440, label: '440 Hz', context: 'Padrão' },
  { hz: 442, label: '442 Hz', context: 'Orquestra' },
];

const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'] as const;

const INSTRUMENTS: ReadonlyArray<InstrumentDef> = [
  {
    key: 'violino',
    label: 'Violino',
    shortLabel: 'Violino',
    highStringName: 'Corda Mi (E5)',
    strings: [
      { label: 'G3', noteName: 'Sol', stringOrder: '4a', midi: 55 },
      { label: 'D4', noteName: 'Ré', stringOrder: '3a', midi: 62 },
      { label: 'A4', noteName: 'Lá', stringOrder: '2a', midi: 69 },
      { label: 'E5', noteName: 'Mi', stringOrder: '1a', midi: 76 },
    ],
  },
  {
    key: 'viola',
    label: 'Viola',
    shortLabel: 'Viola',
    highStringName: 'Corda Lá (A4)',
    strings: [
      { label: 'C3', noteName: 'Dó', stringOrder: '4a', midi: 48 },
      { label: 'G3', noteName: 'Sol', stringOrder: '3a', midi: 55 },
      { label: 'D4', noteName: 'Ré', stringOrder: '2a', midi: 62 },
      { label: 'A4', noteName: 'Lá', stringOrder: '1a', midi: 69 },
    ],
  },
  {
    key: 'violoncelo',
    label: 'Violoncelo',
    shortLabel: 'Cello',
    highStringName: 'Corda Lá (A3)',
    strings: [
      { label: 'C2', noteName: 'Dó', stringOrder: '4a', midi: 36 },
      { label: 'G2', noteName: 'Sol', stringOrder: '3a', midi: 43 },
      { label: 'D3', noteName: 'Ré', stringOrder: '2a', midi: 50 },
      { label: 'A3', noteName: 'Lá', stringOrder: '1a', midi: 57 },
    ],
  },
  {
    key: 'contrabaixo',
    label: 'Contrabaixo',
    shortLabel: 'Baixo',
    highStringName: 'Corda Sol (G2)',
    strings: [
      { label: 'E1', noteName: 'Mi', stringOrder: '4a', midi: 28 },
      { label: 'A1', noteName: 'Lá', stringOrder: '3a', midi: 33 },
      { label: 'D2', noteName: 'Ré', stringOrder: '2a', midi: 40 },
      { label: 'G2', noteName: 'Sol', stringOrder: '1a', midi: 45 },
    ],
  },
];

const TIME_SIGNATURES: ReadonlyArray<{ key: TimeSignatureKey; label: string; beats: number; secondaryBeat?: number }> = [
  { key: '2/4', label: '2/4', beats: 2 },
  { key: '3/4', label: '3/4', beats: 3 },
  { key: '4/4', label: '4/4', beats: 4 },
  { key: '6/8', label: '6/8', beats: 6, secondaryBeat: 3 },
];

const SUBDIVISIONS: ReadonlyArray<{ value: SubdivisionKey; label: string; shortLabel: string }> = [
  { value: 1, label: '1x Semínima', shortLabel: '1x' },
  { value: 2, label: '2x Colcheia', shortLabel: '2x' },
  { value: 3, label: '3x Tercina', shortLabel: '3x' },
  { value: 4, label: '4x Semicolcheia', shortLabel: '4x' },
];

const TABS: ReadonlyArray<TabMeta> = [
  {
    key: 'afinador',
    label: 'Afinador & Diapasão',
    shortLabel: 'Afinador',
    subtitle: '415 / 440 / 442 Hz',
    icon: Mic,
  },
  {
    key: 'metronomo',
    label: 'Metrônomo de Precisão',
    shortLabel: 'Metrônomo',
    subtitle: '30–240 BPM',
    icon: Activity,
  },
  {
    key: 'drone',
    label: 'Pedal Harmônico',
    shortLabel: 'Drone',
    subtitle: 'Afinação pura',
    icon: Radio,
  },
  {
    key: 'calculadora',
    label: 'Calculadora de Troca',
    shortLabel: 'Troca',
    subtitle: 'Cordas & crina',
    icon: Calculator,
  },
];

const LOOKAHEAD_INTERVAL_MS = 25;
const SCHEDULE_AHEAD_TIME_SEC = 0.1;

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function midiToFrequency(midi: number, a4Hz: number): number {
  return a4Hz * Math.pow(2, (midi - 69) / 12);
}

function frequencyToNoteData(freq: number, a4Hz: number): DetectedPitch {
  const midiFloat = 69 + 12 * Math.log2(freq / a4Hz);
  const midi = Math.round(midiFloat);
  const noteIndex = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const noteName = NOTE_NAMES[noteIndex];
  const targetFreq = midiToFrequency(midi, a4Hz);
  const cents = Math.round(1200 * Math.log2(freq / targetFreq));

  return {
    freq,
    noteName,
    octave,
    label: `${noteName}${octave}`,
    targetFreq,
    cents,
  };
}

/**
 * Normalized autocorrelation pitch detector tuned for bowed string instruments
 * (covers Contrabaixo low E1 ~38.9 Hz at 415 Hz up to high violin registers ~1600 Hz).
 */
function autoCorrelate(buffer: Float32Array, sampleRate: number): number {
  const size = buffer.length;
  let rms = 0;
  let maxAbs = 0;
  for (let i = 0; i < size; i += 1) {
    const val = buffer[i];
    const abs = Math.abs(val);
    rms += val * val;
    if (abs > maxAbs) maxAbs = abs;
  }
  rms = Math.sqrt(rms / size);
  if (rms < 0.01 || maxAbs < 0.015) return -1;

  // Compute lag bounds covering Contrabaixo E1 (~38.9 Hz at 415 Hz) up to ~1600 Hz.
  const minLag = Math.max(8, Math.floor(sampleRate / 1600));
  const maxLag = Math.min(Math.floor(size / 2) - 2, Math.floor(sampleRate / 35));
  if (minLag >= maxLag) return -1;

  // Fixed comparison window eliminates lag-decay bias on low bass/cello notes
  // and keeps per-frame CPU light on mobile devices.
  const windowSize = Math.min(size - maxLag, 2048);
  if (windowSize < 256) return -1;

  // Calculate normalized correlation via direct energy at lag 0 + lags [minLag - 1 .. maxLag].
  let zeroLag = 0;
  for (let i = 0; i < windowSize; i += 1) {
    zeroLag += buffer[i] * buffer[i];
  }
  if (zeroLag <= 0) return -1;

  const startLag = Math.max(1, minLag - 1);
  const corr = new Float32Array(maxLag + 2);
  corr[0] = zeroLag;
  for (let lag = startLag; lag <= maxLag + 1; lag += 1) {
    let sum = 0;
    for (let i = 0; i < windowSize; i += 1) {
      sum += buffer[i] * buffer[i + lag];
    }
    corr[lag] = sum;
  }

  // Walk past the initial downward slope; if already rising from a trough, scan from startLag.
  let dip = startLag;
  while (dip < maxLag && corr[dip] > corr[dip + 1]) {
    dip += 1;
  }

  let bestLag = -1;
  let bestValue = -Infinity;
  for (let lag = dip; lag <= maxLag; lag += 1) {
    if (corr[lag] > bestValue) {
      bestValue = corr[lag];
      bestLag = lag;
    }
  }

  if (bestLag <= startLag || bestLag >= maxLag) return -1;

  // Guard against unpitched bow noise/room hiss.
  const confidence = bestValue / zeroLag;
  if (confidence < 0.38) return -1;

  // Parabolic interpolation for sub-sample frequency precision.
  const x1 = corr[bestLag - 1];
  const x2 = corr[bestLag];
  const x3 = corr[bestLag + 1];
  const a = (x1 + x3 - 2 * x2) / 2;
  const b = (x3 - x1) / 2;
  const refinedLag = Math.abs(a) > 1e-8 ? bestLag - b / (2 * a) : bestLag;

  if (refinedLag <= 0) return -1;
  return sampleRate / refinedLag;
}

function getTempoMarking(bpm: number): string {
  if (bpm < 52) return 'Largo';
  if (bpm < 66) return 'Larghetto';
  if (bpm < 78) return 'Adagio';
  if (bpm < 100) return 'Andante';
  if (bpm < 120) return 'Moderato';
  if (bpm < 152) return 'Allegro';
  if (bpm < 176) return 'Vivace';
  return 'Presto';
}

function formatIntervalPt(monthsRaw: number): string {
  const weeks = Math.max(2, Math.round(monthsRaw * 4.345));
  if (monthsRaw < 2) {
    return `${weeks} semanas`;
  }
  const roundedMonths = Math.round(monthsRaw * 2) / 2;
  const monthText = Number.isInteger(roundedMonths)
    ? `${roundedMonths} meses`
    : `${roundedMonths.toFixed(1).replace('.', ',')} meses`;
  return `${monthText} (${weeks} sem.)`;
}

function closeAudioContextSafe(ctx: AudioContext | null) {
  if (!ctx) return;
  try {
    if (ctx.state !== 'closed') {
      void ctx.close().catch(() => {});
    }
  } catch {
    // Ignore browser close errors during teardown.
  }
}

export function MusicianStudioTools() {
  const { instrument: globalInstrument, meta: globalInstrumentMeta } =
    useSelectedMusicInstrument();
  const [activeTab, setActiveTab] = useState<StudioTab>('afinador');
  const [referenceA4, setReferenceA4] = useState<ReferenceHz>(440);

  // Tab 1: Reference Pitch + Live Mic Tuner
  const [selectedInstrument, setSelectedInstrument] = useState<InstrumentKey>(
    globalInstrumentMeta.studioToolKey,
  );
  const [playingRefMidi, setPlayingRefMidi] = useState<number | null>(null);
  const [refVolume, setRefVolume] = useState<number>(0.45);
  const [micActive, setMicActive] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [detectedPitch, setDetectedPitch] = useState<DetectedPitch | null>(null);

  // Tab 2: Precision Metronome
  const [bpm, setBpm] = useState<number>(84);
  const [timeSignature, setTimeSignature] = useState<TimeSignatureKey>('4/4');
  const [subdivision, setSubdivision] = useState<SubdivisionKey>(1);
  const [metroVolume, setMetroVolume] = useState<number>(0.7);
  const [metroRunning, setMetroRunning] = useState<boolean>(false);
  const [activeBeatIndex, setActiveBeatIndex] = useState<number>(-1);
  const [tapCount, setTapCount] = useState<number>(0);

  // Tab 3: Harmonic Drone
  const [droneNoteIndex, setDroneNoteIndex] = useState<number>(9); // A
  const [droneOctave, setDroneOctave] = useState<2 | 3 | 4>(3);
  const [droneVolume, setDroneVolume] = useState<number>(0.42);
  const [droneRunning, setDroneRunning] = useState<boolean>(false);

  // Tab 4: Replacement Calculator
  const [calcInstrument, setCalcInstrument] = useState<InstrumentKey>(
    globalInstrumentMeta.studioToolKey,
  );
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10);
  const [sweatLevel, setSweatLevel] = useState<SweatLevel>('media');
  const [climateType, setClimateType] = useState<ClimateType>('temperado');
  const [coreMaterial, setCoreMaterial] = useState<CoreMaterial>('sintetico');

  const lastStudioGlobalRef = useRef(globalInstrument);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeMusicInstrument(params.get('instrument'));
    if (fromUrl) {
      setSelectedMusicInstrument(fromUrl);
      lastStudioGlobalRef.current = fromUrl;
      const mapped = getMusicInstrumentMeta(fromUrl).studioToolKey;
      const rafId = window.requestAnimationFrame(() => {
        setSelectedInstrument(mapped);
        setCalcInstrument(mapped);
      });
      return () => window.cancelAnimationFrame(rafId);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (globalInstrument === lastStudioGlobalRef.current) return;
    lastStudioGlobalRef.current = globalInstrument;
    const mapped = getMusicInstrumentMeta(globalInstrument).studioToolKey;
    const rafId = window.requestAnimationFrame(() => {
      setSelectedInstrument(mapped);
      setCalcInstrument(mapped);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [globalInstrument]);

  const handleInstrumentPick = useCallback((key: InstrumentKey) => {
    setSelectedInstrument(key);
    setCalcInstrument(key);
    const normalized = normalizeMusicInstrument(key);
    if (normalized) {
      lastStudioGlobalRef.current = normalized;
      setSelectedMusicInstrument(normalized);
    }
  }, []);

  // Audio refs — reference pitch
  const refCtxRef = useRef<AudioContext | null>(null);
  const refNodesRef = useRef<{
    osc1: OscillatorNode;
    osc2: OscillatorNode;
    filter: BiquadFilterNode;
    masterGain: GainNode;
    midi: number;
  } | null>(null);
  const refStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Audio refs — live microphone tuner
  const micCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const micAnalyserRef = useRef<AnalyserNode | null>(null);
  const micBufferRef = useRef<Float32Array<ArrayBuffer> | null>(null);
  const micRafRef = useRef<number | null>(null);
  const micFreqHistoryRef = useRef<number[]>([]);
  const micLastSignalAtRef = useRef<number>(0);
  const referenceA4Ref = useRef<ReferenceHz>(referenceA4);

  // Audio refs — metronome
  const metroCtxRef = useRef<AudioContext | null>(null);
  const metroTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const metroUiTimeoutsRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const metroNextNoteTimeRef = useRef<number>(0);
  const metroStepRef = useRef<number>(0);
  const metroRunningRef = useRef<boolean>(false);
  const metroBpmRef = useRef<number>(bpm);
  const metroTimeSigRef = useRef<TimeSignatureKey>(timeSignature);
  const metroSubdivRef = useRef<SubdivisionKey>(subdivision);
  const metroVolumeRef = useRef<number>(metroVolume);
  const tapTimestampsRef = useRef<number[]>([]);

  // Audio refs — harmonic drone
  const droneCtxRef = useRef<AudioContext | null>(null);
  const droneNodesRef = useRef<{
    osc1: OscillatorNode;
    osc2: OscillatorNode;
    osc3: OscillatorNode;
    filter: BiquadFilterNode;
    masterGain: GainNode;
  } | null>(null);
  const droneStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep refs synced with state for live audio loops
  useEffect(() => {
    referenceA4Ref.current = referenceA4;
  }, [referenceA4]);

  useEffect(() => {
    metroBpmRef.current = bpm;
  }, [bpm]);

  useEffect(() => {
    metroTimeSigRef.current = timeSignature;
  }, [timeSignature]);

  useEffect(() => {
    metroSubdivRef.current = subdivision;
  }, [subdivision]);

  useEffect(() => {
    metroVolumeRef.current = metroVolume;
  }, [metroVolume]);

  // --- Reference Pitch controls ---
  const stopReferenceTone = useCallback((immediate = false) => {
    if (refStopTimerRef.current) {
      clearTimeout(refStopTimerRef.current);
      refStopTimerRef.current = null;
    }

    const nodes = refNodesRef.current;
    const ctx = refCtxRef.current;
    refNodesRef.current = null;
    refCtxRef.current = null;
    setPlayingRefMidi(null);

    if (!nodes || !ctx) {
      closeAudioContextSafe(ctx);
      return;
    }

    if (immediate) {
      try {
        nodes.osc1.stop();
        nodes.osc2.stop();
      } catch {
        // Already stopped.
      }
      closeAudioContextSafe(ctx);
      return;
    }

    try {
      const now = ctx.currentTime;
      nodes.masterGain.gain.cancelScheduledValues(now);
      nodes.masterGain.gain.setValueAtTime(Math.max(nodes.masterGain.gain.value, 0.0001), now);
      nodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    } catch {
      // Fall through to teardown.
    }

    refStopTimerRef.current = setTimeout(() => {
      try {
        nodes.osc1.stop();
        nodes.osc2.stop();
      } catch {
        // Already stopped.
      }
      closeAudioContextSafe(ctx);
      refStopTimerRef.current = null;
    }, 90);
  }, []);

  const toggleReferenceTone = useCallback(
    (midi: number) => {
      if (playingRefMidi === midi) {
        stopReferenceTone(false);
        return;
      }

      stopReferenceTone(true);

      const AudioCtx = getAudioContextConstructor();
      if (!AudioCtx) {
        setMicError('Seu navegador não oferece suporte à Web Audio API.');
        return;
      }

      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }

      const freq = midiToFrequency(midi, referenceA4Ref.current);
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const osc1Gain = ctx.createGain();
      const osc2Gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const masterGain = ctx.createGain();

      // Warm bowed-string reference blend (triangle fundamental + soft detuned sawtooth).
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc1Gain.gain.setValueAtTime(0.68, now);

      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(freq, now);
      osc2.detune.setValueAtTime(1.8, now);
      osc2Gain.gain.setValueAtTime(0.18, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(freq * 4.2, 2600), now);
      filter.Q.setValueAtTime(0.9, now);

      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.exponentialRampToValueAtTime(Math.max(0.02, refVolume * 0.42), now + 0.08);

      osc1.connect(osc1Gain);
      osc2.connect(osc2Gain);
      osc1Gain.connect(filter);
      osc2Gain.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);

      refCtxRef.current = ctx;
      refNodesRef.current = { osc1, osc2, filter, masterGain, midi };
      setPlayingRefMidi(midi);
    },
    [playingRefMidi, refVolume, stopReferenceTone]
  );

  // Live update reference pitch calibration or volume
  useEffect(() => {
    const nodes = refNodesRef.current;
    const ctx = refCtxRef.current;
    if (!nodes || !ctx || ctx.state === 'closed') return;
    const freq = midiToFrequency(nodes.midi, referenceA4);
    const now = ctx.currentTime;
    nodes.osc1.frequency.setTargetAtTime(freq, now, 0.03);
    nodes.osc2.frequency.setTargetAtTime(freq, now, 0.03);
    nodes.filter.frequency.setTargetAtTime(Math.min(freq * 4.2, 2600), now, 0.03);
    nodes.masterGain.gain.setTargetAtTime(Math.max(0.02, refVolume * 0.42), now, 0.04);
  }, [referenceA4, refVolume]);

  // --- Live Microphone Tuner controls ---
  const stopMicTuner = useCallback(() => {
    if (micRafRef.current !== null) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }

    if (micSourceRef.current) {
      try {
        micSourceRef.current.disconnect();
      } catch {
        // Ignore disconnect error.
      }
      micSourceRef.current = null;
    }

    micAnalyserRef.current = null;
    micBufferRef.current = null;
    micFreqHistoryRef.current = [];

    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors.
        }
      });
      micStreamRef.current = null;
    }

    closeAudioContextSafe(micCtxRef.current);
    micCtxRef.current = null;

    setMicActive(false);
    setDetectedPitch(null);
  }, []);

  const startMicTuner = useCallback(async () => {
    setMicError(null);

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicError(
        'Seu navegador não permite acesso ao microfone aqui. Use Chrome, Edge ou Safari em uma conexão segura (HTTPS).'
      );
      return;
    }

    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) {
      setMicError('Seu navegador não oferece suporte à Web Audio API para análise de afinação.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 4096;
      analyser.smoothingTimeConstant = 0;
      source.connect(analyser);

      const buffer = new Float32Array(new ArrayBuffer(analyser.fftSize * Float32Array.BYTES_PER_ELEMENT));

      micCtxRef.current = ctx;
      micStreamRef.current = stream;
      micSourceRef.current = source;
      micAnalyserRef.current = analyser;
      micBufferRef.current = buffer;
      micFreqHistoryRef.current = [];
      micLastSignalAtRef.current = performance.now();
      setMicActive(true);

      const detectLoop = () => {
        const activeAnalyser = micAnalyserRef.current;
        const activeBuffer = micBufferRef.current;
        const activeCtx = micCtxRef.current;
        if (!activeAnalyser || !activeBuffer || !activeCtx || activeCtx.state === 'closed') {
          return;
        }

        activeAnalyser.getFloatTimeDomainData(activeBuffer);
        const freq = autoCorrelate(activeBuffer, activeCtx.sampleRate);
        const nowMs = performance.now();

        if (freq > 35 && freq < 1650) {
          micLastSignalAtRef.current = nowMs;
          const history = micFreqHistoryRef.current;
          history.push(freq);
          if (history.length > 5) {
            history.shift();
          }
          const sorted = [...history].sort((a, b) => a - b);
          const medianFreq = sorted[Math.floor(sorted.length / 2)];
          setDetectedPitch(frequencyToNoteData(medianFreq, referenceA4Ref.current));
        } else if (nowMs - micLastSignalAtRef.current > 650) {
          micFreqHistoryRef.current = [];
          setDetectedPitch(null);
        }

        micRafRef.current = requestAnimationFrame(detectLoop);
      };

      micRafRef.current = requestAnimationFrame(detectLoop);
    } catch (err) {
      stopMicTuner();
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setMicError(
          'Permissão do microfone negada. Libere o acesso nas configurações do navegador e tente novamente.'
        );
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setMicError('Nenhum microfone foi encontrado neste dispositivo. Você ainda pode usar o diapasão abaixo.');
      } else {
        setMicError('Não foi possível iniciar o microfone. Verifique se outro aplicativo está usando o dispositivo.');
      }
    }
  }, [stopMicTuner]);

  // --- Precision Metronome (Lookahead Scheduler) ---
  const clearMetroUiTimeouts = useCallback(() => {
    metroUiTimeoutsRef.current.forEach((timerId) => clearTimeout(timerId));
    metroUiTimeoutsRef.current.clear();
  }, []);

  const stopMetronome = useCallback(() => {
    metroRunningRef.current = false;
    if (metroTimerRef.current) {
      clearTimeout(metroTimerRef.current);
      metroTimerRef.current = null;
    }
    clearMetroUiTimeouts();
    closeAudioContextSafe(metroCtxRef.current);
    metroCtxRef.current = null;
    setMetroRunning(false);
    setActiveBeatIndex(-1);
  }, [clearMetroUiTimeouts]);

  const startMetronome = useCallback(() => {
    stopMetronome();

    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) {
      return;
    }

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    metroCtxRef.current = ctx;
    metroRunningRef.current = true;
    metroStepRef.current = 0;
    metroNextNoteTimeRef.current = ctx.currentTime + 0.05;
    setMetroRunning(true);

    const scheduleClick = (noteTime: number, stepIndex: number) => {
      const activeTimeSig =
        TIME_SIGNATURES.find((sig) => sig.key === metroTimeSigRef.current) ?? TIME_SIGNATURES[2];
      const activeSubdiv = metroSubdivRef.current;
      const totalStepsPerBar = activeTimeSig.beats * activeSubdiv;
      const normalizedStep = stepIndex % totalStepsPerBar;
      const isMainBeat = normalizedStep % activeSubdiv === 0;
      const beatIndex = Math.floor(normalizedStep / activeSubdiv);
      const isDownbeat = beatIndex === 0 && isMainBeat;
      const isSecondaryAccent =
        activeTimeSig.secondaryBeat !== undefined &&
        beatIndex === activeTimeSig.secondaryBeat &&
        isMainBeat;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      let clickFreq = 620;
      let peakGain = metroVolumeRef.current * 0.24;

      if (isDownbeat) {
        clickFreq = 1280;
        peakGain = metroVolumeRef.current * 0.72;
      } else if (isSecondaryAccent) {
        clickFreq = 1040;
        peakGain = metroVolumeRef.current * 0.56;
      } else if (isMainBeat) {
        clickFreq = 880;
        peakGain = metroVolumeRef.current * 0.45;
      }

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(clickFreq, noteTime);
      osc.frequency.exponentialRampToValueAtTime(clickFreq * 0.55, noteTime + 0.032);

      gain.gain.setValueAtTime(0.0001, noteTime);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain), noteTime + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(noteTime);
      osc.stop(noteTime + 0.055);

      if (isMainBeat) {
        const delayMs = Math.max(0, (noteTime - ctx.currentTime) * 1000);
        const uiTimer = setTimeout(() => {
          metroUiTimeoutsRef.current.delete(uiTimer);
          if (metroRunningRef.current) {
            setActiveBeatIndex(beatIndex);
          }
        }, delayMs);
        metroUiTimeoutsRef.current.add(uiTimer);
      }
    };

    const scheduler = () => {
      if (!metroRunningRef.current || !metroCtxRef.current || metroCtxRef.current.state === 'closed') {
        return;
      }

      while (metroNextNoteTimeRef.current < ctx.currentTime + SCHEDULE_AHEAD_TIME_SEC) {
        const activeTimeSig =
          TIME_SIGNATURES.find((sig) => sig.key === metroTimeSigRef.current) ?? TIME_SIGNATURES[2];
        const activeSubdiv = metroSubdivRef.current;
        const stepDurationSec = 60 / metroBpmRef.current / activeSubdiv;
        const totalStepsPerBar = activeTimeSig.beats * activeSubdiv;

        scheduleClick(metroNextNoteTimeRef.current, metroStepRef.current);
        metroNextNoteTimeRef.current += stepDurationSec;
        metroStepRef.current = (metroStepRef.current + 1) % totalStepsPerBar;
      }

      metroTimerRef.current = setTimeout(scheduler, LOOKAHEAD_INTERVAL_MS);
    };

    scheduler();
  }, [stopMetronome]);

  const adjustBpm = useCallback((delta: number) => {
    setBpm((prev) => Math.min(240, Math.max(30, prev + delta)));
  }, []);

  const handleTapTempo = useCallback(() => {
    const now = performance.now();
    const taps = tapTimestampsRef.current;
    if (taps.length > 0 && now - taps[taps.length - 1] > 2500) {
      tapTimestampsRef.current = [now];
      setTapCount(1);
      return;
    }

    taps.push(now);
    if (taps.length > 5) {
      taps.shift();
    }
    setTapCount(taps.length);

    if (taps.length >= 2) {
      const intervals: number[] = [];
      for (let i = 1; i < taps.length; i += 1) {
        intervals.push(taps[i] - taps[i - 1]);
      }
      const recent = intervals.slice(-4);
      const avgMs = recent.reduce((acc, value) => acc + value, 0) / recent.length;
      if (avgMs > 0) {
        const computedBpm = Math.round(60000 / avgMs);
        setBpm(Math.min(240, Math.max(30, computedBpm)));
      }
    }
  }, []);

  // --- Harmonic Drone controls ---
  const droneMidi = useMemo(() => (droneOctave + 1) * 12 + droneNoteIndex, [droneOctave, droneNoteIndex]);
  const droneFrequency = useMemo(() => midiToFrequency(droneMidi, referenceA4), [droneMidi, referenceA4]);

  const stopDrone = useCallback((immediate = false) => {
    if (droneStopTimerRef.current) {
      clearTimeout(droneStopTimerRef.current);
      droneStopTimerRef.current = null;
    }

    const nodes = droneNodesRef.current;
    const ctx = droneCtxRef.current;
    droneNodesRef.current = null;
    droneCtxRef.current = null;
    setDroneRunning(false);

    if (!nodes || !ctx) {
      closeAudioContextSafe(ctx);
      return;
    }

    if (immediate) {
      try {
        nodes.osc1.stop();
        nodes.osc2.stop();
        nodes.osc3.stop();
      } catch {
        // Already stopped.
      }
      closeAudioContextSafe(ctx);
      return;
    }

    try {
      const now = ctx.currentTime;
      nodes.masterGain.gain.cancelScheduledValues(now);
      nodes.masterGain.gain.setValueAtTime(Math.max(nodes.masterGain.gain.value, 0.0001), now);
      nodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    } catch {
      // Proceed to close.
    }

    droneStopTimerRef.current = setTimeout(() => {
      try {
        nodes.osc1.stop();
        nodes.osc2.stop();
        nodes.osc3.stop();
      } catch {
        // Already stopped.
      }
      closeAudioContextSafe(ctx);
      droneStopTimerRef.current = null;
    }, 170);
  }, []);

  const toggleDrone = useCallback(() => {
    if (droneRunning) {
      stopDrone(false);
      return;
    }

    stopDrone(true);

    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const freq = midiToFrequency(droneMidi, referenceA4Ref.current);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();

    const gain1 = ctx.createGain();
    const gain2 = ctx.createGain();
    const gain3 = ctx.createGain();

    const filter = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();

    // Fundamental + gentle 2nd harmonic + subtle 3rd harmonic for pure-intonation resonance.
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    gain1.gain.setValueAtTime(0.68, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain2.gain.setValueAtTime(0.24, now);

    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, now);
    gain3.gain.setValueAtTime(0.09, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(freq * 4.5, 1900), now);
    filter.Q.setValueAtTime(0.7, now);

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.02, droneVolume * 0.42), now + 0.22);

    osc1.connect(gain1);
    osc2.connect(gain2);
    osc3.connect(gain3);
    gain1.connect(filter);
    gain2.connect(filter);
    gain3.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    droneCtxRef.current = ctx;
    droneNodesRef.current = { osc1, osc2, osc3, filter, masterGain };
    setDroneRunning(true);
  }, [droneMidi, droneRunning, droneVolume, stopDrone]);

  // Smoothly update live drone pitch and volume
  useEffect(() => {
    const nodes = droneNodesRef.current;
    const ctx = droneCtxRef.current;
    if (!nodes || !ctx || ctx.state === 'closed') return;
    const now = ctx.currentTime;
    nodes.osc1.frequency.setTargetAtTime(droneFrequency, now, 0.04);
    nodes.osc2.frequency.setTargetAtTime(droneFrequency * 2, now, 0.04);
    nodes.osc3.frequency.setTargetAtTime(droneFrequency * 3, now, 0.04);
    nodes.filter.frequency.setTargetAtTime(Math.min(droneFrequency * 4.5, 1900), now, 0.05);
    nodes.masterGain.gain.setTargetAtTime(Math.max(0.02, droneVolume * 0.42), now, 0.05);
  }, [droneFrequency, droneVolume]);

  // Stop active audio resources when switching away from their tab
  const handleSelectTab = useCallback(
    (nextTab: StudioTab) => {
      if (nextTab === activeTab) return;
      if (activeTab === 'afinador') {
        stopReferenceTone(false);
        stopMicTuner();
      } else if (activeTab === 'metronomo') {
        stopMetronome();
      } else if (activeTab === 'drone') {
        stopDrone(false);
      }
      setActiveTab(nextTab);
    },
    [activeTab, stopDrone, stopMetronome, stopMicTuner, stopReferenceTone]
  );

  // Strict teardown of all AudioContexts, streams, timers, and RAF loops on unmount
  useEffect(() => {
    return () => {
      stopReferenceTone(true);
      stopMicTuner();
      stopMetronome();
      stopDrone(true);
    };
  }, [stopDrone, stopMetronome, stopMicTuner, stopReferenceTone]);

  // --- Tab 4: Replacement Calculator logic ---
  const calcResults = useMemo(() => {
    const instrumentDef =
      INSTRUMENTS.find((item) => item.key === calcInstrument) ?? INSTRUMENTS[0];

    // Base playing hours before synthetic set loses core warmth & harmonic stability
    const baseSetHoursByInstrument: Record<InstrumentKey, number> = {
      violino: 240,
      viola: 290,
      violoncelo: 340,
      contrabaixo: 520,
    };

    const coreFactorMap: Record<CoreMaterial, number> = {
      sintetico: 1.0,
      aco: 1.55,
      tripa: 0.68,
    };

    const sweatFactorMap: Record<SweatLevel, number> = {
      baixa: 1.15,
      media: 1.0,
      alta: 0.72,
    };

    const climateSetFactorMap: Record<ClimateType, number> = {
      litoral: 0.8,
      seco: 0.9,
      temperado: 1.0,
    };

    const climateHairFactorMap: Record<ClimateType, number> = {
      litoral: 0.82,
      seco: 0.85,
      temperado: 1.0,
    };

    const monthlyHours = Math.max(4, hoursPerWeek * 4.345);

    // Full string set interval (bounded realistically to 1.5–18 months)
    const effectiveSetHours =
      baseSetHoursByInstrument[calcInstrument] *
      coreFactorMap[coreMaterial] *
      sweatFactorMap[sweatLevel] *
      climateSetFactorMap[climateType];
    const fullSetMonths = Math.min(18, Math.max(1.5, effectiveSetHours / monthlyHours));

    // Top/high string wears faster due to oxidation, tension and whistle risk
    const topStringRatio = calcInstrument === 'violino' ? 0.52 : calcInstrument === 'contrabaixo' ? 0.72 : 0.6;
    const topStringMonths = Math.min(12, Math.max(1, fullSetMonths * topStringRatio));

    // Bow hair rehair interval (base ~280 playing hours, sensitive to Brazil climate swings)
    const hairBaseHours = calcInstrument === 'contrabaixo' ? 320 : 260;
    const effectiveHairHours = hairBaseHours * climateHairFactorMap[climateType];
    const bowHairMonths = Math.min(18, Math.max(3, effectiveHairHours / monthlyHours));

    // Luthier preventive checkup (bridge alignment, soundpost tension, nut grooves)
    let luthierMonths = 12;
    if (climateType === 'litoral' || climateType === 'seco') {
      luthierMonths -= 3;
    }
    if (hoursPerWeek >= 15) {
      luthierMonths -= 3;
    } else if (hoursPerWeek >= 8 && luthierMonths === 12) {
      luthierMonths = 9;
    }
    luthierMonths = Math.max(6, luthierMonths);

    const climateNote =
      climateType === 'litoral'
        ? 'No litoral e em regiões úmidas, o suor somado à maresia oxida o enrolamento mais rápido e afrouxa a crina do arco. Limpe as cordas e a vareta com flanela seca após cada estudo.'
        : climateType === 'seco'
          ? 'Em clima seco ou com ar-condicionado constante, a madeira retrai e pode alterar a tensão da alma e o ajuste do cavalete. Use umidificador de estojo e verifique a folga das cravelhas.'
          : 'Em clima temperado, a estabilidade é maior, mas a troca periódica evita perder projeção, resposta de arco e pureza nas quintas.';

    const coreNote =
      coreMaterial === 'tripa'
        ? 'Cordas de tripa natural reagem fortemente a variações de umidade e exigem afinação mais frequente.'
        : coreMaterial === 'aco'
          ? 'Cordas de aço duram mais tempo contra perda de timbre, mas a oxidação superficial ainda pode causar aspereza e apito na corda aguda.'
          : 'Cordas sintéticas (Perlon/núcleo composto) entregam projeção equilibrada e costumam soar opacas antes de arrebentar.';

    return {
      instrumentLabel: instrumentDef.label,
      highStringName: instrumentDef.highStringName,
      fullSet: formatIntervalPt(fullSetMonths),
      topString: formatIntervalPt(topStringMonths),
      bowHair: formatIntervalPt(bowHairMonths),
      luthier: formatIntervalPt(luthierMonths),
      climateNote,
      coreNote,
    };
  }, [calcInstrument, climateType, coreMaterial, hoursPerWeek, sweatLevel]);

  const currentInstrumentDef = useMemo(
    () => INSTRUMENTS.find((inst) => inst.key === selectedInstrument) ?? INSTRUMENTS[0],
    [selectedInstrument]
  );

  const activeTimeSigObj = useMemo(
    () => TIME_SIGNATURES.find((sig) => sig.key === timeSignature) ?? TIME_SIGNATURES[2],
    [timeSignature]
  );

  // Tuner visual status & SVG needle geometry
  const clampedCents = detectedPitch ? Math.max(-50, Math.min(50, detectedPitch.cents)) : 0;
  const isInTune = detectedPitch !== null && Math.abs(detectedPitch.cents) <= 4;
  const isFlat = detectedPitch !== null && detectedPitch.cents < -4;
  const isSharp = detectedPitch !== null && detectedPitch.cents > 4;
  const needleAngleDeg = (clampedCents / 50) * 72;

  return (
    <div className="space-y-6">
      {/* Studio Tab Bar */}
      <div
        role="tablist"
        aria-label="Ferramentas de estudo musical"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4 rounded-2xl border border-border bg-surface p-2 shadow-sm"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTab(tab.key)}
              className={`flex flex-col items-start gap-1 rounded-xl px-3 py-2.5 text-left transition-all sm:px-4 sm:py-3 ${
                active
                  ? 'bg-neon text-white shadow-sm dark:text-slate-950'
                  : 'bg-background/50 text-foreground hover:bg-background border border-transparent hover:border-border'
              }`}
            >
              <span className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </span>
              <span
                className={`text-[11px] leading-tight ${
                  active ? 'text-white/85 dark:text-slate-950/75' : 'text-foreground/65'
                }`}
              >
                {tab.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Studio Panel */}
      <div className="rounded-3xl border border-border bg-surface p-4 shadow-sm sm:p-6 lg:p-8">
        {/* TAB 1: AFINADOR & DIAPASAO */}
        {activeTab === 'afinador' && (
          <div className="space-y-6">
            {/* Header + Calibration */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-playfair text-2xl font-bold text-foreground sm:text-3xl">
                  Afinador Cromático &amp; Diapasão
                </h2>
                <p className="mt-1 text-sm text-foreground/75">
                  Afine pelo microfone com detecção por autocorrelação ou use as cordas de referência com timbre contínuo.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground/65">
                  Calibração do Lá (A4)
                </span>
                <div className="inline-flex rounded-xl border border-border bg-background/70 p-1">
                  {REFERENCE_OPTIONS.map((opt) => {
                    const selected = referenceA4 === opt.hz;
                    return (
                      <button
                        key={opt.hz}
                        type="button"
                        onClick={() => setReferenceA4(opt.hz)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
                          selected
                            ? 'bg-neon text-white dark:text-slate-950'
                            : 'text-foreground/80 hover:text-foreground'
                        }`}
                      >
                        {opt.label}
                        <span
                          className={`ml-1 hidden font-normal sm:inline ${
                            selected ? 'text-white/85 dark:text-slate-950/75' : 'text-foreground/55'
                          }`}
                        >
                          {opt.context}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Microphone Tuner Card */}
            <div className="rounded-2xl border border-border bg-background/60 p-4 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      micActive
                        ? isInTune
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-neon/40 bg-neon/15 text-neon'
                        : 'border-border bg-surface text-foreground/70'
                    }`}
                  >
                    <Gauge className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      Afinador ao vivo pelo microfone
                    </h3>
                    <p className="text-xs text-foreground/65">
                      Áudio processado localmente no dispositivo — nada é gravado ou enviado.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (micActive) {
                      stopMicTuner();
                    } else {
                      void startMicTuner();
                    }
                  }}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    micActive
                      ? 'bg-orange text-white hover:opacity-95 dark:text-slate-950'
                      : 'bg-neon text-white hover:opacity-95 dark:text-slate-950'
                  }`}
                >
                  {micActive ? (
                    <>
                      <MicOff className="h-4 w-4" />
                      Parar microfone
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" />
                      Ativar microfone
                    </>
                  )}
                </button>
              </div>

              {micError && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-900 dark:text-amber-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>{micError}</p>
                </div>
              )}

              {/* SVG Semicircle Gauge */}
              <div className="mt-6 flex flex-col items-center">
                <div className="relative w-full max-w-[340px]">
                  <svg
                    viewBox="0 0 320 185"
                    className="h-auto w-full overflow-visible"
                    aria-label="Medidor de afinação em cents"
                  >
                    {/* Base Track */}
                    <path
                      d="M 32 162 A 128 128 0 0 1 288 162"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="14"
                      strokeLinecap="round"
                      className="text-border/80"
                    />
                    {/* Emerald in-tune center zone (-4 to +4 cents) */}
                    <path
                      d="M 149 34.5 A 128 128 0 0 1 171 34.5"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                    {/* Scale Tick Marks */}
                    {[-50, -25, -10, 0, 10, 25, 50].map((tick) => {
                      const angleRad = (((tick / 50) * 72 - 90) * Math.PI) / 180;
                      const rInner = tick === 0 ? 104 : tick % 25 === 0 ? 109 : 114;
                      const rOuter = 136;
                      const x1 = 160 + rInner * Math.cos(angleRad);
                      const y1 = 162 + rInner * Math.sin(angleRad);
                      const x2 = 160 + rOuter * Math.cos(angleRad);
                      const y2 = 162 + rOuter * Math.sin(angleRad);
                      const lx = 160 + 91 * Math.cos(angleRad);
                      const ly = 162 + 91 * Math.sin(angleRad);
                      return (
                        <g key={tick}>
                          <line
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke={tick === 0 ? '#10b981' : 'currentColor'}
                            strokeWidth={tick === 0 ? 3 : 2}
                            className={tick === 0 ? '' : 'text-foreground/45'}
                          />
                          {tick % 25 === 0 && (
                            <text
                              x={lx}
                              y={ly}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className="fill-foreground/65 text-[11px] font-semibold"
                            >
                              {tick > 0 ? `+${tick}` : tick}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {/* Indicator Needle */}
                    <g
                      style={{
                        transform: `rotate(${detectedPitch ? needleAngleDeg : 0}deg)`,
                        transformOrigin: '160px 162px',
                        transition: 'transform 120ms ease-out',
                      }}
                    >
                      <line
                        x1="160"
                        y1="162"
                        x2="160"
                        y2="46"
                        stroke={
                          detectedPitch
                            ? isInTune
                              ? '#10b981'
                              : '#f59e0b'
                            : 'currentColor'
                        }
                        strokeWidth={detectedPitch ? 4 : 3}
                        strokeLinecap="round"
                        className={detectedPitch ? '' : 'text-foreground/30'}
                      />
                    </g>

                    {/* Center Pivot */}
                    <circle
                      cx="160"
                      cy="162"
                      r="9"
                      fill={
                        detectedPitch
                          ? isInTune
                            ? '#10b981'
                            : '#f59e0b'
                          : 'currentColor'
                      }
                      className={detectedPitch ? '' : 'text-foreground/40'}
                    />
                  </svg>
                </div>

                {/* Readout */}
                <div className="mt-2 flex flex-col items-center text-center">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`font-playfair text-5xl font-bold tracking-tight sm:text-6xl ${
                        detectedPitch
                          ? isInTune
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-foreground'
                          : 'text-foreground/35'
                      }`}
                    >
                      {detectedPitch ? detectedPitch.label : '--'}
                    </span>
                    <span className="text-base font-semibold text-foreground/75 tabular-nums">
                      {detectedPitch ? `${detectedPitch.freq.toFixed(1)} Hz` : `${referenceA4} Hz ref`}
                    </span>
                  </div>

                  <div className="mt-2.5 flex min-h-[34px] items-center justify-center">
                    {!micActive && (
                      <span className="text-xs text-foreground/65">
                        Clique em &ldquo;Ativar microfone&rdquo; e toque uma corda solta.
                      </span>
                    )}
                    {micActive && !detectedPitch && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground/75">
                        Ouvindo o instrumento...
                      </span>
                    )}
                    {micActive && detectedPitch && isInTune && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-200 tabular-nums">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Afinado ({detectedPitch.cents >= 0 ? `+${detectedPitch.cents}` : detectedPitch.cents} cents)
                      </span>
                    )}
                    {micActive && detectedPitch && isFlat && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3.5 py-1 text-xs font-semibold text-amber-900 dark:text-amber-200 tabular-nums">
                        Abaixo ({detectedPitch.cents} cents) — aperte um pouco
                      </span>
                    )}
                    {micActive && detectedPitch && isSharp && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3.5 py-1 text-xs font-semibold text-amber-900 dark:text-amber-200 tabular-nums">
                        Acima (+{detectedPitch.cents} cents) — solte um pouco
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Instrument Reference Pitch Buttons */}
            <div className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Diapasão de referência por instrumento
                  </h3>
                  <p className="text-xs text-foreground/65">
                    Toque em uma corda para ouvir o som contínuo. Toque novamente para parar.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs text-foreground/75">
                    <Volume2 className="h-4 w-4 text-neon" />
                    <input
                      type="range"
                      min={0.05}
                      max={1}
                      step={0.05}
                      value={refVolume}
                      onChange={(e) => setRefVolume(parseFloat(e.target.value))}
                      aria-label="Volume do diapasão"
                      className="h-1.5 w-24 cursor-pointer accent-neon"
                    />
                  </label>
                  {playingRefMidi !== null && (
                    <button
                      type="button"
                      onClick={() => stopReferenceTone(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground hover:border-orange hover:text-orange"
                    >
                      <Square className="h-3 w-3 fill-current" />
                      Parar som
                    </button>
                  )}
                </div>
              </div>

              {/* Instrument Selector */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {INSTRUMENTS.map((inst) => {
                  const active = selectedInstrument === inst.key;
                  return (
                    <button
                      key={inst.key}
                      type="button"
                      onClick={() => handleInstrumentPick(inst.key)}
                      className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? 'border-neon bg-neon text-white dark:text-slate-950'
                          : 'border-border bg-background/60 text-foreground/85 hover:border-neon/60'
                      }`}
                    >
                      {inst.label}
                    </button>
                  );
                })}
              </div>

              {/* 4 Open Strings */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {currentInstrumentDef.strings.map((str) => {
                  const freq = midiToFrequency(str.midi, referenceA4);
                  const isPlaying = playingRefMidi === str.midi;
                  return (
                    <button
                      key={`${currentInstrumentDef.key}-${str.label}`}
                      type="button"
                      onClick={() => toggleReferenceTone(str.midi)}
                      className={`group flex flex-col items-center justify-center rounded-2xl border p-4 transition-all ${
                        isPlaying
                          ? 'border-orange bg-orange text-white shadow-sm dark:text-slate-950'
                          : 'border-border bg-background/70 text-foreground hover:border-neon hover:bg-background'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider ${
                          isPlaying ? 'text-white/85 dark:text-slate-950/75' : 'text-foreground/60'
                        }`}
                      >
                        {str.stringOrder} corda • {str.noteName}
                      </span>
                      <span className="mt-1 font-playfair text-3xl font-bold leading-none">
                        {str.label}
                      </span>
                      <span
                        className={`mt-2 text-xs font-medium tabular-nums ${
                          isPlaying ? 'text-white/90 dark:text-slate-950/80' : 'text-foreground/70'
                        }`}
                      >
                        {freq.toFixed(1)} Hz
                      </span>
                      <span
                        className={`mt-2 inline-flex items-center gap-1 text-[11px] font-semibold ${
                          isPlaying ? 'text-white dark:text-slate-950' : 'text-neon'
                        }`}
                      >
                        {isPlaying ? (
                          <>
                            <Square className="h-3 w-3 fill-current" />
                            Tocando
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 fill-current" />
                            Ouvir
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: METRONOMO DE PRECISAO */}
        {activeTab === 'metronomo' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-playfair text-2xl font-bold text-foreground sm:text-3xl">
                Metrônomo de Precisão
              </h2>
              <p className="mt-1 text-sm text-foreground/75">
                Agendamento lookahead via <code className="rounded bg-background px-1.5 py-0.5 text-xs">audioCtx.currentTime</code> para pulso estável em qualquer andamento.
              </p>
            </div>

            {/* Beat Visualizer */}
            <div className="rounded-2xl border border-border bg-background/60 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {Array.from({ length: activeTimeSigObj.beats }).map((_, idx) => {
                  const isActive = metroRunning && activeBeatIndex === idx;
                  const isBeatOne = idx === 0;
                  const isSecondary = activeTimeSigObj.secondaryBeat === idx;

                  return (
                    <div key={idx} className="flex flex-col items-center gap-1.5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-75 sm:h-14 sm:w-14 sm:text-base ${
                          isActive
                            ? isBeatOne
                              ? 'scale-110 border-orange bg-orange text-white shadow-md dark:text-slate-950'
                              : isSecondary
                                ? 'scale-105 border-neon bg-neon/90 text-white shadow-md dark:text-slate-950'
                                : 'scale-105 border-neon bg-neon text-white shadow-sm dark:text-slate-950'
                            : isBeatOne
                              ? 'border-orange/55 bg-surface text-orange'
                              : 'border-border bg-surface text-foreground/70'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-foreground/55">
                        {isBeatOne ? 'Forte' : isSecondary ? 'Apoio' : 'Tempo'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* BPM Readout & Fine Controls */}
              <div className="mt-7 flex flex-col items-center">
                <div className="flex items-baseline gap-2">
                  <span className="font-playfair text-6xl font-bold leading-none text-foreground tabular-nums sm:text-7xl">
                    {bpm}
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground/65">
                      BPM
                    </span>
                    <span className="text-sm font-semibold text-neon">{getTempoMarking(bpm)}</span>
                  </div>
                </div>

                {/* Slider */}
                <div className="mt-5 w-full max-w-md">
                  <input
                    type="range"
                    min={30}
                    max={240}
                    step={1}
                    value={bpm}
                    onChange={(e) => setBpm(parseInt(e.target.value, 10))}
                    aria-label="Andamento em BPM"
                    className="h-2 w-full cursor-pointer accent-neon"
                  />
                  <div className="mt-1 flex justify-between text-[11px] font-medium text-foreground/55 tabular-nums">
                    <span>30</span>
                    <span>90</span>
                    <span>150</span>
                    <span>240</span>
                  </div>
                </div>

                {/* Step buttons + Tap Tempo */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {[-5, -1, 1, 5].map((delta) => (
                    <button
                      key={delta}
                      type="button"
                      onClick={() => adjustBpm(delta)}
                      className="inline-flex h-10 min-w-[52px] items-center justify-center gap-0.5 rounded-xl border border-border bg-surface px-3 text-sm font-semibold text-foreground transition-colors hover:border-neon hover:text-neon tabular-nums"
                    >
                      {delta < 0 ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                      {Math.abs(delta)}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleTapTempo}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-foreground transition-colors hover:border-orange hover:text-orange"
                  >
                    <Clock className="h-4 w-4" />
                    Tap Tempo
                    {tapCount > 1 && (
                      <span className="text-[11px] text-foreground/60">({Math.min(tapCount, 4)}/4)</span>
                    )}
                  </button>
                </div>

                {/* Start / Stop + Volume */}
                <div className="mt-6 flex w-full max-w-md flex-col items-center gap-4 sm:flex-row sm:justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      if (metroRunning) {
                        stopMetronome();
                      } else {
                        startMetronome();
                      }
                    }}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-sm transition-colors sm:w-auto ${
                      metroRunning
                        ? 'bg-orange text-white hover:opacity-95 dark:text-slate-950'
                        : 'bg-neon text-white hover:opacity-95 dark:text-slate-950'
                    }`}
                  >
                    {metroRunning ? (
                      <>
                        <Square className="h-4 w-4 fill-current" />
                        Parar metrônomo
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        Iniciar metrônomo
                      </>
                    )}
                  </button>

                  <label className="flex w-full items-center justify-center gap-2.5 text-xs font-medium text-foreground/75 sm:w-auto">
                    <Volume2 className="h-4 w-4 shrink-0 text-neon" />
                    <span>Volume</span>
                    <input
                      type="range"
                      min={0.05}
                      max={1}
                      step={0.05}
                      value={metroVolume}
                      onChange={(e) => setMetroVolume(parseFloat(e.target.value))}
                      aria-label="Volume do metrônomo"
                      className="h-1.5 w-28 cursor-pointer accent-neon"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Time signature & Subdivision */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-background/50 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  Fórmula de compasso
                </h3>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {TIME_SIGNATURES.map((sig) => {
                    const selected = timeSignature === sig.key;
                    return (
                      <button
                        key={sig.key}
                        type="button"
                        onClick={() => {
                          setTimeSignature(sig.key);
                          metroStepRef.current = 0;
                        }}
                        className={`rounded-xl border py-2.5 text-sm font-semibold transition-colors ${
                          selected
                            ? 'border-neon bg-neon text-white dark:text-slate-950'
                            : 'border-border bg-surface text-foreground/85 hover:border-neon/60'
                        }`}
                      >
                        {sig.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-background/50 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  Subdivisão
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SUBDIVISIONS.map((sub) => {
                    const selected = subdivision === sub.value;
                    return (
                      <button
                        key={sub.value}
                        type="button"
                        onClick={() => {
                          setSubdivision(sub.value);
                          metroStepRef.current = 0;
                        }}
                        className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-neon bg-neon text-white dark:text-slate-950'
                            : 'border-border bg-surface text-foreground/85 hover:border-neon/60'
                        }`}
                      >
                        <span className="sm:hidden">{sub.label}</span>
                        <span className="hidden sm:inline">{sub.shortLabel}</span>
                        <span
                          className={`mt-0.5 hidden text-[10px] font-normal sm:block ${
                            selected ? 'text-white/85 dark:text-slate-950/75' : 'text-foreground/60'
                          }`}
                        >
                          {sub.label.split(' ')[1]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PEDAL HARMONICO (DRONE) */}
        {activeTab === 'drone' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-playfair text-2xl font-bold text-foreground sm:text-3xl">
                  Pedal Harmônico (Drone)
                </h2>
                <p className="mt-1 text-sm text-foreground/75">
                  Nota sustentada com harmônicos suaves para treinar escalas, cordas duplas e afinação justa.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground/65">
                  Referência do Lá (A4)
                </span>
                <div className="inline-flex rounded-xl border border-border bg-background/70 p-1">
                  {REFERENCE_OPTIONS.map((opt) => {
                    const selected = referenceA4 === opt.hz;
                    return (
                      <button
                        key={opt.hz}
                        type="button"
                        onClick={() => setReferenceA4(opt.hz)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
                          selected
                            ? 'bg-neon text-white dark:text-slate-950'
                            : 'text-foreground/80 hover:text-foreground'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Active Drone Control Bar */}
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background/60 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border font-playfair text-3xl font-bold ${
                    droneRunning
                      ? 'border-orange bg-orange text-white shadow-sm dark:text-slate-950'
                      : 'border-border bg-surface text-foreground'
                  }`}
                >
                  {NOTE_NAMES[droneNoteIndex]}
                  <span className="ml-0.5 text-lg font-semibold opacity-80">{droneOctave}</span>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
                    Frequência atual
                  </p>
                  <p className="text-2xl font-bold text-foreground tabular-nums">
                    {droneFrequency.toFixed(2)} Hz
                  </p>
                  <p className="text-xs text-foreground/65">
                    Fundamental + 2o harmônico + 3o harmônico filtrado
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:items-end">
                <button
                  type="button"
                  onClick={toggleDrone}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition-colors ${
                    droneRunning
                      ? 'bg-orange text-white hover:opacity-95 dark:text-slate-950'
                      : 'bg-neon text-white hover:opacity-95 dark:text-slate-950'
                  }`}
                >
                  {droneRunning ? (
                    <>
                      <Square className="h-4 w-4 fill-current" />
                      Parar pedal
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      Tocar pedal contínuo
                    </>
                  )}
                </button>

                <label className="flex items-center gap-2.5 text-xs font-medium text-foreground/75">
                  <Volume2 className="h-4 w-4 text-neon" />
                  <span>Volume</span>
                  <input
                    type="range"
                    min={0.05}
                    max={1}
                    step={0.05}
                    value={droneVolume}
                    onChange={(e) => setDroneVolume(parseFloat(e.target.value))}
                    aria-label="Volume do pedal harmônico"
                    className="h-1.5 w-28 cursor-pointer accent-neon"
                  />
                </label>
              </div>
            </div>

            {/* 12 Chromatic Notes */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  Escolha a nota base
                </span>
                <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-background/70 p-1">
                  <span className="px-2 text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                    Oitava
                  </span>
                  {([2, 3, 4] as const).map((oct) => {
                    const active = droneOctave === oct;
                    return (
                      <button
                        key={oct}
                        type="button"
                        onClick={() => setDroneOctave(oct)}
                        className={`h-7 w-8 rounded-lg text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-neon text-white dark:text-slate-950'
                            : 'text-foreground/80 hover:text-foreground'
                        }`}
                      >
                        {oct}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {NOTE_NAMES.map((note, idx) => {
                  const selected = droneNoteIndex === idx;
                  const noteFreq = midiToFrequency((droneOctave + 1) * 12 + idx, referenceA4);
                  return (
                    <button
                      key={note}
                      type="button"
                      onClick={() => setDroneNoteIndex(idx)}
                      className={`flex flex-col items-center justify-center rounded-xl border py-3 transition-all ${
                        selected
                          ? 'border-neon bg-neon text-white shadow-sm dark:text-slate-950'
                          : 'border-border bg-background/70 text-foreground hover:border-neon/60'
                      }`}
                    >
                      <span className="text-base font-bold leading-none">{note}</span>
                      <span
                        className={`mt-1 text-[10px] font-medium tabular-nums ${
                          selected ? 'text-white/85 dark:text-slate-950/75' : 'text-foreground/55'
                        }`}
                      >
                        {noteFreq.toFixed(0)} Hz
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pure Intonation Tip */}
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-background/50 p-4">
              <Music2 className="mt-0.5 h-5 w-5 shrink-0 text-neon" />
              <div className="space-y-1 text-sm text-foreground/80">
                <p className="font-semibold text-foreground">
                  Dica prática para afinação pura
                </p>
                <p>
                  Toque escalas lentas e arpejos sobre a tônica sustentada. Quando terças maiores, quartas e quintas encaixam sem batimento (vibração rápida no som), o ouvido internaliza a afinação ressonante do instrumento em vez de depender apenas do olhar no visor.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CALCULADORA DE TROCA */}
        {activeTab === 'calculadora' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="font-playfair text-2xl font-bold text-foreground sm:text-3xl">
                  Calculadora de Troca — Cordas, Crina &amp; Clima
                </h2>
                <p className="mt-1 text-sm text-foreground/75">
                  Estimativa prática adaptada às condições reais de estudo e umidade no Brasil.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCalcInstrument('violino');
                  setHoursPerWeek(10);
                  setSweatLevel('media');
                  setClimateType('temperado');
                  setCoreMaterial('sintetico');
                }}
                className="inline-flex items-center gap-1.5 self-start rounded-xl border border-border bg-background/70 px-3 py-2 text-xs font-semibold text-foreground/80 hover:border-neon hover:text-neon"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restaurar padrão
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Inputs */}
              <div className="space-y-5 rounded-2xl border border-border bg-background/60 p-4 sm:p-5 lg:col-span-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Instrumento
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {INSTRUMENTS.map((inst) => {
                      const active = calcInstrument === inst.key;
                      return (
                        <button
                          key={inst.key}
                          type="button"
                          onClick={() => handleInstrumentPick(inst.key)}
                          className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-neon bg-neon text-white dark:text-slate-950'
                              : 'border-border bg-surface text-foreground/85 hover:border-neon/60'
                          }`}
                        >
                          {inst.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="hours-per-week"
                      className="text-xs font-semibold uppercase tracking-wider text-foreground/70"
                    >
                      Horas de prática por semana
                    </label>
                    <span className="text-sm font-bold text-neon tabular-nums">
                      {hoursPerWeek} h/sem
                    </span>
                  </div>
                  <input
                    id="hours-per-week"
                    type="range"
                    min={1}
                    max={40}
                    step={1}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(parseInt(e.target.value, 10))}
                    className="mt-2.5 h-2 w-full cursor-pointer accent-neon"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-foreground/55 tabular-nums">
                    <span>1 h</span>
                    <span>15 h</span>
                    <span>30 h</span>
                    <span>40 h</span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Transpiração / acidez da pele
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { key: 'baixa', label: 'Baixa' },
                        { key: 'media', label: 'Média' },
                        { key: 'alta', label: 'Alta' },
                      ] as const
                    ).map((opt) => {
                      const active = sweatLevel === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setSweatLevel(opt.key)}
                          className={`rounded-xl border py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-neon bg-neon text-white dark:text-slate-950'
                              : 'border-border bg-surface text-foreground/85 hover:border-neon/60'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Clima predominante
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(
                      [
                        { key: 'litoral', label: 'Litoral / Úmido' },
                        { key: 'seco', label: 'Seco / Ar-condicionado' },
                        { key: 'temperado', label: 'Temperado' },
                      ] as const
                    ).map((opt) => {
                      const active = climateType === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setClimateType(opt.key)}
                          className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-neon bg-neon text-white dark:text-slate-950'
                              : 'border-border bg-surface text-foreground/85 hover:border-neon/60'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Núcleo atual das cordas
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(
                      [
                        { key: 'sintetico', label: 'Sintético / Perlon' },
                        { key: 'aco', label: 'Aço' },
                        { key: 'tripa', label: 'Tripa Natural' },
                      ] as const
                    ).map((opt) => {
                      const active = coreMaterial === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setCoreMaterial(opt.key)}
                          className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-neon bg-neon text-white dark:text-slate-950'
                              : 'border-border bg-surface text-foreground/85 hover:border-neon/60'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-neon/40 bg-background/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neon">
                      <Music2 className="h-4 w-4" />
                      Jogo completo
                    </div>
                    <p className="mt-2 font-playfair text-2xl font-bold text-foreground tabular-nums">
                      {calcResults.fullSet}
                    </p>
                    <p className="mt-1 text-xs text-foreground/65">
                      Preserva brilho, resposta e projeção do {calcResults.instrumentLabel.toLowerCase()}.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-orange/40 bg-background/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange">
                      <SlidersHorizontal className="h-4 w-4" />
                      Corda aguda
                    </div>
                    <p className="mt-2 font-playfair text-2xl font-bold text-foreground tabular-nums">
                      {calcResults.topString}
                    </p>
                    <p className="mt-1 text-xs text-foreground/65">
                      {calcResults.highStringName}: atenção à oxidação e apito.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-background/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/75">
                      <Droplets className="h-4 w-4 text-neon" />
                      Crina do arco
                    </div>
                    <p className="mt-2 font-playfair text-2xl font-bold text-foreground tabular-nums">
                      {calcResults.bowHair}
                    </p>
                    <p className="mt-1 text-xs text-foreground/65">
                      Encrinamento antes de perder mordida e esticar demais.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-background/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/75">
                      <Wrench className="h-4 w-4 text-orange" />
                      Revisão luthier
                    </div>
                    <p className="mt-2 font-playfair text-2xl font-bold text-foreground tabular-nums">
                      {calcResults.luthier}
                    </p>
                    <p className="mt-1 text-xs text-foreground/65">
                      Conferência de cavalete, alma, pestana e cravelhas.
                    </p>
                  </div>
                </div>

                {/* Contextual Notes */}
                <div className="space-y-2 rounded-2xl border border-border bg-background/50 p-4 text-xs leading-relaxed text-foreground/80">
                  <p>
                    <strong className="text-foreground">Clima:</strong> {calcResults.climateNote}
                  </p>
                  <p>
                    <strong className="text-foreground">Núcleo:</strong> {calcResults.coreNote}
                  </p>
                </div>

                {/* CTAs */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <Link
                    href="/guia-de-cordas"
                    className="inline-flex items-center justify-between gap-2 rounded-xl bg-neon px-3.5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 dark:text-slate-950"
                  >
                    <span>Guia de cordas</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                  <Link
                    href="/musica/diagnostico"
                    className="inline-flex items-center justify-between gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-neon hover:text-neon"
                  >
                    <span>Diagnóstico</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                  <Link
                    href="/luthiers"
                    className="inline-flex items-center justify-between gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-orange hover:text-orange"
                  >
                    <span>Luthiers</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
