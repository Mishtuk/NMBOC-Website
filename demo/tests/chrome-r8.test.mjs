// r8 track A (shared chrome): G1 theme cell and form fixes, scan S1; A2 items are added below as they land
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const css = read('public/css/site.css');
const pages = fs.readdirSync(new URL('../public/', import.meta.url)).filter((n) => n.endsWith('.html') && n !== 'tour-dev.html');

test('G1: no floating theme button; on phones it is the fifth cell of the action bar, with a name', () => {
  assert.ok(!/\.theme-fab[^{]*\{[^}]*position: fixed/.test(css), 'no fixed theme button rule');
  for (const f of pages) {
    const html = read(`public/${f}`);
    const bar = /<nav class="actionbar" aria-label="Quick actions">([\s\S]*?)<\/nav>/.exec(html)?.[1];
    assert.ok(bar, `${f}: action bar`);
    const cells = bar.match(/<a [^>]*>|<button [^>]*>/g) || [];
    assert.equal(cells.length, 5, `${f}: five cells`);
    assert.ok(/^<button type="button" class="theme-fab" data-theme-fab aria-label="Switch to dark theme">$/.test(cells[4]), `${f}: the fifth is the named theme button`);
    assert.equal((html.match(/data-theme-fab/g) || []).length, 2, `${f}: header button plus bar cell, nothing else`);
  }
  assert.ok(!/padding-right: calc\(56px/.test(css), 'no column reserved for a floating button');
});

test('G1: the error summary links are 48 px targets; focus still goes to the summary', () => {
  assert.ok(/\.err-summary a \{[^}]*min-height: var\(--tap\)/.test(css));
  assert.ok(/summary\.querySelector\('\.err-title'\)\.focus\(\)/.test(read('public/js/forms.js')));
});

test('G1: 14 px type floor in the shared CSS (no font size under .875rem, no uppercase labels)', () => {
  for (const f of ['site.css', 'layout.css', 'palettes.css']) {
    const s = read(`public/css/${f}`);
    const small = [...s.matchAll(/font(?:-size)?:[^;}]*?(?<![\d.])(\d*\.\d+|\d+)(rem|em|px)\b/g)]
      .filter(([, n, u]) => (u === 'px' ? +n < 14 : +n < .875) && +n > 0)
      .map((m) => m[0]);
    assert.deepEqual(small, [], f);
    assert.ok(!/text-transform: uppercase/.test(s), `${f}: no uppercase labels`);
  }
});

test('scan S1: request-service steps keep a text column wide enough for the no-break phone number at 200% text', () => {
  assert.ok(/\.steps-911 li \{[^}]*grid-template-columns: min\(3rem, 13vw\) minmax\(0, 1fr\); gap: 0 min\(var\(--s-3\), 5vw\)/.test(css));
});

// ---- A2 ----
const layout = read('public/css/layout.css');
const rules = (s) => [...s.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, sel, body]) => ({ sel: sel.trim(), body }));

test('G3: one motion set in :root, and every timed transition in the shared CSS uses it (old slideshow, snap and page-transition timings excepted)', () => {
  assert.ok(css.includes('--ease-pen: cubic-bezier(.2, .7, .2, 1); --t-fast: 120ms; --t-mark: 180ms; --t-reveal: 450ms;'));
  const allowed = ['opacity var(--fade, 1200ms) ease-in-out', 'transform 260ms var(--ease-pen)', 'opacity 900ms ease-in-out', '400ms', '300ms', '200ms'];
  for (const s of [css, layout]) {
    for (const [, v] of s.matchAll(/(?:transition|animation)(?:-duration)?:\s*([^;}]*\d+m?s[^;}]*)/g)) assert.ok(allowed.some((a) => v.trim() === a), `literal duration: ${v}`);
  }
  assert.ok(/\.rv:not\(\.rail-head\) \{[^}]*transition: opacity var\(--t-reveal\)[^}]*clip-path var\(--t-reveal\) var\(--ease-pen\)/.test(layout), 'existing reveals on --t-reveal');
  assert.ok(/@media \(prefers-reduced-motion: reduce\) \{ \*, \*::before, \*::after \{ transition: none !important; animation: none !important;/.test(css), 'global kill switch kept');
});

