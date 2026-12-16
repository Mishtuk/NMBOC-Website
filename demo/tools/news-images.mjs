// Maps every news item to one image (media.json slug) and writes it as news.json "image"; builds webp sizes for downloaded post covers
// and notes how each was chosen in docs/review/r3/news-images.md. Only the post's own image (already on the site, else the cover
// downloaded by news-fetch.mjs); none found -> image null and the post shows no picture (r9 H1: never a stand-in, never another post's
// photo of the same job). Run from repo root: node demo/tools/news-images.mjs
import fs from 'node:fs';
import sharp from '../node_modules/sharp/lib/index.js';
const NEWS = 'demo/data/news.json', MEDIA = 'demo/data/media.json', DL = 'downloads/media/news/', OUT = 'demo/public/media/';
const news = JSON.parse(fs.readFileSync(NEWS, 'utf8'));
let media = JSON.parse(fs.readFileSync(MEDIA, 'utf8'));
// Downloaded post covers kept after a look at each: real photos with no close-up faces and no overlay text that a 9:16 crop would cut
// (rejected: text graphics, cartoon art, birthday and thank-you posts that name people, close-up portraits and crowd faces).
const KEEP = new Set(['Andorra Shopping Center in Philadelphia, PA', 'TJ Maxx remodel in Nottingham, MD', '2026 Vendor Appreciation Night', 'TJ Maxx remodel in Langhorne, PA', 'Club Champion project in Springhouse, PA', 'New Ross store opens in Lake Grove, NY', 'Barnes & Noble at Noble Town Center', 'Ross project in Somers Point, NJ', 'Flags for veterans with Northampton Township police', '9/11 ceremony and our 25th anniversary', '9/11 flag raising recap and 25 years', 'Two weeks to ICSC New York']);
const bySlug = (s) => media.find((m) => m.slug === s);
const NO_PICTURE = new Set(['DaN5iXKDlX6', 'DVtm3BHDlON', 'DdMv3wzo_AC']);   // r9 E3: covers are video stills with a play glyph in the picture (nothing plays): no picture. 9/11 recap: its cover shows guests' faces, so no file is kept
// r9 review R2 (photo editor's look at each stored cover): logo or collage graphics, stored as a cut square. A graphic post shows no
// picture anywhere (seo-lib ownImage): a text head on its own page, a text row on News, never on Home. The image tie is kept as data.
const GRAPHIC = new Set(['DgF7LO3JeL7', 'DdFGCxtpA7m', 'DVgeTb4jsMz', 'DVeGEbkjoYV', 'DU6BTD3DnYL', 'DUHegthjDeB', 'DUEaFHpDnTY', 'DWW-oBeleDZ', 'DY2iStZFht7', 'DdMv3wzo_AC']);   // PE3: 203 px source, x4 to 812 and blocky: text-only. R1: DY2 152 px source (x4, halos); 9/11 recap: the event is only its guests' faces, and a head-free crop leaves a wall and a tree
const best = (list) => list.find((m) => m.phase === 6) || list.find((m) => m.phase >= 1 && m.phase <= 5) || list[0];
const rows = [];
for (const n of news) {
  const code = n.url.match(/\/p\/([\w-]+)/)[1];
  const slug = `news-${code.replace(/[^\w]/g, '').toLowerCase()}`;
  const own = media.filter((m) => m.sourcePage === code && !m.slug.startsWith('news-'));
  let image, how;
  if (NO_PICTURE.has(code)) { image = null; how = 'no own picture (none shown)'; }
  else if (bySlug(n.image)?.sourcePage === code) { image = n.image; how = 'own post (kept as tied)'; }   // a tie already checked by eye (e.g. a cover with no other chain's sign) stays
  else if (own.length) { image = best(own).slug; how = 'own post (photo already on the site)'; }
  else if (KEEP.has(n.title) && fs.existsSync(`${DL}${code}.jpg`)) {
    if (!bySlug(slug)) {
      const src = `${DL}${code}.jpg`, meta = await sharp(src).metadata();
      for (const w of [480, 640]) await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).toColourspace('srgb').webp({ quality: 78 }).toFile(`${OUT}${slug}-${w}.webp`);
      media.push({ slug, sizes: [480, 640], width: Math.min(640, meta.width), height: Math.round(Math.min(640, meta.width) * meta.height / meta.width), source: 'instagram', sourcePage: code, category: 'news', phase: null, focal: { x: .5, y: .5 }, alt: `Cover photo of the post "${n.title}"` });
    }
    image = slug; how = 'own post (public post image downloaded)';
  } else { image = null; how = 'no own picture (none shown)'; }
  n.image = image;
  if (GRAPHIC.has(code) && image) { n.graphic = true; how += ', graphic: no picture shown'; } else delete n.graphic;
  rows.push(`| ${n.date} | ${n.type} | ${n.title.replace(/\|/g, '/')} | ${image} | ${how} |`);
}
const crlf = (o, ind) => JSON.stringify(o, null, ind).replace(/\n/g, '\r\n') + '\r\n';   // the data files are CRLF, indent 2 (media) / 1 (news)
fs.writeFileSync(MEDIA, crlf(media, 2));
fs.writeFileSync(NEWS, crlf(news, 1));
const count = (re) => rows.filter((r) => re.test(r)).length;
fs.mkdirSync('docs/review/r3', { recursive: true });
fs.writeFileSync('docs/review/r3/news-images.md', `# News images (round 3, item 8)

Every item in \`demo/data/news.json\` has an \`image\` field: a slug in \`demo/data/media.json\` or null. Chosen by \`demo/tools/news-images.mjs\`:
only the post's own image, a photo already on the site with the same Instagram shortcode, else the public post cover downloaded once by
\`demo/tools/news-fetch.mjs\` (no login, no API, 6 s apart; originals in \`downloads/media/news/\`, gitignored). No own image: null, and the
post shows no picture (r9 H1). Birthday posts are never fetched: they name people (one "Team birthdays" item per month, no names).
No captions are written: the card text is the existing title and text fields.

Totals: own post ${count(/\| own post/)}, no picture ${count(/\| no own/)} of ${rows.length}.

| Date | Type | Title | Image | How chosen |
|---|---|---|---|---|
${rows.join('\n')}
`);
console.log({ own: count(/\| own post/), none: count(/\| no own/) });
