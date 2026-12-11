// QA shots: chunked full-page screenshots at 1280 and TRUE 390 (CDP device metrics), light/dark, optional palette.
// content-visibility: auto is switched off for the capture (off-screen parts would shoot blank); waiting hidden="until-found" items stay hidden.
// From repo root: node demo/tools/qa/shots.mjs [scheme] [page,keys] [1280-light,390-dark,...]   (server on 127.0.0.1:4321)
import { launch } from './cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
const scheme = process.argv[2] || '';
const only = process.argv[3] ? process.argv[3].split(',') : null;
const modes = process.argv[4] ? process.argv[4].split(',') : ['1280-light','390-light','1280-dark','390-dark'];
const pages = { home: '/', about: '/about.html', careers: '/careers.html', gu: '/commercial-construction.html', fm: '/facility-maintenance.html', feat: '/features.html', na: '/national-accounts.html', priv: '/privacy.html', proj: '/projects.html', rab: '/request-a-bid.html', rs: '/request-service.html', rbo: '/retail-build-outs.html', tour: '/tour.html', e404: '/404.html', news: '/news.html' };
const dir = '.work/shots/qa' + (scheme ? '/' + scheme : ''); mkdirSync(dir, { recursive: true });
const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const probe = String.raw`(() => { const o=[]; o.push('scrollW='+document.documentElement.scrollWidth+' h='+document.documentElement.scrollHeight);
 const small=[...document.querySelectorAll('a,button,input,select,textarea,summary,[role=button]')].filter(e=>{const r=e.getBoundingClientRect(); if(!r.width||!e.offsetParent) return false; const inl = getComputedStyle(e).display==='inline' && e.closest('p,li,dd,td,figcaption'); return !inl && (r.height<44||r.width<44);}).map(e=>(e.tagName+'.'+e.className+':'+(e.textContent||e.value||'').trim().slice(0,24)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)));
 o.push('small:'+small.slice(0,12).join(' ; ')); o.push('the:'+[...document.querySelectorAll('h1,h2,h3')].filter(h=>/^The \w/.test(h.textContent.trim())).map(h=>h.textContent.trim()).join('|')); return o.join('\n'); })()`;
for (const m of modes) {
  const [w, sc] = m.split('-'); const W = +w;
  for (const [k, p] of Object.entries(pages)) {
    if (only && !only.includes(k)) continue;
    await b.goto('http://127.0.0.1:4321' + p, { width: W, height: W === 1280 ? 900 : 844, dark: sc === 'dark' });
    await b.ev(`localStorage.setItem('nmboc-theme','${sc}'); ${scheme ? `localStorage.setItem('nmboc-scheme','${scheme}')` : `localStorage.removeItem('nmboc-scheme')`}; true`);
    await b.goto('http://127.0.0.1:4321' + p, { width: W, height: W === 1280 ? 900 : 844, dark: sc === 'dark' });
    await b.sleep(2500);
    const H = await b.ev('(async()=>{const cv=document.createElement("style");cv.textContent="*:not([hidden]){content-visibility:visible!important}";document.head.append(cv);document.querySelectorAll("img[loading=lazy]").forEach(i=>i.loading="eager");for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,60));} scrollTo(0,0); await Promise.all([...document.images].filter(i=>i.offsetParent).map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,4000)}))); await new Promise(r=>setTimeout(r,400)); return document.documentElement.scrollHeight})()');
    writeFileSync(`${dir}/${k}-${m}.txt`, await b.ev(probe));
    const ch = W === 1280 ? 2000 : 1500; const scale = W === 1280 ? 0.55 : 0.8;
    for (let y = 0, i = 0; y < H && i < 12; y += ch, i++) {
      const r = await b.cdp('Page.captureScreenshot', { format: 'jpeg', quality: 70, captureBeyondViewport: true, clip: { x: 0, y, width: W, height: Math.min(ch, H - y), scale } });
      writeFileSync(`${dir}/${k}-${m}-${i}.jpg`, Buffer.from(r.data, 'base64'));
    }
  }
}
console.log('errors:', b.logs.join(' | ') || 'none');
await b.close();
