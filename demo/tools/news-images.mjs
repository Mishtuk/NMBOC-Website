// Maps every news item to one image (media.json slug) and writes it as news.json "image"; builds webp sizes for downloaded post covers
// and notes how each was chosen in docs/review/r3/news-images.md. Order: the post's own image (already on the site, else the cover
// downloaded by news-fetch.mjs) -> a photo of the item's job -> a fitting stand-in. Run from repo root: node demo/tools/news-images.mjs
import fs from 'node:fs';
import sharp from '../node_modules/sharp/lib/index.js';
const NEWS = 'demo/data/news.json', MEDIA = 'demo/data/media.json', DL = 'downloads/media/news/', OUT = 'demo/public/media/';
const news = JSON.parse(fs.readFileSync(NEWS, 'utf8'));
let media = JSON.parse(fs.readFileSync(MEDIA, 'utf8'));
// Downloaded post covers kept after a look at each: real photos with no close-up faces and no overlay text that a 9:16 crop would cut
// (rejected: text graphics, cartoon art, birthday and thank-you posts that name people, close-up portraits and crowd faces).
const KEEP = new Set(['Andorra Shopping Center in Philadelphia, PA', 'TJ Maxx remodel in Nottingham, MD', '2026 Vendor Appreciation Night', 'TJ Maxx remodel in Langhorne, PA', 'Club Champion project in Springhouse, PA', 'New Ross store opens in Lake Grove, NY', 'Barnes & Noble at Noble Town Center', 'Ross project in Somers Point, NJ', 'Flags for veterans with Northampton Township police', '9/11 ceremony and our 25th anniversary', '9/11 flag raising recap and 25 years', 'Two weeks to ICSC New York']);
// stand-ins: the NMBOC building and unbranded site, shell and finished-interior photos (no people, no client signs), rotated so a month of events does not repeat one picture; hiring gets a field-crew photo
const POOL = ['facility-nmboc-building', 'comp-floor-glass', 'cons-site-wood-frame', 'cons-steel-frame-corner', 'build-open-shell', 'build-entry-vestibule', 'cons-roof-parapet', 'build-ceiling-lights', 'cons-site-gravel-facade', 'build-stud-grid', 'comp-corner-building'];
const HIRING = ['team-field-measure', 'maint-cabinet-repair'];
let fb = 0, hb = 0;
const bySlug = (s) => media.find((m) => m.slug === s);
const best = (list) => list.find((m) => m.phase === 6) || list.find((m) => m.phase >= 1 && m.phase <= 5) || list[0];
const rows = [];
for (const n of news) {
  const code = n.url.match(/\/p\/([\w-]+)/)[1];
  const slug = `news-${code.replace(/[^\w]/g, '').toLowerCase()}`;
  const own = media.filter((m) => m.sourcePage === code && !m.slug.startsWith('news-'));
  let image, how;
  if (own.length) { image = best(own).slug; how = 'own post (photo already on the site)'; }
  else if (KEEP.has(n.title) && fs.existsSync(`${DL}${code}.jpg`)) {
    if (!bySlug(slug)) {
      const src = `${DL}${code}.jpg`, meta = await sharp(src).metadata();
      for (const w of [480, 640]) await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).toColourspace('srgb').webp({ quality: 78 }).toFile(`${OUT}${slug}-${w}.webp`);
      media.push({ slug, sizes: [480, 640], width: Math.min(640, meta.width), height: Math.round(Math.min(640, meta.width) * meta.height / meta.width), source: 'instagram', sourcePage: code, category: 'news', phase: null, focal: { x: .5, y: .5 }, alt: `Cover photo of the post "${n.title}"` });
    }
    image = slug; how = 'own post (public post image downloaded)';
  } else if (n.job && (own2 = media.filter((m) => m.job === n.job)).length) { image = best(own2).slug; how = `job photos (${n.job})`; }
  else { image = n.type === 'hiring' ? HIRING[hb++ % HIRING.length] : POOL[fb++ % POOL.length]; how = `stand-in (${n.type})${n.title === 'Team birthdays' ? ': birthday posts name people, so no post cover' : ': post cover not usable (text graphic, cartoon, names or faces)'}`; }
  n.image = image;
  rows.push(`| ${n.date} | ${n.type} | ${n.title.replace(/\|/g, '/')} | ${image} | ${how} |`);
}
var own2;
const crlf = (o, ind) => JSON.stringify(o, null, ind).replace(/\n/g, '\r\n') + '\r\n';   // the data files are CRLF, indent 2 (media) / 1 (news)
fs.writeFileSync(MEDIA, crlf(media, 2));
fs.writeFileSync(NEWS, crlf(news, 1));
const count = (re) => rows.filter((r) => re.test(r)).length;
fs.mkdirSync('docs/review/r3', { recursive: true });
fs.writeFileSync('docs/review/r3/news-images.md', `# News images (round 3, item 8)

Every item in \`demo/data/news.json\` has an \`image\` field: a slug in \`demo/data/media.json\`. Chosen by \`demo/tools/news-images.mjs\`
in this order: (1) the post's own image: a photo already on the site with the same Instagram shortcode, else the public post cover
downloaded once by \`demo/tools/news-fetch.mjs\` (no login, no API, 6 s apart; originals in \`downloads/media/news/\`, gitignored);
(2) a photo of the item's job; (3) a fitting stand-in: the NMBOC building or an unbranded site or interior photo, rotated. Birthday posts are never fetched: they name people (one "Team birthdays" item per month, no names).
No captions are written: the card text is the existing title and text fields.

Totals: own post ${count(/\| own post/)}, job photos ${count(/\| job photos/)}, stand-in ${count(/\| stand-in/)} of ${rows.length}.

| Date | Type | Title | Image | How chosen |
|---|---|---|---|---|
${rows.join('\n')}
`);
console.log({ own: count(/\| own post/), job: count(/\| job photos/), standin: count(/\| stand-in/) });
