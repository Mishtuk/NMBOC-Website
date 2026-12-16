// Search pages generated from data (refine-2 section 9): one page per job (/projects/<slug>.html), state pages
// (/where-we-build/<state>.html, 2+ jobs only) and news.html. Facts come only from data/job-meta.json, data/states.json,
// data/news.json (all sourced from docs/research) and public/data/{jobs,photos,tour}.json. Every string is escaped.
// build.mjs calls generate({ stamp }); tools/seo.mjs calls buildModels() to learn each generated page's head and sitemap data.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc, urlOf, readData, DEFAULT_OG_IMAGE, NEWS_TAG, newsEntries, shortDate, slugify, sourceOf, ownImage } from './seo-lib.mjs';
import { gridLead } from '../public/js/projects-core.js';
import { brandTile, loadMedia, variants, newsCard, isGraphic, jobCard, renderSlides, NEWS_KIND, NEWS_PAGE_SIZES } from './fill-photos.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const PUBLIC = path.resolve(here, '..', 'public');
const WORK = path.resolve(here, '..', '..', '.work', 'gen-pages');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthName = (ym) => { const [y, m] = String(ym).split('-'); return `${MONTHS[+m - 1]} ${y}`; };
const stateOf = (town) => (String(town).match(/,\s*([A-Z]{2})$/) || [])[1] || '';
const townOf = (town) => String(town).replace(/,\s*[A-Z]{2}$/, '');
const readPublic = (name) => JSON.parse(fs.readFileSync(path.join(PUBLIC, 'data', name), 'utf8'));

/** Largest webp variant that exists on disk, with its real pixel size. */
function bigVariant(photo, root = PUBLIC) {
  const ws = (photo.w || []).filter((w) => fs.existsSync(path.join(root, 'media', `${photo.slug}-${w}.webp`))).sort((a, b) => a - b);
  if (!ws.length) return null;
  const w = ws[ws.length - 1], srcW = photo.width || w, srcH = photo.height || Math.round(w * 0.75);
  const width = Math.min(w, srcW);
  return { path: `/media/${photo.slug}-${w}.webp`, width, height: Math.round(width * srcH / srcW), alt: photo.alt || '', ws };
}

const SEP = '<span class="sep" aria-hidden="true">·</span>';
const phaseWord = (n, phases) => `Phase ${n}${phases[n - 1]?.short ? ` ${SEP} ${esc(phases[n - 1].short)}` : ''}`;

/** Job / state / news models. Pure data in, plain objects out. */
/** Gallery photos that show a brand's store (photos.json `brand`), finished first. */
export const brandExtras = (photos, slug) => photos.filter((p) => p.brand === slug && !p.job).sort((a, b) => b.phase - a.phase);
export function buildModels({ jobs = readPublic('jobs.json'), photos = readPublic('photos.json'), tour = readPublic('tour.json'), brands = readPublic('brands.json'), meta = readData('job-meta.json'), states = readData('states.json'), news = readData('news.json'), root = PUBLIC } = {}) {
  const byPhoto = new Map(photos.map((p) => [p.slug, p]));
  const used = new Set();
  const jobModels = [];
  for (const j of jobs) {
    const m = meta[j.id];
    if (!m || !m.month || !m.quote || !/^https:\/\/www\.instagram\.com\/nmboc_\/p\/[\w-]+\/$/.test(m.post || '')) continue;   // no CONFIRMED source row: no page
    const town = townOf(j.town), st = stateOf(j.town);
    let slug = m.brand ? slugify(`${m.brand}-${town}-${st}`) : slugify(j.id);
    if (used.has(slug)) slug = slugify(j.id);
    if (used.has(slug)) throw new Error(`duplicate job page slug ${slug}`);
    used.add(slug);
    const list = (j.photos || []).map((x) => ({ ...(byPhoto.get(x.slug) || {}), slug: x.slug, phase: Number(x.phase) || 0 }))
      .filter((p) => bigVariant(p, root)).sort((a, b) => a.phase - b.phase);
    if (!list.length) continue;
    // Project type only where a caption states it (recent-work-2.md): never inferred, never the 3D building name ("Anchor store", "Pad building").
    const kindName = m.kind ? m.kind[0].toUpperCase() + m.kind.slice(1) : '';
    const name = m.brand ? `${m.brand}, ${town}, ${st}` : `${kindName || 'Retail project'}, ${town}, ${st}`;
    const lead = m.brand ? `${m.brand} store project` : (kindName || 'Retail project');
    const title = `${lead}, ${town}, ${st} | NMBOC`;
    const desc = `${name}: ${list.length} ${list.length === 1 ? 'photo' : 'photos'} from our project posts, by NMBOC, a family-owned retail contractor in Ivyland, PA, for national brands.`;
    // og:image and JSON-LD follow jobs.json order, so a photo added later can be listed after the page's existing lead
    const images = (j.photos || []).map((x) => list.find((p) => p.slug === x.slug)).filter(Boolean).map((p) => bigVariant(p, root));
    jobModels.push({
      kind: 'job', projectKind: m.kind || '', status: m.status || '', startPost: m.startPost || null, startQuote: m.startQuote || null, scope: m.scope || null, id: j.id, coverSlug: j.cover || null, slug, path: `projects/${slug}.html`, name, brand: m.brand || null, client: m.client || null, brandSlug: m.brandSlug || null, town, state: st, storeType: j.storeType,
      building: j.building, model: j.model || null, month: m.month, post: m.post, quote: m.quote, title, desc, photos: list, images,
      ogImage: images[0].path, lastmodFiles: ['data/job-meta.json', 'public/data/jobs.json'],
      trail: [{ name: 'Home', path: '' }, { name: 'Projects', path: 'projects.html' }, { name: name }],
    });
  }
  const stateModels = [];
  const intros = new Set();
  for (const [key, s] of Object.entries(states)) {
    if (key.startsWith('_')) continue;
    const abbr = key.toUpperCase();
    const mine = jobModels.filter((j) => j.state === abbr);
    if (mine.length < 2) continue;   // doorway-page rule: 2+ real jobs only
    if (!s.intro || intros.has(s.intro)) throw new Error(`states.json: ${key} needs its own intro`);
    if (s.intro.length > 155) throw new Error(`states.json: ${key} intro is over 155 characters`);
    intros.add(s.intro);
    for (const o of jobModels) if (o.state !== abbr && s.intro.includes(o.town) && !mine.some((j) => j.town === o.town)) throw new Error(`states.json: ${key} intro names ${o.town}, which is not one of its jobs`);
    const slug = slugify(s.name);
    stateModels.push({
      kind: 'state', abbr, name: s.name, intro: s.intro, slug, path: `where-we-build/${slug}.html`, jobs: mine,
      title: `Retail construction projects in ${s.name} | NMBOC`, desc: s.intro, ogImage: mine[0].ogImage,
      lastmodFiles: ['data/states.json', 'data/job-meta.json'],
      trail: [{ name: 'Home', path: '' }, { name: 'Where we build', path: 'about.html' }, { name: s.name }],
    });
  }
  // Brand program pages (refine-2 6.4): only brands with at least one CONFIRMED job. Every value is computed from the job models and brands.json.
  const brandModels = [];
  for (const b of brands) {
    const mine = jobModels.filter((j) => j.brandSlug === b.slug).sort((x, y) => y.month.localeCompare(x.month) || x.name.localeCompare(y.name));
    if (!mine.length) continue;
    const states = [...new Set(mine.map((j) => j.state))].sort();
    const towns = [...new Set(mine.map((j) => `${j.town}, ${j.state}`))];
    const jobsWord = `${mine.length} retail ${mine.length === 1 ? 'job' : 'jobs'}`;
    const long = `Our work for ${b.name}: ${jobsWord} in ${states.join(', ')} | NMBOC`;
    const title = long.length <= 60 ? long : `Our work for ${b.name}: ${jobsWord} | NMBOC`;
    const shown = towns.slice(0, 3), more = towns.length - shown.length;
    const list = townList(shown, more);
    const desc = `Photos and dates from NMBOC's ${b.name} ${mine.length === 1 ? 'job' : 'jobs'} in ${list}, from our own project posts.`;
    brandModels.push({
      kind: 'brand', slug: b.slug, name: b.name, brand: b, path: `brands/${b.slug}.html`, jobs: mine, extras: brandExtras(photos, b.slug), states, towns, title, desc,
      ogImage: mine[0].ogImage, lastmodFiles: ['data/job-meta.json', 'public/data/brands.json'],
      trail: [{ name: 'Home', path: '' }, { name: 'Projects', path: 'projects.html' }, { name: b.name }],
    });
  }
  const newsModel = {
    kind: 'news', path: 'news.html', title: 'News: projects, events and team updates | NMBOC',
    desc: 'Project updates, trade shows and team news from NMBOC in Ivyland, PA.', items: news, ogImage: DEFAULT_OG_IMAGE,
    lastmodFiles: ['data/news.json'], trail: [{ name: 'Home', path: '' }, { name: 'News' }],
  };
  const newsItems = newsItemModels(news, jobModels, root);
  return { photos, jobs: jobModels, states: stateModels, brands: brandModels, news: newsModel, newsItems, tour, all: [...jobModels, ...stateModels, ...brandModels, newsModel, ...newsItems] };
}

