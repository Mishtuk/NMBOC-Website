// Q3 picks batch 1: 15 non-job photos from nmboc.com's own uploads (downloads/media/q3/nmboc/, gitignored originals) -> demo/public/media
// webps (480/768/960/1600 at q72, sRGB, metadata stripped, never wider than the crop, `max` or `master`) + upserts ONLY its own slugs in
// demo/data/media.json. Crops are pixel boxes on the original; enhanced masters (Real-ESRGAN of the real photo only) go in `master`.
// Run from anywhere: node demo/tools/q3-photos.mjs     (nothing is placed on a page here; pages pick photos by slug later)
import sharp from '../node_modules/sharp/lib/index.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = path.join(REPO, 'downloads/media/q3/nmboc') + '/', O = path.join(REPO, 'demo/public/media') + '/', MF = path.join(REPO, 'demo/data/media.json');
const UP = 'https://www.nmboc.com/wp-content/uploads/2026/06/', LADDER = [480, 768, 960, 1600];
const c = (left, top, width, height) => ({ left, top, width, height });
// {slug, file, category, phase, alt, focal:[x,y], crop?, master?, max?}; source = UP + file, sourcePage 'gallery'. Alts name no tenant.
export const ROWS = [
  { slug: 'cons-steel-frame-crane', file: 'FC-14-scaled.jpg', category: 'construction', phase: 2, focal: [.40, .45],
    alt: 'Steel frame of a new retail building going up beside a mobile crane, behind a fenced site' },
  // max 960: a face can be recognised at 1600 (checked on the 100% sheet), so the top rung is held back
  { slug: 'maint-facade-lift', file: 'Maintenance-1-scaled.jpg', category: 'maintenance', phase: 7, focal: [.60, .35], max: 960,
    alt: 'Boom lift at a stone-trimmed shopping-center facade under repair' },
  { slug: 'build-reface-yellow-band', file: '3B86ABA6-7FB7-482C-9531-6D3D1842D137-1-scaled.jpeg', category: 'buildout', phase: 2, focal: [.45, .50], crop: c(0, 0, 1940, 1455),
    alt: 'Store front being renovated behind a construction fence, a new yellow band over the entrance' },
  { slug: 'build-facade-wrap', file: '18A7A019-B07B-4EA5-8EB2-B06A6F392C18-1-scaled.jpeg', category: 'buildout', phase: 3, focal: [.50, .45], crop: c(0, 40, 1800, 1350),
    alt: 'Shopping-center store front with its new parapet in house wrap and new dark awnings' },
  { slug: 'cons-roofline-parapet', file: '9e4cb11a-8437-4441-b78b-e85893724087-1.jpg', category: 'construction', phase: 2, focal: [.55, .45],
    alt: 'New parapet framing seen from the roof, a lift and the parking lot below' },
  { slug: 'build-atrium-entry', file: 'A5735A7F-FBE5-4C64-B3EC-4B0BE63F767A-1.jpeg', category: 'buildout', phase: 4, focal: [.50, .55], max: 768,
    alt: 'Two-story glass entry inside a store under fit-out, saw stand and materials on the slab' },
  { slug: 'build-entry-doors-framing', file: '515439780_1257553882605296_53130626280453223_n.jpg', category: 'buildout', phase: 4, focal: [.50, .60],
    alt: 'Steel stud framing above a new pair of automatic sliding entry doors, seen from inside' },
  { slug: 'build-burlington-facade-banner', file: '1752433216761-2.jpeg', category: 'buildout', phase: 2, focal: [.50, .55],
    alt: 'Store facade refaced in white behind a fence with an NMBOC site banner and a now-hiring sign' },
  { slug: 'build-burlington-facade-lift', file: '1752433216609-1.jpeg', category: 'buildout', phase: 2, focal: [.55, .40],
    alt: 'Crew in two lifts refacing a white store facade, NMBOC banner on the site fence' },
  { slug: 'comp-village-tower', file: 'Completed-Projects-Greene-Turtle.jpg', category: 'completed', phase: 6, focal: [.55, .40],
    alt: 'Brick shopping village with a clock tower, lawn and a curved brick path in evening light' },
  { slug: 'comp-strip-dusk-stone', file: 'Completed-Projects-Middletown-Strip-Mall-5.25.22-2.jpg', category: 'completed', phase: 6, focal: [.40, .55],
    alt: 'Stone-and-glass anchor store front at dusk over an empty parking lot' },
  { slug: 'comp-strip-green-market', file: 'Completed-Projects-Middletown-Strip-Mall-5.25.22-3.jpg', category: 'completed', phase: 6, focal: [.45, .50],
    alt: 'Green and brick strip-center store fronts with awnings and bunting at dusk' },
  { slug: 'comp-strip-brick-row', file: 'Completed-Projects-Middletown-Strip-Mall-5.25.22-8.jpg', category: 'completed', phase: 6, focal: [.50, .45],
    alt: 'New brick strip center with three store fronts and an empty parking lot under a clear sky' },
  { slug: 'comp-boardwalk-front', file: 'Completed-Projects-IMG_0576-scaled.jpeg', category: 'completed', phase: 6, focal: [.55, .50],
    alt: 'Wood-and-white restaurant front at the entrance of a boardwalk-style shopping walk' },
  { slug: 'comp-timber-restaurant', file: 'Completed-Projects-IMG_0579-scaled.jpeg', category: 'completed', phase: 6, focal: [.45, .45],
    alt: 'Restaurant front with a reclaimed-wood sign panel and a timber pergola over the entry' },
];

export const widthOf = (w, r) => Math.min(w, r.max ?? Infinity);   // widest rung allowed for a row whose picture is w px wide
export async function build(rows = ROWS) {
  const raw = fs.readFileSync(MF, 'utf8'), crlf = raw.includes('\r\n'), media = JSON.parse(raw);
  fs.mkdirSync(O, { recursive: true });
  for (const r of rows) {
    const from = r.master ? path.join(REPO, 'downloads/media/q3/upscaled', r.master) : SRC + r.file;
    let buf = await sharp(from).rotate().toBuffer();                       // bake EXIF turn first so crop boxes are on the displayed picture
    if (r.crop) buf = await sharp(buf).extract(r.crop).toBuffer();
    const m = await sharp(buf).metadata(), top = widthOf(m.width, r), sizes = LADDER.filter((w) => w <= top);
    for (const w of sizes) await sharp(buf).resize({ width: w, withoutEnlargement: true }).toColourspace('srgb').webp({ quality: 72 }).toFile(`${O}${r.slug}-${w}.webp`);
    const e = { slug: r.slug, sizes, width: m.width, height: m.height, source: UP + r.file, sourcePage: 'gallery', category: r.category, phase: r.phase, focal: { x: r.focal[0], y: r.focal[1] }, alt: r.alt, ...(r.master ? { upscaled: true } : {}) };
    const i = media.findIndex((x) => x.slug === r.slug);
    if (i < 0) media.push(e); else media[i] = e;
  }
  fs.writeFileSync(MF, JSON.stringify(media, null, 2).replace(/\n/g, crlf ? '\r\n' : '\n'));
  return media.length;
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log('media.json entries', await build());
