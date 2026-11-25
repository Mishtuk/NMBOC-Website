# nmboc.com whole-site crawl

2026-11-25. Read-only. Extends `site-audit.md` and `kit-standards-comparison.md`; checked against `PROPOSAL.md` v4.
Raw files (gitignored): `.work/check-site-all.txt`, `.work/pages.json`, `.work/net2.json`, `.work/html/`.

## Method

- URL list: `sitemap_index.xml` gives 2 child sitemaps, 12 URLs (8 pages, 4 `/dipi_media_category/` pages).
  Nav and footer add no other internal URL. **Whole site = 12 live pages**, all HTTP 200 (plus one 404 test).
- Fetched each page once with a normal Chrome User-Agent, then parsed the saved HTML (title, description,
  headings, words, images, links, JSON-LD, canonical, robots, og). Word count = visible text between header and footer.
- HEAD for all 144 unique image files (including CSS backgrounds). Cloudflare answered 429 to 31 of them at 1 request
  a second, so those were retried at 1 request per 10.5 s (robots.txt says `Crawl-delay: 10`); all 144 then returned 200.
- Links: every internal link is one of the 12 pages (200). External: biondocreative.com (200). `/wp-admin/` (linked
  from `/sample-page/`) answers 302 to the login page. mailto and tel links are not testable.
- 404 test: one made-up URL, fetched twice (second time only to save the full page).
- Kit checker: `check-site.mjs --live https://www.nmboc.com` on all 12 paths, headless Chrome 158 launched fine.
  Not looked at by eye in a browser; no screenshots. A real person's view of layout is still needed.

## Per-page table

All 12: no meta description, no og:description, og:image is the same `NBOC-SOLID-LOGO.png`, canonical correct,
`index, follow`, title pattern "Page - NMBOC", viewport blocks zoom (`user-scalable=0`), no iframe, video, map or PDF link.
Images are `<img>` tags; "empty" = `alt=""`; MB = decimal, unique files.

| Path | H1 | Words | Imgs (empty alt, eager) | Image MB | Heading and other problems |
|---|---|---|---|---|---|
| / | Built Right. Maintained Right. Delivered Right. | 274 | 34 (29, 0) | 6.05 | h2 to h4 twice; slogan h1 with no keyword; 27-logo wall has no names; CTAs: Request a Consultation twice, one phone button |
| /sample-page/ | Sample Page | 157 | 2 (2, 0) | 0.02 | WordPress placeholder text, link to `/wp-admin/`, in sitemap, not linked |
| /gallery/ | Gallery | 47 | 184 (184, 182) | 52.37 | 93 unique files, each twice; no captions; 2 headings only |
| /contact/ | Connect With NMBOC | 97 | 3 (2, 0) | 0.61 | address and phones are h4s (h2 to h4); form needs JavaScript; 888-242-6100 unlabeled plain text; resume "button" is a mailto |
| /capabilities/ | Commercial Construction & National Facility Maintenance Services | 301 | 5 (2, 0) | 1.69 | h1 to h3; "On-Time Every Time", "Real-time service tracking", "proprietary In-Store Productivity Audit" |
| /industries/ | Industries We Serve | 82 | 9 (8, 0) | 1.39 | h1 to h3; intro paragraph sits under the "Ground-Up Commercial Construction" heading; 7 more headings with no text |
| /why-nmboc/ | Why NMBOC | 224 | 6 (6, 0) | 4.08 | one h2 holds a 95-word paragraph; h2 to h4; stock photo; 2.09 MB Facebook export |
| /about-nmboc/ | About NMBOC | 173 | 3 (2, 0) | 2.96 | 8 leaders, text only, no photos; 2.93 MB 13,607 px logo; typo "operations successful project delivery" |
| /dipi_media_category/buildout/ | No Results Found | 24 | 2 (2, 0) | 0.02 | live and indexable, in sitemap, linked from nowhere; title "BuildOut Archives - NMBOC"; JSON-LD CollectionPage |
| /dipi_media_category/commercial-construction/ | No Results Found | 24 | 2 (2, 0) | 0.02 | same |
| /dipi_media_category/completed-projects/ | No Results Found | 24 | 2 (2, 0) | 0.02 | same |
| /dipi_media_category/maintenance/ | No Results Found | 24 | 2 (2, 0) | 0.02 | same |

