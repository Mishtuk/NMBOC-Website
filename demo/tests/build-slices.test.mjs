// D103: the geometry build of A-D and Builder.finish are sliced (buildG / finishG, stepped by Stage.warm). The merged geometry
// must stay byte-identical to the one-task build: every group in order, its mat/from/to and its position/normal/color/uv/index
// arrays hashed per case. EXPECT holds the values recorded at HEAD 55d10a9 before any edit (HASH_RECORD=1 prints fresh ones).
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { Builder } from '../public/js/tour/kit.js';
import { drain } from '../public/js/tour/real.js';
import * as A from '../public/js/tour/buildings/anchor.js';
import * as B from '../public/js/tour/buildings/inline.js';
import * as C from '../public/js/tour/buildings/pad.js';
import * as D from '../public/js/tour/buildings/hq.js';
import * as E from '../public/js/tour/buildings/sunnyside.js';
import * as F from '../public/js/tour/buildings/oceancity.js';
import * as G from '../public/js/tour/buildings/statenisland.js';

const EXPECT = {
  'A photo=true fine=true': 'dfa6bb54c1e9a795',
  'A photo=true fine=false': '8abbe914b595eb0a',
  'A photo=false fine=true': 'c15e99fc9d019746',
  'A photo=false fine=false': '46669100e3b7d6da',
  'B photo=true fine=true': '0dba164faf79fb61',
  'B photo=true fine=false': 'da997c6e6d5b858f',
  'B photo=false fine=true': '8a6b25613e9c9335',
  'B photo=false fine=false': '94ab64747364e8a0',
  'C photo=true fine=true': '163d3e493e641bb5',
  'C photo=true fine=false': '77d9ffe62606cc47',
  'C photo=false fine=true': 'a711303491a99d7d',
  'C photo=false fine=false': 'f7b82cca0113ef09',
  'D photo=true fine=true': '850f5428ed329099',
  'D photo=true fine=false': 'a9a73bdafba773ee',
  'D photo=false fine=true': '850f5428ed329099',
  'D photo=false fine=false': 'a9a73bdafba773ee',
  'E photo=true fine=true': 'e43d9dbecac1980c',
  'E photo=true fine=false': 'd5ce2904b99ba939',
  'E photo=false fine=true': 'e43d9dbecac1980c',
  'E photo=false fine=false': 'd5ce2904b99ba939',
  'F photo=true fine=true': '0abb3d388123cb6e',
  'F photo=true fine=false': 'e8edd3df85206960',
  'F photo=false fine=true': '0abb3d388123cb6e',
  'F photo=false fine=false': 'e8edd3df85206960',
  'G photo=true fine=true': '692a79b093b4a888',
  'G photo=true fine=false': 'abd9a817359fc49a',
  'G photo=false fine=true': '692a79b093b4a888',
  'G photo=false fine=false': 'abd9a817359fc49a',
};

function hash(res) {
  const h = createHash('sha256');
  for (const g of res.groups) {
    h.update(`|${g.mat}|${g.from}|${g.to}|`);
    const geo = g.mesh.geometry;
    for (const k of ['position', 'normal', 'color', 'uv']) {
      const a = geo.attributes[k];
      h.update(k);
      if (a) h.update(new Uint8Array(a.array.buffer, a.array.byteOffset, a.array.byteLength));
    }
    if (geo.index) h.update(new Uint8Array(geo.index.array.buffer, geo.index.array.byteOffset, geo.index.array.byteLength));
  }
  return h.digest('hex').slice(0, 16);
}

const mods = { A, B, C, D, E, F, G };   // E-G recorded at HEAD 3a28782 (3D round, order 2)
const got = {};
for (const [id, mod] of Object.entries(mods)) for (const photo of [true, false]) for (const fine of [true, false]) {
  const name = `${id} photo=${photo} fine=${fine}`;
  test(`${name}: merged geometry identical to HEAD`, () => {
    const b = new Builder();
    b.fine = fine; b.photo = photo;
    mod.build(b);
    got[name] = hash(drain(Builder.prototype.finishG.call(b)));   // D's own finishG adds a logo mesh (needs a DOM canvas); the merge it wraps is this one
    if (process.env.HASH_RECORD) console.log(`  '${name}': '${got[name]}',`);
    else assert.equal(got[name], EXPECT[name]);
  });
}

// Stage.warm can slice two buildings at once (a rapid switch): A's and B's steps interleaved must still build each exactly.
test('A and B built step by step, interleaved, match their one-task builds', () => {
  const gen = (mod) => { const b = new Builder(); b.photo = true; return (function* () { yield* mod.buildG(b); return yield* b.finishG(); })(); };
  const ga = gen(A), gb = gen(B);
  let ra, rb;
  while (!ra || !rb) { if (!ra) { const r = ga.next(); if (r.done) ra = r.value; } if (!rb) { const r = gb.next(); if (r.done) rb = r.value; } }
  assert.equal(hash(ra), EXPECT['A photo=true fine=true']);
  assert.equal(hash(rb), EXPECT['B photo=true fine=true']);
});

