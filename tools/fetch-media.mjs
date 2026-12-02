// Download nmboc.com's own published images for the private demo (hard rules 1, 9a, 10).
// Reads image URLs from the saved page copies in .work/html/, fetches each full-size original once,
// one request every 10 s, into downloads/media/nmboc/. Writes index.json (file, url, pages, alt).
// Usage: node tools/fetch-media.mjs   (re-run safe: skips files already on disk)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const htmlDir = path.join(root, '.work', 'html');
const outDir = path.join(root, 'downloads', 'media', 'nmboc');
fs.mkdirSync(outDir, { recursive: true });

const found = new Map(); // url -> {pages:Set, alt:Set}
for (const f of fs.readdirSync(htmlDir).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(htmlDir, f), 'utf8');
  const page = f.replace(/\.html$/, '');
  // <img ... src|data-src="...uploads/..." ... alt="...">
  for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
    const src = (tag.match(/(?:data-src|src)="([^"]*wp-content\/uploads\/[^"]+\.(?:jpe?g|png|webp))"/i) || [])[1];
    if (!src) continue;
    const alt = (tag.match(/\balt="([^"]*)"/i) || [])[1] || '';
    add(src, page, alt);
  }
  // background images and links to originals
  for (const m of html.matchAll(/https?:\/\/www\.nmboc\.com\/wp-content\/uploads\/[^"')\s]+\.(?:jpe?g|png|webp)/gi)) add(m[0], page, '');
}
function add(src, page, alt) {
  const url = src.replace(/^http:/, 'https:').replace(/-\d+x\d+(\.\w+)$/, '$1');
  if (!found.has(url)) found.set(url, { pages: new Set(), alt: new Set() });
  found.get(url).pages.add(page);
  if (alt.trim()) found.get(url).alt.add(alt.trim());
}

const index = [];
const urls = [...found.keys()].sort();
console.log(`${urls.length} unique images`);
let n = 0;
for (const url of urls) {
  const file = decodeURIComponent(url.split('/').pop());
  const dest = path.join(outDir, file);
  const meta = found.get(url);
  const entry = { file, url, pages: [...meta.pages], alt: [...meta.alt] };
  if (fs.existsSync(dest)) { index.push({ ...entry, bytes: fs.statSync(dest).size }); continue; }
  if (n++) await new Promise((r) => setTimeout(r, 10_000)); // robots.txt Crawl-delay: 10
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } });
    if (!res.ok) { console.log(`${res.status} ${file}`); index.push({ ...entry, error: res.status }); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    index.push({ ...entry, bytes: buf.length });
    console.log(`ok ${file} ${Math.round(buf.length / 1024)} KB`);
  } catch (e) {
    console.log(`fail ${file} ${e.message}`);
    index.push({ ...entry, error: String(e.message) });
  }
  fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 1));
}
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 1));
console.log('done', index.filter((e) => !e.error).length, 'saved');
