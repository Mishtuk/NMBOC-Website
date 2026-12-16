// Builds the tour's HTML controls. Everything is a real radio or button with a visible or accessible label.
let uid = 0;
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ICON = {
  prev: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  left: '<path d="M20 12a8 8 0 1 0-2.3 5.6"/><path d="M20 19v-5h-5" transform="translate(0 -1)"/>',
  right: '<path d="M4 12a8 8 0 1 1 2.3 5.6"/><path d="M4 19v-5h5" transform="translate(0 -1)"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  play: '<path d="M7 5l12 7-12 7z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  spin: '<path d="M7 16.5C4.6 15.6 3 14.3 3 12c0-2.8 4-5 9-5s9 2.2 9 5c0 2.4-3.4 4.4-8 4.9"/><path d="M10 14l3 3-3 3"/>',
};
// 16px outline glyphs for the building picker (refine-2 8.3): HQ long box + low front box, Anchor wide box with a taller
// centre bay, Strip center three joined boxes, Pad one small box.
const GLYPH = {
  D: '<path d="M1.5 13.5V6h13v7.5"/><path d="M2.5 13.5V10h6v3.5"/><path d="M.75 13.5h14.5"/>',
  A: '<path d="M1.5 13.5V7h4V4.5h5V7h4v6.5"/><path d="M5.5 7v6.5M10.5 7v6.5"/><path d="M.75 13.5h14.5"/>',
  B: '<path d="M1.5 13.5V7.5h13v6"/><path d="M5.8 7.5v6M10.2 7.5v6"/><path d="M.75 13.5h14.5"/>',
  C: '<path d="M4.5 13.5V8.5h7v5"/><path d="M.75 13.5h14.5"/>',
};
const glyph = (id) => (GLYPH[id] ? `<svg class="tour-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">${GLYPH[id]}</svg>` : '');

