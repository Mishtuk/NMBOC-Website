// Home hero "drawing first" (hero-r3 section 10): the finished Anchor store at the phi 0 camera as an inline SVG line drawing.
// Generated from the live 3D model, so the drawing and the canvas that replaces it share one projection (nothing jumps).
//   node tools/blueprint.mjs [baseUrl=http://127.0.0.1:4321]   (server running) -> src/partials/blueprint-a.html
// Every edge segment visible at phi 0 (finished-store drawing, context, 5 m grid) is projected to 2D; segments hidden by
// the context buildings are dropped with a depth pass; paths are grouped by build rank for the draw-on.
// The SVG is one height-fitted picture: viewBox height = canvas height, centred on the camera's projection centre.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './qa/cdp.mjs';
import { HERO_K } from '../public/js/hero-core.js';
import { heroHash } from './shoot-models.mjs';   // data-model: the model sources this drawing was made from (tests/hero-model.test.mjs)

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'partials', 'blueprint-a.html');
const base = process.argv[2] || 'http://127.0.0.1:4321';
const W = 2800, H = 1000;   // aspect 2.8 covers the widest frame (1600 x 836 with the model right of the text column)

const b = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
await b.goto(`${base}/tour-dev.html?noteaser`, { width: 1280, height: 800 });
await b.sleep(800);
const segs = await b.ev(`(async () => {
  const THREE = await import('three');
  const { Stage } = await import('/js/tour/stage.js');
  const { readPalette } = await import('/js/tour/theme.js');
  const { rank } = await import('/js/tour/transition.js');
  document.body.innerHTML = '<canvas id="c" style="width:${W}px;height:${H}px"></canvas>';
  const cv = document.getElementById('c');
  const s = new Stage(cv, { antialias: false });
  s.renderer.setPixelRatio(1); s.renderer.setSize(${W}, ${H}, false); s.camera.aspect = ${W / H}; s.camera.updateProjectionMatrix();
  s.applyPalette(readPalette());
  s.setBuilding('A', 6, true);
  s.enableProgress({ k: ${HERO_K} });
  s.setProgress(0);
  s.scene.updateMatrixWorld(true);
  // depth pass: solids only (faces pushed back a little, so an edge never hides behind its own face)
  const lines = [];
  s.scene.traverse((o) => { if (o.isLineSegments || o.isLine) lines.push(o); });
  const vis = lines.map((o) => o.visible);
  lines.forEach((o) => (o.visible = false));
  const cms = [...s.cache.values()].flatMap((c) => c.contact.map((l) => l.mesh)), cvis = cms.map((m) => m.visible); cms.forEach((m) => (m.visible = false));
  const rt = new THREE.WebGLRenderTarget(${W}, ${H}, { type: THREE.FloatType });
  s.scene.overrideMaterial = new THREE.ShaderMaterial({ vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'void main(){ gl_FragColor = vec4(gl_FragCoord.z); }', polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4 });
  const bg = s.scene.background; s.scene.background = null;
  s.renderer.setRenderTarget(rt); s.renderer.setClearColor(0xffffff, 1); s.renderer.clear(); s.renderer.render(s.scene, s.camera); s.renderer.setRenderTarget(null);
  const depth = new Float32Array(${W} * ${H} * 4);
  s.renderer.readRenderTargetPixels(rt, 0, 0, ${W}, ${H}, depth);
  s.scene.overrideMaterial = null; s.scene.background = bg; cms.forEach((m, i) => (m.visible = cvis[i]));
  lines.forEach((o, i) => (o.visible = vis[i]));
  const zAt = (x, y) => { const px = Math.min(${W} - 1, Math.max(0, Math.floor(x))), py = Math.min(${H} - 1, Math.max(0, ${H} - 1 - Math.floor(y))); return depth[(py * ${W} + px) * 4]; };
  // which group (draw-on class) each line object belongs to
  const cls = new Map();
  for (const g of s.cur.groups) {
    const r = rank(g.mat);
    if (g.ghost && g.ghost.visible) cls.set(g.ghost, 'bp-' + (r <= 0 ? 0 : r === 1 ? 1 : r <= 3 ? 2 : 3));
    if (g.from === 0 && g.lines && g.mesh.visible) cls.set(g.lines, 'bp-c');
  }
  cls.set(s.grid, 'bp-grid');
  const out = [];
  const a = new THREE.Vector3(), c = new THREE.Vector3(), p = new THREE.Vector3();
  const proj = (v) => { p.copy(v).project(s.camera); return [(p.x + 1) / 2 * ${W}, (1 - p.y) / 2 * ${H}, p.z * 0.5 + 0.5]; };
  for (const [o, k] of cls) {
    const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 2) {
      a.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
      c.fromBufferAttribute(pos, i + 1).applyMatrix4(o.matrixWorld);
      const pa = proj(a), pc = proj(c);
      const n = Math.max(2, Math.ceil(Math.hypot(pc[0] - pa[0], pc[1] - pa[1]) / 2));
      let run = null;
      const flush = () => { if (run && Math.hypot(run[2] - run[0], run[3] - run[1]) >= 2) out.push([k, ...run.map(Math.round)]); run = null; };
      for (let j = 0; j <= n; j++) {
        const q = proj(new THREE.Vector3().lerpVectors(a, c, j / n));
        const inside = q[0] >= -40 && q[0] <= ${W} + 40 && q[1] >= -40 && q[1] <= ${H} + 40 && q[2] > 0 && q[2] < 1;
        const seen = inside && (q[0] < 0 || q[0] >= ${W} || q[1] < 0 || q[1] >= ${H} || q[2] <= zAt(q[0], q[1]) + 2e-5);
        if (seen) { if (!run) run = [q[0], q[1], q[0], q[1]]; else { run[2] = q[0]; run[3] = q[1]; } } else flush();
      }
      flush();
    }
  }
  const sc = proj(new THREE.Vector3(0, 4, -23));   // store centre: the drawing grows out from here
  return { out, cx: sc[0], cy: sc[1] };
})()`);
await b.close();

