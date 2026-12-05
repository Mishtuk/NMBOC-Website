// Search-ready pass over the built site (run last by build.mjs): robots, canonical, og, twitter and JSON-LD in every page's
// <head>, then public/sitemap.xml and public/robots.txt for the real domain (refine-2 section 9). Idempotent.
// The GitHub Pages preview undoes all of it (tools/build-pages.mjs, D17/D18). Usage: node tools/seo.mjs [publicDir]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  PAGES, ROBOTS_INDEX, ROBOTS_NOINDEX, DEFAULT_OG_IMAGE, readData, unesc, urlOf, headTags, applyHead,
  orgNode, orgRef, websiteNode, serviceNode, breadcrumbNode, articleNode, newsArticleNode, webPageNode, sitemapXml, robotsTxt,
} from './seo-lib.mjs';
import { buildModels, PUBLIC } from './seo-pages.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DEMO = path.resolve(here, '..');
const SKIP_DIRS = new Set(['media', 'js', 'css', 'fonts', 'data', 'vendor']);

const walk = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (SKIP_DIRS.has(e.name) ? [] : walk(path.join(dir, e.name), base))
    : e.name.endsWith('.html') ? [path.relative(base, path.join(dir, e.name)).split(path.sep).join('/')] : []);

/** Last git commit date (YYYY-MM-DD) of the newest of these files (relative to demo/), never the build time; '' when untracked. */
export function lastmod(files) {
  let best = '';
  for (const f of files) {
    try {
      const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', f], { cwd: DEMO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      if (d > best) best = d;
    } catch { /* not a git checkout */ }
  }
  return best;
}

const grab = (html, re) => { const m = html.match(re); return m ? m[1] : ''; };

export function seoPage(rel, html, { models, org, homeDesc, ogs = {} }) {
  const title = grab(html, /<title>([\s\S]*?)<\/title>/i);
  const desc = grab(html, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  const model = models.all.find((m) => m.path === rel);
  const conf = rel === 'index.html' ? PAGES[''] : PAGES[rel];
  const key = rel === 'index.html' ? '' : rel;
  const noindex = !!(conf && conf.noindex);
  const robots = noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX;
  const nodes = [];
  let ogType = 'website', ogImage = DEFAULT_OG_IMAGE, images = [], mod = [];
  if (!noindex) {
    const h1 = unesc(grab(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
    if (model) {
      ogImage = model.ogImage; mod = model.lastmodFiles;
      nodes.push(breadcrumbNode(model.trail));
      if (model.kind === 'brand') nodes.push(webPageNode({ name: unesc(h1), pagePath: rel }));
      if (model.kind === 'newsitem') {
        ogType = 'article';
        images = model.images.map((i) => urlOf(i.path));
        if (model.image) nodes.push(newsArticleNode({ headline: model.pageTitle, pagePath: rel, datePublished: model.date, description: unesc(desc), image: model.image }));
      }
      if (model.kind === 'job') {
        ogType = 'article';
        images = model.images.map((i) => urlOf(i.path));
        nodes.push(articleNode({ headline: model.name, pagePath: rel, datePublished: model.month, images: model.images, town: model.town, state: model.state }));
      }
    } else {
      const name = (conf && conf.name) || h1 || unesc(title).replace(/\s*\|.*$/, '');
      if (conf && conf.org === 'full') nodes.push(orgNode(org, homeDesc));
      if (conf && conf.website) nodes.push(websiteNode());
      if (key !== '') nodes.push(breadcrumbNode([{ name: 'Home', path: '' }, { name }]));
      if (conf && conf.service) nodes.push(serviceNode(h1 || name, rel));
      mod = [key === '' ? 'src/pages/index.html' : `src/pages/${rel}`];
    }
  }
  const og = !noindex && ogs[rel] ? ogs[rel] : null;   // share image from tools/og-images.mjs (manifest)
  const tags = headTags({ path: key === 'index.html' ? '' : key, title, desc, robots, ogType, ogImage, og });
  return { html: applyHead(html, tags, nodes), indexable: !noindex, images, lastmod: lastmod(mod), path: key };
}

export function run(publicDir = PUBLIC) {
  const models = buildModels({ root: publicDir });
  const org = readData('org.json');
  const homeHtml = fs.readFileSync(path.join(publicDir, 'index.html'), 'utf8');
  const homeDesc = unesc(grab(homeHtml, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i));
  const ogs = fs.existsSync(path.join(publicDir, 'media/og/manifest.json')) ? JSON.parse(fs.readFileSync(path.join(publicDir, 'media/og/manifest.json'), 'utf8')) : {};
  const entries = [];
  for (const rel of walk(publicDir).sort()) {
    const f = path.join(publicDir, rel);
    const out = seoPage(rel, fs.readFileSync(f, 'utf8'), { models, org, homeDesc, ogs });
    fs.writeFileSync(f, out.html);
    if (out.indexable) entries.push({ path: out.path, lastmod: out.lastmod, images: out.images });
  }
  entries.sort((a, b) => (a.path === '' ? -1 : b.path === '' ? 1 : a.path.localeCompare(b.path)));
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml(entries));
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt());
  console.log(`seo: ${entries.length} indexable pages in sitemap.xml, robots.txt written`);
  return entries;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) run(process.argv[2] ? path.resolve(process.argv[2]) : PUBLIC);
