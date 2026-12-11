// Search-ready head fields, JSON-LD, sitemap and robots (refine-2 section 9). Pure functions: tests/seo.test.mjs.
// ORIGIN is the ONE place the real domain is written; canonical, og:url, JSON-LD and the sitemap all read it.
// The public GitHub Pages preview strips or overrides every output of this file (tools/build-pages.mjs, D17/D18).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ORIGIN = 'https://www.nmboc.com';
export const SITE_NAME = 'NMBOC';
export const ROBOTS_INDEX = 'index, follow, max-image-preview:large';
export const ROBOTS_NOINDEX = 'noindex';
export const DEFAULT_OG_IMAGE = '/media/facility-nmboc-building-1600.webp';

const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA = path.resolve(here, '..', 'data');
export const readData = (name) => JSON.parse(fs.readFileSync(path.join(DATA, name), 'utf8'));

/** Escape for HTML text and attributes. "{" too, so generated pages can never hold a stamp field ("{{x}}"). */
export const esc = (v) => String(v).replace(/[&<>"'{]/g, (c) => `&#${c.charCodeAt(0)};`);
export const unesc = (s) => String(s).replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&');

export const urlOf = (p) => `${ORIGIN}/${String(p).replace(/^\//, '')}`;
export const orgRef = () => ({ '@id': `${ORIGIN}/#org` });

/** A JSON-LD script. JSON.stringify output with "</" escaped, so no value can end the script early. */
export const ldScript = (node) => `<script type="application/ld+json">${JSON.stringify(node).replace(/<\//g, '<\\/')}</script>`;

/** The GeneralContractor node from data/org.json. `description` = the Home meta description, verbatim. */
export function orgNode(org, description) {
  const { logo, imagePath, ...rest } = org;
  const node = {
    '@context': rest['@context'], '@type': rest['@type'], '@id': `${ORIGIN}/#org`,
    name: rest.name, legalName: rest.legalName, alternateName: rest.alternateName, url: `${ORIGIN}/`,
    logo: { '@type': 'ImageObject', url: urlOf(logo.path), width: logo.width, height: logo.height },
    image: urlOf(imagePath),
  };
  if (description) node.description = description;
  for (const k of ['telephone', 'email', 'foundingDate', 'address', 'hasMap', 'areaServed', 'knowsAbout', 'contactPoint', 'sameAs']) node[k] = rest[k];
  return node;
}

export const websiteNode = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${ORIGIN}/#website`, name: SITE_NAME, url: `${ORIGIN}/`, publisher: orgRef() });

export const serviceNode = (serviceType, pagePath) => ({
  '@context': 'https://schema.org', '@type': 'Service', serviceType, provider: orgRef(),
  areaServed: { '@type': 'Country', name: 'United States' }, url: urlOf(pagePath),
});

/** trail: [{ name, path? }]; the last item has no path (it is the page itself). Home is added by the caller. */
export const breadcrumbNode = (trail) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, ...(i < trail.length - 1 && t.path != null ? { item: urlOf(t.path) } : {}) })),
});

/** A brand program page: only a name, its address and the #org reference (no Review, no endorsement wording). */
export const webPageNode = ({ name, pagePath }) => ({ '@context': 'https://schema.org', '@type': 'WebPage', name, url: urlOf(pagePath), publisher: orgRef() });

export function articleNode({ headline, pagePath, datePublished, images, town, state }) {
  return {
    '@context': 'https://schema.org', '@type': 'Article', headline, datePublished,
    author: orgRef(), publisher: orgRef(), mainEntityOfPage: urlOf(pagePath),
    image: images.map((i) => ({ '@type': 'ImageObject', contentUrl: urlOf(i.path), width: i.width, height: i.height, caption: i.alt, creditText: 'NMBOC', copyrightNotice: '© NMBOC' })),
    contentLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: town, addressRegion: state, addressCountry: 'US' } },
  };
}

