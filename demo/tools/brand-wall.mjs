// Makes wall-size copies of the Home logo wall's logos (public/media/brands-color/wall/<slug>.webp) at 3x their css width (--lw = 50*sqrt(w/h)).
// A logo whose source is not wider than that gets no copy (nothing is up-scaled); fill-photos.mjs then uses the full file.
//   node tools/brand-wall.mjs
import fs from 'node:fs';
import sharp from 'sharp';
const slugs = [...fs.readFileSync('src/pages/index.html', 'utf8').matchAll(/\[\[brands slugs="([^"]+)"/g)].flatMap((m) => m[1].split(','));
const FULL = new Set(['chipotle', 'starbucks', 'hallmark']);   // measured softer at 1x-3x (edge energy < 0.9 of the full file) or no gain: keep the full file
const brands = JSON.parse(fs.readFileSync('public/data/brands.json', 'utf8'));
fs.mkdirSync('public/media/brands-color/wall', { recursive: true });
for (const s of slugs) {
  const b = brands.find((x) => x.slug === s);
  if (!b || b.nameLabel) continue;   // icon-only marks have no --lw
  const w = Math.ceil(50 * Math.sqrt(b.width / b.height) * 3);
  const out = `public/media/brands-color/wall/${s}.webp`;
  if (FULL.has(s) || b.width <= w) { fs.rmSync(out, { force: true }); console.log(s, 'skip', b.width, '<=', w); continue; }
  await sharp(`public/${b.file}`).resize({ width: w }).webp({ quality: 92, alphaQuality: 100 }).toFile(out);
  console.log(s, b.width, '->', w, fs.statSync(out).size, 'vs', fs.statSync(`public/${b.file}`).size);
}
