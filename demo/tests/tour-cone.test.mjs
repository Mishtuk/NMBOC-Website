// O10: the HQ Christmas light cone hangs below the flag. Every strand stays 0.15 m or more from both flag faces
// (segment sampled every 2 mm against each flag triangle). No DOM: coneStrands and flagFaces are pure.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { coneStrands, flagFaces } from '../public/js/tour/buildings/hq.js';

test('coneStrands: 16-20 strands, stakes about 3 m out, apex under the flag', () => {
  const FX = 0.5, FZ = 52.4, FH = 10.86, s = coneStrands(FX, FZ, FH);
  assert.ok(s.length >= 16 && s.length <= 20);
  for (const [a, e] of s) {
    assert.ok(a[1] < FH - 1.35, 'apex below the flag lower edge');
    assert.ok(Math.abs(Math.hypot(e[0] - FX, e[2] - FZ) - 3) < 0.3, 'stake about 3 m out');
  }
});

test('coneStrands: every strand 0.15 m or more from the flag', () => {
  const FX = 0.5, FZ = 52.4, FH = 10.86, tris = [];
  for (const g of flagFaces(FX, FZ, FH)) {
    const p = g.attributes.position, idx = g.index ? g.index.array : [...Array(p.count).keys()];
    for (let i = 0; i < idx.length; i += 3) tris.push(new THREE.Triangle(...[0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, idx[i + k]))));
  }
  const q = new THREE.Vector3(), c = new THREE.Vector3();
  let min = Infinity;
  for (const [a, e] of coneStrands(FX, FZ, FH)) {
    const n = Math.ceil(Math.hypot(e[0] - a[0], e[1] - a[1], e[2] - a[2]) / 0.002);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      q.set(a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t, a[2] + (e[2] - a[2]) * t);
      if (q.y < FH - 2.2) break;   // the flag's lowest point is FH - 1.45: lower samples are far away
      for (const tr of tris) min = Math.min(min, tr.closestPointToPoint(q, c).distanceTo(q));
    }
  }
  assert.ok(min >= 0.15, `min ${min.toFixed(3)} m`);
});
