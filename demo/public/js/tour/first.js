// /tour.html, before first paint (classic script; the CSP forbids inline scripts). It runs twice, from the same file: in <head> (sets
// the html flags before anything paints) and right after .tour-loading (sets the server-rendered controls, which now exist).
// The loading still is the tour's default first view (Anchor, phase 6, orbit; tour.css "r6 T3b"). A link that opens another
// view (?building= ?phase= or #b= &p= &v=) gets the plain stage fill instead, so the page never shows one model then another.
// The server-rendered picker, stepper and control row (ui.js staticTourUI) also show the default view: a link to another building or
// phase sets them to that view, and a real job's model (E, F, G) hides the stepper and Previous/Next (no layout shift, no pop).
{   // a block: the file runs twice, and a classic script's top-level const would be declared twice
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
  const b = (h.get('b') || q.get('building') || 'A').toUpperCase(), p = h.get('p') || q.get('phase') || '6';
  const root = document.documentElement.dataset;
  if (b !== 'A' || p !== '6' || h.get('v') === 'walk') root.tourStill = 'off';
  const meta = document.querySelector('meta[name="tour-buildings"]');
  const info = meta ? JSON.parse(meta.content) : { real: {}, asBuilt: [] };   // real: { id: chip text } for a real job's model; asBuilt: ids with no phases
  const asBuilt = info.asBuilt.includes(b), job = Object.hasOwn(info.real, b);
  if (asBuilt) root.tourAsBuilt = '';
  if (job) root.tourJob = '';
  const pick = document.querySelector('.tour-buildings[inert]');
  if (pick && (b !== 'A' || p !== '6')) {
    pick.querySelectorAll('input').forEach((r) => { r.checked = r.value === b; });
    if (job) { const chip = pick.querySelector('.tour-jobchip'); chip.textContent = info.real[b]; chip.hidden = false; }
    const n = Math.min(7, Math.max(1, Math.round(+p) || 1));
    document.querySelectorAll('.tour-loading .tour-step').forEach((l, i) => {
      l.querySelector('input').checked = !asBuilt && i + 1 === n;
      l.toggleAttribute('data-done', !asBuilt && i + 1 < n);
    });
  }
}