/** One page per news post (/news/<slug>.html): unique title (newsEntries), the post's OWN picture or none (r9 H1), the job when the post is about one. */
export function newsItemModels(news, jobModels, root = PUBLIC) {
  const media = loadMedia(root, true), rows = newsEntries(news);
  return rows.map((n, i) => {
    const e = ownImage(n, media), ws = e ? variants(root, e) : [];
    const photo = ws.length ? { slug: e.slug, w: ws, width: e.width, height: e.height, alt: e.alt || '', square: isGraphic(e), fx: e.focal ? e.focal.x * 100 : 50, fy: e.focal ? e.focal.y * 100 : 50 } : null;
    const big = photo && bigVariant(photo, root);
    const job = n.job ? jobModels.find((j) => j.id === n.job) || null : null;
    const src = sourceOf(n.url), ref = (x) => (x ? { path: x.path, title: x.pageTitle } : null);
    const mine = (x) => (n.job && x.job === n.job ? 0 : 1), near = (x) => Math.abs(Date.parse(x.date) - Date.parse(n.date));
    const base = `${n.text} From NMBOC's ${src} post of ${shortDate(n.date)}.`, desc = base.length + 52 <= 155 ? `${base} NMBOC builds retail stores from Ivyland, PA.` : base;
    return {
      kind: 'newsitem', see: n.see || null, id: n.slug, slug: n.slug, path: n.path, name: n.pageTitle, pageTitle: n.pageTitle, date: n.date, type: n.type, text: n.text, url: n.url, source: src, job, photo, image: big,
      newer: ref(rows[i - 1]), older: ref(rows[i + 1]), same: rows.filter((x) => x !== n && x.type === n.type).sort((a, b) => mine(a) - mine(b) || near(a) - near(b)).slice(0, 5).map(ref), title: `${n.pageTitle} | NMBOC`, desc,
      ogImage: big ? big.path : DEFAULT_OG_IMAGE, images: big ? [big] : [], lastmodFiles: ['data/news.json'],
      trail: [{ name: 'Home', path: '' }, { name: 'News', path: 'news.html' }, { name: n.pageTitle }],
    };
  });
}

// ---------- rendering (page SOURCE for the kit's stamp: header and footer markers, title/desc/path fields) ----------
const field = (v) => String(v).replace(/-->|{{|}}/g, '');
const head = (m) => `<!doctype html>
<html lang="en" data-tier="flagship">
<head>{{> head}}<link rel="stylesheet" href="/css/seo-pages.css"></head>
<body class="sp">
<!--@ title: ${field(m.title)} -->
<!--@ desc: ${field(m.desc)} -->
<!--@ path: ${field(m.path)} -->
<!-- header -->
<main id="main">
`;
const foot = `</main>
<!-- footer -->
</body>
</html>
`;
const crumbs = (trail) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map((t, i) =>
  i < trail.length - 1 ? `<li><a href="/${esc(t.path)}">${esc(t.name)}</a></li>` : `<li aria-current="page">${esc(t.name)}</li>`).join('')}</ol></nav>`;
const nextPair = `<nav class="wrap next-pair tight" aria-label="Next steps">
<h2>Where to next?</h2>
<p class="actions"><a class="btn" href="/request-a-bid.html">Request a bid</a><a class="btn btn-2" href="/request-service.html">Request service</a></p>
</nav>`;
const ext = (href, text, about = '') => `<a class="arrow-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)}<span class="vh">${about ? `: ${esc(about)}` : ''} (opens in a new tab)</span></a>`;
/** "A, MD" / "A, MD and B, MD" / "A, MD; B, MD and C, MD"; extra towns end as "and N more". */
const townList = (t, more = 0) => { const a = more > 0 ? [...t, `${more} more`] : t; return a.length < 3 ? a.join(' and ') : a.slice(0, -1).join('; ') + ' and ' + a[a.length - 1]; };
/** A quote cut mid-sentence starts lowercase: show the cut with an ellipsis. */
const q = (s) => /^[a-z]/.test(s) ? `…${s}` : s;
const jobLine = (j) => [j.projectKind && j.projectKind[0].toUpperCase() + j.projectKind.slice(1), `${j.town}, ${j.state}`, monthName(j.month)].filter(Boolean).map((t) => `<span class="nobr">${esc(t)}</span>`).join(' · ');

