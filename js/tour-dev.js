import { mountTour } from '/NMBOC-Website/js/tour/index.js';
import { initStills } from '/NMBOC-Website/js/tour/still.js';
initStills();
const q = new URLSearchParams(location.search);
if (q.get('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
const btn = document.querySelector('.theme');
const label = () => { const d = document.documentElement.dataset.theme === 'dark'; btn.setAttribute('aria-pressed', String(d)); };
label();
btn.addEventListener('click', () => {
  const h = document.documentElement;
  h.dataset.theme = h.dataset.theme === 'dark' ? 'light' : 'dark';
  label();
});
window.tour = await mountTour(document.getElementById('tour'), { forceFallback: q.has('nogl'), playAll: true });
if (!q.has('noteaser')) window.teaser = await mountTour(document.getElementById('teaser'), { compact: true, building: 'C', phase: 6 });
document.documentElement.dataset.ready = '1';
