// N10 tour on phones (docs/review/r4/tour-phone.md): cheap guards on the source.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('tour canvas: touch-action pan-y is set after OrbitControls (it sets none inline, which trapped page scrolling)', () => {
  const js = read('public/js/tour/index.js');
  const ctl = js.indexOf('new Stage(');
  assert.ok(ctl > 0);
  assert.ok(js.indexOf("ui.canvas.style.touchAction = 'pan-y'") > ctl);
});

test('walk pad under 1100px sits on the stage, not under the toolbar', () => {
  assert.match(read('public/css/still.css'), /@media \(max-width: 1099px\) \{\s*\.tour-stagebox > \.tour-stage \{ grid-area: 1 \/ 1; \}\s*\.tour-stagebox > \.tour-pad[^}]*grid-area: 1 \/ 1/);
});
