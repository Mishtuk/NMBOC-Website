// Makes the phone header logo (nmboc-mark-{blue,white}.webp): the NMBOC wordmark + compass from the real logo, with the small
// "National Maintenance and Build Out Company" line cleared (alpha 0), because that line is unreadable at phone size. Keeps transparency.
//   node tools/brand-mark.mjs
import sharp from 'sharp';
for (const c of ['blue', 'white']) {
  const { data, info } = await sharp(`public/media/brand/nmboc-logo-${c}.webp`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let y = 0; y < 86; y++) for (let x = 270; x < info.width; x++) data[(y * info.width + x) * 4 + 3] = 0;   // text block: x >= 270, y < 86
  await sharp(data, { raw: info }).webp({ quality: 92, alphaQuality: 100 }).toFile(`public/media/brand/nmboc-mark-${c}.webp`);
}
