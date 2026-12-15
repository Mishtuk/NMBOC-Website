// Realistic-look helpers for the tour (first user: the Ivyland HQ, hq.js; the standard for the other buildings).
// Everything is drawn in code: no image files, no map imagery. 1 unit = 1 metre.
//  - procedural canvas textures (split-face block, ribbed metal, fieldstone, concrete with joints, asphalt, dormant lawn,
//    roof membrane, sectional door, chain-link), each with a bump map, at most 1024 px
//  - weather(): a shader tweak for wall materials (darker base, darker band under the coping, rain streaks below it)
//  - makeSky(): a procedural sky (gradient, soft clouds, a sun disc) as environment map and background
//  - boxUV(): world-scale UVs for the kit's merged boxes (the kit strips UVs), so a texture tile has a size in metres
import * as THREE from 'three';

const rng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const cv = (w, h) => {   // software 2D canvases: the pixel passes (grain) read back, which is slow on a GPU-backed canvas
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const get = c.getContext.bind(c);
  c.getContext = (t) => get(t, { willReadFrequently: true });
  return c;
};
const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const rgb = (r, g, b) => `rgb(${Math.round(Math.max(0, Math.min(255, r)))},${Math.round(Math.max(0, Math.min(255, g)))},${Math.round(Math.max(0, Math.min(255, b)))})`;
const shade = (c, k) => { const [r, g, b] = hex(c); return rgb(r * k, g * k, b * k); };

/** Per-pixel luminance grain over the whole canvas (amp 0..255), in bands of `band` rows (a yield after each; same pixels). */
function* grainG(ctx, w, h, amp, rand, tintK = 0, band = 128) {
  let s = (rand() * 4294967296) | 0;   // one seed from the caller's generator, then an inline LCG: a closure call per pixel was about 4x slower
  for (let y = 0; y < h; y += band) {
    const im = ctx.getImageData(0, y, w, Math.min(band, h - y)), d = im.data;
    for (let i = 0; i < d.length; i += 4) {
      s = (Math.imul(s, 1664525) + 1013904223) | 0;
      const n = ((s >>> 8) / 16777216 - 0.5) * amp;
      d[i] += n; d[i + 1] += n * (1 - tintK); d[i + 2] += n * (1 - tintK * 2);
    }
    ctx.putImageData(im, 0, y);
    yield;
  }
}
const fl = (...c) => { for (const q of c) q.getImageData(0, 0, 1, 1); };   // a 2D canvas records draws and paints them at the next read: paint now, so the work lands in this slice
export const drain = (it) => { let r; while (!(r = it.next()).done); return r.value; };
const grain = (ctx, w, h, amp, rand, tintK) => drain(grainG(ctx, w, h, amp, rand, tintK, h));

// The recipes still over 50 ms on a laptop (asphalt, lawn, soil, sky) are generators: a plain call runs one through. Stage.warm() calls
// a material maker through sliced(): a slow recipe not made yet is then handed back (thrown) instead of run, built in tasks of at most
// about 40 ms (a MessageChannel message between: setTimeout 0 put the Tour's 3D off by about 1.2 s in the
// bench's x4 profile, this about 0.4 s sooner than one task per recipe), kept, and the maker is run again; that call takes the made result (same args, same draw order and rng calls).
const made = new Map();   // recipe name + args -> results made by sliced(), each taken once (a recipe call returns a fresh object)
const busy = new Map();   // recipe name + args -> the slicing in progress (a second warm() waits for it, no second build)
const wakes = [];   // one message per yield, answered in order
let mc;   // made on first use (a channel made at import kept Node's test runs from exiting)
let slicing = null;   // inside sliced(): the results this try took (put back if it throws)
const slow = (gen, key = (...a) => JSON.stringify(a)) => (...a) => {
  const k = gen.name + key(...a), v = made.get(k)?.pop();
  if (v) { if (slicing) slicing.push([k, v]); return v; }
  if (slicing) throw { k, it: gen(...a) };   // a generator runs nothing until next(): no rng call is spent here
  return drain(gen(...a));
};
export async function sliced(make) {
  for (;;) {
    let job;
    const took = slicing = [];
    try { return make(); } catch (e) {
      if (!e || !e.it) throw e;
      for (const [k, v] of took.reverse()) made.get(k).push(v);
      job = e;
    } finally { slicing = null; }
    if (!busy.has(job.k)) busy.set(job.k, steps(job.it).then((v) => { made.set(job.k, [...(made.get(job.k) || []), v]); }).finally(() => busy.delete(job.k)));
    await busy.get(job.k);
  }
}
/** Runs a generator through in tasks of at most about 40 ms (a MessageChannel message between) and resolves to its return value. */
export async function steps(it) {
  let t0 = performance.now(), t = t0, r;
  while (!(r = it.next()).done) {
    const now = performance.now(), step = now - t;
    t = now;
    if (!r.value && now - t0 + step <= 40) continue;   // yield when the next step, if as long as this one, would take the task past 40 ms (or the recipe says the next ones are heavy)
    if (!mc) { mc = new MessageChannel(); mc.port1.onmessage = () => wakes.shift()(); }
    await new Promise((ok) => { wakes.push(ok); mc.port2.postMessage(0); });
    t0 = t = performance.now();
  }
  return r.value;
}
/** Links a scene's programs on the driver's threads ahead of a PMREM fromScene: compiled with a HalfFloat LinearSRGB target bound (the
 *  state fromScene renders in, so the same program keys and fromScene reuses them). The target is bound only for the sync compile walk.
 *  Never rejects: on a failure fromScene links them as before. */