Whole site: 254 `<img>` tags, 243 with `alt=""` (96%), 182 eager (all in the gallery). 144 unique files = 71.9 MB;
65 are over 500 KB and 11 over 1 MB. Largest: `Trifold-FC-Image-2-scaled.png` 3.19 MB (gallery), `25th-Anniversary-Logo.png`
3.09 MB (home), `25th-Anniversary-Logo-NMBOC.png` 2.93 MB (about, also the Yoast schema logo),
`145631941_..._n.jpg` 2.09 MB (why), `Wilmington-complettion-15.jpeg` 1.88 MB, `Window-Maintenance.jpg` 1.70 MB.

## Site-wide findings

1. **One menu, one footer, built as Divi Theme Builder templates** (body class `et-tb-has-header`, `et-tb-has-footer`).
   Nav: Home, Capabilities, Industries, Why NMBOC, About NMBOC, Gallery, Contact (7 flat links, no CTA, no phone).
   Footer: name, address, one phone, sales@ and service@ emails, "(c) 2026 NMBOC. Web Design by Biondo Creative".
   No footer links to pages, Careers, privacy policy, accessibility statement or social profiles. Editing the
   header and footer template once changes all 12 pages.
2. **Conversion buttons exist on the home page only.** "Request a Consultation" appears twice on `/` and nowhere else.
   The 6 inner pages (capabilities, industries, why, about, gallery, contact) have no button. The phone is a button only on the home hero; elsewhere it is small footer text.
   No Request Service, Emergency or Careers link on any page. Careers is one paragraph at the bottom of /contact/.
3. **Orphans:** `/sample-page/` and the 4 `/dipi_media_category/` pages are in the sitemap and linked from nowhere.
   Linked but not in the sitemap: none.
4. **404 behaviour:** a real HTTP 404 (good), page title "Page not found - NMBOC", full nav and footer. The body is
   blog wording: h1 "No Results Found", "Try refining your search, or use the navigation above to locate the post."
   No search box, no phone, no Request Service link. The 4 archive pages show the same h1.
5. **Heading outline:** skipped levels on 5 of the 8 real pages; h4 used for styling (phone numbers, card titles).
   Always exactly one h1. Industries and Capabilities go h1 to h3.
6. **Alt text:** 11 of 254 images have any alt. Header logo link and footer logo have `alt=""` so the logo link has
   no name. `tjmax-1.jpg` says "Club Champion Logo". 27 client logos, no names for screen readers or search.
7. **Structured data and sharing:** every page has WebPage, BreadcrumbList, WebSite, Organization (name and logo only).
   No address, phone, area served or social links. Same share image everywhere. `/favicon.ico` is 200 and 0 bytes.
8. **No documents:** no PDF, brochure, capability statement or vendor packet to download anywhere.
9. **No security headers** on any response (no HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy). `robots.txt`
   is fine (`Disallow:` empty, sitemap listed, `Crawl-delay: 10`). Google tag `G-FGM0B2M5SK` loads on every page with no
   consent notice and there is no privacy policy page to link to.
10. **Stock photo:** `shutterstock_2684541559-scaled.jpg` is full width on /why-nmboc/ and its `-1` copy is in the gallery
    (10 mentions). It shows an empty steel-frame building shell with two lifts, no people, no brand.
    The file name says Shutterstock. I cannot tell whether the agency licensed it or whether it is an NMBOC job.

## Kit checker summary (12 pages, FAIL, 78 problems)

