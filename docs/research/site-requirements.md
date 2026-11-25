# NMBOC improved site: requirements spec

Draft v1, 2026-11-24. Public information only. `[needs NMBOC]` marks facts only the company can supply.
Builds on `site-audit.md`, `competitors.md`, `presence-and-buyers.md` and `PROPOSAL.md` (not repeated here).
Source notes: pages marked (fetched) were read in this session; (search) means a search summary only, so
verify before relying on it. No source was blocked.

## 1. Sitemap and navigation

One line: Home | Services (Build-Outs, Ground-Up, Facility Maintenance) | Request Service | Industries |
Projects | Service Area | About (Leadership, Safety) | Vendor Documents | Careers | Contact.

| Zone | Contents | Rule |
|---|---|---|
| Utility bar (every page, sticky on mobile) | "24/7 Emergency" tap-to-call `tel:` link with the number visible; "Request Service" button | Never hidden in a hamburger. 48 px targets. Phone number is the real dispatch line [needs NMBOC] |
| Main menu (7 items max) | Services (3 children), Industries, Projects, Service Area, About (Leadership, Safety, Vendor Documents), Careers, Contact | Careers in the menu: 10 of 12 competitors do (`competitors.md`) |
| Header CTA | "Request a Consultation" (new clients), styled secondary to Request Service | Three actions: service, bid, apply |
| Footer | Address, phone, 24/7 line, service@ email (Request Service link preferred), LinkedIn/Facebook/etc., Vendor Documents, Careers, Privacy, Accessibility statement, license numbers, "Founded [year]" [needs NMBOC] | One NAP block, identical to Google Business Profile |
| Not needed | Blog, shop, client login portal, search box, mega-menu | Right-sized for 47 people. Add a client-login link only if one exists [needs NMBOC] |

Rules: no `/sample-page/`; breadcrumbs on inner pages; old URLs keep 301 redirects; every page title unique;
no heading starts with "The".

## 2. Page-by-page spec

Audiences: **FM** = facility manager (existing site, urgent); **CM/PROC** = construction manager or
procurement (new bid, prequal); **TECH** = trades job seeker on a phone.

### Home
- Purpose: route three audiences in under 5 seconds; prove scale.
- Blocks in order: (1) hero with one-sentence value line, buttons Request Service / Request a Consultation, 24/7 phone; (2) three route cards: "I need service now", "I have a project", "I want to work here"; (3) stats strip (years, stores built or serviced, states, repeat-client rate) [needs NMBOC]; (4) services summary (3 cards); (5) client logo wall (permission-checked); (6) 13-month warranty callout; (7) 2-3 featured projects; (8) one named testimonial; (9) service-area line; (10) careers teaser; (11) footer.
- Primary CTA: Request Service (FM) and Request a Consultation (CM/PROC) side by side.
- From NMBOC: stats, warranty terms wording, logo permissions, testimonial and permission.

### Services
Recommendation: **a hub page plus three pages**, because buyers differ (CM buys build-outs and ground-up, FM
buys maintenance) and each page can rank for its own searches. Hub is short: three cards and a "how we work" line.
- Per service page, blocks in order: summary sentence; who it is for; scope list; how it works (steps, e.g. walk-through, estimate, schedule, close-out); proof (2 projects or stats); warranty; FAQ (4-6); CTA.
- Facility Maintenance page adds: trades covered (HVAC, electrical, plumbing, roofing, doors, etc. [needs NMBOC]), 24/7 emergency statement, response tiers [needs NMBOC], work-order platforms line, reporting/photos on completion, PM programs.
- CTA: Request Service (maintenance) or Request a Consultation (build-out, ground-up).
- From NMBOC: trades list, response commitments, typical project sizes and schedules, self-perform vs subcontracted.

### Request Service
See section 3. Purpose: fastest path for existing clients. Audience FM. Blocks: emergency box (phone first); form; "using ServiceChannel/Corrigo?" note; what happens next; response expectations [needs NMBOC]. Single CTA: Send request.

### Service Area and Response
- Purpose: answer "do you cover my store?" before procurement asks.
- Blocks: map or state list (core PA, NJ, MD, DE; national by request) [needs NMBOC]; response tiers table (emergency / urgent / routine, with target times) [needs NMBOC]; how national coverage works (own crews vs vetted partners) [needs NMBOC]; coverage question CTA.
- Use plain text for states (not an image map) for SEO and accessibility. State only response times NMBOC really commits to.

