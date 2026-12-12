// Texture fingerprint: sha1 of getImageData for every procedural recipe in public/js/tour/real.js with fixed args (maps, bumps, sky bg).
//   node tools/qa/tex-hash.mjs [--save f.json] [--compare f.json]   (server already on 127.0.0.1:4321; one headless Chrome, closed after)
// Two runs on the same code must print identical hashes; after a texture-code change, --compare lists any key whose hash moved.
// Not covered: the sky env map (PMREM render target, GPU-side). Its horizon colour is hashed instead.
import { readFileSync, writeFileSync } from 'node:fs';
import { launch } from './cdp.mjs';
const arg = (n) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : undefined; };
const B = 'http://127.0.0.1:4321';
const b = await launch();
await b.cdp('Page.setBypassCSP', { enabled: true });   // the page's CSP forbids the inline import map
await b.goto(B + '/privacy.html');
const out = await b.ev(`(async () => {
  document.head.append(Object.assign(document.createElement('script'), { type: 'importmap', textContent: '{"imports":{"three":"/js/vendor/three.module.min.js"}}' }));
  const R = await import('/js/tour/real.js'), THREE = await import('three');
  const sha = async (u8) => [...new Uint8Array(await crypto.subtle.digest('SHA-1', u8))].map((x) => x.toString(16).padStart(2, '0')).join('');
  const hashImg = async (c) => sha(c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data);
  const res = {};
  const add = async (k, v) => {   // a texture, or an object of textures ({ map, bump })
    if (v && v.image && v.image.getContext) { res[k] = await hashImg(v.image) + ' ' + v.image.width + 'x' + v.image.height + ' rep ' + v.repeat.x.toFixed(5) + ',' + v.repeat.y.toFixed(5); return; }
    if (v && typeof v === 'object') for (const [n, t] of Object.entries(v)) if (t && t.image) await add(k + '.' + n, t);
  };
  const F = {
    block: () => R.blockTex(), ribbed: () => R.ribbedTex(), stone: () => R.stoneTex(), concrete: () => R.concreteTex(), concreteForm: () => R.concreteTex('#aaa79c', 4, false),
    asphHqL: () => R.asphaltTex({ base: '#3a3b3e', m: 8, cracks: 3, patches: 2, blotches: 8, seed: 5, tracks: true }),
    asphHqR: () => R.asphaltTex({ base: '#403d3a', m: 12, cracks: 4, patches: 2, blotches: 14, seed: 15, tracks: true, lightPatches: 3, stains: 8, sealed: 3 }),
    asphHqY: () => R.asphaltTex({ base: '#65676a', m: 31, S: 1024, cracks: 9, patches: 2, blotches: 9, seed: 25 }),
    asphRetail: () => R.asphaltTex({ base: '#3d3b39', m: 16, cracks: 8, patches: 4, blotches: 8, seed: 5 }),
    asphRoad: () => R.asphaltTex({ base: '#403d3a', m: 24, cracks: 9, patches: 4, blotches: 10, seed: 15, lightPatches: 4, stains: 8, sealed: 4 }),
    asphSI: () => R.asphaltTex({ base: '#38393b', m: 8, S: 512, cracks: 0, patches: 0, blotches: 5, seed: 47 }),
    grass: () => R.grassTex(), grassLush: () => R.grassTex(6, 1024, true), membrane: () => R.membraneTex(), door: () => R.doorTex(), chain: () => R.chainTex(),
    foam: () => R.foamTex(), blob: () => R.blobTex(), ao: () => R.aoTex(), twig: () => R.twigTex(), farm: () => R.farmTex(), farmLush: () => R.farmTex(41, true),
    plasterPanel: () => R.plasterTex({ base: '#ffffff', seed: 51, reveal: 1.8, tile: 3.6 }), plasterEifs: () => R.plasterTex({ base: '#ffffff', seed: 52, tile: 3.6, speck: 5000, grainAmp: 18 }),
    brick: () => R.brickTex(), soil: () => R.soilTex({ m: 16, ruts: false }), gravel: () => R.soilTex({ base: '#8a8780', stones: 1.4, seed: 72, m: 16, ruts: false }), soilRuts: () => R.soilTex(),
  };
  for (const [k, f] of Object.entries(F)) await add(k, f());
  const renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas') });
  for (const dark of [false, true]) for (const clear of [false, true]) {
    const s = R.makeSky(renderer, [0.5, 0.7, 0.5], dark, clear), k = 'sky.' + (dark ? 'dark' : 'light') + '.' + (clear ? 'clear' : 'overcast');
    await add(k + '.bg', s.bg); res[k + '.horizon'] = s.horizon.getHexString();
  }
  return res;
})()`);
await b.close();
if (b.logs.length) console.error('page errors:', b.logs.join(' | '));
const n = Object.keys(out).length;
console.error(`[tex-hash] ${n} hashes`);
const cmp = arg('compare');
if (cmp) { const A = JSON.parse(readFileSync(cmp, 'utf8')); const bad = [...new Set([...Object.keys(A), ...Object.keys(out)])].filter((k) => A[k] !== out[k]); console.error(bad.length ? 'CHANGED: ' + bad.join(', ') : 'all hashes identical'); }
if (arg('save')) writeFileSync(arg('save'), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
process.exit(0);
