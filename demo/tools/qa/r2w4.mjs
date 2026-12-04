// W4 check: colour logo wall, brand viewer (mouse + keyboard), brand page, About wall. Needs Chrome and the server on 127.0.0.1:4321.
//   node demo/tools/qa/r2w4.mjs          shots go to .work/shots/r2w4/ (scaled down)
import { launch } from './cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
const dir = '.work/shots/r2w4f1'; mkdirSync(dir, { recursive: true });
const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const U = 'http://127.0.0.1:4321';
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const key = (k, extra = {}) => b.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k, windowsVirtualKeyCode: { Enter: 13, Escape: 27, Tab: 9 }[k], ...(k === 'Enter' ? { text: String.fromCharCode(13) } : {}), ...extra }).then(() => b.cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: { Enter: 13, Escape: 27, Tab: 9 }[k] }));
const shotEl = async (sel, name, scale = 0.6, pad = 0) => {
  const r = await b.ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({block:'start'}); const r=e.getBoundingClientRect(); return {x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height}})()`);
  await b.sleep(400);
  const x = await b.cdp('Page.captureScreenshot', { format: 'jpeg', quality: 70, captureBeyondViewport: true, clip: { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad), width: r.w + 2 * pad, height: r.h + 2 * pad, scale } });
  writeFileSync(`${dir}/${name}.jpg`, Buffer.from(x.data, 'base64'));
};
const shotView = async (name, scale = 0.6) => { const x = await b.cdp('Page.captureScreenshot', { format: 'jpeg', quality: 70, clip: { x: await b.ev('scrollX'), y: await b.ev('scrollY'), width: await b.ev('innerWidth'), height: await b.ev('innerHeight'), scale } }); writeFileSync(`${dir}/${name}.jpg`, Buffer.from(x.data, 'base64')); };
const lazyAll = () => b.ev('(async()=>{document.querySelectorAll("img[loading=lazy]").forEach(i=>i.loading="eager");await new Promise(r=>setTimeout(r,800));return true})()');

for (const [W, dark] of [[1280, false], [1280, true], [390, false], [390, true]]) {
  const tag = `${W}-${dark ? 'dark' : 'light'}`;
  await b.goto(U + '/', { width: W, height: W === 1280 ? 900 : 844, dark });
  await b.ev(`localStorage.setItem('nmboc-theme','${dark ? 'dark' : 'light'}');true`);
  await b.goto(U + '/', { width: W, height: W === 1280 ? 900 : 844, dark });
  await b.sleep(1500); await lazyAll();
  const wall = await b.ev(`(()=>{const l=[...document.querySelectorAll('.logos .logo-btn')]; const r=l.map(x=>x.getBoundingClientRect()); const cols=new Set(r.map(x=>Math.round(x.y))).size; const first=new Set(r.map(x=>Math.round(x.y))); const perRow=r.filter(x=>Math.round(x.y)===Math.round(r[0].y)).length;
    return {n:l.length, perRow, rows:cols, bg:getComputedStyle(l[0]).backgroundColor, scrollW:document.documentElement.scrollWidth, innerW:innerWidth, broken:[...document.querySelectorAll('.logos img')].filter(i=>!i.naturalWidth).length, minH:Math.min(...r.map(x=>x.height)), minLogoH:Math.min(...[...document.querySelectorAll('.logos .logo-btn img')].map(i=>i.getBoundingClientRect().height))}})()`);
  console.log(tag, JSON.stringify(wall));
  ok(wall.n === 27, `${tag}: 27 tiles`);
  ok(wall.bg === 'rgb(255, 255, 255)', `${tag}: tile is white`);
  ok(wall.broken === 0, `${tag}: no broken logo`);
  ok(wall.scrollW <= wall.innerW, `${tag}: no horizontal scroll`);
  ok(wall.perRow === (W === 1280 ? 6 : 3), `${tag}: ${W === 1280 ? 6 : 3} per row`);
  console.log(tag, 'smallest logo height', wall.minLogoH);
  await shotEl('.logos', `wall-${tag}`, W === 1280 ? 0.5 : 0.8, 8);
  if (tag === '1280-light' || tag === '390-dark') {
    // mouse: a brand with no page (empty), then one with a page
    await b.ev(`document.querySelector('[data-brand="cava"]').scrollIntoView({block:'center'});true`);
    await b.sleep(300);
    const pt = await b.ev(`(()=>{const r=document.querySelector('[data-brand="cava"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
    await b.cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    await b.cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    await b.sleep(1200);
    const e = await b.ev(`({open:!!document.querySelector('dialog.bv[open]'), h2:document.querySelector('.bv-title').textContent, focus:document.activeElement.className, empty:document.querySelector('.pg-empty')?.textContent, visit:document.querySelector('.bv-foot a').href, hidden:document.querySelector('.bv-foot a').hidden})`);
    console.log(tag, JSON.stringify(e));
    ok(e.open && e.h2 === 'CAVA' && e.focus === 'bv-title' && /No job photos for CAVA/.test(e.empty), `${tag}: empty brand opens with focus on the h2`);
    ok(await b.ev(`getComputedStyle(document.querySelector('.bv-page')).display === 'none'`), `${tag}: hidden "Open the page" link is display:none for a brand with no page`);
    await shotView(`viewer-empty-${tag}`, 0.6);
    await key('Escape'); await b.sleep(400);
    const back = await b.ev(`({open:!!document.querySelector('dialog.bv[open]'), at:document.activeElement.dataset.brand, locked:document.documentElement.classList.contains('bv-open')})`);
    ok(!back.open && back.at === 'cava' && !back.locked, `${tag}: Esc closes, focus returns to the logo, scroll lock released`);
    // keyboard: focus the Burlington tile (a link to its page) and press Enter -> viewer
    await b.ev(`document.querySelector('[data-brand="burlington"]').focus();true`);
    await key('Enter'); await b.sleep(1500);
    const v = await b.ev(`({open:!!document.querySelector('dialog.bv[open]'), h2:document.querySelector('.bv-title').textContent, cards:document.querySelectorAll('.bv-card').length, page:document.querySelector('.bv-page').href, pageHidden:document.querySelector('.bv-page').hidden, visit:document.querySelector('.bv-foot a').href, rel:document.querySelector('.bv-foot a').rel, tgt:document.querySelector('.bv-foot a').target, line:document.querySelector('.bv-card .label').textContent, t:document.querySelector('.bv-card-t a').textContent, href:document.querySelector('.bv-card-t a').getAttribute('href'), w:document.querySelector('dialog.bv').getBoundingClientRect().width, h:document.querySelector('dialog.bv').getBoundingClientRect().height, innerH:innerHeight, bad:document.documentElement.scrollWidth>innerWidth})`);
    console.log(tag, JSON.stringify(v));
    ok(v.open && v.h2 === 'Burlington' && v.cards === 2 && /October|November|June/.test(v.line) && v.tgt === '_blank' && /noopener/.test(v.rel) && /noreferrer/.test(v.rel), `${tag}: keyboard opens Burlington, 2 job cards, safe external link`);
    ok(v.h <= v.innerH * 0.9 + 1, `${tag}: dialog fits 90dvh`);
    await b.sleep(500);
    await shotView(`viewer-burlington-${tag}`, 0.6);
    // focus trap: Tab many times stays inside
    for (let i = 0; i < 9; i++) await key('Tab');
    const inside = await b.ev(`!!document.activeElement.closest('dialog.bv')`);
    ok(inside, `${tag}: Tab stays inside the dialog`);
    // View photos opens the photo viewer on top; Esc returns to the brand dialog
    await b.ev(`document.querySelector('.bv-view').focus();true`);
    await key('Enter'); await b.sleep(1500);
    const pv = await b.ev(`({pv:!!document.querySelector('dialog.pv[open]'), bv:!!document.querySelector('dialog.bv[open]')})`);
    ok(pv.pv && pv.bv, `${tag}: View photos opens the photo viewer over the brand dialog`);
    await key('Escape'); await b.sleep(500);
    const after = await b.ev(`({pv:!!document.querySelector('dialog.pv[open]'), bv:!!document.querySelector('dialog.bv[open]'), f:document.activeElement.className, locked:document.documentElement.classList.contains('bv-open')})`);
    ok(!after.pv && after.bv && /bv-view/.test(after.f) && after.locked, `${tag}: photo viewer closes to the View photos button, brand dialog still locked`);
    // hover cycle on a card (pointer)
    if (W === 1280) {
      const c = await b.ev(`(()=>{const r=document.querySelector('.bv-card .frame').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
      await b.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y });
      await b.sleep(2200);
      const hv = await b.ev(`({hov:document.querySelector('.bv-card').classList.contains('is-hov'), on:[...document.querySelectorAll('.bv-card:first-child .slide')].findIndex(s=>s.classList.contains('is-on'))})`);
      ok(hv.hov && hv.on >= 1, `${tag}: card hover zooms out and cycles (slide ${hv.on})`);
      await b.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
    }
    // Esc, then backdrop click closes (mouse)
    await key('Escape'); await b.sleep(400);
    await b.ev(`document.querySelector('[data-brand="burlington"]').click();true`); await b.sleep(900);
    await b.cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: 3, y: 3, button: 'left', clickCount: 1 });
    await b.cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 3, y: 3, button: 'left', clickCount: 1 });
    await b.sleep(400);
    ok(!(await b.ev(`!!document.querySelector('dialog.bv[open]')`)), `${tag}: backdrop click closes`);
  }
}
// brand page
for (const [W, dark] of [[1280, false], [390, true]]) {
  const tag = `${W}-${dark ? 'dark' : 'light'}`;
  await b.goto(U + '/brands/ross-dress-for-less.html', { width: W, height: 844, dark });
  await b.ev(`localStorage.setItem('nmboc-theme','${dark ? 'dark' : 'light'}');true`);
  await b.goto(U + '/brands/ross-dress-for-less.html', { width: W, height: 844, dark });
  await b.sleep(1500); await lazyAll();
  const p = await b.ev(`({h1:document.querySelector('h1').textContent, facts:[...document.querySelectorAll('.facts div')].map(d=>d.textContent), caps:[...document.querySelectorAll('.bp-cap')].map(x=>x.textContent).slice(0,3), nCaps:document.querySelectorAll('.bp-cap').length, quotes:document.querySelectorAll('.bp-quotes li').length, other:document.querySelectorAll('[aria-labelledby=bp-other] .logo-btn').length, scrollW:document.documentElement.scrollWidth, innerW:innerWidth, robots:document.querySelector('meta[name=robots]').content, ld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent)['@type'])})`);
  console.log(tag, JSON.stringify(p));
  ok(p.h1 === 'Our work for Ross Dress for Less' && p.scrollW <= p.innerW && p.other === 4, `${tag}: brand page h1, no overflow, 4 other clients`);
  const full = await b.ev('document.documentElement.scrollHeight');
  const x = await b.cdp('Page.captureScreenshot', { format: 'jpeg', quality: 65, captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: Math.min(full, W === 1280 ? 2600 : 3200), scale: W === 1280 ? 0.4 : 0.5 } });
  writeFileSync(`${dir}/brand-page-${tag}.jpg`, Buffer.from(x.data, 'base64'));
}
// About wall
await b.goto(U + '/about.html', { width: 1280, height: 900 });
await b.sleep(1200); await lazyAll();
const ab = await b.ev(`({n:document.querySelectorAll('#who-h ~ .logos .logo-btn').length, names:document.querySelectorAll('.names').length})`);
ok(ab.n === 27 && ab.names === 0, 'About: same 27-tile wall, old name list gone');
await shotEl('#who-h', 'about-wall-1280-light', 0.45, 10);
console.log('errors:', b.logs.join(' | ') || 'none');
await b.close();
console.log(fails ? `${fails} FAILED` : 'all passed');
process.exit(fails ? 1 : 0);
