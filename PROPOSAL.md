# nmboc.com improvement proposal

Draft v6, 2026-11-25. Working document by Alex Mishtuk,
based on public information only and written so it can be shown on request. Private notes live in `GAMEPLAN.md` and `docs/research/`.
Evidence: `docs/research/` (site-audit, lighthouse, competitors, presence-and-buyers, site-requirements, wordpress-howto,
client-platforms, hiring, peer-scorecard).
The plain-English version to hand to the company is `docs/pitch/website-ideas.md`; the page-by-page spec for any later
build is `docs/research/site-requirements.md`.

## Summary

The June 2026 rebuild gave NMBOC a clean, modern site with real project photos, a strong client logo wall and a
13-month warranty claim. What it lacks is what a national account needs *after* the first impression:

1. **No quick, labeled path to service.** 24/7 emergency response is NMBOC's main maintenance promise, but the
   homepage's main button is "Request a Consultation". The phone is on the home hero and, with service@, in every
   footer, but not at the top, and 11 of 12 pages have no call or request button.
2. **Little proof for procurement.** No service area, insurance or COI info, safety record, licenses,
   work-order platforms, case studies or testimonials. Buyers vet vendors on exactly these.
3. **Hiring is hidden.** Careers is a short section at the bottom of the Contact page, with no listed jobs.
4. **Search basics are missing.** No meta descriptions, generic titles, almost no image alt text, a live
   `/sample-page/`, and a few outside listings differ from the site.
5. **Slow on phones.** Lighthouse mobile performance 60-69/100 (one lab run per page); the Gallery is 51 MB and
   its main content takes about 18 s to appear on Lighthouse's slow-phone test (Contact also about 18 s). Two
   3 MB logo files (home and About) and a 3.2 MB PNG in the gallery.
6. **Behind similar contractors on the basics** (`peer-scorecard.md`, 10 peers measured the same way): 8 of 10
   allow pinch-zoom, 7 of 10 link Careers in the main menu (9 of 10 from the homepage), 7 of 10 have meta
   descriptions, 4 of 10 show a 24/7 line on the homepage. NMBOC leads on email protection (DMARC at reject; 8 of 10
   peers are weaker), and none of the 22 sites studied states a warranty period (one says "100% guaranteed").

Almost all of it can be done **inside the current WordPress site**. No rebuild needed. It is free of licence costs;
agency time is the real cost (see "Costs").

**Order of work** (final ranks from the re-evaluation): 1 phone at the top and a call-first Request Service page;
2 Careers in the menu; 3 Google titles and descriptions; 4 the oversized logos; 5 a line naming the work-order platforms
(once confirmed); 6 keyboard focus and small usability touches; 7 alt text, logos and homepage photos first; 8 check whether the
site already has an image tool; 9 a web form (only after the gates below); 10 role details for Careers; 11 Contact page;
then proof content (15-18, 22), gallery and fonts (19, 20), heading fixes (21) and a named owner per living claim (23).

## Keep (what works)

- Modern layout, clear headline, real photos of NMBOC crews and projects.
- "Trusted By Leading Brands" logo wall: strong proof, and 8+ of 12 competitors studied use one too.
- 13-month warranty: none of the 22 sites studied states a warranty period (one says "100% guaranteed"). Spelling out
  what "qualifying" covers would help.
- Click-to-call buttons on the home hero, a contact form (not tested), a real 404 status.
- Email protection is strong (DMARC at reject); most peers are weaker.

## Findings and fixes

Rank is the final rank from `docs/review/reevaluation.md`; merged items sit under their parent.

### 1. Clients who need service (highest value)
| # | Finding | Fix | Effort |
|---|---|---|---|
| 1 | 24/7 emergency is promised only on /capabilities/; no phone at the top; 11 of 12 pages have no call or request button | A thin utility row (menu width) in the Divi Theme Builder global header: a tap-to-call "24/7 Emergency" link (one verified, labeled number) and a "Request Service" button. The button opens a short call-first page: call now, the service email, "Already have a work order? Keep using your platform". Same sitting, one edit for all pages: a closing "Request Service / Request a Consultation / Call" band in the global footer. **Also in this edit:** the 404 template with the same number and links to Home and Capabilities; a footer LinkedIn link once the page is confirmed; the unlabeled 888-242-6100 labeled "Fax" if that is what it is, one phone format; optionally one line naming the states covered once NMBOC gives the list | 3-6 hours |
| 5 | No mention of how clients submit work orders. Several named clients appear to use ServiceChannel (likely, from public job ads: `client-platforms.md`) | One line on the call-first page naming the platforms NMBOC works in, only after NMBOC confirms which. Not worth printing before that | Minutes (gated) |
| 9 | One generic contact form for everything | Later: two short Ninja Forms ("Emergency", "Routine"), each to its own inbox, with a platform choice and work order number, no photo upload. Only after the gates below | Hours (gated) |

Only Rycon splits routine and emergency requests on its own page; 4 of 10 peers have a separate request path.
Photo upload and routing need a paid add-on (Ninja Forms Plus, $59.40 the first year); not needed to start.