export const icon = (n) =>
  `<svg class="tour-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;

// Markup builders: pure strings, used here and by the build (fill-photos.mjs [[tourui]]) so the page's server-rendered picker,
// stepper and control row are the same markup the script later puts in their place.
export function pickerSegs(data, id, hideAsBuilt = false, checked = '') {
  const order = data.ui.pickerOrder || data.buildings.map((b) => b.id);
  return order
    .map((bid) => data.buildings.find((b) => b.id === bid))
    .filter((b) => b && !(hideAsBuilt && b.asBuilt))   // a page locked to some phases (service pages) offers the stores only
    .map((b) => {
      const full = b.name.replace(/-/g, ' ');
      const aria = b.short && b.short !== full ? ` aria-label="${esc(full)}"` : '';
      return `<label class="tour-seg" data-b="${esc(b.id)}"><input type="radio" name="${id}-b" value="${esc(b.id)}"${aria}${b.id === checked ? ' checked' : ''}><span>${glyph(b.id)}${esc(b.short || b.name)}</span></label>`;
    })
    .join('');
}
// r7 K10: a hyphenated word ("rough-in", "Close-in") never breaks at its hyphen. Not U+2011: the Instrument Sans subset has no
// glyph for it (refine-2 1.1), so the word goes in a .nobr span (site.css: white-space nowrap), as tools/nobr.mjs does on the pages.
export const nobrHyphens = (s) => esc(s).replace(/[^\s-]+(?:-[^\s-]+)+/g, (w) => `<span class="nobr">${w}</span>`);
/** "06": the phase number as the stepper and its phone caption write it. */
export const pad2 = (n) => String(n).padStart(2, '0');
export function stepsHTML(data, id, current = 0) {
  return data.phases
    .map((p) => `<label class="tour-step"${p.n < current ? ' data-done' : ''}><input type="radio" name="${id}-p" value="${p.n}"${p.n === current ? ' checked' : ''}><span class="tour-step-n" aria-hidden="true">${pad2(p.n)}</span><span class="tour-step-t">${nobrHyphens(p.short)}</span>${p.title === p.short ? '' : `<span class="tour-vh">, ${esc(p.title)}</span>`}</label>`)
    .join('');
}
// r7 K11: under the stepper, the chosen phase as "06 Opening day" (shown where the stepper shows numbers only: phones; tour.css). The
// radios already say it to screen readers and the live region announces each change, so the caption is aria-hidden.
const capHTML = (data, current) => {
  const ph = data.phases[current - 1];
  return `<p class="tour-band-cap" aria-hidden="true"><span class="tour-band-cap-n">${ph ? pad2(current) : ''}</span><span class="tour-band-cap-t">${ph ? esc(ph.short) : ''}</span></p>`;
};
export const bandHTML = (data, id, current = 0) => `<div class="tour-band" data-band>
      <fieldset class="tour-steps"><legend class="tour-vh">${esc(data.ui.phase)}</legend><div class="tour-rule">${stepsHTML(data, id, current)}</div></fieldset>
      ${capHTML(data, current)}
    </div>`;
export function toolsHTML(t, id, pause = '') {
  return `<div class="tour-tools" role="group" aria-label="${esc(t.tools)}">
      <fieldset class="tour-views btn-group"><legend class="tour-vh">${esc(t.view)}</legend>
        <label class="tour-seg"><input type="radio" name="${id}-v" value="orbit" checked><span>${esc(t.orbit)}</span></label>
        <label class="tour-seg"><input type="radio" name="${id}-v" value="walk"><span>${esc(t.walk)}</span></label>
      </fieldset>
      <span class="btn-group">
        <button type="button" class="tour-btn tour-icon-btn" data-act="zoomin" aria-label="${esc(t.zoomIn)}">${icon('plus')}</button>
        <button type="button" class="tour-btn tour-icon-btn" data-act="zoomout" aria-label="${esc(t.zoomOut)}">${icon('minus')}</button>
      </span>
      <button type="button" class="tour-btn" data-act="reset">${icon('reset')}<span>${esc(t.reset)}</span></button>
      ${pause}
    </div>`;
}
// visible "Previous" / "Next" fit two to a row at 320px; the screen-reader name stays "Previous phase" / "Next phase"
const short = (s) => (s.endsWith(' phase') ? `${esc(s.slice(0, -6))}<span class="tour-vh"> phase</span>` : esc(s));
// r7 K11: on a phone the Tour page shows "Play all"; the rest of the name (" phases") is only out of sight there (.tour-more), never gone
export const moreLabel = (s) => { const m = /^(\S+\s+\S+)(\s.+)$/.exec(s); return m ? `${esc(m[1])}<span class="tour-more">${esc(m[2])}</span>` : esc(s); };
export const playHTML = (t, on) => `${icon(on ? 'close' : 'play')}<span>${moreLabel(on ? t.stop : t.playAll)}</span>`;
// r8 G13: the rotation is a start and stop toggle with one fixed name and icon ("Rotate", an orbit arrow: a play triangle read as
// Play all on phones); aria-pressed and the accent fill are its state.
// Nothing turns on load: index.js mounts the stage paused, so the button starts unpressed.
export const pauseHTML = (t) => `${icon('spin')}<span>${esc(t.rotate)}</span>`;
export function prevNextHTML(t, { playAll = false, compact = false, playHidden = true } = {}) {
  return `<div class="tour-prevnext" role="group" aria-label="${esc(t.phaseNav)}">
      ${playAll ? `<button type="button" class="tour-btn" data-act="play"${playHidden ? ' hidden' : ''}>${playHTML(t, false)}</button>` : ''}
      ${compact ? '' : '<span class="btn-group">'}
      <button type="button" class="tour-btn" data-act="prev">${icon('prev')}<span>${short(t.prev)}</span></button>
      <button type="button" class="tour-btn" data-act="next"><span>${short(t.next)}</span>${icon('next')}</button>
      ${compact ? '' : '</span>'}
    </div>`;
}
// The loading state of /NMBOC-Website/tour.html (default Anchor, phase 6, orbit): picker, stepper, tools, hint and Previous/Next at their final
// size and place, so the script only wires them up. Inert and aria-hidden: the script's own controls replace them.
const PRE = 'tour0';
export function staticTourUI(data, part) {
  const t = data.ui;
  if (part === 'meta') {   // read by js/tour/first.js in <head>: which links open a real job's model, which buildings have no phases
    const real = Object.fromEntries(data.buildings.filter((b) => b.asBuilt && !(t.pickerOrder || []).includes(b.id)).map((b) => [b.id, `${t.realJob || 'Real job'}: ${b.short || b.name}`]));
    const asBuilt = data.buildings.filter((b) => b.asBuilt);
    // r7 K11/K12: what a link to another view needs before the module loads: the phase names (phone caption), an as-built building's
    // name (its caption) and the Walk hint
    return `<meta name="tour-buildings" content="${esc(JSON.stringify({ real, asBuilt: asBuilt.map((b) => b.id), names: Object.fromEntries(asBuilt.map((b) => [b.id, b.name])), phases: data.phases.map((p) => p.short), hintWalk: t.hintWalk }))}">`;
  }
  if (part === 'picker') return `<fieldset class="tour-buildings" inert><legend class="tour-legend">${esc(t.building)}</legend><div class="tour-segs">${pickerSegs(data, PRE, false, 'A')}</div><p class="tour-jobchip" hidden></p></fieldset>`;
  if (part === 'band') return bandHTML(data, PRE, 6).replace('<div class="tour-band"', '<div inert aria-hidden="true" class="tour-band"');
  // the Tour page offers Rotate (unpressed: nothing turns on load), so the static row has it too (tour.css hides it under reduced motion)
  const pause = `<button type="button" class="tour-btn tour-pause" aria-pressed="false">${pauseHTML(t)}</button>`;
  return `<div class="tour tour-pre" inert aria-hidden="true"><div class="tour-stagebox">${toolsHTML(t, PRE, pause)}</div><div class="tour-under"><p class="tour-hint">${esc(t.hintOrbit)}</p></div><div class="tour-phasebar">${prevNextHTML(t, { playAll: true, playHidden: false })}</div></div>`;
}

// slots (all optional): elements the page gives the parts to, so a page can lay them out around the stage:
//   picker (building fieldset) · pause (Pause rotation button) · under (hint + no-WebGL line) · phasebar (Previous/Next row) · card (hotspot card)
// The phase stepper itself is a band along the top edge of the stage (W6 review 1, owner: "more on the model").
export function renderUI(root, data, { compact, playAll = false, lockBuilding = false, hideAsBuilt = false, slots = {} }) {
  const id = `tour${++uid}`;
  const t = data.ui;
  const fallback = root.querySelector('[data-tour-fallback]');
  if (fallback) fallback.remove();

  const buildings = pickerSegs(data, id, hideAsBuilt);
  const pauseBtn = `<button type="button" class="tour-btn tour-pause" aria-pressed="false" hidden>${pauseHTML(t)}</button>`;
  root.classList.add('tour');
  root.toggleAttribute('data-compact', !!compact);
  root.innerHTML = `
  ${lockBuilding ? '' : `<fieldset class="tour-buildings"><legend class="tour-legend">${esc(t.building)}</legend><div class="tour-segs">${buildings}</div><p class="tour-jobchip" hidden></p></fieldset>`}
  <div class="tour-stagebox">
  <div class="tour-stage">
    <canvas class="tour-canvas" tabindex="0" role="img" aria-label="" aria-describedby="${id}-keys"></canvas>
    ${bandHTML(data, id)}
    <p class="tour-phase-flag" aria-hidden="true"><span class="tour-phase-flag-n"></span> · <span class="tour-phase-flag-t"></span></p>
    <div class="tour-hotspots"></div>
    <div class="tour-card" id="${id}-card" role="group" aria-labelledby="${id}-card-t" tabindex="-1" hidden>
      <p class="tour-card-t" id="${id}-card-t"></p><p class="tour-card-b"></p>
      <a class="tour-btn tour-card-a" hidden></a>
      <button type="button" class="tour-btn tour-icon-btn tour-card-x" aria-label="${esc(t.close)}">${icon('close')}</button>
    </div>
  </div>
    ${compact ? '' : `
    ${toolsHTML(t, id, pauseBtn)}
    <div class="tour-pad" role="group" aria-label="${esc(t.padLabel)}" hidden>
      <button type="button" class="tour-btn tour-icon-btn" data-move="tl" aria-label="${esc(t.turnLeft)}">${icon('left')}</button>
      <button type="button" class="tour-btn tour-icon-btn" data-move="f" aria-label="${esc(t.forward)}">${icon('up')}</button>
      <button type="button" class="tour-btn tour-icon-btn" data-move="tr" aria-label="${esc(t.turnRight)}">${icon('right')}</button>
      <button type="button" class="tour-btn tour-icon-btn" data-move="b" aria-label="${esc(t.back)}">${icon('down')}</button>
    </div>`}
  </div>
  <div class="tour-under">
    ${compact ? pauseBtn : ''}
    <p class="tour-hint" id="${id}-keys"></p>
    <p class="tour-nogl" hidden>${esc(t.noWebgl)}</p>
  </div>
  <div class="tour-phasebar">
    ${prevNextHTML(t, { playAll, compact })}
  </div>
  <div class="tour-info">
    <p class="tour-kicker"></p>
    <p class="tour-title"></p>
    ${compact ? '' : '<p class="tour-desc"></p>'}
  </div>
  <p class="tour-vh tour-live" aria-live="polite" aria-atomic="true"></p>`;

  const q = (s) => root.querySelector(s);
  const stage = q('.tour-stagebox');
  if (fallback) { fallback.classList.add('tour-fallback'); fallback.hidden = true; q('.tour-nogl').after(fallback); }
  const refs = {
    root, stage, fallback, buildings: q('.tour-buildings'),
    canvas: q('.tour-canvas'),
    hotspots: q('.tour-hotspots'),
    card: q('.tour-card'),
    cardTitle: q('.tour-card-t'),
    cardBody: q('.tour-card-b'),
    cardClose: q('.tour-card-x'),
    cardLink: q('.tour-card-a'),
    play: q('[data-act="play"]'),
    pause: q('.tour-pause'),
    tools: q('.tour-tools'),
    pad: q('.tour-pad'),
    hint: q('.tour-hint'),
    cardHosted: !!slots.card,
    nogl: q('.tour-nogl'),
    kicker: q('.tour-kicker'),
    title: q('.tour-title'),
    desc: q('.tour-desc'),
    live: q('.tour-live'),
    bRadios: [...root.querySelectorAll(`input[name="${id}-b"]`)],
    pRadios: [...root.querySelectorAll(`input[name="${id}-p"]`)],
    vRadios: [...root.querySelectorAll(`input[name="${id}-v"]`)],
    prev: q('[data-act="prev"]'),
    steps: q('.tour-steps'),
    band: q('.tour-band'),
    stageEl: q('.tour-stage'),
    phasebar: q('.tour-phasebar'),
    prevnext: q('.tour-prevnext'),
    flag: q('.tour-phase-flag'),
    flagN: q('.tour-phase-flag-n'),
    flagT: q('.tour-phase-flag-t'),
    capN: q('.tour-band-cap-n'),
    capT: q('.tour-band-cap-t'),
    next: q('[data-act="next"]'),
    jobchip: q('.tour-jobchip'),
  };
  // every ref above is taken before the parts move to the page's slots
  const put = (node, host) => { if (host && node) host.append(node); };
  const was = slots.picker?.querySelector('.tour-jobchip');   // a real-job link: the static chip is showing, the live one starts the same
  if (was && !was.hidden && refs.jobchip) { refs.jobchip.hidden = false; refs.jobchip.textContent = was.textContent; }
  if (slots.picker && refs.buildings) slots.picker.replaceChildren(refs.buildings);   // the page's server-rendered picker is replaced by the live one (same markup)
  put(q('.tour-pause'), slots.pause);
  put(q('.tour-under'), slots.under);
  put(q('.tour-phasebar'), slots.phasebar);
  put(q('.tour-card'), slots.card);
  return refs;
}
