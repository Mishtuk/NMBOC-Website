// Lighting consistency check (owner 2026-12-04: "keep the lighting consistent and clean looking, even when it's fast and slow").
// Drives the Home hero by scripted scroll (slow ~20 s, normal ~5 s, fast ~0.8 s) and dot jumps 1 -> 7 -> 2, and /tour.html by
// phase changes and building switches; samples the WebGL canvas every animation frame (mean luma 0-255 of a downscaled copy),
// saves a frame sequence per run and prints the largest frame-to-frame luma change. From the repo root, server running:
//   node demo/tools/qa/lighting.mjs <label> [base=http://127.0.0.1:4321] [only: hero|tour|schemes]
// Output: .work/shots/lighting/<label>/<run>/NNNN.jpg + lum.csv, and <label>/summary.json.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch } from './cdp.mjs';

const [label = 'run', base = 'http://127.0.0.1:4321', only = ''] = process.argv.slice(2);
const OUT = join(import.meta.dirname, '../../../.work/shots/lighting', label);
const SCHEMES = ['', 'slate', 'spruce', 'cyanotype', 'teal', 'blueprint', 'olive', 'terracotta', 'graphite', 'hivis'];

// Injected before any page script: keep the WebGL drawing buffer so a rAF sampler can read the last frame at any time.
const SAMPLER = `(() => {
  const orig = HTMLCanvasElement.prototype.getContext;
  const gls = new Set();
  HTMLCanvasElement.prototype.getContext = function (type, o) {
    if (/webgl/.test(type)) { o = { ...(o || {}), preserveDrawingBuffer: true }; gls.add(this); }
    return orig.call(this, type, o);
  };
  const small = document.createElement('canvas'), pic = document.createElement('canvas');
  const sg = small.getContext('2d', { willReadFrequently: true }), pg = pic.getContext('2d');
  const L = window.__lum = { on: false, s: [], f: [], stride: 1, n: 0 };
  const loop = () => {
    requestAnimationFrame(loop);
    if (!L.on) return;
    const c = [...gls].find((x) => x.isConnected && !x.hidden && x.width > 50 && x.offsetWidth > 0);
    if (!c) return;
    small.width = 96; small.height = Math.max(1, Math.round(96 * c.height / c.width));
    sg.drawImage(c, 0, 0, small.width, small.height);
    const d = sg.getImageData(0, 0, small.width, small.height).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    L.s.push(+(sum / (d.length / 4)).toFixed(3));
    if (L.n++ % L.stride === 0) {
      pic.width = 320; pic.height = Math.round(320 * c.height / c.width);
      pg.drawImage(c, 0, 0, pic.width, pic.height);
      L.f.push([L.s.length - 1, pic.toDataURL('image/jpeg', 0.8)]);
    }
  };
  requestAnimationFrame(loop);
})();`;

const summary = {};
function save(run, { s, f }) {
  const dir = join(OUT, run);
  mkdirSync(dir, { recursive: true });
  for (const [i, url] of f) writeFileSync(join(dir, `${String(i).padStart(4, '0')}.jpg`), Buffer.from(url.split(',')[1], 'base64'));
  writeFileSync(join(dir, 'lum.csv'), s.map((v, i) => `${i},${v}`).join('\n'));
  const d = s.slice(1).map((v, i) => Math.abs(v - s[i]));
  const sorted = [...d].sort((a, b) => a - b);
  const max = d.length ? Math.max(...d) : 0;
  const r = { frames: s.length, min: +Math.min(...s).toFixed(1), max: +Math.max(...s).toFixed(1), maxDelta: +max.toFixed(2),
    p99Delta: +(sorted[Math.floor(sorted.length * 0.99)] || 0).toFixed(2), atFrame: d.indexOf(max) + 1 };
  summary[run] = r;
  console.log(run.padEnd(34), JSON.stringify(r));
}