**Before a new form goes live:** NMBOC names who answers the phone and any form at 2 am and what is promised;
a rough sense of how requests arrive today (phone, email, client platform, web), recorded only as rarely, sometimes
or often; a test notice and auto-reply sent to an outside inbox, since the strict email policy can silently reject
form mail; a privacy page and form notice are live. A web form also needs a thank-you page and a GA4 key event,
so the review has honest numbers.

### 2. Hiring technicians and staff
| # | Finding | Fix | Effort |
|---|---|---|---|
| 2 | Careers only at the bottom of /contact/, email a resume | "Careers" in the main menu; its own page that works even with no listed roles | Hours |
| 10 | No listed openings, pay or benefits (past ads offered $25+/hr, 401(k) match, dental) | Open roles with a pay range (low and high, set by HR), benefits, overtime, travel and a short phone-friendly apply form (about 8 fields; the free form has no resume upload, which needs Plus). NJ (10+ staff) and MD (all) require a range and benefits in posts for jobs there, NY if work is there, DE from 2027-09-26; PA has no such law yet, with bills pending (`hiring.md`; HR confirms). **Also:** one JobPosting JSON-LD block per real role in a Code module, with a `validThrough` date or removal when filled; no job plugin needed for 2-5 roles | Hours |

At least 7 of 12 competitors studied link a careers page (2 more are unclear).

### 3. Google, listings and trust
| # | Finding | Fix | Effort |
|---|---|---|---|
| 3 | No meta descriptions; titles like "Home - NMBOC" | Real titles and descriptions per page in Yoast (already installed), with "Ivyland, PA" in titles and first lines. **Same sitting:** delete `/sample-page/` (in the sitemap), noindex the 4 empty "Media Category" archive pages, per-page share images and a real favicon | Minutes per page |
| 7 | 29 of 34 homepage images and all 184 gallery images have no alt text; TJ Maxx logo labeled "Club Champion Logo"; image-only links have no name | Alt text: brand names for logos and homepage photos first, names for image-only links; Gallery captions later, with real project names from NMBOC | Hours |
| 11 | Contact page: no hours, no directions link, the form needs JavaScript | Hours if true, a directions link, a phone line for no-JS visitors, the fax number labeled | Minutes |

### 4. Speed
| # | Finding | Fix | Effort |
|---|---|---|---|
| 4 | 25th-anniversary logo: 13,607 px wide, about 3 MB, shown at about 480 px (two files); a 3.2 MB gallery PNG | Resize to about 1,000 px, WebP, under 100 KB. May also settle some layout shift: check, do not promise | About 30 min |
| 8 | Project photos 3-5x larger than shown | Check whether the site already has an image tool before adding one; add one only if needed, never two. Free local tool, or one $9.99 month for the ~500 existing images | Hours |
| 19 | Gallery: 184 images (93 unique) all load at once, about 51 MB | Cause of the extra tags unknown; may need a module swap. Re-test after rows 4 and 8 | Hours |
| 20 | Google Fonts from a third-party host in 18 styles | Fewer font styles is the sure part; self-hosting a font plugin is untested on this Divi version | Hours |

Lighthouse 12, mobile (slow-4G profile) / desktop, one lab run per page, 2026-11-24 (`docs/research/lighthouse.md`):

| Page | Performance | Accessibility | SEO | Mobile LCP | Weight |
|---|---|---|---|---|---|
| Home | 69 / 79 | 74 / 85 | 92 | 6.8 s | 1.4 MB mobile, 6.9 MB desktop |
| Gallery | 60 / 72 | 78 / 87 | 92 | 17.8 s | 51 MB |
| Contact | 62 / 81 | 88 / 89 | 92 | 18.0 s | 3.1 MB |
| Capabilities | 69 / 84 | 74 / 85 | 92 | 10.7 s | 1.6 MB |

Biggest single saving everywhere is modern image formats (13 MB on the Gallery alone).

### 5. Accessibility and small usability touches
| # | Finding | Fix | Effort |
|---|---|---|---|
| 6 | No visible keyboard focus ring (all pages); pinch-zoom is blocked in the page code (`user-scalable=0`, a WCAG failure; iPhones already allow zoom, many Android browsers do not); fades still run under reduced motion; 24 px tap targets on the home and Contact pages | One CSS block: a focus outline; the reduced-motion rule must also set `opacity: 1; transform: none`; padding to 48 px targets. Zoom via the free "Definitely allow mobile zooming" plugin or a snippets plugin, then re-run Lighthouse | 1-2 hours |
| 21 | A paragraph inside an H2 on /why-nmboc/; skipped heading levels | Fix the paragraph-in-H2; a skip link later | Minutes |

