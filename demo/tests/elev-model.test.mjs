// r8 G11: the footer's store drawing (src/partials/elev-a.html) is made from the live model by tools/elevation.mjs, like the Home
// hero's drawing. When a model source changes and the drawing is not regenerated, this fails first (as tests/hero-model.test.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { heroHash } from '../tools/shoot-models.mjs';

const svg = readFileSync(new URL('../src/partials/elev-a.html', import.meta.url), 'utf8');

test('footer elevation is generated from the current model (node tools/elevation.mjs)', () => {
  const m = /data-model="([0-9a-f]+)"/.exec(svg);
  assert.ok(m, 'elev-a.html has no data-model hash');
  assert.equal(m[1], heroHash(), 'model sources changed since the elevation was drawn: run node tools/elevation.mjs');
});

test('footer elevation: one small still drawing, hidden from assistive tech, no lettering', () => {
  assert.ok(svg.length <= 5000, `elev-a.html is ${svg.length} bytes (a page may grow by 5 KB at most)`);
  assert.match(svg, /^<svg class="elev" [^>]*viewBox="0 296 2400 222" preserveAspectRatio="xMidYMax slice"[^>]*aria-hidden="true">/);
  assert.doesNotMatch(svg, /<(text|tspan|image|use|style|script|animate|set)\b|animation|href=/i, 'lines only: no lettering, marks, motion or requests');
  const classes = [...svg.matchAll(/<path class="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(classes.length >= 3 && classes.every((c) => /^el-(c|[0-3])$/.test(c)), `path classes: ${classes.join(', ')}`);
  assert.equal(svg.match(/<path /g).length, (svg.match(/<[a-z]/g) || []).length - 1, 'nothing in the svg but paths');
});
