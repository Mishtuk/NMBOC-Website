// News page: type chips (one at a time), polite count, Clear, #type= in the URL. Text comes from the page's own markup.
import { parseHash, serialiseHash, matches, countLine } from './news-core.js';

const items = [...document.querySelectorAll('.reels-grid > li[data-type]')];
const chips = [...document.querySelectorAll('.filters2 .chip')];
const countEl = document.querySelector('[data-count]');
const clear = document.querySelector('[data-clear]');
const sections = [...document.querySelectorAll('main section.sec')].filter((s) => s.querySelector('.reels-grid'));
let type = '';

function apply(push) {
  let n = 0;
  for (const li of items) { li.hidden = !matches(li.dataset.type, type); if (!li.hidden) n++; }
  for (const s of sections) s.hidden = !s.querySelector('.reels-grid > li:not([hidden])');
  countEl.textContent = countLine(n, items.length);
  for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.type === type));
  clear.hidden = !type;
  if (push) history.pushState(null, '', location.pathname + location.search + serialiseHash(type));
}
for (const c of chips) c.addEventListener('click', () => { type = type === c.dataset.type ? '' : c.dataset.type; apply(true); });
clear.addEventListener('click', () => { type = ''; apply(true); chips[0].focus(); });
addEventListener('popstate', () => { type = parseHash(location.hash); apply(false); });
type = parseHash(location.hash); apply(false);