function pic(p, sizes, alt, { eager = false, big = false } = {}) {
  const ws = (p.w || []).filter((w) => fs.existsSync(path.join(PUBLIC, 'media', `${p.slug}-${w}.webp`))).sort((a, b) => a - b);
  const mid = big ? ws[ws.length - 1] : ws.includes(960) ? 960 : ws[ws.length - 1];
  const w = Math.min(mid, p.width || mid), h = Math.round(w * (p.height || w * 0.75) / (p.width || w));
  return `<picture><source type="image/webp" srcset="${ws.map((x) => `/media/${esc(p.slug)}-${x}.webp ${x}w`).join(', ')}" sizes="${esc(sizes)}"><img src="/media/${esc(p.slug)}-${mid}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" fetchpriority="low"'} decoding="async"></picture>`;
}
const focus = (p) => (+(p.fx ?? 50) === 50 && +(p.fy ?? 50) === 50 ? '' : `--fx:${p.fx ?? 50}%;--fy:${p.fy ?? 50}%`);   // the centre is the CSS default: not written
const focusAttr = (p) => (focus(p) ? ` style="${focus(p)}"` : '');
/** Round 3 B-R2: page head as a P2 pair, text cols 1-7 and the job's best photo (eager, bleeding right) in cols 8-12. */
const HERO = '(min-width: 1100px) 45vw, (min-width: 820px) 50vw, 100vw';
// The head photo cycles (owner 2026-12-12): each job's cover first, then the jobs' other photos, latest phase first, up to 5; only these jobs'
// own photos and never a noLead one (another company's name). Fewer than 2: the one cover, still.
let headMedia;
const headSlides = (jobs, label, p, avoid, pick) => {
  const media = headMedia ||= loadMedia(PUBLIC), known = new Set(media.map((e) => e.slug));
  const list = (pick || [...new Set([p, ...jobs.map(cover), ...jobs.flatMap((j) => [...j.photos].sort((a, b) => b.phase - a.phase))])].filter(Boolean).map((x) => x.slug))
    .filter((x) => !NO_LEAD.has(x) && known.has(x) && !avoid.has(x)).slice(0, 5);
  if (list.length < 2 || list[0] !== p.slug) return '';
  return renderSlides(`slugs="${list.join(',')}" bare first ratio=4/3 sizes="${HERO}" label="Photos: ${label.replace(/"/g, '')}"`, { root: PUBLIC, media, tour: null, warn: () => {} });
};
// State pages: pick = the head's slugs (STATE_HEAD), avoid = slugs a card on the same page shows, never repeated in the head.
const splitHead = (text, jobs, label, vt = '', p = cover(jobs[0]), avoid = new Set(), pick = null) => { return `<div class="wrap g12 offset offset--r offset--wide sp-head sp-hero sig">
<div class="offset-text">
${text}
</div>
<div class="offset-fig"><div class="frame" style="--ratio:4/3${focus(p) && `;${focus(p)}`}${vt ? `;view-transition-name:p-${esc(vt)}` : ''}">${headSlides(jobs, label, p, avoid, pick) || pic(p, HERO, p.alt, { eager: true, big: true })}</div></div>
</div>`; };
/** Four-up gallery, no short last row: 5 = first photo 2x2, 6 = photos 1 and 4 two wide, 7 = first two wide, 9 = first 2x2 (n % 4). Fewer than 4 photos fill the row. */
export const lead = (i, n) => { const c = gridLead(i, n); return c ? ` ${c}` : ''; };
const nob = (t) => `<span class="nobr">${esc(t)}</span>`;
/** Every photo is named: "Brand · Town, ST · Phase n" (round 3 S-R6). */
const photoCap = (j, p) => (p.phase ? `Phase ${p.phase}` : '');   // the page or heading already names the job; repeating it per photo trips the kit's repeated-list-text check
const gallery = (j, list) => `<ul class="sp-grid sp-gal" style="--c:${list.length < 2 ? 2 : Math.min(list.length, 4)}">
${list.map((p, i) => `<li class="${lead(i, list.length).trim()}"><figure class="fig"><button type="button" class="photo-open" data-slug="${esc(p.slug)}"${focusAttr(p)} aria-label="Open photo: ${esc(p.alt)}">${pic(p, GRID, p.alt)}</button>${photoCap(j, p) ? `<figcaption>${photoCap(j, p)}</figcaption>` : ''}</figure></li>`).join('\n')}
</ul>`;
const extraGallery = (list, name) => gallery({ brand: name }, list);
/** r8 G12 job page: every photo in phase order, no lead tile. First photo of a phase: id="ph-N", caption "05 Fixtures and storefront"; the rest "Phase 5". */
const two = (n) => String(n).padStart(2, '0');
export const phaseGallery = (list, phases) => `<ul class="sp-grid sp-gal sp-ph" style="--c:${list.length < 2 ? 2 : Math.min(list.length, 4)}">
${list.map((p, i) => { const first = p.phase && list.findIndex((x) => x.phase === p.phase) === i;
  const cap = !p.phase ? '' : first ? `<figcaption class="ph-first"><span class="num">${two(p.phase)}</span> ${esc(phases[p.phase - 1]?.title || `Phase ${p.phase}`)}</figcaption>` : `<figcaption>Phase ${p.phase}</figcaption>`;
  return `<li${first ? ` id="ph-${p.phase}"` : ''}><figure class="fig"><button type="button" class="photo-open" data-slug="${esc(p.slug)}"${focusAttr(p)} aria-label="Open photo: ${esc(p.alt)}">${pic(p, GRID, p.alt)}</button>${cap}</figure></li>`; }).join('\n')}
</ul>`;
/** The rail: seven rows; a row with photos is a link to its first photo, a row without is plain text "no photos posted" (contract: r9 log A2). */
export const phaseIndex = (list, phases) => `<nav class="sp-idx" aria-label="Photos by build phase"><ol class="plx">
${[1, 2, 3, 4, 5, 6, 7].map((n) => { const c = list.filter((p) => p.phase === n).length, nm = esc(phases[n - 1]?.title || `Phase ${n}`).replace(/\brough-in\b/, '<span class="nobr">rough-in</span>');   // r9 R8: never "rough- / in"
  const inner = `<i></i><span class="num">${n}</span><span class="nm">${nm}</span><span class="ct">${c ? `${c} photo${c === 1 ? '' : 's'}` : 'no photos posted'}</span>`;
  return c ? `<li><a href="#ph-${n}">${inner}</a></li>` : `<li><span class="off">${inner}</span></li>`; }).join('\n')}
</ol><p class="plx-say">Sorted by build phase, as read from each photo.</p></nav>`;
/** Round 3 N-R1: before / after slider, only for a job with both a phase 1 and a phase 6 photo. The top photo is clipped by --pos, which the range input sets (js/site.js). */
export const beforeAfter = (j) => {
  const b = j.photos.find((p) => p.phase === 1), a = [...j.photos].reverse().find((p) => p.phase === 6);
  if (!b || !a) return '';
  return `<section class="sec" aria-labelledby="sp-ba">
<div class="wrap">
<h2 id="sp-ba">Before and after</h2>
<div class="ba" style="--pos:50%">
<div class="ba-fig frame" style="--ratio:4/3">${pic(a, HERO, a.alt)}<div class="ba-top">${pic(b, HERO, b.alt)}</div><span class="ba-l ba-l1">Before</span><span class="ba-l ba-l2">Opening day</span></div>
<label class="ba-ctl"><span class="vh">Move to compare before and opening day</span><input type="range" min="0" max="100" step="5" value="50"></label>
</div>
</div>
</section>
`;
};
const NO_LEAD = new Set(readData('photo-flags.json').noLead);
const cover = (j) => j.photos.find((p) => p.slug === j.coverSlug) || [...j.photos].sort((a, b) => (NO_LEAD.has(a.slug) - NO_LEAD.has(b.slug)) || b.phase - a.phase)[0];
const GRID = '(min-width: 1100px) 22rem, (min-width: 640px) 33vw, 50vw';

