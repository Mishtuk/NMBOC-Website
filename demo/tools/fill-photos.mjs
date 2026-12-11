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
import { jobLine, coverOf, placeName, makeIndex } from '../public/js/viewer-core.js';
import { scopeIndex, panelPhotoHTML } from '../public/js/tour/photos.js';
import { INITIAL, gridLead, brandKey, stateKey, countLine } from '../public/js/projects-core.js';
import { staticTourUI } from '../public/js/tour/ui.js';
import { newsEntries, NEWS_TAG, shortDate, shortMonth } from './seo-lib.mjs';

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
  return `;--fx:${pc(p.x).toFixed(1)}%;--fy:${pc(p.y).toFixed(1)}%`;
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

// [[gallery]] -> the Projects grid: every media.json photo as <li data-cat> with a link to the largest size (the lightbox opens it).
// Order: finished stores first, then build-outs, construction, maintenance, facility, team.
const CAT_LABEL = { completed: 'Finished store', buildout: 'Build-out', construction: 'Construction', maintenance: 'Maintenance', facility: 'Facility', team: 'Team' };
const CAT_ORDER = Object.keys(CAT_LABEL);
const CAT_STATUS = { maintenance: 'Maintenance', facility: 'Facility', team: 'Team' };
// jobs (public/data/jobs.json): one extra card per job, its latest-phase photo as the cover, ahead of the plain photos of its group.
// data/store-names.json {slug: {name, town, how}}: a loose photo's caption names its store (or describes the work) instead of the category.
export function loadStoreNames(root = ROOT) {
  try { return JSON.parse(fs.readFileSync(path.join(root, '..', 'data', 'store-names.json'), 'utf8')); } catch { return {}; }
}
const readJson = (p, d) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return d; } };
const loadBrands = (root) => readJson(path.join(root, 'data', 'brands.json'), []);   // [{ name, slug }]
export function renderGallery({ root, media, tour, jobs = [], names = loadStoreNames(root), brands = loadBrands(root) }) {
  const slugs = brands.map((b) => b.slug);
  const sizes = '(min-width: 1100px) 25vw, (min-width: 640px) 33vw, 50vw';
  const rank = (e) => (CAT_ORDER.includes(e.category) ? CAT_ORDER.indexOf(e.category) : CAT_ORDER.length);
  const bySlug = new Map(media.map((e) => [e.slug, e]));
  const cards = media.filter((e) => have(root, e.slug).length).map((e, i) => ({ e, i, job: null }));
  const covers = new Set();   // a job card's cover photo is not also listed as a loose photo (art review r1-1 #2)
  for (const [k, j] of jobs.entries()) {
    const mine = (j.photos || []).map((p) => ({ phase: p.phase, e: bySlug.get(p.slug) })).filter((p) => p.e && have(root, p.e.slug).length);
    const cover = mine.find((p) => p.e.slug === j.cover) || coverOf(mine);   // jobs.json "cover" (a photo slug of the job) wins over the latest-phase rule
    if (cover) { cards.push({ e: cover.e, i: -jobs.length + k, job: { ...j, count: mine.length } }); covers.add(cover.e.slug); }
  }
  for (let n = cards.length - 1; n >= 0; n--) if (!cards[n].job && covers.has(cards[n].e.slug)) cards.splice(n, 1);
  const list = cards.sort((a, b) => rank(a.e) - rank(b.e) || (a.job ? 0 : 1) - (b.job ? 0 : 1) || (a.e.later ? 1 : 0) - (b.e.later ? 1 : 0) || a.i - b.i);   // e.later: a near-duplicate of a job cover, listed after the rest of its group (art review r1-2 N2)
  const shown = Math.min(INITIAL, list.length);   // first paint = what projects.js settles on (17 cards, lead card, the rest hidden): no layout shift when the script runs
  return list.map(({ e, job }, i) => {
    const ws = variants(root, e);
    const ph = Number(e.phase) >= 1 ? Number(e.phase) : 0;
    const name = ph ? tour?.phases?.[ph - 1]?.short : '';
    // one short caption line per card (art review r1-1 #13): the town and photo count for a job, the category for a loose photo; the full text is the title
    const sn = !job && Object.hasOwn(names, e.slug) && typeof names[e.slug]?.name === 'string' ? names[e.slug] : null;
    const capText = job ? `${placeName(job.town)} · ${job.count} ${job.count === 1 ? 'photo' : 'photos'}` : sn ? `${sn.name}${sn.town ? `, ${sn.town.replace(/,\s*([A-Z]{2})$/, ' $1')}` : ''}` : (CAT_LABEL[e.category] || 'Project');
    const stage = e.category === 'completed' || ph === 6 ? 'Finished' : ph >= 1 && ph <= 5 ? 'In progress' : (CAT_STATUS[e.category] || '');   // where the job stands, folded into line 2 (round 3 review 3, S3-4)
    const town = job ? placeName(job.town).replace(/ ([A-Z]{2})$/, ', $1') : sn?.town ? sn.town : '';
    const line2 = [town, stage, job ? `${job.count} ${job.count === 1 ? 'photo' : 'photos'}` : ''].filter(Boolean).join(' · ');
    // line 1: the store (a job) or the phase (a loose photo); a loose photo with no phase falls back to its named work, then the category
    const line1 = job ? (job.client || job.storeType) : ph ? `Phase ${ph}${name ? ` · ${name}` : ''}` : sn ? sn.name : (CAT_LABEL[e.category] || 'Project');
    const capHtml = `<span class="cap-n">${esc(nbh(line1))}</span><span class="cap-name">${esc(nbh(line2))}</span>`;
    const capTitle = job ? `${jobLine(job)} · ${job.count} ${job.count === 1 ? 'photo' : 'photos'}` : ph ? `${capText}, phase ${ph}${name ? `: ${name}` : ''}` : capText;
    const w = e.width > 0 ? e.width : 960, h = e.height > 0 ? e.height : 720;
    const lead = i < shown ? gridLead(i, shown) : '';
    const pic = picture(e.slug, ws, e.alt || '', { w, h, sizes: lead ? '(min-width: 1100px) 50vw, (min-width: 640px) 33vw, 50vw' : sizes, first: i === 0, eager: i < 4 });   // the first row (4 across) is above the fold: not lazy
    const jobAttrs = job ? ` data-job="${esc(job.id)}"` : '';
    const aria = job ? ` aria-label="${esc(`${jobLine(job)}, ${job.count} ${job.count === 1 ? 'photo' : 'photos'}: open the photo viewer`)}"` : '';
    const brand = brandKey(job ? job.client : (typeof e.brand === 'string' && slugs.includes(e.brand) ? e.brand : sn?.name), slugs), st = stateKey(town);   // N9: the brand and state filters read these
    const fAttrs = `${brand ? ` data-brand="${esc(brand)}"` : ''}${st ? ` data-state="${esc(st)}"` : ''}`;
    return `<li data-cat="${esc(e.category || '')}" data-slug="${esc(e.slug)}" data-phase="${ph}"${jobAttrs}${fAttrs}${lead ? ` class="${lead}"` : ''}${i < shown ? '' : ' hidden'}><figure class="fig"><a class="thumb"${aria} href="/media/${e.slug}-${ws[ws.length - 1]}.webp"><div class="frame" style="--ratio:1/1${focus(e)}">${pic}</div></a><figcaption title="${esc(capTitle)}"><span class="tag">${capHtml}</span></figcaption></figure></li>`;
  }).join('\n');
}

