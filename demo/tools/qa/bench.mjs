// Low-end laptop yardstick: ONE command, one compact JSON. Server already running (never start another).
//   node tools/qa/bench.mjs [--save f.json] [--compare f.json] [--quick] [--only=load,3d,cpu] [--base=http://127.0.0.1:4321]
// Profile "laptop": 1664x1021 @ DPR 1.5, CPU x4, 20 Mbps down / 5 up / 40 ms RTT, cold cache. One Chrome at a time, closed after each page.
//   a) load  fcp/lcp/cls/tbt/longTasks/KB/reqs/errors per page      b+c) 3d  Home + Tour, real GPU, and GL=soft (SwiftShader, CPU x1)
//   (load also counts GL linkProgram / compileShader per page: links, compiles)
//   d) cpu   top self-time functions at load -> .work/perf/profile-home.txt, profile-tour.txt
// --quick = Home + Tour, load + 3d on the real GPU only. --compare prints before -> after, % change and flags a regression > 10 %.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './cdp.mjs';

const arg = (n) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : undefined; };
const base = (process.argv.find((a) => a.startsWith('--base=')) || '').slice(7) || 'http://127.0.0.1:4321';
const quick = process.argv.includes('--quick');
const only = ((process.argv.find((a) => a.startsWith('--only=')) || '').slice(7) || (quick ? 'load,3d' : 'load,3d,cpu')).split(',');
const WORK = resolve(dirname(fileURLToPath(import.meta.url)), '../../../.work/perf');
const VIEW = { width: 1664, height: 1021, dpr: 1.5 };
const NET = { offline: false, latency: 40, downloadThroughput: 20e6 / 8, uploadThroughput: 5e6 / 8 };
const GPU = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'];   // as hero-perf.mjs / smooth-loop.mjs; launch() drops them when GL=soft
const say = (...a) => console.error('[bench]', ...a);
const r1 = (n) => Math.round(n * 10) / 10;
const pct = (d, q) => (d.length ? r1(d[Math.min(d.length - 1, Math.floor(d.length * q))]) : null);

// Fresh Chrome per page (cold), laptop profile applied before navigation; the probe lives from document start.
async function open(gl, cpu, probe) {
  if (gl === 'soft') process.env.GL = 'soft'; else delete process.env.GL;
  const b = await launch({ args: GPU });
  await b.cdp('Network.enable');
  await b.cdp('Network.setCacheDisabled', { cacheDisabled: true });
  await b.cdp('Network.emulateNetworkConditions', NET);
  if (cpu > 1) await b.cdp('Emulation.setCPUThrottlingRate', { rate: cpu });
  await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: probe });
  return b;
}
// Home: .build gets data-gl; Tour: [data-tour-mode] becomes "3d" (or "fallback" = stills). Time = ms since navigation start.
const LIVE = `(() => { const P = window.__p = { live: null, liveMode: null, lcp: 0, lcpEl: '', cls: 0, lt: [], fcp: 0, calls: 0, tris: 0, links: 0, compiles: 0 };
  const check = () => { if (P.live != null) return; if (document.querySelector('.build[data-gl]')) { P.live = performance.now(); P.liveMode = 'home-gl'; return; }
    const t = document.querySelector('[data-tour-mode]'), m = t && t.getAttribute('data-tour-mode'); if (m && m !== 'loading') { P.live = performance.now(); P.liveMode = 'tour-' + m; } };
  new MutationObserver(check).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-gl', 'data-tour-mode'] });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { P.lcp = e.startTime; P.lcpEl = (e.element?.tagName || '') + (e.element?.className ? '.' + String(e.element.className).split(' ')[0] : '') + ' ' + (e.url || '').split('/').pop(); } }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) P.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) P.lt.push(e.duration); }).observe({ type: 'longtask', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') P.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
  // GL-level draw counter (the Tour exposes no renderer): draw calls and triangles
  const G = WebGL2RenderingContext.prototype;
  for (const [fn, k] of [['linkProgram', 'links'], ['compileShader', 'compiles']]) { const o = G[fn]; G[fn] = function () { P[k]++; return o.apply(this, arguments); }; }   // shader work per page
  for (const fn of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) { const o = G[fn]; G[fn] = function (mode, a, b, c, d) { P.calls++; if (mode === 4) P.tris += (a / 3) * (fn === 'drawElementsInstanced' ? d : fn === 'drawArraysInstanced' ? c : 1); return o.apply(this, arguments); }; }
})()`;
const waitLive = (b, capMs) => b.ev(`new Promise((r) => { const t0 = performance.now(); const f = () => __p.live != null || performance.now() - t0 > ${capMs} ? r(__p.live) : setTimeout(f, 100); f(); })`);
const frameStats = (f) => { f = f.slice(1).sort((a, c) => a - c); return { frames: f.length, p50: pct(f, .5), p90: pct(f, .9), p99: pct(f, .99) }; };
const heapMB = async (b) => { await b.cdp('HeapProfiler.collectGarbage'); return r1((await b.cdp('Runtime.getHeapUsage')).usedSize / 1048576); };

