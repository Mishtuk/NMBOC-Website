// Build the concept pages: stamp src/pages into public/ with the kit's stamp tool, fill photo markers, generate the search
// pages (jobs, states, news) and write the search-ready head, JSON-LD, sitemap.xml and robots.txt (refine-2 section 9).
//   node tools/build.mjs        (the kit is read by path, never copied: KIT env or V:/BaseWebsiteTemplate)
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const kit = process.env.KIT || 'V:/BaseWebsiteTemplate';
const { stamp } = await import(pathToFileURL(path.join(kit, 'tools', 'stamp.mjs')).href);
console.log('stamped ' + stamp().join(', '));
// brand-work.json first: fill-photos turns a brand's logo tile into a link when the brand has a page, and brand-viewer.js reads it
const { writeBrandWork, writeJobLog } = await import('./seo-pages.mjs');
for (const tool of ['tools/placeholders.mjs', 'tools/photo-index.mjs', 'tools/fill-photos.mjs']) {
  if (tool.endsWith('fill-photos.mjs')) { writeBrandWork(); writeJobLog(); }   // joblog.json: the Job log rows and job pages for the Home news cards
  const r = spawnSync(process.execPath, [tool], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
const { generate } = await import('./seo-pages.mjs');
generate({ stamp });
// last of the page builders: wraps the no-break phrases in every page, the generated job, state and news pages included (refine-2 5.3)
{ const n = spawnSync(process.execPath, ['tools/nobr.mjs'], { stdio: 'inherit' }); if (n.status !== 0) process.exit(n.status ?? 1); }
// share images (review N5): 1200x630 crops + manifest, read by seo.mjs for og:image
{ const o = spawnSync(process.execPath, ['tools/og-images.mjs'], { stdio: 'inherit' }); if (o.status !== 0) process.exit(o.status ?? 1); }
const r = spawnSync(process.execPath, ['tools/seo.mjs'], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status ?? 1);
// last: the column grows on wide monitors (site.css --max: clamp(76rem, 62.5vw, 100rem), 1216 px up to 1946 px wide, 1600 px
// from 2560), so a slot written as a fixed px or rem width in `sizes` is really that width x clamp(1, 100vw / 1945.6, 1600 / 1216).
// Say so, or the browser picks a file too small and the photo goes soft. Fixed slots outside the column only over-ask, by 32 % at most.
{
  const fs = await import('node:fs');
  const grow = (sizes) => sizes.split(',').map((s) => s.trim().replace(/(?<![\w.(])(\d+(?:\.\d+)?)(px|rem)$/, (m, n, u) => { const px = u === 'rem' ? n * 16 : +n; return `clamp(${px}px, ${Math.ceil(px / 1.9456) / 10}vw, ${Math.ceil(px * 1600 / 1216)}px)`; })).join(', ');
  let n = 0;
  for (const f of fs.readdirSync('public', { recursive: true })) {
    if (!String(f).endsWith('.html')) continue;
    const p = path.join('public', String(f)), s = fs.readFileSync(p, 'utf8'), t = s.replace(/\b(image)?sizes="([^"]*)"/g, (m, i, v) => (i ? m : `sizes="${grow(v)}"`));
    if (t !== s) { fs.writeFileSync(p, t); n++; }
  }
  console.log(`sizes: fixed widths follow the column in ${n} pages`);
}
