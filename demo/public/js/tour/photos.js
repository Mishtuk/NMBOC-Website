// Tour panel photos (r7 K12): which job photos may stand for a store type at a phase, and the panel photo as server markup.
// Pure (no DOM): js/tour-page.js uses scopeIndex in the browser; tools/fill-photos.mjs ([[tourphoto]]) writes the default view's photo
// into tour.html, the same markup js/job-slides.js builds, so the first paint already has it and the script keeps it.
import { tourPhotos, jobOf, jobLine, srcsetOf, midSrc } from '../viewer-core.js';

/**
 * The job index with each job's photos kept only where they fit the model's phase. A phase may name the photo categories it takes
 * (tour.json phases[].photoCats): site work and structure (1-2) take construction photos only, so a pad's interior demolition
 * never stands for "clear and grade the pad" (r7 m-C1). With no fitting photo the panel shows the phase's own photos instead.
 */
export function scopeIndex(index, phases = []) {
  const cats = new Map(phases.filter((p) => Array.isArray(p.photoCats)).map((p) => [Number(p.n), p.photoCats]));
  if (!cats.size) return index;
  const byJob = new Map([...index.byJob].map(([id, list]) => [id, list.filter((p) => !cats.has(p.phase) || cats.get(p.phase).includes(p.cat))]));
  return { ...index, byJob };
}

/** The key tour-page.js keeps the panel photo under: a store type + phase with job photos, else the phase's own photos. */
export const photoKey = (hasJobPhotos, building, phase) => (hasJobPhotos ? `job-${building}${phase}` : `phase-${phase}`);

// ---------- server markup: the same elements, attributes and order as js/job-slides.js jobPhotoNode + openHint ----------
const SIZES = '(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw';
export const PHOTO_HINT = 'Select a photo to see the rest of that job and related work.';
const ICON = { prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', pause: 'M8 5v14M16 5v14' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"></path></svg>`;
const focusVars = (p) => (+(p.fx ?? 50) === 50 && +(p.fy ?? 50) === 50 ? '' : ` style="--fx:${p.fx ?? 50}%;--fy:${p.fy ?? 50}%"`);   // the centre is the CSS default: not written
const picture = (p, eager) => `<picture><source type="image/webp" srcset="${esc(srcsetOf(p))}" sizes="${SIZES}"><img src="${esc(midSrc(p))}" alt="${esc(p.alt || '')}" decoding="async" draggable="false"${eager ? '' : ' loading="lazy"'}${p.width && p.height ? ` width="${p.width}" height="${p.height}"` : ''}></picture>`;

/**
 * The panel photo for a store type + phase as { key, count, html } (the figure's content: frame, caption, hint), or null when no job
 * has a fitting photo. index: scopeIndex(makeIndex(photos, jobs), phases).
 */
export function panelPhotoHTML(index, building, phase) {
  const list = tourPhotos(index, building, phase);
  if (!list.length) return null;
  const capOf = (p) => jobLine(jobOf(index, p.slug));
  let inner;
  if (list.length === 1) {
    const p = list[0];
    inner = `<button class="photo-open" type="button" data-slug="${esc(p.slug)}" aria-label="${esc(`Open the photo viewer: ${capOf(p)}`)}"${focusVars(p)}>${picture(p, true)}</button>`;
  } else {
    const lis = list.map((p, i) => {
      const a = `class="${i ? 'slide' : 'slide is-on'}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${list.length}" data-slug="${esc(p.slug)}" data-cap="${esc(capOf(p))}"${focusVars(p)}`;
      return i ? `<li ${a} aria-hidden="true" inert><template>${picture(p, false)}</template></li>` : `<li ${a}>${picture(p, true)}</li>`;
    }).join('');
    const btn = (dir) => `<button class="slides-${dir}" type="button" hidden aria-label="${dir === 'prev' ? 'Previous photo' : 'Next photo'}">${svg(ICON[dir])}</button>`;
    const ctl = `<div class="slides-ctl">${btn('prev')}<button class="slides-play" type="button" aria-label="Pause slideshow" hidden>${svg(ICON.pause)}</button>${btn('next')}</div>`;
    inner = `<div class="slides slides--loop slides-bare" data-slides data-play="loop"><div class="slides-vp" role="region" aria-roledescription="carousel" aria-label="Photos from jobs like this one" tabindex="0" aria-description="Press Enter to open the photo viewer.">${ctl}<ul class="slides-track" aria-live="off">${lis}</ul></div></div>`;
  }
  const html = `<div class="frame" style="--ratio:4/3">${inner}</div><figcaption${list.length > 1 ? ' data-slides-cap' : ''}>${esc(capOf(list[0]))}</figcaption><p class="photo-hint">${PHOTO_HINT}</p>`;
  return { key: photoKey(true, building, phase), count: list.length, html };
}
