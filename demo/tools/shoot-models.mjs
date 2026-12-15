// 3D stills for photo slots nmboc.com can't fill (D16): headless Chrome shoots tour-dev.html, sharp writes WebP.
//   node tools/shoot-models.mjs [baseUrl=http://127.0.0.1:4321] [a-4 b-6 ...]   (needs `npm run serve`)
// Output: public/media/model-<a|b|c>-<1-7>-{480,768,960,1600}.webp; e-6 f-6 g-6: the real jobs' own models (as built, no phase; r6 ad-2 item 4), each at most MAX_KB, 4:3, no hotspots, reduced motion (no fly-to).
//   node tools/shoot-models.mjs [baseUrl] tour  -> /tour.html's loading still (r6 T3b): tour-first-{light,dark}-{wide,tall}.webp (+ tall-780), the
// page's own first 3D frame (Anchor, phase 6) with the UI hidden. wide: the tallest desktop stage (736 px) shot 2800 px wide, cropped
// to 2.6:1; tall: the tallest 4:5 phone stage (699 px wide). The camera keeps its vertical field and is posed before the stage has a
// size, so the still drawn at the stage's height equals the canvas (tour.css "Round 6 T3b" corrects the phase band's fixed offset).
// Re-shoot when the tour models, rig or --tour colours change.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { launch } from './qa/cdp.mjs';

const DEMO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(DEMO, 'public', 'media');
const MAX_KB = 120;
const WIDTHS = [1600, 960, 768, 480];
const ZOOM_OUT = { b: 1 };   // r6 t4b: the Strip center's framing is for a wide stage; on a 4:3 still it showed only roof, so one zoom step back

// The sources the Home hero's drawing (tools/blueprint.mjs) is made from.
const HERO_SRC = ['tour/stage.js', 'tour/kit.js', 'tour/transition.js', 'hero-core.js', ...['anchor', 'common', 'site', 'retail'].map((f) => `tour/buildings/${f}.js`)];
const read = (f) => fs.readFileSync(path.join(DEMO, f), 'utf8').replace(/\r\n/g, '\n');
export function heroHash() {   // the drawing takes its colours from CSS (--tour-line), so only geometry and camera count
  const h = createHash('sha256');
  for (const f of HERO_SRC) h.update(read(`public/js/${f}`));
  return h.digest('hex').slice(0, 12);
}
// The sources /tour.html's loading still is made from (r6 T4): the Anchor at phase 6 in the realistic look, the tour's rig and
// framing, its layout CSS and every --tour-* colour. tests/tour-still.test.mjs fails when these change and the stills do not.
const TOUR_SRC = [...['stage', 'kit', 'real', 'transition', 'theme', 'index', 'ui', 'first'].map((f) => `public/js/tour/${f}.js`),
  ...['anchor', 'common', 'site', 'retail', 'hq'].map((f) => `public/js/tour/buildings/${f}.js`), 'public/css/still.css', 'public/css/tour.css'];
export function tourHash() {
  const h = createHash('sha256');
  for (const f of TOUR_SRC) h.update(read(f));
  for (const f of ['public/css/site.css', 'public/css/palettes.css']) h.update((read(f).match(/--tour-[\w-]+:[^;}]+/g) || []).join(';'));
  return h.digest('hex').slice(0, 12);
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await main();

async function main() {
const [base = 'http://127.0.0.1:4321', ...only] = process.argv.slice(2);
if (only[0] === 'tour') return tourFirst(base);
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
    // r7 K1: no Reset click. Under reduced motion a building or phase change is one cut to that view, framing included (stage.js setPhase)
    await b.ev(`(async () => { const t = window.tour; t.setBuilding('${bld.toUpperCase()}'); ${'abc'.includes(bld) ? `t.setPhase(${n});` : ''}
      for (let i = 0; i < ${ZOOM_OUT[bld] || 0}; i++) { await new Promise((r) => setTimeout(r, 300)); document.querySelector('#tour [data-act="zoomout"]')?.click(); } return 1; })()`);
    await b.sleep(700);
    // r10: scrolled into view first. An as-built model's note above the stage pushed its foot below the viewport, and e-6, f-6, g-6 came out with a blank strip along the bottom
    const rect = await b.ev("(() => { const el = document.querySelector('#tour .tour-stage'); el.scrollIntoView(); const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; })()");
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
}

// ---------- /tour.html loading stills (r6 T3b) ----------
async function tourFirst(base) {
  const SHOTS = [['wide', 2800, 1080, 1.5], ['tall', 699, 1500, 1.5]];
  const report = [];
  for (const theme of ['light', 'dark']) for (const [kind, W, H, dpr] of SHOTS) {
    const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    try {
      await b.goto(`${base}/404.html`, { width: W, height: H, dpr, reduce: true, dark: theme === 'dark' });
      await b.ev(`localStorage.setItem('nmboc-theme', '${theme}'); localStorage.removeItem('nmboc-scheme'); localStorage.removeItem('nmboc-season'); true`);
      await b.goto(`${base}/tour.html`, { width: W, height: H, dpr, reduce: true, dark: theme === 'dark' });
      for (let i = 0; i < 300 && (await b.ev("document.querySelector('[data-stage]').dataset.state || ''")) !== '3d'; i++) await b.sleep(100);
      await b.sleep(2500);
      // visibility, not display: the band's height sets the camera's top inset
      await b.ev(`(() => { const s = document.createElement('style'); s.textContent = 'body *{visibility:hidden!important}.tour-canvas{visibility:visible!important}'; document.head.append(s); return 1; })()`);
      await b.sleep(300);
      const r = await b.ev("(() => { const r = document.querySelector('.tour-stage').getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; })()");
      let img = sharp(await b.shot(r));
      if (kind === 'wide') { const h = Math.round(r.height * dpr), w = Math.round(h * 2.6); img = img.extract({ left: Math.round((r.width * dpr - w) / 2), top: 0, width: w, height: h }); }
      const buf = await img.webp({ quality: 72, effort: 6 }).toBuffer();
      const name = `tour-first-${theme}-${kind}.webp`;
      fs.writeFileSync(path.join(OUT, name), buf);
      report.push(`${name} ${Math.round(r.width)}x${Math.round(r.height)} ${Math.round(buf.length / 1024)}KB`);
      if (kind === 'tall') {   // r9 Final (S12): a 780 px wide copy for 2x phones (tour.html preload imagesrcset + tour.css image-set, both 2x / 3x)
        const small = await sharp(buf).resize(780).webp({ quality: 72, effort: 6 }).toBuffer();
        fs.writeFileSync(path.join(OUT, `tour-first-${theme}-tall-780.webp`), small);
        report.push(`tour-first-${theme}-tall-780.webp ${Math.round(small.length / 1024)}KB`);
      }
      if (b.logs.length) report.push('page errors: ' + b.logs.join(' | '));
    } finally {
      await b.close();
    }
  }
  fs.writeFileSync(path.join(DEMO, 'tools', 'tour-stills.json'), JSON.stringify({ hash: tourHash(), note: 'node tools/shoot-models.mjs <base> tour' }, null, 2) + '\n');
  console.log(report.join('\n'));
}