export async function prelink(renderer, scene, camera) {
  await steps([1].values());   // a task of its own: the compile walk (about 25 ms at x4) stays out of the caller's task
  const was = renderer.getRenderTarget(), rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace });
  try {
    let p;
    try { renderer.setRenderTarget(rt); p = renderer.compileAsync(scene, camera); } finally { renderer.setRenderTarget(was); rt.dispose(); }
    await p;
  } catch { /* today's path */ }
}
/** Soft round blotch (radial gradient) in colour c at alpha a. */
function blotch(ctx, x, y, r, c, a, w, h) {
  for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {   // wrap so the tile has no seams
    if (x + ox + r < 0 || x + ox - r > w || y + oy + r < 0 || y + oy - r > h) continue;
    const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
    g.addColorStop(0, c.replace('A', a)); g.addColorStop(1, c.replace('A', 0));
    ctx.fillStyle = g; ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
  }
}
function tex(c, { w, h, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 16;   // clamped to the GPU maximum: ribs and block courses stay steady at grazing angles (no moire)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (w) t.repeat.set(1 / w, 1 / h);   // tile size in metres: UVs are metres
  return t;
}

// ---------- textures: each returns { map, bump } with the tile size (m) baked into repeat ----------
/** Split-face block, running bond. Tile 1.6 x 1.6 m: 4 blocks of 0.4 across, 8 courses of 0.2.
 *  rib: split-rib block (7 vertical flutes per block, about 5.7 cm), in the colour map only; off by default (retail shares the recipe). */
export function blockTex(base = '#8f8576', seed = 1, mortar = '#857b6d', rib = false) {
  const S = 512, rand = rng(seed), c = cv(S, S), x = c.getContext('2d'), bc = cv(S, S), bx = bc.getContext('2d');
  const bw = S / 4, bh = S / 8, [r0, g0, b0] = hex(base);
  x.fillStyle = mortar; x.fillRect(0, 0, S, S);   // mortar, close to the block (barely visible)
  bx.fillStyle = '#303030'; bx.fillRect(0, 0, S, S);
  for (let row = 0; row < 8; row++) for (let i = -1; i < 4; i++) {
    const ox = i * bw + (row % 2 ? bw / 2 : 0), oy = row * bh, k = 0.98 + rand() * 0.04, warm = (rand() - 0.5) * 4;
    x.fillStyle = rgb(r0 * k + warm, g0 * k, b0 * k - warm);
    x.fillRect(ox + 1, oy + 1, bw - 2, bh - 2);
    // split face: lighter upper edge, darker lower edge
    x.fillStyle = 'rgba(255,255,255,0.04)'; x.fillRect(ox + 1, oy + 1, bw - 2, 3);
    x.fillStyle = 'rgba(0,0,0,0.05)'; x.fillRect(ox + 1, oy + bh - 4, bw - 2, 3);
    const hv = 118 + rand() * 40;
    bx.fillStyle = rgb(hv, hv, hv); bx.fillRect(ox + 2, oy + 2, bw - 4, bh - 4);
  }
  if (rib) {   // a soft sinusoid (about 5 % L peak to peak, under the course joint), never in the bump: fine bump ribs flicker
    const per = bw / 7, sw = S + bw / 2, st = cv(sw, 1), sx = st.getContext('2d');   // one strip; odd courses read it half a block on
    for (let c = 0; c < sw; c++) { const v = Math.sin(((c - bw / 2) / per) * Math.PI * 2); sx.fillStyle = v > 0 ? `rgba(255,255,255,${0.045 * v})` : `rgba(0,0,0,${-0.03 * v})`; sx.fillRect(c, 0, 1, 1); }
    x.imageSmoothingEnabled = false;
    for (let row = 0; row < 8; row++) x.drawImage(st, row % 2 ? 0 : bw / 2, 0, S, 1, 0, row * bh + 1, S, bh - 2);
    x.imageSmoothingEnabled = true;
  }
  for (let i = 0; i < 14; i++) blotch(x, rand() * S, rand() * S, 150 + rand() * 150, rand() < 0.5 ? 'rgba(255,250,240,A)' : 'rgba(70,60,45,A)', 0.03 + rand() * 0.03, S, S);
  for (let i = 0; i < 3400; i++) {   // aggregate speckle and pits
    const px = rand() * S, py = rand() * S, l = rand() < 0.5;
    x.fillStyle = l ? 'rgba(255,248,235,0.22)' : 'rgba(40,30,20,0.28)';
    x.fillRect(px, py, 1 + rand() * 2, 1 + rand() * 2);
    bx.fillStyle = l ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.55)';
    bx.fillRect(px, py, 1 + rand() * 3, 1 + rand() * 2);
  }
  grain(x, S, S, 16, rand, 0.2); grain(bx, S, S, 60, rand);
  return { map: tex(c, { w: 1.6, h: 1.6 }), bump: tex(bc, { w: 1.6, h: 1.6, srgb: false }) };
}

