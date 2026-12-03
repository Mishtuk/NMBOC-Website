// Projects: filter (radios, ?type=), photo count, accessible lightbox (native dialog: focus stays inside, Esc closes), Recent work band placement.
// Text comes from the page's own markup; nothing from the URL is ever shown.
import { typeFromQuery, queryForType, matchesType, countLine, position, step, bandIndex } from './projects-core.js';

const items = [...document.querySelectorAll('.gallery > li[data-cat]')];
const countEl = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
const band = document.querySelector('[data-recent]');
const grid = document.querySelector('.gallery');
const radios = [...document.querySelectorAll('.filter input[name="type"]')];
const wide = matchMedia('(min-width: 1100px)');
const visible = () => items.filter((li) => !li.hidden);

const home = document.querySelector('[data-recent-home]');
const slot = Object.assign(document.createElement('li'), { className: 'recent' });
function placeBand() {   // after the 8th photo at wide widths, else after the grid (DOM order = visual order)
  if (!band) return;
  const vis = visible();
  const at = bandIndex(vis.length, wide.matches);
  if (at < vis.length) { vis[at - 1].after(slot); slot.append(band); } else { slot.remove(); home.append(band); }
}

function apply(type, push) {
  for (const li of items) li.hidden = !matchesType(type, li.dataset.cat);
  const n = visible().length;
  countEl.textContent = countLine(n);
  empty.hidden = n > 0;
  grid.hidden = n === 0;
  for (const r of radios) r.checked = r.value === type;
  if (push) history.replaceState(null, '', location.pathname + queryForType(type));
  placeBand();
}
radios.forEach((r) => r.addEventListener('change', () => apply(r.value, true)));
document.querySelector('[data-show-all]')?.addEventListener('click', () => { apply('all', true); radios[0].focus(); });
wide.addEventListener('change', placeBand);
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
    cap.textContent = list[i].querySelector('figcaption').textContent;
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