/** Pages that are not job/state/news pages. noindex pages are also left out of the sitemap. */
export const PAGES = {
  '': { name: 'Home', org: 'full', website: true },
  'about.html': { name: 'About', org: 'full' },
  'retail-build-outs.html': { name: 'Retail build-outs', service: true },
  'commercial-construction.html': { name: 'Ground-up retail construction', service: true },
  'facility-maintenance.html': { name: 'Facility maintenance', service: true },
  'national-accounts.html': { name: 'National accounts', service: true },
  'tour.html': { name: 'Virtual tour' },
  'projects.html': { name: 'Projects' },
  'careers.html': { name: 'Careers' },
  'request-service.html': { name: 'Request service' },
  'request-a-bid.html': { name: 'Request a bid' },
  '404.html': { noindex: true },
  'features.html': { noindex: true },
  'privacy.html': { noindex: true },
  'tour-dev.html': { noindex: true },
};

/** The head block (robots, canonical, og, twitter). title/desc are already HTML-escaped (read from the stamped page). */
export function headTags({ path: p, title, desc, robots, ogType = 'website', ogImage = DEFAULT_OG_IMAGE, og = null }) {
  const url = urlOf(p);
  if (robots === ROBOTS_NOINDEX) return `<meta name="robots" content="${robots}">`;   // no canonical on a noindex page: mixed signals
  const tags = [`<meta name="robots" content="${robots}">`, `<link rel="canonical" href="${esc(url)}">`];
  tags.push(
    `<meta property="og:type" content="${ogType}">`, `<meta property="og:site_name" content="${SITE_NAME}">`, '<meta property="og:locale" content="en_US">',
    `<meta property="og:title" content="${title}">`, `<meta property="og:description" content="${desc}">`,
    `<meta property="og:url" content="${esc(url)}">`, `<meta property="og:image" content="${esc(urlOf(og ? og.path : ogImage))}">`,
    ...(og ? [`<meta property="og:image:width" content="${og.width}">`, `<meta property="og:image:height" content="${og.height}">`, `<meta property="og:image:alt" content="${esc(og.alt)}">`] : []),
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:image" content="${esc(urlOf(og ? og.path : ogImage))}">`,
  );
  return tags.join('\n');
}

