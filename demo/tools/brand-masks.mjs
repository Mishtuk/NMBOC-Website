// Builds one-colour alpha masks of the client logos for CSS mask-image tinting.
// Run from demo/: node tools/brand-masks.mjs   (sources: ../.work/sources-keep/nmboc/, read only; originals deleted 2026-12-03)
import sharp from 'sharp';
import fs from 'fs';

const SRC = '../.work/sources-keep/nmboc/';
const OUT = 'public/media/brands/';
const BOX_W = 320, BOX_H = 120, PAD = 2;
const INK_TARGET = 3600;   // sqrt-ink weight cap: keeps solid badges from outweighing thin wordmarks
const LIST = JSON.parse(fs.readFileSync('tools/brands-list.json', 'utf8'));
// badge: coloured shape with light/other-colour letters -> shape solid, letters knocked out.
// Everything that is not on the white->fill colour line is knocked out.
const BADGE = new Set(['advance-auto-parts', 'harbor-freight', 'homesense', 'paramount-realty', 'wilder', 'chipotle', 'starbucks']);
// Opaque-background logos would print as heavy solid blocks: draw them as an outline of the shape plus the knocked-out lettering instead (art review r1-1 #10).
const OUTLINE = new Set(['advance-auto-parts', 'harbor-freight', 'homesense', 'paramount-realty', 'wilder']);
function outlineOf(a, w, h) {
  const out = new Uint8Array(w * h);   // 1 = outside the shape (reached from the border through low alpha)
  const stack = [];
  const push = (x, y) => { const i = y * w + x; if (!out[i] && a[i] < 0.5) { out[i] = 1; stack.push(i); } };
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); } for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (stack.length) { const i = stack.pop(), x = i % w, y = (i / w) | 0; if (x > 0) push(x - 1, y); if (x < w - 1) push(x + 1, y); if (y > 0) push(x, y - 1); if (y < h - 1) push(x, y + 1); }
  const hull = (i) => !out[i];
  const R = 3, res = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!hull(i)) continue;
    let edge = false;
    for (let dy = -R; dy <= R && !edge; dy++) for (let dx = -R; dx <= R; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h || out[yy * w + xx]) { edge = true; break; } }
    res[i] = edge ? 1 : 1 - a[i];   // the rim, and the lettering that was knocked out of the solid shape
  }
  return res;
}
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const slug = n => n.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function rgbOf(file) {   // flatten on white, return raw RGB
  const img = sharp(SRC + file).flatten({ background: '#ffffff' }).removeAlpha();
  return img;
}
function bgColour(d, w, h) {   // median of the four corner 5x5 patches
  const v = [[], [], []];
  for (const [x0, y0] of [[0, 0], [w - 5, 0], [0, h - 5], [w - 5, h - 5]])
    for (let y = y0; y < y0 + 5; y++) for (let x = x0; x < x0 + 5; x++) for (let c = 0; c < 3; c++) v[c].push(d[(y * w + x) * 3 + c]);
  return v.map(a => a.sort((p, q) => p - q)[a.length >> 1]);
}
function fillColour(d, bg) {   // most common clearly non-background colour
  const h = new Map();
  for (let i = 0; i < d.length; i += 3) {
    if (Math.hypot(d[i] - bg[0], d[i + 1] - bg[1], d[i + 2] - bg[2]) < 90) continue;
    const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4);
    h.set(k, (h.get(k) || 0) + 1);
  }
  const k = [...h.entries()].sort((a, b) => b[1] - a[1])[0][0];
  return [((k >> 8) & 15) * 16 + 8, ((k >> 4) & 15) * 16 + 8, (k & 15) * 16 + 8];
}
function alphaOf(d, w, h, bg, fill) {
  const a = new Float32Array(w * h);
  let ux, uy, uz, len;
  if (fill) { ux = fill[0] - bg[0]; uy = fill[1] - bg[1]; uz = fill[2] - bg[2]; len = Math.hypot(ux, uy, uz); ux /= len; uy /= len; uz /= len; }
  for (let i = 0; i < w * h; i++) {
    const r = d[i * 3] - bg[0], g = d[i * 3 + 1] - bg[1], b = d[i * 3 + 2] - bg[2];
    if (!fill) { a[i] = smooth(14, 70, Math.hypot(r, g, b)); continue; }
    const t = (r * ux + g * uy + b * uz) / len;                    // 0 = background, 1 = fill
    const res = Math.hypot(r - t * len * ux, g - t * len * uy, b - t * len * uz);   // off-line = a letter colour
    a[i] = Math.min(1, Math.max(0, t * 1.15)) * (1 - smooth(28, 70, res));
  }
  return a;
}

fs.mkdirSync(OUT, { recursive: true });
const manifest = [];
for (const [name, file] of LIST) {
  const sl = slug(name);
  const { data: d0, info } = await (await rgbOf(file)).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const bg = bgColour(d0, w, h);
  const fill = BADGE.has(sl) ? fillColour(d0, bg) : null;
  const a0 = alphaOf(d0, w, h, bg, fill);
  // bbox of solid-ish pixels, ignoring specks (rows/cols need >=2 hits)
  let x0 = w, x1 = 0, y0 = h, y1 = 0; const col = new Uint16Array(w), row = new Uint16Array(h); let ink = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (a0[y * w + x] > .35) { col[x]++; row[y]++; ink += a0[y * w + x]; }
  for (let x = 0; x < w; x++) if (col[x] >= 2) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  for (let y = 0; y < h; y++) if (row[y] >= 2) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  // optical size: fit the box, but cap by ink weight
  const inkArea = ink;
  const HCAP = (BADGE.has(sl) && cw / ch < 1.3) ? BOX_H : 92;   // round badges may use the full height; wordmarks stay lighter
  let s = Math.min((BOX_W - 2 * PAD) / cw, (HCAP - 2 * PAD) / ch);
  const tw = Math.max(1, Math.round(cw * s)), th = Math.max(1, Math.round(ch * s));
  // second pass: upscale the colour crop, then derive alpha at final resolution (crisper edges)
  const crop = await (await rgbOf(file)).extract({ left: x0, top: y0, width: cw, height: ch })
    .resize(tw, th, { kernel: 'lanczos3' }).raw().toBuffer();
  let a = alphaOf(crop, tw, th, bg, fill);
  if (OUTLINE.has(sl)) a = outlineOf(a, tw, th);
  const W = tw + 2 * PAD, H = th + 2 * PAD;
  const rgba = Buffer.alloc(W * H * 4);   // white RGB + alpha; padding stays alpha 0
  for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
    const o = ((y + PAD) * W + x + PAD) * 4; rgba[o] = rgba[o + 1] = rgba[o + 2] = 0; rgba[o + 3] = Math.round(a[y * tw + x] * 255);
  }
  const buf = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toBuffer();
  fs.writeFileSync(OUT + sl + '.webp', buf);
  manifest.push({ name, slug: sl, file: `media/brands/${sl}.webp`, width: W, height: H });
  console.log(sl.padEnd(20), W + 'x' + H, (buf.length / 1024).toFixed(1) + 'KB', fill ? 'badge' : '');
}
fs.mkdirSync('public/data', { recursive: true });
fs.writeFileSync('public/data/brands.json', JSON.stringify(manifest, null, 1) + '\n');