| Rule | Pages | Problems | Notes |
|---|---|---|---|
| Visible focus ring, 390 px | 12 | 12 | menu, buttons, footer links, form fields |
| Visible focus ring, 1280 px | 12 | 12 | whole main menu |
| Image or link with no accessible name | 12 | 14 | home 3 (logo, 2 card links), others 1 (logo) |
| `transition: all` on links | 12 | 12 | low priority |
| Meta description missing | 12 | 12 | |
| Motion under reduced motion | 6 | 6 | `fadeTop` on 5 pages, `transform` on the gallery |
| Tap targets under 48 px (390) | 2 | 2 | home 3 card links, contact 4 email links (24 px tall) |
| Page top spacing (kit layout rule) | 5 | 5 | sample page and 4 archives; not a real-site issue |
| Duplicate h1/h2 across pages | 3 | 3 | the 4 archives share "No Results Found" |

The first 4 pages (`/`, gallery, contact, capabilities) total 28, matching the 2026-11-24 run. The 50 new problems
come from the other 8 pages and are the same theme-wide causes, plus 8 that come only from the 4 archive pages and
the sample page. Passes on all 12: overflow 320 to 1600 px and at 200% text, contrast, one h1, lang, title,
canonical, JSON-LD parses, no console errors, same-site links resolve, no flashing, no "The" headings, input labels.
The checker does not flag the zoom block; the HTML shows it on all 12.

## Persona gaps

**Facility manager (needs service now).** Cannot find: a labeled 24/7 or emergency number (the one number is also the
sales number), a Request Service path, which trades are covered, response times, states covered, how to open a work
order, a named service contact (Brian Folz is VP of Service Operations but the only route is a shared inbox).
Would doubt: "real-time service tracking" with no portal, platform or sample report; "nationwide" with one office address.

