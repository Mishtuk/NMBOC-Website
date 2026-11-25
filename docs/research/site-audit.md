# NMBOC site audit (https://www.nmboc.com/)

Audited 2026-11-24, read-only (curl + one web search; no browser, no form submits). Stack: Divi 4.27.9 theme + Divi Pixel plugin + Yoast SEO 28.8 + Ninja Forms, hosted on WP Engine behind Cloudflare. (Not Elementor.)

## Summary

- Content is thin and generic: 82-336 words per page, no case studies, testimonials, project numbers, service states, certifications, insurance, safety (EMR) or work-order-platform info. The Industries page is 117 words and lists headings with no text under them.
- Images are the biggest performance and accessibility problem: the 25th-anniversary PNG is 3.09 MB (13607 px wide, shown ~480 px); gallery loads 184 `<img>` tags all `loading="eager"` (93 unique files, each rendered twice), at least 24.5 MB for the 51 files measured; 29/34 homepage and 184/184 gallery images have no alt.
- SEO basics missing: no meta descriptions, titles are "Page - NMBOC", Open Graph uses the same logo on every page with the page title as og:title, twitter:card only, JSON-LD is generic (Organization/WebSite, not GeneralContractor/LocalBusiness, no address/phone/sameAs), a leftover `/sample-page/` is indexed in the sitemap.
- Conversion paths are weak: one generic contact form, no Request Service/emergency path (despite "24/7 emergency response" on /capabilities/), careers is only a footer-like section on /contact/, 888-242-6100 is a fax number shown unlabeled on /contact/.
- Security headers are almost all absent (no HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy); user enumeration via REST is blocked (401), xmlrpc/readme blocked (403), but `/wp-login.php` is publicly reachable. Viewport tag disables pinch-zoom (accessibility failure).

## Scores

PageSpeed Insights API returned HTTP 429 (daily quota exceeded for the shared key) for both mobile and desktop, so no Lighthouse scores. Estimates from curl:

| Metric | Result | Source |
|---|---|---|
| Lighthouse perf/a11y/best-practices/SEO | Not measured (429). Re-run at pagespeed.web.dev. Expected: perf poor on mobile (image weight), a11y moderate (no alt, zoom disabled), SEO ~80-90 (no meta description) | estimate |
| TTFB / HTML | 0.13-0.30 s; home HTML 153 KB (br), gallery HTML 435 KB, contact 166 KB | curl |
| CSS/JS | 24 files on home, ~180 KB compressed (6 scripts + 8 stylesheets in head; gallery/contact add 5 scripts + 1 css) | curl |
| Home images | 34 `<img>`; measured 49 distinct upload URLs = 2.2 MB, plus 25th-Anniversary-Logo.png 3.09 MB. Est. home weight 5.5-6 MB | curl -sI |
| Home hero/banners | FC-14-scaled.jpg 2560 px wide, 615 KB; two more 1920 px section images | HTML |
| Gallery weight | 51 of 93 unique images measured = 24.5 MB (avg 492 KB; max 1.79 MB). Full page likely 40+ MB | curl -sI |
| Compression / protocol | Brotli on, HTTP/3 advertised (alt-svc h3), Cloudflare cache HIT, `max-age=600` | headers |
| LCP/CLS/TBT | Not measurable without Lighthouse. LCP risk: hero is a 2560 px JPEG; CLS risk: homepage `<img>` mostly lazy with width attrs (ok) but gallery eager | inference |

## 1. Performance

- 25th-Anniversary-Logo.png: https://www.nmboc.com/wp-content/uploads/2026/06/25th-Anniversary-Logo.png = 3,090,922 bytes, `width="13607"` attribute. A 2026/07 copy (25th-Anniversary-Logo-NMBOC.png, 2.93 MB) is the Yoast schema logo. Resize to ~960 px, convert to WebP/SVG: expected under 80 KB.
- Gallery: every `<img>` has `loading="eager"`; the `srcset` lists the same full-size file three times (768w/980w/1024w), so no responsive savings. 184 tags for 93 files means the grid markup is duplicated (likely a Divi Pixel filter/lightbox clone) and doubles DOM size (HTML 435 KB).
- Photos are raw phone/Facebook exports (e.g. `481828764_1162015595492459_4036160339660418365_n-1.jpg` 1.10 MB, `Wilmington-complettion-15.jpeg` 1.79 MB, `Window-Maintenance.jpg` 1.62 MB, `IMG_3372.jpeg` 1.53 MB), 3-5x larger than displayed.
- 14+ client logos on home are 460 px JPGs (fine) but should be one sprite/SVG strip.
- Cheap fixes: WP Engine/Cloudflare Polish + WebP, a lazy-load/optimization plugin (ShortPixel, Imagify) bulk run, fix gallery lazy-load, cache TTL 10 min is short for static assets (check `/wp-content/uploads` headers).