// D104: hq.js's finish wrapper hangs the logo decals and the christmas decorations on the r_white group. Run the way Stage.warm
// runs it (buildG, then the instance's finishG), with a stub DOM, and hash every mesh and line it adds (recorded at HEAD 438614b).
const hashObj = (root) => {
  const h = createHash('sha256');
  root.traverse((o) => {
    if (!o.geometry) return;
    h.update(`|${o.type}|${JSON.stringify(o.userData)}|`);
    for (const k of ['position', 'normal', 'color', 'uv']) {
      const a = o.geometry.attributes[k];
      h.update(k);
      if (a) h.update(new Uint8Array(a.array.buffer, a.array.byteOffset, a.array.byteLength));
    }
    if (o.geometry.index) h.update(new Uint8Array(o.geometry.index.array.buffer, o.geometry.index.array.byteOffset, o.geometry.index.array.byteLength));
  });
  return h.digest('hex').slice(0, 16);
};
// O3 (PF-P2): the Christmas decorations are built by christmasG only in the season (on load in it, or by Stage.growSeason on the first
// switch into it). D's non-season hash (b658564177655199) differs from O1's (8a977309245e7fa1) only because the Christmas child is
// absent: 8a977... is the same host with the decorations in, and the decorations' own hash (2ea91318c67be3f1, recorded from the old
// christmas() at HEAD 9196972 before the edit) is unchanged by the generator.
// O4 re-recorded all three once: the pole (and so the flag and the decorations round it) moved to the front-lawn plaza (d20a2376 host,
// 6d16cf35 host with the decorations, fdc9322b decorations).
// O6 re-recorded the four D build hashes only: the HQ's coping, sills and caps moved to their own key r_copW (group names are
// hashed; positions unchanged). The host and decoration hashes did not move.
// O7 re-recorded the four D build hashes only: the arches at 3.5 x 3.3 m with a new door set, the wing arches and their walks at
// x +-26.6, the arch glow moved to the dark-theme lamp. The host and decoration hashes did not move.
// O10 re-recorded the decoration hashes only (9699bfba decorations, 8d115d6c host with them): the light cone's thick strands and round
// warm bulbs, no star. The D build hashes did not move.
// O11 re-recorded the decoration hashes only (b6379c70 decorations, e1f84299 host with them): the holiday display rebuilt from the
// owner photos (lofted reindeer, sleigh and standing Santa, reins as lofted tubes, no line wire). The D build hashes did not move.
// O12 re-recorded all of D's once: the rear dock wall (docks, doors, louvres, packs, sign moved to the middle docks: host d1253eba),
// fleet, courtyard walks, the gable's outline, heights, windows and a second portico, the site placements; the wreath follows the
// south portico to the new gable face (decorations 166a0eeb, host with them d95849ee).
// O13 re-recorded the four D build hashes only (850f5428 / a9a73bda): the context round the site (the neighbour across the south street,
// the east and west neighbours, north and west roads, pole lines, the pine cluster moved north-west, the annex trimmed, three lump trees,
// the far ring hazed). The host and decoration hashes did not move.
const buildD = (season) => {
  globalThis.document ??= { documentElement: { dataset: {} }, createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {} }) }) };
  globalThis.Image ??= class {};
  document.documentElement.dataset.season = season;
  const b = new Builder(); b.photo = true; b.fine = true;
  const res = drain((function* () { yield* D.buildG(b); return yield* b.finishG(); })());
  document.documentElement.dataset.season = '';
  assert.equal(hash(res), EXPECT['D photo=true fine=true']);
  const host = res.groups.find((g) => g.mat === 'r_white');
  return { host: host.mesh, slot: host.mesh.children.find((o) => o.userData.seasons) };
};
test('D finish wrapper, outside the season: logo decals only, an empty Christmas slot with its build hook', () => {
  const { host, slot } = buildD('');
  assert.deepEqual(slot.userData.seasons, ['christmas']);
  assert.equal(slot.visible, false);
  assert.equal(slot.children.length, 0);
  assert.equal(typeof slot.userData.build, 'function');
  assert.equal(hashObj(host), 'd1253eba2f6f2499');
});
test('D finish wrapper, loaded in the season: decorations built in the slot, identical to the old christmas()', () => {
  const { host, slot } = buildD('christmas');
  assert.equal(slot.visible, true);
  assert.equal(slot.userData.build ?? null, null);
  assert.equal(hashObj(slot), '166a0eeb6fe33861');
  assert.equal(hashObj(host), 'd95849eea1233ab5');   // O4: the pole and flag at the plaza; plus the decorations (O10: the light cone; O11: the display)
});
test('D Christmas hook (Stage.growSeason): the group it returns hashes like the old christmas(), built in several steps', () => {
  const { slot } = buildD('');
  const it = slot.userData.build();
  let r, steps = 0;
  while (!(r = it.next()).done) steps++;
  assert.ok(steps >= 8, 'a yield per figure group: ' + steps);
  slot.add(r.value);
  assert.equal(hashObj(slot), '166a0eeb6fe33861');
});
// O11: the holiday display along the lawn's street edge west of the plaza (x < -4.3): every piece between z 53.0 and 55.1 (1 m or
// more inside the curb at 56.1), at most 12k triangles, and the lead 1.5-1.6x as tall as a white.
test('D Christmas display: on the lawn edge inside the curb, within 12k triangles, the lead 1.5-1.6x a white', () => {
  const p = buildD('christmas').slot.children[0].children[0].geometry.attributes.position;
  let tris = 0, z0 = Infinity, z1 = -Infinity, lead = 0, white = 0;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (x >= -4.3) continue;
    if (i % 3 === 0) tris++;
    z0 = Math.min(z0, z); z1 = Math.max(z1, z);
    if (x > -7.1) lead = Math.max(lead, y); else if (x > -9.5 && x < -8.2) white = Math.max(white, y);
  }
  assert.ok(z0 >= 53 && z1 <= 55.1, `z ${z0} to ${z1}`);
  assert.ok(tris <= 12000, 'triangles ' + tris);
  assert.ok(lead / white >= 1.5 && lead / white <= 1.6, 'lead / white ' + lead / white);
});
