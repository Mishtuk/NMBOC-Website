// N10 phone/tablet check of /tour.html with touch emulation.   node demo/tools/qa/tour-phone.mjs [outdir]   (server on 127.0.0.1:4321)
import { writeFileSync, mkdirSync } from 'node:fs';
import { launch } from './cdp.mjs';
const U = 'http://127.0.0.1:4321/tour.html';
const out = process.argv[2] || '../docs/review/r4/tour-phone';
mkdirSync(out, { recursive: true });
const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const log = (...a) => console.log(...a);
const touch = async (type, pts) => b.cdp('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, i) => ({ x: p[0], y: p[1], id: i })) });
const swipe = async (from, to, steps = 12) => {
  await touch('touchStart', [from]);
  for (let i = 1; i <= steps; i++) { await touch('touchMove', [[from[0] + (to[0] - from[0]) * i / steps, from[1] + (to[1] - from[1]) * i / steps]]); await b.sleep(16); }
  await touch('touchEnd', []);
};
const tap = async (x, y) => { await touch('touchStart', [[x, y]]); await b.sleep(50); await touch('touchEnd', []); await b.sleep(120); };
const rect = (sel) => b.ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,cx:r.x+r.width/2,cy:r.y+r.height/2}})()`);
const shot = async (name) => { const f = `${out}/${name}.png`; writeFileSync(f, await b.shot()); log('shot', f); };
const state = () => b.ev(`(()=>{const t=document.querySelector('[data-tour-root]').__tour;const s=t&&t._stage();const c=s&&s.controls;return {st:t&&t.getState(),az:c&&+c.getAzimuthalAngle().toFixed(3),pol:c&&+c.getPolarAngle().toFixed(3),dist:c&&+s.camera.position.distanceTo(c.target).toFixed(2),mode:s&&s.mode,sy:Math.round(scrollY),pos:s&&s.camera.position.toArray().map(v=>+v.toFixed(1))}})()`);

async function run(name, width, height) {
  log('\n=== ' + name + ' ' + width + 'x' + height);
  await b.goto(U, { width, height, dpr: 2 });
  await b.cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await b.cdp('Emulation.setEmitTouchEventsForMouse', { enabled: true, configuration: 'mobile' });
  await b.ev('scrollTo(0,0)');
  await b.sleep(1500);
  await b.ev(`document.querySelector('[data-stage]').scrollIntoView()`);
  await b.sleep(15000);
  const info = await b.ev(`(()=>{const q=s=>[...document.querySelectorAll(s)];const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>0&&r.height>0&&cs.visibility!=='hidden'};
   return {docW:document.documentElement.scrollWidth,vw:innerWidth,mode:document.querySelector('[data-tour-root]').dataset.tourMode,
   small:q('.tour button,.tour label.tour-seg,.tour label.tour-step,.tour-picker label,.tour-picker button,.tour-panel a,.tour-panel button,.tour-hot,[data-stage] a,[data-stage] button').filter(vis).map(e=>{const r=e.getBoundingClientRect();return [(e.getAttribute('aria-label')||e.textContent||e.className).trim().slice(0,28),Math.round(r.width),Math.round(r.height)]}).filter(a=>a[1]<44||a[2]<44)}})()`);
  log(JSON.stringify(info));
  await shot(name + '-0-load');
  return info;
}
// tap an element by selector: scroll it to mid-view, check nothing covers its centre, then touch it
const covered = (sel) => b.ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return t&&!(e===t||e.contains(t)||t.contains(e))?(t.className||t.tagName)+'':''})()`);
async function tapSel(sel, label, center = true) {
  if (center) await b.ev(`document.querySelector(${JSON.stringify(sel)}).scrollIntoView({block:'center'})`);
  await b.sleep(150);
  const r = await rect(sel); if (!r) { log('MISSING', label || sel); return null; }
  const c = await covered(sel);
  if (c) log('COVERED', label || sel, 'by', c);
  await tap(r.cx, r.cy);
  return r;
}
const shown = (sel) => b.ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});return !!e&&!e.hidden&&e.getBoundingClientRect().width>0})()`);

async function interact(name, width, height) {
  const info = await run(name, width, height);
  const P = name + '-';
  // scroll so the whole canvas is in view
  await b.ev(`document.querySelector('.tour-stage').scrollIntoView({block:'start'});scrollBy(0,-70)`);
  await b.sleep(300);
  let c = await rect('.tour-canvas');
  const mid = [c.cx, c.y + c.h * 0.6];
  let s0 = await state();
  // 1 vertical swipe over the model: page must scroll, model must not turn
  await swipe([mid[0], mid[1] + 60], [mid[0], mid[1] - 100]);
  await b.sleep(400);
  let s1 = await state();
  log('canvas touch-action', await b.ev("getComputedStyle(document.querySelector('.tour-canvas')).touchAction"), '(scroll itself cannot be driven by CDP touch in headless)');
  log('vswipe: scrollY', s0.sy, '->', s1.sy, 'azimuth', s0.az, '->', s1.az, (s1.sy > s0.sy ? 'PAGE SCROLLS' : 'PAGE DID NOT SCROLL'));
  await b.ev(`document.querySelector('.tour-stage').scrollIntoView({block:'start'});scrollBy(0,-70)`); await b.sleep(300);
  // 2 horizontal drag: orbit
  s0 = await state();
  await swipe([mid[0] - 80, mid[1]], [mid[0] + 80, mid[1]]);
  await b.sleep(300);
  s1 = await state();
  log('hswipe: azimuth', s0.az, '->', s1.az, 'scrollY', s0.sy, '->', s1.sy, s1.az !== s0.az ? 'ORBITS' : 'NO ORBIT');
  await shot(P + '1-orbit');
  // 3 diagonal drag
  s0 = await state();
  await swipe([mid[0] - 60, mid[1] - 20], [mid[0] + 60, mid[1] + 60]);
  await b.sleep(200);
  s1 = await state();
  log('diag: azimuth', s0.az, '->', s1.az, 'polar', s0.pol, '->', s1.pol, 'scrollY', s0.sy, '->', s1.sy);
  // 4 pinch zoom (two fingers apart)
  await b.sleep(1500);
  s0 = await state();
  await touch('touchStart', [[mid[0] - 20, mid[1]], [mid[0] + 20, mid[1]]]);
  for (let i = 1; i <= 10; i++) { await touch('touchMove', [[mid[0] - 20 - i * 8, mid[1]], [mid[0] + 20 + i * 8, mid[1]]]); await b.sleep(16); }
  await touch('touchEnd', []);
  await b.sleep(200);
  s1 = await state();
  log('pinch out: dist', s0.dist, '->', s1.dist, 'scrollY', s0.sy, '->', s1.sy, 'vv scale', await b.ev('visualViewport.scale'));
  await touch('touchStart', [[mid[0] - 100, mid[1]], [mid[0] + 100, mid[1]]]);
  for (let i = 1; i <= 10; i++) { await touch('touchMove', [[mid[0] - 100 + i * 8, mid[1]], [mid[0] + 100 - i * 8, mid[1]]]); await b.sleep(16); }
  await touch('touchEnd', []);
  await b.sleep(200);
  const s2 = await state();
  log('pinch in: dist', s1.dist, '->', s2.dist);
  // 5 buttons
  s0 = await state();
  await tapSel('[data-tour-root] [data-act=zoomin]', 'zoomin'); await b.sleep(900); s1 = await state(); log('+: dist', s0.dist, '->', s1.dist);
  await tapSel('[data-tour-root] [data-act=zoomout]', 'zoomout'); await tapSel('[data-tour-root] [data-act=zoomout]', 'zoomout'); await b.sleep(900); const s3 = await state(); log('-x2: dist', s1.dist, '->', s3.dist);
  await tapSel('[data-tour-root] [data-act=reset]', 'reset'); await b.sleep(2500); const s4 = await state(); log('reset: dist', s3.dist, '->', s4.dist, 'az', s4.az, 'pol', s4.pol);
  // 6 phase band taps
  await b.ev(`document.querySelector('.tour-stage').scrollIntoView({block:'start'});scrollBy(0,-70)`); await b.sleep(300);
  const res = [];
  for (let n = 1; n <= 7; n++) {
    const sel = `[data-tour-root] .tour-band .tour-step:nth-child(${n})`;
    const r = await tapSel(sel, 'phase ' + n, false);
    await b.sleep(250);
    const st = (await state()).st;
    res.push(`${n}:${st.phase}${r ? `(${Math.round(r.w)}x${Math.round(r.h)})` : ''}`);
  }
  log('phase taps', res.join(' '));
  // 7 building picker
  const bres = [];
  for (const id of ['B', 'C', 'D', 'A']) {
    const r = await tapSel(`.tour-picker .tour-seg[data-b="${id}"]`, 'building ' + id);
    await b.sleep(400);
    bres.push(`${id}:${(await state()).st.building}(${Math.round(r.w)}x${Math.round(r.h)})`);
  }
  log('building taps', bres.join(' '));
  // 8 prev / next / play
  await tapSel('[data-tour-root] [data-act=prev]', 'prev'); await tapSel('[data-tour-root] [data-act=next]', 'next');
  log('prev/next phase now', (await state()).st.phase, 'play button shown?', await shown('[data-tour-root] [data-act=play]'));
  // 9 phase 7 care hotspots
  await b.ev(`document.querySelector('[data-stage]').scrollIntoView({block:'start'});scrollBy(0,-70)`); await b.sleep(300);
  await tapSel('[data-tour-root] .tour-band .tour-step:nth-child(7)', 'phase 7', false);
  await b.sleep(14000);
  const hs = await b.ev(`[...document.querySelectorAll('.tour-hot')].map(e=>{const r=e.getBoundingClientRect();return [e.getAttribute('aria-label')||e.textContent.trim(),Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]})`);
  log('hotspots', JSON.stringify(hs));
  await shot(P + '2-phase7');
  if (hs.length) {
    const h = hs[0];
    await tap(h[1] + h[3] / 2, h[2] + h[4] / 2);
    await b.sleep(500);
    log('card shown', await shown('.tour-card'), JSON.stringify(await rect('.tour-card')), 'card host panel?', await b.ev(`!!document.querySelector('.tour-card')?.closest('.tour-panel')`));
    await shot(P + '3-hotspot-card');
    const x = await rect('.tour-card-x'); if (x) log('card close', Math.round(x.w) + 'x' + Math.round(x.h), 'covered', await covered('.tour-card-x'));
  }
  // 10 walk mode
  await b.ev(`document.querySelector('[data-stage]').scrollIntoView({block:'start'});scrollBy(0,-70)`); await b.sleep(300);
  await tapSel('[data-tour-root] .tour-views .tour-seg:nth-of-type(2)', 'walk');
  await b.sleep(1500);
  log('walk: mode', (await state()).mode, 'pad shown', await shown('.tour-pad'), JSON.stringify(await rect('.tour-pad')));
  await b.ev(`document.querySelector('.tour-pad').scrollIntoView({block:'center'})`); await b.sleep(300);
  await shot(P + '4-walk');
  for (const m of ['f', 'tl', 'tr', 'b']) {
    const sel = `[data-move=${m}]`;
    const cv = await covered(sel);
    const r = await rect(sel);
    const a = await state();
    await touch('touchStart', [[r.cx, r.cy]]);
    await b.sleep(700);
    const mid2 = await state();
    await touch('touchEnd', []);
    await b.sleep(200);
    log('pad', m, Math.round(r.w) + 'x' + Math.round(r.h), 'covered:', cv || 'no', 'pos', JSON.stringify(a.pos), '->', JSON.stringify(mid2.pos), 'scrollY', a.sy, mid2.sy);
  }
  // walk look drag
  await b.ev(`document.querySelector('.tour-stage').scrollIntoView({block:'start'});scrollBy(0,-70)`); await b.sleep(300);
  c = await rect('.tour-canvas');
  s0 = await state();
  await swipe([c.cx - 60, c.y + c.h * 0.6], [c.cx + 60, c.y + c.h * 0.6]);
  s1 = await state();
  log('walk look drag: pos/yaw changed?', JSON.stringify(s0.pos), JSON.stringify(s1.pos), 'scrollY', s0.sy, s1.sy);
  await swipe([c.cx, c.y + c.h * 0.6 + 60], [c.cx, c.y + c.h * 0.6 - 100]);
  log('walk vswipe scrollY', (await state()).sy);
  // back to orbit
  await b.ev(`document.querySelector('[data-stage]').scrollIntoView({block:'start'});scrollBy(0,-70)`); await b.sleep(300);
  await tapSel('[data-tour-root] .tour-views .tour-seg:nth-of-type(1)', 'orbit');
  // 11 season switch (Colors panel)
  const opener = '[data-colors-open]';
  const inView = () => b.ev(`(()=>{const e=[...document.querySelectorAll('[data-colors-open]')].find(e=>e.offsetParent);const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]})()`);
  const toggle = () => b.ev(`[...document.querySelectorAll('[data-colors-open]')].find(e=>e.offsetParent).scrollIntoView({block:'center'})`).then(async () => { await b.sleep(200); const r = await b.ev(`(()=>{const e=[...document.querySelectorAll('[data-colors-open]')].find(e=>e.offsetParent);const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); await tap(r[0], r[1]); await b.sleep(400); });
  log('colors opener size', JSON.stringify(await inView()));
  for (const v of ['snow', 'christmas', 'normal']) {
    await toggle();
    const sel = `#colors-panel [data-season-set="${v}"]`;
    log('panel open', await b.ev(`!document.getElementById('colors-panel').hidden`));
    const vis = await rect(sel);
    if (!vis) { log('MISSING season button', v); continue; }
    await tapSel(sel, 'season ' + v, false);
    await b.sleep(600);
    const got = await b.ev('document.documentElement.dataset.season');
    await b.ev(`document.getElementById('colors-panel').hidden||document.querySelector('[data-colors-open]').click()`);
    await b.ev(`document.querySelector('.tour-stage').scrollIntoView({block:'start'});scrollBy(0,-70)`); await b.sleep(1500);
    log('season', v, 'set', got, 'target', Math.round(vis.w) + 'x' + Math.round(vis.h));
    await shot(P + '5-season-' + v);
  }
  return info;
}
const only = process.argv[3];
try {
  for (const [n, w, h] of [['p390', 390, 844], ['p360', 360, 780], ['t768', 768, 1024]]) {
    if (only && only !== n) continue;
    await interact(n, w, h);
  }
} finally { log(b.logs); await b.close(); }
