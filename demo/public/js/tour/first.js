// /tour.html, before first paint (classic script right after .tour-loading; the CSP forbids inline scripts).
// The loading still is the tour's default first view (Anchor, phase 6, orbit; tour.css "r6 T3b"). A link that opens another
// view (?building= ?phase= or #b= &p= &v=) gets the plain stage fill instead, so the page never shows one model then another.
const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
const b = (h.get('b') || q.get('building') || 'A').toUpperCase(), p = h.get('p') || q.get('phase') || '6';
if (b !== 'A' || p !== '6' || h.get('v') === 'walk') document.documentElement.dataset.tourStill = 'off';
