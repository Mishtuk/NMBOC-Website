// Copy demo/public to .work/pages for GitHub Pages, where the site lives under /<repo>/ instead of /.
// Root paths (/css/..., /tour.html) get the prefix; every page gets noindex so search engines skip the preview.
// usage: node tools/pages.mjs [/NMBOC-Website]   then push .work/pages to the gh-pages branch.
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const prefix = process.argv[2] || '/NMBOC-Website';
const src = new URL('../demo/public/', import.meta.url);
const out = new URL('../.work/pages/', import.meta.url);
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const tops = readdirSync(src).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
// a root path = "/" after a quote, paren, space, comma or "=", followed by a top-level name (or nothing: the home link)
const rootPath = new RegExp(`(?<!\\$/, ')(?<=["'(\\s,=])/(?=(?:${tops})(?:[/"'?#)\\s,]|$)|["'#?])`, 'gm');

let files = 0, hits = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!['.html', '.css', '.js', '.json', '.xml', '.svg', '.webmanifest'].includes(extname(name))) continue;
    let s = readFileSync(p, 'utf8');
    const t = s.replace(rootPath, () => (hits++, prefix + '/'));
    s = extname(name) === '.html' ? t.replace('<head>', '<head><meta name="robots" content="noindex,nofollow">') : t;
    writeFileSync(p, s); files++;
  }
})(out.pathname.replace(/^\/(\w:)/, '$1'));
writeFileSync(new URL('.nojekyll', out), '');
console.log(`pages copy: ${files} text files, ${hits} root paths prefixed with ${prefix}`);
