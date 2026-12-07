import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const headers = read('public/_headers');
const importmap = (html) => /<script type="importmap">([^<]*)<\/script>/.exec(html)?.[1];
const sha = (s) => `'sha256-${crypto.createHash('sha256').update(s, 'utf8').digest('base64')}'`;

test('one /* block with one CSP; script-src is self plus the importmap hash only', () => {
  assert.equal(headers.split('\n').filter((l) => l.startsWith('/')).length, 1);
  const csp = headers.split('\n').filter((l) => /Content-Security-Policy:/.test(l));
  assert.equal(csp.length, 1);
  const script = /script-src ([^;]*);/.exec(csp[0])[1].trim().split(/\s+/);
  assert.equal(script.length, 2);
  assert.equal(script[0], "'self'");
  assert.ok(/^'sha256-[A-Za-z0-9+/]+=*'$/.test(script[1]));
  for (const must of ["default-src 'self'", "frame-ancestors 'none'", "object-src 'none'", "base-uri 'none'"]) assert.ok(csp[0].includes(must), must);
  assert.deepEqual(csp[0].match(/https?:\/\/[^\s;]+/g), ['https://www.google.com'], 'only the Google Maps frame origin');
  assert.match(csp[0], /frame-src https:\/\/www\.google\.com;/);
});

test('the hash in _headers is the hash of the importmap every stage page carries', () => {
  const want = /script-src 'self' ('sha256-[^']+')/.exec(headers)[1];
  const partial = importmap(read('src/partials/importmap.html'));
  assert.equal(sha(partial), want);
  assert.equal(sha(importmap(read('public/tour-dev.html'))), want);
});

test('no inline scripts anywhere in the built pages (CSP would block them)', () => {
  const walk = (d) => fs.readdirSync(new URL(`../${d}`, import.meta.url), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? (['vendor', 'media', 'fonts', 'js', 'css', 'data'].includes(e.name) ? [] : walk(`${d}/${e.name}`)) : e.name.endsWith('.html') ? [`${d}/${e.name}`] : []);
  for (const f of walk('public')) {
    const html = read(f);
    for (const m of html.matchAll(/<script\b([^>]*)>/g)) {
      if (/type="(importmap|application\/ld\+json)"/.test(m[1])) continue;   // data blocks, never executed
      assert.ok(/\bsrc=/.test(m[1]), `${f}: inline <script>`);
    }
  }
});

test('the only tel: link is 888-340-6900 (911 is plain text)', () => {
  const dirs = ['public', 'src'];
  const walk = (d) => fs.readdirSync(new URL(`../${d}`, import.meta.url), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? (['vendor', 'media', 'fonts'].includes(e.name) ? [] : walk(`${d}/${e.name}`)) : /\.(html|js)$/.test(e.name) ? [`${d}/${e.name}`] : []);
  for (const f of dirs.flatMap(walk)) {
    for (const m of read(f).matchAll(/tel:([^"'\s>]*)/g)) assert.equal(m[1], '+18883406900', `${f}: ${m[0]}`);
  }
});

test('X-Robots-Tag noindex on every response (media and data are not covered by the page meta)', () => {
  assert.ok(/^\s+X-Robots-Tag: noindex, nofollow, noarchive$/m.test(headers));
});

test('serve.mjs: malformed or NUL URL gets 400 and the server stays up; media.json is not served', async () => {
  const { spawn } = await import('node:child_process');
  const port = 4390 + Math.floor(Math.random() * 90);
  const p = spawn(process.execPath, ['tools/serve.mjs', String(port)], { cwd: new URL('..', import.meta.url), stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    await new Promise((r) => p.stdout.once('data', r));
    const get = (path) => new Promise((res, rej) => import('node:http').then(({ default: h }) => h.get({ host: '127.0.0.1', port, path }, (r) => { r.resume(); res(r); }).on('error', rej)));
    assert.equal((await get('/%E0%A4%A')).statusCode, 400);
    assert.equal((await get('/%00')).statusCode, 400);
    const ok = await get('/index.html');
    assert.equal(ok.statusCode, 200);
    assert.equal(ok.headers['x-robots-tag'], 'noindex, nofollow, noarchive');
    assert.equal((await get('/data/media.json')).statusCode, 404);
  } finally { p.kill(); }
});

test('every target=_blank link on a built page has rel="noopener noreferrer"', () => {
  const dir = new URL('../public/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.html'))) {
    for (const [tag] of fs.readFileSync(new URL(f, dir), 'utf8').matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
      assert.match(tag, /rel="noopener noreferrer"/, `${f}: ${tag.slice(0, 80)}`);
    }
  }
});
