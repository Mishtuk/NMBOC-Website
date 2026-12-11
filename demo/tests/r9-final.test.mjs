// r9 Final: leftovers from the r9 logs (default focal point not written, phone tour still, dead joblog rules and mono font gone).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('the centre focal point (the CSS default) is never written inline on job, news or tour slides', () => {
  for (const p of ['public/projects/ross-sunnyside-ny.html', 'public/news/tj-maxx-remodel-in-langhorne-pa.html']) assert.doesNotMatch(read(p), /--fx:50%;--fy:50%/, p);
  assert.doesNotMatch(read('public/js/tour/photos.js'), /style="\$\{focusVars/);
});

test('S12: a 780 px phone still exists for both themes and tour.css picks it at 2x', () => {
  for (const t of ['light', 'dark']) assert.ok(fs.existsSync(new URL(`../public/media/tour-first-${t}-tall-780.webp`, import.meta.url)), t);
  assert.match(read('public/css/tour.css'), /image-set\(url\(\/media\/tour-first-light-tall-780\.webp\) 2x, url\(\/media\/tour-first-light-tall\.webp\) 3x\)/);
});

test('dead code gone: .joblog table rules and the Plex Mono font', () => {
  assert.doesNotMatch(read('public/css/site.css'), /\.joblog[ .{]|\.jl-status/);
  assert.ok(!fs.existsSync(new URL('../public/fonts/ibm-plex-mono-latin-500-normal.woff2', import.meta.url)));
  assert.doesNotMatch(read('package.json'), /plex/i);
});
