// Adds NMBOC's own brand photos (downloads/media/brands/<brand-slug>/) to demo/public/media + data/media.json.
// Existing gallery photos that show a brand's store get `brand` (+ `finish`) tags only. Run from repo root: node demo/tools/brand-photos.mjs
import sharp from '../node_modules/sharp/lib/index.js';
import fs from 'fs';
const mf = 'demo/data/media.json', O = 'demo/public/media/';
const raw = fs.readFileSync(mf, 'utf8'), crlf = raw.includes('\r\n');
const media = JSON.parse(raw);
// [slug, brand slug, file under downloads/media/brands/, source URL, alt, finish, focal y, options {master: upscaled png (Real-ESRGAN x4plus) used as the master, crop: sharp extract box on it}]
const GAL = 'https://www.nmboc.com/wp-content/uploads/2026/06/';
const NEW = [
  ['brand-ulta-storefront', 'ulta-beauty', 'ulta-beauty/ulta-beauty-storefront-2022-nmboc-gallery.jpg', GAL + 'Completed-Projects-Ulta-5.25.22-1.jpg',
    'Ulta Beauty storefront with its sign up and an opening-soon banner while crews finish the entrance glass', 'finished', 0.5],
  ['brand-michaels-storefront', 'michaels', 'michaels/michaels-storefront-nmboc-gallery.jpg', GAL + 'Completed-Projects-4-scaled.jpeg',
    'Michaels storefront with its red sign under a blue sky and a crosswalk in front', 'finished', 0.5],
  ['brand-michaels-brick', 'michaels', 'michaels/michaels-brick-storefront-2022-nmboc-gallery.jpg', GAL + 'Completed-Projects-Middletown-Strip-Mall-5.25.22-5.jpg',
    'Michaels storefront in brick with young trees along the walk and an empty parking lot', 'finished', 0.5],
  ['brand-tjmaxx-storefront', 'tj-maxx', 'tj-maxx/tj-maxx-storefront-nmboc-gallery.jpg', GAL + 'Completed-Projects-9-scaled.jpeg',
    'TJ Maxx storefront with its red sign and a crosswalk in front, under a blue sky', 'finished', 0.5],
  ['brand-cava-storefront', 'cava', 'cava/cava-storefront-nmboc-gallery.jpg', GAL + 'Completed-Projects-IMG_0582-scaled.jpeg',
    'CAVA storefront with its grey sign above brick and a wall of windows', 'finished', 0.5],
  // 640x480 original: Real-ESRGAN master (x4plus, checked: sign text clean), cropped to drop another tenant's sign at the left edge
  ['brand-petco-storefront', 'petco', 'petco/petco-storefront-2022-nmboc-gallery.jpg', GAL + 'Completed-Projects-Troy-Hills-5.25.22-2.jpg',
    'Petco storefront with its sign up, scaffolding at the stone piers and a construction fence in front of the entrance', 'progress', 0.5,
    { master: 'petco/petco-storefront-2022-nmboc-gallery-x4.png', crop: { left: 330, top: 0, width: 2230, height: 1920 } }],
  // Instagram pass 5 (2026-12-05), NMBOC's own posts; originals are 1440 px wide, so no upscale. Camera date stamps cropped off.
  ['brand-fivebelow-staten-island-front', 'five-below', 'five-below/CyTLsP5Mf8r_1.jpg', 'https://www.instagram.com/nmboc_/p/CyTLsP5Mf8r/',
    'Five Below storefront with its blue sign, grand-opening banner on the windows and young trees along the walk', 'finished', 0.45,
    { crop: { left: 0, top: 0, width: 1440, height: 950 } }],
  ['brand-fivebelow-staten-island-inside', 'five-below', 'five-below/CyTLsP5Mf8r_2.jpg', 'https://www.instagram.com/nmboc_/p/CyTLsP5Mf8r/',
    'Inside a finished Five Below with the New and Now wall, stocked shelves and display towers', 'finished', 0.45,
    { crop: { left: 0, top: 0, width: 1440, height: 950 } }],
  ['brand-fivebelow-gaithersburg-wall', 'five-below', 'five-below/CgIR60aM2Y0_3.jpg', 'https://www.instagram.com/nmboc_/p/CgIR60aM2Y0/',
    'Five Below fit-out with colour wall graphics up, white display tables assembled and fixtures still being set', 'progress', 0.5],
  ['brand-fivebelow-gaithersburg-floor', 'five-below', 'five-below/CgIR60aM2Y0_4.jpg', 'https://www.instagram.com/nmboc_/p/CgIR60aM2Y0/',
    'Five Below sales floor nearing opening, with New and Now graphics on the red wall and cartons waiting to be unpacked', 'progress', 0.5],
  ['brand-dds-cheltenham-shell', 'dds-discounts', 'dds-discounts/Cq6XG6hLoWR_2.jpg', 'https://www.instagram.com/nmboc_/p/Cq6XG6hLoWR/',
    'Storefront under construction with blue weather barrier and plywood sheathing over the new entrance canopy, a bare tree and wet pavement in front', 'progress', 0.4],
  ['brand-dds-cheltenham-floor', 'dds-discounts', 'dds-discounts/Cq6XG6hLoWR_1.jpg', 'https://www.instagram.com/nmboc_/p/Cq6XG6hLoWR/',
    'Wide empty sales floor with new flooring down, lifts and material pallets at the far end and an NMBOC trash cart in front', 'progress', 0.5],
  ['brand-starbucks-galloway-demo', 'starbucks', 'starbucks/CscGU-mLaQG_1.jpg', 'https://www.instagram.com/nmboc_/p/CscGU-mLaQG/',
    'Former bank space gutted to the slab with ductwork and wiring exposed and insulation showing in the exterior wall', 'progress', 0.45],
];
// existing photos that show a brand's store (sign or alt text names the brand)
const TAG = { 'comp-ulta': ['ulta-beauty', 'finished'], 'comp-homesense': ['homesense', 'finished'], 'comp-burlington': ['burlington', 'finished'] };
for (const [slug, brand, file, source, alt, finish, fy, opt = {}] of NEW) {
  const src = `downloads/media/brands/${opt.master || file}`;
  const base = opt.crop ? sharp(src).extract(opt.crop) : sharp(src).rotate();
  const meta = opt.crop ? { width: opt.crop.width, height: opt.crop.height } : await sharp(src).rotate().metadata();
  const buf = await base.toBuffer();
  const sizes = [480, 960, 1600].filter((w) => w <= meta.width);
  for (const w of sizes) await sharp(buf).resize({ width: w, withoutEnlargement: true }).toColourspace('srgb').webp({ quality: 72 }).toFile(`${O}${slug}-${w}.webp`);
  const e = { slug, sizes, width: meta.width, height: meta.height, source, sourcePage: 'gallery', category: 'brand', phase: finish === 'finished' ? 6 : 4, focal: { x: 0.5, y: fy }, alt, brand, finish, ...(opt.master ? { upscaled: true } : {}) };
  const i = media.findIndex((m) => m.slug === slug);
  if (i < 0) media.push(e); else media[i] = e;
}
const JOB = { 'brand-fivebelow-staten-island-front': 'strip-staten-island-ny', 'brand-fivebelow-staten-island-inside': 'strip-staten-island-ny', 'brand-fivebelow-gaithersburg-wall': 'strip-gaithersburg-md', 'brand-fivebelow-gaithersburg-floor': 'strip-gaithersburg-md', 'brand-dds-cheltenham-shell': 'strip-cheltenham-pa', 'brand-dds-cheltenham-floor': 'strip-cheltenham-pa', 'brand-starbucks-galloway-demo': 'pad-galloway-nj' };   // photos of a job page (data/job-meta.json)
for (const m of media) if (JOB[m.slug]) m.job = JOB[m.slug];
for (const m of media) if (TAG[m.slug]) [m.brand, m.finish] = TAG[m.slug];
fs.writeFileSync(mf, JSON.stringify(media, null, 2).replace(/\n/g, crlf ? '\r\n' : '\n'));
console.log('brand photos', media.filter((m) => m.brand).length);
