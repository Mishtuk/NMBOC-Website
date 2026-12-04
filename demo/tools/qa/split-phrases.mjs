// (job lines on cards and heads wrap at their dots by design: each half is a .nobr, and those are checked)
// Split-phrase pass (refine-2 5.3): every .nobr span, button and label must stay on one line at 320, 390 and 1280, and no page may scroll sideways (all 14 pages plus news, two job pages, two state pages).
//   node demo/tools/qa/split-phrases.mjs [path,path,...]   (server on 127.0.0.1:4321; exit 1 if any phrase splits)
import { launch } from './cdp.mjs';
const paths = process.argv[2] ? process.argv[2].split(',') : ['/', '/about.html', '/careers.html', '/commercial-construction.html', '/facility-maintenance.html', '/features.html', '/national-accounts.html', '/privacy.html', '/projects.html', '/request-a-bid.html', '/request-service.html', '/retail-build-outs.html', '/tour.html', '/404.html', '/news.html', '/projects/homegoods-brick-nj.html', '/projects/burlington-montgomery-village-md.html', '/where-we-build/new-jersey.html', '/where-we-build/maryland.html'];
const SEL = (w) => '.nobr, .nav a, .sub-btn, .filter span, .label, .tag, .phase-tag, .when, .colors-btn, .menu-dialog a' + (w >= 640 ? ', .btn, .tour-seg span' : '');   // phones: buttons and segmented labels may wrap (200% text)
const probe = (w) => `(() => [...document.querySelectorAll(${JSON.stringify(SEL(w))})].filter((e) => e.offsetParent && !e.closest('[hidden]') && !e.matches('.sp-card .label, .sp-head .label') && (() => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); const t = []; for (let n; (n = w.nextNode());) { if (!n.textContent.trim()) continue; const r = document.createRange(); r.selectNodeContents(n); t.push(...[...r.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top))); } return t.length > 1 && Math.max(...t) - Math.min(...t) > 6 && ![...e.children].some((c) => getComputedStyle(c).display === 'block'); })()).map((e) => e.className + ': ' + e.textContent.trim().slice(0, 40)))()`;
const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let bad = 0;
for (const w of [320, 390, 1280]) for (const p of paths) {
  await b.goto('http://127.0.0.1:4321' + p, { width: w, height: 844 });
  await b.sleep(900);
  const r = await b.ev(probe(w));
  const tw = await b.ev("[...document.querySelectorAll('.sp-table-wrap')].filter((e) => e.scrollWidth > e.clientWidth).length");
  if (tw > 0) { bad++; console.log(`${w} ${p}  table scrolls sideways inside its box (a cell is cut off)`); }
  const ow = await b.ev('document.documentElement.scrollWidth - innerWidth');
  if (ow > 0) { bad++; console.log(`${w} ${p}  horizontal overflow: ${ow}px`); }
  for (const x of r) { bad++; console.log(`${w} ${p}  ${x}`); }
}
console.log(bad ? `split phrases: ${bad}` : 'split phrases: none');
await b.close();
process.exit(bad ? 1 : 0);
