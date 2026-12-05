// 3D stills for photo slots nmboc.com can't fill (D16): headless Chrome shoots tour-dev.html, sharp writes WebP.
//   node tools/shoot-models.mjs [baseUrl=http://127.0.0.1:4321] [a-4 b-6 ...]   (needs `npm run serve`)
// Output: public/media/model-<a|b|c>-<1-7>-{480,960,1600}.webp, each at most MAX_KB, 4:3, no hotspots, reduced motion (no fly-to).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { launch } from './cdp.mjs';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'media');
const MAX_KB = 120;
const WIDTHS = [1600, 960, 480];
const [base = 'http://127.0.0.1:4321', ...only] = process.argv.slice(2);
const todo = only.length ? only : ['a', 'b', 'c'].flatMap((b) => [1, 2, 3, 4, 5, 6, 7].map((n) => `${b}-${n}`));

async function webp(png, w, name) {
  const img = sharp(png).resize(w, Math.round((w * 3) / 4), { fit: 'cover' });
  for (let q = 74; q >= 40; q -= 6) {
    const buf = await img.clone().webp({ quality: q, effort: 6 }).toBuffer();
    if (buf.length <= MAX_KB * 1024 || q <= 40) { fs.writeFileSync(path.join(OUT, `${name}-${w}.webp`), buf); return { q, kb: Math.round(buf.length / 1024) }; }
  }
}

fs.mkdirSync(OUT, { recursive: true });
const b = await launch({ args: ['--ignore-gpu-blocklist'] });
try {
  await b.goto(`${base}/tour-dev.html?noteaser`, { width: 1700, height: 1300, reduce: true });
  for (let i = 0; i < 100 && !(await b.ev("document.documentElement.dataset.ready === '1'")); i++) await b.sleep(100);
  await b.ev(`(() => { const s = document.createElement('style');
    s.textContent = '#tour .tour-stage{aspect-ratio:auto!important;width:1600px!important;height:1200px!important;max-height:none!important;border:0!important;border-radius:0!important}'
      + '#tour .tour-hotspots,#tour .tour-hint,#tour .tour-tools,#tour .tour-pad,#tour .tour-toast,#tour .tour-card,#tour .tour-pause,#tour .tour-band,#tour .tour-phase-flag{display:none!important}'
      + 'main{max-width:none!important;padding:0!important}header,h2,#teaser,[data-still]{display:none!important}#tour .tour-stage::after{display:none}';
    document.head.append(s); window.dispatchEvent(new Event('resize')); return 1; })()`);
  await b.sleep(400);
  const report = [];
  for (const key of todo) {
    const [bld, n] = key.split('-');
    await b.ev(`(async () => { const t = window.tour; t.setBuilding('${bld.toUpperCase()}'); t.setPhase(${n}); document.querySelector('#tour [data-act="reset"]')?.click(); return 1; })()`);
    await b.sleep(700);
    const rect = await b.ev("(() => { const r = document.querySelector('#tour .tour-stage').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()");
    const png = await b.shot(rect);
    const sizes = [];
    for (const w of WIDTHS) sizes.push(`${w}:${(await webp(png, w, `model-${key}`)).kb}KB`);
    report.push(`${key} ${sizes.join(' ')}`);
  }
  console.log(report.join('\n'));
  if (b.logs.length) console.log('page errors:', b.logs.join(' | '));
} finally {
  await b.close();
}
