// Home hero fallbacks: no WebGL (stills flipbook in the same pinned layout) and no JS (static stacked cards).
//   node demo/tools/qa/hero-fallbacks.mjs [base=http://127.0.0.1:4321]   -> .work/shots/hero/fallback-*.png
import { launch } from './cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';

const base = process.argv[2] || 'http://127.0.0.1:4321';
const dir = '.work/shots/hero';
mkdirSync(dir, { recursive: true });
const out = [];
{
  const b = await launch({ args: ['--disable-3d-apis', '--disable-gpu'] });
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    await b.goto(`${base}/`, { width: w, height: h });
    await b.ev('scrollTo(0, 1); true');
    await b.sleep(2500);
    const y = await b.ev(`(() => { const c = document.getElementById('phase-3').querySelector('.build__card'); const r = c.getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); return scrollY; })()`);
    await b.sleep(1500);
    writeFileSync(`${dir}/fallback-nowebgl-${w}.png`, await b.shot());
    out.push(`no WebGL ${w}: ${await b.ev(`JSON.stringify({ gl: document.querySelector('.build').hasAttribute('data-gl'), flip: document.querySelector('.build__flip .is-on')?.getAttribute('src'), current: document.querySelector('.build__dot[aria-current]')?.getAttribute('href') })`)}`);
  }
  out.push('errors: ' + (b.logs.join(' | ') || 'none'));
  await b.close();
}
{
  const b = await launch();
  await b.cdp('Emulation.setScriptExecutionDisabled', { value: true });
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    await b.goto(`${base}/`, { width: w, height: h });
    await b.sleep(800);
    const H = await b.ev('document.querySelector(".build").offsetHeight').catch(() => 0);
    const r = await b.cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: Math.min(4000, 900 + (H || 3000)), scale: w > 800 ? 0.5 : 0.75 } });
    writeFileSync(`${dir}/fallback-nojs-${w}.png`, Buffer.from(r.data, 'base64'));
  }
  out.push('no JS: captured');
  await b.close();
}
console.log(out.join('\n'));
