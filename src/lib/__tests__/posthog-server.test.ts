import assert from 'node:assert/strict';
import test from 'node:test';
import { extractPostHogDistinctIdFromCookie } from '@/lib/posthog-server';

test('extractPostHogDistinctIdFromCookie extracts distinct_id from encoded PostHog cookie', () => {
  const payload = encodeURIComponent(JSON.stringify({ distinct_id: 'user-nkl-123', $sesid: ['abc'] }));
  const cookie = `other=1; ph_phc_testkey_posthog=${payload}; theme=dark`;
  assert.equal(extractPostHogDistinctIdFromCookie(cookie), 'user-nkl-123');
});

test('extractPostHogDistinctIdFromCookie handles missing or malformed cookies safely', () => {
  assert.equal(extractPostHogDistinctIdFromCookie(undefined), undefined);
  assert.equal(extractPostHogDistinctIdFromCookie('theme=dark'), undefined);
  assert.equal(extractPostHogDistinctIdFromCookie('ph_phc_test_posthog=%7Binvalid'), undefined);
});
