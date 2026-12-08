// r6 t1b: /tour.html carries the picker, stepper and control row in its markup (no pop-in when the script runs).
// The pieces come from ui.js (staticTourUI via [[tourui]]), the same builders the script uses: names and counts follow tour.json.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { staticTourUI } from '../public/js/tour/ui.js';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const data = JSON.parse(read('../public/data/tour.json'));
const html = read('../public/tour.html');

test('built tour.html has the static picker, stepper, tools and Previous/Next, inert, with the default view marked', () => {
  // tools/nobr.mjs wraps phrases in the built page, so the built page is checked by its anchors, not byte for byte
  for (const a of ['<meta name="tour-buildings"', '<fieldset class="tour-buildings" inert>', '<div inert aria-hidden="true" class="tour-band"', 'class="tour tour-pre" inert aria-hidden="true"', 'name="tour0-p" value="6" checked']) assert.ok(html.includes(a), `${a} is not in public/tour.html: node tools/build.mjs`);
  assert.match(html, /name="tour0-b" value="A"[^>]*checked/);
  assert.ok(html.indexOf('data-slot="picker"><fieldset') > 0 && html.indexOf('/js/tour/first.js') < html.indexOf('</head>'), 'picker in its slot, first.js in <head>');
  const picker = staticTourUI(data, 'picker');
  assert.match(picker, /<fieldset class="tour-buildings" inert>/);
  assert.equal(picker.match(/<input type="radio"/g).length, data.ui.pickerOrder.length);
  assert.equal(picker.match(/ checked>/g).length, 1);
  const band = staticTourUI(data, 'band');
  assert.equal(band.match(/<input type="radio"/g).length, data.phases.length);
  assert.match(band, /value="6" checked>/);
  assert.equal(band.match(/data-done/g).length, 5);
  assert.match(staticTourUI(data, 'row'), /class="tour tour-pre" inert aria-hidden="true"/);
});

test('real-job models (E, F, G) are named by the meta tag first.js reads; HQ and jobs have no phases', () => {
  const m = JSON.parse(staticTourUI(data, 'meta').match(/content="([^"]*)"/)[1].replace(/&quot;/g, '"'));
  assert.deepEqual(Object.keys(m.real).sort(), ['E', 'F', 'G']);
  assert.ok(m.asBuilt.includes('D') && m.asBuilt.includes('G') && !m.asBuilt.includes('A'));
});
