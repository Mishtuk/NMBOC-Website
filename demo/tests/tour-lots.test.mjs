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
