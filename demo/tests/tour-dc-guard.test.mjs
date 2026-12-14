// CC-M2: static draw-call guard. Every kept group is about one draw call, so a model's count of groups shown at phase 7 (without
// season-only groups) must stay within its recorded value + 2, and D's Christmas decorations (the draw objects of the season group)
// likewise. Counted after finishG, recorded at HEAD 3a28782 (3D round, order 2), 'photo = true, fine = true' as the real tour builds.
// Later orders may lower a value, never raise past baseline + 2. A also at phase 4, the pose the bench times (bench Tour dc 97 =
// 113 renderer calls there; the bench cap of 103 is about 120 renderer calls, so the +2 allowance sits inside it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Builder } from '../public/js/tour/kit.js';
import { drain } from '../public/js/tour/real.js';
import { shownIn } from '../public/js/tour/transition.js';
import * as A from '../public/js/tour/buildings/anchor.js';
import * as B from '../public/js/tour/buildings/inline.js';
import * as C from '../public/js/tour/buildings/pad.js';
import * as D from '../public/js/tour/buildings/hq.js';
import * as E from '../public/js/tour/buildings/sunnyside.js';
import * as F from '../public/js/tour/buildings/oceancity.js';
import * as G from '../public/js/tour/buildings/statenisland.js';

const SLACK = 2;
// [groups, material keys]: a new material key (a possible new shader program) is allowed no slack, a group two.
const BASE = { A: [115, 51], 'A p4': [103, 58], B: [96, 49], C: [90, 47], D: [90, 60], E: [58, 54], F: [60, 55], G: [54, 52], 'D christmas': [3, 0] };
// E keys 51 -> 52: ruling C29 grants E only its own maroon band key r_maroon (plain, no new program); the head band reuses r_trim.
// E keys 52 -> 54: ruling C30 puts the main road's lane marks in the baked paint ('stripe', +1 key) and a double yellow on r_yel2 (+1).
// The orange window poster (r_posterO) is kept in run 1, as in the job photo.
// F keys 54 -> 55: ruling C35 grants F its own plain banquette key r_banq (no new program); the rest recolours F's own keys.
const PHASE = { 'A p4': 4 };

globalThis.document ??= { documentElement: { dataset: {} }, createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {} }) }) };   // D's finish hangs a logo canvas
globalThis.Image ??= class {};

function count(mod, phase, xmas) {
  const b = new Builder(); b.photo = true; b.fine = true;
  const res = drain((function* () { if (mod.buildG) yield* mod.buildG(b); else mod.build(b); return yield* b.finishG(); })());
  if (xmas) return [res.groups.find((g) => g.mat === 'r_white').mesh.children.find((o) => o.userData.seasons).children.length, 0];
  const gs = res.groups.filter((g) => shownIn(g, phase, 'orbit') && !g.seasons);
  return [gs.length, new Set(gs.map((g) => g.mat)).size];
}

for (const [name, [base, keys]] of Object.entries(BASE)) {
  test(`${name}: groups at most baseline ${base} + ${SLACK}, material keys at most ${keys}`, () => {
    const [n, k] = count({ A, B, C, D, E, F, G }[name[0]], PHASE[name] || 7, name === 'D christmas');
    if (process.env.HASH_RECORD) console.log(`  ${name}: ${n} groups, ${k} keys`);
    else { assert.ok(n <= base + SLACK, `${name} has ${n} groups, allowance ${base + SLACK}`); assert.ok(k <= keys, `${name} has ${k} material keys, recorded ${keys}`); }
  });
}
