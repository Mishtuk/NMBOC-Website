# Security review: concept site (demo/), 2026-12-03

Scope: demo/src/pages, demo/public (html, js, data, _headers), demo/tools/serve.mjs. Read-only review.
Checks run: `node --test` in demo/ (56 pass, 0 fail), grep of built public/, live serve.mjs probe on 127.0.0.1:4399 (stopped afterwards).
Result: **3 FAIL** (all low severity), the rest PASS.

## Items

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | CSP present, strict, no third-party origins | PASS | demo/public/_headers:2 `default-src 'self'`, `frame-src 'none'`, `frame-ancestors 'none'`, `base-uri 'none'`, `object-src 'none'`, `connect-src 'self'`; served live (curl -I) |
| 2 | script-src has no unsafe-inline / unsafe-eval | PASS | _headers:2 `script-src 'self' 'sha256-nkCf...'` only; no inline `<script>` except importmap and ld+json data blocks (headers.test.mjs) |
| 3 | importmap hash correct | PASS | Recomputed SHA-256 of the importmap in every built page that has one (index, tour, tour-dev, retail-build-outs, facility-maintenance, commercial-construction): all match _headers:2 |
| 4 | style-src 'unsafe-inline' | PASS (note) | _headers:2. Needed for `style="--ratio:..."` attributes (index.html, projects.html 56x, tour-dev.html `<style>`). Same value as the kit pattern (BaseWebsiteTemplate/patterns/security-headers.md:9, :51); styles run no script. Not counted as a FAIL |
| 5 | Other headers (HSTS, nosniff, Referrer-Policy, XFO, Permissions-Policy, COOP) | PASS | _headers:3-8; confirmed on live response |
| 6 | No user/URL value reaches innerHTML / insertAdjacentHTML / document.write / eval | PASS | Only innerHTML sinks: tour/ui.js:40 (template with `esc()` at ui.js:3 on every data value), tour/index.js:180 (`''`), :186 and :265 (`icon()` constants plus `t.stop/t.playAll/t.play/t.pause` from same-origin static tour.json, not user input). No sink in forms.js, forms-core.js, hotspots.js, still.js, careers.js, projects.js, panel.js (tests forms.test.mjs:71, pages5.test.mjs:71) |
| 7 | Attribute sinks (href/src from data or URL) | PASS | hotspots.js:51-52 id regex `^[a-c]-[a-z0-9]+$` + encodeURIComponent; panel.js:10,26 hrefs come from fixed lists in home-core.js:5-7; projects.js:57 `img.src` is the page's own `a.thumb` href; careers.js:28 constant |
| 8 | `?issue=` whitelisted | PASS | forms-core.js:60-63 `hasOwnProperty` on fixed ISSUE_TYPES, returns the table value, never the raw string; forms.js:249-262 |
| 9 | `?type=` whitelisted | PASS | projects-core.js:5-8 `TYPES.includes` else `'all'` |
| 10 | `?phase=` whitelisted | PASS | home-core.js:23-26 integer 1..7 else undefined. `#b=&p=&v=` hash (tour/index.js:17-22) goes through nearest()/state validation, never to markup. `?team=` also whitelisted (careers-core.js:6-9) |
| 11 | Forms send nothing anywhere | PASS | 3 forms, all `method="dialog"`, no `action`; forms.js:227-239 `preventDefault()` always, then `showSent()` only draws a local "not sent" panel; no fetch/sendBeacon/XHR/WebSocket with form data (the only fetch calls are GET of /data/*.json) |
| 12 | Honeypot / form text written with textContent | PASS | forms.js:2, :111-117, :129-135; forms.test.mjs:71 |
| 13 | No third-party requests (fonts, CDN, analytics, embeds) | PASS | No `src`/`href` to other origins on script/link/img/iframe/source (grep). Fonts self-hosted (public/fonts/*.woff2), three.js vendored (public/js/vendor), CSS has only data: URIs. No iframes, no Instagram embeds; Instagram/Facebook/LinkedIn/linktr.ee/Google Maps are plain `<a>` links |
| 14 | External links rel="noopener" | PASS | 62 `target="_blank"` anchors across public/*.html, 62 carry `rel="noopener"` |
| 15 | 911 never a tel: link | PASS | Only `tel:+18883406900` appears (59 hits, all identical); 911 is plain text (index.html:73, request-service.html:67); headers.test.mjs asserts it |
| 16 | No HTML comments / COPY source comments in built output | PASS | `grep '<!--' public/*.html` returns nothing; `<!--@ ... -->` markers exist only in src/pages |
| 17 | No client names / addresses in built html or data | PASS (see FAIL 3 for media.json) | No client brand names in public/*.html comments or tour.json; address 1044 Pulinski Road is NMBOC's own public address (about.html:74, footer, JSON-LD in index.html:17) |
| 18 | noindex on pages | PASS | `<meta name="robots" content="noindex">` line 7 of all 14 pages, `noindex, nofollow` on tour-dev.html:6 |
| 19 | No secrets | PASS | grep for key/secret/token/password finds only a CSS comment (site.css:36) and test strings; no .env; .gitignore covers .env, *.pem, *.key, downloads/ |
| 20 | EXIF stripped from photos | PASS | No Exif/XMP marker in any of the 231 public/media files; built by sharp (media-build.mjs) |
| 21 | serve.mjs binds localhost only | PASS | serve.mjs:33 `.listen(port, '127.0.0.1')`; netstat shows `127.0.0.1:4399 LISTENING` |
| 22 | serve.mjs path traversal | PASS | serve.mjs:20-23 `path.normalize` on the root-anchored decoded path plus `startsWith(root)`. Probed `/..%2fpackage.json`, `/%2e%2e/package.json`, `/..%5cpackage.json`, `/..%2f..%2ftools/serve.mjs`, null byte: all 404, nothing outside public/ served |
| 23 | serve.mjs survives malformed requests | **FAIL** | serve.mjs:20 `decodeURIComponent` throws `URIError` on e.g. `GET /%E0%A4%A`; uncaught, the Node process dies (reproduced, then server unreachable) |
| 24 | Private demo not indexable at file level (robots) | **FAIL** | Only HTML has noindex. No `X-Robots-Tag` in _headers and no robots.txt, so media/*.webp (NMBOC photos), data/*.json and JS are not covered if the demo is ever put behind a URL. Also example.com canonical tags (404.html:8 etc.) are harmless but point at a placeholder |
| 25 | Data files shipped to the browser contain only what the pages use | **FAIL** | demo/public/data/media.json is a build input (read only by tools/fill-photos.mjs:20; no page fetches it) yet is served and lists the nmboc.com source URL of every photo, including store/site names in filenames (e.g. `T1479-Hazleton`, `Brandywine`, `Burlington`) |
| 26 | `npm audit` / pinned deps | PASS | devDependencies only (barlow, dm-sans, sharp 0.33.5, three 0.170.0), lockfile present, no postinstall scripts in package.json; nothing from node_modules ships except vendored three.js |
| 27 | Tests | PASS | `node --test` in demo/: 56 tests, 56 pass |

## Fix list (FAIL items only)

1. **serve.mjs crashes on a malformed URL (item 23).** In demo/tools/serve.mjs:20 wrap the decode: replace
   `let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);` with
   `let p; try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400, baseHeaders).end(); return; }`
   and reject a NUL byte: `if (p.includes('\0')) { res.writeHead(400, baseHeaders).end(); return; }`. Add a test that `/%E0%A4%A` returns 400 and the server stays up.
2. **Add X-Robots-Tag (item 24).** In demo/public/_headers, inside the `/*` block add `  X-Robots-Tag: noindex, nofollow, noarchive` (and optionally a `public/robots.txt` with `User-agent: *` / `Disallow: /`). Extend headers.test.mjs to assert it.
3. **Stop serving media.json (item 25).** Move `demo/public/data/media.json` to `demo/data/media.json` (not under public/); change `tools/media-build.mjs:73` to write there and `tools/fill-photos.mjs:20` (`path.join(root,'data','media.json')`) to read from `demo/data/` (adjust `root`). Check fill-photos.test.mjs still passes. Alternatively strip `source` and `sourcePage` from the copy that stays in public/.

Advisory, not failures: escape `t.stop/t.playAll/t.play/t.pause` with `esc()` at tour/index.js:186 and :265 for consistency with ui.js (data is static today); tour-dev.html is a hand-written dev page in public/ with an inline `<style>`, so drop it from any deploy.