// [[gallery-filters]] -> one row of native selects (r8 G15): Show (the ?type= kind of work), Brand, State, built from the rendered gallery:
// only brands and states that have a card. Default: everything. The count is announced (aria-live polite).
export function renderFilters(galleryHtml, { brands = [], states = {} } = {}) {
  const seen = (attr) => new Set([...galleryHtml.matchAll(new RegExp(`<li [^>]*data-${attr}="([^"]+)"`, 'g'))].map((m) => m[1]));
  const hasB = seen('brand'), hasS = seen('state');
  const opt = (v, label) => `<option value="${esc(v)}">${esc(label)}</option>`;
  const sel = (key, label, opts) => `<label class="pf"><span class="pf-l">${label}</span><span class="select"><select data-f="${key}">${opts.join('')}</select></span></label>`;
  const types = [['all', 'All'], ['buildout', 'Build-outs'], ['groundup', 'Ground-up'], ['maintenance', 'Maintenance']].map(([v, l]) => opt(v, l));
  const bs = [opt('', 'All'), ...brands.filter((b) => hasB.has(b.slug)).map((b) => opt(b.slug, b.name))];
  const ss = [opt('', 'All'), ...[...hasS].sort().map((k) => opt(k, Object.hasOwn(states, k) && states[k]?.name ? states[k].name : k.toUpperCase()))];
  const total = (galleryHtml.match(/<li /g) || []).length;
  const shown = (galleryHtml.match(/<li (?![^>]*\bhidden\b)/g) || []).length;
  return `<div class="wrap filters2 pfilt" data-filters>${sel('type', 'Show', types)}${sel('brand', 'Brand', bs)}${sel('state', 'State', ss)}<p class="fcount" data-count role="status" aria-live="polite">${esc(countLine(shown, total))}</p><button type="button" class="btn-link" data-clear hidden>Clear filters</button></div>`;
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
export function brandTile(b, page, hasPhotos = true) {
  const label = `${esc(b.name)}: our work${b.url ? ' and their website' : ''}`;
  const img = `<img src="/${esc(b.file)}" alt="${esc(b.name)}" width="${+b.width}" height="${+b.height}"${b.nameLabel ? '' : ` style="--lw:${Math.round(50 * Math.sqrt(b.width / b.height))}px"`} loading="lazy" decoding="async">${b.nameLabel ? `<span class="logo-name">${esc(b.name)}</span>` : ''}`;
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
  const lis = list.map((b) => brandTile(b, work[b.slug]?.page, !!(work[b.slug]?.jobs?.length || work[b.slug]?.extras?.length)));
  if (a.more === true) lis.push('<li class="logos-more">and more</li>');
  return `<ul class="logos">${lis.join('')}</ul>`;
}

// [[joblog n=6]] -> the Job log table (refine-2 7.7), rows from data/joblog.json (written by seo-pages.mjs writeJobLog). n omitted = every job.
// One component for Home (6), Projects (all) and brand/state pages. Real <table>: caption, th scope, <time>; stacks to labelled rows under 640px (css .joblog).
export function renderJobLog(body, { root, warn }) {
  const a = parseMarker(body);
  let rows = [];
  try { rows = JSON.parse(fs.readFileSync(path.join(root, 'data', 'joblog.json'), 'utf8')).rows || []; } catch { warn('joblog: data/joblog.json missing'); return ''; }
  const n = parseInt(a.n, 10);
  if (n > 0) rows = rows.slice(0, n);
  return jobLogTable(rows);
}
// Phase line (r8 G5, markup contract in docs/review/r9/log.md A2): seven dots, filled = the job has photos from that phase. Never progress, never a store type.
const JOB_SIZES = '(min-width: 1100px) 380px, (min-width: 640px) 46vw, 100vw';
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
/** Job log cell: dots hidden, the same words as visually hidden text (no count: the Job link names the job). */
export const phaseCell = (nums) => `<td role="cell" class="jl-ph"><span class="pl" aria-hidden="true">${dots(nums)}</span><span class="vh">${phaseSpan(nums) ? `Photos from ${esc(phaseSpan(nums))}` : 'No photos'}</span></td>`;
// [[jobcards n=6]] -> a 2-up grid of large photo cards for the newest jobs (Home). Cover = the job's latest-phase photo (same rule as the gallery).
export function renderJobCards(body, { root, warn, media, jobs }) {
  const a = parseMarker(body);
  let rows = [];
  try { rows = JSON.parse(fs.readFileSync(path.join(root, 'data', 'joblog.json'), 'utf8')).rows || []; } catch { warn('jobcards: data/joblog.json missing'); return ''; }
  const n = parseInt(a.n, 10);
  if (n > 0) rows = rows.slice(0, n);
  const by = new Map(media.map((e) => [e.slug, e]));
  const cards = rows.map((r) => {
    const job = jobs.find((j) => j.id === r.id);
    const ps = (job?.photos || []).filter((p) => by.has(p.slug) && have(root, p.slug).length);
    if (!ps.length) { warn(`jobcards: no photo for ${r.id}`); return ''; }
    const top = Math.max(...ps.map((p) => +p.phase || 0));
    const e = by.get((ps.find((p) => p.slug === job.cover) || ps.find((p) => (+p.phase || 0) === top)).slug);   // jobs.json "cover" wins over the latest-phase rule
    const w = e.width > 0 ? e.width : 960, h = e.height > 0 ? e.height : 720;
    const pic = picture(e.slug, variants(root, e), e.alt || '', { w, h, sizes: a.desc === true ? JOB_SIZES : '(min-width: 820px) 40vw, 100vw' });
    const d = phaseRow(r.phases || ps.map((p) => +p.phase || 0));   // the job page's own photo list (joblog.json), so card, log and rail agree
    return `<li class="jobcard"><div class="frame" style="--ratio:4/3${focus(e)}">${pic}</div><div class="jobcard-b"><p class="label"><time datetime="${esc(r.month)}">${esc(shortMonth(r.month))}</time> &middot; ${esc(r.status)}</p><h3><a href="/${esc(r.path)}">${esc(r.client)}, ${esc(r.town)},&nbsp;${esc(r.state)}<span class="vh">: photos</span></a></h3>${d}</div></li>`;
  }).join('\n');
  return `<ul class="jobcards">${cards}</ul>`;
}
const placeCell = (r) => `${esc(r.town)},&nbsp;${esc(r.state)}`;
export function jobLogTable(rows) {
  // r8 G15: Date, Client, Town, Phases, Status, Job. No store type or 'Work' column (confirmed for 0 of 13 jobs).
  const th = ['Date', 'Client', 'Town', 'Phases', 'Status', 'Job'].map((h) => `<th scope="col" role="columnheader">${h}</th>`).join('');
  const tr = rows.map((r) => `<tr role="row"><td role="cell"><time class="status" datetime="${esc(r.month)}">${esc(shortMonth(r.month))}</time></td><td role="cell"><span class="status">${r.clientPage ? `<a href="/${esc(r.clientPage)}">${esc(r.client)}</a>` : esc(r.client)}</span></td><td role="cell">${placeCell(r)}</td>${phaseCell(r.phases || [])}<td role="cell"><span class="status jl-status">${esc(r.status)}</span></td><td role="cell"><a class="arrow-link" href="/${esc(r.path)}">Photos<span class="vh"> for ${esc(r.name)}</span></a></td></tr>`).join('\n');
  return `<div class="joblog-wrap"><table class="joblog" role="table"><caption>Jobs with photos on this site.</caption><thead role="rowgroup"><tr role="row">${th}</tr></thead><tbody role="rowgroup">
${tr}
</tbody></table></div>`;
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

// News reels (round 3 #8): each post is a vertical 9:16 card like an Instagram Reel, a still photo (news.json "image" = a media.json slug) under a
// dark scrim, the date and type on top, the title and one line at the bottom, and a "View post" link out to the Instagram post. Every value escaped;
// only allowlisted https social links render (cleanNews). A post with no usable image gets a plain dark card, never an invented photo.
const ARROW_OUT = '<svg class="reel-ext" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
export function renderReels(posts, ctx, { sizes = '50vw', eagerFirst = 0, slide = false } = {}) {
  const tag = slide ? 'div' : 'li';   // the Home slider: group-role slides ("n of 8"), not list items
  const all = ctx.newsMedia || loadMedia(ctx.root, true);
  const lis = posts.map((p, i) => {
    const e = all.find((m) => m.slug === p.image);
    const ws = e ? variants(ctx.root, e) : [];
    const pic = ws.length ? picture(e.slug, ws, e.alt || '', { w: e.width || 480, h: e.height || 640, sizes, eager: i < eagerFirst }) : '';
    const fx = e ? focus(e).slice(1) : '';
    const sl = slide ? ` role="group" aria-roledescription="slide" aria-label="${i + 1} of ${posts.length}"` : '';
    return `<${tag} class="reel${pic ? '' : ' reel-ph'}" data-type="${esc(p.type)}"${sl}${fx ? ` style="${fx}"` : ''}><article><div class="reel-img">${pic}</div>`
      + `<p class="reel-top"><time datetime="${esc(p.date)}">${esc(shortDate(p.date))}</time><span class="reel-chip">${esc(NEWS_TAG[p.type])}</span></p>`
      + `<div class="reel-bot"><h3>${esc(p.title)}</h3>${p.text ? `<p>${esc(p.text)}</p>` : ''}`
      + (p.path ? `<a class="reel-link" href="/${esc(p.path)}">View post<span class="vh">: ${esc(p.title)}, ${esc(shortDate(p.date))}</span></a>`
        : `<a class="reel-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View post<span class="vh">: ${esc(p.title)} (opens in a new tab)</span>${ARROW_OUT}</a>`) + `</div></article></${tag}>`;
  });
  return lis.join('\n');
}

// [[news n=8 row]] -> the Home news slider: the newest n reels as a draggable looping slider with one dot per slide (js/reels.js wires it; without
// script it is a plain scrollable row and the dots stay hidden).
// [[news month=2026-11]] -> the reels of one month as a grid (the News page); a bare [[news n=3]] is the same grid, newest n.
export function renderNews(body, ctx) {
  const a = parseMarker(body);
  let items = [];
  try { items = JSON.parse(fs.readFileSync(path.join(ctx.root, '..', 'data', 'news.json'), 'utf8')); } catch { ctx.warn('news: data/news.json missing'); return ''; }
  const n = parseInt(a.n, 10) > 0 ? parseInt(a.n, 10) : 6;
  let posts = newsEntries(items);
  if (typeof a.month === 'string') posts = posts.filter((p) => p.date.startsWith(a.month));
  else posts = posts.slice(0, n);
  if (!posts.length) return '<p class="pg-empty">No posts to show yet.</p>';
  if (a.row) {
    const dots = posts.map((p, i) => `<button type="button" aria-label="Go to news post ${i + 1} of ${posts.length}"></button>`).join('');
    return `<div class="reels-row" data-reels><div class="reels-view" role="region" aria-roledescription="carousel" aria-label="Recent news posts" tabindex="0">`
      + `<div class="reels reels-scroll" aria-live="off">${renderReels(posts, ctx, { sizes: '(min-width: 820px) 17rem, 78vw', slide: true })}</div></div>`
      + `<div class="reels-dots" hidden>${dots}</div></div>`;
  }
  return `<ul class="reels reels-grid">${renderReels(posts, ctx, { sizes: '(min-width: 1100px) 20vw, (min-width: 820px) 25vw, 50vw', eagerFirst: a.first ? 4 : 0 })}</ul>`;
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
  return fillBuildValues(html, opts).replace(/\[\[gallery-filters\]\]/g, () => renderFilters(renderGallery(ctx), { brands: loadBrands(root), states: readJson(path.join(root, '..', 'data', 'states.json'), {}) })).replace(/\[\[gallery\]\]/g, () => renderGallery(ctx)).replace(/\[\[photo\b([^\]]*)\]\]/g, (m, body) => renderMarker(body, ctx)).replace(/\[\[slides\b([^\]]*)\]\]/g, (m, body) => renderSlides(body, ctx)).replace(/\[\[brands\b([^\]]*)\]\]/g, (m, body) => renderBrands(body, ctx))
    .replace(/\[\[tourui part=(\w+)\]\]/g, (m, part) => (ctx.tour ? staticTourUI(ctx.tour, part) : '')).replace(/\[\[tourphoto\b([^\]]*)\]\]/g, (m, body) => renderTourPhoto(body, ctx))
    .replace(/\[\[jobcards\b([^\]]*)\]\]/g, (m, body) => renderJobCards(body, ctx)).replace(/\[\[joblog\b([^\]]*)\]\]/g, (m, body) => renderJobLog(body, ctx)).replace(/\[\[examples\b([^\]]*)\]\]/g, (m, body) => renderExamples(body, ctx)).replace(/\[\[areas\]\]/g, () => renderAreas(ctx)).replace(/\[\[news\b([^\]]*)\]\]/g, (m, body) => renderNews(body, ctx));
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