### 6. Proof content (later; needs NMBOC input)
| # | Finding | Fix | Effort |
|---|---|---|---|
| 15 | No case studies or testimonials | Start with 1-2 projects (brand, scope, sq ft, schedule, photos) and named quotes, with client permission | Days |
| 16 | Industries page is 8 headings with no text; "Ground-Up" is listed as an industry | One short paragraph per industry; move Ground-Up to services | Hours |
| 17 | No vendor or prequal info | A "request our vendor documents" line first (COI, licenses by state, safety summary); never post the W-9 or COI | Days (needs documents) |
| 18 | Only "25 years" as a stat | Stats strip, only approved, true numbers, as static text | Hours |
| 22 | No one-page summary for a buyer | One-page capability statement; it needs company documents, so it waits with row 17 | Days |
| 23 | Living claims (jobs list, stats, hours, plugin updates, renewals) go stale | A named owner for each, about 15 minutes a quarter, once things are live | Minutes |

A few hosting notes are best shared in person with whoever runs it.

### 7. Small content fixes
- A small wording fix on /about-nmboc/ ("operations successful project delivery"); the homepage repeats some content.

## Costs (from `docs/research/wordpress-howto.md`)

Free of licence costs. Agency time is the real cost; these are estimates, not quotes, using a typical $100-250 an hour
WordPress rate (Freshy Sites 2026 guide). The builder's estimate for the first bundle is about a day and a half with tests.

| Bundle | Agency time (estimate) | If billed hourly |
|---|---|---|
| Quick fixes: titles, sample page, archives, logos, zoom, focus, fax label, Careers page shell | 6-9 hrs | about $600-2,250 |
| Header phone and button, call-first page, 404 | 3-6 hrs | about $300-1,500 |
| Images, alt text, privacy page | 8-14 hrs | about $800-3,500 |
| Careers with open roles and JobPosting | 3-5 hrs | about $300-1,250 |

| Item | Free route | Paid option |
|---|---|---|
| Web form (later) | Ninja Forms core: two forms, email + auto-reply, Turnstile/honeypot | Plus add-on, see note under section 1 |
| Bulk image shrink (~500 files) | Free local optimizer, if the site has none | One $9.99 month |
| Fonts from our own site | Free font plugin (not yet tested on this Divi version) | - |
| Pinch-zoom | Free plugin or a snippets plugin | Divi Booster (paid) |
| Careers + Google job search | JSON-LD in a Code module | - |
| Do not install | "Divi Accessibility" (closed 2020); a second image tool next to WP Engine's Page Speed Boost | - |

Divi 4 is supported to at least February 2027 (Divi 5 launched 2026-02-26), so these fixes won't be wasted soon.

## Build notes

Prep and one-ticket handover: all the quick fixes go to the agency as one page it can quote in an hour.
Before any work: a staging copy, a manual backup, and a list of plugins and access. Never push a full database from
staging; move the header and footer with Theme Builder export and import. Run the mail test before any form.
One image optimizer only. Use a snippets plugin for small code, not a child theme, so it survives a Divi 5 move. The
reduced-motion rule sets `opacity: 1; transform: none` as well as stopping the animation.

## Against the website kit's standards

A free automated check of all 12 public pages (2026-11-25) points to a few site-wide causes: no focus ring, unnamed links
or images, no meta descriptions, `transition: all` and fades under reduced motion. Full tables: `docs/research/kit-standards-comparison.md`.

- **Passes:** no overflow 320-1600 px or at 200% text, contrast, one h1, lang, titles, canonical, JSON-LD, no
  broken links or console errors, no flashing, project photos, one primary hero action.
- **Fails:** no visible keyboard focus ring (all pages), fade-ins still run under reduced motion (6 of 12 pages), image links with
  no accessible name, no meta descriptions, 24 px tap targets on the home and Contact pages, `transition: all`, zoom blocked.
- **Against kit rules (not in the checker):** oversized and eager images, Google Fonts from a third-party host
  in 18 styles (kit: self-hosted woff2, at most 2 weights), analytics before consent.

## Plan in phases

**Phase 1: one agency ticket, about a day and a half with tests.** Meta titles and descriptions, delete the sample
page, noindex the 4 archive pages, fix zoom and focus, resize both anniversary logos and the gallery PNG, label the fax, fix the
TJ Maxx alt text, Careers in the menu, the small About wording fix. Low risk, nothing to approve but wording.

**Phase 2: service and hiring (days).** Header phone and Request Service button, the call-first page, a closing band and a
real 404 (one Theme Builder edit); a privacy page; a real careers page with openings; the image-tool check; alt text on key
images. A web form only after the gates in section 1.

**Phase 3: proof content (weeks, needs NMBOC input).** Service area, a vendor documents request line, case studies,
testimonials, stats strip, industries text.

## Competitors worth studying
- Rycon Service Division (https://ryconinc.com/about/service-division/): service versus emergency forms.
- A F Alber (https://afalber.com): Bucks County retail GC, stats bar, named testimonials.
- Lessen (https://www.lessen.com): shows the service workflow and integrations (borrow the idea, not the scale).

## Considered and left out

The paid photo-upload add-on (a paid add-on for a form nobody has asked for); public response times (a published
time becomes the yardstick for a missed call); leader photos (needs personal consent, low payoff); GeneralContractor
schema (code or $118.80 a year for an unproven gain); a standalone memberships item (only if held; fold into the
vendor documents row later).
