// Shared site pieces: seeded random, parking bays (stalls, islands, parked cars), light poles.
// Lot rules from docs/research/parking-lots.md: 2.75 x 5.5 m stalls in head-to-head rows, aisles parallel to the
// storefront, curbed islands at every row end and between runs, poles on the islands between head-to-head rows, trees in
// end caps and the perimeter (never under a pole), cars centred nose-in, fuller near the door.

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const STALL = 2.75, DEPTH = 5.5;
const ISLAND = 2.75;   // one stall wide

/** A parking bay along x between end caps at x0 and x1 (island centres), head line at z = zc. rows: 'both' (head to head),
 *  'n' (one row on +z) or 's' (one row on -z). islands: interior island centres. Paint and the stall runs come in phase p
 *  (runP: a phase per stall run instead, e.g. [0, 6]: the neighbours' run is already striped, the store's own comes with opening day);
 *  the curbed islands are part of the lot (phase isl). Returns { slots, islands }: slots [{ x, z, ry, row, run }] where a
 *  car sits centred and nose-in (row -1 / +1, run = stall run index); islands [{ x, z, end }]. */
export function bay(b, p, isl, x0, x1, zc, { rows = 'both', islands = [], ada = 0, adaAt = x0, runP } = {}) {
  const curb = { p: isl, m: 'concrete', s: false, e: false };
  const sides = rows === 'both' ? [-1, 1] : rows === 'n' ? [1] : [-1];
  const zl = rows === 'n' ? zc : zc - DEPTH, zh = rows === 's' ? zc : zc + DEPTH;
  const stops = [x0, ...islands, x1];
  const slots = [], isles = [];
  stops.forEach((x, i) => {
    isles.push({ x, z: (zl + zh) / 2, end: i === 0 || i === stops.length - 1 });
    b.box(curb, ISLAND - 0.5, 0.15, zh - zl - 0.6, x, 0, (zl + zh) / 2);
    // planted (r9 M12): the lawn's own textured grass inside the kerb ring (was one flat bright-green slab); it takes the ground colour token with the lawn
    if (b.remap) b.box({ p: isl, m: 'r_grass', e: false, s: false }, ISLAND - 1.1, 0.18, zh - zl - 1.2, x, 0, (zl + zh) / 2);
  });
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i] + ISLAND / 2, c = stops[i + 1] - ISLAND / 2;
    const n = Math.floor((c - a) / STALL + 1e-6);
    const s0 = (a + c) / 2 - (n * STALL) / 2, paint = { p: runP ? runP[i] : p, m: 'stripe' };
    for (let k = 0; k <= n; k++) b.box(paint, 0.1, 0.01, zh - zl - 0.4, s0 + k * STALL, 0.04, (zl + zh) / 2);   // stall lines
    if (rows === 'both') b.box(paint, n * STALL, 0.01, 0.1, (a + c) / 2, 0.04, zc);   // head line between the rows
    for (let k = 0; k < n; k++) for (const sd of sides) {
      const x = s0 + (k + 0.5) * STALL;
      slots.push({ x, z: zc + sd * 2.65, ry: sd > 0 ? Math.PI : 0, row: sd, run: i });   // nose 0.45 m short of the head
    }
  }
  // accessible stalls: `ada` pairs in the -z row nearest the door (x = adaAt), each pair sharing a hatched access aisle
  const near = slots.filter((s) => s.row === sides[0]).sort((u, v) => Math.abs(u.x - adaAt) - Math.abs(v.x - adaAt));
  for (let j = 0; j < ada; j++) {
    const hatch = near[j * 3 + 1];
    if (!hatch) break;
    hatch.taken = true;
    for (let h = -1; h <= 1; h += 0.5) b.box({ p: runP ? runP[hatch.run] : p, m: 'stripe' }, 0.08, 0.01, 1.8, hatch.x + h * 0.9, 0.04, zc + sides[0] * 2.75, Math.PI / 4);
  }
  return { slots, islands: isles };
}

/** Park cars in slots: share full by each slot's distance from the door (near 80 %, far 15 %). seed: rng.
 *  door [x, z]; near / far: distances (m) for those shares. Body colours by real paint shares. */
