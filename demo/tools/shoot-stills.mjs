// Usage: node demo/tools/shoot-stills.mjs [posters|lines|all] [baseUrl=http://127.0.0.1:4321]   (server running; needs sharp)
// W6 stills from the live 3D model (headless Chrome through tools/qa/cdp.mjs, sharp writes WebP):
//   posters  Home first view of the Ivyland HQ, light and dark: media/model-hq{,-dark}-{480,960,1600}.webp (16:10)
//   lines    line drawings for the Project models cards: media/model-line-{a,b,c}-{1..4}-{480,960}.webp (4:3), each store
//            framed to its own bounds with an 8% margin from 4 azimuths, black lines on a clear ground (the page tints them)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { launch } from './qa/cdp.mjs';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'media');
const [what = 'all', base = 'http://127.0.0.1:4321'] = process.argv.slice(2);
const AZ = [35, 125, 215, 305];   // degrees round the store, 35 = front-right
const EL = 28;

// Each sharp step gets its own buffer: sharp runs its operations in a fixed order, not the order they are chained in.
async function linesWebp(png, w, name) {
  const h = (w * 3) / 4;
  const neg = await sharp(png).greyscale().negate().png().toBuffer();
  const blur = await sharp(neg).blur(w < 900 ? 1.1 : 0.7).png().toBuffer();   // thicken the 1px lines so they read on a 280px card
  const thick = await sharp(blur).linear(w < 900 ? 6 : 4, 0).png().toBuffer();
  const small = await sharp(thick).resize(w, h, { fit: 'cover' }).png().toBuffer();
  const a = await sharp(small).linear(w < 900 ? 1.6 : 1.2, 0).extractChannel(0).raw().toBuffer();
  const img = sharp({ create: { width: w, height: h, channels: 3, background: '#000' } }).joinChannel(a, { raw: { width: w, height: h, channels: 1 } });
  const buf = await img.webp({ quality: 80, alphaQuality: 80, effort: 6 }).toBuffer();
  await sharp(buf).toFile(path.join(OUT, `${name}-${w}.webp`));
  return `${name}-${w} ${Math.round(buf.length / 1024)}KB`;
}

async function photoWebp(png, w, name) {
  const buf = await sharp(png).resize(w, (w * 10) / 16, { fit: 'cover' }).webp({ quality: 80, effort: 6 }).toBuffer();
  await sharp(buf).toFile(path.join(OUT, `${name}-${w}.webp`));
  return `${name}-${w} ${Math.round(buf.length / 1024)}KB`;
}

// The pad's own pieces (building, drive-thru lane, the lot in front): its poles, trees and neighbours would leave it small.
const OWN = { c: { lo: [-28, 0, -16], hi: [17, 7.5, 23], hideContext: true } };

// In the page: frame the current building's own pieces (not the context) from azimuth az, 8% margin, then draw lines only.
const FRAME = (az, own) => `(() => {
  const st = window.tour._stage(), cam = st.camera, V = cam.position.constructor;
  const own = ${JSON.stringify(own || null)};
  for (const g of st.cur.groups) if (g.from === 0) g.mesh.visible = !(own && own.hideContext) && g.mesh.visible;
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  if (own) { lo = own.lo; hi = own.hi; } else for (const g of st.cur.groups) {
    if (!g.mesh.visible || g.from === 0 || !g.lines) continue;   // only what draws a line (fade planes have none)
    const geo = g.mesh.geometry; geo.computeBoundingBox();
    const b = geo.boundingBox;
    lo = [Math.min(lo[0], b.min.x), Math.min(lo[1], b.min.y), Math.min(lo[2], b.min.z)];
    hi = [Math.max(hi[0], b.max.x), Math.max(hi[1], b.max.y), Math.max(hi[2], b.max.z)];
  }
  const c = new V((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2);
  const corners = [];
  for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) corners.push(new V(x, y, z));
  const a = ${az} * Math.PI / 180, e = ${EL} * Math.PI / 180;
  const dir = new V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
  st.setAutoRotate(false); st.controls.enabled = false; st.tween = null; st.cancelReturn();
  cam.clearViewOffset(); cam.fov = 36; cam.aspect = 4 / 3; cam.updateProjectionMatrix();
  const fits = (d) => { cam.position.copy(c).addScaledVector(dir, d); cam.lookAt(c); cam.updateMatrixWorld();
    return corners.every((p) => { const q = p.clone().project(cam); return Math.abs(q.x) <= 0.92 && Math.abs(q.y) <= 0.92 && q.z < 1; }); };
  let near = 5, far = 800;
  for (let i = 0; i < 40; i++) { const m = (near + far) / 2; if (fits(m)) far = m; else near = m; }
  fits(far);
  st.controls.target.copy(c);
  st.dirty = true; st.kick();
  return Math.round(far);
})()`;

