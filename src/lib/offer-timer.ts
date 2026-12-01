export const OFFER_TIMER_STORAGE_KEY = 'nkl_offer_timer_v1';
export const OFFER_TIMER_SESSION_KEY = 'nkl_offer_timer_session_v1';

export const INITIAL_OFFER_WINDOW_MS = 30 * 60 * 1000;
export const SECOND_CHANCE_WINDOW_MS = 15 * 60 * 1000;
export const SECOND_CHANCE_MIN_RETURN_DELAY_MS = 2 * 60 * 1000;
export const SECOND_CHANCE_PROBABILITY = 0.4;

export type OfferPriceMultiplier = 1 | 2;

export type OfferTimerPhase =
  | 'initial_discount'
  | 'second_chance_discount'
  | 'expired_full_price';

export type OfferTimerState = {
  startedAt: number;
  expiresAt: number;
  secondChanceEvaluated: boolean;
  secondChanceGranted: boolean;
  secondChanceExpiresAt: number | null;
};

export type OfferTimerSnapshot = {
  phase: OfferTimerPhase;
  remainingMs: number;
  priceMultiplier: OfferPriceMultiplier;
  state: OfferTimerState;
};

export function createInitialOfferTimerState(nowMs: number): OfferTimerState {
  return {
    startedAt: nowMs,
    expiresAt: nowMs + INITIAL_OFFER_WINDOW_MS,
    secondChanceEvaluated: false,
    secondChanceGranted: false,
    secondChanceExpiresAt: null,
  };
}

export function resolveOfferTimerSnapshot(
  state: OfferTimerState,
  nowMs: number,
  options?: { isNewVisit?: boolean; randomValue?: number },
): OfferTimerSnapshot {
  if (nowMs < state.expiresAt) {
    return {
      phase: 'initial_discount',
      remainingMs: state.expiresAt - nowMs,
      priceMultiplier: 1,
      state,
    };
  }

  if (
    state.secondChanceGranted
    && state.secondChanceExpiresAt !== null
    && nowMs < state.secondChanceExpiresAt
  ) {
    return {
      phase: 'second_chance_discount',
      remainingMs: state.secondChanceExpiresAt - nowMs,
      priceMultiplier: 1,
      state,
    };
  }

  const isNewVisit = options?.isNewVisit === true;
  const elapsedAfterInitialExpiry = nowMs - state.expiresAt;

  if (
    !state.secondChanceEvaluated
    && isNewVisit
    && elapsedAfterInitialExpiry >= SECOND_CHANCE_MIN_RETURN_DELAY_MS
  ) {
    const roll = typeof options?.randomValue === 'number' ? options.randomValue : Math.random();
    if (roll < SECOND_CHANCE_PROBABILITY) {
      const nextState: OfferTimerState = {
        ...state,
        secondChanceEvaluated: true,
        secondChanceGranted: true,
        secondChanceExpiresAt: nowMs + SECOND_CHANCE_WINDOW_MS,
      };
      return {
        phase: 'second_chance_discount',
        remainingMs: SECOND_CHANCE_WINDOW_MS,
        priceMultiplier: 1,
        state: nextState,
      };
    }

    const deniedState: OfferTimerState = {
      ...state,
      secondChanceEvaluated: true,
      secondChanceGranted: false,
      secondChanceExpiresAt: null,
    };
    return {
      phase: 'expired_full_price',
      remainingMs: 0,
      priceMultiplier: 2,
      state: deniedState,
    };
  }

  return {
    phase: 'expired_full_price',
    remainingMs: 0,
    priceMultiplier: 2,
    state,
  };
}

export function formatOfferCountdown(remainingMs: number): string {
  const safeSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function parseOfferTimerState(raw: string | null): OfferTimerState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<OfferTimerState>;
    if (
      typeof parsed.startedAt !== 'number'
      || typeof parsed.expiresAt !== 'number'
      || !Number.isFinite(parsed.startedAt)
      || !Number.isFinite(parsed.expiresAt)
    ) {
      return null;
    }
    return {
      startedAt: parsed.startedAt,
      expiresAt: parsed.expiresAt,
      secondChanceEvaluated: parsed.secondChanceEvaluated === true,
      secondChanceGranted: parsed.secondChanceGranted === true,
      secondChanceExpiresAt:
        typeof parsed.secondChanceExpiresAt === 'number' && Number.isFinite(parsed.secondChanceExpiresAt)
          ? parsed.secondChanceExpiresAt
          : null,
    };
  } catch {
    return null;
  }
}

export function loadOrInitializeOfferTimer(nowMs = Date.now()): OfferTimerSnapshot {
  if (typeof window === 'undefined') {
    const initial = createInitialOfferTimerState(nowMs);
    return resolveOfferTimerSnapshot(initial, nowMs);
  }

  try {
    const existing = parseOfferTimerState(window.localStorage.getItem(OFFER_TIMER_STORAGE_KEY));
    const isNewVisit = window.sessionStorage.getItem(OFFER_TIMER_SESSION_KEY) !== '1';
    window.sessionStorage.setItem(OFFER_TIMER_SESSION_KEY, '1');

    const baseState = existing ?? createInitialOfferTimerState(nowMs);
    const snapshot = resolveOfferTimerSnapshot(baseState, nowMs, { isNewVisit });
    window.localStorage.setItem(OFFER_TIMER_STORAGE_KEY, JSON.stringify(snapshot.state));
    return snapshot;
  } catch {
    const fallback = createInitialOfferTimerState(nowMs);
    return resolveOfferTimerSnapshot(fallback, nowMs);
  }
}
