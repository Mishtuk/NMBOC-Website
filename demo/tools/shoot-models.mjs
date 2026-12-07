// 3D stills for photo slots nmboc.com can't fill (D16): headless Chrome shoots tour-dev.html, sharp writes WebP.
//   node tools/shoot-models.mjs [baseUrl=http://127.0.0.1:4321] [a-4 b-6 ...]   (needs `npm run serve`)
// Output: public/media/model-<a|b|c>-<1-7>-{480,960,1600}.webp, each at most MAX_KB, 4:3, no hotspots, reduced motion (no fly-to).
//   node tools/shoot-models.mjs [baseUrl] tour  -> /tour.html's loading still (r6 T3b): tour-first-{light,dark}-{wide,tall}.webp, the
// page's own first 3D frame (Anchor, phase 6) with the UI hidden. wide: the tallest desktop stage (736 px) shot 2800 px wide, cropped
// to 2.6:1; tall: the tallest 4:5 phone stage (699 px wide). The camera keeps its vertical field and is posed before the stage has a
// size, so the still drawn at the stage's height equals the canvas (tour.css "Round 6 T3b" corrects the phase band's fixed offset).
// Re-shoot when the tour models, rig or --tour colours change.
//   node tools/shoot-models.mjs [baseUrl] hero   -> the Home hero's tap-mode first paint (r6 T3): model-a-6{,-dark}-{480,960,1600}.webp
// drawn by the hero's own Stage (drawn look, cameraAt(6), HERO_K, no shift) in the site palette, light and dark. The hero camera
// keeps its vertical field at every aspect, so one 2.4:1 frame, shown object-fit: cover, equals the canvas at any stage up to 2.4:1.
// Also writes tools/hero-stills.json (heroHash) so tests/hero-model.test.mjs fails when the model changes and the stills do not.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { launch } from './qa/cdp.mjs';

const DEMO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(DEMO, 'public', 'media');
const MAX_KB = 120;
const WIDTHS = [1600, 960, 480];

// The sources the hero's drawing and stills are made from. look: also the colours (theme.js and every --tour-* value).
const HERO_SRC = ['tour/stage.js', 'tour/kit.js', 'tour/transition.js', 'hero-core.js', ...['anchor', 'common', 'site', 'retail'].map((f) => `tour/buildings/${f}.js`)];
const read = (f) => fs.readFileSync(path.join(DEMO, f), 'utf8').replace(/\r\n/g, '\n');
export function heroHash(look = false) {
  const h = createHash('sha256');
  for (const f of HERO_SRC) h.update(read(`public/js/${f}`));
  if (look) {
    h.update(read('public/js/tour/theme.js'));
    for (const f of ['public/css/site.css', 'public/css/palettes.css']) h.update((read(f).match(/--tour-[\w-]+:[^;}]+/g) || []).join(';'));
  }
  return h.digest('hex').slice(0, 12);
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await main();

async function main() {
const [base = 'http://127.0.0.1:4321', ...only] = process.argv.slice(2);
if (only[0] === 'hero') return hero(base);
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
}

// ---------- Home hero tap-mode stills (hero.js loadGL + poseOrbit, as the page builds them) ----------
async function hero(base) {
  // 2.4:1 at the hero's pixel ratio (setDpr 1.5), at the stage heights it is shown at, so the 1 px edges match the canvas's:
  // desktop and tablet (stage about 430 px tall) -> the 1600 and 960 files; phones (about 285 px) -> the 480 file (1023 px wide)
  const PR = 1.5, SIZES = [[1067, 444, [1600, 960]], [682, 284, [480]]];
  const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const report = [];
  try {
    for (const theme of ['light', 'dark']) for (const [CW, CH, widths] of SIZES) {
      await b.goto(`${base}/404.html`, { width: 1440, height: 900, reduce: true, dark: theme === 'dark' });
      await b.ev(`localStorage.setItem('nmboc-theme', '${theme}'); localStorage.removeItem('nmboc-scheme'); localStorage.removeItem('nmboc-season'); true`);
      await b.goto(`${base}/`, { width: 1440, height: 900, reduce: true, dark: theme === 'dark' });   // reduced motion: the page's own hero never starts WebGL
      const png64 = await b.ev(`(async () => {
        const { Stage } = await import('/js/tour/stage.js');
        const { readPalette } = await import('/js/tour/theme.js');
        const { HERO_K } = await import('/js/hero-core.js');
        const { cameraAt } = await import('/js/tour/transition.js');
        const cv = document.createElement('canvas');
        cv.style.cssText = 'position:fixed;left:0;top:0;width:${CW}px;height:${CH}px;z-index:99999';
        document.body.append(cv);
        const s = new Stage(cv, { reduced: true, compact: true, antialias: true, shift: () => 0 });
        s.renderer.setPixelRatio(${PR});
        s.applyPalette(readPalette());
        s.setBuilding('A', 6, true);
        s.enableProgress({ k: HERO_K });
        s.resize();
        for (let p = 0; p <= 7.01; p += 0.5) { s.setProgress(p); s.render(true); }   // hero.js warm-up (bakes every contact layer)
        s.prog.last = null;
        s.setProgress(6, { cam: true });
        const k = cameraAt(6).tgt;
        s.controls.target.set(k[0], k[1], k[2]);
        s.controls.update();
        s.render(true);
        s.render(true);
        return cv.toDataURL('image/png').split(',')[1];
      })()`);
      const png = Buffer.from(png64, 'base64');
      const name = theme === 'dark' ? 'model-a-6-dark' : 'model-a-6';
      const sizes = [];
      for (const w of widths) {
        const px = Math.round(CW * PR * (w === 960 ? 0.6 : 1));   // shown cover the frame is about 1.75x the slot wide: -480 holds 1023 px, -960 960 px
        const buf = await sharp(png).resize(px, Math.round(px / 2.4)).webp({ quality: 80, effort: 6 }).toBuffer();
        fs.writeFileSync(path.join(OUT, `${name}-${w}.webp`), buf);
        sizes.push(`${w}:${Math.round(buf.length / 1024)}KB`);
      }
      report.push(`${name} ${sizes.join(' ')}`);
    }
    fs.writeFileSync(path.join(DEMO, 'tools', 'hero-stills.json'), JSON.stringify({ hash: heroHash(true), note: 'node tools/shoot-models.mjs <base> hero' }, null, 2) + '\n');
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
      if (b.logs.length) report.push('page errors: ' + b.logs.join(' | '));
    } finally {
      await b.close();
    }
  }
  console.log(report.join('\n'));
}