const b = await launch({ args: ['--ignore-gpu-blocklist', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const report = [];
  if (what === 'all' || what === 'lines') {
    await b.goto(`${base}/tour-dev.html?noteaser`, { width: 1100, height: 900, reduce: true });
    for (let i = 0; i < 100 && !(await b.ev("document.documentElement.dataset.ready === '1'")); i++) await b.sleep(100);
    await b.ev(`(() => { const s = document.createElement('style');
      s.textContent = '#tour .tour-stage{aspect-ratio:auto!important;width:960px!important;height:720px!important;max-height:none!important;border:0!important;border-radius:0!important}'
        + '#tour .tour-hotspots,#tour .tour-hint,#tour .tour-tools,#tour .tour-pad,#tour .tour-card,#tour .tour-pause,#tour .tour-band,#tour .tour-phase-flag{display:none!important}'
        + 'main{max-width:none!important;padding:0!important}header,h2,#teaser,[data-still]{display:none!important}#tour .tour-stage::after{display:none}';
      document.head.append(s); window.dispatchEvent(new Event('resize')); return 1; })()`);
    await b.sleep(600);
    for (const k of ['a', 'b', 'c']) {
      await b.ev(`(() => { const t = window.tour; t.setBuilding('${k.toUpperCase()}'); t.setPhase(6); return 1; })()`);
      await b.sleep(800);
      for (let v = 0; v < AZ.length; v++) {
        const d = await b.ev(FRAME(AZ[v], OWN[k]));
        await b.ev("window.tour.lineArt('#ffffff'); 1");
        await b.sleep(700);
        const rect = await b.ev("(() => { const r = document.querySelector('#tour .tour-stage').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()");
        const png = await b.shot(rect);
        for (const w of [960, 480]) report.push(`${await linesWebp(png, w, `model-line-${k}-${v + 1}`)} (d ${d} m)`);
        await b.ev('window.tour.lineArt(null); 1');
      }
    }
  }
  if (what === 'all' || what === 'posters') {
    for (const theme of ['light', 'dark']) {
      const opts = { width: 1280, height: 900, reduce: true, dpr: 1.32, dark: theme === 'dark' };
      await b.goto(`${base}/`, opts);
      await b.ev(`localStorage.setItem('nmboc-theme','${theme}'); 1`);
      await b.goto(`${base}/`, opts);
      for (let i = 0; i < 100 && (await b.ev("document.querySelector('[data-stage]').dataset.state || ''")) !== '3d'; i++) await b.sleep(150);
      // the band keeps its place (the model frames below it, as live) but is not drawn into the still
      await b.ev(`(() => { const s = document.createElement('style'); s.textContent = '.stage-text,.tour-band,.tour-phase-flag{visibility:hidden!important}.frame::before,.frame::after{display:none!important}'; document.head.append(s); return 1; })()`);
      await b.sleep(1500);
      const rect = await b.ev("(() => { const r = document.querySelector('.stage-media canvas').getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; })()");
      const png = await b.shot(rect);
      for (const w of [1600, 960, 480]) report.push(await photoWebp(png, w, theme === 'dark' ? 'model-hq-dark' : 'model-hq'));
    }
  }
  console.log(report.join('\n'));
  if (b.logs.length) console.log('page errors:', b.logs.join(' | '));
} finally {
  await b.close();
}
