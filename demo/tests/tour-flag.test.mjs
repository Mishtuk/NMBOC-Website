// O1: the HQ flag. 50 stars in 4 USC 1 rows; on both faces the canton (u under 0.4) sits at the pole; the droop keeps
// the two faces 2 cm apart. No DOM: starXY and flagFaces are pure.
import test from 'node:test';
import assert from 'node:assert/strict';
import { starXY, flagFaces } from '../public/js/tour/buildings/hq.js';

test('starXY: 50 stars, rows of 6 and 5, inside the canton with a radius of margin', () => {
  const W = 410, H = (512 * 7) / 13, R = 15.5, s = starXY();
  assert.equal(s.length, 50);
  const rows = [...new Set(s.map((p) => p[1]))];
  assert.equal(rows.length, 9);
  rows.forEach((y, r) => assert.equal(s.filter((p) => p[1] === y).length, r % 2 ? 5 : 6));
  for (const [x, y] of s) assert.ok(x >= R && x <= W - R && y >= R && y <= H - R, `${x},${y}`);
});

test('flagFaces: canton at the pole on both faces, faces 2 cm apart', () => {
  const FX = -32.5, FZ = 22.5, FH = 9, faces = flagFaces(FX, FZ, FH);
  assert.equal(faces.length, 2);
  for (const g of faces) {
    const uv = g.attributes.uv, pos = g.attributes.position;
    let n = 0;
    for (let i = 0; i < uv.count; i++) if (uv.getX(i) < 0.4) { n++; assert.ok(Math.abs(pos.getX(i) - FX) <= 1.0, `u ${uv.getX(i)} at x ${pos.getX(i)}`); }
    assert.ok(n > 0);
  }
  const [a, b] = faces.map((g) => g.attributes.position);
  for (let i = 0; i < a.count; i++) {
    let j = -1;
    for (let k = 0; k < b.count; k++) if (Math.abs(b.getX(k) - a.getX(i)) < 1e-5 && Math.abs(b.getY(k) - a.getY(i)) < 1e-5) j = k;
    assert.ok(j >= 0);
    assert.ok(Math.abs(a.getZ(i) - b.getZ(j) - 0.02) < 1e-5);
  }
});
