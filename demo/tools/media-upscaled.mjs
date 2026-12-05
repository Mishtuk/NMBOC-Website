// Rebuilds site webps for photos whose original is smaller than the biggest display need, from Real-ESRGAN masters in
// downloads/media/upscaled/<slug>.png (x4plus, downscaled to the needed width; see .work/upscale). Sets "upscaled": true,
// width/height (the master's) and sizes in media.json. Run from repo root: node demo/tools/media-upscaled.mjs slug1 slug2 ...
import sharp from '../node_modules/sharp/lib/index.js';
import fs from 'node:fs';
const MEDIA = 'demo/data/media.json', O = 'demo/public/media/', LADDER = [480, 640, 960, 1600, 2400];
const raw = fs.readFileSync(MEDIA, 'utf8'), crlf = raw.includes('\r\n');
const media = JSON.parse(raw);
for (const slug of process.argv.slice(2)) {
  const e = media.find((m) => m.slug === slug), src = `downloads/media/upscaled/${slug}.png`;
  const meta = await sharp(src).metadata();
  const old = fs.readdirSync(O).filter((f) => new RegExp(`^${slug}-\d+\.webp$`).test(f));
  let sizes = LADDER.filter((w) => w <= meta.width && (w !== 640 || e.category === 'news'));
  if (meta.width > sizes.at(-1)) sizes.push(meta.width);
  for (const f of old) fs.unlinkSync(O + f);
  for (const w of sizes) await sharp(src).resize({ width: w }).toColourspace('srgb').webp({ quality: e.category === 'news' ? 78 : 72 }).toFile(`${O}${slug}-${w}.webp`);
  Object.assign(e, { sizes, width: meta.width, height: meta.height, upscaled: true });
  console.log(slug, sizes.join(','));
}
const text = JSON.stringify(media, null, raw.match(/\[\r?\n( +)\{/)[1].length).replace(/\n/g, crlf ? '\r\n' : '\n') + (/\n$/.test(raw) ? (crlf ? '\r\n' : '\n') : '');
fs.writeFileSync(MEDIA, text);
