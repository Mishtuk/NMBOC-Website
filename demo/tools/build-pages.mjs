// Stage demo/public into .work/pages for the GitHub Pages project site (D17, noindex preview).
// Usage: node demo/tools/build-pages.mjs      (env BASE = path prefix, default /am-concept-d15; "" for a root site; OUT = output dir)
// The site uses root-absolute URLs ("/media/..."), so every one gets the prefix. public/ is not modified.
// The source is search-ready (D18: robots index, canonical, og, JSON-LD, sitemap); the preview undoes all of it (toPreview).
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toPreview } from './seo-lib.mjs';

const BASE = (process.env.BASE ?? '/am-concept-d15').replace(/\/$/, '');
const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '..', 'public');
const out = process.env.OUT ? path.resolve(process.env.OUT) : path.resolve(here, '..', '..', '.work', 'pages');   // OUT: tests stage into a temp dir
const SKIP = new Set(['tour-dev.html', 'tour-dev.js', '_headers', 'sitemap.xml', 'joblog.json']);   // the preview has no sitemap

// "/x" (not "//") right after a quote, or after "(" in CSS/inline style
const quoted = (s) => s.replace(/(["'`])\/(?=[A-Za-z]|\1)/g, `$1${BASE}/`);
const paren = (s) => s.replace(/\(\s*(["']?)\/(?=[A-Za-z])/g, `($1${BASE}/`);
// srcset="/a 1x, /b 2x": the first entry follows the quote, the rest follow a comma
const srcset = (s) => s.replace(/((?:image)?srcset=")([^"]*)"/g, (_, a, v) => `${a}${v.replace(/(^|,\s*)\/(?=[A-Za-z])/g, (m, p, i) => (v.startsWith(`${BASE}/`, i + p.length) ? m : `${p}${BASE}/`))}"`);

// GitHub Pages ignores _headers: the preview carries CSP + referrer as the first tags in <head>.
// The importmap is base-prefixed, so its hash is computed here. frame-ancestors is ignored in a meta CSP, so it is dropped.
const cspBase = /Content-Security-Policy: (.*)/.exec(fs.readFileSync(path.join(src, '_headers'), 'utf8'))[1].replace(/\s*frame-ancestors [^;]*;/, '');
function withMeta(s) {
  const im = /<script type="importmap">([^<]*)<\/script>/.exec(s)?.[1];
  const csp = im ? cspBase.replace(/'sha256-[^']+'/, `'sha256-${crypto.createHash('sha256').update(im, 'utf8').digest('base64')}'`) : cspBase;
  return s.replace(/<head([^>]*)>/i, `<head$1><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="referrer" content="no-referrer">`);
}
const html = (s) => withMeta(paren(srcset(quoted(toPreview(s)))));
const transform = { '.html': html, '.css': paren, '.js': quoted, '.mjs': quoted, '.json': quoted };

// keep <out>/.git (a clone of Mishtuk/am-concept-d15) so a publish is a normal commit + push
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f !== '.git') fs.rmSync(path.join(out, f), { recursive: true, force: true });
let n = 0;
(function copy(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const from = path.join(dir, e.name), to = path.join(out, path.relative(src, from));
    if (e.isDirectory()) { copy(from); continue; }
    fs.mkdirSync(path.dirname(to), { recursive: true });
    const fn = transform[path.extname(e.name)];
    if (fn && !from.includes(`${path.sep}vendor${path.sep}`)) fs.writeFileSync(to, fn(fs.readFileSync(from, 'utf8')));
    else fs.copyFileSync(from, to);
    n++;
  }
})(src);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');   // a robots.txt under a project path is ignored by crawlers; noindex is the guard
console.log(`pages: ${n} files -> ${path.relative(process.cwd(), out)} (base "${BASE}")`);
