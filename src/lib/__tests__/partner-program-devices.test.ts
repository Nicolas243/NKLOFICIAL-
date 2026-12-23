import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEVICE_FILTER_OPTIONS,
  getProgramDeviceLabels,
  getProgramDeviceProfile,
  getProgramDeviceSearchTerms,
  matchesProgramDevice,
  PARTNER_PROGRAM_SLUGS,
  PROGRAM_DEVICE_COMPATIBILITY,
} from '../partner-program-catalog';

test('DEVICE_FILTER_OPTIONS defines strictly iPhone, Android and Computador without emojis', () => {
  assert.deepEqual(
    DEVICE_FILTER_OPTIONS.map((option) => ({ key: option.key, label: option.label })),
    [
      { key: 'iphone', label: 'iPhone' },
      { key: 'android', label: 'Android' },
      { key: 'computador', label: 'Computador' },
    ],
  );
  const emojiRegex = /\p{Extended_Pictographic}/gu;
  for (const option of DEVICE_FILTER_OPTIONS) {
    assert.equal(emojiRegex.test(option.label), false);
  }
});

test('PROGRAM_DEVICE_COMPATIBILITY covers every slug in PARTNER_PROGRAM_SLUGS', () => {
  const slugSet = new Set<string>(PARTNER_PROGRAM_SLUGS);
  const mappedKeys = Object.keys(PROGRAM_DEVICE_COMPATIBILITY);
  assert.equal(mappedKeys.length, PARTNER_PROGRAM_SLUGS.length);
  for (const slug of PARTNER_PROGRAM_SLUGS) {
    const profile = getProgramDeviceProfile(slug);
    assert.ok(profile.devices.length > 0, `Slug ${slug} must support at least one device`);
    assert.ok(slugSet.has(slug));
  }
});

test('Honeygain is excluded from iPhone search and device filter', () => {
  assert.equal(matchesProgramDevice('honeygain', 'iphone'), false);
  assert.equal(matchesProgramDevice('honeygain', 'android'), true);
  assert.equal(matchesProgramDevice('honeygain', 'computador'), true);
  const terms = getProgramDeviceSearchTerms('honeygain');
  assert.equal(terms.includes('iphone'), false);
  assert.equal(terms.includes('ios'), false);
  assert.deepEqual(getProgramDeviceLabels('honeygain'), ['Android', 'Computador']);
});

test('AppHub and Claru IA match iPhone with priority flag', () => {
  assert.equal(matchesProgramDevice('apphub', 'iphone'), true);
  assert.equal(matchesProgramDevice('apphub', 'android'), false);
  assert.equal(getProgramDeviceProfile('apphub').iphonePriority, true);

  assert.equal(matchesProgramDevice('claru-ia', 'iphone'), true);
  assert.equal(getProgramDeviceProfile('claru-ia').iphonePriority, true);
  assert.ok(getProgramDeviceSearchTerms('claru-ia').includes('prioridade iphone'));
});

test('Desktop-primary AI platforms match Computador and not iPhone', () => {
  assert.equal(matchesProgramDevice('outlier-ai', 'computador'), true);
  assert.equal(matchesProgramDevice('outlier-ai', 'iphone'), false);
  assert.equal(matchesProgramDevice('micro1', 'computador'), true);
  assert.equal(matchesProgramDevice('micro1', 'iphone'), false);
});
