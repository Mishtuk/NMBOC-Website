# Security review, round 3 (2026-12-04)

Owner: "is there a way to more secure the web pages? I would not like anyone to get information that they're not allowed to in the future. And make sure security is tight on this."

Scope: demo/public (source of every deploy), .work/pages (the public GitHub Pages build, repo Mishtuk/am-concept-d15), demo/tools/build-pages.mjs, demo/tools/serve.mjs, the preview repo's git history. Read-only: no site files changed, nothing committed or pushed, no NMBOC contact, no form submitted.
Checks run: `node --test` in demo/ (138 pass, 0 fail); greps over public/ and .work/pages; SHA-256 of every importmap; sharp metadata + RIFF chunk scan of all 1,064 raster images; `git log --all --name-only` on the preview repo; `gh repo view` for visibility.

**Result: 0 High, 3 Medium, 8 Low, 2 Info.** The static site itself is in good shape; the gaps are in the GitHub Pages preview (no headers there) and in what a future private area will need.

## 1. Current state

| Item | Result | Evidence |
|---|---|---|
| CSP in demo/public/_headers | PASS | `default-src 'self'`, `script-src 'self' 'sha256-nkCf...'` (no unsafe-inline/eval), `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`, `form-action 'self'`, `connect-src 'self'`, `upgrade-insecure-requests` |
| Importmap hash | PASS | All 6 pages with an importmap (index, tour, tour-dev, retail-build-outs, facility-maintenance, commercial-construction) hash to `nkCfdWIhLlS7ErpkUDuErrQjnV8NXIFnNYUB65e7Ao4=` |
| Other inline scripts | PASS | Only `application/ld+json` data blocks (not executed); `ldScript()` escapes `</` (tools/seo-lib.mjs:26). No `on*=` handlers |
| Inline styles | Info | 437 `style="..."` attributes need `style-src 'unsafe-inline'`. Styles run no script; accepted |
| Other headers | PASS | HSTS 1 year, nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy, COOP, X-Robots-Tag noindex |
| Forms | PASS | 3 forms (careers, request-a-bid, request-service), all `method="dialog"`, no `action`; forms.js always `preventDefault()` and only draws a local "Not sent" panel. Validation in forms-core.js (email, phone, ZIP, count, file type/size, 5 photos/10 MB, one resume PDF/Word). Everything typed is written with `textContent`. Honeypot present. No fetch/XHR/sendBeacon with form data |
| URL inputs | PASS | `?issue=` (fixed table, `hasOwnProperty`), `?type=`, `?team=`, `?phase=`, tour hash: all allowlisted, raw value never rendered |
| HTML injection sinks | PASS with 1 Low | Only `innerHTML` is in the tour: ui.js:62 escapes every data value with `esc()`; index.js:252 and :327 put `t.stop / t.playAll / t.play / t.pause` from /data/tour.json in unescaped (L3) |
| Attribute sinks | PASS with 1 Low | brand-viewer.js:78, :96, :106 and panel.js set `href` from same-origin JSON with no scheme check (L4). CSP blocks `javascript:` URLs anyway |
| Third-party requests | PASS | None. Fonts self-hosted, three.js 0.170.0 vendored and pinned (package.json `vendor` script), no CDN, analytics, iframes or embeds. Instagram/Facebook/LinkedIn/linktr.ee/Google Maps are plain links |
| Mixed content | PASS | No `http://` URL in html/js/css/json |
| `target="_blank"` | PASS | 219 in html, all with `rel="noopener"`; brand-viewer's JS link adds `noopener noreferrer` |
| Local server | PASS | serve.mjs binds 127.0.0.1; the earlier `URIError` crash is fixed (400 on bad encoding or NUL) |
| Tests | PASS | 138/138. Gap: headers.test.mjs:30 only checks top-level pages for inline scripts, not projects/, brands/, where-we-build/ (L5) |

## 2. Information exposure

