import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { cleanTheme, cleanScheme, cleanSeason, SEASONS, SCHEMES, effectiveTheme, readPref, writePref } from '../public/js/prefs.js';
import { todayIn, isPast, SITE_TZ } from '../public/js/dates.js';

test('theme and scheme values are whitelisted', () => {
  assert.equal(cleanTheme('dark'), 'dark');
  assert.equal(cleanTheme('<img onerror=1>'), '');
  assert.equal(cleanScheme('slate'), 'slate');
  assert.equal(cleanScheme('hivis'), 'hivis');
  assert.equal(cleanScheme('navy'), '');   // Harbor Navy is the default: no attribute
  assert.equal(cleanScheme('b'), '');      // the old ids are gone
  assert.equal(cleanScheme('"><img onerror=1>'), '');
});
test('the nine color-set ids match palettes.css, theme-init.js and the Colors list', () => {
  assert.equal(SCHEMES.length, 9);
  const css = fs.readFileSync(new URL('../public/css/palettes.css', import.meta.url), 'utf8');
  for (const id of SCHEMES) assert.ok(css.includes(`:root[data-scheme="${id}"]`), id + ' has a light block');
  const init = fs.readFileSync(new URL('../public/js/theme-init.js', import.meta.url), 'utf8');
  assert.ok(init.includes(`(${SCHEMES.join('|')})`), 'theme-init.js allows exactly these ids');
  const list = fs.readFileSync(new URL('../src/partials/colors-list.html', import.meta.url), 'utf8');
  const values = [...list.matchAll(/value="([a-z]+)"/g)].map((m) => m[1]);
  assert.deepEqual(values, ['navy', ...SCHEMES]);
});
test('3D season values are whitelisted and match theme-init.js and the Colors panel', () => {
  assert.equal(cleanSeason('snow'), 'snow');
  assert.equal(cleanSeason('christmas'), 'christmas');
  assert.equal(cleanSeason('normal'), 'normal');
  assert.equal(cleanSeason('summer'), '');
  assert.equal(cleanSeason('"><img onerror=1>'), '');
  const init = fs.readFileSync(new URL('../public/js/theme-init.js', import.meta.url), 'utf8');
  assert.ok(init.includes(`(${SEASONS.join('|')})`), 'theme-init.js allows exactly these values');
  const def = init.match(/const SEASON = '([a-z]+)'/);
  assert.ok(def && SEASONS.includes(def[1]), 'the site-wide default is one of them');
  const panel = fs.readFileSync(new URL('../src/partials/colors.html', import.meta.url), 'utf8');
  assert.deepEqual([...panel.matchAll(/data-season-set="([a-z]+)"/g)].map((m) => m[1]), SEASONS);
});
test('a saved theme wins over the device setting', () => {
  assert.equal(effectiveTheme('light', true), 'light');
  assert.equal(effectiveTheme('', true), 'dark');
  assert.equal(effectiveTheme('junk', false), 'light');
});
test('blocked storage never throws', () => {
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };
  assert.equal(readPref(blocked, 'k'), '');
  assert.equal(writePref(blocked, 'k', 'v'), false);
  const mem = new Map();
  const ok = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k) };
  assert.equal(writePref(ok, 'k', 'dark'), true);
  assert.equal(readPref(ok, 'k'), 'dark');
  writePref(ok, 'k', '');
  assert.equal(readPref(ok, 'k'), '');
});

test('"today" is the site day (New York), not the machine day', () => {
  assert.equal(SITE_TZ, 'America/New_York');
  // 2026-12-10 02:00 UTC is still the evening of 9 December in New York (EST, UTC-5)
  assert.equal(todayIn(new Date('2026-12-10T02:00:00Z')), '2026-12-09');
  assert.equal(todayIn(new Date('2026-12-10T05:00:00Z')), '2026-12-10');
  // summer: EDT, UTC-4
  assert.equal(todayIn(new Date('2026-07-01T03:59:00Z')), '2026-06-30');
});
test('an event is past only after its last day', () => {
  assert.equal(isPast('2026-12-10', '2026-12-09'), false);
  assert.equal(isPast('2026-12-10', '2026-12-10'), false);
  assert.equal(isPast('2026-12-10', '2026-12-11'), true);
  assert.equal(isPast('2026-11-18', todayIn(new Date('2026-12-02T12:00:00Z'))), true);
});
test('the theme button flips the theme in force and labels what a press does', async () => {
  const { nextTheme, fabLabel } = await import('../public/js/prefs.js');
  assert.equal(nextTheme('', false), 'dark');           // device light, nothing saved: go dark
  assert.equal(nextTheme('', true), 'light');           // device dark, nothing saved: go light
  assert.equal(nextTheme('dark', false), 'light');      // a saved choice wins over the device
  assert.equal(nextTheme('light', true), 'dark');
  assert.equal(nextTheme('junk', true), 'light');
  assert.equal(fabLabel('', false), 'Switch to dark theme');
  assert.equal(fabLabel('dark', false), 'Switch to light theme');
});
