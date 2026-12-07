// r6 T3: the Home hero's first paint (blueprint drawing, tap-mode stills) is made from the live model. When a model source
// changes and the drawing or the stills are not regenerated, the first paint swaps into a different look: this fails first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { heroHash } from '../tools/shoot-models.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('blueprint drawing is generated from the current model (node tools/blueprint.mjs)', () => {
  const m = /data-model="([0-9a-f]+)"/.exec(read('src/partials/blueprint-a.html'));
  assert.ok(m, 'blueprint-a.html has no data-model hash');
  assert.equal(m[1], heroHash(), 'model sources changed since the blueprint was drawn: run node tools/blueprint.mjs');
});

test('tap-mode stills are shot from the current model and palette (node tools/shoot-models.mjs <base> hero)', () => {
  assert.equal(JSON.parse(read('tools/hero-stills.json')).hash, heroHash(true), 'model or --tour-* colours changed since the stills: reshoot them');
  for (const n of ['model-a-6', 'model-a-6-dark']) for (const w of [480, 960, 1600]) assert.ok(existsSync(new URL(`../public/media/${n}-${w}.webp`, import.meta.url)), `${n}-${w}.webp missing`);
});