| Check | Result |
|---|---|
| Emails | Only NMBOC's public role inboxes sales@, service@, employment@nmboc.com, plus the placeholder `name@example.com` |
| Phones | Only 888-340-6900 (owner-confirmed 24/7 line). The unverified (215) number and fax are not in public/ |
| Addresses | Only the HQ, 1044 Pulinski Road, Ivyland (public). No staff home addresses |
| Staff names | Leadership on about.html:132-136 and national-accounts.html:140-141 (Folz family, Scott Duretz), sourced from nmboc.com's own leadership list (docs/research/online-presence-2.md:128). Public; keep only while that page lists them |
| EXIF / GPS | PASS. sharp reports no EXIF, XMP, IPTC on any of 1,064 rasters (public/ and .work/pages); a RIFF chunk scan of all 503 media/*.webp finds no EXIF/XMP/ICCP chunk. 5 files contain the bytes "GPS" inside compressed image data (coincidence, not metadata). No jpg/png shipped; SVGs carry no metadata |
| Source maps, .md, OS junk | None in public/ or .work/pages |
| HTML comments | None in built html |
| JS/CSS comments | **117 internal process notes ship** ("owner item 10", "jury call 4", "refine-2", "loop-plan-r1", "W6 review 1", "D19"), e.g. js/viewer-core.js:1, js/tour/index.js:310, css/site.css:885. No names or secrets, but they show how the concept was built and are readable in the public preview repo (L1) |
| Build-only data | public/data/joblog.json is a build input (tools/build.mjs writes it, fill-photos renders it into html); no page fetches it, yet it ships (L2). Its content is already on the pages, so low |
| In-progress jobs | joblog/jobs data names retailers with "In construction" / "Kickoff" stores and towns (e.g. Burlington, Columbia MD). Retailers sometimes keep openings quiet; NMBOC should confirm these are public before launch (M3) |
| tour-dev | Excluded from the preview (build-pages SKIP); never in preview history |
| robots / sitemap | Preview: `Disallow: /`, no sitemap, `noindex` meta on every page. Source robots.txt/sitemap point at www.nmboc.com (D18, launch-ready) |
| Directory listing | Not possible on GitHub Pages or Cloudflare static assets (no index = 404) |
| Preview repo history | 9 commits, author is the GitHub noreply address only; data/media.json, tour-dev, _headers, .md never committed |
| Main repo | Mishtuk/NMBOC-Website is PRIVATE (gh, today). The preview repo Mishtuk/am-concept-d15 is PUBLIC (owner's D17 amendment) |

## 3. GitHub Pages preview: headers

GitHub Pages ignores `_headers` (build-pages.mjs skips it). The built `.work/pages/index.html` has **no CSP meta and no referrer meta** (M1). GitHub itself sends HSTS; nothing else.

Two consequences:
- No CSP on the public preview at all.
- **Referrer leak (M2):** the preview has 34 links to www.nmboc.com and many social links. With the browser default, a click sends `Referer: https://mishtuk.github.io/`, so NMBOC's own analytics would show visits from the owner's GitHub handle before the 60-day review. Use `no-referrer` on the preview.

Note: all of `mishtuk.github.io/*` is one origin, so `'self'` and localStorage are shared with any other Pages site on the account (L8). Meta CSP cannot set `frame-ancestors`, and Pages cannot send X-Frame-Options, so the preview stays frameable (no state-changing actions, so low impact).

**Exact change, demo/tools/build-pages.mjs** (the importmap is prefixed with `/am-concept-d15`, so its hash differs: today `UlOlH6CKyNzvzwSiaVMBDrAaq9843uATYVL8Nu9DXeQ=`; compute it, don't hard-code it). The meta must come before the importmap, so insert right after `<head>`:

```js
import crypto from 'node:crypto';
// GitHub Pages ignores _headers: the preview carries CSP + referrer as the first tags in <head>.
// frame-ancestors is ignored in a meta CSP, so it is dropped here.
const cspBase = /Content-Security-Policy: (.*)/.exec(fs.readFileSync(path.join(src, '_headers'), 'utf8'))[1]
  .replace(/\s*frame-ancestors [^;]*;/, '');
function withMeta(s) {
  const im = /<script type="importmap">([^<]*)<\/script>/.exec(s)?.[1];
  const csp = im ? cspBase.replace(/'sha256-[^']+'/, `'sha256-${crypto.createHash('sha256').update(im, 'utf8').digest('base64')}'`) : cspBase;
  return s.replace(/<head([^>]*)>/i, `<head$1><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="referrer" content="no-referrer">`);
}
const html = (s) => withMeta(paren(srcset(quoted(toPreview(s)))));
```

Add to the preview test in demo/tests/seo.test.mjs:229 loop: `assert.match(s, /^<!doctype html>[\s\S]*?<head[^>]*><meta http-equiv="Content-Security-Policy"/i, f)`, `assert.match(s, /<meta name="referrer" content="no-referrer">/, f)`, and, when the page has an importmap, that the CSP's sha256 equals the hash of that importmap. Then load the preview locally and confirm the tour still renders with no CSP errors in the console.

## 4. Future private areas: Cloudflare production plan

Rule of thumb: **anything private never goes in the static site.** The public site stays plain files; every private thing sits behind a login checked by Cloudflare, not by page JavaScript (hidden links or JS checks protect nothing).

1. **Staff, admin, client portals: Cloudflare Access (Zero Trust, free up to 50 users).** Put them on their own hostname (`portal.nmboc.com`, `admin.nmboc.com`) or path (`/portal/*`) with an Access application: allow by email domain `@nmboc.com` (staff) or an explicit email list per client; one-time PIN or the company's Microsoft/Google login as identity provider; session 8-24 h. The Worker behind it also validates the `Cf-Access-Jwt-Assertion` JWT (team domain + AUD tag), so a request that skips Access is refused. Also put the **preview/staging** host behind Access, so future previews are not public like GitHub Pages.
2. **Forms: one Worker (`/api/forms/*`).** Turnstile widget on each form, token verified server-side with Siteverify before anything else; repeat every forms-core.js rule on the server (import the same module), with length caps and an allowlist of fields; reject unknown fields. Files: check size and magic bytes, not just type/extension; store in a private R2 bucket, never served back publicly. Send via Cloudflare Email Routing / Email Service to sales@/service@/employment@. Rate limit with the Workers Rate Limiting binding (e.g. 5 submissions / 10 min per IP per form) plus a WAF rate-limiting rule on `/api/*`. Return generic errors. CSP changes then: add `https://challenges.cloudflare.com` to `script-src` and `frame-src`, keep `connect-src 'self'`, set `form-action 'self'`.
3. **Secrets only in the Worker environment** (`wrangler secret put TURNSTILE_SECRET`, etc.). Never in the repo, `_headers`, page JS or `wrangler.jsonc` `vars`. `.gitignore` does not cover `.dev.vars` (only `.env*`): add `.dev.vars` when the Worker arrives.
4. **Client documents: private R2 bucket**, no public bucket URL and no r2.dev subdomain. A Worker behind Access checks who is asking and which client they belong to, then streams the object or issues a presigned URL valid for 5-15 minutes. Object keys are random IDs, not names. Resumes: separate bucket with an R2 lifecycle rule to delete after the retention period in privacy.html.
5. **API tokens: least privilege.** One token per job (deploy: "Workers Scripts:Edit" + "Pages:Edit" on that account only; DNS edits separate), with expiry and IP filter where possible; no Global API Key. Owner account: 2FA (hardware key or app), and a second admin so the company is not locked out.
6. **HSTS preload:** first inventory every nmboc.com subdomain (connect.nmboc.com was seen in research) and make sure all serve HTTPS. Then `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` and submit to hstspreload.org. Preloading is hard to undo, so last.
7. **DNSSEC** on (Cloudflare one click; add the DS record at the registrar). **SPF/DKIM/DMARC** for the mail the forms send (`p=quarantine` then `reject`).
8. **WAF:** Cloudflare Managed Ruleset + OWASP core set on (free plan has the Free Managed Ruleset), Bot Fight Mode, "Always Use HTTPS", minimum TLS 1.2, rate-limit rule on `/api/*`.
9. **security.txt** at `/.well-known/security.txt`: `Contact: mailto:<a role inbox NMBOC chooses>`, `Expires:` (under a year), `Preferred-Languages: en`, `Canonical:`. Needs NMBOC to name the inbox.
10. **Supply chain:** keep everything self-hosted (no CDN, so no SRI needed today). Pin exact versions (three 0.170.0 already pinned with a lockfile); `npm audit` and a Dependabot/Renovate check monthly; if a CDN script is ever added, use `integrity=` + `crossorigin`. Turnstile is the one allowed third-party script (cannot take SRI; it is Cloudflare's own).
11. **Logging:** Workers Logs / Logpush for the form Worker (status, form name, rate-limit hits; never the message body, files or personal fields); Access audit logs for logins; Cloudflare security events for WAF. Keep 30-90 days. Alert by email on spikes.
12. **Trusted Types (later):** once the tour's innerHTML uses one policy, add `require-trusted-types-for 'script'` to the CSP so no future code can inject HTML by accident.

Proportionate for a small company: items 1-3, 6-8 are the core; 4 only if client documents are ever shared online; 11-12 are cheap add-ons.

## 5. Prioritized list

### Fix-now (this static repo, today)

| # | Sev | File | Change |
|---|---|---|---|
| F1 | M1 + M2 | demo/tools/build-pages.mjs | Add `withMeta()` from section 3 (meta CSP with the prefixed importmap's hash + `<meta name="referrer" content="no-referrer">`, first in `<head>`); extend the test at demo/tests/seo.test.mjs:229 as described |
| F2 | L2 | demo/tools/build-pages.mjs:15 | Add `'joblog.json'` to `SKIP` so the build-only file is not published (later: write it to demo/data/ like media.json) |
| F3 | L3 | demo/public/js/tour/ui.js:3, tour/index.js:4, :252, :327 | `export const esc = ...` in ui.js; import it in index.js and use `${esc(on ? t.stop : t.playAll)}` and `${esc(p ? t.play : t.pause)}` |
| F4 | L4 | demo/public/js/brand-viewer.js:78, :96, :106 | Only set an href that passes `/^(https:\/\/|\/(?!\/))/.test(u)`; otherwise leave the link hidden |
| F5 | L5 | demo/tests/headers.test.mjs:30 | Walk subfolders (projects/, brands/, where-we-build/) instead of `readdirSync` of the top level only |
| F6 | L7 | demo/public/_headers | Add `  Cross-Origin-Resource-Policy: same-origin` and extend Permissions-Policy to `camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()` |

### Before launch (Cloudflare production)

| # | Sev | Where | Change |
|---|---|---|---|
| B1 | L1 | deploy step | Minify html/css/js at deploy (e.g. `esbuild --minify` for js/css) so the 117 process comments do not ship; keep source unminified in the repo |
| B2 | M3 | joblog.json / jobs.json / project pages | NMBOC confirms in writing that in-construction and kickoff store locations and client names may be public; otherwise show only "Open"/"Complete" jobs |
| B3 | Info | demo/public/_headers | Remove `X-Robots-Tag: noindex, nofollow, noarchive` on the production host only (keep it on any preview host), or the launch-ready SEO of D18 does nothing |
| B4 | L6 | demo/public/_headers | After the subdomain inventory: HSTS `max-age=63072000; includeSubDomains; preload`, then submit for preload |
| B5 | - | new Worker | Forms Worker: Turnstile + server-side validation (reuse forms-core.js) + rate limiting + private R2 for files + secrets via `wrangler secret`; update CSP for challenges.cloudflare.com |
| B6 | - | Cloudflare dashboard | DNSSEC, WAF managed rules, Bot Fight Mode, Always HTTPS, TLS 1.2+, scoped API tokens, 2FA, `/.well-known/security.txt` |
| B7 | M3 | hosting | Any preview/staging host goes behind Cloudflare Access (the D17 preferred option); GitHub Pages cannot restrict access |

### Later

| # | Sev | Change |
|---|---|---|
| X1 | - | Cloudflare Access + JWT-checking Worker for any staff/admin/client area; private R2 + short presigned URLs for client documents |
| X2 | L8 | If the GitHub Pages preview stays: move it to its own origin (custom subdomain or a separate account) so it does not share `mishtuk.github.io` storage and `'self'` with other projects |
| X3 | - | Trusted Types (`require-trusted-types-for 'script'`) once the tour's innerHTML goes through one policy |
| X4 | Info | `style-src 'unsafe-inline'`: move the 437 style attributes to classes/custom properties set from JS, then drop it |
| X5 | - | Monthly `npm audit` / Renovate; Workers Logs + Access audit log review |
