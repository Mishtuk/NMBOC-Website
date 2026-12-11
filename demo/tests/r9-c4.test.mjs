// r9 order C4 (r8 C4, scan S16): the stage rules a service page's still band needs live in still.css, not the whole tour.css.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const still = read('public/css/still.css'), tour = read('public/css/tour.css');
const SERVICE = ['retail-build-outs', 'commercial-construction', 'facility-maintenance'];
// rendered by the stage JS but never seen on a service page: the Tour page's static row and loading frame (tour-pre, tour-more,
// loadbar), the full tour's Play all group, a job model's chip (hidden there by .tour-buildings [hidden])
const NOT_ON_SERVICE = new Set(['tour-pre', 'tour-more', 'btn-group', 'loadbar', 'tour-jobchip']);

// every class the stage JS writes (ui.js markup, hotspots.js, index.js toggles) that a page with data-still mounts
const js = ['ui', 'hotspots', 'index'].map((f) => read(`public/js/tour/${f}.js`)).join('\n');
const classes = new Set([
  ...[...js.matchAll(/class="([^"$]+)"/g)].flatMap((m) => m[1].split(/\s+/)),
  ...[...js.matchAll(/className = '([^']+)'/g)].map((m) => m[1]),
  ...[...js.matchAll(/classList\.add\('([^']+)'/g)].map((m) => m[1]),
].filter((c) => /^(tour|is-|loadbar|btn-group)/.test(c)));

// selectors of a stylesheet that do not need the Tour page (.tour-page, .tour-pre, .stage-root are page-only scopes)
const unscoped = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').match(/[^{}@;]+(?=\{)/g)
  .flatMap((s) => s.split(',')).map((s) => s.trim()).filter((s) => s && !/\.tour-page|\.tour-pre(?![\w-])|\.stage-root|^\d|^from|^to/.test(s));
const has = (sels, c) => sels.some((s) => new RegExp(`\\.${c}(?![\\w-])`).test(s));

test('C4: the three service pages carry a still band (the stage mounts there)', () => {
  for (const p of SERVICE) assert.match(read(`src/pages/${p}.html`), /data-still\b[^>]*data-building=/, p);
});

test('C4: every stage class with a rule outside the Tour page is styled in still.css (the base rules left tour.css)', () => {
  const s = unscoped(still), t = unscoped(tour);
  const missing = [];
  for (const c of classes) {
    if (NOT_ON_SERVICE.has(c)) continue;
    if (has(t, c) && !has(s, c)) missing.push(c);
  }
  for (const c of ['tour-stage', 'tour-band', 'tour-step', 'tour-hot', 'tour-card', 'tour-btn', 'tour-seg', 'tour-phase-flag', 'tour-tools', 'tour-buildings']) {
    assert.ok(has(s, c), `still.css styles .${c}`);
  }
  assert.deepEqual(missing, [], 'stage classes styled only in tour.css');
  // the rest has no rule in still.css on purpose: never on a service page, or text inside a styled parent. A new stage class, or
  // a rule dropped from still.css, shows up here.
  const UNSTYLED = ['tour-band-cap-n', 'tour-band-cap-t', 'tour-phase-flag-n', 'tour-phase-flag-t', 'tour-pause', 'tour-kicker', 'tour-title', 'tour-live'];
  const bare = [...classes].filter((c) => !NOT_ON_SERVICE.has(c) && !has(s, c)).sort();
  assert.deepEqual(bare, [...UNSTYLED].sort(), 'stage classes with no rule in still.css');
  assert.doesNotMatch(tour, /^\.tour-btn \{|^\.tour-band \{|^\.tour-hot \{/m, 'base stage rules left behind in tour.css');
});

test('C4: still.css is small, page-free, and keeps the 14 px floor', () => {
  assert.ok(Buffer.byteLength(still) < 18000, `still.css ${Buffer.byteLength(still)} bytes`);
  assert.doesNotMatch(still, /\.tour-page|\.model-|\.pi-|@import/);
  const small = [...still.matchAll(/font(?:-size)?:[^;}]*?(?<![\d.])(0?\.\d+)rem/g)].filter((m) => Number(m[1]) < 0.875);
  assert.deepEqual(small, [], 'no type under .875rem');
  assert.doesNotMatch(still, /min-height:\s*44px/);
  assert.doesNotMatch(tour, /@import/);
});

test('C4: the Tour page and the dev bench link still.css before tour.css', () => {
  for (const html of [read('src/pages/tour.html'), read('public/tour-dev.html')]) {
    const a = html.indexOf('/css/still.css'), b = html.indexOf('/css/tour.css');
    assert.ok(a > 0 && b > a, 'still.css first');
  }
});