## 2. Security and tech

| Check | Result |
|---|---|
| HTTP to HTTPS | 301 from http://nmboc.com, http://www.nmboc.com, https://nmboc.com (apex 301s; target not verified beyond redirect) |
| HSTS | Absent |
| CSP | Absent |
| X-Frame-Options / X-Content-Type-Options / Referrer-Policy / Permissions-Policy | All absent |
| Server leak | `X-Powered-By: WP Engine`, `Server: cloudflare` (low risk) |
| WP version | No `<meta name="generator">`; version not exposed via readme.html (403). Divi version leaks via `?ver=4.27.9` on assets (normal) |
| `/wp-json/wp/v2/users` | Not exposed: 401 `rest_user_cannot_view` |
| `/xmlrpc.php`, `/readme.html` | 403 (nginx) |
| `/wp-login.php` | 200 publicly reachable (typical; add Cloudflare Access/WAF rate limit or custom login URL) |
| Plugins seen in source | divi-pixel, Yoast SEO (wordpress-seo v28.8), Ninja Forms (form template `nf-form-content`), Google Tag Manager/gtag (no consent banner seen) |
| robots.txt | OK: `Crawl-delay: 10`, `Disallow:` empty, sitemap declared (Yoast). Crawl-delay is ignored by Google, harmless |
| Sitemaps | `/sitemap_index.xml` has page-sitemap + dipi_media_category-sitemap (empty plugin taxonomy, remove). page-sitemap includes `/sample-page/` (live, title "Sample Page - NMBOC"): delete it |
| Canonical | Present, correct, self-referencing on every page |
| Open Graph | og:title/url/type/site_name present; og:image is NBOC-SOLID-LOGO.png (900x600) on every page; no og:description (no meta description to derive from); twitter:card only |
| Favicon | `/favicon.ico` returns 200 with 0 bytes (empty); check a real site icon is set under Customizer |
| JSON-LD | Yoast graph: WebPage, BreadcrumbList, WebSite+SearchAction, Organization (name "NMBOC", logo only). No `GeneralContractor`/`LocalBusiness`, no address, telephone, areaServed, foundingDate, sameAs |
| Legacy URLs | `/contact-us/` and `/about-us/` 301 to new pages (good); `/careers/` redirects to /contact/; `/services/` 404 |
| Viewport | `maximum-scale=1.0, user-scalable=0` blocks zoom (WCAG 1.4.4) |

## 3. Content per page

| Page | Words | H1 | Notes |
|---|---|---|---|
| / | ~309 | 1 ("Built Right. Maintained Right. Delivered Right.") | H1 is a slogan, no keyword (no "commercial general contractor", no location). Heading order H1, H2, H4 (skips H3). Tagline "Your Big Box Retail Specialist" repeated here and on /why-nmboc/. Logo wall has no names/links |
| /capabilities/ | ~336 | 1 | Longest page. H3 then H4 ok. Keyword-stuffed phrases ("Your trusted retail construction company and national facility maintenance company..."). Claims "On-Time Every Time", "In-Store Productivity Audit" (proprietary, never explained) |
| /industries/ | ~117 | 1 | Eight H3s (Big Box Retail ... Property Management Portfolios) with no body text. First H3 is "Ground-Up Commercial Construction", which is a service, not an industry (copy error). Thinnest page |
| /why-nmboc/ | ~259 | 1 | One H2 contains the whole paragraph ("On-Time Delivery and Operational Reliability At NMBOC, schedule performance and on-time delivery are...") because heading and body are merged. Mix of H2/H3/H4 |
| /about-nmboc/ | ~208 | 1 | Names 8 staff (4 Folz family), no photos in text extraction, no bios beyond one line. "Founded in 2001" vs directories saying 1991 (verify; if 1991 is the real date the "25 Years" claim is wrong) |
| /gallery/ | ~82 | 1 | Filter labels only: All, BuildOut, Commercial Construction, Maintenance, Completed Projects |
| /contact/ | ~125 | 1 | Two H4s hold phone numbers; careers section with `mailto:employment@nmboc.com` and a "Submit Your Resume" button that is just a mailto |

