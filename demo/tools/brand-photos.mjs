// Adds NMBOC's own brand photos (downloads/media/brands/<brand-slug>/) to demo/public/media + data/media.json.
// Existing gallery photos that show a brand's store get `brand` (+ `finish`) tags only. Run from repo root: node demo/tools/brand-photos.mjs
import sharp from '../node_modules/sharp/lib/index.js';
import fs from 'fs';
const mf = 'demo/data/media.json', O = 'demo/public/media/';
const media = JSON.parse(fs.readFileSync(mf));
// [slug, brand slug, file under downloads/media/brands/, source URL, alt, finish, focal y]
const NEW = [
  ['brand-ulta-storefront', 'ulta-beauty', 'ulta-beauty/ulta-beauty-storefront-2022-nmboc-gallery.jpg',
    'https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Ulta-5.25.22-1.jpg',
    'Ulta Beauty storefront with its sign up and an opening-soon banner while crews finish the entrance glass', 'finished', 0.5],
];
// existing photos that show a brand's store (sign or alt text names the brand)
const TAG = { 'comp-ulta': ['ulta-beauty', 'finished'], 'comp-homesense': ['homesense', 'finished'], 'comp-burlington': ['burlington', 'finished'] };
for (const [slug, brand, file, source, alt, finish, fy] of NEW) {
  const src = `downloads/media/brands/${file}`;
  const meta = await sharp(src).rotate().metadata();
  for (const w of [480, 960, 1600]) await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).toColourspace('srgb').webp({ quality: 72 }).toFile(`${O}${slug}-${w}.webp`);
  const e = { slug, sizes: [480, 960, 1600], width: meta.width, height: meta.height, source, sourcePage: 'gallery', category: 'brand', phase: 6, focal: { x: 0.5, y: fy }, alt, brand, finish };
  const i = media.findIndex((m) => m.slug === slug);
  if (i < 0) media.push(e); else media[i] = e;
}
for (const m of media) if (TAG[m.slug]) [m.brand, m.finish] = TAG[m.slug];
fs.writeFileSync(mf, JSON.stringify(media, null, 2));
console.log('brand photos', media.filter((m) => m.brand).length);
