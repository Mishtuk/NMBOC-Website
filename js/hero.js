// Home hero: Build-as-you-scroll (docs/design/hero-r3.md). Native sticky scroll only: this file reads scrollY, never moves it,
// except when a timeline dot is pressed (a smooth scroll to that card). One damped number, phi 0..7, drives the dots, the
// fill, the phone photo and the 3D stage (three.js loads lazily after first paint; stills flipbook when WebGL is out).
import { HERO_K, phiFromScroll, heroMode, captionMarks } from './hero-core.js';
import { dampPhi, phaseAt, cameraAt } from './tour/transition.js';
import { careSpots } from './hero-care.js';

const root = document.querySelector('.build');
if (root) init(root);

function init(root) {
  const html = document.documentElement;
  const $ = (s) => root.querySelector(s);
  const stage = $('.build__stage'), canvas = $('.build__canvas'), panel = $('.build__panel'), frame = $('.build__frame');
  const intro = $('.build__intro'), track = $('.build__track');
  const dots = [...root.querySelectorAll('.build__dot')];
  const steps = [...root.querySelectorAll('.build__step')];
  const cards = steps.map((s) => s.querySelector('.build__card'));
  const names = dots.map((d) => d.getAttribute('aria-label').replace(/^Phase \d: /, ''));
  const now = $('.build__now'), stepBtns = $('.build__steps'), inset = $('.build__inset'), cue = $('.build__cue');
  const fill = $('.build__fill');
  const head = document.querySelector('.site-head');
  const rmq = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => rmq.matches || html.dataset.motion === 'off';
  const desk = () => innerWidth >= 1100;
  let mode = '', marks = null, shift = 0;
  let phiT = 0, phiD = 0, cur = -1;
  let raf = 0, last = 0, inView = true;
  let gl = null, flip = null;
  // phase 7: the care circles and their popover (the dots and, on desktop, the phase card are never covered)
  const care = careSpots({ root, stage, reduced,
    obstacles: () => [$('.build__timeline'), ...(desk() && cur >= 1 ? [cards[cur - 1]] : [])],
    bottomInset: () => parseFloat(getComputedStyle(document.body).paddingBottom) || 0 });

  // ---------- layout: header height, reading-line marks, model offset (measured on load and resize, never per frame) ----------
  function measure() {
    const note = document.querySelector('.concept-bar');   // the concept note above the sticky header scrolls away: the first screen is that much shorter
    const strip = note ? note.offsetHeight : 0;
    const hh = head ? Math.round(head.getBoundingClientRect().height) : 0;
    root.style.setProperty('--head-h', `${hh}px`);
    root.style.setProperty('--strip-h', `${Math.round(strip)}px`);
    // the model centres in the area right of the text column (its right edge, not its width: on wide screens the column
    // starts well in from the left, and the phase card sat over the roof's care circle)
    shift = mode === 'scroll' && desk() && stage.clientWidth ? (panel.getBoundingClientRect().right - stage.getBoundingClientRect().left + 40) / 2 / stage.clientWidth : 0;
    if (gl) gl.s.resize();
    if (mode !== 'scroll') { marks = null; return; }
    const sy = scrollY, fh = frame.offsetHeight;
    const bar = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
    const line = desk() ? hh + fh / 2 : hh + fh + (innerHeight - hh - fh - bar) / 2;
    const start = root.getBoundingClientRect().top + sy - hh;   // the build starts on the first scroll (phones: the model teases under the intro)
    if (!desk()) {   // phones: the caption pins under the frame at `pin` and stays for the run row (hero.css)
      root.style.setProperty('--cap', `${track.offsetHeight}px`);
      const top = intro.getBoundingClientRect().bottom + sy + fh, run = root.getBoundingClientRect().bottom + sy - top - track.offsetHeight;
      marks = captionMarks(Math.max(0, start), top - hh - fh, run);
      return;
    }
    marks = [Math.max(0, start), ...cards.map((c) => { const r = c.getBoundingClientRect(); return r.top + sy + r.height / 2 - line; })];
  }

  function setMode() {
    const m = heroMode({ reduced: reduced(), height: innerHeight, width: innerWidth });
    if (m !== mode) {
      mode = m;
      html.classList.toggle('build-scroll', m === 'scroll');
      html.classList.toggle('build-tap', m === 'tap');
      stepBtns.hidden = m !== 'tap';
      if (m === 'tap') { const n = Math.max(0, cur); phiT = phiD = n; cur = -1; }   // reduced motion mid-visit: stay where the reader is (else the drawing, r6 T3)
    }
    measure();
    if (m === 'scroll') { phiT = phiFromScroll(scrollY, marks); if (!last) phiD = phiT; }
    if (gl) configureGL();
    render(true);
  }

  // ---------- state -> page ----------
  function setCurrent(n) {
    if (n === cur) return;
    cur = n;
    // the stepper marks phase 1 from first paint (r7 K14; the server HTML carries the same state): the drawing is phase 1 about to start
    const on = Math.max(1, n);
    dots.forEach((d, i) => {
      d.classList.toggle('is-done', i + 1 < on);
      if (i + 1 === on) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    now.innerHTML = '';
    const b = document.createElement('b');
    b.textContent = `Phase ${on}`;
    now.append(b, ` · ${names[on - 1]}`);
    steps.forEach((s, i) => s.classList.toggle('is-current', i + 1 === on));   // phone caption: phase 1 waits in it
    if (mode === 'scroll' && !desk()) showInset(n);
    if (!gl && !deep) flipTo(n);
  }

  const small = (n) => cards[n - 1]?.querySelector('.fig img')?.getAttribute('src')?.replace(/-\d+\.webp$/, '-480.webp');
  function showInset(n) {
    inset.hidden = n < 1;
    if (n < 1) return;
    const [a, b] = inset.children, on = a.classList.contains('is-on') ? a : b.classList.contains('is-on') ? b : null;
    const next = on === a ? b : a, src = small(n);
    if (!src) return;
    next.src = src;
    next.classList.add('is-on');
    on?.classList.remove('is-on');
    for (const k of [n - 1, n + 1]) if (small(k)) new Image().src = small(k);   // current +- 1 ready
  }

  // stills flipbook (no WebGL yet, or none at all): the 3D stills per phase crossfade; phase 0 is the drawing itself
  const still = (n) => `/NMBOC-Website/media/model-a-${n}-${stage.clientWidth > 900 ? 1600 : 960}.webp`;
  function flipTo(n) {
    if (!flip) {
      flip = document.createElement('div');
      flip.className = 'build__flip';
      flip.setAttribute('aria-hidden', 'true');
      flip.innerHTML = '<img alt="" decoding="async"><img alt="" decoding="async">';
      canvas.before(flip);
    }
    const [a, b] = flip.children, on = flip.querySelector('.is-on');
    if (n < 1) { on?.classList.remove('is-on'); return; }
    const next = on === a ? b : a;
    next.src = still(n);
    next.classList.add('is-on');
    on?.classList.remove('is-on');
    for (const k of [n - 1, n + 1]) if (k >= 1 && k <= 7) new Image().src = still(k);
  }

  // ---------- one loop: damped phi -> CSS var, dots, stage (runs only while something moves and the hero is on screen) ----------
  const frames = [];
  function render(force = false) {
    fill.style.setProperty('--phi', phiD.toFixed(3));   // on the one element that reads it: no style recalc of the whole .build subtree
    const hint = mode === 'scroll' && phiT > 0;   // r9 H15: "Scroll to watch it go up" only while progress is 0
    if (cue.hidden !== hint) cue.hidden = hint;
    setCurrent(phaseAt(Math.max(cur, 0), phiD));
    care.set(cur === 7 && (!gl || phiD >= 6.65), !gl);   // with WebGL, once the rings are half in
    if (gl) { gl.s.setProgress(phiD, { cam: mode === 'scroll' }); gl.s.render(force); }
  }
  function wake() { if (!raf && inView) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(t) {
    raf = 0;
    const dt = Math.min(0.1, Math.max(0.001, (t - last) / 1000));
    last = t;
    if (mode === 'scroll') {
      phiT = phiFromScroll(scrollY, marks);
      phiD = dampPhi(phiD, phiT, dt);   // frame-rate independent; pieces, camera, light and shadows all follow this one value
    } else phiD = phiT;
    const moving = Math.abs(phiT - phiD) > 5e-4;
    if (gl && moving) watch(dt);
    render(!moving);
    if (moving) raf = requestAnimationFrame(tick);
  }
  function setDpr(r) {
    r = Math.min(devicePixelRatio || 1, r);
    if (gl.s.renderer.getPixelRatio() !== r) { gl.s.renderer.setPixelRatio(r); gl.s.resize(); }
  }
  // watchdog (section 12): p90 frame over 22 ms for about 2 s -> pixel ratio x0.85 (floor 0.75) -> shadows off -> pixel
  // ratio x0.75 (floor 0.5); the stills only if the p90 is still over 40 ms after that (sharpness goes before the shadows:
  // a shadow switching off mid-scroll is a visible lighting jump). Frames of a hidden / throttled tab (dt clamped at
  // 0.1 s by tick) say nothing about the GPU and are not counted.
  function watch(dt) {
    if (document.hidden || dt >= 0.09) return;
    frames.push(dt * 1000);
    if (frames.length < 120) return;
    const p90 = frames.sort((x, y) => x - y)[Math.floor(frames.length * 0.9)];
    frames.length = 0;
    if (p90 <= 22) return;
    if ((gl.level || 0) >= 3) { if (p90 > 40) dropGL(); return; }
    gl.level = (gl.level || 0) + 1;
    if (gl.level === 1) setDpr(gl.ratio = Math.max(0.75, gl.ratio * 0.85));
    else if (gl.level === 2) { gl.s.sun.castShadow = false; gl.s.render(true); }
    else setDpr(gl.ratio = Math.max(0.5, gl.ratio * 0.75));
  }

  // ---------- dots and Previous / Next ----------
  function goTo(n, e) {
    n = Math.min(7, Math.max(1, n));
    if (mode === 'scroll' && marks) {
      e?.preventDefault();
      scrollTo({ top: marks[n], behavior: reduced() ? 'auto' : 'smooth' });   // native scroll; the build plays at its capped speed
    } else if (mode === 'tap') {
      e?.preventDefault();
      phiT = phiD = n;
      render(true);
      if (gl) poseOrbit();
    } else return;
    history.replaceState(null, '', `#phase-${n}`);
  }
  dots.forEach((d, i) => d.addEventListener('click', (e) => goTo(i + 1, e)));
  // phone caption: a hidden card's link takes focus (Tab, screen reader) -> go to that phase so the focused text shows
  track.addEventListener('focusin', (e) => {
    const n = steps.indexOf(e.target.closest('.build__step')) + 1;
    if (mode !== 'scroll' || desk() || !marks || n < 1 || n === cur) return;
    scrollTo(0, marks[n]);
    phiT = phiD = n;
    render(true);
  });
  stepBtns.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) goTo(Math.max(1, cur) + Number(b.dataset.step)); });   // from the drawing, Next goes to 2: the stepper already shows 1

  // ---------- 3D stage: loads after first paint on the first scroll, pointer, key or idle moment ----------
  function webgl2() {
    const c = navigator.connection;
    if ((c && c.saveData) || (navigator.deviceMemory && navigator.deviceMemory < 4)) return false;
    try { const x = document.createElement('canvas').getContext('webgl2'); x?.getExtension('WEBGL_lose_context')?.loseContext(); return !!x; } catch { return false; }
  }
  let loading = false;
  // refreshed mid-build with 3D available: the drawing (phase 0) and a still used to flash before the model; now the stage waits empty and the 3D starts at once
  let deep = false;
  async function loadGL() {
    if (gl || loading || !webgl2()) return;
    loading = true;
    const t0 = performance.now();
    let net = Infinity;
    try {
      const [{ Stage }, { readPalette, watchTheme }] = await Promise.all([import('./tour/stage.js'), import('./tour/theme.js')]);
      net = performance.now() - t0;   // how long the module files took to arrive: the link-speed probe for the phone photos
      canvas.hidden = false;
      // MSAA on phones too (was desktop only): without it every 1 px edge crawled as the camera moved (flicker meter at
      // 390x844: p90 2497 -> 991); the phone canvas is small, so it cost about nothing (hero-perf 390, 4x CPU: 87 -> 82 fps)
      // pixel budget: 1.8 MP drawn (and 1.5x the CSS size), chosen once at the first size (Stage.resize); from 1100 px
      // Stage.sharpen then raises it to up to 2.6 MP, only if this GPU still draws the heaviest phase within 12 ms (r8 G14)
      const s = new Stage(canvas, { reduced: reduced(), compact: true, antialias: true, pixelBudget: 1.8e6, maxRatio: 1.5, shift: () => shift, onFail: dropGL,
        onFrame: (cam) => { if (gl) care.frame(cam, gl.s.ringAt); } });
      s.applyPalette(readPalette());
      // model A in tasks (was one 518-553 ms task at x4): geometry + paint, then the studio reflections, then the scene
      const hop = async () => { await new Promise((r) => setTimeout(r, 0)); if (canvas.hidden) throw 0; };   // dropGL (context lost) meanwhile: stop
      try { const pre = s.prelinkRoom(); await s.warm('A'); await pre; await hop(); s.roomEnv(); await hop(); } catch (e) { if (e !== 0) throw e; s.dispose(); return; }   // pre: the room links on the driver's threads during warm
      s.setBuilding('A', 6, true);
      s.enableProgress({ k: HERO_K });
      s.controls.enableZoom = false;   // the wheel always scrolls the page (never trapped)
      s.controls.enablePan = false;
      await s.precompile();   // the shaders link on the driver's threads while the page stays free (the stage draws nothing until setActive)
      // warm-up while the drawing still shows: every shader variant, shadow pass and contact-shadow bake the build will
      // need, so scrolling never stalls on a first-time compile (one state per macrotask, the page stays responsive)
      // 1x1 scissor: shaders/shadow maps still build, but the fragment work is skipped (finally restores it for the tier frames)
      s.renderer.setScissor(0, 0, 1, 1); s.renderer.setScissorTest(true);
      try {
        for (let p = 0; p <= 7.01; p += 0.5) {
          s.setProgress(p);
          s.render(true);
          await new Promise((r) => setTimeout(r, 0));
        }
      } finally { s.renderer.setScissorTest(false); }
      s.prog.last = null;
      // tier for this GPU, before the canvas shows: time the heaviest phase (shaders are compiled by now; readPixels makes
      // the GPU finish) at the budgeted ratio; a slow one gets a lower ratio (about 18 ms target, floor 0.75) and a 1024 shadow map
      const g = s.renderer.getContext(), px = new Uint8Array(4), ts = [];
      s.setProgress(7);
      for (let i = 0; i < 4; i++) { s.shadowDirty = true; const t = performance.now(); s.render(true); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); ts.push(performance.now() - t); }
      const ms = ts.sort((a, b) => a - b)[2];
      s.tierMs = ms;   // QA
      if (ms <= 20) await s.sharpen();   // desktop only: up to 2.6 MP if this GPU still draws phase 7 within 12 ms; final before data-gl
      let ratio = s.renderer.getPixelRatio();
      if (ms > 20) {
        ratio = Math.max(0.75, ratio * Math.sqrt(18 / ms));
        s.sun.shadow.mapSize.set(1024, 1024); s.sun.shadow.map?.dispose(); s.sun.shadow.map = null;
      }
      s.prog.last = null;
      gl = { s, ratio, ms, unwatch: watchTheme((p) => { s.applyPalette(p); s.render(true); }) };
      setDpr(ratio);   // one pixel ratio, scrolling or still (sharpening 250 ms after each wheel pause read as a flicker)
      s.setActive(inView && !document.hidden);
      configureGL();
      render(true);   // the drawing the page already shows (phi 0 until the visitor scrolls or picks a phase): the canvas fades in over its twin
      requestAnimationFrame(() => { if (gl) { root.setAttribute('data-gl', ''); flip?.querySelector('.is-on')?.classList.remove('is-on'); } });
    } catch (err) {
      console.warn('[hero] 3D view unavailable:', err);
      dropGL();
    }
    // phones: the 3D module files came in fast = a fast link, so the photos follow at once; on a slow link they wait for the 12 s fallback
    if (innerWidth < 700 && net < 1500) warmOnce();
  }
  function configureGL() {
    const c = gl.s.controls;
    c.enabled = mode === 'tap';
    canvas.style.pointerEvents = mode === 'tap' ? 'auto' : 'none';
    gl.s.reduced = reduced();
    c.enableDamping = !reduced();
    if (mode === 'tap') poseOrbit();
  }
  function poseOrbit() {   // tap mode: the phase's camera, then the reader may drag to turn it
    const c = gl.s.controls, k = cameraAt(phiD).tgt;
    gl.s.prog.last = null;
    gl.s.setProgress(phiD, { cam: true });
    c.target.set(k[0], k[1], k[2]);
    c.update();
    gl.s.render(true);
  }
  function dropGL() {
    const g = gl;
    gl = null;
    deep = false; root.removeAttribute('data-deep');
    root.removeAttribute('data-gl');
    canvas.hidden = true;
    if (g) { g.unwatch?.(); try { g.s.dispose(); } catch { /* already gone */ } }
    const n = cur; cur = -1; setCurrent(n);   // the flipbook takes over at the current phase
    render(true);
  }
  // Below-the-fold photos: native lazy loading waits until they are near the screen, so a fast scroll met empty boxes. After load they
  // are fetched 4 at a time (3 on phones, 8 in all), nearest to the screen first (so a scroll re-aims the queue at where the visitor is), not all at once, so
  // the 3D files are not starved. Skipped on Save-Data and 2G, where the extra weight would cost the visitor real money.
  // Returns a promise that settles once the 8 nearest photos are in (the 3D files wait for that, so they do not share a slow link with them).
  function warmImages() {
    if (reduced()) return Promise.resolve();   // reduced motion keeps the lighter page
    const c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return Promise.resolve();
    const q = [...document.querySelectorAll('img[loading="lazy"]')].filter((i) => !i.complete && (i.getClientRects().length || (mode === 'tap' && i.closest('.build__step'))));
    let busy = 0, settled = 0, first, phone = innerWidth < 700, budget = phone ? 8 : Infinity;   // phones: 8 photos ahead, 3 at a time, the rest stay natively lazy (data cost)
    const firstEight = new Promise((r) => { first = r; });
    const take = (k, urgent) => {
      const i = q.splice(k, 1)[0], end = () => { busy--; if (++settled >= 8 || (!q.length && !busy)) first(); pump(); };
      busy++;
      i.addEventListener('load', end, { once: true });
      i.addEventListener('error', end, { once: true });
      if (urgent) i.fetchPriority = 'high';   // on screen (or one screen away) now: ahead of the background queue
      i.loading = 'eager';
    };
    const pump = () => {
      for (let k = q.length - 1; k >= 0; k--) { const r = q[k].getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight * 1.5) take(k, true); }
      while (busy < (phone ? 3 : 4) && q.length && budget > 0) {
        budget--;
        const mid = innerHeight / 2, d = (i) => Math.abs(i.getBoundingClientRect().top - mid);
        let n = 0;
        q.forEach((i, k) => { if (d(i) < d(q[n])) n = k; });
        take(n);
      }
    };
    let tick = 0;
    addEventListener('scroll', () => { if (q.length && !tick) tick = requestAnimationFrame(() => { tick = 0; pump(); }); }, { passive: true });
    pump();
    if (!q.length && !busy) first();
    setTimeout(first, 4000);   // never hold the 3D back for long
    return firstEight;
  }
  // phones start the photos after the 3D files have landed, if that was quick (else after 12 s), so the two never fight over a slow link
  let warmed = null;
  const warmOnce = () => (warmed ||= warmImages());
  function armGL() {
    const phone = innerWidth < 700;
    const photos = phone ? Promise.resolve() : warmOnce();
    if (phone) setTimeout(warmOnce, 12000);
    const go = () => { off(); loadGL(); };
    // reduced motion keeps the still (the lighter page) until the visitor touches the model: no idle or scroll start
    const evs = reduced() ? ['pointerdown', 'keydown'] : ['scroll', 'pointerdown', 'keydown'];
    const off = () => { evs.forEach((ev) => removeEventListener(ev, go)); window.cancelIdleCallback?.(idle); };
    evs.forEach((ev) => addEventListener(ev, go, { once: true, passive: true }));
    let idle = 0;
    if (!reduced()) Promise.race([photos, new Promise((r) => setTimeout(r, 4000))]).then(() => { idle = (window.requestIdleCallback || ((f) => setTimeout(f, 300)))(go, { timeout: 1500 }); });
  }

  // ---------- wiring ----------
  addEventListener('scroll', () => { if (mode === 'scroll') wake(); }, { passive: true });
  let rz = 0;
  const relayout = () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { setMode(); wake(); }); };
  addEventListener('resize', relayout);
  new ResizeObserver(relayout).observe(root);
  rmq.addEventListener('change', relayout);
  addEventListener('motionchange', relayout);
  document.fonts?.ready.then(relayout);
  new IntersectionObserver((es) => {
    inView = es[es.length - 1].isIntersecting;
    gl?.s.setActive(inView && !document.hidden);
    if (inView) wake(); else { cancelAnimationFrame(raf); raf = 0; care.close(false); }
  }).observe(root);
  document.addEventListener('visibilitychange', () => gl?.s.setActive(inView && !document.hidden));

  setMode();
  if (mode === 'scroll' && phiT > 0.5 && webgl2()) { deep = true; root.setAttribute('data-deep', ''); flip?.querySelector('.is-on')?.classList.remove('is-on'); loadGL(); }
  const h = /^#phase-([1-7])$/.exec(location.hash);
  if (h && mode === 'tap') goTo(Number(h[1]));
  root.__stage = () => gl?.s;   // QA only (tools/qa/hero-perf.mjs)
  root.setAttribute('data-ready', '');
  if (document.readyState === 'complete') armGL(); else addEventListener('load', armGL, { once: true });
}
