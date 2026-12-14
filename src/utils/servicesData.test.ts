import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SERVICE_DIVISIONS,
  WHY_CHOOSE_ITEMS,
  WORKFLOW_STEPS,
  FAQ_ITEMS,
  LANGUAGE_PREVIEW_SAMPLES,
  filterServicesByDivision,
  getServiceById,
  getLanguageSample,
  computeOrbitNodePosition,
} from './servicesData';

test('contains all 4 core divisions, 6 trust strengths, 4 workflow steps, and 6 FAQs', () => {
  assert.equal(SERVICE_DIVISIONS.length, 4);
  assert.equal(WHY_CHOOSE_ITEMS.length, 6);
  assert.equal(WORKFLOW_STEPS.length, 4);
  assert.equal(FAQ_ITEMS.length, 6);
  assert.equal(LANGUAGE_PREVIEW_SAMPLES.length, 3);
});

test('filterServicesByDivision filters accurately and preserves all on "all"', () => {
  const all = filterServicesByDivision(SERVICE_DIVISIONS, 'all');
  assert.equal(all.length, 4);

  const webOnly = filterServicesByDivision(SERVICE_DIVISIONS, 'web');
  assert.equal(webOnly.length, 1);
  assert.equal(webOnly[0].title, 'Website & Content');

  const languagesOnly = filterServicesByDivision(SERVICE_DIVISIONS, 'languages');
  assert.equal(languagesOnly.length, 1);
  assert.equal(languagesOnly[0].quoteOption, 'Language Services');
});

test('getServiceById and getLanguageSample return exact matching records', () => {
  const media = getServiceById('media');
  assert.ok(media);
  assert.equal(media.quoteOption, 'Video/Audio & Social Media');

  const ml = getLanguageSample('ml');
  assert.equal(ml.nativeLabel, 'മലയാളം');
  assert.ok(ml.greeting.includes('സ്വാഗതം'));

  const hi = getLanguageSample('hi');
  assert.equal(hi.nativeLabel, 'हिन्दी');
  assert.ok(hi.greeting.includes('स्वागत'));
});

test('computeOrbitNodePosition returns finite orbital coordinates that advance with time', () => {
  const p0 = computeOrbitNodePosition(0, 0.5, 0, 2.5);
  const p1 = computeOrbitNodePosition(0, 0.5, 2, 2.5);

  assert.equal(Number.isFinite(p0.x), true);
  assert.equal(Number.isFinite(p0.y), true);
  assert.equal(Number.isFinite(p0.z), true);
  assert.ok(Math.abs(p0.x - 2.5) < 1e-6);
  assert.notEqual(p0.x, p1.x);
  assert.notEqual(p0.z, p1.z);
});