/** r9 R10: related jobs as the shared job card (jobCard(), as on Home, Tour and Projects): cover, date and status, title as the link, phase line.
 *  .jobwall layout (seo-pages.css): 3 across at 1100, 2 from 640, compact rows below. */
const RELATED_SIZES = '(min-width: 1100px) 395px, (min-width: 640px) 46vw, 96px';
const cardCtx = (all) => all._cardCtx ||= { rows: jobLogData(all).rows, root: all.root || PUBLIC, by: new Map(loadMedia(all.root || PUBLIC).map((e) => [e.slug, e])), jobs: readPublic('jobs.json') };
// Q3b: data/card-plan.json (solver table, V:/Temp/claude-code/q3b/solve.py): the 3 related jobs of a job page and the photo of each flexible card, so no photo sits on many pages.
// A missing or invalid entry falls back to today's rule, so a new job or post never breaks the build.
export const CARD_PLAN = readData('card-plan.json');
export const jobCardList = (list, all, avoid = '', page = '') => {   // avoid: photo(s) the page head already shows (jobCard picks the job's next photo)
  const c = cardCtx(all);
  const lis = list.map((j) => { const r = c.rows.find((x) => x.id === j.id); return r ? jobCard(r, { root: c.root, by: c.by, jobs: c.jobs, sizes: RELATED_SIZES, box: 3 / 2, avoid, photo: CARD_PLAN.cards?.[page]?.[j.id] }) : ''; })
    .filter(Boolean).map((h) => h.replace('<time ', '<time class="status" ').replace('<span><b>', '<span class="status"><b>'));   // shared values (kit check-site list rule), as on the Projects wall
  return lis.length ? `<ul class="jobcards jobwall">${lis.join('\n')}</ul>` : '';
};

/** Compact facts block for a job page. Only facts the data states; an unknown one is left out, never guessed. */
export const jobFacts = (j) => {   // r8 G12: Store, Town, Stage. The date is in the line above the title; the photo count is in the rail.
  const rows = [['Store', j.brand], ['Town', j.town && j.state ? `${j.town}, ${j.state}` : ''], ['Stage when posted', j.status]].filter(([, v]) => v);
  return rows.length ? `<dl class="facts job-facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd class="word">${esc(v)}</dd></div>`).join('')}</dl>` : '';
};

/** Service page a job belongs to, by its work kind; retail build-outs when the kind says nothing else. */
export const serviceFor = (j) => /facility|maint|repair/i.test(j.projectKind || '') ? { path: 'facility-maintenance.html', name: 'Facility maintenance' }
  : /commercial|office|warehouse/i.test(j.projectKind || '') ? { path: 'commercial-construction.html', name: 'Ground-up retail' } : { path: 'retail-build-outs.html', name: 'Retail build-outs' };
/** Up to 3 other jobs: same brand first, then same state, then same stage, then the rest. Never the job itself, no duplicates. */
const tiered = (j, jobs) => {
  const others = jobs.filter((x) => x.id !== j.id);
  return [...others.filter((x) => j.brand && x.brand === j.brand), ...others.filter((x) => x.state === j.state), ...others.filter((x) => j.status && x.status === j.status), ...others]
    .filter((x, i, a) => a.indexOf(x) === i);
};
export const relatedJobs = (j, jobs) => tiered(j, jobs).slice(0, 3);
/** Q3b: the card plan's 3 jobs, in relatedJobs' tier order; today's 3 when the entry is missing or not 3 distinct other jobs. */
export const plannedRelated = (j, jobs) => {
  const order = tiered(j, jobs), ids = CARD_PLAN.related?.[j.path];
  const pick = Array.isArray(ids) && new Set(ids).size === 3 ? ids.map((id) => order.find((x) => x.id === id)) : [];
  return pick.length === 3 && pick.every(Boolean) ? pick.sort((a, b) => order.indexOf(a) - order.indexOf(b)) : relatedJobs(j, jobs);
};

export function renderJobPage(j, all) {
  const sections = `<section class="sec" aria-labelledby="sp-photos">