const b = await launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: SAMPLER });
b.handlers.push((m) => { if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') b.logs.push(m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300)); });   // shader errors
const wait = (ms) => b.sleep(ms);
const start = (stride) => b.ev(`(window.__lum.s = [], window.__lum.f = [], window.__lum.n = 0, window.__lum.stride = ${stride}, window.__lum.on = true, true)`);
const stop = () => b.ev(`(window.__lum.on = false, { s: window.__lum.s, f: window.__lum.f })`);

async function home({ width, height, dark, scheme = '', speeds = [['slow', 20000], ['normal', 5000], ['fast', 800]], dotsRun = true, tag }) {
  await b.goto(`${base}/`, { width, height, dark });
  if (scheme) await b.ev(`(document.documentElement.dataset.scheme = ${JSON.stringify(scheme)}, true)`);
  await b.ev('scrollTo(0, 2); true');
  const ok = await b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => document.querySelector('.build').hasAttribute('data-gl') ? r(true) : performance.now() - t0 > 15000 ? r(false) : setTimeout(f, 100); f(); })`);
  if (!ok) { console.log(tag, 'no WebGL hero'); return; }
  for (const [name, ms] of speeds) {
    await b.ev('scrollTo(0, 0); true');
    await wait(3000);
    await start(Math.max(1, Math.round(((ms + 3000) / 16.7) / 60)));
    await b.ev(`new Promise((res) => { const r = document.querySelector('.build'); const end = r.getBoundingClientRect().top + scrollY + r.offsetHeight - innerHeight;
      const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / ${ms}); scrollTo(0, end * k); if (k < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); })`);
    await wait(3000);
    save(`${tag}-${name}`, await stop());
  }
  if (!dotsRun) return;
  await b.ev('scrollTo(0, 0); true');
  await wait(1500);
  await start(3);
  for (const n of [1, 7, 2]) { await b.ev(`(document.querySelectorAll('.build__dot')[${n - 1}].click(), true)`); await wait(3500); }
  save(`${tag}-dots172`, await stop());
}

async function tour({ width, height, dark, tag }) {
  await b.goto(`${base}/tour.html`, { width, height, dark });
  const ok = await b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => document.querySelector('[data-tour-root]')?.__tour && document.querySelector('[data-tour-mode="3d"]') ? r(true) : performance.now() - t0 > 15000 ? r(false) : setTimeout(f, 100); f(); })`);
  if (!ok) { console.log(tag, 'no WebGL tour'); return; }
  await b.ev(`document.querySelector('.tour-main, [data-tour-root]').scrollIntoView(); true`);
  const api = `document.querySelector('[data-tour-root]').__tour`;
  await wait(2500);
  await start(4);
  for (const n of [1, 4, 7]) { await b.ev(`(${api}.setPhase(${n}), true)`); await wait(2600); }
  for (const n of [2, 6, 3]) { await b.ev(`(${api}.setPhase(${n}), true)`); await wait(250); }   // rapid presses
  await wait(2600);
  save(`${tag}-phases`, await stop());
  await start(4);
  for (const id of ['B', 'C', 'D', 'A']) { await b.ev(`(${api}.setBuilding('${id}'), true)`); await wait(2800); }
  save(`${tag}-buildings`, await stop());
}

for (const [width, height] of [[1280, 800], [390, 844]]) for (const dark of [false, true]) {
  const tag = `${width}-${dark ? 'dark' : 'light'}`;
  if (!only || only === 'hero') await home({ width, height, dark, tag: `home-${tag}` });
  if (!only || only === 'tour') await tour({ width, height, dark, tag: `tour-${tag}` });
}
if (!only || only === 'schemes') for (const scheme of SCHEMES) for (const dark of [false, true])
  await home({ width: 1280, height: 800, dark, scheme, speeds: [['normal', 5000]], dotsRun: false, tag: `scheme-${scheme || 'navy'}-${dark ? 'dark' : 'light'}` });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'summary.json'), JSON.stringify({ summary, errors: b.logs }, null, 1));
if (b.logs.length) console.log('page errors:', b.logs);
await b.close();
