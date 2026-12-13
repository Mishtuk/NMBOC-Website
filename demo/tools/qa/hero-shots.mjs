// Home hero QA: frames at 0..100% of the hero's scroll run, light and dark, three sizes, plus reduced motion; fps over a
// scripted scroll (requestAnimationFrame deltas) and LCP (PerformanceObserver). From the repo root, server running:
//   node demo/tools/qa/hero-shots.mjs [base=http://127.0.0.1:4321] [sizes=1280x800,1600x900,390x844] [themes=light,dark] [scheme]
import { launch } from './cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';

const [base = 'http://127.0.0.1:4321', sizeArg = '1280x800,1600x900,390x844', themeArg = 'light,dark', scheme = ''] = process.argv.slice(2);
const dir = '.work/shots/hero' + (scheme ? `/${scheme}` : '');
mkdirSync(dir, { recursive: true });
const PCTS = [0, 15, 30, 45, 60, 75, 90, 100];
const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const settle = () => b.ev(`new Promise((res) => { const r = document.querySelector('.build'); let v = '', n = 0, t0 = performance.now();
  const f = () => { const x = document.querySelector('.build__fill').style.getPropertyValue('--phi'); n = x === v ? n + 1 : 0; v = x; if ((n > 8 && (r.hasAttribute('data-gl') || performance.now() - t0 > 6000)) || performance.now() - t0 > 15000) res(x); else setTimeout(f, 60); }; f(); })`);
const report = [];
for (const theme of themeArg.split(',')) {
  for (const sz of sizeArg.split(',')) {
    const [w, h] = sz.split('x').map(Number);
    const url = `${base}/`;
    await b.goto(url, { width: w, height: h, dark: theme === 'dark' });
    await b.ev(`localStorage.setItem('nmboc-theme','${theme}'); ${scheme ? `localStorage.setItem('nmboc-scheme','${scheme}')` : `localStorage.removeItem('nmboc-scheme')`}; true`);
    await b.goto(url, { width: w, height: h, dark: theme === 'dark' });
    const lcp = await b.ev(`new Promise((res) => { let v = 0, el = ''; new PerformanceObserver((l) => { for (const e of l.getEntries()) { v = e.startTime; el = (e.element && (e.element.id || e.element.tagName)) || ''; } }).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => res(Math.round(v) + 'ms ' + el), 400); })`);
    writeFileSync(`${dir}/${w}-${theme}-first.png`, await b.shot());   // first paint: the drawing, before WebGL
    await b.ev('scrollTo(0, 1); scrollTo(0, 0); true');   // a scroll starts WebGL loading
    await b.sleep(2500);
    await settle();
    const range = await b.ev(`(() => { const r = document.querySelector('.build'); const t = r.getBoundingClientRect().top + scrollY; return [Math.max(0, t - 80), t + r.offsetHeight - innerHeight]; })()`);
    for (const p of PCTS) {
      const y = Math.round(range[0] + (range[1] - range[0]) * p / 100);
      await b.ev(`scrollTo(0, ${y}); true`);
      await b.sleep(400);
      const phi = await settle();
      writeFileSync(`${dir}/${w}-${theme}-${String(p).padStart(3, '0')}.png`, await b.shot());
      report.push(`${w}x${h} ${theme} ${p}% y=${y} phi=${phi}`);
    }
    // fps: a scripted wheel-like scroll through the whole hero at about 1.6 screens a second, rAF deltas
    const fps = await b.ev(`new Promise((res) => { scrollTo(0, 0); const r = document.querySelector('.build'); const end = r.getBoundingClientRect().top + scrollY + r.offsetHeight - innerHeight;
      const d = []; let last = performance.now(), y = 0; const step = innerHeight * 1.6 / 60;
      const f = (t) => { d.push(t - last); last = t; y += step; scrollTo(0, y); if (y < end) requestAnimationFrame(f); else { d.shift(); d.sort((a, b) => a - b); const mean = d.reduce((a, b) => a + b, 0) / d.length; res({ frames: d.length, fps: Math.round(1000 / mean), p90: Math.round(d[Math.floor(d.length * .9)]), max: Math.round(d[d.length - 1]) }); } };
      requestAnimationFrame((t) => { last = t; requestAnimationFrame(f); }); })`);
    const stats = await b.ev(`(() => { const s = document.querySelector('.build canvas'); return s && !s.hidden ? 'gl' : 'stills'; })()`);
    report.push(`${w}x${h} ${theme} LCP ${lcp} | scroll fps ${JSON.stringify(fps)} | ${stats}`);
  }
}
// reduced motion: tap mode, a designed still, no animations on load
for (const sz of sizeArg.split(',')) {
  const [w, h] = sz.split('x').map(Number);
  await b.goto(`${base}/`, { width: w, height: h, reduce: true });
  await b.sleep(3000);
  const info = await b.ev(`({ mode: document.documentElement.className, anims: document.getAnimations().length, phi: document.querySelector('.build__fill').style.getPropertyValue('--phi') })`);
  writeFileSync(`${dir}/${w}-rm-0.png`, await b.shot());
  await b.ev(`document.querySelector('.build__dot[href="#phase-3"]').click(); true`);
  await b.sleep(1200);
  writeFileSync(`${dir}/${w}-rm-tap3.png`, await b.shot());
  report.push(`${w}x${h} reduced: ${JSON.stringify(info)}`);
}
console.log(report.join('\n'));
console.log('errors:', b.logs.join(' | ') || 'none');
await b.close();
