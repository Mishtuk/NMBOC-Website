// Protect the built preview before it is shared (owner 2026-12-06: "make sure they can't just rip the website off").
// Run AFTER the normal build:  node demo/tools/build-pages.mjs  then  node tools/protect-pages.mjs [dir]
//   dir          built site to protect in place (default .work/pages)
//   ALLOW_HOSTS  comma list of hosts where the site may run without the warning banner
//                (default "localhost,127.0.0.1,mishtuk.github.io"; add the Cloudflare host when one exists)
// Needs esbuild once:  cd tools && npm install --no-save --no-package-lock esbuild@0.24.2
//
// What it does (a deterrent, not a lock: anything a browser can show can be saved):
//  1. JS: prepends a host check, then minifies (comments and readable names gone). Vendor files are left alone.
//     On any other host, or opened from saved files, every page shows a "concept by Alex Mishtuk, not licensed" banner.
//  2. CSS: minified.
//  3. HTML: comments removed, a copyright meta tag, and a small visible copyright line.
//  4. Adds LICENSE.txt (all rights reserved).
// Does not touch demo/ (Desktop owns it) and never changes the importmap, so the CSP hash stays valid.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

let esbuild;
try { esbuild = await import('esbuild'); } catch {
  console.error('esbuild missing: cd tools && npm install --no-save --no-package-lock esbuild@0.24.2');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.resolve(process.argv[2] ?? path.join(root, '.work', 'pages'));
if (!fs.existsSync(path.join(dir, 'index.html'))) { console.error(`no built site at ${dir}`); process.exit(1); }

const YEAR = 2026;
const OWNER = 'Alex Mishtuk';
const HOSTS = (process.env.ALLOW_HOSTS ?? 'localhost,127.0.0.1,mishtuk.github.io').split(',').map((h) => h.trim()).filter(Boolean);
const NOTICE = `Concept design © ${YEAR} ${OWNER}. All rights reserved. Not the official NMBOC website.`;

// Runs once per page (flag on window). Shows a fixed banner and a faint diagonal watermark when off an allowed host.
const guard = `(()=>{try{if(typeof document==="undefined"||window.__amGuard)return;window.__amGuard=1;
const H=${JSON.stringify(HOSTS)},h=location.hostname;if(h&&H.some(x=>h===x||h.endsWith("."+x)))return;
const show=()=>{const b=document.createElement("div");b.setAttribute("role","note");
b.textContent=${JSON.stringify(`Concept design by ${OWNER} · © ${YEAR} · All rights reserved · Not licensed for use on this site`)};
Object.assign(b.style,{position:"fixed",left:"0",right:"0",bottom:"0",zIndex:"2147483647",padding:"10px 14px",background:"#b00020",color:"#fff",font:"600 14px/1.3 system-ui,sans-serif",textAlign:"center"});
const w=document.createElement("div");w.setAttribute("aria-hidden","true");
w.textContent=(${JSON.stringify(`CONCEPT · ${OWNER.toUpperCase()} · NOT LICENSED   `)}).repeat(400);
Object.assign(w.style,{position:"fixed",inset:"-50%",zIndex:"2147483646",pointerEvents:"none",transform:"rotate(-24deg)",color:"rgba(176,0,32,.13)",font:"700 22px/2.6 system-ui,sans-serif",wordSpacing:"14px",overflow:"hidden"});
document.body.append(w,b)};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",show):show()}catch(e){}})();\n`;

const isVendor = (f) => f.split(path.sep).includes('vendor');
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = path.join(d, e.name);
    e.isDirectory() ? walk(p) : files.push(p);
  }
})(dir);

const count = { js: 0, css: 0, html: 0, skipped: 0 };
for (const f of files) {
  const ext = path.extname(f);
  if ((ext === '.js' || ext === '.mjs') && !isVendor(f)) {
    const src = fs.readFileSync(f, 'utf8');
    if (src.includes('__amGuard')) { count.skipped++; continue; }   // already protected: running twice is safe
    const { code } = await esbuild.transform(guard + src, { loader: 'js', minify: true, legalComments: 'none', charset: 'utf8', target: 'es2022' });
    fs.writeFileSync(f, `/* ${NOTICE} */\n${code}`);
    count.js++;
  } else if (ext === '.css' && !isVendor(f)) {
    const css = fs.readFileSync(f, 'utf8');
    if (css.startsWith(`/* ${NOTICE} */`)) { count.skipped++; continue; }
    const { code } = await esbuild.transform(css, { loader: 'css', minify: true, legalComments: 'none', charset: 'utf8' });
    fs.writeFileSync(f, `/* ${NOTICE} */\n${code}`);
    count.css++;
  } else if (ext === '.html') {
    let s = fs.readFileSync(f, 'utf8');
    if (s.includes('name="copyright"')) { count.skipped++; continue; }
    s = s.replace(/<!--[\s\S]*?-->/g, '');
    s = s.replace(/<head([^>]*)>/i, `<head$1><meta name="copyright" content="${NOTICE}">`);
    const line = `<p class="am-notice" style="margin:1rem auto 0;font-size:.75rem;opacity:.7;text-align:center">${NOTICE}</p>`;
    const at = s.lastIndexOf('</footer>');
    s = at >= 0 ? s.slice(0, at) + line + s.slice(at)
      : s.replace(/<\/body>/i, `<p class="am-notice" style="position:fixed;right:8px;bottom:4px;margin:0;font-size:.7rem;opacity:.6;z-index:5">${NOTICE}</p></body>`);
    fs.writeFileSync(f, `<!-- ${NOTICE} -->\n${s}`);
    count.html++;
  }
}
fs.writeFileSync(path.join(dir, 'LICENSE.txt'),
  `Copyright (c) ${YEAR} ${OWNER}. All rights reserved.\n\nThis is a concept design shared for viewing only. No permission is given to copy, host, modify,\nreuse or distribute any part of it (code, design, text, 3D models or images) without written permission\nfrom ${OWNER}. Photos and logos of other companies belong to their owners.\n`);
console.log(`protected ${path.relative(process.cwd(), dir) || '.'}: ${count.js} js, ${count.css} css, ${count.html} html (${count.skipped} already done); allowed hosts: ${HOSTS.join(', ')}`);