<div class="wrap sp-rail">
<h2 id="sp-photos">Photos<span class="vh"> from ${esc(j.name)}</span></h2>
${phaseIndex(j.photos, all.tour?.phases || [])}
${phaseGallery(j.photos, all.tour?.phases || [])}
</div>
</section>`;
  const lastPhase = Math.max(...j.photos.map((p) => p.phase), 1);
  const more = plannedRelated(j, all.jobs), svc = serviceFor(j);
  const st = all.states.find((s) => s.abbr === j.state);
  const own = j.model;   // Sunnyside, Ocean City, Staten Island: the job's own as-built model (no phases), not the typical store
  const posts = (all.newsItems || []).filter((n) => n.job?.id === j.id).sort((a, b) => b.date.localeCompare(a.date));
  const mb = `model-${String(own || j.building).toLowerCase()}-6`;
  const still = { slug: mb, w: [480, 960, 1600], width: 1600, height: 1200, alt: own ? '3D model of this job, built from our job photos' : `3D model of a typical ${String(j.storeType || 'store').toLowerCase()} at opening day` };
  return `${head(j)}${splitHead(`${crumbs(j.trail)}
<p class="label">${jobLine(j)}</p>
<h1>${esc(j.name)}</h1>
${jobFacts(j)}
${j.scope ? `<p>${esc(j.scope)}</p>` : ''}
${wordCount(j.quote) < 4 ? `<p>${ext(j.post, 'From our post', j.name)}</p>` : `<blockquote class="sp-quote"><p>${esc(`“${q(j.quote)}”`)}</p><p>${ext(j.post, 'From our post', j.name)}</p></blockquote>`}${j.startPost ? `
<blockquote class="sp-quote"><p>${esc(`“${q(j.startQuote)}”`)}</p><p>${ext(j.startPost, 'From our start-of-job post', j.name)}</p></blockquote>` : ''}${posts.length > 1 ? `
<p class="label">Posts about this job</p><ul class="ni-pn">
${posts.map((n) => `<li><time datetime="${esc(n.date)}">${esc(shortDate(n.date))}</time> <a class="arrow-link" href="/${esc(n.path)}">${esc(n.pageTitle)}</a></li>`).join('\n')}
</ul>` : ''}`, [j], j.name, j.slug)}
${beforeAfter(j)}${sections}
<section class="sec" aria-labelledby="sp-3d">
<div class="wrap sp-3d">
<h2 id="sp-3d">In 3D<span class="vh">${own ? ` view of ${esc(j.name)}` : ` view of a typical store, on the page for ${esc(j.name)}`}</span></h2>
<p class="sec-lede">${own ? 'See this store in 3D.' : 'Walk a 3D store from empty site to opening day.'}</p>
<figure class="sp-3d-fig"><div class="frame" style="--ratio:4/3">${pic(still, '(min-width: 820px) 30rem, 100vw', still.alt)}</div><figcaption>${own ? 'This job in 3D, modelled from our job photos; sizes are estimates.' : `A typical ${esc(String(j.storeType || 'store').toLowerCase())} in 3D, not this building.`}</figcaption></figure>
<p class="sp-3d-go"><a class="arrow-link" href="/tour.html?building=${esc(own || j.building)}${own ? '' : `&amp;phase=${lastPhase}`}">Open the virtual tour</a></p>
</div>
</section>
<section class="sec tint" aria-labelledby="sp-more">
<div class="wrap">
<h2 id="sp-more">Related work<span class="vh"> to ${esc(j.name)}</span></h2>
${jobCardList(more, all, new Set(j.photos.map((p) => p.slug)), j.path)}
<p class="sp-links"><a class="arrow-link" href="/${esc(svc.path)}">${esc(svc.name)}</a> <a class="arrow-link" href="/projects.html">All projects</a>${st ? ` <a class="arrow-link" href="/${esc(st.path)}">More work in ${esc(st.name)}</a>` : ''}</p>
</div>
</section>
${nextPair}
${foot}`;
}

/** r9 R7 (H13) jobs table: the link, Stage when posted, Posted, Photos (data-l names the column on phones, where rows stack). */
const jobsTable = (list, first, link) => `<div class="sp-table-wrap"><table class="sp-table">
<thead><tr><th scope="col">${first}</th><th scope="col">Stage when posted</th><th scope="col">Posted</th><th scope="col">Photos</th></tr></thead>
<tbody>
${list.map((j) => `<tr><th scope="row"><a href="/${esc(j.path)}">${link(j)}</a></th><td class="status" data-l="Stage when posted">${esc(j.status || '')}</td><td class="status" data-l="Posted">${esc(monthName(j.month))}</td><td data-l="Photos">${j.photos.length}</td></tr>`).join('\n')}
</tbody></table></div>`;

// Q3 PS2: state head slides, none on the page's cards. Slide 1 (LCP) no heavier than the old head at any rung (960 KB: NY 80.0 vs 92.1,
// MD 82.6 vs 141.0, NJ 40.2 vs 72.6; PA keeps Sierra p6-1, every other PA photo is heavier). Slides 2+ come from the curated pool
// (docs/review/q3/curate.md C1) and are no heavier, at every rung the srcset lists, than the old slide in the same place; fewer slides
// where none fit or the page's head + card bytes would rise (NY: Buffalo p4-3 fits slide 4 but lifts the 1280 total). PA: no curated photo
// off the cards is as light as old slide 2, so its head is the still p6-1 and Sierra's card shows its next photo. seo.test checks the bytes.
const STATE_HEAD = {
  'new-york': ['job-anchor-sunnyside-ny-p5-7', 'job-anchor-cheektowaga-ny-p6-6', 'brand-fivebelow-staten-island-shell'],
  maryland: ['job-anchor-columbia-md-p1-5', 'brand-fivebelow-gaithersburg-polished', 'brand-fivebelow-gaithersburg-grind', 'job-anchor-montgomery-village-md-p6-4'],
  'new-jersey': ['job-anchor-somers-point-nj-p2-4', 'job-anchor-somers-point-nj-p1-1'],
  pennsylvania: ['job-anchor-bridgeville-pa-p6-1'],
};
export function renderStatePage(s, all) {
  const sorted = [...s.jobs].sort((a, b) => b.month.localeCompare(a.month));
  const pick = STATE_HEAD[path.basename(s.path, '.html')];
  const hp = sorted.flatMap((j) => j.photos).find((x) => x.slug === pick?.[0]) || cover(sorted[0]);
  const cards = jobCardList(sorted, all, new Set([hp.slug, ...(pick || [])]), s.path);
  const onCards = new Set([...cards.matchAll(/<img [^>]*src="\/media\/([a-z0-9-]+)-\d+\.webp"/g)].map((m) => m[1]));
  const towns = new Set(sorted.map((j) => j.town));
  const since = Math.min(...sorted.map((j) => +j.month.slice(0, 4)));
  return `${head(s)}${splitHead(`${crumbs(s.trail)}
<p class="label">Where we build</p>
<h1>Retail construction in ${esc(s.name)}</h1>
<p class="lede">${esc(s.intro)}</p>
<dl class="facts">
<div><dt>Jobs on this site</dt><dd>${sorted.length}</dd></div>
<div><dt>Towns</dt><dd>${towns.size}</dd></div>
<div><dt>Posted</dt><dd class="word">Since ${since}</dd></div>
</dl>`, sorted, s.name, '', hp, onCards, pick)}
<section class="sec" aria-labelledby="st-log">
<div class="wrap">
<h2 id="st-log">Jobs in ${esc(s.name)}</h2>
${jobsTable(sorted, 'Job', (j) => esc(j.name))}
<p>Jobs with photos on this site, not a full count. We work nationwide, with crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware.</p>
</div>
</section>
<section class="sec tint" aria-labelledby="st-photos">
<div class="wrap">
<h2 id="st-photos">Photos from ${esc(s.name)}</h2>
${cards}
<p class="sp-links"><a class="arrow-link" href="/about.html#where-h">All states</a>${all.states.filter((x) => x !== s).map((x) => ` <a class="arrow-link" href="/${esc(x.path)}">${esc(x.name)}</a>`).join('')}</p>
</div>
</section>
${nextPair}
${foot}`;
}

/** brand-work.json: per brand with a page, its confirmed jobs (newest first, cover photo first). Read by fill-photos (tile = link) and brand-viewer.js. */
export function brandWork(models) {
  const out = {};
  for (const b of models.brands) {
    out[b.slug] = {
      page: `/${b.path}`,
      jobs: b.jobs.map((j) => ({ id: j.id, name: j.name, path: `/${j.path}`, month: j.month, finished: /^(Open|Complete)$/.test(j.status || ''), photos: [cover(j), ...j.photos.filter((p) => p !== cover(j))].map((p) => p.slug) })),
    };
  }
  // gallery photos of a brand's store (finished first); a brand with no job page still gets an entry so the viewer shows them
  for (const slug of new Set((models.photos || []).map((p) => p.brand).filter(Boolean))) {
    const extras = brandExtras(models.photos, slug).map((p) => p.slug);
    if (extras.length) (out[slug] ||= { page: null, jobs: [] }).extras = extras;
  }
  return out;
}
export function writeBrandWork(models = buildModels(), out = PUBLIC) {
  fs.mkdirSync(path.join(out, 'data'), { recursive: true });
  fs.writeFileSync(path.join(out, 'data', 'brand-work.json'), JSON.stringify(brandWork(models), null, 1) + '\n');
}

/** public/data/joblog.json: the Job log rows (7.7) newest first, plus job id -> page path for the Home news cards. fill-photos reads it. */
export function jobLogData(models = buildModels()) {
  const rows = [...models.jobs].sort((a, b) => b.month.localeCompare(a.month)).map((j) => {
    const bm = j.brandSlug && models.brands.find((b) => b.slug === j.brandSlug);
    return { id: j.id, month: j.month, client: j.brand || j.client || 'Not named', clientPage: bm ? bm.path : null, town: j.town, state: j.state,
      phases: j.photos.map((p) => p.phase), status: j.status || '', path: j.path, name: j.name, brand: j.brand || '', service: serviceFor(j).path };
  });
  // About "Where we build" (7.3 row 6): jobs on this site per state, most first then by name; the state page link only where one exists
  const by = new Map();
  for (const j of models.jobs) { const a = by.get(j.state) || { abbr: j.state, count: 0, towns: [] }; a.count++; if (!a.towns.includes(j.town)) a.towns.push(j.town); by.set(j.state, a); }
  const areas = [...by.values()].map((a) => ({ ...a, name: models.states.find((s) => s.abbr === a.abbr)?.name || '', path: models.states.find((s) => s.abbr === a.abbr)?.path || null }))
    .sort((a, b) => b.count - a.count || a.abbr.localeCompare(b.abbr));
  return { rows, areas, pages: Object.fromEntries(models.jobs.map((j) => [j.id, j.path])) };
}
export function writeJobLog(models = buildModels(), out = PUBLIC) {
  fs.mkdirSync(path.join(out, 'data'), { recursive: true });
  fs.writeFileSync(path.join(out, 'data', 'joblog.json'), JSON.stringify(jobLogData(models), null, 1) + '\n');
}

const wordCount = (s) => String(s).trim().split(/\s+/).length;

export function renderBrandPage(b, all) {
  const br = b.brand, jobs = b.jobs;
  const quotes = jobs.filter((j) => j.quote && wordCount(j.quote) <= 20).slice(0, 3);
  const i = all.brands.indexOf(b), others = [...all.brands.slice(i + 1), ...all.brands.slice(0, i)].slice(0, 6);
  const visit = /^https:\/\//.test(br.url || '') ? `<div class="wrap"><p class="bp-visit"><a href="${esc(br.url)}" target="_blank" rel="noopener noreferrer">Visit the ${esc(br.name)} website<span class="vh"> (opens in a new tab)</span></a></p></div>` : '';   // r9 R7: a plain link at the end of the page, not a head button
  const photoCount = jobs.reduce((n, j) => n + j.photos.length, 0) + b.extras.length;
  const fewExtras = b.extras.length > 0 && b.extras.length < 3;   // fewer than 3 loose photos join the photo section as its last group, no section of their own
  const lede = `From NMBOC's own project posts: ${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'} in ${b.towns.length <= 3 ? townList(b.towns) : `${b.towns.length} towns`}.`;
  return `${head(b)}${splitHead(`${crumbs(b.trail)}
<p class="label">Client</p>
<h1>Our work for ${esc(br.name)}</h1>
<p class="lede">${esc(lede)}</p>
<dl class="facts">
<div><dt>Jobs on this site</dt><dd>${jobs.length}</dd></div>
<div><dt>Photos</dt><dd>${photoCount}</dd></div>
<div><dt>Latest post</dt><dd class="word">${esc(monthName(jobs[0].month))}</dd></div>
</dl>
<div class="bp-side">
<span class="bp-logo"><img src="/${esc(br.file)}" alt="${esc(br.name)}" width="${+br.width}" height="${+br.height}">${br.nameLabel ? `<span class="logo-name">${esc(br.name)}</span>` : ''}</span>
<p class="actions"><a class="btn" href="/request-a-bid.html">Request a bid</a> <a class="arrow-link" href="/projects.html">All projects</a></p>
</div>`, jobs, br.name)}
<section class="sec" aria-labelledby="bp-log">
<div class="wrap">
<h2 id="bp-log">Jobs for ${esc(br.name)}</h2>
${jobsTable(jobs, 'Town', (j) => `${esc(j.town)},&nbsp;${esc(j.state)}`)}
</div>
</section>
<section class="sec tint" aria-labelledby="bp-photos">
<div class="wrap">
<h2 id="bp-photos">Photos from ${esc(br.name)} jobs</h2>
${jobs.map((j) => `<h3 class="label bp-cap">${esc(j.name)}</h3>
${gallery(j, [...j.photos].sort((x, y) => (NO_LEAD.has(x.slug) - NO_LEAD.has(y.slug)) || y.phase - x.phase))}`).join('\n')}${fewExtras ? `
<h3 class="label bp-cap">More ${esc(br.name)} photos</h3>
${extraGallery(b.extras, br.name)}` : ''}
</div>
</section>
${b.extras.length >= 3 ? `<section class="sec" aria-labelledby="bp-more">
<div class="wrap">
<h2 id="bp-more">More ${esc(br.name)} photos</h2>
${extraGallery(b.extras, br.name)}
</div>
</section>` : ''}
${quotes.length ? `<section class="sec" aria-labelledby="bp-posts">
<div class="wrap">
<h2 id="bp-posts">From our ${esc(br.name)} posts</h2>
<ul class="bp-quotes">
${quotes.map((j) => wordCount(j.quote) < 4 ? `<li><p class="label">${esc(j.name)} · ${esc(monthName(j.month))}</p><p>${ext(j.post, 'See the post', j.name)}</p></li>` : `<li><blockquote class="sp-quote"><p>${esc(`“${q(j.quote)}”`)}</p><p class="label">${esc(j.name)} · ${esc(monthName(j.month))}</p><p>${ext(j.post, 'See the post', j.name)}</p></blockquote></li>`).join('\n')}
</ul>
</div>
</section>` : ''}
${others.length ? `<section class="sec tint" aria-labelledby="bp-other">
<div class="wrap">
<h2 id="bp-other">Clients besides ${esc(br.name)}</h2>
<ul class="logos">${others.map((o) => brandTile(o.brand, `/${o.path}`)).join('')}</ul>
</div>
</section>` : ''}
${visit}
${nextPair}
${foot}`;
}

/** Month groups, newest first. Rows come from cleanNews (allowlisted links only); a Project post with a job on this site links to the job page. */
export function newsGroups(items, jobs = []) { return byMonth(newsEntries(items), jobs); }
const byMonth = (rows, jobs = []) => {
  const groups = new Map();
  for (const n of rows) {
    const ym = n.date.slice(0, 7);
    if (!groups.has(ym)) groups.set(ym, []);
    const job = n.job && jobs.find((j) => j.id === n.job);
    groups.get(ym).push({ ...n, jobPath: job ? job.path : null });
  }
  return [...groups].map(([ym, list]) => ({ ym, label: monthName(ym), rows: list }));
};

/** Type chips for the News page: only types that have a post, in NEWS_TAG order. Default state: nothing pressed, every post shown. */
export function renderNewsFilters(rows) {
  const have = new Set(rows.map((r) => r.type));
  const chips = Object.entries(NEWS_TAG).filter(([k]) => have.has(k)).map(([k, v]) => `<button type="button" class="chip" data-type="${esc(k)}" aria-pressed="false">${esc(v)}</button>`).join('');
  return `<div class="wrap filters2" data-filters><div class="chips" role="group" aria-labelledby="f-type"><span class="chips-l" id="f-type">Type</span>${chips}</div><p class="fcount" data-count role="status">Showing ${rows.length} ${rows.length === 1 ? 'post' : 'posts'}</p><button type="button" class="btn-link" data-clear hidden>Clear filters</button></div>`;
}

export const NEWS_FIRST = 12;   // project cards shown before "Show all"
const MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** A ruled text row: date, type, title as the link (no image, no "View post"). */
const newsRow = (p) => `<li data-type="${esc(p.type)}"><time datetime="${esc(p.date)}">${MON3[+p.date.slice(5, 7) - 1]} ${+p.date.slice(8, 10)}</time><span class="nl-type status">${esc(NEWS_KIND(p.type))}</span><a href="/${esc(p.path)}">${esc(p.pageTitle)}</a></li>`;
/** Text rows grouped by month (h3 month labels). */
const newsList = (rows) => byMonth(rows).map((g) => `<div class="nl-month"><h3 class="nl-m">${esc(g.label)}</h3><ul class="nlist">
${g.rows.map(newsRow).join('\n')}
</ul></div>`).join('\n');

/**
 * r9 H1 News page. "Project updates" first: Project posts with their own picture as news cards (A3 markup), the first 12 shown, the rest in
 * the DOM with hidden="until-found" (Ctrl+F finds them) behind a real "Show all" button (js/news.js). Then "More news": every other post, and
 * each Project post with no own picture (r9 R18, type "Project update"), as a ruled text list by month. Every post appears exactly once.
 */
export function renderNewsPage(n, all) {
  const rows = newsEntries(n.items);
  const ctx = { root: all.root || PUBLIC };
  const proj = rows.filter((p) => p.type === 'project');
  const cards = [], plain = [];
  for (const p of proj) { const c = newsCard(p, ctx, { sizes: NEWS_PAGE_SIZES, eager: cards.length < 3, more: cards.length >= NEWS_FIRST }); (c ? cards : plain).push(c || p); }
  const company = rows.filter((p) => p.type !== 'project' || plain.includes(p));   // r9 R18: a Project post with no picture sits in its month in the list, never alone under the button
  const more = cards.length > NEWS_FIRST;
  const projSec = cards.length ? `<section class="sec n-sec" aria-labelledby="n-proj" data-news-sec>