/** Ribbed metal panel. Tile: width = ribs x pitch (m) across, height `th` m along the panel (a seam at the tile edge). */
export function ribbedTex({ base = '#1f4f9e', ribs = 4, pitch = 0.3, th = 3.6, W = 512, H = 1024, seed = 2, dirt = 0.1 } = {}) {
  const rand = rng(seed), c = cv(W, H), x = c.getContext('2d'), bc = cv(W, H), bx = bc.getContext('2d'), per = W / ribs;
  const prof = (t) => (t < 0.32 ? 0 : t < 0.46 ? (t - 0.32) / 0.14 : t < 0.6 ? 1 : t < 0.74 ? 1 - (t - 0.6) / 0.14 : 0);   // trapezoid rib: 0 flat, 1 crest
  for (let r = 0; r < ribs; r++) {
    const jit = 0.97 + rand() * 0.06;
    for (let px = 0; px < per; px++) {
      const t = px / per, p = prof(t), slope = t >= 0.32 && t < 0.46 ? 1.06 : t >= 0.6 && t < 0.74 ? 0.9 : 1;
      x.fillStyle = shade(base, jit * slope * (1 + 0.04 * p)); x.fillRect(r * per + px, 0, 1, H);
      const hv = 90 + p * 110; bx.fillStyle = rgb(hv, hv, hv); bx.fillRect(r * per + px, 0, 1, H);
    }
  }
  const seam = Math.max(3, Math.round(H * 0.004));
  x.fillStyle = 'rgba(0,0,0,0.14)'; x.fillRect(0, 0, W, seam); x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(0, seam, W, 2);
  bx.fillStyle = '#202020'; bx.fillRect(0, 0, W, seam);
  for (let r = 0; r < ribs; r++) { x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(r * per + per * 0.5 - 2, seam + 5, 4, 4); }   // fasteners along the seam
  const g = x.createLinearGradient(0, H * 0.9, 0, H);   // dirt toward the bottom of a panel is subtle: the wall shader does the real base darkening
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(20,20,20,${dirt})`);
  x.fillStyle = g; x.fillRect(0, H * 0.9, W, H * 0.1);
  for (let i = 0; i < 40; i++) { const px = rand() * W, h = 80 + rand() * 300; x.fillStyle = `rgba(0,0,0,${0.015 + rand() * 0.03})`; x.fillRect(px, rand() * H, 2 + rand() * 6, h); }   // faint streaks
  grain(x, W, H, 7, rand);
  return { map: tex(c, { w: ribs * pitch, h: th }), bump: tex(bc, { w: ribs * pitch, h: th, srgb: false }) };
}

/** Fieldstone wainscot: irregular stones 0.15 to 0.45 m with dark recessed joints, a few warm tan ones. Tile 1.5 x 1.5 m. */
export function stoneTex(base = '#7d8084', seed = 3) {
  const S = 512, rand = rng(seed), c = cv(S, S), x = c.getContext('2d'), bc = cv(S, S), bx = bc.getContext('2d');
  x.fillStyle = '#55524d'; x.fillRect(0, 0, S, S); bx.fillStyle = '#383838'; bx.fillRect(0, 0, S, S);   // joints: dark, recessed
  const split = (total, lo, hi) => { const a = []; let s = 0; while (s < total) { let v = lo + rand() * (hi - lo); if (total - s - v < lo) v = total - s; a.push(v); s += v; } return a; };
  const cool = [[122, 123, 124], [149, 145, 137]], tan = [[138, 128, 110], [152, 140, 120]];   // stone range #7a7b7c to #959189, joints #55524d
  let y = 0;
  for (const rh of split(S, 52, 150)) {
    let px = 0;
    for (const rw of split(S, 60, 170)) {
      const t = rand(), warm = rand() < 0.1, [a, b] = warm ? tan : cool, k = 0.96 + rand() * 0.08;
      const col = rgb((a[0] + (b[0] - a[0]) * t) * k, (a[1] + (b[1] - a[1]) * t) * k, (a[2] + (b[2] - a[2]) * t) * k);
      const cx = px + rw / 2, cy = y + rh / 2, n = 9, pts = [];
      for (let i = 0; i < n; i++) {   // a jittered ellipse-ish polygon: no two stones alike
        const an = (i / n) * Math.PI * 2, j = 0.84 + rand() * 0.16;
        pts.push([cx + Math.cos(an) * (rw / 2 - 3) * j, cy + Math.sin(an) * (rh / 2 - 3) * j]);
      }
      const path = (ctx) => { ctx.beginPath(); pts.forEach(([qx, qy], i) => (i ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy))); ctx.closePath(); };
      x.fillStyle = col; path(x); x.fill();
      x.save(); path(x); x.clip();
      const g = x.createLinearGradient(0, y, 0, y + rh); g.addColorStop(0, 'rgba(255,255,255,0.06)'); g.addColorStop(1, 'rgba(0,0,0,0.09)');
      x.fillStyle = g; x.fillRect(px, y, rw, rh); x.restore();
      const hv = 150 + rand() * 80; bx.fillStyle = rgb(hv, hv, hv); path(bx); bx.fill();
      px += rw;
    }
    y += rh;
  }
  for (let i = 0; i < 1400; i++) { x.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.2)'; x.fillRect(rand() * S, rand() * S, 1 + rand() * 2, 1 + rand() * 2); }
  grain(x, S, S, 18, rand); grain(bx, S, S, 40, rand);
  return { map: tex(c, { w: 1.5, h: 1.5 }), bump: tex(bc, { w: 1.5, h: 1.5, srgb: false }) };
}

/** Concrete flatwork: tile 3 x 3 m with an expansion joint on the tile edge and a saw cut every 1.5 m. */
export function concreteTex(base = '#aaa79c', seed = 4, joints = true) {   // joints false: formed concrete (footings, walls, forms)
  const S = 512, rand = rng(seed), c = cv(S, S), x = c.getContext('2d'), bc = cv(S, S), bx = bc.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, S, S); bx.fillStyle = '#808080'; bx.fillRect(0, 0, S, S);
  for (let i = 0; i < 70; i++) blotch(x, rand() * S, rand() * S, 40 + rand() * 120, rand() < 0.5 ? 'rgba(255,255,255,A)' : 'rgba(60,55,45,A)', 0.05 + rand() * 0.07, S, S);
  for (let i = 0; i < 1800; i++) { x.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(40,40,40,0.2)'; x.fillRect(rand() * S, rand() * S, 1 + rand() * 1.5, 1 + rand() * 1.5); }
  grain(x, S, S, 14, rand); grain(bx, S, S, 30, rand);
  // edges (expansion joint, wraps at the tile edge) and the middle (saw cut)
  if (!joints) return { map: tex(c, { w: 3, h: 3 }), bump: tex(bc, { w: 3, h: 3, srgb: false }) };
  x.fillStyle = 'rgba(50,47,42,0.75)'; x.fillRect(0, 0, 3, S); x.fillRect(S - 3, 0, 3, S); x.fillRect(0, 0, S, 3); x.fillRect(0, S - 3, S, 3);
  bx.fillStyle = '#101010'; bx.fillRect(0, 0, 3, S); bx.fillRect(S - 3, 0, 3, S); bx.fillRect(0, 0, S, 3); bx.fillRect(0, S - 3, S, 3);
  x.fillStyle = 'rgba(55,52,46,0.5)'; x.fillRect(S / 2 - 1, 0, 2, S); x.fillRect(0, S / 2 - 1, S, 2);
  bx.fillStyle = '#101010'; bx.fillRect(S / 2 - 1, 0, 2, S); bx.fillRect(0, S / 2 - 1, S, 2);
  return { map: tex(c, { w: 3, h: 3 }), bump: tex(bc, { w: 3, h: 3, srgb: false }) };
}

/** Asphalt: aggregate speckle, soft dark repair blobs, faint short cracks, optional worn tyre tracks. Tile `m` metres square.
 *  Every mark wraps: one that crosses the tile edge is drawn again one tile over, so no tile line shows (no tone step, no cut crack). */
const clipR = (x, X, Y, w, h, sg) => { const g = 3 * sg + 2; x.beginPath(); x.rect(X - g, Y - g, w + 2 * g, h + 2 * g); x.clip(); };   // blur reaches ~3 sigma: clip the filtered fill to its area + margin (same pixels, far less blur work)
const ext = (p, g) => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); } return [a - g, b - g, c + g, d + g]; };   // box of x,y pairs + margin
const tiles = ([X0, Y0, X1, Y1], S) => [0, -S, S].flatMap((ox) => [0, -S, S].filter((oy) => X1 + ox > 0 && X0 + ox < S && Y1 + oy > 0 && Y0 + oy < S).map((oy) => [ox, oy]));   // tile offsets a box touches, (0, 0) first
function* asphalt({ base = '#2b2c2f', m = 8, S = 1024, seed = 5, cracks = 5, patches = 3, blotches = 12, tracks = false, lightPatches = 0, stains = 0, sealed = 0 } = {}) {
  const rand = rng(seed), c = cv(S, S), x = c.getContext('2d'), bc = cv(S, S), bx = bc.getContext('2d'), [r0, g0, b0] = hex(base), ppm = S / m;
  const path = (p) => { x.beginPath(); for (let i = 0; i < p.length; i += 2) i ? x.lineTo(p[i], p[i + 1]) : x.moveTo(p[i], p[i + 1]); };
  const blob = (cx, cy, rw, rh, k, j0, jr) => { const p = []; for (let q = 0; q < k; q++) { const a = (q / k) * Math.PI * 2, j = j0 + rand() * jr; p.push(cx + Math.cos(a) * rw * j, cy + Math.sin(a) * rh * j); } return p; };
  x.fillStyle = base; x.fillRect(0, 0, S, S); bx.fillStyle = '#707070'; bx.fillRect(0, 0, S, S);
  for (let i = 0; i < blotches; i++) { blotch(x, rand() * S, rand() * S, 60 + rand() * 200, 'rgba(5,5,6,A)', 0.06 + rand() * 0.08, S, S); yield fl(x); }
  for (let i = 0; i < blotches; i++) { blotch(x, rand() * S, rand() * S, 60 + rand() * 180, 'rgba(120,120,125,A)', 0.04 + rand() * 0.05, S, S); yield fl(x); }
  if (tracks) for (const f of [0.25, 0.58]) {   // worn tyre tracks: two lighter bands 0.6 m wide per lane pair, soft edges
    x.save(); clipR(x, 0, S * f - ppm * 0.3, S, ppm * 0.6, Math.round(ppm * 0.18)); x.filter = `blur(${Math.round(ppm * 0.18)}px)`; x.fillStyle = rgb(r0 * 1.06, g0 * 1.06, b0 * 1.06);
    x.fillRect(0, S * f - ppm * 0.3, S, ppm * 0.6); x.restore(); yield fl(x);
  }
  for (let i = 0; i < patches; i++) {   // repair patches: irregular soft blobs, a touch darker than the surface (base x 0.85, blur 10 px)
    const cx = rand() * S, cy = rand() * S, rw = 40 + rand() * 90, rh = 30 + rand() * 70, k = 10 + Math.floor(rand() * 5), p = blob(cx, cy, rw, rh, k, 0.7, 0.5);
    for (const [ox, oy] of tiles(ext(p, 32), S)) {   // a copy per tile the blur reaches (3 sigma + 2, as clipR: 32 px here, 44 for stains), a yield after each
      x.save(); x.translate(ox, oy); clipR(x, cx - rw * 1.2, cy - rh * 1.2, rw * 2.4, rh * 2.4, 10); x.filter = 'blur(10px)';
      x.fillStyle = rgb(r0 * 0.85, g0 * 0.85, b0 * 0.86); path(p); x.fill(); x.restore(); yield fl(x);
    }
  }
  for (let i = 0; i < lightPatches; i++) {   // old patching: big slightly rotated lighter rectangles, soft 3 px edge
    const cx = rand() * S, cy = rand() * S, rw = ppm * (1 + rand() * 1.8), rh = ppm * (0.7 + rand() * 1.2), rot = (rand() - 0.5) * 0.3, al = 0.5 + rand() * 0.3, R = Math.hypot(rw, rh) / 2 + 11;
    for (const [ox, oy] of tiles([cx - R, cy - R, cx + R, cy + R], S)) {
      x.save(); x.translate(cx + ox, cy + oy); x.rotate(rot); clipR(x, -rw / 2, -rh / 2, rw, rh, 3); x.filter = 'blur(3px)';
      x.fillStyle = rgb(r0 * 1.14, g0 * 1.14, b0 * 1.14); x.globalAlpha = al; x.fillRect(-rw / 2, -rh / 2, rw, rh); x.restore(); yield fl(x);
    }
  }
  for (let i = 0; i < stains; i++) {   // dark wet-look stains: irregular blurred blotches
    const cx = rand() * S, cy = rand() * S, rw = ppm * (0.8 + rand() * 2), rh = ppm * (0.5 + rand() * 1.2), k = 9 + Math.floor(rand() * 5), p = blob(cx, cy, rw, rh, k, 0.6, 0.6);
    for (const [ox, oy] of tiles(ext(p, 44), S)) {
      x.save(); x.translate(ox, oy); clipR(x, cx - rw * 1.2, cy - rh * 1.2, rw * 2.4, rh * 2.4, 14); x.filter = 'blur(14px)'; x.fillStyle = 'rgba(47,45,43,0.5)'; path(p); x.fill(); x.restore(); yield fl(x);
    }
  }
  if (stains) for (let i = 0; i < 150; i++) { blotch(x, rand() * S, rand() * S, 8 + rand() * 40, rand() < 0.5 ? 'rgba(20,18,16,A)' : 'rgba(110,106,100,A)', 0.05 + rand() * 0.08, S, S); if (i % 25 === 24) yield fl(x); }   // mid-frequency mottling (worn surface)
  const n = Math.round(S * S / (stains ? 38 : 90));   // fine aggregate: many 1-2 px points
  for (let i = 0; i < n; i++) { const g = 60 + rand() * 130; x.fillStyle = `rgba(${g},${g},${g + 4},${0.2 + rand() * 0.35})`; x.fillRect(rand() * S, rand() * S, 1 + (rand() < 0.2), 1 + (rand() < 0.2)); if (i % 2000 === 1999) yield fl(x); }
  for (let i = 0; i < n / 3; i++) { bx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)'; bx.fillRect(rand() * S, rand() * S, 1 + (rand() < 0.3), 1 + (rand() < 0.3)); if (i % 2000 === 1999) yield fl(bx); }
  x.lineCap = 'round';
  for (let i = 0; i < cracks; i++) {   // short faint hairline cracks (1 px, base x 0.8, alpha 0.5, under 1.5 m): wear, not lightning
    let qx = rand() * S, qy = rand() * S, qa = rand() * Math.PI * 2;
    const p = [qx, qy], steps = 4 + Math.floor(rand() * 5), len = Math.min(10, ppm * 1.5 / steps);
    for (let q = 0; q < steps; q++) { qa += (rand() - 0.5) * 0.8; qx += Math.cos(qa) * len; qy += Math.sin(qa) * len; p.push(qx, qy); }
    x.strokeStyle = `rgba(${r0 * 0.8},${g0 * 0.8},${b0 * 0.8},0.5)`; x.lineWidth = 1;
    for (const [ox, oy] of tiles(ext(p, 2), S)) { x.save(); x.translate(ox, oy); path(p); x.stroke(); x.restore(); }   // strokes are cheap: no yield
  }
  for (let i = 0; i < sealed; i++) {   // sealed cracks: long, meandering, 2 px dark lines (crack sealant reads darker and wider than a hairline)
    let qx = rand() * S, qy = rand() * S, qa = rand() * Math.PI * 2;
    const p = [qx, qy];
    for (let q = 0; q < 70; q++) { qa += (rand() - 0.5) * 0.5; qx += Math.cos(qa) * 5; qy += Math.sin(qa) * 5; p.push(qx, qy); }
    x.strokeStyle = 'rgba(42,40,38,0.85)'; x.lineWidth = 2;
    for (const [ox, oy] of tiles(ext(p, 2), S)) { x.save(); x.translate(ox, oy); path(p); x.stroke(); x.restore(); }
  }
  yield fl(x, bx);
  yield* grainG(x, S, S, 9, rand);
  return { map: tex(c, { w: m, h: m }), bump: tex(bc, { w: m, h: m, srgb: false }) };
}
export const asphaltTex = slow(asphalt);

/** Dormant lawn (late autumn, as in the photos): olive base, low-frequency green (about 40 %) and straw (about 25 %) blotches of 6 to 12 m,
 *  fine per-pixel noise (+-7 %) and 1 px vertical streaks. Tile 20 x 20 m. */
function* grass(seed = 6, S = 1024, lush = false) {   // lush: summer turf for the retail buildings (the HQ shows late autumn)
  const rand = rng(seed), c = cv(S, S), x = c.getContext('2d'), ppm = S / 20;
  x.fillStyle = lush ? '#658a39' : '#707245'; x.fillRect(0, 0, S, S);   // C56: real summer turf, renders about hue 88 (was #55893a, blue-green); O25: 6 deg greener, S x0.92, as the neutral fill no longer adds blue
  for (let i = 0; i < 4; i++) blotch(x, rand() * S, rand() * S, ppm * (3 + rand() * 3), lush ? 'rgba(87,129,45,A)' : 'rgba(99,111,61,A)', lush ? 0.6 : 0.9, S, S);    yield fl(x); // green patches #6c7a42 (rendered)
  for (let i = 0; i < 3; i++) blotch(x, rand() * S, rand() * S, ppm * (3 + rand() * 3), lush ? 'rgba(116,139,65,A)' : 'rgba(122,108,73,A)', lush ? 0.45 : 0.85, S, S);   // straw / brown #867650
  for (let i = 0; i < 24; i++) { blotch(x, rand() * S, rand() * S, 30 + rand() * 90, rand() < 0.5 ? (lush ? 'rgba(88,113,43,A)' : 'rgba(96,110,60,A)') : (lush ? 'rgba(123,139,63,A)' : 'rgba(124,116,80,A)'), 0.1 + rand() * 0.12, S, S); if (i % 6 === 5) yield fl(x); }
  for (let i = 0; i < 3; i++) blotch(x, rand() * S, rand() * S, 22 + rand() * 36, 'rgba(100,84,56,A)', lush ? 0.12 : 0.4, S, S);   // a few worn bare spots
  const blades = lush ? ['#6a8434', '#7c9141', '#5c752f', '#8a9b4b', '#728b3b'] : ['#6a7040', '#79784a', '#5f6a38', '#82774d', '#6e7243'];
  for (let i = 0; i < 18000; i++) {
    const px = rand() * S, py = rand() * S, a = -Math.PI / 2 + (rand() - 0.5) * 1.6, l = 3 + rand() * 6;
    x.strokeStyle = blades[Math.floor(rand() * blades.length)]; x.globalAlpha = 0.18 + rand() * 0.2; x.lineWidth = 1;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    if (i % 1000 === 999) yield fl(x);
  }
  x.globalAlpha = 1; x.lineWidth = 1;
  for (let i = 0; i < 900; i++) {   // fine directional streaks: 1 px, about 6 % contrast, so it is not felt-like up close
    const px = Math.floor(rand() * S), py = rand() * S, l = 14 + rand() * 90;
    x.strokeStyle = rand() < 0.5 ? 'rgba(255,255,230,0.06)' : 'rgba(30,30,10,0.06)';
    x.beginPath(); x.moveTo(px + 0.5, py); x.lineTo(px + 0.5, py + l); x.stroke();
    if (i % 300 === 299) yield fl(x);
  }
  yield* grainG(x, S, S, 16, rand, 0.3);   // +-7 % per pixel
  return { map: tex(c, { w: 20, h: 20 }) };
}
export const grassTex = slow(grass);

/** Membrane roofing: fine grain, roll seams every 1 m. Tile 4 x 4 m. */
export function membraneTex(base = '#3b4048', seed = 7) {
  const S = 512, rand = rng(seed), c = cv(S, S), x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 30; i++) blotch(x, rand() * S, rand() * S, 60 + rand() * 160, rand() < 0.5 ? 'rgba(255,255,255,A)' : 'rgba(0,0,0,A)', 0.008 + rand() * 0.018, S, S);
  for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(255,255,255,0.09)'; x.fillRect(i * S / 4, 0, 1.5, S); x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(i * S / 4 + 1.5, 0, 1.5, S); }
  grain(x, S, S, 12, rand);
  return { map: tex(c, { w: 4, h: 4 }) };
}

/** Sectional door: panel grooves every 0.6 m, a little wear. Tile 1.2 m across x 0.6 m high. */
export function doorTex(base = '#eceeed', seed = 8) {
  const W = 256, H = 128, rand = rng(seed), c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(0,0,0,0.30)'; x.fillRect(0, H - 6, W, 4); x.fillStyle = 'rgba(255,255,255,0.7)'; x.fillRect(0, H - 2, W, 2);
  x.fillStyle = 'rgba(0,0,0,0.07)'; x.fillRect(8, 10, W - 16, 2); x.fillRect(8, H - 14, W - 16, 2);   // embossed panel
  grain(x, W, H, 8, rand);
  return { map: tex(c, { w: 1.2, h: 0.6 }) };
}

/** Chain-link: alpha-cut diamond mesh, thin wire (about 20 % coverage). Tile 0.25 m. */
export function chainTex() {
  const S = 1024, c = cv(S, S), x = c.getContext('2d');
  x.clearRect(0, 0, S, S);
  x.strokeStyle = '#8e9397'; x.lineWidth = 2; x.lineCap = 'butt';
  const d = S / 2;
  for (let k = -2; k <= 3; k++) {
    x.beginPath(); x.moveTo(k * d, 0); x.lineTo(k * d + S, S); x.stroke();
    x.beginPath(); x.moveTo(k * d + S, 0); x.lineTo(k * d, S); x.stroke();
  }
  const t = tex(c, { w: 0.25, h: 0.25 });
  return { map: t };
}

/** Dock-seal foam: dark vertical gradient (the top 10 % a little lighter), faint pleat lines every 0.12 m. Tile 0.48 x 4.4 m (y 0 at the foot). */
export function foamTex() {
  const W = 128, H = 1024, c = cv(W, H), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4a4c50'); g.addColorStop(0.1, '#3f4145'); g.addColorStop(0.14, '#2a2c2f'); g.addColorStop(1, '#26282b');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(i * 32, 0, 2, H); x.fillStyle = 'rgba(0,0,0,0.14)'; x.fillRect(i * 32 + 2, 0, 3, H); }
  grain(x, W, H, 6, rng(3));
  return { map: tex(c, { w: 0.48, h: 4.4 }) };
}

/** Soft contact-shadow blob (greyscale alpha map): a blurred rounded rectangle, 62 % x 78 % of the card, for the ground under a car. */
export function blobTex() {
  const W = 64, H = 128, c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
  x.filter = 'blur(5px)'; x.fillStyle = '#fff';
  x.beginPath(); x.roundRect(W * 0.19, H * 0.11, W * 0.62, H * 0.78, 10); x.fill();
  const t = new THREE.CanvasTexture(c);
  return t;
}

/** Ambient-occlusion gradient (greyscale alpha map, 1 x 128): full at v = 0 (the wall foot), easing to nothing by v = 1. */
export function aoTex() {
  const c = cv(4, 128), x = c.getContext('2d'), g = x.createLinearGradient(0, 128, 0, 0);
  g.addColorStop(0, '#fff'); g.addColorStop(0.25, '#9a9a9a'); g.addColorStop(0.6, '#2a2a2a'); g.addColorStop(1, '#000');
  x.fillStyle = g; x.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Winter crown card (alpha map, greyscale): fine twig sprays only, 1 px at the tips to 2 px at the base, about 15 % of the pixels, a
 *  very light blur so the mip chain keeps a smooth 15 to 30 % haze for far cards (no halo copy: it minified into leaf blobs). The
 *  colour (purple-grey) comes from the material, so there is no colour bleed from transparent pixels. Use as `alphaMap`. */
export function twigTex(seed = 31) {
  const S = 512, rand = rng(seed), c = cv(S, S), x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, S, S);
  x.lineCap = 'round';
  const twig = (px, py, a, len, depth, w) => {
    const ex = px + Math.cos(a) * len, ey = py + Math.sin(a) * len;
    x.strokeStyle = '#fff'; x.lineWidth = w;
    x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke();
    if (depth <= 0) return;
    const n = 2 + (rand() < 0.35 ? 1 : 0);
    for (let i = 0; i < n; i++) twig(ex, ey, a + ((i / (n - 1)) * 2 - 1) * 0.55 * (0.55 + rand() * 0.45) + (rand() - 0.5) * 0.3, len * (0.7 + rand() * 0.08), depth - 1, Math.max(1, w * 0.78));
  };
  for (let i = 0; i < 9; i++) {   // faint soft haze under the sprays: fine twigs lose their tips at distance, this keeps an even grey fill
    const bx = S / 2 + (rand() - 0.5) * S * 0.45, by = S / 2 + (rand() - 0.5) * S * 0.45, br = S * (0.12 + rand() * 0.1), hz = x.createRadialGradient(bx, by, 0, bx, by, br);
    hz.addColorStop(0, 'rgba(255,255,255,0.16)'); hz.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = hz; x.fillRect(0, 0, S, S);
  }
  for (let i = 0; i < 14; i++) {   // sprays from random points, any direction: an even lace, no fan or stem shape
    const th = rand() * Math.PI * 2, r = Math.sqrt(rand()) * S * 0.28;
    twig(S / 2 + Math.cos(th) * r, S / 2 + Math.sin(th) * r, rand() * Math.PI * 2, S * 0.1, 5, 2.1);
  }
  const f = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S * 0.5);   // no square edge
  f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.72, 'rgba(0,0,0,0)'); f.addColorStop(1, 'rgba(0,0,0,1)');
  x.fillStyle = f; x.fillRect(0, 0, S, S);
  const soft = cv(S, S), sx = soft.getContext('2d');
  sx.filter = 'blur(0.6px)'; sx.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(soft);
  t.anisotropy = 4;
  return { alphaMap: t };
}

/** Farmland beyond the lot: big soft tone patches, a few field edges and furrow stripes. Tile 160 m. */
export function farmTex(seed = 41, lush = false) {
  const S = 1024, rand = rng(seed), c = cv(S, S), x = c.getContext('2d');
  x.fillStyle = lush ? '#64853f' : '#77784a'; x.fillRect(0, 0, S, S);   // dormant olive (HQ) / summer green (retail, r6 T2), to meet the lawn
  const cols = lush ? ['rgba(86,124,52,A)', 'rgba(138,146,78,A)', 'rgba(76,112,46,A)', 'rgba(156,144,90,A)', 'rgba(98,132,58,A)'] : ['rgba(98,112,64,A)', 'rgba(134,126,84,A)', 'rgba(94,108,60,A)', 'rgba(128,112,78,A)', 'rgba(86,98,58,A)'];
  for (let i = 0; i < 26; i++) blotch(x, rand() * S, rand() * S, 120 + rand() * 260, cols[Math.floor(rand() * cols.length)], 0.3 + rand() * 0.3, S, S);
  for (let i = 0; i < 6; i++) {   // fields: a faint furrow direction per rectangle
    const fx = rand() * S, fy = rand() * S, fw = 160 + rand() * 260, fh = 120 + rand() * 200, ang = rand() < 0.5 ? 0 : Math.PI / 2;
    x.save(); x.beginPath(); x.rect(fx, fy, fw, fh); x.clip(); x.strokeStyle = `rgba(80,70,50,${0.05 + rand() * 0.05})`; x.lineWidth = 2;
    for (let q = 0; q < 70; q++) { x.beginPath(); if (ang) { x.moveTo(fx + q * 6, fy); x.lineTo(fx + q * 6, fy + fh); } else { x.moveTo(fx, fy + q * 6); x.lineTo(fx + fw, fy + q * 6); } x.stroke(); }
    x.restore();
  }
  grain(x, S, S, 10, rand, 0.3);
  return { map: tex(c, { w: 160, h: 160 }) };
}

// ---------- materials ----------
/** Wall weathering (shader tweak, no extra textures): darker base, darker band under the coping, rain streaks below it.
 *  topY: the wall top (m). Only vertical-wall materials use it. */
export function weather(mat, { topY = 6.8, base = 0.22, baseH = 1.0, band = 0.1, streak = 0.1 } = {}) {
  mat.customProgramCacheKey = () => `weather|${topY}|${base}|${baseH}|${band}|${streak}`;   // only what the shader reads: same numbers, one program
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        { float h = vWp.y;
          float d = 1.0 - ${base.toFixed(3)} * (1.0 - smoothstep(0.0, ${baseH.toFixed(2)}, h));
          d *= 1.0 - ${band.toFixed(3)} * smoothstep(${(topY - 1.0).toFixed(2)}, ${(topY - 0.1).toFixed(2)}, h);
          float k = floor((vWp.x + vWp.z) * 1.6);
          float st = fract(sin(k * 91.7 + 13.1) * 43758.5);
          d *= 1.0 - step(0.74, st) * smoothstep(${(topY - 4.5).toFixed(2)}, ${topY.toFixed(2)}, h) * ${streak.toFixed(3)} * (0.4 + 0.6 * fract(st * 7.3));
          diffuseColor.rgb *= d; }`);
  };
  return mat;
}
export const std = (color, roughness = 0.85, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

// ---------- UVs ----------
/** World-scale UVs by dominant normal (box projection): u,v in metres. swap: flat faces use (z, x) so stripes run the other way. */
export function boxUV(geo, swap = false) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) { u = swap ? p.getZ(i) : p.getX(i); v = swap ? p.getX(i) : p.getZ(i); }
    else if (ax >= az) { u = p.getZ(i); v = p.getY(i); }
    else { u = p.getX(i); v = p.getY(i); }
    uv[i * 2] = u; uv[i * 2 + 1] = v;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

