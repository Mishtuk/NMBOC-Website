// Dev helper: Projects at 1280 with the lightbox open.  node tools/shoot-lightbox.mjs <out.png>
import fs from 'node:fs';
import { launch } from './cdp.mjs';
const b = await launch();
try {
  await b.goto('http://127.0.0.1:4321/projects.html', { width: 1280, height: 800 });
  await b.sleep(800);
  await b.ev("document.querySelector('.gallery a.thumb').click();0");
  await b.sleep(1200);
  console.log(await b.ev("JSON.stringify({open:document.querySelector('dialog.pv').open,cap:document.querySelector('.pv-title').textContent,n:document.querySelector('.pv-cap').textContent,focusIn:document.querySelector('dialog.pv').contains(document.activeElement),alt:document.querySelector('dialog.pv .pv-img').alt})"));
  fs.writeFileSync(process.argv[2], await b.shot());
} finally { await b.close(); }