test('G4: crop marks off at rest, on for the page-head object, on hover (640 up) and focus for cards that open something; no hover zoom, shadow or parallax', () => {
  assert.ok(/\.frame::before \{[^}]*opacity: 0;/.test(css), 'off at rest');
  assert.ok(/\.sig \.frame::before \{ opacity: 1; \}/.test(css), '.sig .frame always on');
  assert.ok(/\.jobcard:has\(:focus-visible\) \.frame::before, \.gallery \.thumb:focus-visible \.frame::before, \.bv-card:has\(:focus-visible\) \.frame::before \{ opacity: 1;/.test(css), 'focus at every width');
  assert.ok(/@media \(min-width: 640px\) and \(hover: hover\) \{ \.jobcard:hover \.frame::before, \.gallery \.thumb:hover \.frame::before, \.bv-card:hover \.frame::before/.test(css), 'hover only from 640 with a pointer');
  assert.ok(/@media \(prefers-reduced-motion: no-preference\) \{ \.frame::before \{ scale: \.975; transition: opacity var\(--t-mark\) var\(--ease-pen\), scale var\(--t-mark\) var\(--ease-pen\); \}/.test(css), '180 ms pen ease, motion only when allowed');
  assert.ok(/\.jobcard \.frame \{ border-radius: var\(--radius\); \}/.test(css) && !/\.(jobcard|gallery|bv-card) \.frame \{[^}]*overflow: hidden/.test(css), 'card frames do not clip their marks');
  for (const s of [css, layout]) for (const r of rules(s)) {
    if (!/:hover|:focus/.test(r.sel)) continue;
    assert.ok(!/scale\(/.test(r.body), `no zoom on hover: ${r.sel}`);
    assert.ok(!/box-shadow/.test(r.body) || !/:hover/.test(r.sel), `no hover shadow: ${r.sel}`);
  }
  assert.ok(!/scale\(1\.06\)|--zoom|role-drift|animation-timeline/.test(css), 'photo zoom and the careers scroll parallax are gone');
});

test('phase dots: one shared .pl / .plx component, still, with the empty ring at 3:1 on every section background in every palette', () => {
  assert.ok(/\.pl \{ --d: 8px; --gap: 12px;/.test(css) && /\.pl > i \{[^}]*border: 1\.5px solid var\(--field\)/.test(css) && /\.pl > i\.on \{ border-color: var\(--accent\); background: var\(--accent\); \}/.test(css));
  assert.ok(/\.plx i \{[^}]*width: 14px; height: 14px; border: 2px solid var\(--field\)/.test(css) && /\.plx a, \.plx \.off \{[^}]*min-height: var\(--tap\); min-width: var\(--tap\)/.test(css), '14 px dots, 48 px targets');
  const block = css.slice(css.indexOf('---------- phase dots'), css.indexOf('---------- ruled lists'));
  assert.ok(block.length > 500 && !/transition|animation|:hover/.test(block), 'no motion, no hover');
  const lum = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i + 1, i + 3), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * t + parseInt(b.slice(i, i + 2), 16) * (1 - t)).toString(16).padStart(2, '0')).join('');
  let n = 0;
  for (const s of [css, read('public/css/palettes.css')]) for (const [blk] of s.matchAll(/\{[^{}]*--field:#[0-9A-Fa-f]{6}[^{}]*\}/g)) {
    const t = Object.fromEntries([...blk.matchAll(/--([a-z0-9-]+):(#[0-9A-Fa-f]{6})/g)].map(([, k, v]) => [k, v]));
    for (const bg of ['bg', 'bg2', 'surface']) assert.ok(cr(t.field, t[bg]) >= 3, `field on ${bg}: ${cr(t.field, t[bg]).toFixed(2)} in ${blk.slice(0, 60)}`);
    assert.ok(cr(mix(t['band-text'], t.band, 0.6), t.band) >= 3, `band field on band in ${blk.slice(0, 60)}`);
    n++;
  }
  assert.ok(n >= 30, `checked ${n} palette blocks (10 colour sets, light and dark, with the media-query copies)`);
});

test('G18: menu, photo viewer and brand viewer enter by @starting-style with allow-discrete; no keyframes left; only when motion is allowed', () => {
  assert.ok(!/@keyframes (fade|dd-in)\b/.test(css) && !/animation: (fade|dd-in)/.test(css));
  const i = css.indexOf('@media (prefers-reduced-motion: no-preference) {\n  .menu-dialog, dialog.lb, dialog.bv') >= 0 ? 0 : css.replace(/\r\n/g, '\n').indexOf('@media (prefers-reduced-motion: no-preference) {\n  .menu-dialog, dialog.lb, dialog.bv');
  assert.ok(i >= 0, 'dialog transitions inside no-preference');
  assert.ok(/\.menu-dialog, dialog\.lb, dialog\.bv, \.menu-dialog::backdrop, dialog\.lb::backdrop, dialog\.bv::backdrop \{ transition: opacity var\(--t-mark\) var\(--ease-pen\), display var\(--t-mark\) allow-discrete, overlay var\(--t-mark\) allow-discrete; \}/.test(css));
  assert.ok(/@starting-style \{ \.menu-dialog\[open\], dialog\.lb\[open\], dialog\.bv\[open\]/.test(css));
  assert.ok(/@starting-style \{ \.svc-panel:not\(\[hidden\]\) \{ opacity: 0; translate: 0 -4px; \} \}/.test(css), 'the Services panel too');
});

test('G19: the concept bar is one link; below 640 the D17 sentence is the link and the extra words go', () => {
  for (const f of pages) {
    const bar = /<p class="concept-bar">([\s\S]*?)<\/p>/.exec(read(`public/${f}`))?.[1];
    assert.equal(bar, '<a href="/features.html"><span class="cb-s">Concept site, not the official NMBOC website.</span> <span class="cb-more">About this concept</span></a>', f);
  }
  assert.ok(/@media \(max-width: 639px\) \{ \.concept-bar \.cb-more \{ display: none; \}/.test(css));
});

test('G20: Instrument Sans preloaded on every page; Plex Mono and the .ph-tag rules gone; LF line endings by .gitattributes', () => {
  for (const f of pages) assert.ok(read(`public/${f}`).includes('<link rel="preload" href="/fonts/instrument-sans-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>'), f);
  assert.ok(!/Plex|--font-mono/.test(css), 'no mono face or token');
  assert.ok(!/\.ph-tag/.test(css), 'no .ph-tag rules');
  assert.equal(fs.readFileSync(new URL('../../.gitattributes', import.meta.url), 'utf8').trim(), '* text=auto eol=lf');
});
