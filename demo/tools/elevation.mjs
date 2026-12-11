// Footer store drawing (r8 G11, direction section 4.4): a front elevation of the Anchor store between its two neighbours as one
// inline SVG, made from the live 3D model the same way as the Home hero's drawing (tools/blueprint.mjs: project, pathD).
//   node tools/elevation.mjs [baseUrl=http://127.0.0.1:4321]   (server running) -> src/partials/elev-a.html
// Orthographic, pitch 0, from the lot: 150 m across a 2400 x 600 picture, ground line at y 516. The finished-store lines by build
// rank (el-0 site, el-1 structure, el-2 and el-3 systems and finishes) and the context (el-c: the neighbours, and the storefront's
// glazing lines at the same weight); lines hidden by the neighbours are dropped; no grid; nothing at ground level (the footer's
// own rule is the ground line). No sign lettering: the model has none. Still: no animation, no script.
// The <svg> carries the footer's crop (viewBox 0 296 2400 222, xMidYMax slice): the footer partial only wraps it,
//   <div class="foot-street" aria-hidden="true">{{> elev-a}}</div>, and styles .el-* (track A, order A3).
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { project, byClass, pathD } from './blueprint.mjs';
import { heroHash } from './shoot-models.mjs';   // data-model: the same model sources as the hero drawing (tests/elev-model.test.mjs)

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'partials', 'elev-a.html');
const W = 2400, H = 600, MAX = 5000;   // bytes: the footer may grow every page by 5 KB at most
const segs = await project(process.argv[2] || 'http://127.0.0.1:4321', { W, H, pre: 'el-', ortho: { width: 150, ground: 516, sill: 0.3 } });
const ORDER = ['el-c', 'el-0', 'el-1', 'el-2', 'el-3'];
const { map, kept } = byClass(segs.out, ORDER);
const left = (s) => Math.min(s[0], s[2]);
const paths = ORDER.filter((k) => map.get(k).length).map((k) => `<path class="${k}" d="${pathD(map.get(k), (p, q) => left(p) - left(q) || p[1] - q[1])}"/>`).join('');
const svg = `<svg class="elev" data-model="${heroHash()}" viewBox="0 296 ${W} 222" preserveAspectRatio="xMidYMax slice" fill="none" stroke="currentColor" focusable="false" aria-hidden="true">${paths}</svg>`;
if (svg.length > MAX) throw new Error(`elevation: ${svg.length} bytes (limit ${MAX}); nothing written`);
writeFileSync(OUT, svg);
console.log(`elevation: ${segs.out.length} segments, ${kept} kept, ${svg.length} bytes -> ${path.relative(process.cwd(), OUT)}`);