// ---------- sky ----------
const sph = (r, fn) => {
  const g = new THREE.SphereGeometry(r, 48, 24), p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { fn(p.getY(i) / r, c); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
};
/** Procedural sky: { env (PMREM, for reflections and fill), bg (equirect background), horizon (THREE.Color for the fog) }. sunDir: unit [x,y,z]. */
/** clear (owner r6 T2 "more vibrant, not so gloomy"): a clear summer day (blue dome, a few fair-weather cumulus, warm low sun) and a
 *  blue-hour dusk in the dark theme; without it the HQ keeps the overcast of its own photos. */
// Blurred draw with wrap neighbours: the +-W copies only matter within 3 sigma of the seam, so clip them to those strips (same pixels).
// In bands of `band` rows, a yield after each (the blur reads past the clip: same pixels).
function* wrapBlur(x, img, sg, band = img.height, A = 0, B = img.height) {
  const g = Math.ceil(3 * sg + 2), W = img.width;
  yield true;   // heavy steps next: start them in a task of their own
  for (let y = 0; y < img.height; y += band) {
    const y0 = Math.max(y, A), y1 = Math.min(y + band, B, img.height);
    if (y1 <= y0) continue;   // rows outside [A, B) are transparent in the layer: nothing to draw
    for (const [ox, X] of [[-W, 0], [0, 0], [W, W - g]]) { x.save(); x.beginPath(); x.rect(X, y0, ox ? g : W, y1 - y0); x.clip(); x.drawImage(img, ox, 0); x.restore(); }
    yield fl(x);
  }
}
function* sky(renderer, sunDir, dark = false, clear = false) {
  const stops = clear
    ? (dark ? [[-1, '#1c1f22'], [-0.02, '#2c323a'], [0, '#6e7fa6'], [0.2, '#33548c'], [1, '#152c60']]
      : [[-1, '#8f9478'], [-0.02, '#b8bea6'], [0, '#cfe4f6'], [0.1, '#a4cef3'], [0.4, '#76b0ea'], [1, '#4a8cd8']])   // r10: a bluer dome
    : dark
      ? [[-1, '#1a1c20'], [-0.02, '#2a2d34'], [0, '#46506a'], [0.25, '#26324f'], [1, '#0f1730']]
      : [[-1, '#c9ccce'], [-0.02, '#d6d9dc'], [0, '#dfe3e6'], [0.12, '#d3d6dc'], [0.45, '#c9ced5'], [1, '#bcc3cc']];   // overcast, as in the photos
  const at = (y, out) => {
    let i = 0; while (i < stops.length - 2 && y > stops[i + 1][0]) i++;
    const [y0, c0] = stops[i], [y1, c1] = stops[i + 1], t = Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
    return out.set(c0).lerp(new THREE.Color(c1), t);
  };
  const envScene = new THREE.Scene();
  const grey = new THREE.Color(), envAt = (y, out) => { at(y, out); return out.lerp(grey.setScalar(out.r * 0.2126 + out.g * 0.7152 + out.b * 0.0722), 0.5); };   // O25 (C57): the fill keeps the sky's brightness at half its blue (the full blue was the cool cast on lots and roofs)
  envScene.add(new THREE.Mesh(sph(60, envAt), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(5, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.93, 0.8).multiplyScalar(dark ? 6 : 10) }));
  sun.position.set(sunDir[0] * 50, sunDir[1] * 50, sunDir[2] * 50);
  envScene.add(sun);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(envScene, 0.02).texture;
  pm.dispose();
  envScene.traverse((o) => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); });
  yield;
  // background (2048 x 1024 equirect canvas): dark = the same gradient as the env; light = broken cumulus over blue gaps with a hazy
  // horizon band (photos 100711 / 100736). The env map above stays a uniform overcast so the lighting stays soft.
  const W = dark ? 4 : 3072, H = 1536, K = W / 2048, c0 = cv(W, H), x0 = c0.getContext('2d'), rand = rng(21);
  const bgStops = dark ? null : clear ? [[-1, '#8f9478'], [-0.02, '#b8bea6'], [0, '#cfe4f6'], [0.1, '#98c6f0'], [0.4, '#5b9ae0'], [1, '#2f6fc4']]   // O25 (RE-M1/CV-M4): a deeper clear-day zenith on the background only (horizon unchanged for the fog seam; the env keeps `stops`, so the fill does not turn bluer)
    : [[-1, '#dfe3e6'], [0.1, '#dcdfe3'], [0.3, '#d3d6dc'], [1, '#d3d6dc']];   // overcast deck #d3d6dc over the dome, hazy at the horizon (photos 100711 / 100736)
  const bgAt = (y, out) => {
    if (dark) return at(y, out);
    let i = 0; while (i < bgStops.length - 2 && y > bgStops[i + 1][0]) i++;
    const [y0, c0_] = bgStops[i], [y1, c1] = bgStops[i + 1], t = Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
    return out.set(c0_).lerp(new THREE.Color(c1), t);
  };
  const g = x0.createLinearGradient(0, 0, 0, H);
  for (let i = 0; i <= 32; i++) { const v = i / 32, y = Math.sin((0.5 - v) * Math.PI), col = bgAt(y, new THREE.Color()); g.addColorStop(v, `#${col.getHexString(THREE.SRGBColorSpace)}`); }
  x0.fillStyle = g;
  for (let y = 0; y < H; y += BAND) { x0.fillRect(0, y, W, Math.min(BAND, H - y)); yield fl(x0); }
  if (clear && !dark) {
    // fair-weather cumulus: sparse flat-based puffs low over the horizon (white tops, a soft blue-grey base), blue sky between
    const layer = cv(W, H), lx = layer.getContext('2d');
    let lo = H, hi = 0;   // rows the clouds reach
    for (let i = 0; i < 24; i++) {   // r10: fewer and a little higher (was 70 from 4 degrees up: the low sky read white, not blue); O25: 24 smaller, crisper puffs (was 34)
      // D207: from 14 deg up (was 7: one big low puff filled eye-level views to the roofline; the clear-day photos are cloudless low
      // down); puffs below 28 deg shrink, flatten and fade toward 14 deg (lowK 0 -> 1), so the band above the horizon stays blue
      const el = 14 + Math.pow(rand(), 1.3) * 30, cx = rand() * W, cy = H * (0.5 - el / 180), lowK = Math.min(1, (el - 14) / 14);
      const sc = (0.5 + rand()) * (1.2 - el / 60) * K * 0.75 * (0.45 + 0.55 * lowK), fy = 0.6 + 0.4 * lowK, fa = 0.45 + 0.55 * lowK;
      for (let j = 0; j < 7; j++) {
        const dx = (rand() - 0.5) * 220 * sc, dy = -rand() * 30 * sc, r = (26 + rand() * 34) * sc;
        lo = Math.max(0, Math.min(lo, cy + dy - r)); hi = Math.min(H, Math.max(hi, cy + dy + r));
        for (const ox of [-W, 0, W]) {
          lx.globalAlpha = 0.5 * fa; lx.fillStyle = '#c3cfdc'; lx.beginPath(); lx.ellipse(cx + dx + ox, cy + dy + r * 0.25 * fy, r * 1.5, r * 0.55 * fy, 0, 0, Math.PI * 2); lx.fill();
          lx.globalAlpha = 0.75 * fa; lx.fillStyle = '#fbfcfd'; lx.beginPath(); lx.ellipse(cx + dx + ox, cy + dy - r * 0.2 * fy, r * 1.3, r * 0.75 * fy, 0, 0, Math.PI * 2); lx.fill();
        }
      }
      yield fl(lx);
    }
    lx.globalAlpha = 1;
    x0.filter = 'blur(3px)';
    yield* wrapBlur(x0, layer, 3, BAND, Math.floor(lo) - 40, Math.ceil(hi) + 40);   // margin 40 > blur reach 20
    x0.filter = 'none';
  }
  if (!dark && !clear) {
    // overcast stratocumulus deck: thin irregular blue gaps (#9fb3cc, only above 30 deg), then big soft rolls (4:1 ellipses, all roughly
    // parallel, blur 24 px, no hard edges): a grey underside (#a9b0b9) drawn first, lighter tops (#eceef1) just above it
    const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
    const layer = cv(W, H), lx = layer.getContext('2d');
    const roll = (cx, cy, rx, ry, ang, col, a) => {
      lx.globalAlpha = a; lx.fillStyle = col;
      for (const ox of [-W, 0, W]) { lx.beginPath(); lx.ellipse(cx + ox, cy, rx, ry, ang, 0, Math.PI * 2); lx.fill(); }   // wrapped across the seam
    };
    const dims = (el) => { const ys = 0.4 + 0.6 * sm(5, 40, el), xs = Math.min(2.4, 1 / Math.max(0.42, Math.cos((el * Math.PI) / 180))); return [ys, xs]; };
    for (let i = 0; i < 90; i++) {   // blue gaps: thin and ragged, above 30 deg
      const el = 30 + rand() * 40, cx = rand() * W, cy = H * (0.5 - el / 180), [ys, xs] = dims(el), rx = (60 + rand() * 150) * xs, ry = rx / (5 + rand() * 3) * ys;
      roll(cx, cy, rx, ry, (rand() - 0.5) * 0.25, '#9fb3cc', 0.55 * sm(30, 40, el));
      if (i % 15 === 14) yield fl(lx);
    }
    const ang0 = 0.05;
    for (let i = 0; i < 460; i++) {
      const el = 3 + Math.pow(rand(), 0.85) * 67, cx = rand() * W, cy = H * (0.5 - el / 180), [ys, xs] = dims(el);
      const rx = (110 + rand() * 170) * xs, ry = (rx / xs / 4) * ys, ang = ang0 + (rand() - 0.5) * 0.18, fade = sm(3, 9, el);
      roll(cx, cy + ry * 0.55, rx, ry, ang, '#9ea6b0', 0.62 * fade);          // grey underside
      roll(cx, cy - ry * 0.15, rx * 0.92, ry * 0.8, ang, '#f1f2f4', 0.5 * fade);   // lighter top
      if (i % 20 === 19) yield fl(lx);
    }
    lx.globalAlpha = 1;
    x0.filter = 'blur(16px)';
    yield* wrapBlur(x0, layer, 16, BAND);   // neighbours too, so the blur has no seam
    x0.filter = 'none';
  }
  const c = cv(W, H), x = c.getContext('2d');
  x.filter = 'blur(1.5px)';
  if (dark) x.drawImage(c0, -8, 0, W + 16, H);   // a uniform row: stretching past both edges gives the same blur as the wide canvas, no seam
  else yield* wrapBlur(x, c0, 1.5, BAND);   // neighbours drawn too: no transparent seam column
  const bg = new THREE.CanvasTexture(c);
  bg.mapping = THREE.EquirectangularReflectionMapping;
  bg.colorSpace = THREE.SRGBColorSpace;
  bg.generateMipmaps = false; bg.minFilter = THREE.LinearFilter;   // no mip chain: the equirect seam (atan jump) picked the coarsest level and drew a bright vertical streak
  return { env, bg, horizon: at(0, new THREE.Color()) };
}
const BAND = 256;   // sky blur rows per slice
export const makeSky = slow(sky, (renderer, ...a) => JSON.stringify(a));