### Industries
- Purpose: show fit with the buyer's sector. Audience CM/PROC, FM.
- Blocks: one card per industry (off-price retail, specialty retail, QSR/coffee, health/beauty, auto/home improvement, telecom, landlords/shopping centers) each with 2-3 sentences, one proof (client logo or project), and link to a matching project. "Ground-Up" moves to Services.
- CTA: Request a Consultation. From NMBOC: which industries and brands may be named.

### Projects / Case studies
- Purpose: proof for procurement. Index with filters (service type, industry, state); detail pages from one template.
- Template fields: title ("Brand, City, ST"); client/brand and logo (if permitted); service type; project type (new build-out, remodel, ground-up); size (sq ft); duration and completion date; schedule result (on time/early); challenge (1-2 sentences); what NMBOC did (3-5 bullets); results/numbers; quote with name and title; 4-8 photos with captions and alt text; photo credit; services-used link; CTA "Planning something similar?"; JSON-LD optional (none required).
- Aim: 3-6 at launch. From NMBOC: all facts, photos, and client permission per project.

### About (+ Leadership, Safety)
- About blocks: story and founding year [needs NMBOC; directories conflict 1991 vs 2001]; what NMBOC does; headcount ("about 47" only if current); values; certifications; 25-year note; CTA Request a Consultation.
- Leadership: 4-8 people with real photo, name, title, 1-2 sentence bio, tenure [needs NMBOC]. Real photos only.
- Safety: EMR, TRIR and OSHA 300A summary figures with year [needs NMBOC]; safety program summary (OSHA 30 for supervisors, toolbox talks, drug-free policy if true); insurance summary; link to Vendor Documents. Never publish numbers NMBOC cannot back with documents.

### Vendor Documents / Prequal
- Purpose: let procurement self-serve. Audience PROC, risk managers. Page is public, files gated by request or served from a short list.
- Blocks: what is available (COI, W-9, licenses by state, safety summary, bonding capacity, MSAs/onboarding packet); "Request documents" form (name, company, which documents, which states); contact person; typical turnaround [needs NMBOC]; platforms NMBOC is prequalified on (ISNetworld, Avetta, ComplyWorks, etc.) only if true [needs NMBOC].
- Do not post a COI naming a client as certificate holder. Post sample/summary data only; release real documents by email.

### Careers
See section 4. Blocks: why work here (3 points, honest); open roles list (title, location, type, pay range, Apply); benefits grid; what a day looks like and travel; hiring steps (apply, call in 2 days, interview, offer) [needs NMBOC]; EEO line; a general-interest "Don't see your role?" form. CTA: Apply.

### Contact
- Purpose: general, bid, and media/vendor inquiries; NOT service or careers (link out).
- Blocks: three routes (service, consultation, careers) as cards; consultation form (name, company, email, phone, project type, location, timeline, message); address, map link, hours; main phone; label or remove 888-242-6100 (likely fax) [needs NMBOC]; social links.

## 3. Request Service form spec

