// Downloads each news post's own public cover image (og:image of the public post page, no login, no API key) into
// downloads/media/news/<shortcode>.jpg. Slow on purpose (6 s between requests); a blocked page is logged in one line and skipped.
// Birthday posts are never fetched (the posts name people). Run from repo root: node demo/tools/news-fetch.mjs
import fs from 'node:fs';
const news = JSON.parse(fs.readFileSync('demo/data/news.json', 'utf8'));
const media = JSON.parse(fs.readFileSync('demo/data/media.json', 'utf8'));
const own = new Set(media.map((m) => m.sourcePage));
const OUT = 'downloads/media/news/';
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = { 'user-agent': 'Mozilla/5.0 (compatible; concept-check)' };
for (const n of news) {
  const code = n.url.match(/\/p\/([\w-]+)/)?.[1];
  if (!code || own.has(code) || n.title === 'Team birthdays' || fs.existsSync(`${OUT}${code}.jpg`)) continue;
  try {
    const html = await (await fetch(n.url, { headers: UA, signal: AbortSignal.timeout(20000) })).text();
    const u = html.match(/og:image" content="([^"]+)/)?.[1]?.replace(/&amp;/g, '&');
    if (!u || !/^https:\/\/[\w.-]+\.(cdninstagram\.com|fbcdn\.net)\//.test(u)) { console.log('skip (no public image):', code); await sleep(6000); continue; }
    await sleep(3000);
    const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(20000) });
    if (!r.ok) { console.log('skip (image', r.status + '):', code); await sleep(6000); continue; }
    fs.writeFileSync(`${OUT}${code}.jpg`, Buffer.from(await r.arrayBuffer()));
    console.log('ok', code);
  } catch (e) { console.log('skip (', e.message, '):', code); }
  await sleep(6000);
}
