// Projects: filter (radios, ?type=), photo count, accessible lightbox (native dialog: focus stays inside, Esc closes), Recent work band placement.
// Text comes from the page's own markup; nothing from the URL is ever shown.
import { typeFromQuery, queryForType, matchesType, countLine, position, step, bandIndex, INITIAL, moreLabel, phaseSequence, phaseLine, HOVER_START_MS, HOVER_STEP_MS } from './projects-core.js';

const items = [...document.querySelectorAll('.gallery > li[data-cat]')];
const countEl = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
const band = document.querySelector('[data-recent]');
const grid = document.querySelector('.gallery');
const radios = [...document.querySelectorAll('.filter input[name="type"]')];
const more = document.querySelector('[data-more]');
let expanded = false;   // "Show all" pressed for the current group
const visible = () => items.filter((li) => !li.hidden);
for (const li of items) li.dataset.cap = li.querySelector('figcaption').textContent;   // the lightbox reads this, never a caption the hover is showing

const home = document.querySelector('[data-recent-home]');
const slot = Object.assign(document.createElement('li'), { className: 'recent' });
function placeBand() {   // after the 8th photo, else after the grid (DOM order = visual order)
  if (!band) return;
  const vis = visible();
  const at = bandIndex(vis.length);
  if (at < vis.length) { vis[at - 1].after(slot); slot.append(band); } else { slot.remove(); home.append(band); }
}

function apply(type, push) {
  const match = items.filter((li) => matchesType(type, li.dataset.cat));
  const n = expanded ? match.length : Math.min(INITIAL, match.length);
  const show = new Set(match.slice(0, n));
  for (const li of items) li.hidden = !show.has(li);
  countEl.textContent = countLine(n, match.length);
  more.hidden = n >= match.length;
  more.textContent = moreLabel(match.length);
  empty.hidden = match.length > 0;
  grid.hidden = match.length === 0;
  for (const r of radios) r.checked = r.value === type;
  if (push) history.replaceState(null, '', location.pathname + queryForType(type));
  placeBand();
}
radios.forEach((r) => r.addEventListener('change', () => { expanded = false; apply(r.value, true); }));
more.addEventListener('click', () => {   // reveal the rest; focus moves to the first new photo so keyboard and screen reader users land there
  const first = items.find((li) => li.hidden && matchesType(radios.find((r) => r.checked).value, li.dataset.cat));
  expanded = true; apply(radios.find((r) => r.checked).value, false);
  first?.querySelector('a.thumb').focus();
});
document.querySelector('[data-show-all]')?.addEventListener('click', () => { expanded = false; apply('all', true); radios[0].focus(); });
apply(typeFromQuery(location.search), false);