<div class="wrap">
<h2 id="n-proj">Project updates</h2>
<p class="sec-lede">Updates with photos. Shorter project notes are listed by month under More news.</p>
${cards.length ? `<ul class="ncards">
${cards.join('\n')}
</ul>` : ''}${more ? `
<div class="n-more"><button type="button" class="btn btn-2" data-show-more>Show all ${cards.length} project updates</button><p class="fcount" data-more-count aria-live="polite">Showing ${NEWS_FIRST} of ${cards.length} project updates</p></div>` : ''}
</div>
</section>` : '';
  const coSec = company.length ? `<section class="sec n-sec" aria-labelledby="n-co" data-news-sec>
<div class="wrap">
<h2 id="n-co">More news</h2>
<div class="nl">${newsList(company)}</div>
</div>
</section>` : '';
  return `${head(n)}<div class="wrap sp-head head-plain sig">
${crumbs(n.trail)}
<h1>News</h1>
<p class="lede">Project updates, events and team news, from NMBOC's own Instagram posts.</p>
</div>
${rows.length ? renderNewsFilters(rows) + projSec + coSec : '<div class="wrap"><p class="pg-empty">No posts to show yet.</p></div>'}
${nextPair}
<script type="module" src="/js/news.js"></script>
${foot}`;
}

/**
 * r9 H2 news post page: the post in our words, its own picture (a square graphic sits whole in a square frame inside the grid; only a photo
 * bleeds), the original post, the job's card under "See this job" when the post names a job with a page, then "More news": Newer, Older and
 * up to 3 more posts of the same type.
 */
export function renderNewsItemPage(m, all = null) {
  const ph = m.photo, sq = ph && ph.square;
  const ratio = ph ? (sq ? '1/1' : Math.min(1.6, Math.max(0.8, (ph.width || 4) / (ph.height || 3))).toFixed(3)) : '1.333';
  const text = `${crumbs(m.trail)}
