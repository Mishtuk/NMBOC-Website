// Fills [[photo ...]] markers in stamped pages (run after stamp): node tools/fill-photos.mjs [dir=public]
//   [[photo cat=buildout n=2 phase=4 ratio=4/3 model=a-4 caption="Phase 4" sizes="..." first]]
//   cat    media.json category (buildout, construction, maintenance, completed, team, facility); phase optional filter; n = nth match (default 1)
//   slug   one exact media.json slug (wins over cat/phase/n)
//   bare   only the <picture> (the page's own frame wraps it, e.g. a stage poster); no figure, no caption
//   model  building letter + phase, e.g. a-4: no matching photo -> the 3D still media/model-a-4-*.webp, captioned "3D model" (D16)
//   neither found -> an empty frame ("Photo to come"); first = first-screen photo (fetchpriority high, not lazy)
// media.json may be missing (the photo editor runs separately), an array, an object keyed by slug, or { photos: [...] }.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const WIDTHS = [480, 960, 1600];
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// non-breaking hyphen in captions, so a phase name never breaks as "ROUGH-/IN"
const nbh = (t) => String(t).replace(/(\w)-(?=\w)/g, '$1\u2011');
const slugOk = (s) => /^[\w.-]+$/.test(s);

export function loadMedia(root = ROOT) {
  let raw;
  try { raw = JSON.parse(fs.readFileSync(path.join(root, '..', 'data', 'media.json'), 'utf8')); } catch { return []; }
  const list = Array.isArray(raw) ? raw : Array.isArray(raw?.photos) ? raw.photos
    : raw && typeof raw === 'object' ? Object.entries(raw).map(([slug, v]) => ({ slug, ...v })) : [];
  return list.filter((e) => e && typeof e.slug === 'string' && slugOk(e.slug));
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

const have = (root, base) => WIDTHS.filter((w) => fs.existsSync(path.join(root, 'media', `${base}-${w}.webp`)));
// Variants worth listing for a photo: never one wider than the source (the editor copies the small original to every size).
const variants = (root, e) => {
  const all = have(root, e.slug);
  const ok = all.filter((w) => !(e.width > 0) || w <= e.width);
  return ok.length ? ok : all.slice(0, 1);
};
const srcset = (base, ws) => ws.map((w) => `/media/${base}-${w}.webp ${w}w`).join(', ');

function picture(base, ws, alt, { w, h, sizes, first }) {
  if (!ws.length) return '';
  const mid = ws.includes(960) ? 960 : ws[ws.length - 1];
  return `<picture><source type="image/webp" srcset="${srcset(base, ws)}" sizes="${esc(sizes)}">`
    + `<img src="/media/${base}-${mid}.webp" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async"${first ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;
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
const CAT_LABEL = { completed: 'Completed', buildout: 'Build-out', construction: 'Construction', maintenance: 'Maintenance', facility: 'Facility', team: 'Team' };
const CAT_ORDER = Object.keys(CAT_LABEL);
export function renderGallery({ root, media, tour }) {
  const sizes = '(min-width: 1100px) 25vw, (min-width: 640px) 33vw, 50vw';
  const rank = (e) => (CAT_ORDER.includes(e.category) ? CAT_ORDER.indexOf(e.category) : CAT_ORDER.length);
  const list = media.filter((e) => have(root, e.slug).length).map((e, i) => ({ e, i })).sort((a, b) => rank(a.e) - rank(b.e) || a.i - b.i).map((x) => x.e);
  return list.map((e, i) => {
    const ws = variants(root, e);
    const ph = Number(e.phase) >= 1 ? Number(e.phase) : 0;
    const name = ph ? tour?.phases?.[ph - 1]?.short : '';
    const capHtml = ph ? `${esc(`Phase ${ph}`)}${name ? `<span class="cap-name">${esc(nbh(` · ${name}`))}</span>` : ''}` : esc(nbh(CAT_LABEL[e.category] || "Project"));
    const w = e.width > 0 ? e.width : 960, h = e.height > 0 ? e.height : 720;
    const pic = picture(e.slug, ws, e.alt || '', { w, h, sizes, first: i === 0 });
    return `<li data-cat="${esc(e.category || '')}"><figure class="fig"><a class="thumb" href="/media/${e.slug}-${ws[ws.length - 1]}.webp"><div class="frame" style="--ratio:1/1${focus(e)}">${pic}</div></a><figcaption><span class="tag">${capHtml}</span></figcaption></figure></li>`;
  }).join('\n');
}

export function fillPhotos(html, opts = {}) {
  const root = opts.root || ROOT;
  const ctx = { root, media: opts.media || loadMedia(root), tour: opts.tour ?? readTour(root) };
  return html.replace(/\[\[gallery\]\]/g, () => renderGallery(ctx)).replace(/\[\[photo\b([^\]]*)\]\]/g, (m, body) => renderMarker(body, ctx));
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
