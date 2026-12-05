// which element sticks out at 390 with 200% text?   node demo/tools/qa/overflow.mjs /404.html
import { launch } from './cdp.mjs';
const b = await launch();
await b.goto('http://127.0.0.1:4321' + (process.argv[2] || '/'), { width: 390, height: 844, reduce: true });
await b.ev(`document.documentElement.style.fontSize='200%';0`); await b.sleep(300);
console.log(JSON.stringify(await b.ev(`(()=>{const W=document.documentElement.clientWidth;return {sw:document.documentElement.scrollWidth,W,out:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>W+1&&getComputedStyle(e).position!=='fixed').slice(0,12).map(e=>e.tagName+'.'+e.className+' r='+Math.round(e.getBoundingClientRect().right)+' '+(e.textContent||'').trim().slice(0,30))}})()`), null, 1));
await b.close();
