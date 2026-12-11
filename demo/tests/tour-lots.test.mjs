// Parking lots and the phase-7 care visit (docs/research/parking-lots.md): the van ends in a free stall, never on a car,
// and the handyman ends inside the store.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Builder } from '../public/js/tour/kit.js';
import * as anchor from '../public/js/tour/buildings/anchor.js';
import * as inline from '../public/js/tour/buildings/inline.js';
import * as pad from '../public/js/tour/buildings/pad.js';

for (const [name, mod, storeFront] of [['anchor', anchor, 0], ['inline', inline, 0], ['pad', pad, 5]]) {
  test(`${name}: the care van parks in a free stall and the handyman walks into the store`, () => {
    const b = new Builder();
    mod.build(b);
    const { van, man } = b.paths;
    const [vx, vz] = van.at(-1);
    const cars = b.pads.filter((p) => p.w === 2.1 && p.d === 4.6);   // one contact pad per parked car
    assert.ok(cars.length > 5);
    for (const c of cars) assert.ok(Math.hypot(c.x - vx, c.z - vz) > 2.5, `a car at ${c.x}, ${c.z} sits in the van's stall`);
    assert.ok(man.at(-1)[1] < storeFront, 'ends inside, behind the storefront');
    assert.ok(Math.hypot(man[0][0] - vx, man[0][1] - vz) < 3, 'starts at the van');
  });
}

test('anchor: small screens leave out the sub-pixel detail, car paints ride as vertex colours on one mesh', () => {
  const count = (fine) => { const b = new Builder(); b.fine = fine; anchor.build(b); return [...b.groups.values()].reduce((n, g) => n + g.geos.length, 0); };
  assert.ok(count(false) < count(true) * 0.75, 'phones get far fewer pieces');
  const b = new Builder();
  anchor.build(b);
  const cars = [...b.groups.values()].filter((g) => g.mat === 'car' && !g.move);   // r9 M2: the service SUV drives in, so its body is a mesh of its own
  assert.equal(cars.length, 1, 'every parked car body in one group');
  assert.equal([...b.groups.values()].filter((g) => g.mat === 'car' && g.move === 'van').length, 1, 'the service SUV: one black body');
  assert.ok(b.logo && b.logo.w > 0.5, 'the NMBOC mark for its front doors');
  assert.ok(cars[0].vc && cars[0].geos.every((g) => g.attributes.color), 'each piece carries its paint');
});
