// Runs before first paint (external file: the CSP forbids inline scripts). Applies the saved theme, color set and 3D season.

// SITE-WIDE 3D SEASON DEFAULT: 'normal', 'snow' or 'christmas' (snow plus decorations at the HQ). Change this one word to
// switch every page's 3D models; a visitor's own pick in the Colors panel still wins (D26).
const SEASON = 'normal';

document.documentElement.dataset.season = SEASON;
document.documentElement.dataset.seasonDefault = SEASON;
try {
  const t = localStorage.getItem('nmboc-theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  const z = localStorage.getItem('nmboc-season'); if (/^(normal|snow|christmas)$/.test(z || '')) document.documentElement.dataset.season = z;
  const s = localStorage.getItem('nmboc-scheme'); if (/^(slate|spruce|cyanotype|teal|blueprint|olive|terracotta|graphite|hivis)$/.test(s || '')) document.documentElement.dataset.scheme = s;
} catch { /* storage blocked: the page follows the device setting */ }
document.documentElement.classList.add('js');   // pages style the with-script and no-script states apart
