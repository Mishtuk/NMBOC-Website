// Flicker meter: per-pixel temporal oscillation (up then down, or down then up, both > T) over consecutive frames while
// the hero scrolls. Motion moves edges monotonically; flicker (z-fighting, sort flips, shadow noise) oscillates.
// Caveat: a thin line moving faster than its own width per frame also counts (one blip per pixel), so 'osc' rises with
// camera speed. 'blink' counts only pixels that zig-zag twice in a row (up, down, up): a toggle, not a line passing by.
// node demo/tools/qa/flicker.mjs <label> [width] [height] [ms] [dark]   (env BASE=<url> for another server)
// Tour mode (O2/SM-X1): label tour-<A..G>  ->  tour.html#b=<X>&p=7, auto-rotate on, frames sampled for <ms> (width at least 960):
//   node demo/tools/qa/flicker.mjs tour-D 1440 900 6000 [dark] [christmas] [--max-blink=N]   (dark / christmas in either order)
//   prints the same blink metric as Home; with --max-blink=N also PASS / FAIL (PASS when blink mean <= N). Home mode output is unchanged.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch } from './cdp.mjs';

const flags = process.argv.slice(2).filter((a) => a.startsWith('--')), args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const [label = 'x', W = '1440', H = '900', MS = '6000', DARK = ''] = args;
const TOUR = /^tour-[A-G]$/.test(label), XMAS = args.slice(4).includes('christmas'), MAXB = +(flags.find((f) => f.startsWith('--max-blink=')) || '').slice(12);
const OUT = join('.work/shots/flicker', label);   // run from the repo root
mkdirSync(OUT, { recursive: true });
const SAMPLER = `(() => {
  const orig = HTMLCanvasElement.prototype.getContext;
  const gls = new Set();
  HTMLCanvasElement.prototype.getContext = function (type, o) {
    if (/webgl/.test(type)) { o = { ...(o || {}), preserveDrawingBuffer: true }; gls.add(this); }
    return orig.call(this, type, o);
  };
  const sm = document.createElement('canvas'), g = sm.getContext('2d', { willReadFrequently: true });
  const F = window.__fl = { on: false, a: null, b: null, n: [], k: [], h: null, worst: [0, null, null] };
  const loop = () => {
    requestAnimationFrame(loop);
    if (!F.on) return;
    const c = [...gls].find((x) => x.isConnected && !x.hidden && x.width > 50 && x.offsetWidth > 0);
    if (!c) return;
    sm.width = 480; sm.height = Math.round(480 * c.height / c.width);
    g.drawImage(c, 0, 0, sm.width, sm.height);
    const d = g.getImageData(0, 0, sm.width, sm.height).data;
    const L = new Float32Array(d.length / 4);
    for (let i = 0; i < L.length; i++) L[i] = 0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2];
    if (F.a && F.b) {
      let n = 0;
      const hit = new Uint8Array(L.length);
      for (let i = 0; i < L.length; i++) { const x = F.b[i] - F.a[i], y = L[i] - F.b[i]; if (Math.abs(x) > 14 && Math.abs(y) > 14 && Math.sign(x) !== Math.sign(y)) { n++; hit[i] = 1; } }
      F.n.push(n);
      let k = 0;
      if (F.h) for (let i = 0; i < hit.length; i++) k += hit[i] & F.h[i];
      F.k.push(k);
      F.h = hit;
      if (n > F.worst[0]) {
        const url = sm.toDataURL('image/png');
        for (let i = 0; i < hit.length; i++) if (hit[i]) { d[i * 4] = 255; d[i * 4 + 1] = 0; d[i * 4 + 2] = 0; }
        g.putImageData(new ImageData(d, sm.width, sm.height), 0, 0);   // mask: oscillating pixels in red over the frame
        F.worst = [n, F.prevUrl, url, +(document.querySelector('.build__fill')?.style.getPropertyValue('--phi')), sm.toDataURL('image/png')];
        g.drawImage(c, 0, 0, sm.width, sm.height);
      }
    }
    F.prevUrl = sm.toDataURL('image/png');
    F.a = F.b; F.b = L;
  };
  requestAnimationFrame(loop);
})();`;
const b = await launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: SAMPLER });
const BASE = process.env.BASE || 'http://127.0.0.1:4321/';
if (TOUR) {
  await b.goto(new URL(`tour.html#b=${label.slice(5)}&p=7`, BASE).href, { width: Math.max(960, +W), height: +H, dark: args.slice(4).includes('dark') });
  const mode = await b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => { const m = document.querySelector('[data-tour-mode]')?.getAttribute('data-tour-mode'); m && m !== 'loading' ? r(m) : performance.now() - t0 > 20000 ? r('timeout') : setTimeout(f, 100); }; f(); })`);
  if (mode !== '3d') { console.log(label, 'FAIL tour mode ' + mode); await b.close(); process.exit(1); }
  if (XMAS) await b.ev(`document.documentElement.dataset.season = 'christmas'; 1`);
  await b.ev(`(() => { const s = document.querySelector('[data-tour-root]').__tour._stage(); s.paused = false; s.setAutoRotate(true); s.kick(); document.querySelector('canvas.tour-canvas').scrollIntoView({ block: 'center' }); return 1; })()`);
  await b.sleep(4500);   // arrival, care visit and season switch settle
  await b.ev('(window.__fl.on = true, true)');
  await b.sleep(+MS);
} else {
await b.goto(BASE, { width: +W, height: +H, dark: !!DARK });
await b.ev('scrollTo(0, 2); true');
await b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => document.querySelector('.build').hasAttribute('data-gl') ? r(true) : performance.now() - t0 > 15000 ? r(false) : setTimeout(f, 100); f(); })`);
await b.ev('scrollTo(0, 0); true');
await b.sleep(2500);
await b.ev('(window.__fl.on = true, true)');
await b.ev(`new Promise((res) => { const r = document.querySelector('.build'); const end = r.getBoundingClientRect().top + scrollY + r.offsetHeight - innerHeight;
  const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / ${MS}); scrollTo(0, end * k); if (k < 1) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); })`);
}
await b.sleep(1500);
const r = await b.ev('(window.__fl.on = false, { n: window.__fl.n, k: window.__fl.k, worst: window.__fl.worst })');
const n = r.n, s = [...n].sort((x, y) => x - y), ks = [...r.k].sort((x, y) => x - y);
const sum = { frames: n.length, mean: +(n.reduce((a, x) => a + x, 0) / n.length).toFixed(1), p90: s[Math.floor(s.length * 0.9)], max: s[s.length - 1], worstPhi: r.worst[3],
  blink: { mean: +(ks.reduce((a, x) => a + x, 0) / ks.length).toFixed(1), p90: ks[Math.floor(ks.length * 0.9)], max: ks[ks.length - 1] } };
console.log(label, JSON.stringify(sum));
if (TOUR && MAXB) console.log(label, sum.blink.mean <= MAXB ? 'PASS' : 'FAIL', `blink mean ${sum.blink.mean} (max allowed ${MAXB})`);
if (r.worst[1]) { writeFileSync(join(OUT, 'worst-a.png'), Buffer.from(r.worst[1].split(',')[1], 'base64')); writeFileSync(join(OUT, 'worst-b.png'), Buffer.from(r.worst[2].split(',')[1], 'base64'));
  writeFileSync(join(OUT, 'worst-mask.png'), Buffer.from(r.worst[4].split(',')[1], 'base64')); }
writeFileSync(join(OUT, 'n.csv'), n.join('\n'));
await b.close();
