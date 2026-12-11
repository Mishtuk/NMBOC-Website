// Home news row (r8 G9, B4): a native scroll-snap row of whole .ncard cards with Previous / Next buttons (on the heading line beside "All news", r9 R1). Tab walks the card links in
// order and leaves the row (no key handlers, no tabindex changes: focus is never held); the browser scrolls a focused card into view and
// the snap keeps it whole. No auto-advance. Reduced motion: the buttons jump instead of glide. Without script: a plain scrollable row.
import { rowEnds } from './news-core.js';
const row = document.querySelector('.nrow');
if (row) {
  const list = row.querySelector('.ncards'), ctl = row.closest('section').querySelector('.nrow-ctl'), btns = [...ctl.querySelectorAll('button')];
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => { const e = rowEnds(list.scrollLeft, list.clientWidth, list.scrollWidth); btns.forEach((b) => b.setAttribute('aria-disabled', String(!e[b.dataset.dir < 0 ? 'prev' : 'next']))); };
  btns.forEach((b) => b.addEventListener('click', () => list.scrollBy({ left: b.dataset.dir * list.clientWidth, behavior: rm.matches ? 'auto' : 'smooth' })));
  list.addEventListener('scroll', sync, { passive: true });
  new ResizeObserver(sync).observe(list);
  row.classList.add('is-ready'); ctl.hidden = false; sync();
}
