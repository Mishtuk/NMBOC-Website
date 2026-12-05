// Validates every JSON-LD block in public/**/*.html against Google's structured-data needs per type.
// Usage: node tools/qa/jsonld-check.mjs [dir]   (exit 1 on any error). Also imported by tests/jsonld.test.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const demo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ORIGIN = 'https://www.nmboc.com';
const ISO = /^\d{4}(-\d{2}(-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?)?)?$/;
const isUrl = (s) => { try { return /^https?:$/.test(new URL(s).protocol); } catch { return false; } };

/** Walk a value: no empty strings / empty arrays / null; every url-ish key is an absolute URL. */
function walk(v, p, err) {
  if (v === null || v === undefined) return err(`${p} is null`);
  if (typeof v === 'string') {
    if (!v.trim()) err(`${p} is an empty string`);
    if (/(^|\.)(url|item|contentUrl|hasMap|mainEntityOfPage|image|logo)$/.test(p) && !isUrl(v)) err(`${p} is not an absolute URL: ${v}`);
    if (/(^|\.)(sameAs\[\d+\])$/.test(p) && !isUrl(v)) err(`${p} is not a URL: ${v}`);
    if (/date(Published|Modified)$/.test(p) && !ISO.test(v)) err(`${p} is not ISO 8601: ${v}`);
  } else if (Array.isArray(v)) { if (!v.length) err(`${p} is an empty array`); v.forEach((x, i) => walk(x, `${p}[${i}]`, err)); }
  else if (typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, p ? `${p}.${k}` : k, err);
}

const need = (n, keys, err, where) => keys.forEach((k) => { if (n[k] === undefined || n[k] === '') err(`${where}: missing ${k}`); });

// Required (Google) + recommended fields per type. Recommended ones only warn.
const RULES = {
  Organization: { req: ['name', 'url'], rec: ['logo', 'address', 'telephone', 'sameAs'] },
  WebSite: { req: ['name', 'url'], rec: [] },
  WebPage: { req: ['name', 'url'], rec: [] },
  Service: { req: ['serviceType', 'provider'], rec: ['areaServed', 'url'] },
  Article: { req: ['headline', 'datePublished', 'image'], rec: ['author', 'publisher', 'mainEntityOfPage'] },
};
RULES.NewsArticle = RULES.Article;
RULES.LocalBusiness = RULES.GeneralContractor = { req: ['name', 'address'], rec: ['url', 'telephone', 'image', 'logo', 'sameAs'] };

export function checkNode(n, ids, errors, warns, where) {
  const err = (m) => errors.push(`${where}: ${m}`);
  if (n['@context'] !== 'https://schema.org') err('@context must be https://schema.org');
  walk(Object.fromEntries(Object.entries(n).filter(([k]) => k !== '@context')), '', err);
  const t = n['@type'];
  if (n['@id']) { if (!n['@id'].startsWith(ORIGIN + '/')) err(`@id off-origin: ${n['@id']}`); ids.defined.add(n['@id']); }
  const refs = (v) => { if (v && typeof v === 'object') { if (Object.keys(v).length === 1 && v['@id']) ids.used.add(v['@id']); Object.values(v).forEach(refs); } };
  for (const [k, v] of Object.entries(n)) if (k !== '@id') refs(v);
  if (t === 'BreadcrumbList') {
    const l = n.itemListElement || [];
    if (!l.length) return err('BreadcrumbList has no itemListElement');
    l.forEach((li, i) => {
      if (li['@type'] !== 'ListItem') err(`item ${i} not a ListItem`);
      if (li.position !== i + 1) err(`item ${i} position ${li.position}, expected ${i + 1}`);
      if (!li.name) err(`item ${i} has no name`);
      if (!li.item && i < l.length - 1) err(`item ${i} (not last) has no item URL`);
    });
    return;
  }
  const rule = RULES[t];
  if (!rule) return err(`no rule for @type ${t}`);
  need(n, rule.req, err, t);
  rule.rec.forEach((k) => { if (n[k] === undefined) warns.push(`${where}: ${t} lacks recommended ${k}`); });
  if (t === 'Article' || t === 'NewsArticle') {
    if (!n.headline || n.headline.length > 110) err(`headline missing or over 110 chars`);
    (Array.isArray(n.image) ? n.image : [n.image]).forEach((im, i) => { if (!(typeof im === 'string' ? im : im?.contentUrl || im?.url)) err(`image[${i}] has no URL`); });
  }
  const addr = n.address;
  if (addr) need(addr, ['streetAddress', 'addressLocality', 'addressRegion'], err, `${t}.address`);
}

export function checkFile(file, html) {
  const errors = [], warns = [], ids = { defined: new Set(), used: new Set() };
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  blocks.forEach((m, i) => {
    let n; const where = `${path.basename(file)}#${i}`;
    try { n = JSON.parse(m[1]); } catch (e) { return errors.push(`${where}: invalid JSON (${e.message})`); }
    (Array.isArray(n) ? n : [n]).forEach((x) => checkNode(x, ids, errors, warns, where));
  });
  return { blocks: blocks.length, errors, warns, ids };
}

export function checkDir(dir) {
  const files = []; const rec = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? rec(path.join(d, e.name)) : e.name.endsWith('.html') && files.push(path.join(d, e.name))));
  rec(dir);
  const out = { files: 0, blocks: 0, errors: [], warns: [], types: {} };
  const defined = new Set(), used = new Set();
  for (const f of files) {
    const html = fs.readFileSync(f, 'utf8'); const r = checkFile(f, html);
    if (r.blocks) out.files++;
    out.blocks += r.blocks; out.errors.push(...r.errors); out.warns.push(...r.warns);
    r.ids.defined.forEach((x) => defined.add(x)); r.ids.used.forEach((x) => used.add(x));
    for (const m of html.matchAll(/"@type":"(\w+)"/g)) out.types[m[1]] = (out.types[m[1]] || 0) + 1;
  }
  // @id used as a reference must be defined somewhere on the site (the org is on Home/About; refs elsewhere resolve by id).
  used.forEach((id) => { if (!defined.has(id)) out.errors.push(`@id ${id} referenced but never defined`); });
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = checkDir(path.resolve(process.argv[2] || path.join(demo, 'public')));
  console.log(`${r.files} pages, ${r.blocks} blocks, types ${JSON.stringify(r.types)}`);
  [...new Set(r.warns)].slice(0, 40).forEach((w) => console.log('warn ', w));
  r.errors.forEach((e) => console.log('ERROR', e));
  process.exit(r.errors.length ? 1 : 0);
}
