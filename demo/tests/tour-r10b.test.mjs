// Round 10b (owner: "trees in the street ... trees on the sidewalk ... get rid of those trees", "underneath banners, where the main entrance
// of stores are, illuminate it").
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (f) => fs.readFileSync(new URL(`../public/js/tour/buildings/${f}.js`, import.meta.url), 'utf8');

test('r10b: every model lights its main entrance with the one shared, still, shadowless glow', () => {
  for (const f of ['anchor', 'inline', 'pad', 'hq', 'sunnyside', 'oceancity', 'statenisland']) assert.match(read(f), /entryGlow\(b, /, `${f}: entrance light`);
  const hq = read('hq');
  assert.match(hq, /r_glow: \(\) => \{ const m = new THREE\.MeshBasicMaterial\(\{[^}]*depthWrite: false[^}]*blending: THREE\.AdditiveBlending/, 'unlit additive overlay: no light, no shadow');
  for (const f of ['anchor', 'inline', 'pad']) assert.ok(!/entryGlow\(b, [1-5],/.test(read(f)), `${f}: the fit-out's own entrance is lit from opening day only`);
  assert.ok(!/PointLight|SpotLight/.test(hq + read('retail')), 'no extra lights');
});

test('r10b: no tree stands on a storefront walk or a street sidewalk', () => {
  for (const f of ['sunnyside', 'oceancity']) assert.ok(!/b\.tree\(/.test(read(f)), `${f}: no street trees in the sidewalk`);
  assert.ok(!/b\.tree\(\{ p: 6 \}, x, 3\.6,/.test(read('anchor')), 'anchor: none on the storefront walk (z 0 to 5)');
  assert.ok(!/b\.tree\(\{ p \}, x, 1\.25,/.test(read('statenisland')), 'staten island: shrubs, not trees, in the walk beds');
  assert.match(hq(), /bigTree\(-43, 14, 6\.5\);( yield;)? bigTree\(-20\.7, 20\.5, 6,/, 'hq: shade trees on the lawns, at the roof line');
  function hq() { return read('hq'); }
});
