// Local-only static server for the concept site: node tools/serve.mjs [port]  (binds 127.0.0.1, never public)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..', 'public');
const port = Number(process.argv[2] || 4321);
// The `/*` block of public/_headers goes on every response, so the checks see the real CSP.
const baseHeaders = {};
try {
  let on = false;
  for (const line of fs.readFileSync(path.join(root, '_headers'), 'utf8').split('\n')) {
    if (!line.startsWith(' ') && line.trim()) on = line.trim() === '/*';
    else if (on && line.includes(':')) { const i = line.indexOf(':'); baseHeaders[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  }
} catch { /* no _headers file: serve without */ }
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.avif': 'image/avif', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain' };
http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { p = '\0'; }
  if (p.includes('\0')) { res.writeHead(400, baseHeaders).end(); return; }
  if (p.endsWith('/')) p += 'index.html';
  let file = path.join(root, path.normalize(p));
  if (!file.startsWith(root)) { res.writeHead(403, baseHeaders).end(); return; }
  if (!fs.existsSync(file) && fs.existsSync(file + '.html')) file += '.html';
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { ...baseHeaders, 'content-type': types['.html'] });
    const nf = path.join(root, '404.html');
    res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : 'Not found');
    return;
  }
  const ext = path.extname(file);
  const gz = process.env.GZIP && ['.html', '.css', '.js', '.json', '.svg'].includes(ext) && /gzip/.test(req.headers['accept-encoding'] || '');   // GZIP=1: compress text like the real host does, for the perf tool
  res.writeHead(200, { ...baseHeaders, 'content-type': types[ext] || 'application/octet-stream', 'cache-control': 'no-store', ...(gz ? { 'content-encoding': 'gzip' } : {}) });
  gz ? fs.createReadStream(file).pipe(zlib.createGzip()).pipe(res) : fs.createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));
