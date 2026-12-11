// r9 order C3 (track C, Tour page): r8 G13 (one control language, Seven phases index, no rotation on load, phone model height),
// r9 H14 (Recent projects, Project models, head, floors, S12 preload), H6 closer, device D1/D9/D18 and the G10 kill test (K).
// The rendered numbers (bordered boxes at 1280 x 800, model top at 390 x 844, section heights) are in r9/log.md "C3"; these tests pin
// the markup and rules that make them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { toolsHTML, prevNextHTML, pauseHTML, staticTourUI } from '../public/js/tour/ui.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const data = JSON.parse(read('public/data/tour.json'));
const t = data.ui;
const css = read('public/css/tour.css');
const page = read('public/js/tour-page.js');
const idx = read('public/js/tour/index.js');
const src = read('src/pages/tour.html');
const built = read('public/tour.html');
const g13 = css.slice(css.indexOf('/* ---------- r8 G13 (direction 4.6)'));

test('G13: picker, tool bar and Play | Previous | Next are three labelled groups', () => {
  assert.match(toolsHTML(t, 'x'), /^<div class="tour-tools" role="group" aria-label="Model controls">/);
  assert.match(prevNextHTML(t, { playAll: true }), /^<div class="tour-prevnext" role="group" aria-label="Phase controls">/);
  assert.match(staticTourUI(data, 'picker'), /^<fieldset class="tour-buildings" inert><legend class="tour-legend">Building<\/legend>/);   // a fieldset is a group
  const row = staticTourUI(data, 'row');
  assert.match(row, /role="group" aria-label="Model controls"/);
  assert.match(row, /role="group" aria-label="Phase controls"/);
  assert.match(built, /<fieldset class="tour-buildings" inert><legend class="tour-legend">Building<\/legend>/);
});

test('G13: each group is one box (1 px --field outline, 3:1), cells have no border of their own, selected = accent fill', () => {
  assert.match(g13, /\.tour-page \.tour-buildings \.tour-segs, \.tour-page \.tour-tools, \.tour-page \.tour-prevnext \{\n\s*display: flex;[^}]*border: 1px solid var\(--field\); border-radius: var\(--radius\);/);
  assert.match(g13, /\.tour-page \.tour-seg span, \.tour-page :is\(\.tour-tools, \.tour-prevnext\) \.tour-btn \{\n\s*height: 100%; min-height: 48px; border: 0; border-radius: 0;/);
  assert.match(g13, /\.tour-page \.tour-seg input:checked \+ span, \.tour-page \.tour-tools \.tour-pause\[aria-pressed="true"\] \{ background: var\(--accent\); color: var\(--accent-ink\); \}/);
  assert.match(g13, /:focus-visible \{ outline: 3px solid var\(--focus\); outline-offset: -3px; \}/, 'focus ring inside the cell, not clipped by the box');
  assert.match(g13, /outline-color: var\(--accent-ink\)/, 'focus ring visible on a filled cell (light --focus equals --accent)');
  // the old per-button borders and the 4 px picker gaps are gone, so 1280 x 800 shows stepper, picker, tool bar, Play group: 4 boxes (log)
  assert.doesNotMatch(css, /\.tour-picker \.tour-segs \{[^}]*gap: 4px/);
  assert.doesNotMatch(css, /\.btn-group > \.tour-btn \+ \.tour-btn \{ margin-left: -1px; \}/);
});

test('G13: Rotate is a start and stop toggle, aria-pressed, one fixed name; nothing turns on load', () => {
  assert.equal(t.rotate, 'Rotate');
  assert.ok(!('pause' in t) && !('play' in t), 'the old Pause / Resume names are gone');
  assert.equal(pauseHTML(t).replace(/<svg[\s\S]*?<\/svg>/, ''), '<span>Rotate</span>');
  assert.match(pauseHTML(t), /<path d="M7 16\.5C/, 'one icon (an orbit arrow), not play / pause');
  assert.match(staticTourUI(data, 'row'), /<button type="button" class="tour-btn tour-pause" aria-pressed="false">/);
  assert.match(read('public/js/tour/ui.js'), /const pauseBtn = `<button type="button" class="tour-btn tour-pause" aria-pressed="false" hidden>\$\{pauseHTML\(t\)\}<\/button>`;/);
  assert.match(idx, /if \(ui\.pause\) ui\.pause\.setAttribute\('aria-pressed', String\(!p\)\);/);
  // the stage is paused before its rotation is offered; setAutoRotate only turns when not paused
  const mount = idx.indexOf('stage.paused = true;'), offer = idx.indexOf('stage.setAutoRotate(opts.autoRotate ?? compact);');
  assert.ok(mount > 0 && offer > mount, 'index.js pauses the stage before setAutoRotate at mount');
  assert.match(read('public/js/tour/stage.js'), /this\.controls\.autoRotate = on && !this\.reduced && !this\.paused/);
  assert.match(page, /autoRotate: true,\s+\/\/ offers the Rotate toggle; nothing turns on load/);
});

test('G13: Seven phases is 7 ruled rows, one button each, current row aria-current="step", no second panel', () => {
  assert.equal(data.phases.length, 7);
  assert.match(src, /<ol class="pi-rows" data-pi-list aria-labelledby="pi-h"><\/ol>/);
  for (const gone of ['data-pi-panel', 'data-pi-prev', 'data-pi-next', 'data-pi-show', 'pi-steps', 'pi-panel']) assert.ok(!src.includes(gone) && !page.includes(gone), gone);
  const build = page.slice(page.indexOf('const rows = data.phases.map('), page.indexOf('function renderIndex('));
  assert.match(build, /btn\.className = 'pi-row';/);
  assert.match(build, /btn\.append\(num, name, desc\);/, 'number, name, sentence: DOM order is visual order');
  assert.match(build, /goPhase\(ph\.n\);\n\s*frame\.scrollIntoView/, 'a row sets the phase and brings the stage into view');
  const render = page.slice(page.indexOf('function renderIndex('));
  assert.match(render, /if \(r\.n === current\) r\.btn\.setAttribute\('aria-current', 'step'\); else r\.btn\.removeAttribute\('aria-current'\);/);
  assert.doesNotMatch(render, /textContent = ''/, 'rows are not rebuilt: focus stays on the pressed row');
  assert.match(css, /\.pi-row \{\n[^}]*min-height: var\(--tap, 48px\);[^}]*border-left: 3px solid transparent;/);
  assert.match(css, /\.pi-row\[aria-current="step"\] \{ border-left-color: var\(--accent\); \}/);
  assert.match(css, /\.phase-index \.pi-rows > li \{ border-bottom: 1px solid var\(--line\); \}/);
  assert.match(css, /@media \(max-width: 639px\) \{ \.pi-row \{[^}]*\} \.pi-row \.pi-d \{ display: none; \} \}/);
});