async function loadPage(path) {
  const b = await open('real', 4, LIVE);
  let fav = new Set(), favErr = 0;
  b.handlers.push((m) => { if (m.method === 'Network.requestWillBeSent' && m.params.request.url.endsWith('/favicon.ico')) fav.add(m.params.requestId); if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && (m.params.entry.url || '').endsWith('/favicon.ico')) favErr++; });
  await b.goto(base + '/robots.txt', VIEW).catch(() => {});   // warm the cold profile (same origin) before the timed load; not counted
  let bytes = 0, reqs = 0;
  b.handlers.push((m) => { if (m.method === 'Network.loadingFinished' && !fav.has(m.params.requestId)) { bytes += m.params.encodedDataLength; reqs++; } });
  await b.goto(base + path, VIEW);
  if (path === '/' || path === '/tour.html') { await waitLive(b, 20000); await b.sleep(1500); } else await b.sleep(3000);
  const p = await b.ev('window.__p');
  const KB = Math.round(bytes / 1024), n = reqs;
  const gl = await b.ev(`new Promise((r) => { let n = -1, same = 0, t0 = performance.now(); const f = () => { const c = __p.links * 1e4 + __p.compiles; same = c === n ? same + 1 : 0; if (same >= 3 || performance.now() - t0 > 20000) r({ links: __p.links, compiles: __p.compiles }); else { n = c; setTimeout(f, 1000); } }; f(); })`);   // after the timings are read: wait until the shader count is still for 3 s (idle-time warm-up compiles come late)
  const nav = await b.ev(`performance.getEntriesByType('navigation')[0].toJSON()`), rs = nav.responseStart, dns = Math.round(nav.domainLookupStart - nav.fetchStart);
  const out = { fcp: Math.round(p.fcp), lcp: Math.round(p.lcp), dns, fcpRs: Math.round(p.fcp - rs), lcpRs: Math.round(p.lcp - rs), lcpEl: p.lcpEl, cls: +p.cls.toFixed(3), tbt: Math.round(p.lt.reduce((a, d) => a + Math.max(0, d - 50), 0)), longTasks: p.lt.length, KB, reqs: n, links: gl.links, compiles: gl.compiles, errors: b.logs.length - favErr };
  if (out.errors > 0) out.errorText = b.logs.filter((t) => !/favicon/.test(t)).slice(0, 3);
  await b.close();
  return out;
}

async function home3d(gl, cpu) {
  const b = await open(gl, cpu, LIVE);
  await b.goto(base + '/robots.txt', VIEW).catch(() => {});   // warm the cold profile, as loadPage does (its first request pays ~1-1.5 s of browser start-up)
  await b.goto(base + '/', VIEW);
  await b.ev('scrollTo(0, 2); true');
  const live = await waitLive(b, gl === 'soft' ? 60000 : 25000);
  await b.sleep(500);
  const out = { liveMs: live == null ? null : Math.round(live), stills: live == null };
  if (live != null) {
    out.heapMB = await heapMB(b);
    const run = (speed) => b.ev(`new Promise((res) => { scrollTo(0, 0); const r = document.querySelector('.build'); const end = r.getBoundingClientRect().top + scrollY + r.offsetHeight - innerHeight;
      const d = []; let last = 0, y = 0; const step = innerHeight * ${speed} / 60;
      const f = (t) => { if (last) d.push(t - last); last = t; y += step; scrollTo(0, y); if (y < end + innerHeight * .3) requestAnimationFrame(f); else res({ d, gl: r.hasAttribute('data-gl') }); };
      setTimeout(() => requestAnimationFrame(f), 500); })`);
    const slow = await run(0.8), fast = await run(2.5);
    out.scrollSlow = frameStats(slow.d); out.scrollFast = frameStats(fast.d);
    out.glAfterScroll = fast.gl;   // false = the watchdog fell back to the stills during the scroll
    const info = await b.ev(`(() => { const r = document.querySelector('.build'), s = r.__stage?.(); if (!s) return null; const c = r.querySelector('.build__canvas');
      const o = { canvasPx: c.width + 'x' + c.height, ratio: +s.renderer.getPixelRatio().toFixed(3), shadowMap: s.sun.shadow.mapSize.x, tierMs: s.tierMs == null ? null : +s.tierMs.toFixed(1), gpuSlowFlag: !!localStorage.getItem('gpu-slow') };
      o.slowTier = o.shadowMap <= 1024 || o.tierMs > 20;
      let best = null; for (const p of [3, 6, 7]) { s.prog.last = null; s.setProgress(p); s.render(true); const i = s.renderer.info.render; if (!best || i.calls > best.calls) best = { phi: p, calls: i.calls, tris: i.triangles }; }
      s.prog.last = null; s.setProgress(best.phi); const g = s.renderer.getContext(), px = new Uint8Array(4), ts = [];
      for (let i = 0; i < 12; i++) { s.shadowDirty = true; const t = performance.now(); s.render(true); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); ts.push(performance.now() - t); } ts.sort((a, c) => a - c);
      o.busiest = best; o.renderMsP50 = +ts[6].toFixed(2); return o; })()`);
    Object.assign(out, info || { note: 'no __stage' });
  }
  out.errors = b.logs.length;
  await b.close();
  return out;
}

