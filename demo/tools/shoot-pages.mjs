// Page shots for review (pages over 8100 px are cut: one Chrome capture repeats the header past ~8000 px): headless Chrome, full page, downscaled PNG (sharp).
//   node tools/shoot-pages.mjs <outDir> [baseUrl=http://127.0.0.1:4321] [name:path:width:scheme[:flag] ...]   (needs `npm run serve`)
//   flags: reduce (prefers-reduced-motion), nowebgl (?nowebgl is not a thing: WebGL is switched off in Chrome), full=0 (viewport only)
//   e.g. home-1280-light:/:1280:light  home-1280-nowebgl:/:1280:light:nowebgl
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { launch } from './cdp.mjs';

const [out = '.', base = 'http://127.0.0.1:4321', ...jobs] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
for (const job of jobs) {
  const [name, url, w, scheme = 'light', ...flags] = job.split(':');
  const width = Number(w);
  const b = await launch({ args: flags.includes('nowebgl') ? ['--disable-gpu', '--disable-3d-apis'] : ['--ignore-gpu-blocklist', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    await b.goto(base + url, { width, height: width < 700 ? 844 : 800, reduce: flags.includes('reduce'), dark: scheme === 'dark' });
    for (let i = 0; i < 60; i++) { if (await b.ev("document.querySelector('[data-stage]') ? !!document.querySelector('[data-stage][data-state]') : true")) break; await b.sleep(250); }
    await b.sleep(1200);
    let clip;
    if (!flags.includes('viewport')) {
      const H0 = await b.ev('document.documentElement.scrollHeight');
      for (let y = 0; y < H0; y += 600) { await b.ev('scrollTo(0,' + y + ')'); await b.sleep(120); }   // lazy photos load
      await b.ev('scrollTo(0,0)');
      await b.ev('Promise.race([Promise.all([...document.images].map(i => (i.loading = "eager", i.decode().catch(() => {})))), new Promise(r => setTimeout(r, 5000))])');   // lazy photos decoded before the shot
      clip = { x: 0, y: 0, width, height: Math.min(await b.ev('Math.ceil(document.documentElement.scrollHeight)'), 8100) };
      for (let i = 0; i < 4; i++) {   // svh-based heights change with the viewport: resize until the page height settles (else the footer is cut and a blank strip trails)
        await b.cdp('Emulation.setDeviceMetricsOverride', { width, height: clip.height, deviceScaleFactor: 1, mobile: false });
        await b.sleep(900);
        const h = Math.min(await b.ev('Math.ceil(document.documentElement.scrollHeight)'), 8100);
        if (h === clip.height) break;
        clip.height = h;
      }
    }
    const png = clip ? Buffer.from((await b.cdp('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 } })).data, 'base64') : await b.shot();
    const dest = path.join(out, `${name}.png`);
    await sharp(png).resize({ width: Math.min(width, 1000) }).png({ compressionLevel: 9 }).toFile(dest);
    console.log(dest, b.logs.length ? 'ERRORS: ' + b.logs.join(' | ') : '');
  } finally { await b.close(); }
}
