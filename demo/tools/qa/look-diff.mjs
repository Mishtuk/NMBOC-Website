// LOOK guard: same-look check for the perf round. Shoots a fixed set of screens with the real GPU, saves them, and compares a later run to them.
//   node tools/qa/look-diff.mjs --save <dir>                 shoot the set into <dir> (PNG + shots.json)
//   node tools/qa/look-diff.mjs --compare <dir> [--tol 8] [--only=home-p4,tour-E]   shoot again, print per shot: % pixels whose channel
//        difference exceeds --tol (0-255, default 8) and the mean abs delta (0-255, all channels); diff images -> .work/perf/look-diff/
// Run from demo/, server already on http://127.0.0.1:4321 (--base=URL to change). One Chrome at a time, closed after each scene.
// Set: Home 1664x1021 DPR 1.5 hero phase 0 / 4 / 7 (stage in view, 3D settled), Home 390x844 DPR 2 top, Tour 1664x1021 building A phases 1 / 4 / 7
// and job E, Home + Tour dark, About + Projects tops. Freezing: each shot waits until two screenshots 400 ms apart are byte-identical (max 20 s),
// slideshows are paused first; the hero is scrolled and settled by its own --phi; the Tour by data-tour-mode=3d plus the same stable check.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { launch } from './cdp.mjs';

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const eq = (n) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || '').slice(n.length + 3);
const base = eq('base') || 'http://127.0.0.1:4321';
const only = eq('only') ? eq('only').split(',') : null;
const TOL = Number(arg('tol', 8));
const save = arg('save'), cmp = arg('compare');
if (!save === !cmp) { console.error('usage: look-diff.mjs --save <dir> | --compare <dir> [--tol 8] [--only=a,b]'); process.exit(2); }
const WORK = resolve(dirname(fileURLToPath(import.meta.url)), '../../../.work/perf');
const OUT = join(WORK, 'look-diff');
const GPU = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'];   // as hero-perf.mjs / bench.mjs
delete process.env.GL;   // never SwiftShader here: the look is the real GPU's
const say = (...a) => console.error('[look]', ...a);

const LAPTOP = { width: 1664, height: 1021, dpr: 1.5 }, PHONE = { width: 390, height: 844, dpr: 2 };
// phase -> share of the hero's scroll run (measured: --phi 0.00 / 4.0 / 7.00 at these shares, 1664x1021)
const HERO_AT = { 0: 0, 4: 0.578, 7: 1 };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const same = (a, c) => a.length === c.length && a.equals(c);
// Two screenshots 400 ms apart must match byte for byte; keeps the last one if the page never stops moving.
async function stable(b) {
  let a = await b.shot();
  for (let i = 0; i < 50; i++) { await sleep(400); const c = await b.shot(); if (same(a, c)) return { png: c, stable: true }; a = c; }
  return { png: a, stable: false };
}
const pauseSlides = (b) => b.ev(`(() => { for (const p of document.querySelectorAll('.slides-play')) if (p.getAttribute('aria-label') === 'Pause slideshow') p.click(); return 1; })()`);
const glReady = (b, sel, attr) => b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => { const e = document.querySelector('${sel}'); (e && e.hasAttribute('${attr}')) || performance.now() - t0 > 20000 ? r(!!(e && e.hasAttribute('${attr}'))) : setTimeout(f, 100); }; f(); })`);
const tourReady = (b) => b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => { const m = document.querySelector('[data-tour-mode]')?.getAttribute('data-tour-mode'); m && m !== 'loading' || performance.now() - t0 > 30000 ? r(m) : setTimeout(f, 100); }; f(); })`);
// hero --phi stops changing (as hero-shots.mjs settle())
const phiSettle = (b) => b.ev(`new Promise((res) => { const r = document.querySelector('.build__fill'); let v = '', n = 0, t0 = performance.now();
  const f = () => { const x = r.style.getPropertyValue('--phi'); n = x === v ? n + 1 : 0; v = x; if (n > 8 || performance.now() - t0 > 15000) res(x); else setTimeout(f, 60); }; f(); })`);

// The header shadow (.is-scrolled, set by an IntersectionObserver) in about 1 load in 15 does not follow the scroll (site quirk, not a look change; a 1 % diff band under the header): wait for it, nudge once, else the shot is retaken
const headSync = async (b) => {
  const ok = () => b.ev(`(() => { const h = document.querySelector('.site-head'); return !h || h.classList.contains('is-scrolled') === (scrollY > 1); })()`);
  for (let i = 0; i < 10; i++) { if (await ok()) return i ? 'late' : 'ok'; await b.sleep(200); }
  await b.ev('scrollBy(0, 1); true'); await b.sleep(300); await b.ev('scrollBy(0, -1); true'); await b.sleep(500);
  return (await ok()) ? 'nudged' : 'WRONG';
};
const fresh = async (b, path, vp, dark) => {   // about:blank first so a same-document hash change cannot skip the load event
  await b.goto('about:blank', { ...vp });
  await b.goto(base + path, { ...vp, dark });
};
async function home(b, vp, dark, phase) {
  await fresh(b, '/', vp, dark);
  await b.ev('scrollTo(0, 2); true');   // a scroll starts WebGL loading
  const gl = await glReady(b, '.build', 'data-gl');
  const [y0, y1] = await b.ev(`(() => { const r = document.querySelector('.build'); const t = r.getBoundingClientRect().top + scrollY; return [Math.max(0, t - 80), t + r.offsetHeight - innerHeight]; })()`);
  await b.ev(`scrollTo(0, ${Math.round(y0 + (y1 - y0) * HERO_AT[phase])}); true`);
  await b.sleep(600);
  const phi = await phiSettle(b);
  await pauseSlides(b);
  return { gl, phi, head: await headSync(b) };
}
async function plain(b, path, vp, dark) {
  await fresh(b, path, vp, dark);
  await b.sleep(2500);
  await pauseSlides(b);
  return { head: await headSync(b) };
}
async function tour(b, qs, vp, dark) {
  await fresh(b, '/tour.html' + qs, vp, dark);
  const mode = await tourReady(b);
  await b.sleep(1500);
  await pauseSlides(b);
  return { mode };
}

