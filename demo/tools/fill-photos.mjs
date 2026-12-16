// Fills [[photo ...]] markers in stamped pages (run after stamp): node tools/fill-photos.mjs [dir=public]
//   [[photo cat=buildout n=2 phase=4 ratio=4/3 model=a-4 caption="Phase 4" sizes="..." first]]
//   cat    media.json category (buildout, construction, maintenance, completed, team, facility); phase optional filter; n = nth match (default 1)
//   slug   one exact media.json slug (wins over cat/phase/n)
//   bare   only the <picture> (the page's own frame wraps it, e.g. a stage poster); no figure, no caption
//   model  building letter + phase, e.g. a-4: no matching photo -> the 3D still media/model-a-4-*.webp, captioned "3D model" (D16)
//   [[slides ...]] -> a photo slideshow, see renderSlides below
//   Build-time values (r8 E1; C11 "as of" dates, G8 facts line). Filled from the build date, never typed by hand in a page:
//     [[years]]  -> years since the founding year, a plain number: 2026 - 2001 = 25. The founding year is read from CONTEXT.md
//                   (the line "NMBOC was founded in 2001"); a missing line leaves the marker and warns, so a test or the eye sees it.
//     [[asof]]   -> the build year as <time datetime="2026">2026</time>, the "as of" stamp for a count the build filled itself
//                   (no badge). Only numbers the build computes get one; a typed number such as "13-month warranty" does not.
//   The year is the site's own (America/New_York), not the machine's UTC. Tests pass { now: Date } to pin it.
//   neither found -> an empty frame ("Photo to come"); first = first-screen photo (fetchpriority high, not lazy)
// media.json may be missing (the photo editor runs separately), an array, an object keyed by slug, or { photos: [...] }.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { makeIndex } from '../public/js/viewer-core.js';
import { scopeIndex, panelPhotoHTML } from '../public/js/tour/photos.js';
import { INITIAL, brandKey, stateKey, countLine, moreLabel } from '../public/js/projects-core.js';
import { staticTourUI } from '../public/js/tour/ui.js';
import { newsEntries, NEWS_TAG, shortMonth, longDate, ownImage } from './seo-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// no U+2011 here: the Instrument Sans subset has no glyph for it (refine-2 1.1); tools/nobr.mjs wraps the phrases in .nobr instead
const nbh = (t) => String(t);
const slugOk = (s) => /^[\w.-]+$/.test(s);

export function loadMedia(root = ROOT, withNews = false) {
  let raw;
  try { raw = JSON.parse(fs.readFileSync(path.join(root, '..', 'data', 'media.json'), 'utf8')); } catch { return []; }
  const list = Array.isArray(raw) ? raw : Array.isArray(raw?.photos) ? raw.photos
    : raw && typeof raw === 'object' ? Object.entries(raw).map(([slug, v]) => ({ slug, ...v })) : [];
  return list.filter((e) => e && typeof e.slug === 'string' && slugOk(e.slug) && (withNews || e.category !== 'news'));   // category news = the news reels' covers only
}

export function parseMarker(body) {
  const a = {};
  for (const m of body.matchAll(/([\w-]+)(?:=(?:"([^"]*)"|(\S+)))?/g)) a[m[1]] = m[2] ?? m[3] ?? true;
  return a;
}

const focus = (e) => {   // {x,y} / [x,y] / fx,fy as 0-1 or 0-100
  const f = e.focal || e.focus || e.focalPoint || (e.fx != null ? { x: e.fx, y: e.fy } : null);
  const p = Array.isArray(f) ? { x: f[0], y: f[1] } : f;
  if (!p || !Number.isFinite(+p.x) || !Number.isFinite(+p.y)) return '';
  const pc = (v) => Math.min(100, Math.max(0, +v <= 1 ? +v * 100 : +v));
  const x = pc(p.x).toFixed(1), y = pc(p.y).toFixed(1);
  return x === '50.0' && y === '50.0' ? '' : `;--fx:${x}%;--fy:${y}%`;   // the centre is the CSS default (var(--fx, 50%)): not written (r9 H12, scan S24)
};
/**
 * `sizes` for a photo that is cover-cropped into a box (device review D8, D13). A photo wider than its box is scaled up until it fills
 * the box's height, so the browser needs a file k times the box width: k = photo ratio / box ratio (never under 1). Each length that
 * ends a `sizes` entry is multiplied; the media conditions are left alone. box = the box's width / height.
 */
export const coverSizes = (sizes, e, box) => {
  const k = e?.width > 0 && e?.height > 0 ? (e.width / e.height) / box : 1;
  return k < 1.05 ? sizes : sizes.split(',').map((s) => s.trim().replace(/(\d+(?:\.\d+)?)(vw|px|rem)$/, (m, n, u) => `${+(n * k).toFixed(u === 'px' ? 0 : 1)}${u}`)).join(', ');
};

// every <base>-<width>.webp on disk, ascending (480/640/960/1600, plus the larger sizes of upscaled photos)
const have = (root, base) => {
  try {
    return fs.readdirSync(path.join(root, 'media')).map((f) => f.startsWith(base + '-') ? /^-(\d+)\.webp$/.exec(f.slice(base.length))?.[1] : null).filter(Boolean).map(Number).sort((a, b) => a - b);
  } catch { return []; }
};
// Variants worth listing for a photo: never one wider than the source (the editor copies the small original to every size).
export const variants = (root, e) => {
  const all = have(root, e.slug);
  const ok = all.filter((w) => !(e.width > 0) || w <= e.width);
  return ok.length ? ok : all.slice(0, 1);
};
const srcset = (base, ws) => ws.map((w) => `/media/${base}-${w}.webp ${w}w`).join(', ');

let PH;   // data/placeholders.json: slug -> average colour (tools/placeholders.mjs); the photo loads over it
const phOf = (base) => {
  PH ??= (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, '..', 'data', 'placeholders.json'), 'utf8')); } catch { return {}; } })();
  return /^#[0-9a-f]{6}$/.test(PH[base]) ? ` style="--ph:${PH[base]}"` : '';
};

