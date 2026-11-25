# nmboc.com improvement proposal

Draft v5, 2026-11-25 (v4: costs and steps in this stack, client platforms, hiring law, fact-check; v5: whole-site
crawl of all 12 pages, a measured scorecard against 10 similar contractors, passive security review). Private working document by Alex Mishtuk, based on public information only.
Evidence: `docs/research/` (site-audit, lighthouse, competitors, presence-and-buyers, site-requirements,
wordpress-howto, client-platforms, hiring, site-crawl, peer-scorecard, security) and `docs/review/laptop-factcheck.md`. **How and when to use all of
this: `GAMEPLAN.md`.**
The plain-English version to hand to the company is `docs/pitch/website-ideas.md`; the page-by-page spec for
any later build is `docs/research/site-requirements.md`.

## Summary

The June 2026 rebuild gave NMBOC a clean, modern site with real project photos, a strong client logo wall and a
rare 13-month warranty claim. What it lacks is everything a national account needs *after* the first
impression:

1. **No path to service.** 24/7 emergency response is NMBOC's main maintenance promise, but the homepage only
   offers "Request a Consultation". Existing clients have no Request Service or Emergency button, the header
   has no phone number, and the other 11 pages have no button at all (the phone is small footer text there).
2. **Little proof for procurement.** No service area, response times, insurance or COI info, safety record,
   licenses, work-order platforms, case studies or testimonials. Buyers vet vendors on exactly these.
3. **Hiring is hidden.** Careers is a short section at the bottom of the Contact page, with no listed jobs.
4. **Search basics are missing.** No meta descriptions, generic titles, almost no image alt text, a live
   `/sample-page/`, and company facts that conflict across directories.
5. **Slow on phones.** Lighthouse mobile performance 60-69/100; the Gallery is 51 MB and its main content
   takes about 18 s to appear on Lighthouse's slow-phone test (Contact also about 18 s). Two copies of a 3 MB
   logo (home and About) and a 3.2 MB PNG in the gallery.
6. **Behind similar contractors on the basics** (`peer-scorecard.md`, 10 peers measured the same way): 8 of 10
   allow pinch-zoom, 7 of 10 link Careers in the main menu (9 of 10 from the homepage), 7 of 10 have meta
   descriptions, 6 of 10 send at least one security header, 4 of 10 show a 24/7 line on the homepage. NMBOC leads
   on email protection (DMARC reject; 8 of 10 peers are weaker) and on the warranty (none states a warranty period
   on its homepage; one says "100% guaranteed").

Almost all of it can be fixed **inside the current WordPress site**. No rebuild needed. Many are short fixes,
and almost all are free: the only likely costs are an optional form add-on (about $60 the first year) and
possibly one month of an image plugin (about $10). See "Costs" below.

## Keep (what works)

- Modern layout, clear headline, real photos of NMBOC crews and projects.
- "Trusted By Leading Brands" logo wall: strong proof, and 8+ of 12 competitors studied use one too.
- 13-month warranty: none of the 12 competitors studied make a warranty claim. Make it more prominent.
- Click-to-call buttons on the home hero, a contact form (not test-submitted, by rule), sensible redirects from
  old URLs, a real 404 status.
- Hosting on WP Engine (its Cloudflare-based network); current WordPress 7.1.5, Divi 4.27.9 and Ninja Forms
  3.16.1 (3.16.2 is out) with no known issues; users endpoint and xmlrpc locked down; Wordfence appears installed.
- Email protection is strong: DMARC `p=reject` with strict alignment, SPF `-all`, Microsoft 365 DKIM on. Most
  peers are weaker. Only small follow-ups (DKIM for the SendGrid and SMTP2GO senders, MTA-STS; section 7).

## Findings and fixes