Text issues:
- Tagline "Built Right. Maintained Right. Delivered Right." repeats in every footer band and as the home H1.
- Grammar: /about-nmboc/ "Supports daily operations successful project delivery across internal teams..." (missing "for" or "and").
- "BuildOut" (gallery filter) vs "Build Out" elsewhere; "NMBOC" vs "NBOC" in file names (NBOC-SOLID-LOGO.png).
- "Real-time service tracking", "performance reporting and analytics", "work order audits" are claimed but no platform named; this is the main thing a facilities manager will look for.
- Duplicate/boilerplate: slogan, tagline, "operational continuity" phrase on nearly every page.

Missing for a national retail facilities manager:
- Service area (states / regions / self-perform vs trade partners), number of sites or projects, years per client
- Licenses (state contractor licenses, PA HIC/registration), insurance and COI request path, bonding capacity, W-9/vendor onboarding, safety (EMR, TRIR, OSHA 10/30), minority/small-business status
- Response-time SLAs (4-hr emergency, next-business-day), service categories (HVAC, plumbing, electrical, roofing, doors/glass, snow, ADA), after-hours phone/dispatch
- Work-order platform compatibility (ServiceChannel, Corrigo, Facilio, Dispatch etc.)
- Case studies with before/after, scope, size, schedule; named references; testimonials; client logos are unnamed and one (TJ Maxx) is mislabeled
- 13-month warranty has no terms link ("qualifying projects")
- Careers: no jobs list, no application form, not in nav

## 4. Gallery

- Built with Divi Pixel "filterable gallery" (`dipi_filterable_gallery`), 5 filter tabs (All, BuildOut, Commercial Construction, Maintenance, Completed Projects). The filter bar markup is output twice in the HTML.
- 184 `<img>` tags, 93 unique files; each image appears twice. All `alt=""`, all `loading="eager"`. One lightbox (magnific/et_pb_lightbox strings present, 20 matches).
- No captions, project names, locations, client names or dates visible; categories overlap with the "Completed Projects" tab.
- Images are raw uploads, srcset repeats the same URL three times (no real responsive variants). Measured subset: 51 files, 24.5 MB, avg 492 KB, max 1.79 MB.
- Recommendations: ~24-30 curated projects, 1200 px WebP at 80 KB each, real lazy-load, caption + alt per image, one case-study page per featured project.

## 5. Accessibility

- `lang="en-US"` present. Page titles unique. One H1 per page (good).
- Viewport blocks zoom (`user-scalable=0`, `maximum-scale=1`): fails WCAG 1.4.4. Fix in Divi theme options or header.
- No skip-to-content link found.
- Alt text: home 29/34 missing, capabilities 2/5, industries 8/9, why 6/6, about 2/3, gallery 184/184, contact 2/3. `tjmax-1.jpg` alt reads "Club Champion Logo" (copy-paste); `club-champion-logo.jpg` is correct. Decorative vs informative not distinguished (logos need alt = brand name).
- Heading order skips levels (H2 then H4 on home, H1/H3 on capabilities and industries); a paragraph is inside an H2 on /why-nmboc/.
- Contact form is Ninja Forms rendered client-side (`<form>` with `nf-form-content` templates, JavaScript-built). Cannot confirm label association without a browser; verify labels, required markers, error messages.
- Contrast: not measurable without rendering. Check white-on-photo hero text and the light slogan bands; run axe or WAVE.
- Link text: nav is plain words (good); "Learn about our Capabilities" and "Submit Your Resume" are descriptive. Two tel links use different formats (`tel:8883406900` and `tel:888.340.6900`).

## 6. Local SEO and NAP