const STRIP = [
  /<meta\s+name=["']robots["'][^>]*>\s*/gi,
  /<link\s+rel=["']canonical["'][^>]*>\s*/gi,
  /<meta\s+(?:property|name)=["'](?:og|twitter):[^>]*>\s*/gi,
  /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi,
];
/** Replace every robots / canonical / og / twitter / ld+json in the head with `tags` and `nodes` (idempotent). */
export function applyHead(html, tags, nodes = []) {
  let s = html;
  for (const re of STRIP) s = s.replace(re, '');
  const block = `${tags}\n${nodes.map(ldScript).join('\n')}`.trim() + '\n';
  if (!/<\/head>/i.test(s)) throw new Error('page has no </head>');
  return s.replace(/<\/head>/i, `${block}</head>`);
}

/** entries: [{ path, lastmod?, images?: [absolute URL] }] -> sitemap.xml (images per the image sitemap extension). */
export function sitemapXml(entries) {
  const x = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const urls = entries.map((e) => `<url><loc>${x(urlOf(e.path))}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}${(e.images || []).map((i) => `<image:image><image:loc>${x(i)}</image:loc></image:image>`).join('')}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}

export const robotsTxt = () => `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`;

/** The preview undoes the source's search-readiness (D17/D18): robots = noindex, no canonical, no og/twitter, no JSON-LD. */
export function toPreview(html) {
  let s = html;
  for (const re of STRIP) s = s.replace(re, '');
  return s.replace(/<head([^>]*)>/i, `<head$1><meta name="robots" content="${ROBOTS_NOINDEX}">`);
}

// ---------- news (data/news.json): the one place the allowlists live; Home strip, News page and tests all use it ----------
export const NEWS_TAG = { project: 'Project', event: 'Event', team: 'Team', holiday: 'Holiday', hiring: 'Hiring' };
export const NEWS_HOSTS = /^https:\/\/www\.(instagram|linkedin|facebook)\.com\/[\w\-./]+$/;
/** Valid posts only (date, known type, https social link, title), newest first. Anything else is dropped, never rendered. */
export const cleanNews = (items) => (Array.isArray(items) ? items : [])
  .filter((n) => n && /^\d{4}-\d\d-\d\d$/.test(n.date) && NEWS_HOSTS.test(n.url || '') && NEWS_TAG[n.type] && typeof n.title === 'string' && n.title)
  .sort((a, b) => b.date.localeCompare(a.date));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2026-11-02" -> "November 2, 2026" (the news card date) */
export const longDate = (d) => { const [y, m, day] = String(d).split('-'); return `${MONTH[+m - 1]} ${+day}, ${y}`; };
/** The post's shortcode from its URL (".../p/DgLGJ1Pm9fr/" -> "DgLGJ1Pm9fr"), "" when there is none. */
export const postCode = (url) => (String(url).match(/\/p\/([\w-]+)/) || [])[1] || '';
/**
 * The post's OWN picture: the media.json entry named by news.json "image" whose sourcePage is this post's shortcode.
 * Anything else (a stand-in, a photo from another post of the same job) is null: the post then shows no picture (r9 H1).
 * A post marked "graphic" (its picture is a logo or collage graphic, stored cut: r9 review R2) shows no picture anywhere either.
 */
export const ownImage = (n, media) => {
  const code = postCode(n && n.url), e = code && n.image && !n.graphic ? media.find((m) => m.slug === n.image) : null;
  return e && e.sourcePage === code ? e : null;
};
/** "2026-11-25" -> "Nov 25, 2026" */
export const shortDate = (d) => { const [y, m, day] = String(d).split('-'); return `${MON[+m - 1]} ${+day}, ${y}`; };
/** "2026-11" -> "Nov 2026" */
export const shortMonth = (ym) => { const [y, m] = String(ym).split('-'); return `${MON[+m - 1]} ${y}`; };

/** URL-safe slug. */
export const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
/** The social site a post lives on, from its (allowlisted) URL: "Instagram". */
export const sourceOf = (url) => { const h = (String(url).match(/^https:\/\/www\.(instagram|linkedin|facebook)\.com\//) || [])[1] || ''; return h && h[0].toUpperCase() + h.slice(1); };
/**
 * cleanNews plus, per post, a UNIQUE page title, slug and path (/news/<slug>.html). A title used by several posts ("Team birthdays")
 * gets the month and year of its post date, then the full date if that still collides, then a counter. Never a name: only
 * the post date. news.json titles stay as they are (the cards show the date beside them).
 */
export function newsEntries(items) {
  const rows = cleanNews(items).map((n) => ({ ...n }));
  const count = (key) => { const m = new Map(); rows.forEach((n) => m.set(n[key], (m.get(n[key]) || 0) + 1)); return m; };
  rows.forEach((n) => { n.pageTitle = n.title; });
  for (const add of [(n) => shortMonth(n.date.slice(0, 7)), (n) => shortDate(n.date)]) {
    const c = count('pageTitle');
    rows.forEach((n) => { if (c.get(n.pageTitle) > 1) n.pageTitle = `${n.title}, ${add(n)}`; });
  }
  const seen = new Map();
  rows.forEach((n) => { const k = seen.get(n.pageTitle) || 0; seen.set(n.pageTitle, k + 1); if (k) n.pageTitle += ` (${k + 1})`; });
  const slugs = new Set();
  for (const n of rows) {
    n.slug = slugify(n.pageTitle.replace(/['’]/g, ''));
    if (!n.slug || slugs.has(n.slug)) throw new Error(`duplicate news page slug ${n.slug}`);
    slugs.add(n.slug); n.path = `news/${n.slug}.html`;
  }
  return rows;
}

/** A news item page: NewsArticle with the Organization as author and publisher; image = one ImageObject, or none when the post has no photo. */
export function newsArticleNode({ headline, pagePath, datePublished, description, image }) {
  const node = { '@context': 'https://schema.org', '@type': 'NewsArticle', headline, description, datePublished, author: orgRef(), publisher: orgRef(), mainEntityOfPage: urlOf(pagePath) };
  node.image = [{ '@type': 'ImageObject', contentUrl: urlOf(image.path), width: image.width, height: image.height, caption: image.alt, creditText: 'NMBOC', copyrightNotice: '© NMBOC' }];
  return node;
}
