// News page (r9 H1): type chips (one at a time), polite count, Clear, #type= in the URL; "Show all N project updates" reveals the
// project cards that wait with hidden="until-found" (Ctrl+F also finds them; the browser then reveals that one). Text comes from the page's own markup.
import { parseHash, serialiseHash, matches, countLine } from './news-core.js';

const items = [...document.querySelectorAll('main li[data-type]')];
const chips = [...document.querySelectorAll('.filters2 .chip')];
const countEl = document.querySelector('[data-count]');
const clear = document.querySelector('[data-clear]');
const moreBtn = document.querySelector('[data-show-more]');
const moreCount = document.querySelector('[data-more-count]');
const waiting = items.filter((li) => li.hasAttribute('data-more'));
const groups = [...document.querySelectorAll('main .nl-month, main [data-news-sec]')];
let type = '', expanded = !waiting.length;

function apply(push) {
  let n = 0;
  for (const li of items) {
    const on = matches(li.dataset.type, type);
    if (on) n++;
    if (!on) li.hidden = true;
    else if (li.hasAttribute('data-more') && !expanded) li.setAttribute('hidden', 'until-found');
    else li.hidden = false;
  }
  for (const g of groups) g.hidden = ![...g.querySelectorAll('li[data-type]')].some((li) => matches(li.dataset.type, type));
  if (countEl) countEl.textContent = countLine(n, items.length);
  for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.type === type));
  if (clear) clear.hidden = !type;
  if (moreBtn) moreBtn.hidden = expanded;
  if (push) history.pushState(null, '', location.pathname + location.search + serialiseHash(type));
}
function expand() {
  const first = waiting.find((li) => li.hidden);
  expanded = true; apply(false);
  if (moreCount) moreCount.textContent = `Showing all ${items.filter((li) => li.matches('.ncard')).length} project updates`;
  return first;
}
for (const c of chips) c.addEventListener('click', () => { type = type === c.dataset.type ? '' : c.dataset.type; apply(true); });
clear?.addEventListener('click', () => { type = ''; apply(true); chips[0]?.focus(); });
moreBtn?.addEventListener('click', () => { const first = expand(); first?.querySelector('a')?.focus(); });   // focus lands on the first new card
for (const li of waiting) li.addEventListener('beforematch', () => { if (!expanded) expand(); });   // find-in-page opened one: show them all
addEventListener('popstate', () => { type = parseHash(location.hash); apply(false); });
type = parseHash(location.hash); apply(false);
