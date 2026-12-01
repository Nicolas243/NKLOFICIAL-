import assert from 'node:assert/strict';
import test from 'node:test';
import {
  INITIAL_OFFER_WINDOW_MS,
  SECOND_CHANCE_MIN_RETURN_DELAY_MS,
  SECOND_CHANCE_WINDOW_MS,
  createInitialOfferTimerState,
  formatOfferCountdown,
  resolveOfferTimerSnapshot,
} from '@/lib/offer-timer';

test('keeps 1x promotional price during the real 30-minute window and doubles to 2x when expired', () => {
  const start = 1_700_000_000_000;
  const state = createInitialOfferTimerState(start);

  const active = resolveOfferTimerSnapshot(state, start + 5 * 60 * 1000);
  assert.equal(active.phase, 'initial_discount');
  assert.equal(active.priceMultiplier, 1);
  assert.equal(formatOfferCountdown(active.remainingMs), '25:00');

  const expiredSameSession = resolveOfferTimerSnapshot(state, start + INITIAL_OFFER_WINDOW_MS + 1000, {
    isNewVisit: false,
  });
  assert.equal(expiredSameSession.phase, 'expired_full_price');
  assert.equal(expiredSameSession.priceMultiplier, 2);
  assert.equal(formatOfferCountdown(expiredSameSession.remainingMs), '00:00');
});

test('grants a single 15-minute second chance to a subset of returning visitors and keeps 2x for the rest', () => {
  const start = 1_700_000_000_000;
  const state = createInitialOfferTimerState(start);
  const returnTime = start + INITIAL_OFFER_WINDOW_MS + SECOND_CHANCE_MIN_RETURN_DELAY_MS + 5000;

  const luckyReturn = resolveOfferTimerSnapshot(state, returnTime, {
    isNewVisit: true,
    randomValue: 0.15,
  });
  assert.equal(luckyReturn.phase, 'second_chance_discount');
  assert.equal(luckyReturn.priceMultiplier, 1);
  assert.equal(luckyReturn.state.secondChanceEvaluated, true);
  assert.equal(luckyReturn.state.secondChanceGranted, true);
  assert.equal(formatOfferCountdown(luckyReturn.remainingMs), '15:00');

  const afterSecondChanceExpires = resolveOfferTimerSnapshot(
    luckyReturn.state,
    returnTime + SECOND_CHANCE_WINDOW_MS + 1000,
    { isNewVisit: true, randomValue: 0.01 },
  );
  assert.equal(afterSecondChanceExpires.phase, 'expired_full_price');
  assert.equal(afterSecondChanceExpires.priceMultiplier, 2);

  const unluckyReturn = resolveOfferTimerSnapshot(state, returnTime, {
    isNewVisit: true,
    randomValue: 0.85,
  });
  assert.equal(unluckyReturn.phase, 'expired_full_price');
  assert.equal(unluckyReturn.priceMultiplier, 2);
  assert.equal(unluckyReturn.state.secondChanceEvaluated, true);
  assert.equal(unluckyReturn.state.secondChanceGranted, false);
});
