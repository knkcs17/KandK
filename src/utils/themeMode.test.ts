import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_THEME_MODE,
  getDivisionAccentForTheme,
  getThemeMeta,
  parseThemeMode,
  toggleThemeMode,
} from './themeMode';

test('parseThemeMode defaults to pearl and accepts midnight', () => {
  assert.equal(parseThemeMode(undefined), DEFAULT_THEME_MODE);
  assert.equal(parseThemeMode(null), 'pearl');
  assert.equal(parseThemeMode('unknown'), 'pearl');
  assert.equal(parseThemeMode('pearl'), 'pearl');
  assert.equal(parseThemeMode('midnight'), 'midnight');
});

test('toggleThemeMode flips cleanly between pearl and midnight', () => {
  assert.equal(toggleThemeMode('pearl'), 'midnight');
  assert.equal(toggleThemeMode('midnight'), 'pearl');
});

test('getThemeMeta and getDivisionAccentForTheme return distinct contrast-safe palettes', () => {
  assert.equal(getThemeMeta('pearl').shortButtonLabel, 'Original');
  assert.equal(getThemeMeta('midnight').shortButtonLabel, 'Bright');
  assert.equal(getDivisionAccentForTheme('data', 'pearl'), '#0D5BFF');
  assert.equal(getDivisionAccentForTheme('data', 'midnight'), '#00D4FF');
  assert.equal(getDivisionAccentForTheme('web', 'midnight'), '#E2B857');
});