### Research notes
- Rycon's service division separates routine and emergency requests (`competitors.md`, https://ryconinc.com/about/service-division/). Only 1 of 12 competitors does.
- ServiceChannel expects every work order to carry check-in and check-out (GPS app or IVR), with check-in only within about a quarter mile of the site (https://developer.servicechannel.com/guides/checkin/about-check-in-out, https://servicechannel.com/wp-content/uploads/2025/01/Trade-Partner-Guidelines-1.2025.pdf; search summary). CorrigoPro uses geofenced check-in (https://apps.apple.com/us/app/corrigopro/id995080706; search summary).
- Implication: for clients on those platforms, the work order lives in their system. The web form is for (a) clients without a platform, (b) clients who cannot reach the platform, (c) first contact. It must never create a second competing work order without a reference number.

### Layout
1. Top box (above the form): "Emergency (water, fire, no heat/cooling, security, store cannot open)? Call [24/7 number] now." Large tap-to-call. Text: "Phone first. The form is not monitored in real time." [needs NMBOC to confirm this is true]
2. Form below. One page, no steps, 12 fields max visible, fits on a phone without horizontal scroll.

### Fields
| # | Field | Type | Req | Validation / notes |
|---|---|---|---|---|
| 1 | Brand / company | text with datalist of known brands, "Other" allowed | Yes | 2-80 chars |
| 2 | Store / site number | text | Yes | 1-20 chars, letters, digits, dash. "N/A" allowed |
| 3 | Site address | street, city, state (select), ZIP | Yes | State list, ZIP 5 digits. Optional later: Places autocomplete (adds a third party; skip at first) |
| 4 | Your name | text | Yes | 2-80 |
| 5 | Your role | text | No | e.g. store manager, FM |
| 6 | Phone | tel | Yes | Normalise to digits, 10+ digits, `autocomplete="tel"` |
| 7 | Email | email | Yes | Format only; confirmation goes here |
| 8 | Issue category | select | Yes | HVAC; Electrical/lighting; Plumbing/water; Roof/leak; Doors/locks/storefront; Flooring/ceiling/walls; Fire/life safety; Signage; Other [needs NMBOC to match trades] |
| 9 | Urgency | radio, 3 levels | Yes | Emergency (life safety, flooding, no power, store cannot open); Urgent (same/next business day); Routine (scheduled). Emergency selected shows the phone number again and a "have you called?" note |
| 10 | Description | textarea | Yes | 10-2000 chars, plain text, no HTML |
| 11 | Photos | file | No | up to 5; JPG/PNG/HEIC/WebP; 10 MB each; allowlist and size checked server-side; `accept="image/*"` opens camera on phones |
| 12 | Preferred time / site access | text or select + note | No | e.g. "after 9 PM", "store hours", on-site contact name and phone |
| 13 | Existing work order # (ServiceChannel/Corrigo/other) | text | No | Labelled "If you already opened a work order" |
| 14 | Turnstile | hidden widget | Yes | See spam protection |

### Validation and accessibility (WCAG 2.2)
- Visible labels, not placeholders; errors in text next to the field and in a summary at top with focus moved to it (WCAG 3.3.1, 3.3.3: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html).
- Do not require re-entering information already given (3.3.7 Redundant Entry); no CAPTCHA puzzles that need cognitive tests (3.3.8 Accessible Authentication context). Turnstile is non-interactive by default.
- Targets at least 48 px; `inputmode`, `autocomplete` attributes set; no data lost on error.

### Confirmation (on screen and auto-reply email)
- On screen: "Request received. Reference [ID]. [Emergency only: If this is an emergency and you have not called, call [number] now.] We will contact you at [phone] [within the response target for your urgency] [needs NMBOC]. Please keep this reference." No promise NMBOC cannot keep.
- Auto-reply email to requester: same text plus a copy of what they submitted (escaped plain text), no attachments, reply-to service@.
- Reference ID: date plus short random code, e.g. `SR-20261130-4K7Q`.

### Routing
- To service@[domain] [needs NMBOC] with subject `[SR-ID] [URGENCY] Brand #Store City ST - Category`. Emergency and Urgent also go to a second recipient or on-call alias [needs NMBOC]. Photos attached or linked.
- Delivery by SMTP service (not PHP mail) with SPF/DKIM/DMARC aligned so mail is not junked. Keep an entry log in the form plugin as backup.
- After-hours: auto-reply text for Emergency repeats the phone line.

### Spam protection and security
- Cloudflare Turnstile. The widget alone does not protect: the server must call `https://challenges.cloudflare.com/turnstile/v0/siteverify` and tokens are single use (https://developers.cloudflare.com/turnstile/get-started/server-side-validation). Ninja Forms has no first-party Turnstile support found; third-party plugins exist (e.g. https://wordpress.org/plugins/kitgenix-captcha-for-cloudflare-turnstile/) but verify the plugin does server-side checks, or add a Ninja Forms submission hook.
- Honeypot field plus rate limit (Cloudflare rule on the form POST).
- Escape all output; plain text only; parameterised storage; upload allowlist, rename files, no executable types. A test per form (CONTEXT hard rule 4).
- Privacy line under the form: what is collected and why.

## 4. Careers and job post template

### Careers page
Blocks: see section 2. Mobile apply must work in 2 minutes: no account, no resume required, big buttons.
- Short apply form: name, phone, email, role (preselected), ZIP/city, years of trade experience, licences/certs (checklist: EPA 608, OSHA 10/30, state licences), valid driver's licence (Y/N), work authorisation (Y/N), resume or "send later" upload (optional), how you heard, consent/EEO note. Turnstile as in section 3. Confirm by email and screen.
- Also provide a tap-to-text or phone number for candidates who prefer a call [needs NMBOC].
- Do not collect SSN, date of birth, or disability data in the form.

### Job post template (per role)
| Field | Rule |
|---|---|
| Job title | Plain title only: "HVAC Service Technician" (Google rejects codes, dates, salary in title) |
| Location | City/ST of base, plus territory covered |
| Employment type | Full-time / part-time / temp |
| Pay | Range with floor and ceiling and unit (e.g. $28-$38/hour) [needs NMBOC]; overtime and on-call premiums stated |
| Schedule | Shift, weekend and on-call rotation, emergency call-outs |
| Travel | Overnight travel (% or typical), per diem, mileage reimbursement |
| Vehicle and tools | Company van? take-home? fuel card? tools provided or allowance, uniform, phone |
| Benefits | Health, dental, vision, 401(k) match, PTO, holidays, training/certification paid [needs NMBOC] |
| Requirements | Must-have vs nice-to-have, licences, years, physical demands (lifting) |
| What you will do | 5-7 bullets |
| How to apply | Apply button first, then phone/text option |
| Posted / closing | Posted date; "closes" date if any |
| EEO line | Equal opportunity employer statement [needs NMBOC wording] |
Put pay, schedule and apply button in the first screen on a phone. Past ads reportedly offered $25+/hr, 401(k) match, dental (`presence-and-buyers.md`); confirm current offer.

### Google for Jobs structured data (https://developers.google.com/search/docs/appearance/structured-data/job-posting, fetched)
| Property | Status | Notes |
|---|---|---|
| title | Required | Title only, no codes, dates, salaries or company |
| description | Required | Full HTML: responsibilities, qualifications; not identical to title |
| datePosted | Required | ISO 8601 |
| hiringOrganization | Required | Company name (not a location); add `sameAs` and `logo` |
| jobLocation | Required (unless fully remote) | PostalAddress |
| baseSalary | Recommended | Actual base pay from employer; `unitText` HOUR/DAY/WEEK/MONTH/YEAR; use `minValue`/`maxValue` |
| employmentType | Recommended | FULL_TIME etc. |
| validThrough | Recommended | Only if the post expires |
| directApply | Recommended | true if the page itself accepts the application |
| identifier | Recommended | NMBOC job ID |
| applicantLocationRequirements / jobLocationType | Recommended | Remote jobs only; not for field techs |
Rules: markup must match visible page (salary in markup not on page is a policy violation); remove filled jobs
by setting past `validThrough`, returning 404/410, or removing markup; Google recommends the Indexing API for
job URLs. Yoast does not provide JobPosting (support forum reply, old; search summary), so add as JSON-LD per
job page by hand, a small must-use plugin or theme snippet. Test in the Rich Results Test.

### Pay transparency (search summaries; not legal advice, confirm with counsel/HR)
| State | Status | Source |
|---|---|---|
| NJ | In force since 2025-06-01 (S.2310). Employers with 10+ employees must post hourly/salary or range plus a general description of benefits and other compensation. Range needs a floor and ceiling; "up to" is discouraged by the state. Out-of-state employers that solicit NJ applicants should treat postings as covered. Proposed regs (2025-09-15) would limit the range spread to 60% of the minimum; adoption not confirmed. | https://www.nj.gov/labor/myworkrights/wages/pay-transparency ; https://www.cooley.com/news/insight/2024/2024-11-25-garden-state-employers-have-new-pay-transparency-obligations-effective-june-1-2025 ; https://www.troutman.com/insights/proposed-rules-on-new-jerseys-pay-transparency-act-what-employers-need-to-know/ |
| MD | In force: wage range and general benefits description for jobs performed at least partly in MD; fines per violation | https://www.fisherphillips.com/print/v2/content/35349/pay-transparency-comes-to-maryland.pdf |
| DE | Signed 2025, effective 2027 (Sept 2027 per Duane Morris); threshold reported as 25 or 26+ employees (sources differ) | https://www.duanemorris.com/alerts/delaware_enacts_new_pay_transparency_law_to_go_into_effect_september_2027_1025.html |
| PA | No statewide posting law found; local rules (Philadelphia) exist, details unverified | https://www.jacksonlewis.com/publication/navigating-2026-pay-transparency-laws-and-employer-obligations |
Design rule: **every job post carries a real range and benefits summary, for every state**. That satisfies
NJ/MD/DE, matches Google's recommendation, and is what trades candidates want. If a role covers several
states, use the range that satisfies the strictest one.

## 5. Structured data plan

| Item | Plan | Source |
|---|---|---|
| Type | `GeneralContractor` (subtype of HomeAndConstructionBusiness > LocalBusiness > Organization) for the one office at 1044 Pulinski Rd. Keep the Yoast Organization node as the entity and link via `@id`; do not create two competing entities | https://schema.org/GeneralContractor (fetched) |
| Why not plain Organization | LocalBusiness gives address, geo, hours, and area served that Organization-only lacks in Google's local understanding; Yoast's LocalBusiness output needs Yoast SEO Premium / Local SEO (search summary: https://yoast.com/wordpress/plugins/seo/schema-tab/). If not licensed, add one JSON-LD block on Home/Contact | |
| Core properties | `name`, `legalName`, `url`, `logo`, `image`, `telephone` (main), `email`, `address` (PostalAddress), `geo`, `foundingDate` [needs NMBOC], `numberOfEmployees` (range) | schema.org |
| `areaServed` | List of `State` or `AdministrativeArea` entries (PA, NJ, MD, DE) [needs NMBOC]; add "United States" only if true. Available on GeneralContractor | schema.org (fetched) |
| `contactPoint` | Two entries: `contactType` "emergency service" with `availableLanguage`, hours 24/7; `contactType` "customer service". Phone matches the visible page | schema.org (fetched) |
| `openingHoursSpecification` | Office hours; 24/7 for emergency contactPoint [needs NMBOC] | schema.org (fetched) |
| `hasOfferCatalog` | Optional: three services; low value, skip at first | schema.org |
| `sameAs` | LinkedIn, Facebook, Instagram, YouTube, Google Business Profile, Blue Book, BBB if verified. Only real, correct profiles | schema.org (fetched) |
| BreadcrumbList | Yoast outputs this on pages when breadcrumbs are enabled in settings; confirm and enable | https://developers.google.com/search/docs/appearance/structured-data/breadcrumb |
| JobPosting | Per job page, hand-added (section 4) | Google docs (fetched) |
| WebSite / WebPage / Person for leaders | Already generated by Yoast; leave alone | https://developer.yoast.com/features/schema/plugins/yoast-seo |
| FAQPage | Skip: Google limits FAQ rich results to authoritative government and health sites, so no gain | https://developers.google.com/search/docs/appearance/structured-data/faqpage |
| Review/AggregateRating | Do NOT mark up self-served testimonials (Google self-serving review policy) | https://developers.google.com/search/docs/appearance/structured-data/review-snippet |

What Yoast already provides: WebSite, WebPage, Organization (logo, name, socials from settings), Article
where used, BreadcrumbList. Audit found only a bare Organization logo, so fill Yoast's Organization and social
settings first (minutes), then add the LocalBusiness subtype and JobPosting. Validate with
https://search.google.com/test/rich-results and https://validator.schema.org.

## 6. Content standards

### Tone for B2B facility buyers
- Plain, specific, calm: say what NMBOC does, where, how fast, with what proof. Short sentences, active voice, numbers over adjectives. No "world-class", "synergy", "best-in-class".
- Write to a stressed store manager (action first) and to a procurement reviewer (documents, coverage). Use industry words they use: work order, PM, NTE, COI, prequal, punch list.
- Every claim has a number, name, or document behind it, or is cut. Commitments (response times, warranty) must match contracts.
- Headings: sentence case, never start with "The". Reading level about grade 8.

### Proof elements
| Element | Standard |
|---|---|
| Stats | Number, unit, as-of date: "1,200+ store service calls in 2025" [needs NMBOC]. Update yearly |
| Testimonials | Full name, title, company/brand, photo optional, date; written permission on file; real words, light edits only |
| Client logos | Only with written permission (or contract that allows use); grayscale consistent; no logos of brands NMBOC only quoted for |
| Case studies | Template in section 2 |
| Credentials | Licence numbers, insurance limits (summary), OSHA/EMR figures with year [needs NMBOC] |
| Warranty | State 13 months exactly as in the contract [needs NMBOC] with link to terms |

### Photo captions
Format: `Brand, City ST: what is shown (month year).` e.g. "Ulta Beauty, Wilmington DE: new storefront and entrance (March 2026)." Credit the photographer. Only real NMBOC photos; no AI or stock people (hard rule 7).

### Alt text (WCAG 1.1.1: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
| Image | Rule | Example |
|---|---|---|
| Client logo in a link or wall | Brand name only; no "logo of" | `alt="TJ Maxx"` (audit found "Club Champion Logo") |
| Own logo in header | "NMBOC" plus "home" if linked | `alt="NMBOC, home"` |
| Project photo | One sentence of what is visible, under about 125 chars; do not repeat the caption | `alt="Crew installing ceiling grid in an open sales floor"` |
| Decorative (dividers, backgrounds) | `alt=""` | |
| Chart or stat graphic | State the data in text on the page; short alt | |
| People | Name and role | `alt="Jane Doe, Director of Operations"` |
File names: `brand-city-state-description.webp`. Do not write alt text on images that are decorative. Limit to one language.

Performance rules for images: logo under 100 KB, photos about 2x display width, WebP/AVIF, `loading="lazy"`
below the fold, `width`/`height` set, gallery paginated.

## 7. Success metrics (no new paid tools)

| Metric | Why | How measured (free) | Baseline / target |
|---|---|---|---|
| Service requests via site | Core client path | Count form entries in the form plugin (Ninja Forms submissions) by month; reference IDs; split by urgency. GA4 event `generate_lead` if GA is already installed | Baseline 0 (no form today); target [owner sets after 90 days] |
| Phone taps | Emergency path | GA4 click event on `tel:` links, or Cloudflare/WP Engine logs; Google Business Profile call button counts | Baseline unknown |
| Consultation requests | New business | Form entries by month | Baseline unknown |
| Careers applicants | Hiring | Application form entries; "How did you hear" field; applicants per role | Baseline 0 listed openings; target 3 tech applicants per open role in 30 days |
| Job impressions in Google | Google for Jobs reach | Search Console performance report, filter Search appearance "Job listings" (appears when JobPosting is valid) | Baseline 0 |
| Google impressions and clicks | SEO | Google Search Console (free): queries, pages, CTR, position. Add the domain property via DNS (Cloudflare) | Capture the week before changes |
| Branded vs non-branded queries | Discovery beyond name | Search Console query filter "nmboc" excluded | |
| Page weight | Speed | Browser DevTools Network "transferred", or WebPageTest/PageSpeed Insights; record per key page | Homepage about 6 MB, gallery 24 MB+ (`site-audit.md`); target home under 1.5 MB, gallery pages under 3 MB each |
| Lighthouse (mobile) | Quality | PageSpeed Insights (https://pagespeed.web.dev) or Chrome Lighthouse; 3 runs per page, record median Performance, Accessibility, SEO, Best Practices | Baseline still unrun; target Perf 80+, A11y 95+, SEO 95+ |
| Core Web Vitals | Real-user speed | Search Console Core Web Vitals report (field data; needs enough traffic) | LCP under 2.5 s, INP under 200 ms, CLS under 0.1 (https://web.dev/articles/vitals) |
| Accessibility | WCAG 2.2 AA | Lighthouse + axe DevTools free extension + keyboard-only pass | 0 critical issues |
| Structured data valid | Rich results | Search Console Enhancements, Rich Results Test | 0 errors |
| Listing consistency | Local trust | Manual NAP check across Google, Blue Book, Levelset, LinkedIn quarterly | All identical |

Reporting: one table in a monthly note (owner), same metrics, same method, same date. Record baseline before
any change. Keep "what NMBOC hears" separate (e.g. clients mentioning the site); do not claim causation.

## Open [needs NMBOC] checklist
Real emergency number and dispatch process; service@ address and on-call alias; response targets; trades list;
service area states; platforms used (ServiceChannel, Corrigo, other); founding year and legal address;
leadership list and photos; safety figures (EMR/TRIR) and licence numbers; insurance and bonding summary;
logo and testimonial permissions; case study facts; current pay ranges and benefits; EEO wording; who owns
Google Business Profile, Search Console and GA4 access.
