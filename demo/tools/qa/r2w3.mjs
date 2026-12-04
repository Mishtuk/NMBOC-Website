// Refine-2 W3 behaviour check (image system, docs/design/refine-2.md section 4): loop vs hover timing, control visibility, touch,
// reduced motion, first-load flash. Needs the server on :4321 and Chrome.   node demo/tools/qa/r2w3.mjs [shots-dir]
import { launch } from '../cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';

const BASE = 'http://127.0.0.1:4321';
const out = process.argv[2] || '.work/shots/r2w3';
mkdirSync(out, { recursive: true });
let bad = 0;
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) bad++; };

// in-page recorder: ms of every slide change in the first slideshow matching `sel`
const watch = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}); window.__ch = []; const t0 = performance.now();
  const on = () => [...r.querySelectorAll('.slide')].findIndex((s) => s.classList.contains('is-on'));
  let last = on(); new MutationObserver(() => { const n = on(); if (n !== last) { window.__ch.push([Math.round(performance.now() - t0), n]); last = n; } }).observe(r, { subtree: true, attributes: true, attributeFilter: ['class'] }); })()`;
const scale = (sel) => `(() => { const i = document.querySelector(${JSON.stringify(sel)} + ' .slide.is-on img'); const m = new DOMMatrix(getComputedStyle(i).transform); return +m.a.toFixed(3); })()`;
const rect = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`;

async function run(label, opts, fn, launchArgs = []) {
  const b = await launch({ args: launchArgs });
  console.log(`--- ${label}`);
  try { await fn(b); } finally { await b.close(); }
}
const mouse = (b, type, x, y) => b.cdp('Input.dispatchMouseEvent', { type, x, y, pointerType: 'mouse' });

// 1. loop: 6.5 s per image, controls only on hover/focus, pointer does not pause
await run('desktop, motion on', {}, async (b) => {
  await b.goto(`${BASE}/retail-build-outs.html`, { width: 1280, height: 900 });
  await b.ev('document.querySelector(".slides--loop").scrollIntoView({block:"center"})');
  await b.sleep(400);
  await b.ev(watch('.slides--loop'));
  const sel = '.slides--loop';
  ok(await b.ev(`getComputedStyle(document.querySelector('${sel} .slides-ctl')).clipPath`) === 'inset(0px 0px 100%)', 'loop controls hidden at rest (pointer device)');
  ok(await b.ev(`document.querySelectorAll('.slides-count,.slides-bar').length`) === 0, 'no n / N counter or old bar');
  const p = await b.ev(rect(sel));
  await mouse(b, 'mouseMoved', p.x, p.y);
  await b.sleep(400);
  ok(await b.ev(`getComputedStyle(document.querySelector('${sel} .slides-ctl')).clipPath`) === 'inset(0px)', 'loop controls shown on hover');
  await b.shot().then((png) => writeFileSync(`${out}/loop-hover.png`, png));
  const cells = await b.ev(`[...document.querySelectorAll('${sel} .slides-ctl button:not([hidden])')].map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.x * 10) / 10, Math.round(r.width)]; })`);
  ok(cells.length === 3 && cells.every((c, i) => i === 0 || Math.abs(c[0] - (cells[i - 1][0] + cells[i - 1][1])) < 0.6), `prev/pause/next touch edge to edge (${JSON.stringify(cells)})`);
  await b.sleep(16000);   // pointer stays over it the whole time
  const ch = await b.ev('window.__ch');
  console.log('   changes [ms, index]', JSON.stringify(ch));
  ok(ch.length >= 2, 'loop keeps playing while hovered (call 11)');
  const gaps = ch.map((c, i) => i ? c[0] - ch[i - 1][0] : c[0]);
  ok(ch.length >= 2 && gaps.slice(1).every((g) => g > 6300 && g < 6900), `loop interval ~6.5 s (${gaps.join(', ')})`);
  ok(ch.length > 0 && ch[0][0] >= 6000, `first change not before 6 s (${ch[0]?.[0]})`);
  const fade = await b.ev(`getComputedStyle(document.querySelector('${sel} .slide')).transitionDuration`);
  ok(fade === '1.2s', `auto crossfade 1.2 s (${fade})`);
  await mouse(b, 'mouseMoved', 5, 5);
  await b.sleep(300);
  ok(await b.ev(`getComputedStyle(document.querySelector('${sel} .slides-ctl')).clipPath`) === 'inset(0px 0px 100%)', 'controls hide again when the pointer leaves');
  await b.ev(`document.querySelector('${sel} .slides-vp').focus()`);
  await b.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await b.cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await b.sleep(300);
  ok(await b.ev(`getComputedStyle(document.querySelector('${sel} .slides-ctl')).clipPath`) === 'inset(0px)', 'controls shown on keyboard focus');
  // pause button works
  await b.ev(`document.querySelector('${sel} .slides-play').click()`);
  const n0 = await b.ev('window.__ch.length');
  await b.sleep(8000);
  ok(await b.ev('window.__ch.length') === n0, 'Pause stops the loop');
});