// name -> { vp, dark, run(b) }. Scenes group shots that share nothing: each shot gets its own page load, a scene its own Chrome.
const SHOTS = [
  ...[0, 4, 7].map((p) => ({ name: `home-p${p}`, run: (b) => home(b, LAPTOP, false, p) })),
  { name: 'home-phone', run: (b) => plain(b, '/', PHONE, false), vp: PHONE },
  ...[1, 4, 7].map((p) => ({ name: `tour-A${p}`, run: (b) => tour(b, `#b=A&p=${p}`, LAPTOP, false) })),
  { name: 'tour-E', run: (b) => tour(b, '?building=E', LAPTOP, false) },
  { name: 'home-dark', run: (b) => home(b, LAPTOP, true, 4) },
  { name: 'tour-dark', run: (b) => tour(b, '#b=A&p=4', LAPTOP, true) },
  { name: 'about', run: (b) => plain(b, '/about.html', LAPTOP, false) },
  { name: 'projects', run: (b) => plain(b, '/projects.html', LAPTOP, false) },
].filter((s) => !only || only.includes(s.name));

async function shootAll() {
  const out = {};
  const b = await launch({ args: GPU });   // one Chrome for the whole set; every shot is a fresh page load
  try {
    for (const s of SHOTS) {
      const t0 = Date.now();
      let info = await s.run(b);
      for (let k = 1; k <= 3 && info.head === 'WRONG'; k++) info = { ...(await s.run(b)), retries: k };   // header shadow missing on a fresh load: shoot the page again
      const r = await stable(b);
      out[s.name] = { png: r.png, info: { ...info, stable: r.stable } };
      say(s.name, JSON.stringify(out[s.name].info), `${Math.round((Date.now() - t0) / 1000)}s`);
    }
    if (b.logs.length) say('page errors:', [...new Set(b.logs)].join(' | '));
  } finally { await b.close(); }
  return out;
}

const cur = await shootAll();
if (save) {
  mkdirSync(save, { recursive: true });
  const meta = {};
  for (const [n, v] of Object.entries(cur)) { writeFileSync(join(save, n + '.png'), v.png); meta[n] = v.info; }
  const prev = existsSync(join(save, 'shots.json')) ? JSON.parse(readFileSync(join(save, 'shots.json'), 'utf8')) : {};
  writeFileSync(join(save, 'shots.json'), JSON.stringify({ ...prev, ...meta }, null, 1));
  say('saved', Object.keys(cur).length, 'shots to', resolve(save));
} else {
  mkdirSync(OUT, { recursive: true });
  const rows = [];
  for (const [n, v] of Object.entries(cur)) {
    const f = join(cmp, n + '.png');
    if (!existsSync(f)) { rows.push({ name: n, err: 'no saved shot' }); continue; }
    const A = await sharp(f).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const B = await sharp(v.png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    if (A.info.width !== B.info.width || A.info.height !== B.info.height) { rows.push({ name: n, err: `size ${A.info.width}x${A.info.height} vs ${B.info.width}x${B.info.height}` }); continue; }
    const { width: w, height: h, channels: c } = A.info, N = w * h, d = Buffer.alloc(N * 3);
    let over = 0, sum = 0;
    for (let i = 0; i < N; i++) {
      let m = 0;
      for (let k = 0; k < 3; k++) { const x = Math.abs(A.data[i * c + k] - B.data[i * c + k]); sum += x; if (x > m) m = x; }
      if (m > TOL) { over++; d[i * 3] = 255; d[i * 3 + 1] = 0; d[i * 3 + 2] = 0; }
      else { const g = Math.round(B.data[i * c] * 0.25 + 150); d[i * 3] = d[i * 3 + 1] = d[i * 3 + 2] = g; }   // dimmed copy, so a red mark has context
    }
    await sharp(d, { raw: { width: w, height: h, channels: 3 } }).png().toFile(join(OUT, n + '.png'));
    if (over / N > 0.005) writeFileSync(join(OUT, n + '.cur.png'), v.png);   // keep the shot itself when it differs visibly
    rows.push({ name: n, pct: +(over / N * 100).toFixed(3), mean: +(sum / (N * 3)).toFixed(3), stable: v.info.stable, head: v.info.head });
  }
  console.log(`look-diff vs ${cmp} (tol ${TOL}/255; diff images in ${OUT})`);
  for (const r of rows) console.log(r.err ? `${r.name.padEnd(12)} ERROR ${r.err}` : `${r.name.padEnd(12)} ${String(r.pct).padStart(8)} % over tol   mean delta ${String(r.mean).padStart(7)}${r.stable ? '' : '   (never stable)'}${r.head && r.head !== 'ok' ? '   head:' + r.head : ''}`);
  writeFileSync(join(OUT, 'last.json'), JSON.stringify(rows, null, 1));
}
process.exit(0);