- Name: "National Maintenance & Build Out Company" (footer/contact), "National Maintenance and Build Out Company" (about/home), "NMBOC" (title suffix, schema). Mixed "&" vs "and".
- Address: 1044 Pulinski Road, Ivyland, PA 18974: consistent on all pages (footer). Not in JSON-LD, no map, no Google Business Profile link.
- Phone: 888.340.6900 (header CTA, footer) vs 888-340-6900 (contact) vs `tel:8883406900`; formats vary. 888-242-6100 on /contact/ is unlabeled; per a web search, directories (Blue Book) list it as fax and an older nmboc.com page labeled it "Fax: 888.242.6100". Label it or remove it. Blue Book also lists local numbers (215) 442-5380 / (215) 850-3828, so NAP differs across directories (https://www.thebluebook.com/iProView/1552441/national-maintenance-build-out-co/subcontractors/locations-contacts/).
- Email: sales@, service@ (both in footer), employment@ (contact only). No info@.
- Search Console/GA: gtag present on all pages; no Search Console verification checked.
- No LocalBusiness/GeneralContractor schema, no `areaServed`, no social/`sameAs`, no review markup.

## Fix list (ranked)

| Issue | Evidence | Impact | Effort | Fixable in WordPress? |
|---|---|---|---|---|
| Compress/resize images, esp. anniversary PNG | 25th-Anniversary-Logo.png 3.09 MB at 13607 px; gallery 24.5 MB+ measured | high | hours | yes (ShortPixel/Imagify, replace file) |
| Gallery: lazy-load, dedupe, alt text, captions | 184 eager imgs, 93 unique, 184/184 empty alt | high | hours | yes (Divi Pixel settings + media library) |
| Add meta descriptions + real titles | Titles "Home - NMBOC"; no `name="description"` on all 7 pages | high | minutes | yes (Yoast) |
| Request Service / emergency path | 24/7 promised on /capabilities/; home has only "Request a Consultation"; only one generic form | high | hours | yes (Ninja Forms, new page, nav button) |
| Add credibility content: service area, insurance/COI, licenses, safety stats, SLAs, work-order platforms, case studies, testimonials | None present; pages 82-336 words | high | days | yes (content) |
| Fix viewport zoom block | `maximum-scale=1.0, user-scalable=0` | high | minutes | yes (Divi header/theme option or child theme) |
| Alt text on all images (logos = brand names), fix TJ Maxx "Club Champion" | 29/34 home missing | med | hours | yes |
| Remove `/sample-page/` from index/sitemap | live, in page-sitemap.xml | med | minutes | yes |
| GeneralContractor/LocalBusiness schema with address, phone, areaServed, sameAs | Only Organization (logo) in JSON-LD | med | hours | yes (Yoast Local/Schema plugin) |
| Per-page OG images + og:description | Same logo on every page | med | hours | yes (Yoast) |
| Security headers (HSTS, XFO, nosniff, Referrer-Policy, CSP) | All absent | med | hours | partly: yes via Cloudflare Transform Rules / WP Engine; no from plugin alone |
| Move careers into nav + own page/form | Only a section at bottom of /contact/, mailto | med | hours | yes |
| Label or remove 888-242-6100 (fax) and standardize phone format | Unlabeled; 3 formats | med | minutes | yes |
| Fill Industries page (text per industry); fix "Ground-Up" listed as industry | 117 words, 8 empty H3s | med | hours | yes |
| Fix heading structure (H1 keyword, no skipped levels, no paragraph in H2) | /why-nmboc/ H2 holds paragraph; H2 to H4 jumps | med | hours | yes |
| Social links + Google Business Profile | No links anywhere | med | minutes | yes |
| Verify founding year (2001 vs 1991 in directories) | Site says 2001 | med | minutes | yes (client answer) |
| Real favicon | `/favicon.ico` 200, 0 bytes | low | minutes | yes |
| Skip link, verify form label association, contrast pass | None found / unverified | med | hours | yes (Divi custom code) |
| Protect wp-login.php (rate limit / Access) | 200 publicly | low | minutes | yes (Cloudflare/WP Engine) |
| Remove empty dipi_media_category sitemap | Present in sitemap index | low | minutes | yes (Yoast) |
| Fix typo "operations successful project delivery" on /about-nmboc/ | text | low | minutes | yes |
| Consent banner for GTM/gtag | gtag on every page | low | hours | yes |
| Run Lighthouse to get real LCP/CLS/TBT | PSI API 429 | low | minutes | n/a |