test('G13: the phase changes from three places only (stepper, Previous and Next, index rows)', () => {
  const callers = [...page.matchAll(/setPhase\(/g)].length;
  assert.equal(callers, 1, 'tour-page.js: one setPhase call, the index rows (goPhase)');
  assert.ok(!/data-open-b[\s\S]*setPhase/.test(page));
});

test('G13: at 390 the model starts at y 430 or less (rendered 421, log): one-row picker, legend read not shown, closer stage', () => {
  const ph = css.slice(css.indexOf('/* r9 H14 (P-tour-2) phones:'));
  assert.match(ph, /@media \(max-width: 639px\) and \(min-width: 22em\) \{[^@]*\.tour-page \.tour-buildings \.tour-segs \{ grid-template-columns: repeat\(4, minmax\(0, 1fr\)\); \}/);
  assert.match(ph, /\.tour-page \.tour-picker \.tour-legend \{ position: absolute; width: 1px; height: 1px;/);
  assert.match(ph, /\.tour-page \.tour-layout \{ row-gap: var\(--s-2\); \}/);
  // the two-row control layout and the stepper caption at 390 stay (r8 "Do not touch" 13)
  assert.match(css, /\/\* r7 K11, phones: every control in 2 rows/);
  assert.match(css, /\.tour-page \.tour-band-cap \{\n\s*display: block;/);
});

test('H14: head on one row, last baseline, intro right and 40ch; floors (Covered by 48 px, 14 px tags and numerals, caption wraps)', () => {
  assert.match(css, /\.tour-page \.head-tour \{ grid-template-columns: repeat\(12, minmax\(0, 1fr\)\); column-gap: var\(--s-4\); align-items: last baseline; \}/);
  assert.match(css, /\.tour-page \.head-tour \.lede \{ grid-column: 6 \/ -1; justify-self: end; max-width: 40ch; \}/);
  assert.doesNotMatch(css + read('public/css/still.css'), /min-height: 44px/);
  assert.match(css, /\.model-tag \{[^}]*font: 600 0\.875rem/);
  assert.match(read('public/css/still.css'), /\.tour-hot-dot \{[^}]*font-size: 0\.875rem;/);
  assert.match(css, /\.tour-page \.tour-band-cap \{ white-space: normal; text-overflow: clip;/);
});

test('H14: Recent projects is one row of 4 cards at 1100 and up, 2 x 2 below', () => {
  assert.match(src, /\[\[jobcards n=4\]\]/);
  assert.match(css, /\.tour-page \.recent-projects \.jobcards \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
  assert.match(css, /@media \(min-width: 1100px\) \{[^}]*\n\s*\.tour-page \.recent-projects \.jobcards \{ grid-template-columns: repeat\(4, minmax\(0, 1fr\)\); \}/);
});

test('H14: Project models: own-model cards first, the rest once as "brand, town" links by one typical-store still, one Open button', () => {
  const fn = page.slice(page.indexOf('function renderModels('), page.indexOf("const frame = $('[data-stage]');"));
  assert.equal(t.modelsOther, 'Other jobs, shown on a typical store');
  assert.ok(fn.indexOf("list.className = 'models-own'") < fn.indexOf("list.className = 'models-links'"), 'own-model cards first');
  assert.match(fn, /const own = jobs\.filter\(\(j\) => j\.model\);/);
  assert.match(fn, /const rest = jobs\.filter\(\(j\) => !j\.model && page\.has\(j\.id\)\);/, 'each other job once');
  assert.match(fn, /a\.href = `\/\$\{r\.path\}`;\n\s*a\.textContent = r\.name;/);
  assert.equal((fn.match(/className = 'btn btn-2'/g) || []).length, 1, 'one Open the ... model button');
  assert.doesNotMatch(fn, /building === 'B'|building === 'C'|j\.building/, 'no job listed under the strip or pad model');
  assert.ok(!fn.includes('innerHTML'), 'text only through textContent');
  // every job in the list has a job page row
  const jobs = JSON.parse(read('public/data/jobs.json'));
  const rows = new Map(JSON.parse(read('public/data/joblog.json')).rows.map((r) => [r.id, r]));
  for (const j of jobs.filter((x) => !x.model)) assert.ok(rows.get(j.id)?.path, j.id);
  assert.match(css, /\.models-links \{ grid-column: 2; display: grid; grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
  assert.match(css, /\.models-links a \{ display: flex; align-items: center; min-height: var\(--tap, 48px\); overflow-wrap: anywhere; \}/);
  assert.match(css, /\.model-group \{ display: grid; grid-template-columns: 12rem minmax\(0, 1fr\);/);
  assert.doesNotMatch(src, /the rest open the model of their store type/, 'the old lede (no longer true) is cut');
});

test('H6: Tour closes with the A3 action band: one h2, one .btn, one text link', () => {
  const m = /<section class="sec dark closer" aria-labelledby="close-h"><div class="wrap closer-in"><h2 id="close-h">([^<]+)<\/h2><p class="closer-act">(.*?)<\/p><\/div><\/section>/.exec(src);
  assert.ok(m, 'closer markup');
  assert.equal(m[1], 'Like what you see?');
  assert.equal((m[2].match(/class="btn"/g) || []).length, 1);
  assert.equal((m[2].match(/class="arrow-link"/g) || []).length, 1);
  assert.ok(!src.includes('next-pair'));
});

test('H14 S12: the 390 loading still is preloaded at high priority (light and dark, phones only)', () => {
  for (const th of ['light', 'dark']) {
    assert.match(src, new RegExp(`<link rel="preload" as="image" href="/media/tour-first-${th}-tall\\.webp" imagesrcset="/media/tour-first-${th}-tall-780\\.webp 2x, /media/tour-first-${th}-tall\\.webp 3x" media="\\(max-width: 699px\\) and \\(prefers-color-scheme: ${th}\\)" fetchpriority="high">`));
  }
});

test('device D1 (no WebGL at 1100+), D9 (landscape phone), D18 (touch Walk hint)', () => {
  assert.match(css, /\.js \.tour-page \[data-tour-root\]\[data-tour-mode="fallback"\] \{ grid-template-columns: minmax\(0, 1fr\); \}/);
  assert.match(css, /\[data-tour-mode="fallback"\] :is\(\.tour-nogl, \.tour-fallback\) \{ max-width: 44rem; \}/);
  assert.match(css, /@media \(orientation: landscape\) and \(max-height: 34em\) and \(max-width: 1099px\) \{\n\s*\.tour-page \.tour-stage, \.tour-page \.tour-loading \{ aspect-ratio: auto; height: calc\(100svh - 4\.5rem\); \}/);
  assert.equal(t.hintWalkTouch, 'Use the arrows on the picture to move.');
  assert.match(idx, /function walkHint\(\) \{ return \(matchMedia\('\(pointer: coarse\)'\)\.matches && t\.hintWalkTouch\) \|\| t\.hintWalk; \}/);
});

test('K (G10 kill test): below 640 the WebGL drawing has no storefront at the first frame, like the SVG; it comes in with daylight', () => {
  assert.match(read('public/css/hero.css'), /@media \(max-width: 639\.98px\) \{ \.bp-s \{ display: none; \} \}/);
  assert.match(read('public/js/tour/stage.js'), /const a = o \* \(innerWidth < 640 \? 1 - draw : 1\);\n\s*this\.front\.material\.opacity = a; this\.front\.visible = a > 0\.004;/);
});
