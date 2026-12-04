// Wraps short phrases that must never split across lines in <span class="nobr"> (refine-2 5.3). Run last in build.mjs.
//   node tools/nobr.mjs [dir=public]
// Text nodes only: never attributes, <button>, <head>, <script>, <style>, <title>, <textarea>, <svg>, <noscript>, <option>, tel links (except call buttons, which wrap and so get a nowrap number), or text already in .nobr.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
export const PHRASES = /(?<![\w-])(ground-up|build-outs?|close-in|24\/7|phase\s\d+|Ivyland, PA|Ivyland HQ|strip center|pad buildings?|888-340-6900|13-month|multi-site|multi-location|shopping-center|open-store)(?![\w-])/gi;
const SKIP = new Set(['button', 'head', 'script', 'style', 'title', 'textarea', 'svg', 'noscript', 'option', 'select', 'template']);
// Elements whose CSS already sets white-space: nowrap (site.css 5.3); a wrapper inside them would pick up their own span/pill rules
const NOWRAP_CLASS = /(^|\s)(sub-btn|filter|tour-seg|label|tag|phase-tag|when|colors-btn|menu-dialog|strip|nav|numeral)(?=\s|$)/;
// Parents that are never flex containers: the phrase alone is wrapped. Anywhere else (li, a, span, div, figcaption ...) the whole text run is wrapped in one
// plain span, so a flex or grid parent still sees one item (separate items would lose the spaces around the phrase).
const BLOCKISH = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'dd', 'dt', 'td', 'th', 'blockquote', 'em', 'strong', 'b', 'small', 'summary', 'caption', 'address', 'legend']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

export function nobr(html) {
  const out = []; const stack = [];   // stack of { name, skip }
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+|<)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[0].startsWith('<!--')) { out.push(m[0]); continue; }
    if (m[4] !== undefined) {   // text
      const skip = stack.some((e) => e.skip);
      if (skip) { out.push(m[4]); continue; }
      const wrapped = m[4].replace(PHRASES, (t) => `<span class="nobr">${t}</span>`);
      out.push(wrapped !== m[4] && !BLOCKISH.has(stack.at(-1)?.name) ? `<span>${wrapped}</span>` : wrapped);
      continue;
    }
    const close = m[1] === '/', name = m[2].toLowerCase(), attrs = m[3];
    out.push(m[0]);
    if (close) { for (let i = stack.length - 1; i >= 0; i--) if (stack[i].name === name) { stack.length = i; break; } continue; }
    if (VOID.has(name) || /\/\s*$/.test(attrs) && name !== 'svg') continue;
    const cls = attrs.match(/class\s*=\s*"([^"]*)"/)?.[1] || '';
    const skip = SKIP.has(name) || NOWRAP_CLASS.test(cls) || (name === 'span' && /(^|\s)nobr(\s|$)/.test(cls)) || (name === 'a' && /href="tel:/.test(attrs) && !/(^|\s)btn(\s|$)/.test(cls));   // a call button may wrap, so its number gets its own nowrap span
    stack.push({ name, skip });
  }
  return out.join('');
}

export function run(root = ROOT) {
  let n = 0;
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!['vendor', 'media', 'fonts', 'data'].includes(e.name)) walk(p); return; }
    if (!e.name.endsWith('.html')) return;
    const a = fs.readFileSync(p, 'utf8'), b = nobr(a);
    if (a !== b) { fs.writeFileSync(p, b); n++; }
  });
  walk(root);
  return n;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) console.log('nobr: wrapped phrases in ' + run(process.argv[2] ? path.resolve(process.argv[2]) : ROOT) + ' pages');