const KINDS = ['sedan', 'sedan2', 'suv', 'csuv', 'xsuv'];   // two sedan and three crossover shapes (kit.carReal)
const RKINDS = ['sedan3', 'sedan3b', 'suv', 'csuv', 'xsuv'];   // retail lots: two notchback sedans and three crossovers
export function* parkG(b, p, r, slots, door, near = 12, far = 60, lod = 40, lod2 = Infinity) {   // beyond lod m: far model; beyond lod2: the aerial-only model
  const real = !!b.remap;   // realistic build: lofted cars, real-world paint, far cars (beyond lod metres of the door) in the cheap model
  // US paint shares (white ~25 %, grey and silver ~30 %, black ~20 %, blue and red ~10 % each), tuned to the palette in theme.js
  const bodies = real ? [...Array(6).fill('rBlack'), ...Array(5).fill('rGrey'), ...Array(4).fill('rWhite'), ...Array(3).fill('rSilver'), ...Array(2).fill('rRed'), 'rNavy', 'rSlate'] : ['wall', 'wall', 'wall', 'wall', 'wall', 'carSilver', 'carSilver', 'carSilver', 'carSilver', 'carSilver', 'carSilver',
    'carDark', 'carDark', 'carDark', 'carDark', 'carBlue', 'carBlue', 'carRed', 'carRed'];
  for (const s of slots) {
    if (s.taken) continue;
    const d = Math.hypot(s.x - door[0], s.z - door[1]);
    const k = Math.min(1, Math.max(0, (d - near) / (far - near)));
    if (r() > 0.8 - 0.65 * k) continue;
    if (real) {
      const a = [s.x + (r() - 0.5) * 0.5, s.z + (r() - 0.5) * 0.5, s.ry + (r() - 0.5) * 0.087, bodies[Math.floor(r() * bodies.length)], RKINDS[Math.floor(r() * KINDS.length)]];   // yaw +-2.5 deg, offset +-0.25 m
      if (d > lod2 + 4 && !b.near(a[0], a[1], 34) && Math.abs(Math.sin(s.x * 3.7 + s.z * 1.9) * 99) % 1 < 0.5) continue;   // aerial-only cars well past the lot's edge: thin them (budget), after the draws so the others do not move
      b.car({ p, a: 'drop' }, ...a, d > lod2 ? 2 : d > lod ? 1 : 0);
    }
    else b.car({ p, a: 'drop' }, s.x, s.z, s.ry, bodies[Math.floor(r() * bodies.length)]);
    yield;   // a step per car (Stage.warm slices the build)
  }
}

/** r9 M13: the open stores next door have customers in every phase. Parks `n` cars (far model, phase 0) in `slots`, nearest `door` first
 *  with a few gaps, and marks those stalls taken so opening day's cars park round them. */
export function* regularsG(b, r, slots, door, n) {
  const near = slots.filter((s) => !s.taken).sort((u, v) => Math.hypot(u.x - door[0], u.z - door[1]) - Math.hypot(v.x - door[0], v.z - door[1]));
  const bodies = ['rWhite', 'rGrey', 'rBlack'];   // three paints: each paint and phase range is one more draw call
  for (let i = 0; i < near.length && n > 0; i++) {
    if (r() < 0.45) continue;
    const s = near[i]; s.taken = true; n--;
    b.car({ p: 0, a: 'drop' }, s.x + (r() - 0.5) * 0.4, s.z + (r() - 0.5) * 0.4, s.ry + (r() - 0.5) * 0.08, bodies[Math.floor(r() * bodies.length)], RKINDS[Math.floor(r() * RKINDS.length)], 1);
    yield;
  }
}

/** Keep the stall at (x, z) free (the care visit's SUV parks there). */
export function reserve(slots, x, z) {
  const s = slots.find((q) => Math.abs(q.x - x) < 0.2 && Math.abs(q.z - z) < 0.3);
  if (!s) throw new Error(`no stall at ${x}, ${z}`);
  s.taken = true;
}

export function lightPole(b, p, x, z, h = 9) {
  if (b.retail) {   // dark bronze tapered pole on a concrete pedestal, two flat heads on arms
    b.cyl({ p, m: 'r_frame', e: false }, 0.1, h - 0.6, x, 0.6, z, 'y', 8, 0.07);   // r9 M29: 0.2 m at the base (was 0.34 m: a black column)
    b.box({ p, m: 'r_cast', e: false }, 0.75, 0.6, 0.75, x, 0, z);
    for (const sd of [-1, 1]) {
      b.box({ p, m: 'r_frame', e: false, s: false }, 1.0, 0.14, 0.42, x + sd * 0.6, h - 0.12, z);
      b.box({ p, m: 'r_lamp', e: false, s: false }, 0.9, 0.03, 0.36, x + sd * 0.6, h - 0.16, z);
    }
    return;
  }
  b.cyl({ p, m: 'steel', e: false }, 0.12, h, x, 0, z, 'y', 6);
  b.box({ p, m: 'concrete', e: false }, 0.7, 0.6, 0.7, x, 0, z);
  b.box({ p, m: 'light', e: false, s: false }, 1.4, 0.22, 0.55, x, h, z);
}