<p class="label"><time datetime="${esc(m.date)}">${esc(shortDate(m.date))}</time> ${SEP} ${esc(NEWS_TAG[m.type])}</p>
<h1>${esc(m.pageTitle)}</h1>
<p class="lede">${esc(m.text)}</p>
<p>${ext(m.url, `View the original post on ${m.source}`, m.pageTitle)}</p>${m.type === 'hiring' ? `
<p>This opening was posted on ${esc(shortDate(m.date))}. The roles open now are listed on our Careers page.</p>` : ''}${m.see && /^\/[a-z0-9]/.test(m.see.href) ? `
<p><a class="arrow-link" href="${esc(m.see.href)}">${esc(m.see.text)}</a></p>` : ''}`;
  let job = '';
  if (m.job && all) {
    const row = jobLogData(all).rows.find((r) => r.id === m.job.id);
    const card = row ? jobCard(row, { root: all.root || PUBLIC, by: new Map(loadMedia(all.root || PUBLIC).map((e) => [e.slug, e])), jobs: readPublic('jobs.json'), avoid: ph?.slug, photo: CARD_PLAN.cards?.[m.path]?.[m.job.id] }) : '';   // never the post's own picture twice
    if (card) job = `<section class="sec" aria-labelledby="ni-job">
<div class="wrap">
<h2 id="ni-job">See this job<span class="vh"> at ${esc(m.job.name)}, from the ${esc(shortDate(m.date))} post</span></h2>
<ul class="jobcards ni-job">${card}</ul>
</div>
</section>
`;
  } else if (m.job) job = `<p class="wrap sp-links"><a class="arrow-link" href="/${esc(m.job.path)}">See this job: ${esc(m.job.name)}</a></p>\n`;
  const nav = [['Newer', m.newer], ['Older', m.older]].filter(([, x]) => x)
    .map(([k, x]) => `<li><span class="label">${k}</span> <a class="arrow-link" href="/${esc(x.path)}">${esc(x.title)}</a></li>`).join('\n');
  const same = (m.same || []).filter((x) => x.path !== m.newer?.path && x.path !== m.older?.path).slice(0, 3);
  return `${head(m)}<div class="wrap g12 offset offset--r offset--wide sp-head sp-hero ni-head sig">
