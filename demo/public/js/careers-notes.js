// Owner notes (r7 item 5, r8 G17): the "to fill" notes on About and Careers ([data-note]) stay hidden, so the pages read
// as finished. The owner turns them on with the switch on About this concept ([data-notes-switch]) or ?notes=1
// (?notes=0 turns them off). The choice is saved in this browser.
import { notesOn } from './careers-core.js';

const KEY = 'nmboc-notes';
const q = new URLSearchParams(location.search).get('notes');
let saved = null;
try { saved = localStorage.getItem(KEY); if (q === '1' || q === '0') localStorage.setItem(KEY, q); } catch { /* storage off: query only */ }
let on = notesOn(location.search, saved);

const show = () => {
  for (const n of document.querySelectorAll('[data-note]')) n.hidden = !on;
  for (const b of document.querySelectorAll('[data-notes-switch]')) b.setAttribute('aria-pressed', String(on));
};
for (const b of document.querySelectorAll('[data-notes-switch]')) {
  b.addEventListener('click', () => {
    on = !on;
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* not saved */ }
    show();
  });
}
show();