// ---- lightbox ----
const dlg = document.querySelector('dialog.lb');
if (dlg && typeof dlg.showModal === 'function') {
  const img = dlg.querySelector('img');
  const msg = dlg.querySelector('.msg');
  const cap = dlg.querySelector('[data-lb-cap]');
  const cnt = dlg.querySelector('[data-lb-count]');
  let list = [], at = 0, from = null;

  function show(i) {
    at = i;
    const a = list[i].querySelector('a.thumb');
    const alt = a.querySelector('img').alt;
    img.hidden = true;
    msg.hidden = false;
    msg.textContent = 'Loading photo';
    img.onload = () => { img.hidden = false; msg.hidden = true; };
    img.onerror = () => { img.hidden = true; msg.textContent = alt; };   // the alt text stands in for a photo that will not load
    img.alt = alt;
    img.src = a.href;
    cap.textContent = list[i].dataset.cap;
    cnt.textContent = position(i, list.length);
  }
  const go = (d) => show(step(at, list.length, d));

  grid.addEventListener('click', (e) => {
    const a = e.target.closest('a.thumb');
    if (!a) return;
    e.preventDefault();
    from = a;
    list = visible();
    show(list.indexOf(a.closest('li')));
    dlg.showModal();
  });
  dlg.querySelector('[data-lb-prev]').addEventListener('click', () => go(-1));
  dlg.querySelector('[data-lb-next]').addEventListener('click', () => go(1));
  dlg.querySelector('[data-lb-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => { img.removeAttribute('src'); (from?.isConnected && !from.closest('[hidden]') ? from : document.querySelector('.filter input:checked'))?.focus(); });
  dlg.addEventListener('keydown', (e) => {   // Esc is native; arrows move through the photos
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  let x0 = null;   // swipe
  dlg.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', (e) => { if (x0 !== null && Math.abs(e.changedTouches[0].clientX - x0) > 50) go(e.changedTouches[0].clientX < x0 ? 1 : -1); x0 = null; });
}

// ---- hover phases: hovering (or keyboard-focusing) a card cross-fades through one photo per phase 1 to 5, then back to its own ----
// The photos come from other jobs (the page says so). Touch has no hover, so a tap only opens the lightbox. Reduced motion: no cycling.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const bank = items.map((li) => ({ slug: li.dataset.slug, phase: Number(li.dataset.phase) || 0, li }));
const cards = new WeakMap();
let phasesData = null;
const loadPhases = () => (phasesData ||= fetch('/data/tour.json').then((r) => r.json()).then((d) => d.phases || []).catch(() => []));

function cardOf(li) {
  let c = cards.get(li);
  if (!c) {
    const tag = li.querySelector('figcaption .tag');
    c = { li, frame: li.querySelector('.frame'), tag, saved: [...tag.childNodes].map((n) => n.cloneNode(true)), layers: null, active: false, run: 0, timer: 0 };
    cards.set(li, c);
  }
  return c;
}
function build(c, phases) {   // first hover: the five phase photos load now (nothing earlier)
  const host = document.createElement('span');
  host.className = 'hv';
  host.setAttribute('aria-hidden', 'true');
  c.layers = phaseSequence(items.indexOf(c.li), bank, c.li.dataset.slug).map((b) => {
    const layer = document.createElement('span');
    layer.className = 'hv-l';
    const pic = b.li.querySelector('picture').cloneNode(true);
    const img = pic.querySelector('img');
    img.loading = 'eager'; img.alt = ''; img.draggable = false; img.removeAttribute('fetchpriority');
    const fx = b.li.querySelector('.frame').style;
    layer.style.setProperty('--fx', fx.getPropertyValue('--fx') || '50%');
    layer.style.setProperty('--fy', fx.getPropertyValue('--fy') || '50%');
    layer.append(pic);
    host.append(layer);
    return { layer, line: phaseLine(b.phase, phases.length || 7, phases[b.phase - 1]?.short) };
  });
  c.frame.append(host);
}
function settle(c) {   // ease back (the CSS fade) to the card's own photo and caption
  clearTimeout(c.timer);
  for (const l of c.layers || []) l.layer.classList.remove('on');
  c.tag.replaceChildren(...c.saved.map((n) => n.cloneNode(true)));
}
async function startCycle(li) {
  if (reducedMotion.matches) return;
  const c = cardOf(li);
  if (c.active) return;
  c.active = true;
  const run = ++c.run;
  const phases = await loadPhases();
  if (!c.active || c.run !== run) return;
  if (!c.layers) build(c, phases);
  let k = 0;
  const tick = () => {
    if (!c.active || c.run !== run) return;
    if (k < c.layers.length) {
      c.layers[k].layer.classList.add('on');
      c.tag.textContent = c.layers[k].line;
      k++;
      c.timer = setTimeout(tick, HOVER_STEP_MS);
    } else settle(c);   // the last step is the card's own photo
  };
  c.timer = setTimeout(tick, HOVER_START_MS);
}
function stopCycle(li) {
  const c = cards.get(li);
  if (!c || !c.active) return;
  c.active = false;
  c.run++;
  settle(c);
}
for (const li of items) {
  li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') startCycle(li); });
  li.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') stopCycle(li); });
  li.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) startCycle(li); });
  li.addEventListener('focusout', () => stopCycle(li));
}
