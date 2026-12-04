// Home hero performance on this machine's GPU (not swiftshader): LCP, then fps over a scripted scroll through the hero
// (requestAnimationFrame deltas), draw calls and triangles of the busiest phase. From the repo root, server running:
//   node demo/tools/qa/hero-perf.mjs [base=http://127.0.0.1:4321] [1280x800] [throttle: cpu slowdown, e.g. 4]
import { launch } from './cdp.mjs';

const [base = 'http://127.0.0.1:4321', size = '1280x800', slow = '1'] = process.argv.slice(2);
const [w, h] = size.split('x').map(Number);
const b = await launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] });
if (Number(slow) > 1) await b.cdp('Emulation.setCPUThrottlingRate', { rate: Number(slow) });
await b.goto(`${base}/`, { width: w, height: h });
const lcp = await b.ev(`new Promise((res) => { let v = 0, el = ''; new PerformanceObserver((l) => { for (const e of l.getEntries()) { v = e.startTime; el = e.element?.id || e.element?.tagName || ''; } }).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => res(Math.round(v) + ' ms (' + el + ')'), 300); })`);
const renderer = await b.ev(`(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'unknown'; })()`);
await b.ev('scrollTo(0, 2); true');
await b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => document.querySelector('.build').hasAttribute('data-gl') || performance.now() - t0 > 8000 ? r() : setTimeout(f, 100); f(); })`);
const run = (speed) => b.ev(`new Promise((res) => { scrollTo(0, 0); const r = document.querySelector('.build'); const end = r.getBoundingClientRect().top + scrollY + r.offsetHeight - innerHeight;
  const d = []; let last = 0, y = 0; const step = innerHeight * ${speed} / 60;
  const f = (t) => { if (last) d.push(t - last); last = t; y += step; scrollTo(0, y); if (y < end + innerHeight * .3) requestAnimationFrame(f); else { d.sort((a, b) => a - b); const mean = d.reduce((a, b) => a + b, 0) / d.length;
    res({ frames: d.length, fps: Math.round(1000 / mean), p50: +d[Math.floor(d.length * .5)].toFixed(1), p90: +d[Math.floor(d.length * .9)].toFixed(1), p99: +d[Math.floor(d.length * .99)].toFixed(1), gl: r.hasAttribute('data-gl') }); } };
  setTimeout(() => requestAnimationFrame(f), 500); })`);
const slowScroll = await run(0.8);
const fastScroll = await run(2.5);
const calls = await b.ev(`(() => { const s = document.querySelector('.build').__stage?.(); if (!s) return null; const out = {}; for (const p of [3, 6, 7]) { s.prog.last = null; s.setProgress(p); s.render(true); out['phi' + p] = { calls: s.renderer.info.render.calls, triangles: s.renderer.info.render.triangles }; } return out; })()`);
console.log(JSON.stringify({ size, cpuSlowdown: Number(slow), renderer, lcp, slowScroll, fastScroll, calls, errors: b.logs }, null, 1));
await b.close();