function picture(base, ws, alt, { w, h, sizes, first, eager }) {
  if (!ws.length) return '';
  const mid = ws.includes(960) ? 960 : ws[ws.length - 1];
  return `<picture><source type="image/webp" srcset="${srcset(base, ws)}" sizes="${esc(sizes)}">`
    + `<img src="/media/${base}-${mid}.webp" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async"${phOf(base)}${first ? ' fetchpriority="high"' : eager ? '' : ' loading="lazy"'}></picture>`;
}

export function renderMarker(body, { root = ROOT, media = loadMedia(root), tour = null } = {}) {
  const a = parseMarker(body);
  const ratio = /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/.test(String(a.ratio || '')) ? String(a.ratio).replace(/\s/g, '') : '4/3';
  const [rw, rh] = ratio.split('/').map(Number);
  const sizes = typeof a.sizes === 'string' ? a.sizes : '(min-width: 1100px) 33vw, 100vw';
  const first = a.first === true;
  const wrap = (inner, caption, extra = '', cls = '') =>
    `<figure class="fig"><div class="frame${cls}" style="--ratio:${ratio}${extra}">${inner}</div>${caption ? `<figcaption>${esc(nbh(caption))}</figcaption>` : ''}</figure>`;

  const nth = Math.max(1, parseInt(a.n, 10) || 1);
  const hits = media.filter((e) => (typeof a.slug === 'string' ? e.slug === a.slug : true) && (!a.cat || e.category === a.cat) && (!a.phase || Number(e.phase) === Number(a.phase)) && have(root, e.slug).length);
  const e = hits[nth - 1];
  if (e) {
    const w = e.width > 0 ? e.width : 960, h = e.height > 0 ? e.height : Math.round(960 * rh / rw);
    const pic = picture(e.slug, variants(root, e), e.alt || '', { w, h, sizes, first });
    return a.bare === true ? pic : wrap(pic, a.caption || '', focus(e));
  }
  const m = /^([abc])-([1-7])$/.exec(String(a.model || ''));
  if (m && have(root, `model-${m[0]}`).length) {
    const b = tour?.buildings?.find((x) => x.id.toLowerCase() === m[1]);
    const ph = tour?.phases?.[Number(m[2]) - 1];
    const alt = `3D model of ${b ? `the ${b.name.toLowerCase()}` : 'a store'} at phase ${m[2]}${ph ? `, ${ph.title.toLowerCase()}` : ''}`;
    return wrap(picture(`model-${m[0]}`, have(root, `model-${m[0]}`), alt, { w: 1600, h: 1200, sizes, first }), '3D model');
  }
  return wrap('', 'Photo to come', '', ' is-empty');
}

