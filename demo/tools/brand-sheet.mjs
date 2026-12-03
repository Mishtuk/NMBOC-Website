// Contact sheet: tints each mask in the light and dark tokens. Run from demo/.
import sharp from 'sharp'; import fs from 'fs';
const M = JSON.parse(fs.readFileSync('public/data/brands.json', 'utf8'));
const C = 5, CW = 340, CH = 140, rows = Math.ceil(M.length / C);
async function half(bg, fg) {
  const comps = [];
  for (let i = 0; i < M.length; i++) {
    const m = M[i], raw = await sharp('public/' + m.file).ensureAlpha().raw().toBuffer();
    const o = Buffer.alloc(raw.length);
    const [r, g, b] = [1, 3, 5].map(k => parseInt(fg.slice(k, k + 2), 16));
    for (let p = 0; p < raw.length; p += 4) { o[p] = r; o[p + 1] = g; o[p + 2] = b; o[p + 3] = raw[p + 3]; }
    comps.push({ input: await sharp(o, { raw: { width: m.width, height: m.height, channels: 4 } }).png().toBuffer(), left: (i % C) * CW + ((CW - m.width) >> 1), top: Math.floor(i / C) * CH + ((CH - m.height) >> 1) });
  }
  return sharp({ create: { width: CW * C, height: CH * rows, channels: 3, background: bg } }).composite(comps).png().toBuffer();
}
const L = await half('#F4F5F7', '#1E3A64'), D = await half('#0F1217', '#A9C2E4');
fs.mkdirSync('../.work/shots/brands', { recursive: true });
await sharp(L).toFile('../.work/shots/brands/light.png'); await sharp(D).toFile('../.work/shots/brands/dark.png');
// corner alpha check
let bad = 0;
for (const m of M) { const { data, info } = await sharp('public/' + m.file).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); const w = info.width, h = info.height;
  for (const [x, y] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) if (data[(y * w + x) * 4 + 3] !== 0) { bad++; console.log('corner alpha != 0', m.slug); } }
console.log('corner check:', bad ? bad + ' bad' : 'all ' + M.length + ' ok');
