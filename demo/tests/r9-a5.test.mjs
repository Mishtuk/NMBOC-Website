// r9 order A5 (track A, shared chrome): device-review fixes D3, D4, D5, D6, D7, D14 chip. Static checks on site.css;
// the rendered numbers (1366 x 768 / 633 / 620, 390, 360, 844 x 390 landscape) are in r9/log.md "A5" and .work/r9/a5/probe.txt.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync(new URL('../public/css/site.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const flat = css.replace(/\s+/g, ' ');

test('D3: head photos are capped on short laptop windows (service heads and Careers)', () => {
  const q = /@media \(min-width: 820px\) and \(max-height: 820px\) \{ ([^}]*)\{([^}]*)\} \}/g;
  const rules = [...flat.matchAll(q)].map((m) => [m[1].trim(), m[2]]);
  for (const sel of ['.photo-band .frame', '.careers-band .head-photo .frame']) {
    const r = rules.find(([s]) => s === sel);
    assert.ok(r, `${sel} has a short-window rule`);
    assert.match(r[1], /max-height: max\(14rem, calc\(100svh - 26rem\)\)/);
  }
  assert.match(rules.find(([s]) => s === '.photo-band .frame')[1], /width: 100%/, 'width stays full (max-height must not shrink it through the ratio)');
  // the Careers cap must come after the 1100 rule that sets max-height: none
  assert.ok(flat.lastIndexOf('.careers-band .head-photo .frame { max-height: max(') > flat.indexOf('height: min(64svh, 580px)'));
});

test('D4: Services panel never runs off a short window, and flattens its photos under 760 px high', () => {
  assert.match(flat, /\.svc-panel \{ max-height: calc\(100dvh - 7rem\); overflow-y: auto;/);
  const flatImg = flat.indexOf('@media (max-height: 760px) { .svc-panel img { aspect-ratio: 3 / 1; } }');
  assert.ok(flatImg > flat.indexOf('.svc-panel img { display: block;'), 'the short-window ratio comes after the base ratio, so it wins');
});

test('D5: tiny loops on touch screens and phones are stills with no controls', () => {
  const m = flat.match(/@media \(hover: none\), \(max-width: 819px\) \{ @container slides \(max-width: 13rem\) \{ (.*?) \} \}/);
  assert.ok(m, 'container rule present');
  assert.match(m[1], /\.slides-ctl \{ display: none; \}/);
  assert.match(m[1], /\.slide, \.slide\.is-peek \{ opacity: 0; transition: none; \}/);
  assert.match(m[1], /\.slide:first-child \{ opacity: 1;/);
});

test('D6: brand names break between words, never inside one', () => {
  assert.doesNotMatch(flat, /\.logo-name \{[^}]*overflow-wrap: anywhere/);
  assert.match(flat, /\.logo-name \{ overflow-wrap: break-word; \}/);
  assert.match(flat, /\.logo-btn:has\(\.logo-name\) \{ padding-inline: \.375rem; \}/);
});

test('D7: the menu top row (Close) is sticky inside the scrolling menu, on its own background', () => {
  const m = flat.match(/\.menu-top \{([^}]*)\}/);
  assert.match(m[1], /position: sticky; top: 0; z-index: 1; background: var\(--surface\);/);
  assert.match(flat, /\.menu-dialog \{[^}]*overflow-y: auto;/);
});

test('D14: filter chips are at least 48 px wide', () => {
  assert.match(flat, /\.chip \{ min-height: var\(--tap\); min-width: var\(--tap\);/);
});