// 2. hover class: still at 1.06, zoom to 1 on hover, first change ~1.2 s after the zoom starts, then every 2.5 s, 900 ms fade, back on leave
await run('desktop, hover class', {}, async (b) => {
  await b.goto(`${BASE}/retail-build-outs.html`, { width: 1280, height: 900 });
  const sel = '.slides--hover';
  await b.ev(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);
  await b.sleep(500);
  ok(await b.ev(`document.querySelectorAll('${sel} .slides-ctl').length`) === 0, 'hover class has no controls');
  ok(await b.ev(scale(sel)) === 1.06, 'hover slide rests at scale 1.06');
  await b.sleep(8000);
  ok(await b.ev(`document.querySelector('${sel} .slide.is-on').getAttribute('aria-label')`).then((l) => l.startsWith('1 ')), 'hover slide never moves on its own');
  await b.ev(watch(sel));
  const p = await b.ev(rect(sel));
  await mouse(b, 'mouseMoved', p.x, p.y);
  await b.sleep(1100);
  ok(await b.ev(scale(sel)) === 1, 'zooms out to 1 on hover');
  await b.sleep(9000);
  const ch = await b.ev('window.__ch');
  console.log('   changes [ms, index]', JSON.stringify(ch));
  const gaps = ch.map((c, i) => i ? c[0] - ch[i - 1][0] : c[0]);
  ok(ch.length >= 3 && ch[0][0] > 1300 && ch[0][0] < 1900 && gaps.slice(1).every((g) => g > 2300 && g < 2800), `first ~1.45 s (guard + 1.2 s), then every 2.5 s (${gaps.join(', ')})`);
  ok(await b.ev(`getComputedStyle(document.querySelector('${sel} .slide')).transitionDuration`) === '0.9s', 'hover crossfade 0.9 s');
  await mouse(b, 'mouseMoved', 5, 5);
  await b.sleep(1200);
  ok(await b.ev(`document.querySelector('${sel} .slide.is-on').getAttribute('aria-label')`).then((l) => l.startsWith('1 ')) && await b.ev(scale(sel)) === 1.06, 'leave: back to image 1 at 1.06');
});

// 3. Projects: card zoom + own job photos, 2.5 s
await run('desktop, projects card', {}, async (b) => {
  await b.goto(`${BASE}/projects.html`, { width: 1280, height: 900 });
  await b.sleep(800);
  const sel = '.gallery > li[data-job]';
  await b.ev(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);
  await b.sleep(300);
  ok(await b.ev(`(() => { const m = new DOMMatrix(getComputedStyle(document.querySelector('${sel} .thumb img')).transform); return +m.a.toFixed(3); })()`) === 1.06, 'card rests at 1.06');
  await b.ev(`(() => { const li = document.querySelector('${sel}'); window.__on = []; const t0 = performance.now(); new MutationObserver((ms) => { for (const m of ms) if (m.target.classList.contains('hv-l') && m.target.classList.contains('on')) window.__on.push(Math.round(performance.now() - t0)); }).observe(li, { subtree: true, attributes: true, attributeFilter: ['class'] }); })()`);
  const p = await b.ev(rect(sel + ' .frame'));
  await mouse(b, 'mouseMoved', p.x, p.y);
  await b.sleep(10500);
  const on = await b.ev('window.__on');
  console.log('   layer-on times', JSON.stringify(on));
  const gaps = on.map((c, i) => i ? c - on[i - 1] : c);
  ok(on.length >= 2 && gaps.slice(1).every((g) => g > 2300 && g < 2800), `projects hover ~2.5 s per image (${gaps.join(', ')})`);
  ok(await b.ev(`getComputedStyle(document.querySelector('${sel} .hv-l')).transitionDuration`) === '0.9s', 'projects crossfade 0.9 s');
  ok(await b.ev(`document.querySelector('${sel}').classList.contains('is-hov')`), 'card is-hov (zoomed out)');
  await b.shot().then((png) => writeFileSync(`${out}/projects-hover.png`, png));
  await mouse(b, 'mouseMoved', 5, 5);
  await b.sleep(900);
  ok(await b.ev(`!document.querySelector('${sel}').classList.contains('is-hov') && document.querySelectorAll('${sel} .hv-l.on').length === 0`), 'leave: zoom back, layers off');
});

