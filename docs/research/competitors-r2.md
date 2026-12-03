# Competitor and peer study, round 2 (in-depth)

Researched 2026-12-03. Read-only: rendered pages in Chrome at desktop width (about 1568 px), page text, computed styles, and JSON-LD read from page source with a script. No forms were submitted and nobody was contacted. Mobile layout and motion over time were not tested, so nothing below claims either. Counts and claims on each company's pages are the company's own. Builds on `competitors.md` (12 sites, homepage-level); this round goes deeper on 10 sites, and two earlier ones (Rycon, A F Alber) turned out to have been redesigned since the first pass, so their rows replace the old notes.

Skipped: Branded Group (brandedgroup.com rendered a blank page), Global Facility Management and Construction (no own site surfaced in search), Beam Team and Stratus (unreachable last round).

Schema column: types found in `application/ld+json` on the page named.

---

## Part 1. One table per site

### 1. Rycon Construction, Service Division (https://ryconinc.com/service-division/ and /projects/)
Peer type: closest build plus maintenance model. Pittsburgh HQ, Philadelphia service office.

| Area | What was seen |
|---|---|
| Header and routing | Logo left, text nav (Services, Projects, Offices, About, Embrace USA, Careers, More), one orange "Contact us" pill at far right. Careers is top level. Offices dropdown lists 13 city names. No separate bid button. |
| Hero | Full-bleed photo with dark overlay, title and a one-line summary, then 3 stats in the hero itself: 3 office locations, 24/7 emergency response, 4,500+ projects completed. |
| Proof | Stats in hero; "What sets us apart" list including billing backup (time sheets with billings), fixed or not-to-exceed pricing, sectors worked (DOD, FBI, hospitals). No testimonials or EMR seen on this page. |
| Service pages | Six service cards each with a short sentence: Preventive Maintenance, Emergency Response, Term Service Agreements, Interior Renovations, Exterior Restoration, Code Compliance. |
| Locations | Three offices as blocks: city, named manager(s) and title, street address, phone. No map. |
| Careers | Top-level nav item (page not opened). |
| News | "News" under About. |
| Request flow | Two forms side by side at page bottom: "Service Request" and "Urgent Emergency". Each asks name, email, phone, and an Office dropdown (Fort Lauderdale, Philadelphia, Pittsburgh). No emergency phone number in the form block. |
| Projects page | Filters: Market and Tag. Cards with category badge, town, project title, a short meta line. Program work (Dick's Sporting Goods family) carries an orange "Nationwide Projects" band. Project page: hero with title, location, square feet, an orange "395 projects" pill, scope list with icons, and a "Project Details" side card (owner, category, size). |
| Type and spacing | Montserrat headings, Open Sans body, very large hero heading (72 px), generous section whitespace, small orange eyebrow labels ("WHAT WE DO", "WHY US?"). |
| Search | JSON-LD: Place, HomeAndConstructionBusiness, Organization, WebSite, ImageObject, BreadcrumbList, WebPage, Person, Article on the service page; only BreadcrumbList on a project page. Meta description present on the page tested. Cookie consent banner. |
| Bad | The "Urgent Emergency" form is a web form with no visible phone number next to it. The cookie banner covers the lower viewport on first load. Project page text is thin (scope plus a side card). |

### 2. A F Alber (https://afalber.com)
Peer type: closest retail build-out peer, same region (Dublin, Bucks County PA). Rebuilt as a static site.

| Area | What was seen |
|---|---|
| Header and routing | Logo plus tagline left; plain text nav: Portfolio, Services, Brands, Areas, Developers, Contact. A fixed "Request a bid" button sits at the bottom right of the screen. Footer carries Careers, Subcontractors, Architects and Engineers, Prequalification, Capabilities (PDF), Store list. Audience routing lives in the nav (Developers) and footer, not in a dropdown. |
| Hero | Split card, not full-bleed: photo left, H1 "We have built over 1,000 retail locations." right, a four-line fact list (in the photo, founded 1987, brands 30+, office), then "Request a bid" and "View our work". The caption names the store in the photo (DSW, Yonkers, NY, 2015). |
| Proof | A plain table "Built since 2024" (year, brand, location, type) that is the first thing below the hero; photo strip captioned brand plus town ("Five Below, Shrewsbury, NJ"); a rollout table (brand, stores, years, where: Five Below 500+, DSW 60+, Zumiez 35+, Honeygrow 12+); two named testimonials with titles; "Current client references on request". No EMR, no logo wall on the page read. |
| Service and market pages | One page each for Retail construction, Rollout construction, Restaurant, Medical office, and Permit expediting. A "What we build" table gives size range and typical duration (retail 1,500 to 20,000 SF, 4 to 12 weeks). |
| Brand and project pages | One page per brand program (Five Below page: since 2009, 500+ locations, about 8,000 SF, scope list, a "how this client came to us" story, a program facts list, one quote, 15 captioned photos named brand plus town, related programs). |
| Locations | Areas page: table of states with location counts (PA 115, NJ 116, NY 101, MD and DC 63, VA 44) and regions inside each; states have their own pages. No map. |
| Careers | Footer link (page not opened). |
| Request flow | "Request a bid" only: "Tell us the scope, schedule and location, and we will price it." No emergency or service path (they build, they do not maintain). |
| Type and spacing | Arial throughout, H1 38 px, dense tables, no motion. Plain, fast, but visually the least designed of the ten. |
| Search | JSON-LD GeneralContractor with name, alternateName, url, logo, image, telephone, email, foundingDate, address, sameAs (Facebook, Yelp) and a description naming the programs; BreadcrumbList on inner pages. Title and meta description are keyword-specific ("Retail Store Build-Out & Rollout Contractor"). Page titles on inner pages name the brand and count ("Five Below Rollout Program | 500+ Store Locations"). |
| Bad | No visual identity, no map, no emergency path, no named safety record, "fully insured" is the only credential line. |

### 3. TrueSource (https://truesource.com), an OnPoint company
Peer type: national 24/7 critical facility services for retail, industrial and restaurant (network model).

| Area | What was seen |
|---|---|
| Header and routing | Thin purple utility bar on top with a phone number (1.800.669.3667), "Affiliate Connect" and "An OnPoint Company" links. Main nav: About Us, Why Truesource, Trades and Services, Affiliates (Our Affiliates, Become An Affiliate), Contact Us. Customers, affiliates (vendors) and prospective affiliates are routed in the nav. Careers in the footer. |
| Hero | Photo with purple tint, H1 in capitals ("24/7 national critical facility services for retail, industrial and restaurant") and two buttons: Our Trades, Contact Us. |
| Proof | Thin. Short value copy ("Time is money"). No stats, testimonials or case studies seen on the home page. |
| Service pages | "Trades. Services. Products." section; page text not opened further. |
| Locations | None seen; address in footer (Long Island). |
| Request flow | Phone in header on every page and a "How can we help?" block that splits customer, affiliate and want-to-become-an-affiliate. No emergency form seen. |
| Type and spacing | Capitals headings, centred narrow text column, plenty of whitespace. |
| Search | JSON-LD: WebPage, ImageObject, BreadcrumbList, WebSite, Organization. Title "24/7 Facilities Maintenance" and a meta description are present. |
| Bad | A strong "24/7 national" claim with almost no proof on the home page. Generic Organization schema. |

### 4. Lessen (https://www.lessen.com)
Peer type: facilities platform, used here as a model for explaining a service workflow, not for scale.

| Area | What was seen |
|---|---|
| Header and routing | Announcement bar, then logo, mega-menu groups (Platform, Industries, Services, Resources, Company), "Login" text link and a "Contact" button. |
| Hero | Two-tone H1 ("Stop managing work orders. Start managing outcomes."), two buttons, and under it a photo of a technician with a floating work-order card (WO number, rooftop HVAC, a six-step checklist from tenant report to invoice approved, "SLA met"). Customer quotes rotate under the photo. |
| Proof | Stat band (3M work orders a year, 150 metro areas, 34K vendors); results (89% first-time fix, 4.8/5); four case-study cards; named quote with company; vendor quote. |
| Service and market pages | "Who we serve" list with Retail, Banking, Industrial, Light Healthcare, Food Service and Convenience, and others. |
| Self-triage | "Start here: Tell us about your property challenges" with clickable chips such as "After-hours emergencies overwhelm our team", "HVAC keeps breaking down at the worst time", "We can't see status across locations". |
| Request flow | Contact only; a before/after "traditional approach vs the Lessen way" comparison. FAQ block at the end of the page. |
| Type and spacing | Large sans heading, short paragraphs, lots of whitespace, one accent blue, dark hero. |
| Search | JSON-LD: SoftwareApplication only (a services firm described as software). FAQ block is on the page but no FAQPage type was found. Title and meta description present. |
| Bad | The page is long and abstract; the "AI platform" framing does not fit a contractor. |

### 5. MYCON (https://mycon.com)
Peer type: Texas GC with retail and industrial; recognised for culture.

| Area | What was seen |
|---|---|
| Header and routing | Award strip above the header ("Best place to work, large business category 2023 to 2026, Dallas Business Journal"). Logo left, nav: Reach, Culture, Projects, Industries, Insights, Careers, Subcontractors, Contact, and a search icon. Careers and Subcontractors are top-level. |
| Hero | Full-bleed video of a warehouse interior, a very large (191 px) headline "Together, we build" with a rotating word (Trust, Relationships, Excellence), and a counter "290 extraordinary people, MYCONIANS". |
| Proof | Award strip; headcount. No schema, stats grid or testimonials seen on the home page. |
| Case study | A retail case study landing page ("Building for Nashville's growing retail demand", featuring IKEA) has a hero, a call to contact the Nashville team and the office address, but only about 88 words in the HTML text and no schema. The case study itself is not on the page seen. |
| Type and spacing | Proxima Nova, huge light-weight headlines, immersive full-screen sections. |
| Search | No JSON-LD found on the home or the case study page. Home title is just "MYCON" and no meta description was found. Home has about 44 words of text. |
| Bad | Beautiful but nearly invisible to search: almost no text, no schema, a bare title. Case-study content is not readable on the page. |

### 6. Graycor, Retail and Shopping page (https://graycor.com/market_sector/retail-shopping/)
Peer type: national GC with a dedicated retail market page; good model for a market page.

| Area | What was seen |
|---|---|
| Header and routing | Logo left, nav: Our Work, Our Company, Our Commitment, News and Insights, Careers, Subs and Vendor; a yellow "Contact" block fixed in the top right corner. Careers and subcontractors are separate top-level items. |
| Hero | Wide mall interior photo with a headline band ("Built for your buyers") in a highlighted label style. |
| Proof | Two numbers (90+ retail projects in five years, $485M+ contract value), a "Who we work with" logo box (Simon, Brookfield, CoreAmerica, Dick's, Bass Pro, Arhaus, Westfield, Centennial), three featured projects with 3 short facts each ("9 buildings, 28-acre site, 145,000 square feet") and "Read the story" links, one named quote from a Simon Property Group director. |
| Market copy | A "Programmatic retail" subsection that names how work runs inside open stores: phased construction, in-store protection, customer-flow coordination, vendor logistics. |
| Lead capture | "Download your retail and shopping experience guide" (gated resource). |
| Search | JSON-LD: WebPage, ImageObject, BreadcrumbList, WebSite, Organization. Title and long meta description are specific ("Shopping Centers Construction Services"). |
| Bad | Heading hides in a highlighted label with the second word on a separate line; generic Organization schema. |

### 7. DPR Construction (https://www.dpr.com)
Peer type: best-in-class large-GC site design (not retail).

| Area | What was seen |
|---|---|
| Header and routing | A deliberately empty bar: Search on the left, logo centred, "Menu" on the right. The menu opens a full-width panel with four columns (Who We Are, How We Build, What We Build, News and Insights), each heading in its own colour, then two buttons (Project Search, Locations) and a utility row: Contact Us, Become a Subcontractor, Press Room, Join Our Team. Audiences are routed in that utility row. |
| Hero | Full-bleed photo of workers' vests, H1 in a high-contrast serif "We exist to build great things." at 96 px with a small caps strapline and a single "View projects" button. |
| Type and spacing | Bodoni-style serif for headlines paired with Franklin Gothic sans for labels; large scale, almost no ornament. |
| Search | JSON-LD: WebSite, LocalBusiness, Organization, BreadcrumbList. Meta description and title are set. |
| Bad | The menu hides all navigation behind one word; on its own that costs discoverability for first-time visitors. Little visible text on the home page (about 350 words). |

### 8. Turner Construction (https://www.turnerconstruction.com)
Peer type: largest US builder, used for header routing.

| Area | What was seen |
|---|---|
| Header and routing | Text nav (Our Company, Our Services, Our Projects, News and Insights, Careers), then two links at far right: "Contact Us" and "Become a Subcontractor". Contact opens a panel with HQ address and phone, a short form, an ethics hotline (24/7 number), and a separate Subcontractors block with a prequalification link. |
| Hero | Full-bleed photo with an animated script highlight on one word ("Making a Difference"); then a chooser "What do you want to build?" with three tiles: A Project, A Career, A Better Future. |
| Search | JSON-LD: Organization only. |
| Bad | Slow editorial pace; the chooser is generic. |

### 9. Alberici (https://www.alberici.com)
Peer type: 2024 WebAward Best Construction Website winner (per the award's own list).

| Area | What was seen |
|---|---|
| Header and routing | Logo, nav: Projects, Markets, Services, About, Careers, search, language switch. Markets dropdown lists 9 markets. |
| Hero | Full-bleed image of a worker in a safety vest reading "Safety works here", a centred two-line H1. Two CTA bands below: "Learn more about us" and "Join our team". |
| Proof and news | Three "Featured updates" tabs (News, Insights, Projects) with one card each. |
| Search | JSON-LD: Article, WebPage, ImageObject, BreadcrumbList, WebSite, Organization, Person. |
| Bad | The home page says little concretely: no numbers, no clients, and a slogan hero. |

### 10. Vitruvius Built (https://www.vitruviusbuilt.com)
Peer type: 2025 WebAward Best Construction Website winner (per the award's own list); luxury homes, so a craft reference only.

| Area | What was seen |
|---|---|
| Header and routing | Wordmark left, small-caps nav: Home, About, Projects, Architects, Cost Planning, Media, Contact Us. Audiences (architects) and a process page (Cost Planning) have their own nav items. |
| Hero | Full-bleed project photo with a black band below carrying a serif wordmark and H1 "Luxury custom home builder in Park City and the Wasatch Back". |
| Proof | One long client quote with names and the project name, a link to "Explore Axis" (a project), and a measurable promise: variance goal under 3 percent, most projects 0.5 to 2 percent. |
| Locations | One sentence naming the communities they build in (about 10 named). |
| Type and spacing | Cormorant Garamond serif in capitals, wide letter-spacing, black and white, heavy whitespace, 40 px H1. |
| Search | JSON-LD: WebSite, Organization, HomeAndConstructionBusiness. Specific title and meta description with place names. |
| Bad | The nav text is very small and low contrast against the hero photo at the size seen. |

---

## Part 2. Best practices to borrow, ranked by impact for NMBOC

Workstreams from `docs/review/loop-plan-r2.md`: W1 type, compact, no-break; W2 header, dropdowns, request buttons, theme button; W3 image system; W4 brands; W5 pages; W6 3D; W7 search-ready source.

| Rank | Practice | Seen on | W | NMBOC page |
|---|---|---|---|---|
| 1 | **Per-client program pages that read like data sheets.** One page per brand or program: years, store count, typical size, scope list, a "how the relationship started" paragraph, a facts list, one quote, 10 to 15 photos each captioned brand plus town, related programs. Use the same template for the brand viewer that opens from a logo. | A F Alber (Five Below page); Rycon (nationwide band and "Project Details" side card) | W4, W5, W7 | `/brands/<brand>` opened from the logo wall; also feeds Recent work and Projects cards |
| 2 | **GeneralContractor (or HomeAndConstructionBusiness) JSON-LD, filled in** (address, phone, foundingDate, areaServed, sameAs, description naming the work) plus BreadcrumbList on every inner page, and titles/descriptions that name the brand, town and count. NMBOC's live site has only a bare Organization. | A F Alber (full set), Vitruvius and Rycon (HomeAndConstructionBusiness), Graycor (specific meta) | W7 | Site-wide head; `/projects/<slug>`, `/news/<slug>` |
| 3 | **Split "Service request" from "Urgent emergency" with two plainly labelled paths, plus the phone number on every page.** Rycon splits the forms but omits the number beside them; TrueSource and Lessen put a phone or "after-hours" chip in the header or triage. Combine: phone and "Request service" visible in the header, "Request a bid" as the second button, the emergency form and the number together. | Rycon, TrueSource (phone in top bar), A F Alber (floating "Request a bid") | W2, W5 | Header on every page; `/request-service` (new) |
| 4 | **A plain "Built since 2024" table directly under the hero**: year, brand, town, type, one row per job, current work marked "in construction". It is real, dated, linkable proof that a photo strip alone does not give. | A F Alber | W5, W7 | Home, below the hero; also `/projects` |
| 5 | **Hero stats strip on service pages** (3 numbers, no more) with only numbers the owner has confirmed, e.g. years in business, brands served, response time. Rycon puts 24/7 as one of the three. | Rycon, Graycor, A F Alber (fact list) | W5 | Home hero and Services page |
| 6 | **Audience routing in a utility row, not the main nav**: Request service, Request a bid, Careers, and Vendors or subcontractors, with a visibly different treatment for the one primary action. DPR and Turner use a thin row or the far right; Graycor and MYCON make Careers and Subs top-level. For NMBOC keep three in the main nav (Services, Projects, About), a primary "Request service" button, and Careers and Vendors in the utility row. | DPR, Turner, MYCON, Graycor | W2 | Header (all pages) |
| 7 | **Self-triage chips on Home**: clickable problem statements ("After-hours emergency", "HVAC down", "Need a new build-out", "Need a bid") that route to the right form. Directly answers the owner's "What do you need today looks barren". | Lessen | W5 | Home "What do you need today?" |
| 8 | **Where we build as a table of states with counts and regions** (no map needed), each state a page. NMBOC can start with 4 to 6 states and add counts only once verified. | A F Alber | W5, W7 | New `/areas` page; state pages are what make "near me" searches indexable |
| 9 | **Market pages that describe how work runs in a live store** (phased work, in-store protection, customer flow, after-hours) with three numbers and three featured projects, each with three short facts ("9 buildings, 28 acres, 145,000 SF"). | Graycor | W5 | Retail we serve; one page per category |
| 10 | **Type pairing: one serif display face with one neutral sans for labels, big scale, little ornament** (DPR Bodoni-style plus Franklin Gothic; Vitruvius Cormorant in capitals). Rycon's Montserrat headings with orange eyebrow labels is the sans-only alternative. Keep H1 at 40 to 72 px, short lines. | DPR, Vitruvius, Rycon | W1 | Site-wide type scale; Home and About headings |
| 11 | **Header with few items and one accent button; dropdowns as a full-width, column-grouped panel with a coloured heading per column, or no dropdown at all.** Never nest. | DPR, Rycon (single orange pill) | W2 | Header and Services dropdown |
| 12 | **Name the photo.** A caption on the hero ("DSW, Yonkers, NY, 2015") and on every gallery image (brand plus town), and write the same text as alt. Costs nothing, improves trust and image search. | A F Alber | W3, W7 | Home hero, Projects gallery, Recent work |
| 13 | **Size and time table for each type of work** (e.g. retail 1,500 to 20,000 SF, 4 to 12 weeks). Buyers search for exactly this and almost nobody has it. Mark as "typical" and confirm numbers with the owner. | A F Alber | W5 | Services page |
| 14 | **Pricing and billing transparency lines for maintenance**: backup with billings, fixed or not-to-exceed options. | Rycon | W5 | Services (maintenance) |
| 15 | **A footer that carries the less-common audiences** (vendors, architects, prequalification, capabilities PDF, careers). | A F Alber | W2, W5 | Footer |
| 16 | **A floating primary button** ("Request a bid") fixed to the lower right. Note the owner's theme button also goes bottom right (W2): only one of the two can live there, so put the theme toggle in the header or place the request button on the other side, and confirm it clears the phone action bar. | A F Alber | W2 | Site-wide |
| 17 | **Hero caption plus single stat for 3D**: show the first 3D view as a headline fact ("a look at our Ivyland headquarters") and keep the model out of the critical path, so a heavy model does not hurt load. No competitor in this set has a 3D model, so this is a differentiator but also unproven. | none (observed gap) | W6 | `/virtual-tour`; Home 3D teaser |

---

## Part 3. Don't overdo it

| Leave out | Why |
|---|---|
| Scrolling headline word swaps, 190 px headlines, full-bleed video heroes (MYCON). | MYCON's home page has about 44 words, no schema and a bare "MYCON" title. It looks good but gives search almost nothing, which is the owner's top priority. Also conflicts with the reduced-motion rule. |
| A one-word "Menu" with nothing visible (DPR). | Fine for a company known by name. A firm trying to be found needs visible nav labels and a visible phone and request button. |
| "AI platform" or software framing and fake-dashboard hero mockups (Lessen). | NMBOC sells people and trucks. Borrow the self-triage chips and a short "how a request runs" strip only. SoftwareApplication schema would be wrong for NMBOC. |
| A "What do you want to build?" three-tile chooser (Turner). | Three generic tiles add a click; NMBOC's visitors already know which of service, bid or careers they want. Use real routing in the header. |
| Gated case studies and landing pages with no text (MYCON). | The case-study page is a hero and a contact box, not readable content or schema. Put the story on the page, plain HTML. |
| Marketing claims with no number behind them ("24/7 national" with no proof, TrueSource; slogan-only heroes, Alberici). | Only publish stats the owner has confirmed; leave a space rather than invent counts, and never ship counters that can show zero. |
| Hundreds of location pages. | A F Alber's per-state pages work because each lists real counted jobs. Start with 4 to 6 states, each page only once there are real projects to list. |
| Luxury-home styling (Vitruvius: tiny low-contrast capital nav, black-on-white restraint). | Right for homes, wrong for a facilities manager scanning for a phone number at 2 a.m.; the nav text there is also too small to meet NMBOC's accessibility rule. |
| Cookie banners that cover the screen on first load (Rycon). | Hides the hero and the call to action; keep consent minimal and non-blocking. |
| An embedded interactive map. | No peer in this set uses one; a state table with counts does the job and indexes better. |
| Competitor-style ENR, investor or ESOP sections, a PlanRoom, and an applicant-tracking careers search. | Out of scale for NMBOC (already ruled out in `competitors.md`). |
| Publishing EMR, insurance or licence numbers without the owner's documents. | None of the ten showed an EMR on the pages read; NMBOC should add one only from real paperwork (see `site-audit.md`). |

## Anti-patterns: Paramount Realty (owner: what not to do)

Source: paramountrealty.com home page read as page text via WebFetch (not a rendered view, so speed, mobile and motion are unverified); one guessed sub-page returned 404. Reference for what to avoid only, not a model.

| # | Seen on their site | What our site must do instead | Plan |
|---|---|---|---|
| 1 | Stats band shows "0" for every counter (animated numbers not in the HTML). | Put real figures in the markup; animation may only enhance them. | W5 |
| 2 | Footer reads "© 2022" while news is dated 2026. | Year and dates come from one source; no stale stamps. | W7 |
| 3 | Images carry no alt text; social icons have no accessible name. | Every image has meaningful alt, every icon link a label. | W3, W4 |
| 4 | Menu and search triggers are `javascript:void(0)` placeholders. | Real links or buttons, keyboard and screen-reader operable. | W2 |
| 5 | Same logo strip and hero images repeated in the markup several times. | One copy of each asset, lean page weight, no duplicate DOM. | W3, W7 |
| 6 | Repeated bare "VIEW" and "EXPLORE" links. | Link text names its target (for example "View Ivyland HQ"). | W2, W5 |
| 7 | Hero is a five-image rotator with a search overlay opening the page. | One clear first view, predictable timing, controls on hover (6.5 s play, 2.5 s hover-cycle). | W3, W6 |
| 8 | Header and footer category lists differ ("Under Development" vs "Development Projects"). | One naming set for navigation, filters and footer. | W2, W5 |
| 9 | Tenant Portal (rent login) sits in the main nav beside prospect links. | Separate request and visitor paths from existing-client paths; clear request buttons. | W2 |
| 10 | Bold claims ("20 million SF", "largest single-tenant developer") with no sourcing on the page. | Claims only from owner-supplied facts; named brands and projects as proof. | W4, W5 |
