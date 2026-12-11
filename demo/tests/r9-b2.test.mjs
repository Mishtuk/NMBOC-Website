// r9 order B2 (H15 hero part): the bigger h1 from 1100, the scroll hint only at progress 0, the shorter tail, no hover shadow.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const css = read('../public/css/hero.css');
const js = read('../public/js/hero.js');
const html = read('../public/index.html');
const b2 = css.slice(css.indexOf('/* B2: r9 H15 hero part */'));
const H1 = 'clamp\\(3\\.25rem, 2\\.2rem \\+ 1\\.9vw, 4rem\\)';

// Measured in Chrome at 1280 (.work/r9/b2/shots.mjs), in em of the h1's own size, so the same at every width:
// the narrowest column that holds the h1 in 3 lines ("keep them open." is the longest line) and in 2 lines.
const MIN_3_LINES = 7.53, MIN_2_LINES = 11.55;
const h1px = (w) => Math.min(64, Math.max(52, 35.2 + 0.019 * w));
const gutter = (w) => Math.min(40, Math.max(16, 8 + 0.02 * w));
const colL = (w) => Math.max(gutter(w), (w - 76 * 16) / 2);

test('H15 h1 from 1100: the clamp, line-height 1, in a column that grows with it (1100-1279 here, 1280 up in B1)', () => {
  const range = /@media \(min-width: 1100px\) and \(max-width: 1279px\) \{([\s\S]*?)\n\}/.exec(b2)?.[1];
  assert.ok(range, 'B2 rule for 1100-1279');
  assert.match(range, new RegExp(`\\.build \\{ --h1: ${H1}; --col-w: calc\\(var\\(--h1\\) \\* 7\\.75 \\+ 4rem\\); \\}`));
  assert.match(range, /\.build \.build__panel h1 \{ font-size: var\(--h1\); line-height: 1; \}/);
  assert.match(range, /html:not\(\.build-scroll\) \.build \{ grid-template-columns: calc\(var\(--h1\) \* 7\.75\) minmax\(0, 1fr\); \}/);
  assert.match(css, new RegExp(`@media \\(min-width: 1280px\\) \\{\\s*\\.build \\{ --h1: ${H1}; --col-w: calc\\(var\\(--h1\\) \\* 7\\.75 \\+ 4rem\\); \\}\\s*\\.build \\.build__panel h1 \\{ font-size: var\\(--h1\\); line-height: 1; \\}`));
  // scroll mode: the panel is exactly --col-w wide with 2rem side padding, so its text column is 7.75 em of the h1
  assert.match(css, /html\.build-scroll \.build__panel \{ pointer-events: auto; width: var\(--col-w\); max-width: none; padding: 1\.75rem 2rem 1\.25rem;/);
});

test('H15 h1 is exactly 3 lines at 1100, 1280, 1440 and 1600 (scroll and tap columns against the measured line widths)', () => {
  for (const w of [1100, 1280, 1440, 1600]) {
    const fs = h1px(w);
    const scrollCol = 7.75 * fs;   // --col-w minus the panel's 4rem padding
    // tap / no JS: 1100-1279 the B2 column; from 1280 site 5fr of the grid (padding --col-l, column gap --s-5 = 36 px)
    const tapCol = w < 1280 ? 7.75 * fs : (w - 2 * colL(w) - 36) * 5 / 12;
    for (const [mode, col] of [['scroll', scrollCol], ['tap', tapCol]]) {
      assert.ok(col >= MIN_3_LINES * fs, `${w} ${mode}: ${col.toFixed(0)} px holds "keep them open." (${(MIN_3_LINES * fs).toFixed(0)} px)`);
      assert.ok(col < MIN_2_LINES * fs, `${w} ${mode}: not wide enough for 2 lines`);
    }
  }
});

test('H15 below 1100 the h1 is untouched (same base rule, no --h1 outside a 1100+ media query)', () => {
  assert.match(css, /^\.build \.build__panel h1 \{ font: 600 clamp\(2\.375rem, 1rem \+ 2\.5vw, 3\.25rem\)\/1\.02 var\(--font-display\);/m);
  let depth = 0, media = [];
  for (const m of css.matchAll(/@media ([^{]+)\{|\{|\}|--h1:/g)) {
    if (m[1]) { media.push(m[1]); depth++; } else if (m[0] === '{') depth++; else if (m[0] === '}') { depth--; if (media.length > depth) media.pop(); }
    else assert.ok(media.some((q) => /min-width: 1(100|280)px/.test(q)), `--h1 set only from 1100 (${media.join(' / ')})`);
  }
});

test('H15 "Scroll to watch it go up" shows only while progress is 0, and the dots keep their place', () => {
  // server HTML: the cue shows at progress 0; hero.js hides it (hidden) once the target phase is past 0 in scroll mode
  assert.match(html, /<p class="build__cue" aria-hidden="true"><span class="build__cue-s">Scroll to watch it go up<\/span>/);
  assert.match(js, /cue = \$\('\.build__cue'\)/);
  const render = js.slice(js.indexOf('function render('), js.indexOf('function wake('));
  assert.match(render, /const hint = mode === 'scroll' && phiT > 0;/);
  assert.match(render, /if \(cue\.hidden !== hint\) cue\.hidden = hint;/);   // one write per change, not per frame
  // [hidden] beats the 1100+ display: flex; the tour and skip links keep row 1, so the rail below does not move
  assert.match(b2, /^\.build__timeline \.build__cue\[hidden\] \{ display: none; \}/m);
  assert.match(css, /\.build__go \{ display: flex;[^}]*grid-column: 2; grid-row: 1; \}/);
});

test('H15 shorter end: tail 14svh from 1100, the first section after the hero starts at --s-5', () => {
  assert.match(css, /@media \(min-width: 1100px\) \{ html\.build-scroll \.build__tail \{ height: 14svh; \} \}/);
  assert.ok(!/build__tail \{ height: 30svh/.test(css));
  assert.match(b2, /^\.build \+ \.sec \{ padding-top: var\(--s-5\); \}/m);
  const after = html.slice(html.indexOf('</section>', html.indexOf('id="build-end"')) + '</section>'.length).trimStart();
  assert.match(after, /^<section class="sec[ "]/, 'the hero is followed directly by a .sec section');
});

test('H15 hotspot hover ring: outline, never a hover box-shadow (r8 G4)', () => {
  assert.match(css, /\.build__hot:hover \.build__hot-ring[^{]*\{[^}]*outline: 2px solid var\(--accent\);/);
  for (const m of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) if (/:hover/.test(m[1])) assert.ok(!/box-shadow/.test(m[2]), m[1].trim());
});
