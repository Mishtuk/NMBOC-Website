// r6 T3: the Home hero's first paint in every mode is the blueprint drawing, made from the live model. When a model source
// changes and the drawing or the stills are not regenerated, the first paint swaps into a different look: this fails first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { heroHash } from '../tools/shoot-models.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('blueprint drawing is generated from the current model (node tools/blueprint.mjs)', () => {
  const m = /data-model="([0-9a-f]+)"/.exec(read('src/partials/blueprint-a.html'));
  assert.ok(m, 'blueprint-a.html has no data-model hash');
  assert.equal(m[1], heroHash(), 'model sources changed since the blueprint was drawn: run node tools/blueprint.mjs');
});
