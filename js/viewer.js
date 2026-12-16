// Photo viewer: one shared dialog for every photo preview on the site (slideshow slides, photo buttons, Projects tiles, tour panel, brand cards).
// It steps through a fixed set (photoSet: the job in phase order, or the no-job photos of the group clicked in); only the photo,
// its caption and the "3 of 7" counter change while stepping (Q4). Built on first use; all text goes in with textContent.
// Native <dialog>: Esc closes, the page behind is inert, focus stays inside; Tab is also wrapped by hand for older engines.
import { loadJobData } from './job-data.js';
import { viewModel, srcsetOf, midSrc } from './viewer-core.js';
import { axisOf, commitDrag, dragSpeed, wrapIndex } from './slides-core.js';

const ARROW = { prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7' };
const SIZES = '100vw';
const ALL = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

let ui = null;        // built on first open
let data = null;      // { index, phases }
let view = null;      // the current view model
let at = 0, opener = null, token = 0;

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
function arrow(dir) {
  const b = el('button', `pv-${dir}`);
  b.type = 'button';
  b.setAttribute('aria-label', dir === 'prev' ? 'Previous photo' : 'Next photo');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', ARROW[dir]);
  svg.append(p); b.append(svg);
  return b;
}

function build() {
  const dlg = el('dialog', 'lb pv');
  dlg.setAttribute('aria-labelledby', 'pv-title');
  const top = el('div', 'pv-top');
  const title = el('h2', 'pv-title');
  title.id = 'pv-title';
  const close = el('button', 'btn pv-close', 'Close');
  close.type = 'button';
  top.append(title, close);

  const stage = el('div', 'pv-stage');
  const img = el('img', 'pv-img');
  img.draggable = false; img.decoding = 'async';
  const msg = el('p', 'msg pv-msg');
  msg.hidden = true;
  const prev = arrow('prev'), next = arrow('next');
  stage.append(prev, img, msg, next);

  const cap = el('p', 'pv-cap');
  cap.setAttribute('aria-live', 'polite');
  const capText = el('span'), count = el('span', 'pv-count');
  cap.append(capText, ' ', count);

  dlg.append(top, stage, cap);
  document.body.append(dlg);
  ui = { dlg, title, close, stage, img, msg, prev, next, capText, count };

  close.addEventListener('click', () => dlg.close());
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', onClose);
  dlg.addEventListener('keydown', onKey);
  drag(stage);
}

// ---- showing a photo ----
function paintImage(item) {
  const photo = data.index.photos.get(item.slug);
  const mine = ++token;
  const { img, msg } = ui;
  img.classList.remove('is-in');
  msg.hidden = false; msg.textContent = 'Loading photo';
  img.onload = () => { if (mine !== token) return; msg.hidden = true; img.classList.add('is-in'); };
  img.onerror = () => { if (mine !== token) return; msg.textContent = photo.alt || 'This photo could not be loaded.'; };   // the alt text stands in for a photo that will not load
  img.alt = photo.alt || '';
  img.sizes = SIZES;
  img.srcset = srcsetOf(photo);   // lazy: only the photo on screen is requested, at the size this screen needs
  img.src = midSrc(photo);
}

function showItem(i) {
  at = wrapIndex(i, view.items.length);
  const item = view.items[at];
  ui.capText.textContent = item.caption;
  ui.count.textContent = view.items.length > 1 ? `${at + 1} of ${view.items.length}` : '';
  paintImage(item);
}

function show(slug, group) {
  view = viewModel(data.index, slug, data.phases, group);
  if (!view) return false;
  ui.title.textContent = view.heading;
  ui.prev.hidden = ui.next.hidden = ui.count.hidden = view.items.length < 2;   // a lone photo: no arrows, no counter (Q5)
  showItem(view.at);
  return true;
}
const go = (d) => { if (view && view.items.length > 1) showItem(at + d); };

// ---- keys, focus ----
function onKey(e) {
  if (e.key === 'Tab') {   // wrap focus inside the dialog
    const list = [...ui.dlg.querySelectorAll(ALL)].filter((x) => !x.hidden && x.getClientRects().length);
    if (!list.length) return;
    const first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    return;
  }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  else if ((e.key === 'Home' || e.key === 'End') && view.items.length > 1) { e.preventDefault(); showItem(e.key === 'Home' ? 0 : view.items.length - 1); }
}
function onClose() {
  token++;
  ui.img.removeAttribute('src'); ui.img.removeAttribute('srcset');
  document.documentElement.classList.remove('pv-open');
  const back = opener && opener.isConnected && opener.getClientRects().length ? opener : null;
  opener = null;
  const m = document.querySelector('main');
  if (!back && m && !m.hasAttribute('tabindex')) m.tabIndex = -1;
  (back || m)?.focus?.({ preventScroll: true });
}

// ---- drag / swipe on the photo (mouse, touch, pen): the photo follows the pointer; far or fast enough goes to the next one ----
function drag(stage) {
  let st = null, swallow = false;
  stage.addEventListener('pointerdown', (e) => {
    if (!view || view.items.length < 2 || (e.pointerType === 'mouse' && e.button !== 0) || e.target.closest('button')) return;
    st = { id: e.pointerId, x0: e.clientX, y0: e.clientY, drag: false, samples: [{ x: e.clientX, t: performance.now() }] };
  });
  stage.addEventListener('pointermove', (e) => {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x0, dy = e.clientY - st.y0;
    st.samples.push({ x: e.clientX, t: performance.now() });
    if (!st.drag) {
      const axis = axisOf(dx, dy);
      if (!axis) return;
      if (axis === 'scroll') { st = null; return; }
      st.drag = true;
      stage.setPointerCapture(e.pointerId);
    }
    ui.img.style.transform = `translateX(${dx}px)`;
  });
  const end = (e, cancelled) => {
    if (!st || e.pointerId !== st.id) return;
    const s = st; st = null;
    if (!s.drag) return;
    const dx = e.clientX - s.x0;
    ui.img.style.transform = '';
    swallow = true; setTimeout(() => { swallow = false; }, 60);
    if (!cancelled && commitDrag(dx, stage.clientWidth || 1, dragSpeed(s.samples))) go(dx < 0 ? 1 : -1);
  };
  stage.addEventListener('pointerup', (e) => end(e, false));
  stage.addEventListener('pointercancel', (e) => end(e, true));
  stage.addEventListener('click', (e) => { if (swallow) { e.preventDefault(); e.stopPropagation(); } }, true);
}

// ---- opening ----
/** Open the viewer on a photo; `group` = the slugs around it where it was clicked. Resolves false when the site does not know the photo (nothing opens). */
export async function openViewer(slug, from, group) {
  try { data ||= await loadJobData(); } catch { return false; }
  if (!data.index.photos.has(slug)) return false;
  if (!ui) build();
  opener = from || document.activeElement;
  if (!show(slug, group)) return false;
  if (!ui.dlg.open) ui.dlg.showModal();
  document.documentElement.classList.add('pv-open');
  ui.close.focus({ preventScroll: true });
  return true;
}

// ---- what a click (or Enter on a slideshow) opens, and the group it was clicked in ----
const slugs = (list) => [...list].map((x) => x.dataset.slug);
const slideGroup = (vp) => slugs(vp.querySelectorAll('.slide[data-slug]'));
function targetOf(t) {
  const btn = t.closest('button.photo-open[data-slug]');
  if (btn) return { slug: btn.dataset.slug, from: btn, group: slugs((btn.closest('section') || btn.parentNode).querySelectorAll('button.photo-open[data-slug]')) };
  const slide = t.closest('.slide[data-slug]');
  const vp = slide?.closest('.slides-vp');
  if (slide && !t.closest('button, .slides-ctl')) return { slug: slide.dataset.slug, from: vp || slide, group: vp ? slideGroup(vp) : [] };   // the slide images ignore the pointer, so the slide itself is the target
  const card = t.closest('.gallery > li[data-slug]');
  const a = card && t.closest('a.thumb');
  if (a) return { slug: card.dataset.shown || card.dataset.slug, from: a, group: slugs(card.parentNode.querySelectorAll(':scope > li[data-slug]:not([hidden])')) };   // the photo on screen (hover cycle) opens
  return null;
}
document.addEventListener('click', async (e) => {
  if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || !(e.target instanceof Element)) return;
  const hit = targetOf(e.target);
  if (!hit) return;
  const link = e.target.closest('a.thumb');
  if (!link && !hit.from.matches('button.photo-open') && !(await probe(hit.slug))) return;
  e.preventDefault();
  if (!(await openViewer(hit.slug, hit.from, hit.group)) && link) location.assign(link.href);   // viewer data missing: show the plain photo
});
// Enter on a slideshow opens the slide on show; a pb-card slideshow is part of a page link, so Enter there does nothing (Q7)
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || !(e.target instanceof Element) || !e.target.matches('.slides-vp') || e.target.closest('.pb-card')) return;
  const slug = e.target.querySelector('.slide.is-on')?.dataset.slug;
  if (slug && !e.defaultPrevented) { e.preventDefault(); openViewer(slug, e.target, slideGroup(e.target)); }
});
// a slideshow that holds real photos says it opens the viewer (the 3D stills do not count)
for (const vp of document.querySelectorAll('.slides-vp:not(.pb-card *)')) if ([...vp.querySelectorAll('.slide[data-slug]')].some((s) => !s.dataset.slug.startsWith('model-'))) vp.setAttribute('aria-description', 'Press Enter to open the photo viewer.');
async function probe(slug) { try { return (data ||= await loadJobData()).index.photos.has(slug); } catch { return false; } }