<div class="offset-text">
${text}
</div>${ph ? `
<div class="offset-fig${sq ? ' ni-sq' : ''}"><div class="frame" style="--ratio:${ratio};${focus(ph)}">${pic(ph, HERO, ph.alt, { eager: true, big: true })}</div></div>` : ''}
</div>
${job}<section class="sec tint" aria-labelledby="ni-more">
<div class="wrap">
<h2 id="ni-more">More news<span class="vh"> after ${esc(m.pageTitle)}</span></h2>
<ul class="ni-pn">
${nav}
</ul>${same.length ? `
<h3 class="ni-same">More ${esc(NEWS_TAG[m.type].toLowerCase())} posts</h3>
<ul class="ni-pn">
${same.map((x) => `<li><a class="arrow-link" href="/${esc(x.path)}">${esc(x.title)}</a></li>`).join('\n')}
</ul>` : ''}
</div>
</section>
<nav class="next2" aria-labelledby="ni-next"><div class="wrap"><h2 id="ni-next">Where to next?</h2><p class="actions">${m.type === 'hiring' ? '<a class="btn" href="/careers.html#roles-h">See open roles</a><a class="btn btn-2" href="/news.html">All news</a>' : '<a class="btn" href="/news.html">All news</a><a class="btn btn-2" href="/projects.html">All projects</a>'}</p></div></nav>
${foot}`;
}

/** Write the page sources to .work/gen-pages and stamp them into public/ (header, footer, head fields). */
export function generate({ stamp, models = buildModels(), out = PUBLIC, work = WORK } = {}) {
  fs.rmSync(path.join(out, 'projects'), { recursive: true, force: true });
  fs.rmSync(path.join(out, 'where-we-build'), { recursive: true, force: true });
  fs.rmSync(path.join(out, 'brands'), { recursive: true, force: true });
  fs.rmSync(path.join(out, 'news'), { recursive: true, force: true });
  fs.rmSync(work, { recursive: true, force: true });
  const writeSrc = (m, html) => { const f = path.join(work, m.path); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
  const hasOwnNews = fs.existsSync(path.resolve(here, '..', 'src', 'pages', 'news.html'));   // another workstream's hand-made page wins
  for (const j of models.jobs) writeSrc(j, renderJobPage(j, models));
  for (const s of models.states) writeSrc(s, renderStatePage(s, models));
  for (const b of models.brands) writeSrc(b, renderBrandPage(b, models));
  for (const n of models.newsItems) writeSrc(n, renderNewsItemPage(n, models));
  if (!hasOwnNews) writeSrc(models.news, renderNewsPage(models.news, models));
  const done = stamp({ pages: work, out });
  console.log(`generated ${done.length} search pages (${models.jobs.length} jobs, ${models.states.length} states, ${models.brands.length} brands${hasOwnNews ? '' : ', news'}, ${models.newsItems.length} news posts)`);
  return done;
}