### 1. Clients who need service (highest value)
| Finding | Fix | Effort |
|---|---|---|
| 24/7 emergency is promised only on /capabilities/; no phone in the header; 11 of 12 pages have no button | "24/7 Emergency" phone + "Request Service" button in the Divi Theme Builder global header, and a closing "Request Service / Request a Consultation / Call" band in the global footer: one edit covers all pages and the 404 | 1-3 hours |
| 404 page says "locate the post" (blog wording), no phone or Request Service | Theme Builder 404 template: short line, Request Service button, phone, links to Home and Capabilities | 1 hour |
| No mention of how clients submit work orders | **Lead item (v4).** One line naming the work-order platforms NMBOC works in, once the owner confirms which (Burlington and Ross very likely use ServiceChannel; TJX and Ulta probably: `client-platforms.md`) | Minutes |
| One generic contact form for everything | Backup for stores without a platform. Free route: two Ninja Forms ("Emergency", "Routine"), each to its own inbox, with a platform choice + work order number, no photo. Photo upload and conditional routing need Ninja Forms Plus ($59.40 first year, $99 after) | Hours |

Only 1 of 12 competitors (Rycon) splits routine and emergency requests properly, so this would put NMBOC
ahead of most peers, not just level with them.

### 2. Winning national accounts (proof and prequalification)
| Finding | Fix | Effort |
|---|---|---|
| No service area | A states-served block or page (core PA, NJ, MD, DE; national by request) | Hours |
| No response commitments | State only what NMBOC can always keep; response times are usually set per client, so no fixed tiers on the public site. Only 1 of the peers found states one (Gallant, "4 hours or less") | Hours |
| No vendor or prequal info | "Vendor Documents" page: COI request, W-9, licenses by state, safety summary, onboarding packet request | Days (needs documents) |
| No case studies or testimonials | 3-6 project write-ups (brand, scope, sq ft, schedule, photos) and named quotes, with client permission | Days |
| Only "25 years" as a stat | Stats strip: years, stores built or serviced, states, repeat-client rate | Hours |
| Industries page is 8 headings with no text; "Ground-Up" listed as an industry (its intro paragraph sits under that heading, probably moved by accident in the layout) | One short paragraph per industry; move Ground-Up to services | Hours |
| 7 claims that could use a figure or an example behind them ("On-Time Every Time", "Real-time service tracking", the "In-Store Productivity Audit" described two ways, others in `site-crawl.md`) | Back each with a real figure or a one-line "how", or soften it. Procurement reads these first | Hours (needs NMBOC input) |
| 8 leaders named on About, no photos, one shared inbox | Real photos with consent; a direct service line | Days (needs people) |

### 3. Hiring technicians and staff
| Finding | Fix | Effort |
|---|---|---|
| Careers only at the bottom of /contact/, email a resume | "Careers" in the main menu; its own page | Hours |
| No listed openings, pay or benefits (past ads offered $25+/hr, 401(k) match, dental) | Open roles with a pay range (low and high, set by HR), benefits, overtime, travel, a short phone-friendly apply form (about 8 fields). NJ (10+ staff) and MD (all) require a range and benefits in posts for jobs there, NY if work is there, DE from 2027-09-26; PA has none (`hiring.md`; HR confirms) | Hours |
| Job ads expire on outside boards and aren't found again | JobPosting structured data (WP Job Manager, free; still supported by Google in 2026) with a past `validThrough` or removal when filled | Hours |

At least 7 of 12 competitors studied link a careers page (2 more are unclear).