// ---------- textures for the retail buildings (A, B, C): painted tilt-up and stucco, brick, soil ----------
/** Painted concrete tilt-up panel or EIFS / stucco: soft blotches, sand speckle, optional horizontal reveals every `reveal` m (0 = none). Tile `tile` m. */
export function plasterTex({ base = '#cfc9bd', seed = 51, reveal = 0, tile = 3.6, speck = 2600, S = 512, grainAmp = 12 } = {}) {
  const rand = rng(seed), c = cv(S, S), x = c.getContext('2d'), bc = cv(S, S), bx = bc.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, S, S); bx.fillStyle = '#808080'; bx.fillRect(0, 0, S, S);
  for (let i = 0; i < 22; i++) blotch(x, rand() * S, rand() * S, 60 + rand() * 170, rand() < 0.5 ? 'rgba(255,255,255,A)' : 'rgba(70,64,52,A)', 0.03 + rand() * 0.05, S, S);
  for (let i = 0; i < speck; i++) {
    const px = rand() * S, py = rand() * S, l = rand() < 0.5;
    x.fillStyle = l ? 'rgba(255,255,255,0.2)' : 'rgba(40,36,28,0.22)'; x.fillRect(px, py, 1 + rand() * 1.5, 1 + rand() * 1.5);
    bx.fillStyle = l ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)'; bx.fillRect(px, py, 1 + rand() * 2, 1 + rand() * 2);
  }
  grain(x, S, S, grainAmp, rand, 0.15); grain(bx, S, S, 36, rand);
  if (reveal) for (let y = 0; y < tile; y += reveal) {   // a 2 cm reveal: dark groove, light lip below
    const py = Math.round((y / tile) * S);
    x.fillStyle = 'rgba(40,36,30,0.55)'; x.fillRect(0, py, S, 3); x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, py + 3, S, 2);
    bx.fillStyle = '#101010'; bx.fillRect(0, py, S, 3);
  }
  return { map: tex(c, { w: tile, h: tile }), bump: tex(bc, { w: tile, h: tile, srgb: false }) };
}

