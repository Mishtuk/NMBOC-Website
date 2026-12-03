// Dev smoke test for slice 5 behaviours in headless Chrome (needs `npm run serve`).  node tools/s5-smoke.mjs
import { launch } from './cdp.mjs';
const b = await launch();
const J = async (e) => JSON.parse(await b.ev(`JSON.stringify(${e})`));
try {
  await b.goto('http://127.0.0.1:4321/projects.html?type=construction', { width: 1280, height: 800 });
  await b.sleep(700);
  console.log('projects ?type', await J(`({count:document.querySelector('[data-count]').textContent,checked:document.querySelector('.filter input:checked').value,vis:[...document.querySelectorAll('.gallery > li[data-cat]')].filter(l=>!l.hidden).length})`));
  await b.ev("[...document.querySelectorAll('.gallery > li[data-cat]')].find(l=>!l.hidden).querySelector('a.thumb').click();0"); await b.sleep(300);
  await b.sleep(500);
  await b.ev("document.querySelector('dialog.pv').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));0"); await b.sleep(200);
  console.log('viewer next', await J(`({open:document.querySelector('dialog.pv').open,head:document.querySelector('.pv-title').textContent,cap:document.querySelector('.pv-cap').textContent})`));
  await b.ev("document.querySelector('.pv-close').click();0"); await b.sleep(200);
  console.log('after close', await J(`({open:document.querySelector('dialog.pv').open,focus:document.activeElement.className})`));
  await b.ev("document.querySelector('.filter input[value=\"maintenance\"]').click();0"); await b.sleep(200);
  console.log('filter click', await J(`({count:document.querySelector('[data-count]').textContent,url:location.search,band:!!document.querySelector('.gallery li.recent')})`));
  await b.goto('http://127.0.0.1:4321/careers.html?team=office', { width: 390, height: 844 });
  await b.sleep(900);
  console.log('careers ?team', await J(`({count:document.querySelector('[data-count]').textContent,rows:document.querySelectorAll('[data-roles] li').length,opts:document.querySelector('#f-role').options.length})`));
  await b.ev("document.querySelector('[data-roles] button').click();0"); await b.sleep(300);
  console.log('apply click', await J(`({role:document.querySelector('#f-role').selectedOptions[0].textContent,focus:document.activeElement.id})`));
  await b.ev("document.querySelector('form [type=submit]').click();0"); await b.sleep(300);
  console.log('empty submit', await J(`({sum:!document.querySelector('.err-summary').hidden,items:document.querySelectorAll('.err-summary li').length})`));
  await b.ev(`(()=>{const s=(i,v)=>{const e=document.getElementById(i);e.value=v;};s('f-name','<b>Ann</b>');s('f-phone','888-340-6900');s('f-email','a@b.co');s('f-city','18974');s('f-years','lt1');document.getElementById('f-drv-y').click();document.getElementById('f-auth-y').click();document.getElementById('f-lic-1').click();document.getElementById('f-lic-3').click();document.querySelector('form [type=submit]').click();})();0`); await b.sleep(400);
  console.log('sent', await J(`({h:document.querySelector('.sent h2')?.textContent,hasB:!!document.querySelector('.sent b'),lic:[...document.querySelectorAll('.sent dt')].map(d=>d.textContent+'='+d.nextSibling.textContent).join(' | ')})`));
  await b.goto('http://127.0.0.1:4321/about.html', { width: 1280, height: 800 });
  await b.sleep(500);
  console.log('about tags', await J(`[...document.querySelectorAll('[data-tag]')].map(t=>t.textContent)`));
  console.log('errors', b.logs);
} finally { await b.close(); }
