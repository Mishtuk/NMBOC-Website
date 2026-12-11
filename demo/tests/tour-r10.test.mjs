// Round 10 (owner: the models "look misplaced": "placed on a concrete circle ... should be a seamless map with a road leading into it").
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (f) => fs.readFileSync(new URL(`../public/js/tour/${f}`, import.meta.url), 'utf8');

test('r10: no ring under any site, and every site has a street that runs to the horizon', () => {
  for (const f of ['anchor', 'inline', 'pad', 'hq', 'sunnyside', 'oceancity', 'statenisland', 'retail'])
    assert.ok(!/RingGeometry|roadRing\(/.test(read(`buildings/${f}.js`)), `${f}: no ground ring, no closed road round the parcel`);
  for (const f of ['anchor', 'inline', 'pad']) assert.match(read(`buildings/${f}.js`), /farContext\(b, [^;]*streets\(b, \{ z0: /, `${f}: on a street corner, with drives into the lot`);
  const retail = read('buildings/retail.js');
  assert.match(retail, /export function streets\(b, \{ z0, x0, w = 11, drives = \[\], lanes = \[\] \}\) \{\s*const E = 700,/, 'streets end where the ground plane and the fog do (700 m)');
  assert.match(read('stage.js'), /new THREE\.PlaneGeometry\(1400, 1400\), this\.groundMat/, 'ground plane: 700 m each way');
  assert.match(retail, /export const FOG = \[150, 700\]/, 'fog closes at the ground plane edge');
  for (const [f, re] of [['hq', /slab\('r_asphR', -700, RZ0, 700, RZ1\)/], ['statenisland', /b\.box\(o\('r_asphR', S\), 1400, 0\.04, 11,/], ['oceancity', /b\.box\(o\('r_asphR', S\), 1400, 0\.04, 10,/], ['sunnyside', /for \(const z of ZS\) b\.box\(o\('r_asphR', S\), 1400,/]])
    assert.match(read(`buildings/${f}.js`), re, `${f}: its street runs to the horizon`);
});