/** Face brick, running bond, 215 x 65 mm with 10 mm joints: per-brick colour jitter and a few dark and light bricks. Tile 0.9 x 0.6 m. */
export function brickTex({ base = '#8a4f3d', mortar = '#b4ada0', seed = 61 } = {}) {
  const W = 576, H = 384, rand = rng(seed), c = cv(W, H), x = c.getContext('2d'), bc = cv(W, H), bx = bc.getContext('2d'), [r0, g0, b0] = hex(base);
  const bw = W / 4, bh = H / 8;
  x.fillStyle = mortar; x.fillRect(0, 0, W, H); bx.fillStyle = '#2a2a2a'; bx.fillRect(0, 0, W, H);
  for (let row = 0; row < 8; row++) for (let i = -1; i < 4; i++) {
    const ox = i * bw + (row % 2 ? bw / 2 : 0), oy = row * bh, k = 0.86 + rand() * 0.26, odd = rand();
    const t = odd < 0.08 ? 0.72 : odd > 0.93 ? 1.22 : 1;   // a few clinker-dark and light bricks
    x.fillStyle = rgb(r0 * k * t + (rand() - 0.5) * 8, g0 * k * t, b0 * k * t - (rand() - 0.5) * 6);
    x.fillRect(ox + 2, oy + 2, bw - 4, bh - 4);
    x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(ox + 2, oy + bh - 6, bw - 4, 4);
    const hv = 150 + rand() * 60; bx.fillStyle = rgb(hv, hv, hv); bx.fillRect(ox + 2, oy + 2, bw - 4, bh - 4);
  }
  for (let i = 0; i < 1800; i++) { x.fillStyle = rand() < 0.5 ? 'rgba(255,240,225,0.12)' : 'rgba(30,15,10,0.18)'; x.fillRect(rand() * W, rand() * H, 1 + rand() * 2, 1 + rand() * 2); }
  grain(x, W, H, 14, rand, 0.2); grain(bx, W, H, 40, rand);
  return { map: tex(c, { w: 0.9, h: 0.6 }), bump: tex(bc, { w: 0.9, h: 0.6, srgb: false }) };
}