### 4. Google, listings and trust
| Finding | Fix | Effort |
|---|---|---|
| No meta descriptions; titles like "Home - NMBOC" | Real titles and descriptions per page (Yoast is already installed) | Minutes |
| `/sample-page/` (WordPress default) is live and in the sitemap | Delete it | Minutes |
| Structured data is a bare Organization logo | GeneralContractor schema with address, phone, area served, social links (free Yoast can't: a short code filter, or Yoast Premium $118.80/yr). Demoted | Hours |
| Same share image on every page; empty favicon file | Per-page share images; real favicon | Minutes |
| No LinkedIn or social links; no Google Business Profile found | Footer links; claim and complete the Google profile | Minutes |
| Facts conflict across directories: founded 2001 vs 1991; Ivyland vs Warminster; Pulinski Rd vs Vincent Circle | One fact sheet, then correct Blue Book, Levelset, Siteline, GlobalSpec | Hours |
| 888-242-6100 is unlabeled on /contact/ (likely the fax); phone written three ways | Label it "Fax" or remove it; one phone format | Minutes |

### 5. Speed
| Finding | Fix | Effort |
|---|---|---|
| 25th-anniversary logo: 13,607 px wide, about 3 MB, shown at about 480 px | Resize to about 1,000 px, WebP, under 100 KB | Minutes |
| Project photos 3-5x larger than shown | Image optimizer plugin: EWWW (free, local) or one $9.99 ShortPixel month for the ~500 existing images; free tiers of ShortPixel/Imagify take 3-5 months. Cloudflare Polish needs a paid plan | Hours |
| Gallery: 184 images (93 unique) all load at once, about 51 MB (HEAD of all 93 files: 52.4 MB) | Remove duplicates; lazy-load has no documented Divi Pixel gallery setting, so look into it (maybe a module swap). Demoted | Hours |

Lighthouse 12, mobile (slow-4G profile) / desktop, 2026-11-24 (`docs/research/lighthouse.md`):

| Page | Performance | Accessibility | SEO | Mobile LCP | Weight |
|---|---|---|---|---|---|
| Home | 69 / 79 | 74 / 85 | 92 | 6.8 s | 1.4 MB mobile, 6.9 MB desktop |
| Gallery | 60 / 72 | 78 / 87 | 92 | 17.8 s | 51 MB |
| Contact | 62 / 81 | 88 / 89 | 92 | 18.0 s | 3.1 MB |
| Capabilities | 69 / 84 | 74 / 85 | 92 | 10.7 s | 1.6 MB |

Homepage also shifts while loading (CLS 0.155 mobile, 0.301 desktop): give images fixed sizes. Biggest single
saving everywhere is modern image formats (13 MB on the Gallery alone).

### 6. Accessibility
| Finding | Fix | Effort |
|---|---|---|
| Pinch-zoom is blocked on phones (`user-scalable=0`); a WCAG failure | Divi 4 has no setting: free plugin "Definitely allow mobile zooming" or a child-theme snippet | Minutes |
| 29 of 34 homepage images and all 184 gallery images have no alt text; TJ Maxx logo labeled "Club Champion Logo" | Alt text: brand names for logos, short captions for photos | Hours |
| No skip link; a paragraph inside an H2 on /why-nmboc/; skipped heading levels; logo link has no accessible name | Skip link; fix heading structure; label the logo link | Hours |

### 7. Security (for whoever runs the hosting; in person only, never in the printed note)
Passive review 2026-11-25 (`docs/research/security.md`): ordinary page loads, public DNS, TLS handshake, public
vulnerability databases. No scanning or probing (CONTEXT rule 9a). Infrastructure: DNS on NMBOC's Cloudflare;
`www` points to WP Engine (`wp.wpenginepowered.com`), so headers are set at WP Engine, not with Cloudflare rules.

| Severity | Finding | Fix | Effort |
|---|---|---|---|
| Medium | `https://nmboc.com` redirects to **http**://www.nmboc.com before https (verified); no HSTS | Redirect the bare domain straight to `https://www`, then HSTS with a short max-age first, no preload | Minutes |
| Medium | Invoice-fraud risk: DMARC already blocks spoofing of @nmboc.com, but nmboc.net, .org and .co are unregistered (RDAP: not found) and inbox controls can't be seen from outside | Register the lookalikes (roughly $10-40 a year each; .co costs the most); in Microsoft 365: MFA for everyone, block auto-forwarding outside, external-sender tag, impersonation protection for the owner and accounting | Hours |
| Low | Yoast SEO 28.8; 28.9 (2026-11-18) fixes private page content leaking through a REST endpoint. Ninja Forms 3.16.2 is out | Update both; keep one list of plugin versions | Minutes |
| Low | No nosniff, Referrer-Policy or frame protection | Add at WP Engine (Web Rules); CSP later, since Divi and Google Fonts need care | Minutes |
| Low | Analytics load before any notice; no privacy policy, terms or accessibility statement; forms and the resume inbox collect personal data | Short privacy page (WordPress has a stub under Settings, Privacy) linked in the footer, a form notice, a consent choice for analytics | Hours |
| Low | No DNSSEC or CAA record | Turn both on in Cloudflare DNS (DNSSEC also needs the DS record added at the registrar); registrar locks and 2FA on the registrar, Cloudflare, WP Engine and Microsoft admin accounts | Minutes |
| Info | `connect.nmboc.com` (seen in public certificate logs) points at an address that may be an office connection or a device | Someone at NMBOC confirms what it is, that it is updated and that it uses MFA. Not probed | Minutes |
| Info | Login page reachable | Wordfence appears installed, so it may already be covered; confirm before adding rules | Minutes |

### 8. Small content fixes
- Grammar slip on /about-nmboc/ ("operations successful project delivery").
- Homepage repeats some content.
- 4 live, indexable "Media Category" archive pages say "No Results Found" and sit in the sitemap: set the taxonomy
  to noindex in Yoast and drop it from the sitemap.
- Contact page: no hours, no directions link, the form needs JavaScript (add a phone line for no-JS), 888-242-6100
  unlabeled.
- Quietly check (owner, in person, never in writing): one full-width photo on /why-nmboc/ (also in the gallery)
  has a stock-library file name. Confirm it is licensed and is NMBOC's job, or swap in a captioned NMBOC project.

## Costs (v4, from `docs/research/wordpress-howto.md`)

| Item | Free route | Paid option |
|---|---|---|
| Request Service form | Ninja Forms core: two forms, email + auto-reply, Turnstile/honeypot | Plus add-on for photo upload + routing: $59.40 first year, $99 after |
| Bulk image shrink (~500 files) | EWWW local (unlimited) | ShortPixel unlimited month $9.99 |
| Fonts from our own site | Free font plugin (Custom Fonts or Yabe Webfont; not yet tested on Divi 4.27.9) | - |
| Pinch-zoom | "Definitely allow mobile zooming" plugin or a snippet | Divi Booster (paid) |
| Careers + Google job search | WP Job Manager | - |
| GeneralContractor schema | Code filter on `wpseo_schema_organization` | Yoast Premium $118.80/yr |
| Security headers, redirect, HSTS | WP Engine Web Rules (Cloudflare rules only if NMBOC's proxy is in front, which DNS suggests it is not) | - |
| Lookalike domains | - | Roughly $10-40 a year each |
| Do not install | "Divi Accessibility" (closed 2020); WP Engine Page Speed Boost conflicts with other image plugins | - |

Divi 4 is supported to at least February 2027 (Divi 5 launched 2026-02-26), so these fixes won't be wasted soon.

## Against the website kit's standards

The kit's own checker (`tools/check-site.mjs --live`, read-only) returned **FAIL, 28 problems on 4 pages**
(2026-11-24) and **FAIL, 78 problems on all 12 pages** (2026-11-25; 45 on the 7 menu pages, 33 on the 4 archive pages and the sample page), almost all from the
same theme-wide causes: no focus ring (12 pages), 14 unnamed links or images, no meta descriptions (12),
`transition: all` (12), fades under reduced motion (6), 24 px tap targets (home and contact). Full tables:
`docs/research/kit-standards-comparison.md`, `docs/research/site-crawl.md`.

- **Passes:** no overflow 320-1600 px or at 200% text, contrast, one h1, lang, titles, canonical, JSON-LD, no
  broken links or console errors, no flashing, real photos, one primary hero action.
- **Fails:** no visible keyboard focus ring (all pages), fade-ins still run under reduced motion (6 of 12 pages), image links with
  no accessible name, no meta descriptions, 24 px tap targets on phones, `transition: all`, zoom blocked.
- **Against kit rules (not in the checker):** oversized and eager images, Google Fonts from a third-party host
  in 18 styles (kit: self-hosted woff2, at most 2 weights), analytics before consent, no security headers.

Gift idea 2 now covers fonts, focus outline, link names and zoom. Reduced-motion fades and consent stay in
`docs/pitch/minor-notes.md`.

## Plan in phases

**Phase 1: quick wins inside the current site (a few hours total).** Meta titles and descriptions, delete the
sample page, noindex the 4 archive pages, fix zoom, resize both anniversary logos and the gallery PNG, label the fax, fix the TJ Maxx alt text, footer LinkedIn
link, Careers in the menu. Low risk, nothing to approve but wording.

**Phase 2: service and hiring (days).** Header phone, Request Service and Emergency buttons, a closing CTA band
and a real 404 (one Theme Builder edit), with a short service form; a privacy page; a real careers page with openings; image optimization and gallery lazy-load; alt text everywhere;
structured data; security headers.

**Phase 3: proof content (weeks, needs NMBOC input).** Service area, response tiers, vendor documents page,
case studies, testimonials, stats strip, industries text, listings cleanup.

**Phase 4, only on a trigger: private demo.** A clickable demo of the improved site, built from the website
kit on the owner's own time, shown on a laptop only. Triggers: unhappiness with the agency, contract end, or a
request for something new. See `DECISIONS.md` D2.

## How and when to present it (owner's playbook)

**v4: `GAMEPLAN.md` now holds the full plan (phases by trigger, terms, risks). Proposed D7 moves the default
handover to the first half of January (holiday peak in weeks 2-4); the lines below stay as the short version.**

- **Not on day one.** Hand over `docs/pitch/website-ideas.md` from week 3 when the GAMEPLAN P2 triggers hold (D6, proposed D7), or sooner only if a manager
  raises the website or the owner's web skills first (D6). Core coordinator work comes first.
- **Leave security items out of the printed gift**; mention them in person to whoever runs the hosting.
- **Start with one item tied to the job:** the 24/7 number and a work-order platform line in the header, with
  the Request Service form as the backup. Adapt the wording below once you know which platforms clients use:
  > "I noticed clients who need emergency service don't have a quick way to reach us from the homepage,
  > only the consultation button. Would it help to add a 'Request Service' button? I can write up what it
  > should say."
- **Then careers**, since the company is hiring technicians. Then offer the Phase 1 list as a one-page
  checklist "the agency could knock out quickly".
- **Credit the agency's work** and frame everything as additions. Never "the site has problems".
- **Route it through your manager** so they share the credit.
- **Decide the terms first:** a favor that counts toward the next raise, paid side work, or the start of a
  bigger role. Write down any result ("careers page live, 3 tech applicants") for the next review.

## Needed from inside the company (owner learns at work; don't ask about it early)
- Who owns the website and the agency relationship; whether there is a care plan.
- Which work-order platforms clients use; whether there is a client login.
- Real numbers: stores built or serviced, states, response times, safety record (EMR), licenses, insurance.
- Correct founding year and address; who controls the Google, LinkedIn and directory listings.
- Whether clients allow their names in case studies and testimonials.

## Competitors worth studying
- Rycon Service Division (https://ryconinc.com/about/service-division/): service versus emergency forms.
- A F Alber (https://afalber.com): Bucks County retail GC, stats bar, named testimonials.
- Lessen (https://www.lessen.com): shows the service workflow and integrations (borrow the idea, not the scale).