// Photo categories (media.json): the caption fallback and the order of photos with no known job.
const CAT_LABEL = { completed: 'Finished store', buildout: 'Build-out', construction: 'Construction', maintenance: 'Maintenance', facility: 'Facility', team: 'Team' };
const CAT_ORDER = Object.keys(CAT_LABEL);
const CAT_STATUS = { maintenance: 'Maintenance', facility: 'Facility', team: 'Team' };
// data/store-names.json {slug: {name, town, how}}: a photo's caption names its store (or describes the work) instead of the category.
export function loadStoreNames(root = ROOT) {
  try { return JSON.parse(fs.readFileSync(path.join(root, '..', 'data', 'store-names.json'), 'utf8')); } catch { return {}; }
}
const readJson = (p, d) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return d; } };
const loadBrands = (root) => readJson(path.join(root, 'data', 'brands.json'), []);   // [{ name, slug }]
const jobRows = (root) => readJson(path.join(root, 'data', 'joblog.json'), {}).rows || [];   // newest first (seo-pages.mjs writeJobLog)
/** A job's photos that exist on disk and its cover: jobs.json "cover" wins, else the first photo of the latest phase. One rule for every job card and the grid. */
function jobPhotos(job, by, root) {
  const ps = (job?.photos || []).filter((p) => by.has(p.slug) && have(root, p.slug).length);
  const top = Math.max(...ps.map((p) => +p.phase || 0));
  return { ps, cover: ps.find((p) => p.slug === job.cover) || ps.find((p) => (+p.phase || 0) === top) };
}
// [[gallery]] -> the Projects photo grid (r9 H12, the page's second section): every media.json photo once, as <li data-cat> with a link to
// the largest size (the viewer opens it). The first INITIAL photos are one from each of the newest jobs, newest first, never a job's wall
// cover (the wall above shows those) and never a no-lead photo; then the jobs' other photos, newest job first, latest phase first; then
// the photos with no known job (finished stores first). All but the first INITIAL wait with hidden="until-found" (find-in-page reaches them).
// Caption: who and where on line 1, "Phase N" on line 2, the same phase words as the job pages.
const GRID_SIZES = '(min-width: 1100px) 292px, (min-width: 640px) 31vw, 46vw';
export function renderGallery({ root, media, tour, jobs = [], names = loadStoreNames(root), brands = loadBrands(root), rows = jobRows(root) }) {
  const slugs = brands.map((b) => b.slug);
  const rank = (e) => (CAT_ORDER.includes(e.category) ? CAT_ORDER.indexOf(e.category) : CAT_ORDER.length);
  const by = new Map(media.filter((e) => have(root, e.slug).length).map((e) => [e.slug, e]));
  const noLead = new Set(readJson(path.join(root, '..', 'data', 'photo-flags.json'), {}).noLead || []);
  const at = (j) => { const i = rows.findIndex((r) => r.id === j.id); return i < 0 ? rows.length : i; };
  const nameOf = new Map(rows.map((r) => [r.id, r.name]));   // the joblog name (Ocean City: "Interior fit-out, ..."), not client + town
  const jobOf = new Map(), groups = [];
  for (const j of [...jobs].sort((a, b) => at(a) - at(b))) {
    const { ps, cover } = jobPhotos(j, by, root);
    if (!cover) continue;
    for (const p of ps) jobOf.set(p.slug, j);
    groups.push({ cover: cover.slug, list: [...ps].sort((a, b) => (+b.phase || 0) - (+a.phase || 0)).map((p) => p.slug) });
  }
  const first = groups.map((g) => g.list.find((s) => s !== g.cover && !noLead.has(s))).filter(Boolean).slice(0, INITIAL);
  const loose = [...by.values()].filter((e) => !jobOf.has(e.slug)).map((e, i) => ({ e, i })).sort((a, b) => rank(a.e) - rank(b.e) || (a.e.later ? 1 : 0) - (b.e.later ? 1 : 0) || a.i - b.i).map((x) => x.e.slug);
  const list = [...new Set([...first, ...groups.flatMap((g) => g.list), ...loose])].map((s) => by.get(s));
  return list.map((e, i) => {
    const ws = variants(root, e);
    const ph = Number(e.phase) >= 1 ? Number(e.phase) : 0;
    const name = ph ? tour?.phases?.[ph - 1]?.short : '';
    const job = jobOf.get(e.slug);
    const sn = Object.hasOwn(names, e.slug) && typeof names[e.slug]?.name === 'string' ? names[e.slug] : null;
    const town = job ? job.town : sn?.town || '';
    // line 1: the job (brand and town, as the post names them), else the named store or work, else the category. Line 2: the phase, as on the job pages.
    const line1 = job && job.client ? nameOf.get(job.id) || `${job.client}, ${job.town}` : sn ? `${sn.name}${sn.town ? `, ${sn.town}` : ''}` : (CAT_LABEL[e.category] || 'Project');
    const line2 = ph ? `Phase ${ph}` : CAT_STATUS[e.category] && CAT_STATUS[e.category] !== line1 ? CAT_STATUS[e.category] : '';
    const capHtml = `<span class="cap-n">${esc(nbh(line1))}</span><span class="cap-name">${esc(line2)}</span>`;
    const capTitle = ph ? `${line1}, phase ${ph}${name ? `: ${name}` : ''}` : line1;
    const w = e.width > 0 ? e.width : 960, h = e.height > 0 ? e.height : 720;
    const pic = picture(e.slug, ws, e.alt || '', { w, h, sizes: coverSizes(GRID_SIZES, { width: w, height: h }, 1) });   // every tile is lazy: the grid starts below the job wall
    const brand = brandKey(job ? job.client : (typeof e.brand === 'string' && slugs.includes(e.brand) ? e.brand : sn?.name), slugs), st = stateKey(town);   // N9: the brand and state filters read these
    const fAttrs = `${brand ? ` data-brand="${esc(brand)}"` : ''}${st ? ` data-state="${esc(st)}"` : ''}`;
    return `<li data-cat="${esc(e.category || '')}" data-slug="${esc(e.slug)}" data-phase="${ph}"${fAttrs}${i < INITIAL ? '' : ' hidden="until-found"'}><figure class="fig"><a class="thumb" href="/media/${e.slug}-${ws[ws.length - 1]}.webp"><div class="frame" style="--ratio:1/1${focus(e)}">${pic}</div></a><figcaption title="${esc(capTitle)}"><span class="tag">${capHtml}</span></figcaption></figure></li>`;
  }).join('\n');
}
/** [[gallery-more]] -> the "Show all N photos" button, in the page from the start (no shift when the script runs); nothing when every photo already shows. */
export const renderGalleryMore = (galleryHtml) => { const n = (galleryHtml.match(/<li /g) || []).length; return n > INITIAL ? `<button type="button" class="btn btn-2" data-more>${esc(moreLabel(n))}</button>` : ''; };

// [[gallery-filters]] -> one row of native selects (r8 G15): Show (the ?type= kind of work), Brand, State, built from the rendered gallery:
// only brands and states that have a photo. Default: everything. They filter the job wall and the photo grid together; the count of both is
// announced (aria-live polite).
export function renderFilters(galleryHtml, { brands = [], states = {}, jobs = 0 } = {}) {
  const seen = (attr) => new Set([...galleryHtml.matchAll(new RegExp(`<li [^>]*data-${attr}="([^"]+)"`, 'g'))].map((m) => m[1]));
  const hasB = seen('brand'), hasS = seen('state');
  const opt = (v, label) => `<option value="${esc(v)}">${esc(label)}</option>`;
  const sel = (key, label, opts) => `<label class="pf"><span class="pf-l">${label}</span><span class="select"><select data-f="${key}">${opts.join('')}</select></span></label>`;
  const types = [['all', 'All'], ['buildout', 'Build-outs'], ['groundup', 'Ground-up'], ['maintenance', 'Maintenance']].map(([v, l]) => opt(v, l));
  const bs = [opt('', 'All'), ...brands.filter((b) => hasB.has(b.slug)).map((b) => opt(b.slug, b.name))];
  const ss = [opt('', 'All'), ...[...hasS].sort().map((k) => opt(k, Object.hasOwn(states, k) && states[k]?.name ? states[k].name : k.toUpperCase()))];
  const total = (galleryHtml.match(/<li /g) || []).length;
  return `<div class="wrap filters2 pfilt" data-filters>${sel('type', 'Show', types)}${sel('brand', 'Brand', bs)}${sel('state', 'State', ss)}<p class="fcount" data-count role="status" aria-live="polite">${esc(countLine(jobs, total))}</p><button type="button" class="btn-link" data-clear hidden>Clear filters</button></div>`;
}

