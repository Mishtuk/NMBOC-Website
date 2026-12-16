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
test('Q4 (supersedes R20): viewer is three rows, no strips, the photo fills a stage that never changes size', () => {
  const s = css('site.css');
  assert.match(s, /dialog\.lb\.pv\[open\] \{ display: grid; grid-template-rows: auto minmax\(0, 1fr\) auto;/);
  assert.match(s, /\.pv-img \{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain;/);
  assert.match(s, /\.pv-cap \{[^}]*white-space: nowrap;/);
  assert.ok(!/dialog\.lb\.pv\[open\] \{ grid-template-columns|\.pv-(rel|thumb|sub)/.test(s));
});
