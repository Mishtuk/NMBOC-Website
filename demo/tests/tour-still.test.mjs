// r6 T4: /tour.html's first paint is a still of the live model (tour-first-*.webp, r6 T3b). When the tour's model, rig, layout or
// colours change and the stills are not reshot, the first paint swaps into a different look: this fails first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { tourHash } from '../tools/shoot-models.mjs';

test('tour loading stills are shot from the current tour sources (node tools/shoot-models.mjs <base> tour)', () => {
  const j = JSON.parse(readFileSync(new URL('../tools/tour-stills.json', import.meta.url), 'utf8'));
  assert.equal(j.hash, tourHash(), 'tour sources or --tour-* colours changed since the stills: reshoot them');
  for (const t of ['light', 'dark']) for (const k of ['wide', 'tall']) assert.ok(existsSync(new URL(`../public/media/tour-first-${t}-${k}.webp`, import.meta.url)), `tour-first-${t}-${k}.webp missing`);
});