// [[slides ...]] -> a photo slideshow (D19). The first slide ships as an <img>; the rest ship inside <template> so nothing loads until slides.js asks.
//   slugs="build-closing-in,model:b-4,..."  ordered list (model:a-4 = the 3D still media/model-a-4-*); wins over cat/phase
//   cat= phase= n= from=                    otherwise: n photos (default 5) of that category/phase, starting at the from-th (1-based)
//   caption=auto | caption="text" | none    auto: "Phase N · name" per slide (3D still: "Phase N · 3D model"; no phase: the category)
//   play=loop|hover                         loop (default): plays itself, 6.5 s, prev/pause/next cluster. hover: still, zoom + cycle under the pointer, no controls (refine-2 4.1)
//   ratio= sizes= label= first bare         bare: only the viewport (the page draws the frame and the caption, marked data-slides-cap)
// Fewer than 5 slides prints a warning; 1 slide renders a plain photo; 0 renders the empty frame.
const ARROW = { prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7' };
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
export const MIN_SLIDES = 5;
const LOW_RES = 900;

function resolveSlides(a, { root, media, tour, warn }) {
  const bySlug = new Map(media.map((e) => [e.slug, e]));
  const out = [];
  const addPhoto = (e) => { if (e && have(root, e.slug).length) out.push({ e }); else warn(`slides: no photo "${e?.slug}"`); };
  if (typeof a.slugs === 'string') {
    for (const t of a.slugs.split(',').map((x) => x.trim()).filter(Boolean)) {
      const m = /^model:([abc])-([1-7])$/.exec(t);
      if (m) { if (have(root, `model-${m[1]}-${m[2]}`).length) out.push({ model: m }); else warn(`slides: no 3D still "${t}"`); }
      else if (bySlug.has(t)) addPhoto(bySlug.get(t));
      else warn(`slides: unknown slug "${t}"`);
    }
  } else {
    const hits = media.filter((e) => (!a.cat || e.category === a.cat) && (!a.phase || Number(e.phase) === Number(a.phase)) && have(root, e.slug).length);
    const from = Math.max(1, parseInt(a.from, 10) || 1), n = Math.max(1, parseInt(a.n, 10) || MIN_SLIDES);
    for (const e of hits.slice(from - 1, from - 1 + n)) out.push({ e });
  }
  return out;
}

export function renderSlides(body, ctx) {
  const a = parseMarker(body);
  const { root, tour } = ctx;
  const ratio = /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/.test(String(a.ratio || '')) ? String(a.ratio).replace(/\s/g, '') : '4/3';
  const sizes = typeof a.sizes === 'string' ? a.sizes : '(min-width: 1100px) 33vw, 100vw';
  const items = resolveSlides(a, ctx);
  const auto = a.caption === 'auto', fixed = typeof a.caption === 'string' && !auto ? a.caption : '';
  const capOf = (s) => {
    if (fixed) return fixed;
    if (!auto) return '';
    if (s.model) return `Phase ${s.model[2]} · 3D model`;
    const ph = Number(s.e.phase) >= 1 ? Number(s.e.phase) : 0;
    const name = ph ? tour?.phases?.[ph - 1]?.short : '';
    return ph ? `Phase ${ph}${name ? ` · ${name}` : ''}` : (CAT_LABEL[s.e.category] || 'Project');
  };
  const vw = Number(/(\d+)vw/.exec(sizes)?.[1] || 0);   // the first (widest-screen) entry
  for (const s of items) if (s.e && s.e.width > 0 && s.e.width < LOW_RES && vw >= 40) ctx.warn(`slides: "${s.e.slug}" is only ${s.e.width}px wide but the slot is ${vw}vw`);
  if (items.length < (a.play === 'hover' ? 2 : MIN_SLIDES)) ctx.warn(`slides: ${items.length} slide(s) resolved, wanted ${a.play === 'hover' ? 2 : MIN_SLIDES}+ (${String(a.slugs || a.cat || '').slice(0, 60)})`);
  if (items.length <= 1) {   // a plain photo (or the empty frame)
    const s = items[0];
    const bits = [`slug=${s?.e ? s.e.slug : '__none__'}`, `ratio=${ratio}`, `sizes="${sizes}"`];
    if (s?.model) bits.push(`model=${s.model[1]}-${s.model[2]}`);
    if (a.bare === true) bits.push('bare');
    if (a.first === true) bits.push('first');
    const cap = s ? capOf(s) : '';
    if (cap) bits.push(`caption="${cap}"`);
    return renderMarker(bits.join(' '), ctx);
  }
  const [rw, rh] = ratio.split('/').map(Number);
  const n = items.length;
  const lis = items.map((s, i) => {
    const cap = capOf(s);
    const first = i === 0 && a.first === true;
    let pic, slug, extra = '';
    if (s.model) {
      const base = `model-${s.model[1]}-${s.model[2]}`;
      const b = tour?.buildings?.find((x) => x.id.toLowerCase() === s.model[1]);
      const ph = tour?.phases?.[Number(s.model[2]) - 1];
      const alt = `3D model of ${b ? `the ${b.name.toLowerCase()}` : 'a store'} at phase ${s.model[2]}${ph ? `, ${ph.title.toLowerCase()}` : ''}`;
      pic = picture(base, have(root, base), alt, { w: 1600, h: 1200, sizes, first });
      slug = base;
    } else {
      const e = s.e;
      const w = e.width > 0 ? e.width : 960, h = e.height > 0 ? e.height : Math.round(960 * rh / rw);
      pic = picture(e.slug, variants(root, e), e.alt || '', { w, h, sizes, first });
      slug = e.slug; extra = focus(e).slice(1);
    }
    pic = pic.replace('<img ', '<img draggable="false" ');
    const attrs = `class="slide${i ? '' : ' is-on'}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}" data-slug="${esc(slug)}"${cap ? ` data-cap="${esc(nbh(cap))}"` : ''}${extra ? ` style="${extra}"` : ''}`;
    return i ? `<li ${attrs} aria-hidden="true" inert><template>${pic}</template></li>` : `<li ${attrs}>${pic}</li>`;
  }).join('\n');
  const label = typeof a.label === 'string' ? a.label : fixed ? `Photos: ${fixed}` : 'Photos';
  const play = a.play === 'hover' ? 'hover' : 'loop';
  // loop: one cluster [prev][pause][next] first in the viewport (pause before the slides, APG); hover: no controls at all
  const ctl = play === 'loop' ? `<div class="slides-ctl"><button type="button" class="slides-prev" aria-label="Previous photo" hidden>${icon(ARROW.prev)}</button><button type="button" class="slides-play" aria-label="Pause slideshow" hidden>${icon('M8 5v14M16 5v14')}</button><button type="button" class="slides-next" aria-label="Next photo" hidden>${icon(ARROW.next)}</button></div>
` : '';
  const vp = `<div class="slides-vp" role="region" aria-roledescription="carousel" aria-label="${esc(label)}" tabindex="0">
${ctl}<ul class="slides-track" aria-live="off">
${lis}
</ul>
</div>`;
  const cls = `slides slides--${play}`;
  if (a.bare === true) return `<div class="${cls} slides-bare" data-slides data-play="${play}">${vp}</div>`;
  const cap0 = capOf(items[0]);
  return `<figure class="fig ${cls}" data-slides data-play="${play}"><div class="frame" style="--ratio:${ratio}">${vp}</div>${cap0 ? `<figcaption data-slides-cap>${esc(nbh(cap0))}</figcaption>` : ''}</figure>`;
}

/** One logo tile as <li>: a link to the brand's page when it has one, a button when it has only gallery photos, a plain logo when it has no photos. brand-viewer.js opens the brand's work on either. */
export function brandTile(b, page, hasPhotos = true, root = null) {
  const label = `${esc(b.name)}: our work${b.url ? ' and their website' : ''}`;
  const wall = `media/brands-color/wall/${b.slug}.webp`;   // wall-size copy from tools/brand-wall.mjs, when it exists
  const img = `<img src="/${esc(root && !b.nameLabel && fs.existsSync(path.join(root, wall)) ? wall : b.file)}" alt="${esc(b.name)}" width="${+b.width}" height="${+b.height}"${b.nameLabel ? '' : ` style="--lw:${Math.round(50 * Math.sqrt(b.width / b.height))}px"`} loading="lazy" decoding="async">${b.nameLabel ? `<span class="logo-name">${esc(b.name)}</span>` : ''}`;
  if (!hasPhotos) return `<li><span class="logo-btn logo-plain">${img}</span></li>`;   // no job photos yet: a plain logo, alt text only
  const link = !!page && /^\/brands\/[a-z0-9-]+\.html$/.test(page);
  const open = link
    ? `<a class="logo-btn" href="${esc(page)}" data-brand="${esc(b.slug)}" aria-label="${label}">`
    : `<button type="button" class="logo-btn" data-brand="${esc(b.slug)}" aria-haspopup="dialog" aria-label="${label}">`;
  return `<li>${open}${img}${link ? '</a>' : '</button>'}</li>`;
}

// [[brands]] / [[brands slugs="tj-maxx,..." more]] -> the colour logo wall from data/brands.json (refine-2 6.1): every logo on a white tile.
// A brand with a program page (data/brand-work.json, written by build.mjs before this runs) is a link to it; the others are buttons.
// brand-viewer.js opens the brand's work on either one. Icon-only marks (nameLabel) show the brand name under the mark.
export function renderBrands(body, { root, warn }) {
  const a = parseMarker(body);
  let list = [], work = {};
  try { list = JSON.parse(fs.readFileSync(path.join(root, 'data', 'brands.json'), 'utf8')); } catch { warn('brands: data/brands.json missing'); return ''; }
  try { work = JSON.parse(fs.readFileSync(path.join(root, 'data', 'brand-work.json'), 'utf8')); } catch { /* no brand pages yet: every logo is a button */ }
  list = list.filter((b) => b && slugOk(String(b.slug)) && typeof b.name === 'string' && fs.existsSync(path.join(root, String(b.file))));
  if (typeof a.slugs === 'string') {
    const by = new Map(list.map((b) => [b.slug, b]));
    list = a.slugs.split(',').map((s) => s.trim()).map((s) => { if (!by.has(s)) warn(`brands: unknown slug "${s}"`); return by.get(s); }).filter(Boolean);
  }
  const lis = list.map((b) => brandTile(b, work[b.slug]?.page, !!(work[b.slug]?.jobs?.length || work[b.slug]?.extras?.length), root));
  if (a.more === true) lis.push('<li class="logos-more">and more</li>');
  return `<ul class="logos">${lis.join('')}</ul>`;
}

// Phase line (r8 G5, markup contract in docs/review/r9/log.md A2): seven dots, filled = the job has photos from that phase. Never progress, never a store type.
// Card image `sizes`: the grid's own column widths (76rem wrap). The lead card spans two columns (Home: hero.css; Projects wall: .jw-lead).
const JOB_SIZES = '(min-width: 1100px) 380px, (min-width: 640px) 46vw, 100vw';
const JOB_LEAD = '(min-width: 1100px) 806px, 100vw';
const WALL_SIZES = '(min-width: 1100px) 395px, (min-width: 640px) 46vw, 96px';   // below 640 the wall is compact rows with a 96 px cover
const WALL_LEAD = '(min-width: 1100px) 806px, (min-width: 640px) 92vw, 96px';   // the wall's lead spans both columns from 640 (r9 R3)
/** [1,1,2,3,5] -> "phases 1 to 3 and 5"; [5] -> "phase 5"; [2,3] -> "phases 2 and 3". */
export function phaseSpan(nums) {
  const s = [...new Set(nums.map(Number).filter((n) => n >= 1 && n <= 7))].sort((a, b) => a - b);
  const runs = [];
  for (const n of s) { const r = runs[runs.length - 1]; if (r && n === r[1] + 1) r[1] = n; else runs.push([n, n]); }
  const parts = runs.flatMap(([a, b]) => (b - a >= 2 ? [`${a} to ${b}`] : a === b ? [`${a}`] : [`${a}`, `${b}`]));
  const list = parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
  return s.length ? `phase${s.length > 1 ? 's' : ''} ${list}` : '';
}
const dots = (nums) => { const on = new Set(nums.map(Number)); return [1, 2, 3, 4, 5, 6, 7].map((n) => (on.has(n) ? '<i class="on"></i>' : '<i></i>')).join(''); };
/** Job card line: "7 photos from phases 1 to 3", aria-label word for word the visible words. */
export function phaseRow(nums) {
  const count = `${nums.length} photo${nums.length === 1 ? '' : 's'}`, span = phaseSpan(nums);
  const words = span ? `${count} from ${span}` : count;
  return `<p class="pl-row"><span class="pl" role="img" aria-label="${esc(words)}">${dots(nums)}</span>\n<span><b>${esc(count)}</b>${span ? ` from ${esc(span)}` : ''}</span></p>`;
}
const jobRowsOr = (root, warn, what) => { const rows = jobRows(root); if (!rows.length) warn(`${what}: data/joblog.json missing`); return rows; };
// [[jobcards n=6]] -> a grid of large photo cards for the newest jobs (Home, Tour). Cover = jobs.json "cover", else the job's latest-phase photo.
export function renderJobCards(body, { root, warn, media, jobs }) {
  const a = parseMarker(body);
  let rows = jobRowsOr(root, warn, 'jobcards');
  if (!rows.length) return '';
  const n = parseInt(a.n, 10);
  if (n > 0) rows = rows.slice(0, n);
  const by = new Map(media.map((e) => [e.slug, e]));
  const desc = a.desc === true;
  return `<ul class="jobcards">${rows.map((r, i) => jobCard(r, { root, warn, by, jobs, sizes: !desc ? '(max-width: 639px) 192px, (max-width: 1099px) 56vw, 400px' : i ? JOB_SIZES : JOB_LEAD, box: desc && !i ? 16 / 9 : 4 / 3 })).join('\n')}</ul>`;   // Home's first card is the two-column lead (r9 B3 note: it loaded the 480 w file)
}
// [[jobwall]] -> the Projects job wall (r9 H12): every job in joblog.json as the shared job card, newest first. The first card is the lead
// (.jw-lead: Home's lead, the cover over both columns from 640 px with the words under it, so 17 jobs fill 18 cells with no short row). Each card carries its
// brand, state and photo categories, which js/projects.js filters on. The first three covers load at once; the rest are lazy.
export function renderJobWall({ root, warn, media, jobs, brands = loadBrands(root) }) {
  const rows = jobRowsOr(root, warn, 'jobwall');
  const by = new Map(media.map((e) => [e.slug, e])), slugs = brands.map((b) => b.slug);
  const cards = rows.map((r, i) => {
    const job = jobs.find((j) => j.id === r.id);
    const cats = [...new Set(jobPhotos(job, by, root).ps.map((p) => by.get(p.slug).category).filter(Boolean))].join(' ');
    const brand = brandKey(job?.client, slugs), st = stateKey(job?.town);
    return jobCard(r, { root, warn, by, jobs, sizes: i ? WALL_SIZES : WALL_LEAD, box: [16 / 9, 395 / 452][i] || 3 / 2, eager: i < 3, first: !i, cls: i ? '' : ' jw-lead sig',   // Home's lead (r9 R3): 16:9 cover over both columns; at 1100 the card beside it stretches its cover to the lead's height (395 x 452); .sig = the page head's one marked object (r8 G4)
      attrs: `${brand ? ` data-brand="${esc(brand)}"` : ''}${st ? ` data-state="${esc(st)}"` : ''} data-cats="${esc(cats)}"` })
      .replace('<time ', '<time class="status" ').replace('<span><b>', '<span class="status"><b>');   // a date or a photo count is a value that several jobs share (kit check-site list rule; the job log table marked its cells the same way)
  }).filter(Boolean);
  return cards.length ? `<ul class="jobcards jobwall">${cards.join('\n')}</ul>` : '';
}
/**
 * One r8 G5 job card from a joblog.json row (Home, Tour, the Projects wall and a news post's "See this job"): cover, date, the status only
 * where the post states one, brand and town as the link, the phase line. sizes / box: the image's `sizes` and the box ratio it is cropped to.
 * avoid: a media slug (or a list) not to use as the cover when the job has another photo (the news post page already shows its own picture).
 * photo: the card plan's pick for this page; wins over the cover when it is one of this job's photos on disk and not in avoid.
 */
export function jobCard(r, { root, warn = () => {}, by, jobs, sizes = JOB_SIZES, box = 4 / 3, eager = false, first = false, cls = '', attrs = '', avoid = '', photo = '' }) {
  const { ps, cover: c } = jobPhotos(jobs.find((j) => j.id === r.id), by, root);
  const av = new Set((avoid instanceof Set ? [...avoid] : [avoid].flat()).filter(Boolean));   // avoid: photo(s) already shown on the page (a news post's own picture, a state head slide)
  const planned = ps.find((p) => p.slug === photo && !av.has(p.slug));   // photo: Q3b card plan (data/card-plan.json); only one of this job's, on disk, not on the page; else today's rule
  const cover = planned || (c && av.has(c.slug) ? [...ps].sort((a, b) => (+b.phase || 0) - (+a.phase || 0)).find((p) => !av.has(p.slug)) || c : c);
  if (!cover) { warn(`jobcards: no photo for ${r.id}`); return ''; }
  const e = by.get(cover.slug);
  const w = e.width > 0 ? e.width : 960, h = e.height > 0 ? e.height : 720;
  const pic = picture(e.slug, variants(root, e), e.alt || '', { w, h, sizes: coverSizes(sizes, { width: w, height: h }, box), first, eager });
  const d = phaseRow(r.phases || ps.map((p) => +p.phase || 0));   // the job page's own photo list (joblog.json), so card and rail agree
  return `<li class="jobcard${cls}"${attrs}><div class="frame" style="--ratio:4/3${focus(e)}">${pic}</div><div class="jobcard-b"><p class="label"><time datetime="${esc(r.month)}">${esc(shortMonth(r.month))}</time>${r.status ? ` &middot; ${esc(r.status)}` : ''}</p><h3><a href="/${esc(r.path)}">${esc(String(r.name).replace(/,\s*[A-Z]{2}$/, ''))},&nbsp;${esc(r.state)}<span class="vh">: photos</span></a></h3>${d}</div></li>`;
}

// [[examples service=retail-build-outs.html]] -> a compact "Examples" row: 3 job pages from joblog.json (that service first, one per brand first), so it never links a missing page.
export function renderExamples(body, { root, warn }) {
  const a = parseMarker(body);
  let rows = [];
  try { rows = JSON.parse(fs.readFileSync(path.join(root, 'data', 'joblog.json'), 'utf8')).rows || []; } catch { warn('examples: data/joblog.json missing'); return ''; }
  const pick = [...rows.filter((r) => r.service === a.service), ...rows].filter((r, i, l) => l.indexOf(r) === i);
  const seen = new Set(), top = [];
  for (const r of pick) if (top.length < 3 && !seen.has(r.brand) && !(a.skip || "").split(",").includes(r.brand)) { seen.add(r.brand); top.push(r); }
  for (const r of pick) if (top.length < 3 && !top.includes(r)) top.push(r);
  return top.length ? `<div class="examples"><h2>${esc(a.title || "Examples")}</h2><p class="sp-links">${top.map((r) => `<a class="arrow-link" href="/${esc(r.path)}">${esc(r.name)}</a>`).join(' ')}</p></div>` : '';
}

// [[areas]] -> About "Where we build" table (refine-2 7.3 row 6), from data/joblog.json "areas" (jobs.json only). State links to its page where one exists.
export function renderAreas({ root, warn }) {
  let areas = [];
  try { areas = JSON.parse(fs.readFileSync(path.join(root, 'data', 'joblog.json'), 'utf8')).areas || []; } catch { warn('areas: data/joblog.json missing'); return ''; }
  return areasTable(areas);
}
export function areasTable(areas) {
  const tr = areas.map((a) => `<tr><td>${a.path ? `<a href="/${esc(a.path)}">${esc(a.name || a.abbr)}<span class="vh"> jobs</span></a>` : esc(a.name || a.abbr)}</td><td>${+a.count}</td><td>${a.towns.map(esc).join(', ')}</td></tr>`).join('\n');
  return `<div class="joblog-wrap"><table class="areas"><caption>Jobs with photos on this site, not a full count. We work nationwide.</caption><thead><tr><th scope="col">State</th><th scope="col">Jobs</th><th scope="col">Towns</th></tr></thead><tbody>
${tr}
</tbody></table></div>`;
}

// News card (r9 H1, markup contract in docs/review/r9/log.md A3): picture, then the date and kind, then the title as the link to the post's
// page. Only the post's OWN picture (seo-lib ownImage): a post without one gets no card here (the News page lists it as a text row).
// A square graphic (or square photo) is li.ncard--sq: whole in a 1:1 frame, never cropped. No text on the photo, no description line.
export const NEWS_KIND = (t) => (t === 'project' ? 'Project update' : NEWS_TAG[t]);
export const isSquare = (e) => e.width > 0 && e.height > 0 && Math.abs(e.width / e.height - 1) < 0.05;
/** Shown whole, never cropped or bled: a square picture, or a downloaded post cover (category news: often a graphic, a logo or a collage). */
export const isGraphic = (e) => isSquare(e) || e.category === 'news';
export const NEWS_SIZES = '(min-width: 1100px) 24rem, (min-width: 640px) 46vw, 100vw';
export const NEWS_PAGE_SIZES = '(min-width: 1100px) 24rem, (min-width: 640px) 46vw, 96px';   // News page: compact rows with a 96 px picture below 640 (css/seo-pages.css)
export function newsCard(p, ctx, { sizes = NEWS_SIZES, eager = false, more = false } = {}) {
  const e = ownImage(p, ctx.newsMedia ||= loadMedia(ctx.root, true));
  const ws = e ? variants(ctx.root, e) : [];
  if (!ws.length) return '';
  const pic = picture(e.slug, ws, e.alt || '', { w: e.width || 480, h: e.height || 360, sizes: isGraphic(e) ? sizes : coverSizes(sizes, e, 4 / 3), eager });   // a photo is cover-cropped to 4:3 (D8); a graphic is shown whole
  const fx = focus(e).slice(1);
  return `<li class="ncard${isGraphic(e) ? ' ncard--sq' : ''}" data-type="${esc(p.type)}"${more ? ' data-more hidden="until-found"' : ''}><div class="ncard-img"${fx ? ` style="${fx}"` : ''}>${pic}</div>`
    + `<p class="ncard-meta"><time datetime="${esc(p.date)}">${esc(longDate(p.date))}</time> · ${esc(NEWS_KIND(p.type))}</p><h3 class="ncard-t"><a href="/${esc(p.path)}">${esc(p.pageTitle || p.title)}</a></h3></li>`;
}

// [[news n=8 row]] -> the Home news row: the newest n posts that have their own picture, as news cards (track B lays out the row and its buttons).
// [[news n=8 row type=project]] keeps only that post type.
// A post whose picture is already on the page (a Latest jobs cover, a slideshow) is left out, never given another picture.
export function renderNews(body, ctx) {
  const a = parseMarker(body);
  let items = [];
  try { items = JSON.parse(fs.readFileSync(path.join(ctx.root, '..', 'data', 'news.json'), 'utf8')); } catch { ctx.warn('news: data/news.json missing'); return ''; }
  const n = parseInt(a.n, 10) > 0 ? parseInt(a.n, 10) : 6;
  const used = ctx.used || new Set();
  const cards = newsEntries(items).filter((p) => !used.has(p.image) && (!a.type || p.type === a.type)).map((p) => newsCard(p, ctx)).filter(Boolean).slice(0, n);   // type=project: the News page's card set (r9 R1)
  return cards.length ? `<ul class="ncards">${cards.join('\n')}</ul>` : '<p class="pg-empty">No posts to show yet.</p>';
}

// [[tourphoto b=A p=6]] -> the tour panel's photo figure for that store type + phase (r7 K12): the default view's photo is in the page
// from the first paint, the same markup js/job-slides.js builds (js/tour/photos.js), so js/tour-page.js keeps it. No fitting job photo:
// an empty figure, which the script fills with the phase's own photos.
export function renderTourPhoto(body, { root, jobs, tour, warn }) {
  const a = parseMarker(body);
  const photos = readJson(path.join(root, 'data', 'photos.json'), []);
  const r = panelPhotoHTML(scopeIndex(makeIndex(photos, jobs), tour?.phases || []), String(a.b || 'A'), Number(a.p) || 6);
  if (!r) { warn(`tourphoto: no job photo for ${a.b}${a.p}`); return '<figure class="fig" data-tp-photo></figure>'; }
  return `<figure class="fig" data-tp-photo data-ready data-key="${r.key}">${r.html}</figure>`;
}

// Founding year from CONTEXT.md ("NMBOC was founded in 2001"); null when the file or the line is missing.
export function foundingYear(file = path.resolve(ROOT, '..', '..', 'CONTEXT.md')) {
  try { const m = /NMBOC was founded in (\d{4})\b/.exec(fs.readFileSync(file, 'utf8')); return m ? +m[1] : null; } catch { return null; }
}
const siteYear = (now) => +new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric' }).format(now);
/** [[years]] and [[asof]] (see the header). opts: { now: Date, contextFile: path, warn: fn }. */
export function fillBuildValues(html, opts = {}) {
  const year = siteYear(opts.now || new Date());
  const warn = opts.warn || ((m) => console.warn(m));
  return html.replace(/\[\[years\]\]/g, (m) => {
    const founded = foundingYear(opts.contextFile);
    if (!founded) { warn('years: no "NMBOC was founded in YYYY" line in CONTEXT.md'); return m; }
    return String(year - founded);
  }).replace(/\[\[asof\]\]/g, () => `<time datetime="${year}">${year}</time>`);
}

export function fillPhotos(html, opts = {}) {
  const root = opts.root || ROOT;
  const ctx = { root, media: opts.media || loadMedia(root), tour: opts.tour ?? readTour(root), jobs: opts.jobs ?? readJobs(root), warn: opts.warn || ((m) => console.warn(m)) };
  let g, w;   // Projects: the grid and the wall are rendered once and shared by their markers
  const gal = () => (g ??= renderGallery(ctx)), wall = () => (w ??= renderJobWall(ctx));
  return fillBuildValues(html, opts).replace(/\[\[gallery-filters\]\]/g, () => renderFilters(gal(), { brands: loadBrands(root), states: readJson(path.join(root, '..', 'data', 'states.json'), {}), jobs: (wall().match(/<li /g) || []).length })).replace(/\[\[gallery\]\]/g, gal).replace(/\[\[gallery-more\]\]/g, () => renderGalleryMore(gal())).replace(/\[\[jobwall\]\]/g, wall).replace(/\[\[photo\b([^\]]*)\]\]/g, (m, body) => renderMarker(body, ctx)).replace(/\[\[slides\b([^\]]*)\]\]/g, (m, body) => renderSlides(body, ctx)).replace(/\[\[brands\b([^\]]*)\]\]/g, (m, body) => renderBrands(body, ctx))
    .replace(/\[\[tourui part=(\w+)\]\]/g, (m, part) => (ctx.tour ? staticTourUI(ctx.tour, part) : '')).replace(/\[\[tourphoto\b([^\]]*)\]\]/g, (m, body) => renderTourPhoto(body, ctx))
    .replace(/\[\[jobcards\b([^\]]*)\]\]/g, (m, body) => renderJobCards(body, ctx)).replace(/\[\[examples\b([^\]]*)\]\]/g, (m, body) => renderExamples(body, ctx)).replace(/\[\[areas\]\]/g, () => renderAreas(ctx))
    .replace(/\[\[news\b([^\]]*)\]\]/g, (m, body, at, page) => renderNews(body, { ...ctx, used: new Set([...page.matchAll(/\/media\/([\w.-]+?)-\d+\.webp/g)].map((x) => x[1])) }));   // last: the news row never repeats a photo already on the page
}

function readJobs(root) {
  try { const j = JSON.parse(fs.readFileSync(path.join(root, 'data', 'jobs.json'), 'utf8')); return Array.isArray(j) ? j : []; } catch { return []; }
}

function readTour(root) {
  try { return JSON.parse(fs.readFileSync(path.join(root, 'data', 'tour.json'), 'utf8')); } catch { return null; }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = path.resolve(process.argv[2] || ROOT);
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? (x.name === 'media' || x.name === 'vendor' ? [] : walk(path.join(d, x.name))) : x.name.endsWith('.html') ? [path.join(d, x.name)] : []));
  const media = loadMedia(dir), tour = readTour(dir);
  if (!media.length) console.log('media.json missing or empty: photo slots fall back to 3D stills, then empty frames');
  let n = 0;
  for (const f of walk(dir)) {
    const s = fs.readFileSync(f, 'utf8');
    const out = fillPhotos(s, { root: dir, media, tour });
    if (out !== s) { fs.writeFileSync(f, out); n++; }
  }
  console.log(`filled photo markers in ${n} page(s)`);
}
