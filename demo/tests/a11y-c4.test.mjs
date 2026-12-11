// C4 keyboard + screen-reader audit fixes (docs/review/r4/a11y.md): cheap guards on the source.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('request forms: the error summary takes focus, so it is not also a role=alert (one announcement)', () => {
  for (const f of ['request-service', 'request-a-bid', 'careers']) {
    const html = read(`public/${f}.html`);
    assert.match(html, /<div class="err-summary" hidden>/, f);
    assert.doesNotMatch(html, /err-summary" role="alert"/, f);
  }
});

test('tour: buttons whose label changes carry no aria-pressed (label is the state); the one toggle, Rotate (r8 G13), keeps one name', () => {
  const ui = read('public/js/tour/ui.js'), idx = read('public/js/tour/index.js');
  assert.doesNotMatch(read('public/js/tour/still.js'), /aria-pressed/);
  assert.doesNotMatch(/export const playHTML[^\n]*/.exec(ui)[0] + /[^\n]*data-act="play"[^\n]*/.exec(ui)[0], /aria-pressed/, 'Play all / Stop changes its name');
  assert.match(ui, /export const pauseHTML = \(t\) => `\$\{icon\('spin'\)\}<span>\$\{esc\(t\.rotate\)\}<\/span>`;/, 'Rotate: fixed name');
  assert.deepEqual(idx.match(/[^\n]*aria-pressed[^\n]*/g).map((l) => /ui\.pause\.setAttribute\('aria-pressed'/.test(l)), [true], 'index.js sets aria-pressed on Rotate only');
});

test('season and theme radio buttons: one Tab stop (roving tabindex), arrows move inside', () => {
  const js = read('public/js/site.js');
  assert.match(js, /b\.tabIndex = on \? 0 : -1/);
  assert.equal((js.match(/b\.tabIndex = on \? 0 : -1/g) || []).length, 2);
});

test('home care popover closes when focus moves on; 404 jump list may wrap the phone link', () => {
  assert.match(read('public/js/hero-care.js'), /addEventListener\('focusin'/);
  assert.match(read('public/css/site.css'), /\.jump a\[href\^="tel:"\] \{ white-space: normal; \}/);
});
