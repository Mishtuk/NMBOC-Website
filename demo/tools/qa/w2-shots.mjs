// Header QA shots (refine-2 W2): closed / open Services / Colors panel / Menu dialog / theme button, light + dark, true 390 and 1280.
// From repo root: node demo/tools/qa/w2-shots.mjs [page=/]   (server on 127.0.0.1:4321; output .work/shots/r2w2/)
import { launch } from './cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
const page = process.argv[2] || '/';
const tag = page === '/' ? 'home' : page.replace(/\W+/g, '-').replace(/^-|-$/g, '');
const dir = '.work/shots/r2w2'; mkdirSync(dir, { recursive: true });
const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const shot = async (name, clip) => { const r = await b.cdp('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: clip.y || 0, width: clip.width, height: clip.height, scale: 1 } }); writeFileSync(`${dir}/${tag}-${name}.png`, Buffer.from(r.data, 'base64')); };
for (const W of [1280, 1024, 390]) for (const th of ['light', 'dark']) {
  const H = W === 390 ? 844 : 900;
  const open = async () => { await b.goto('http://127.0.0.1:4321' + page, { width: W, height: H, dark: th === 'dark' }); await b.ev(`localStorage.setItem('nmboc-theme','${th}'); true`); await b.goto('http://127.0.0.1:4321' + page, { width: W, height: H, dark: th === 'dark' }); await b.sleep(1800); };
  await open();
  await shot(`${W}-${th}-closed`, { width: W, height: W === 390 ? 844 : 420 });
  if (W >= 1100) { await b.ev(`document.querySelector('.sub-btn').click(); true`); await b.sleep(300); await shot(`${W}-${th}-services`, { width: W, height: 420 }); await b.ev(`document.querySelector('.sub-btn').click(); true`); }
  await b.ev(`document.querySelector('[data-colors-open]:not([style*="none"])') && [...document.querySelectorAll('[data-colors-open]')].find(e=>e.offsetParent).click(); true`); await b.sleep(300);
  await shot(`${W}-${th}-colors`, { width: W, height: W === 390 ? 844 : 700 });
  await b.ev(`[...document.querySelectorAll('[data-colors-open]')].find(e=>e.offsetParent).click(); true`);
  if (W < 1100) { await b.ev(`document.querySelector('[data-menu-open]').click(); true`); await b.sleep(400); await shot(`${W}-${th}-menu`, { width: W, height: H }); await b.ev(`document.querySelector('[data-menu-close]').click(); true`); await b.sleep(200); }
  await b.ev(`window.scrollTo(0, 900); true`); await b.sleep(400);
  await shot(`${W}-${th}-scrolled`, { width: W, height: 300, y: 900 });
  const m = await b.ev(`JSON.stringify({sw: document.documentElement.scrollWidth, strip: document.querySelector('.strip').offsetHeight, head: document.querySelector('.site-head').getBoundingClientRect().height, fab: (()=>{const r=document.querySelector('.theme-fab').getBoundingClientRect(); return [r.x|0,r.y|0,r.width|0,r.height|0]})(), aria: document.querySelector('.theme-fab').getAttribute('aria-label')})`);
  console.log(W, th, m);
}
console.log('logs', b.logs.slice(0, 5));
await b.close();
