// /NMBOC-Website/tour.html, before first paint (classic script; the CSP forbids inline scripts). It runs twice, from the same file: in <head> (sets
// the html flags before anything paints) and right after the server-rendered control row (sets the server-rendered controls, which now exist).
// The loading still is the tour's default first view (Anchor, phase 6, orbit; tour.css "r6 T3b"). A link that opens another
// view (?building= ?phase= or #b= &p= &v=) gets the plain stage fill instead, so the page never shows one model then another.
// The server-rendered picker, stepper, phone caption and control row (ui.js staticTourUI) also show the default view: a link to another
// building, phase or view sets them to that view, and a real job's model (E, F, G) hides the stepper and Previous/Next (no layout shift, no pop).
{   // a block: the file runs twice, and a classic script's top-level const would be declared twice
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
  const b = (h.get('b') || q.get('building') || 'A').toUpperCase(), p = h.get('p') || q.get('phase') || '6';
  const walk = h.get('v') === 'walk';
  const root = document.documentElement.dataset;
  if (b !== 'A' || p !== '6' || walk) root.tourStill = 'off';
  if (b !== 'A' || p !== '6') root.tourPanel = 'off';   // the panel's server-rendered text and photo are the Anchor's phase 6 (tour.css)
  const meta = document.querySelector('meta[name="tour-buildings"]');
  const info = meta ? JSON.parse(meta.content) : { real: {}, asBuilt: [] };   // real: { id: chip text } for a real job's model; asBuilt: ids with no phases
  const asBuilt = info.asBuilt.includes(b), job = Object.hasOwn(info.real, b);
  if (asBuilt) root.tourAsBuilt = '';
  if (job) root.tourJob = '';
  const pick = document.querySelector('.tour-buildings[inert]');
  const pre = document.querySelector('.tour-pre');   // the static control row (null on the first, <head> run)
  if (pick && (b !== 'A' || p !== '6')) {
    pick.querySelectorAll('input').forEach((r) => { r.checked = r.value === b; });
    if (job) { const chip = pick.querySelector('.tour-jobchip'); chip.textContent = info.real[b]; chip.hidden = false; }
    const n = Math.min(7, Math.max(1, Math.round(+p) || 1));
    document.querySelectorAll('.tour-loading .tour-step').forEach((l, i) => {
      l.querySelector('input').checked = !asBuilt && i + 1 === n;
      l.toggleAttribute('data-done', !asBuilt && i + 1 < n);
    });
    // r7 K11: the phone caption under the stepper, as the module will write it ("03 MEP rough-in"; as built: the building's name)
    const capN = document.querySelector('.tour-loading .tour-band-cap-n'), capT = document.querySelector('.tour-loading .tour-band-cap-t');
    if (capN && info.phases) { capN.textContent = asBuilt ? '' : String(n).padStart(2, '0'); capT.textContent = asBuilt ? (info.names?.[b] || '') : info.phases[n - 1]; }
    // Previous / Next are dimmed at the first and last phase (index.js sync), so they are here too
    if (pre) {
      pre.querySelector('[data-act="prev"]')?.setAttribute('aria-disabled', String(!asBuilt && n === 1));
      pre.querySelector('[data-act="next"]')?.setAttribute('aria-disabled', String(!asBuilt && n === 7));
    }
  }
  // r7 K12: #v=walk shows Walk chosen and the Walk hint from the first paint, not the Orbit ones until the module loads
  // O19: the wide loading still (tour.css) waits for its preload while data-tour-still-wait is set, so its first paint has the image and counts as the LCP (drawn
  // before that, Chrome never counted it and the stage's copy became a ~5 s LCP). Opt-out: no JS, no preload match, already loaded, phone (image-set): drawn at once.
  if (!pre) {
    const l = [...document.querySelectorAll('link[rel=preload][as=image]:not([imagesrcset])')].find((x) => matchMedia(x.media).matches);
    if (l && !performance.getEntriesByName(l.href).length) {
      const open = () => { delete root.tourStillWait; };
      root.tourStillWait = '';
      l.addEventListener('load', open); l.addEventListener('error', open);
    }
  }
  if (pre && walk) {
    pre.querySelectorAll('.tour-views input').forEach((r) => { r.checked = r.value === 'walk'; });
    const hint = pre.querySelector('.tour-hint');
    if (hint && info.hintWalk) hint.textContent = info.hintWalk;
  }
}
