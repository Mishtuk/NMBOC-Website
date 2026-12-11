// r9 review fix pass, tracks A and C: R19, R21, R22 (tour.css), R20 layout (site.css). R20 logic is in viewer-core.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const css = (f) => fs.readFileSync(new URL(`../public/css/${f}`, import.meta.url), 'utf8').replace(/\r/g, '');
const phone = (src) => [...src.matchAll(/@media \(max-width: 639px\) \{([\s\S]*?)\n\}/g)].map((m) => m[1]).join('\n');

test('R19: below 640 the own-model thumbnails are 4:3 with no "3D model" tag', () => {
  const p = phone(css('tour.css'));
  assert.match(p, /\.models-own \.model-frame \{ aspect-ratio: 4 \/ 3; \}/);
  assert.match(p, /\.models-own \.model-tag \{ display: none; \}/);
});
test('R21: below 640 Recent projects are compact ruled rows, 96 px square cover', () => {
  const p = phone(css('tour.css'));
  assert.match(p, /\.recent-projects \.jobcard \{ grid-template-columns: 96px minmax\(0, 1fr\);[^}]*border-bottom: 1px solid var\(--line\)/);
  assert.match(p, /\.recent-projects \.jobcard \.frame \{ aspect-ratio: 1; \}/);
  assert.match(p, /\.recent-projects \.jobcard h3 \{ font-size: var\(--step-0\)/);
});
test('R22: no phase chip at 1100 and up; the panel heading shows no ring unless focus came from the keyboard', () => {
  const t = css('tour.css');
  assert.match(t, /@media \(min-width: 1100px\) \{ \.tour-page \.tour-phase-flag \{ display: none; \} \}/);
  assert.match(t, /\.tour-page \[data-tp-title\]:focus:not\(:focus-visible\) \{ outline: 0; \}/);
});
test('R20: viewer strips side by side from 1100, five rows below', () => {
  const s = css('site.css');
  assert.match(s, /grid-template-rows: auto minmax\(0, 1fr\) auto auto auto;/);
  assert.match(s, /@media \(min-width: 1100px\) \{ dialog\.lb\.pv\[open\] \{ grid-template-columns: minmax\(0, 1fr\) minmax\(0, 1fr\);/);
});
