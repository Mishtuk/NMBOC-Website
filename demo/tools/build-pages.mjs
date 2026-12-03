// Stage demo/public into .work/pages for the GitHub Pages project site (D17, noindex preview).
// Usage: node demo/tools/build-pages.mjs      (env BASE = path prefix, default /am-concept-d15; "" for a root site)
// The site uses root-absolute URLs ("/media/..."), so every one gets the prefix. public/ is not modified.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = (process.env.BASE ?? '/am-concept-d15').replace(/\/$/, '');
const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '..', 'public');
const out = path.resolve(here, '..', '..', '.work', 'pages');
const SKIP = new Set(['tour-dev.html', 'tour-dev.js', '_headers']);

// "/x" (not "//") right after a quote, or after "(" in CSS/inline style
const quoted = (s) => s.replace(/(["'`])\/(?=[A-Za-z]|\1)/g, `$1${BASE}/`);
const paren = (s) => s.replace(/\(\s*(["']?)\/(?=[A-Za-z])/g, `($1${BASE}/`);
// srcset="/a 1x, /b 2x": the first entry follows the quote, the rest follow a comma
const srcset = (s) => s.replace(/((?:image)?srcset=")([^"]*)"/g, (_, a, v) => `${a}${v.replace(/(^|,\s*)\/(?=[A-Za-z])/g, (m, p, i) => (v.startsWith(`${BASE}/`, i + p.length) ? m : `${p}${BASE}/`))}"`);

const html = (s) => {
  s = paren(srcset(quoted(s))).replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
  return /<meta[^>]+name=["']robots["']/i.test(s) ? s : s.replace(/<head([^>]*)>/i, `<head$1><meta name="robots" content="noindex">`);
};
const transform = { '.html': html, '.css': paren, '.js': quoted, '.mjs': quoted, '.json': quoted };

// keep .work/pages/.git (a clone of Mishtuk/am-concept-d15) so a publish is a normal commit + push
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
fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log(`pages: ${n} files -> ${path.relative(process.cwd(), out)} (base "${BASE}")`);