**Procurement reviewer (vetting a vendor).** Cannot find: insurance and COI, W-9, licenses by state, EMR or safety
record, bonding, references, case studies, project sizes or counts, subcontractor share (about page says "vetted national
trade partner network" but never says what NMBOC self-performs), prequal platforms, warranty terms.
Gallery has 93 photos with no brand, place, date or scope, so none can be used as proof. Would doubt: the stock photo,
"nationally recognized" with no award or source, "Founded 2001" (directories say 1991), warranty "on qualifying projects".

**Technician job seeker (phone).** Cannot find: Careers in the menu or footer (it is the last paragraph of /contact/), open
roles, trades wanted, pay, benefits, overtime, travel, shift, location, or an apply form. The only path is "email a PDF
resume" to employment@ (the button opens an email app). Does not know whether NMBOC is hiring HVAC, electrical or general labor.

## Claims that need proof

| Claim (page) | Problem | Suggested fix |
|---|---|---|
| "On-Time Every Time" (capabilities); "schedule performance and on-time delivery are not goals. They are standards" (why) | Absolute, no figure | A real on-time rate with year, or "we plan every job to the schedule" |
| "Real-time service tracking", "performance reporting and analytics" (capabilities) | No platform, portal or sample | Name the platform clients see, or say "status updates by phone and email" |
| "proprietary In-Store Productivity Audit" (capabilities and why) | Never explained; described differently on the two pages | One short description of what it is, with one example |
| "Work order audits", "service response analytics", "Every outcome verified" (why) | No evidence | One example of a report, or cut |
| "13-month warranty ... qualifying projects" (home, why) | "Qualifying" undefined, no terms | Link a one-paragraph warranty summary |
| "nationally recognized" (about), "National coverage", "nationwide" (many) | No states, no source | List states served; name any recognition or drop it |
| "Founded in 2001 ... 25 years" (home, about) | Directories show 1991 | Confirm the year once (proposal already lists this) |

## Gap check against PROPOSAL v4

| Finding | Status |
|---|---|
| No Request Service or Emergency path; phone not in header | In proposal, section 1 |
| One template edit reaches all 12 pages (header and footer are Theme Builder) | New (effort detail) |
| Inner pages have no call to action at all | New |
| No service area, proof, vendor documents, case studies | In proposal, section 2 |
| Careers hidden, no roles, no apply form | In proposal, section 3 |
| Meta descriptions, titles, sample page, schema, favicon, share image | In proposal, section 4 |
| Empty alt (243 of 254), TJ Maxx alt, headings, zoom, skip link | In proposal, section 6 (counts updated here) |
| Anniversary logo 3 MB, gallery 52 MB | In proposal, section 5; a second logo copy and a 3.19 MB PNG are new |
| 4 live "No Results Found" archive pages | Refines section 8 ("empty media-category sitemap") |
| 404 page wording | New |
| Stock photo on /why-nmboc/ and in the gallery | New |
| Unproven claims (table above) | New in the proposal (in `site-audit.md` only) |
| No privacy policy; footer has no links | New (consent banner is in section 7) |
| Leaders have no photos or contact route | New (only in `site-requirements.md`) |
| Security headers, login page | In proposal, section 7 |

## New for the proposal

1. **Add a closing "Request Service / Request a Consultation / Call" band and a header phone button once, in the
   Theme Builder.** Evidence: conversion buttons are on `/` only; the other 11 pages have no button; header is 7 links.
   Fix: Divi Theme Builder, edit the Global Header (phone and Request Service) and Global Footer (CTA row plus links to
   Careers and Privacy). Effort: 1 to 3 hours, covers all 12 pages and the 404.
2. **Back up or soften 7 claims** (table above). Evidence: procurement reads these first; nothing supports them.
   Fix: edit text in the Divi builder, ask NMBOC for the real figures. Effort: hours, needs NMBOC input.
3. **Add a privacy policy page and link it in the footer.** Evidence: Google tag on every page, no policy, no
   footer link. Fix: one WordPress page (WordPress has a privacy page stub under Settings, Privacy). Effort: an hour.
4. **Check the Shutterstock photo.** Evidence: finding 10. Fix: confirm the licence and whether NMBOC built it; replace
   with a captioned NMBOC project or drop it from the gallery. Effort: minutes once confirmed.
5. **Make a real 404 page.** Evidence: finding 4. Fix: Theme Builder, add a 404 template: "That page isn't here",
   a Request Service button, phone, links to Home and Capabilities. Effort: 1 hour.
6. **Take the 4 archive pages out of Google.** Evidence: 4 live pages, "No Results Found", indexable, in the sitemap,
   identical h1. Fix: in Yoast SEO settings, turn off search-engine visibility for the Media Category taxonomy (wording
   varies by version), then check the sitemap. Effort: minutes.
7. **Shrink the second logo and the PNG.** Evidence: About loads a 2.93 MB logo (13,607 px, also the schema logo);
   gallery has a 3.19 MB PNG. Fix: replace both with about 1,000 px WebP under 100 KB, and point Yoast's logo at the small
   file. About is then about 0.03 MB instead of 3 MB. Effort: minutes.
8. **Contact page basics.** Evidence: no hours, no map link, form needs JavaScript, 888-242-6100 unlabeled. Fix: add hours
   and a directions link; label or remove the number; keep the form and add a noscript phone line. Effort: under an hour.
9. **Leader photos and a service contact.** Evidence: 8 names, no photos, one shared inbox. Fix: real photos, a direct
   service line, with each person's consent. Effort: days (needs people).

## Proposal claims to correct

- Section 8 and `site-audit.md`: "the empty media-category sitemap can go" understates it. It is 4 live, indexable pages
  titled "... Archives" with the h1 "No Results Found". Say "noindex the Media Category taxonomy and drop it from the sitemap".
- Section 5 and Phase 1 speak of one 3 MB anniversary logo. There are two copies (home 3.09 MB, about 2.93 MB) and a 3.19 MB
  gallery PNG that is larger than either.
- "Against the website kit": update to 12 pages and 78 problems (70 that apply to the real site). Fade-ins run under
  reduced motion on 6 of 12 pages, not all; the 24 px tap targets are on home and contact only.
- "Keep: click-to-call links": true, but the phone is a prominent button only on the home hero. On the other 11 pages it is
  small footer text and the header has none.
- "Industries page is 8 headings with no text": more exactly, the intro paragraph sits under the "Ground-Up" heading, which
  looks like a layout slip, and the other 7 headings have no text.
- Not disproved: the gallery 52.4 MB figure (52.37 MB in decimal MB today), 29 of 34 empty home alts, Careers only on /contact/,
  no social links, `/sample-page/` in the sitemap, all headers and security items. Nothing in the proposal was contradicted outright.