async function tour3d(gl, cpu) {
  const b = await open(gl, cpu, LIVE);
  await b.goto(base + '/robots.txt', VIEW).catch(() => {});   // warm the cold profile, as loadPage does
  await b.goto(base + '/tour.html', VIEW);
  const live = await waitLive(b, gl === 'soft' ? 60000 : 25000);
  await b.sleep(1500);
  const mode = await b.ev('__p.liveMode');
  const out = { liveMs: live == null ? null : Math.round(live), mode, stills: mode !== 'tour-3d' };
  if (!out.stills) {
    out.heapMB = await heapMB(b);
    out.canvasPx = await b.ev(`(() => { const c = document.querySelector('canvas.tour-canvas'); return c.width + 'x' + c.height; })()`);
    out.ratio = await b.ev(`(() => { const c = document.querySelector('canvas.tour-canvas'); return +(c.width / c.clientWidth).toFixed(3); })()`);
    await b.ev(`window.__f = []; { let l = performance.now(); (function t(n) { __f.push(n - l); l = n; requestAnimationFrame(t); })(l); } 1`);
    const rect = await b.ev(`(() => { const c = document.querySelector('canvas.tour-canvas'); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
    await b.sleep(500);
    const mouse = (type, x, y) => b.cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
    await b.ev('__f.length = 0; 1');
    await mouse('mousePressed', rect.x - 200, rect.y);
    for (let i = 1; i <= 40; i++) { await mouse('mouseMoved', rect.x - 200 + 400 * i / 40, rect.y + 30 * i / 40); await b.sleep(16); }
    await mouse('mouseReleased', rect.x + 200, rect.y + 30);
    await b.sleep(1500);
    out.orbit = frameStats(await b.ev('__f'));
    await b.ev('__f.length = 0; __p.calls = 0; __p.tris = 0; 1');
    const rc = await b.ev(`(() => { const r = [...document.querySelectorAll('input[type=radio]')].find((r) => r.value === '4' && !r.closest('[inert]')); if (!r) return 'no radio'; r.click(); return 1; })()`);
    await b.sleep(3200);
    out.phase = frameStats(await b.ev('__f'));
    if (rc !== 1) out.phaseNote = rc;
    const t = await b.ev('({ c: __p.calls, t: __p.tris, f: __f.length })');
    out.glCallsPerFrame = t.f ? Math.round(t.c / t.f) : null;   // GL draw calls / triangles per rAF frame over the phase-change window (3.2 s, includes idle frames)
    out.glTrisPerFrame = t.f ? Math.round(t.t / t.f) : null;
    out.glCalls = t.c; out.glTris = Math.round(t.t);   // totals over the window: the stable numbers (frame counts differ run to run)
    out.slowTier = await b.ev(`!!localStorage.getItem('gpu-slow')`);
  }
  out.errors = b.logs.length;
  await b.close();
  return out;
}

// d) CPU profile of a load at CPU x4 (laptop network); self time per function, as a text table
async function cpuProfile(path, file) {
  const b = await open('real', 4, LIVE);
  await b.goto(base + '/robots.txt', VIEW).catch(() => {});   // same site first, so the profiler survives into the page's process
  await b.cdp('Profiler.enable');
  await b.cdp('Profiler.setSamplingInterval', { interval: 500 });
  await b.cdp('Profiler.start');
  await b.goto(base + path, VIEW);
  await waitLive(b, 25000);
  await b.sleep(1500);
  const { profile } = await b.cdp('Profiler.stop');
  const byId = new Map(profile.nodes.map((n) => [n.id, n]));
  const self = new Map(); let total = 0, idle = 0;
  profile.samples.forEach((id, i) => {
    const dt = (profile.timeDeltas[i] || 0) / 1000, cf = byId.get(id).callFrame, nm = cf.functionName || '(anonymous)';
    if (nm === '(idle)') { idle += dt; return; }
    total += dt;
    const k = cf.url ? `${nm} ${cf.url.replace(/^https?:\/\/[^/]+/, '')}:${cf.lineNumber + 1}` : nm;
    self.set(k, (self.get(k) || 0) + dt);
  });
  const rows = [...self.entries()].filter(([k]) => !/^\((program|root)\)/.test(k)).sort((a, c) => c[1] - a[1]).slice(0, 15).map(([k, v]) => [k, r1(v)]);
  mkdirSync(WORK, { recursive: true });
  writeFileSync(resolve(WORK, file), `CPU profile of ${path} load, laptop profile (CPU x4, 20 Mbps), self time ms, top 15 (busy ${Math.round(total)} ms, idle ${Math.round(idle)} ms, (program) ${Math.round(self.get('(program)') || 0)} ms)\n` + rows.map(([k, v], i) => `${String(i + 1).padStart(2)}. ${String(v).padStart(8)} ms  ${k}`).join('\n') + '\n');
  await b.close();
  return { busyMs: Math.round(total), top: rows.slice(0, 5).map(([k, v]) => `${v} ${k}`) };
}

// ---------- run ----------
const out = { when: new Date().toISOString().slice(0, 16), profile: 'laptop 1664x1021@1.5 cpu4 20Mbps/5/40ms cold', quick };
const pages = quick ? ['/', '/tour.html'] : ['/', '/tour.html', '/projects.html', '/about.html', '/projects/ross-sunnyside-ny.html'];
const t0 = Date.now();
if (only.includes('load')) { out.load = {}; for (const p of pages) { say('load', p); out.load[p] = await loadPage(p); } }
if (only.includes('3d')) {
  out['3d'] = {};
  for (const [gl, cpu] of quick ? [['real', 4]] : [['real', 4], ['soft', 1]]) {   // soft: CPU x1 so only the GPU is slow
    out['3d'][gl] = { cpu };
    say('3d home', gl); out['3d'][gl].home = await home3d(gl, cpu);
    say('3d tour', gl); out['3d'][gl].tour = await tour3d(gl, cpu);
  }
}
if (only.includes('cpu')) { out.cpu = {}; say('cpu home'); out.cpu.home = await cpuProfile('/', 'profile-home.txt'); say('cpu tour'); out.cpu.tour = await cpuProfile('/tour.html', 'profile-tour.txt'); }
out.seconds = Math.round((Date.now() - t0) / 1000);

const cmp = arg('compare');
if (cmp) {
  const before = JSON.parse(readFileSync(resolve(cmp), 'utf8'));
  const flat = (o, p = '', a = {}) => { for (const [k, v] of Object.entries(o || {})) { if (typeof v === 'number') a[p + k] = v; else if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, p + k + '.', a); } return a; };
  const A = flat(before), B = flat(out); let bad = 0;
  const info = /(\.frames|ratio|shadowMap|reqs|\.cpu|errors)$/;   // printed, never flagged: not a speed score (counts, pixel budget, tier)
  for (const k of Object.keys(B)) {
    if (!(k in A) || k.startsWith('cpu.') || k === 'seconds') continue;
    const d = B[k] - A[k], p = A[k] ? (d / A[k]) * 100 : 0, small = /cls$/.test(k) ? Math.abs(d) < 0.01 : Math.abs(d) < 1;
    const reg = !info.test(k) && p > 10 && !small;
    if (reg) bad++;
    if (Math.abs(p) >= 0.5 || reg) console.error(`${reg ? 'REGRESSION ' : '           '}${k.padEnd(48)} ${A[k]} -> ${B[k]}  (${p >= 0 ? '+' : ''}${p.toFixed(1)} %)`);
  }
  console.error(bad ? `${bad} regression(s) over 10 %` : 'no regression over 10 %');
}
const save = arg('save');
if (save) { mkdirSync(dirname(resolve(save)), { recursive: true }); writeFileSync(resolve(save), JSON.stringify(out, null, 1)); }
console.log(JSON.stringify(out));
process.exit(0);
