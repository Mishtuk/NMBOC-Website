// r7 item 4 (K17, K23, K25): header theme button, dark mega menu, request-service alignment and error focus, 14 px type floor
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const css = read('public/css/site.css');

test('K17: from 1100px the floating theme button is gone and the header one shows beside the phone number', () => {
  assert.ok(/\.theme-fab\.hdr-theme \{ display: none; position: static;/.test(css), 'header button hidden below 1100px');
  assert.ok(/@media \(min-width: 68\.75em\) \{[^@]*\.theme-fab\.hdr-theme \{ display: grid;[^@]*\.theme-fab:not\(\.hdr-theme\) \{ display: none; \}/.test(css), 'swapped at 68.75em (1100px)');
  assert.ok(/\.theme-fab\.hdr-theme \{ display: none/.test(css) && /html:not\(\.js\) \.theme-fab \{ display: none; \}/.test(css), 'no JS, no button');
});

test('K17: both theme buttons follow one pref in site.js', () => {
  const js = read('public/js/site.js');
  assert.ok(/querySelectorAll\('\[data-theme-fab\]'\)/.test(js) && /for \(const f of fabs\) f\.setAttribute\('aria-label'/.test(js) && /for \(const f of fabs\) f\.addEventListener\('click'/.test(js));
});

test('K17: the dark Services panel has a visible 1 px edge and a shadow of its own', () => {
  assert.ok(/\.svc-panel \{[^}]*border: 1px solid var\(--line\)/.test(css), 'the 1 px border stays');
  assert.ok(/\.svc-panel \{ border-color: color-mix\(in srgb, var\(--text\) 24%, var\(--surface\)\); \}/.test(css), 'edge visible on both themes');
  assert.ok(/:root\[data-theme="dark"\] \.svc-panel \{ background: color-mix[^}]*box-shadow: 0 0 0 1px rgb\(0 0 0 \/ \.6\), 0 24px 48px/.test(css), 'lifted surface and a shadow that shows on dark');
});

test('K23: the four emergency steps share one padding; only the first has the red rule and tint', () => {
  const li = /\.steps-911 li \{ counter-increment[^}]*\}/.exec(css)[0];
  assert.ok(/padding: var\(--s-3\) 0 var\(--s-3\) var\(--s-3\)/.test(li) && /border-left: 2px solid transparent/.test(li));
  const first = /\.steps-911 li:first-child \{[^}]*\}/.exec(css)[0];
  assert.ok(!/padding/.test(first) && /border-left-color: var\(--error\)/.test(first));
});

test('K23: the form rail pins where an anchor lands, so its heading lines up with the form heading', () => {
  assert.ok(/\.svc-aside \.sticky-in \{ position: sticky; top: 6rem; \}/.test(css));
  assert.ok(/html \{[^}]*scroll-padding-top: 6rem/.test(css), 'same offset as anchor landing');
});

test('K23: focus on the error summary is one error-colour outline, no dark box inside', () => {
  assert.ok(/\.err-title:focus, \.err-title:focus-visible \{ outline: 0; \}/.test(css));
  assert.ok(/\.err-summary:has\(\.err-title:focus\) \{ outline: 3px solid var\(--error\)/.test(css));
  const js = read('public/js/forms.js');
  assert.ok(/summary\.querySelector\('\.err-title'\)\.focus\(\)/.test(js), 'focus still goes to the summary title');
});

test('K25: the label token is 14 px and no small-label rule or monospace date is left', () => {
  assert.ok(/--label:\.875rem;/.test(css));
  assert.ok(!/font(-size)?: [^;]*\.8125rem/.test(css), 'no 13 px text size left');
  assert.ok(/\.dated \.when \{ font: 400 var\(--label\)\/1\.3 var\(--font-body\); font-variant-numeric: tabular-nums;/.test(css));
  assert.ok(/\.joblog td:first-child \{ font: 400 var\(--label\)\/1\.3 var\(--font-body\); font-variant-numeric: tabular-nums;/.test(css));
  assert.ok(!/font: [^;]*var\(--font-mono\)/.test(css), 'no monospace dates');
});