/** Site soil or crushed stone: clods and blotches, stones of mixed grey and tan, a couple of soft tyre ruts. Tile 8 m. */
function* soil({ base = '#75634d', stones = 0.4, seed = 71, S = 1024, m = 8, ruts = true } = {}) {   // m: tile size (m); ruts false: no tyre-rut bands (they repeat as a plaid from the air)
  const rand = rng(seed), c = cv(S, S), x = c.getContext('2d'), bc = cv(S, S), bx = bc.getContext('2d'), ppm = S / m;
  x.fillStyle = base; x.fillRect(0, 0, S, S); bx.fillStyle = '#808080'; bx.fillRect(0, 0, S, S);
  for (let i = 0; i < 40; i++) { blotch(x, rand() * S, rand() * S, 40 + rand() * 160, rand() < 0.5 ? 'rgba(40,30,20,A)' : 'rgba(170,150,120,A)', 0.1 + rand() * 0.18, S, S); if (i % 5 === 4) yield fl(x); }
  if (ruts) for (const f of [0.3, 0.62]) {   // two worn tyre ruts along x
    x.save(); clipR(x, 0, S * f, S, ppm * 0.45, Math.round(ppm * 0.12)); x.filter = `blur(${Math.round(ppm * 0.12)}px)`; x.fillStyle = 'rgba(45,35,25,0.28)'; x.fillRect(0, S * f, S, ppm * 0.45); x.restore();
    bx.fillStyle = '#5a5a5a'; bx.fillRect(0, S * f, S, ppm * 0.45); yield fl(x, bx);
  }
  for (let i = 0; i < 700; i++) { const r = 2 + rand() * 7; x.fillStyle = `rgba(${40 + rand() * 40},${30 + rand() * 30},${20 + rand() * 20},0.35)`; x.beginPath(); x.ellipse(rand() * S, rand() * S, r, r * 0.7, rand() * 3, 0, 6.3); x.fill(); if (i % 100 === 99) yield fl(x); }   // clods
  const k = 8 / m, n = Math.round(S * S * stones / 120 / k);   // a bigger tile: chips keep their real size (fewer pixels each), twice as many
  for (let i = 0; i < n; i++) {   // stones: grey and tan chips 1 to 5 px on the 8 m tile, lit on one side
    const g = 110 + rand() * 110, tan = rand() < 0.35, px = rand() * S, py = rand() * S, s = Math.max(1, (1 + rand() * 4) * k);
    x.fillStyle = tan ? `rgb(${g + 20},${g},${g - 30})` : `rgb(${g},${g},${g + 4})`; x.fillRect(px, py, s, s * 0.8);
    x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(px, py + s * 0.8, s, 1);
    bx.fillStyle = 'rgba(255,255,255,0.6)'; bx.fillRect(px, py, s, s * 0.8);
    if (i % 1000 === 999) yield fl(x, bx);
  }
  yield* grainG(x, S, S, 18, rand, 0.3); yield* grainG(bx, S, S, 30, rand);
  return { map: tex(c, { w: m, h: m }), bump: tex(bc, { w: m, h: m, srgb: false }) };
}
export const soilTex = slow(soil);