// 4. reduced motion: nothing moves on its own
await run('desktop, reduced motion', {}, async (b) => {
  await b.goto(`${BASE}/retail-build-outs.html`, { width: 1280, height: 900, reduce: true });
  await b.ev('document.querySelector(".slides--loop").scrollIntoView({block:"center"})');
  await b.ev(watch('.slides--loop'));
  const p = await b.ev(rect('.slides--hover'));
  await mouse(b, 'mouseMoved', p.x, p.y);
  await b.sleep(10000);
  ok((await b.ev('window.__ch')).length === 0, 'loop does not advance');
  ok(await b.ev(`document.querySelector('.slides--hover.is-hov') === null && ${scale('.slides--hover')} === 1`), 'hover slide: no zoom, no cycle');
  ok(await b.ev(`document.querySelector('.slides--loop .slides-play').hidden`), 'pause button hidden (nothing to pause)');
  ok(await b.ev(`[...document.querySelectorAll('.slides--loop .slides-ctl button:not([hidden])')].length`) === 2, 'cluster is [prev][next]');
  ok(await b.ev('document.getAnimations().filter((a) => a.playState === "running").length') === 0, 'no running animations');
});

// 5. touch (hover: none, coarse pointer): cluster always shown, hover class still
await run('touch emulation', {}, async (b) => {
  await b.cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await b.goto(`${BASE}/retail-build-outs.html`, { width: 390, height: 844 });
  await b.ev('document.querySelector(".slides--loop").scrollIntoView({block:"center"})');
  await b.sleep(500);
  console.log('   (hover: hover) =', await b.ev('matchMedia("(hover: hover)").matches'));
  ok(await b.ev(`getComputedStyle(document.querySelector('.slides--loop .slides-ctl')).clipPath`) === 'none', 'touch: cluster always visible');
  await b.shot().then((png) => writeFileSync(`${out}/touch-390.png`, png));
}, ['--blink-settings=primaryHoverType=1,availableHoverTypes=1,primaryPointerType=3,availablePointerTypes=3']);

// 6. first-load flash: sample poster / panel photo / canvas states from the first frame
for (const [w, h, page] of [[1280, 800, '/'], [390, 844, '/'], [1280, 800, '/tour.html']]) {
  await run(`first load ${page} ${w}`, {}, async (b) => {
    await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `window.__f = []; const t0 = performance.now(); const snap = () => { const q = (s) => document.querySelector(s); const po = q('.stage-poster'), pp = q('.pp-photo') || q('[data-tp-photo]'), cv = q('.stage-root canvas, .tour-canvas');
      const vis = (e) => !!e && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().height > 0;
      window.__f.push({ t: Math.round(performance.now() - t0), poster: vis(po), panel: pp ? vis(pp) : null, panelPic: !!pp && !!pp.querySelector('img') && vis(pp), canvas: cv ? +getComputedStyle(cv).opacity : null, state: q('[data-stage]')?.dataset.state || '' }); requestAnimationFrame(snap); }; requestAnimationFrame(snap);` });
    await b.goto(`${BASE}${page}`, { width: w, height: h, dark: false });
    await b.sleep(5000);
    const f = await b.ev('window.__f');
    const poster = f.filter((x) => x.poster && x.state !== 'fallback').length;
    const early = f.find((x) => x.panel) || null;
    console.log(`   ${f.length} frames; poster painted in ${poster}; panel first visible at ${early?.t}ms; final ${JSON.stringify(f.at(-1))}`);
    ok(poster === 0, 'poster photo never paints before the model');
    const jobsReady = await b.ev(`!!document.querySelector('.pp-photo[data-ready], [data-tp-photo][data-ready]')`);
    ok(jobsReady, 'panel photo marked ready');
    const cv = f.filter((x) => x.canvas !== null && x.canvas > 0 && x.canvas < 1);
    console.log(`   canvas opacity frames mid-fade: ${cv.length}`);
    await b.shot().then((png) => writeFileSync(`${out}/first-${page.replace(/\W/g, '') || 'home'}-${w}.png`, png));
  });
}
console.log(bad ? `${bad} FAILED` : 'all passed');
process.exit(bad ? 1 : 0);