// chain segments into polylines per class, drop duplicates, order each class from the store outward
const ORDER = ['bp-grid', 'bp-c', 'bp-0', 'bp-1', 'bp-2', 'bp-3'];
const byCls = new Map(ORDER.map((k) => [k, []]));
const seen = new Set();
for (const [k, x0, y0, x1, y1] of segs.out) {
  const key = x0 < x1 || (x0 === x1 && y0 <= y1) ? `${x0},${y0},${x1},${y1}` : `${x1},${y1},${x0},${y0}`;
  if (seen.has(key)) continue;
  seen.add(key);
  byCls.get(k).push([x0, y0, x1, y1]);
}
const dist = (s) => Math.hypot((s[0] + s[2]) / 2 - segs.cx, (s[1] + s[3]) / 2 - segs.cy);
const pathD = (list) => {
  list.sort((p, q) => dist(p) - dist(q));
  let d = '', cx = null, cy = null;
  for (const seg of list) {
    let [x0, y0, x1, y1] = seg;
    if (x0 === cx && y0 === cy) d += `l${x1 - cx} ${y1 - cy}`;
    else if (x1 === cx && y1 === cy) d += `l${x0 - cx} ${y0 - cy}`, [x1, y1] = [x0, y0];
    else d += `M${x0} ${y0}l${x1 - x0} ${y1 - y0}`;
    cx = x1; cy = y1;
  }
  return d.replace(/l(-?\d+) (-?\d+)/g, (m, x, y) => `l${x}${y.startsWith('-') ? '' : ' '}${y}`);
};
const paths = ORDER.filter((k) => byCls.get(k).length).map((k) => `<path class="bp-l ${k}" pathLength="1" d="${pathD(byCls.get(k))}"/>`).join('');
// one group with an id: the phone strip above the Home lede shows the same drawing through <use href="#bp-a"> (r7 K14)
const svg = `<svg class="bp draw" data-model="${heroHash()}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" focusable="false" aria-hidden="true"><g id="bp-a">${paths}</g></svg>`;
writeFileSync(OUT, svg);
console.log(`blueprint: ${segs.out.length} segments, ${seen.size} kept, ${Math.round(svg.length / 1024)} KB -> ${path.relative(process.cwd(), OUT)}`);
