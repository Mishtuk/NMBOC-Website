# Copy: NMBOC concept site (every visible word)

Paste verbatim. US English. Sources: nmboc.com saved pages (`.work/html/`), `docs/research/`. Facts appear once per
page. Unknowns get neutral wording on the page and are listed under "Facts to confirm with NMBOC" on About this concept
(D16); no `.todo` on built pages. Never invent a fact, number, state, role, pay or phone. "911" is plain text, never a link. The only phone is **888-340-6900** (`tel:+18883406900`); owner confirmed 2026-12-02 it is the 24/7 emergency response line, so "Call 24/7" is allowed. Emails: sales@, service@, employment@nmboc.com.
Online facts come from `docs/research/online-presence-2.md` ("Usable on the concept site") and the lead's rulings:
**founded 2001** (owner confirmed 2026-12-02; LinkedIn's 1991 is wrong): "25 years" and "since 2001" both fine (nmboc.com: "Celebrating 25 years"); "13-month warranty on qualifying projects" is from nmboc.com Home and Why NMBOC; **no star ratings**
anywhere; **no pay figures**; no headcount or revenue. Project-photo captions may grow from `docs/research/social-posts.md` later.
(Q2-10, 2026-12-15: every section below was copied word for word from the built pages in `demo/public/` after Q2-1..Q2-9. Straight
apostrophes here stand for the pages' curly ones.)

## Site-wide
- Name: NMBOC · Full name: National Maintenance & Build Out Company · Legal: National Maintenance & Build Out Company, LLC
- Slogan: Built Right. Maintained Right. Delivered Right.
- Skip link: Skip to content
- Concept bar (top of every page, links to features.html): "Concept site, not the official NMBOC website." · "About this concept"
- Wordmark: NMBOC logo image, alt "NMBOC home" (links to Home)
- Nav: Services (panel, group **Build**: **Retail build-outs** Remodels in open stores. · **Ground-up retail** New stores and pad
  buildings. Group **Maintain and manage**: **Facility maintenance** Care and 24/7 emergency response. · **National accounts**
  Multi-site retail brands, nationwide. Panel foot: "View all services" (/#services) · "Request a bid") · Virtual tour · Projects ·
  About · Careers · News · phone link "Emergency 888-340-6900" · theme button (aria-label "Switch to dark theme" / "Switch to
  light theme") · buttons: Request a bid · Request service · phone menu button "Menu"
- Menu (phone dialog, aria-label "Menu"): button "Close" · Home · Services (Retail build-outs · Ground-up retail · Facility
  maintenance · National accounts · View all services) · Virtual tour · Projects · About · Careers · News · Request service ·
  Request a bid · Apply for a job
- Phone action bar (aria-label "Quick actions"): visible labels Emergency (tel:+18883406900) · Service · Bid · Apply, with full
  aria-labels "Emergency line, call 888-340-6900, answered 24/7" · "Request service" · "Request a bid" · "Apply for a job"
- Footer: col 1 NMBOC logo (alt "NMBOC, National Maintenance and Build Out Company"), "National Maintenance & Build Out Company, LLC",
  "1044 Pulinski Road, Ivyland, PA 18974", "Phone 888-340-6900", "Sales sales@nmboc.com", "Service service@nmboc.com",
  "Careers employment@nmboc.com", "Nationwide across the US. Recent work: New Jersey, New York, Maryland, Pennsylvania."
  col 2 heading "Pages": Home, Retail build-outs, Ground-up retail, Facility maintenance, National accounts, Virtual tour,
  Projects, News, About, Careers, Request service, Request a bid. col 3 heading "More": Privacy note · About this
  concept. col 4 heading "Follow us": LinkedIn (https://www.linkedin.com/company/national-maintenance-&-build-out-company) ·
  Facebook (https://www.facebook.com/p/National-Maintenance-Build-Out-Company-100050520895835/) · Instagram (https://www.instagram.com/nmboc_/) ·
  TikTok and job links (https://linktr.ee/nmboc). Text links, 48px rows, `rel="noopener noreferrer"`, open in a new tab with " (opens in a new tab)" as visually hidden text.
  Bottom: "© 2026 National Maintenance & Build Out Company, LLC" · button "Colors"
- Colors panel (header and footer "Colors" buttons, D19): h2 **Colors** · button "Close" · "See the site in another color set. Light
  and Dark work with each one. Your pick is saved in this browser." · legend "Color set" (ten sets, name · line):
  Harbor Navy (tag "Default") Deep navy on cool grey, close to the navy in the NMBOC logo · Slate & Steel Blue-grey steel on concrete
  grey, the quietest set · Spruce Plan-room green on warm grey · Cyanotype Blueprint-paper ink blue on pale blue-grey · Ivyland Teal
  Deep teal on cool stone grey · Blueprint A brighter working blue, close to the menu blue on nmboc.com · Work Olive Work-wear olive on
  light canvas grey · Limestone & Terracotta Warm limestone with a muted clay accent · Graphite & Signal Near-black and grey, with one
  orange signal on numbers and rules · Charcoal & Hi-Vis Charcoal buttons, with safety yellow on dark bands and phase numbers ·
  "3D season": Normal · Snow · Christmas
- 3D stage, shared (all pages with a stage): "Pause rotation" / "Resume rotation" (tour.json) · "Turn on 3D view" / "Turn off
  3D view" · loading "Loading the 3D model" · poster caption for a model still "3D model" · no-WebGL line = tour.json `noWebgl`.
- Hotspot link (Tour hotspot cards; Home's phase 7 list and Facility maintenance's "What we look after" use their own forms, see those sections): "Request service for this" (visually hidden suffix ": {hotspot label}")
  -> `request-service.html?issue={hotspot id}`. Hotspot map (only these ids are accepted; the form's Type of problem it selects):
  a-hvac, b-hvac, c-hvac -> Heating or cooling · a-roof, b-roof, c-roof -> Roof or leak · a-light, b-light, c-light -> Electrical
  or lighting · a-doors, b-front, c-doors -> Doors, locks or storefront · a-plumb, b-plumb, c-plumb -> Plumbing or water ·
  c-kitchen -> Something else
- Form shared: "(required)", "(optional)"; error summary title (`p.err-title`) "Please fix these before sending:"; no-JS line (`<noscript>`, request-service, bid, careers) "This concept form needs JavaScript; call 888-340-6900."; button while checking "Checking...".
  **Nothing-is-sent line** (top of every concept form, and on every step of the bid form): "Nothing is sent: this is a concept
  site. What you type stays in this browser tab."
  **Not-sent panel** (all forms): h2 "Not sent: this is a concept site" · "On the live site, this would go straight to
  {team}. Nothing has left your browser. Here is what you entered:" · button "Edit the form" · line "Need help now? Call 888-340-6900."
  ({team}: "the service team" / "the sales team" / "the hiring team")
- Job card (shared by Home "Latest jobs", Tour "Recent projects", the Projects job wall, job and state pages): "{Mon YYYY} · {Stage}"
  · h3 "{job name}" (visually hidden suffix ": photos") · "{n} photos from phases {list}" (one photo: "1 photo from phase {n}"),
  e.g. "Nov 2026 · In construction" · "Burlington, Columbia, MD" · "7 photos from phases 1 to 3". Stages, from `data/job-meta.json`:
  Kickoff · In construction · Open · Complete.
- News card (Home row and News page): "{Month D, YYYY} · Project update" · h3 = the post's page title.

## Home (`index.html`)
- Title: Retail contractor for national brands | NMBOC
- Description: Retail contractor for build-outs, ground-up retail construction and 24/7 facility maintenance for national retail brands. Ivyland, PA, 25 years.
- Skip link inside the hero: "Skip the build" (to the vh line "End of the build")
- Eyebrow: Retail contractor for national brands · Ivyland, PA · 25 years
- h1: We build your stores. Then we keep them open.
- Lede: Retail build-outs, ground-up stores and 24/7 maintenance for national brands and landlords.
- Buttons: Request service · Request a bid · link: Apply for a job
- Emergency line: Fire, gas smell or someone hurt? Call 911 first. Store emergency? Call 888-340-6900, answered 24/7. (only the 888 number is a link)
- Hero foot: "Open the full tour" · "Skip the build"
- Stage: line drawing, aria-label "Line drawing of an anchor store and its parking lot, the store the phases below build" · cue
  "Scroll to watch it go up" (or "Pick a phase to build it") · phase rail (aria-label "Build phases"): Site and demolition ·
  Structure and framing · MEP rough-in · Close-in and finishes · Fixtures and storefront · Opening day · Ongoing care 24/7
  (each aria-label "Phase {n}: {name}") · now line "Phase {n} · {name}" · buttons "Previous phase" / "Next phase"
- Seven phase cards (photo slides, caption "Real NMBOC job" or "Real NMBOC job · {Brand}, {Town}, {ST}"; h2 "{NN}" + visually
  hidden "Phase {n}: " + title; text):
  01 Site and demolition: On a remodel we strip out the old interior; on a new pad we clear the site and set footings.
  02 Structure and framing (Ross, Howell, NJ): The slab goes down, then the steel columns, girders and roof joists, and the tall entry parapet that gives the store its presence.
  03 Mechanical, electrical and plumbing rough-in (Ross, Parsippany, NJ): Rooftop units are set and the ductwork, sprinkler mains, power and plumbing are run while everything is still open and easy to reach.
  04 Close-in and finishes (HomeGoods, Brick, NJ): The roof deck closes the building in, then the floor is finished and the stockroom, restrooms and offices take shape.
  05 Fixtures and storefront (Ross, Sunnyside, NY): Glazing and doors go into the storefront, the sign band goes up, and the sales floor fills with shelving, checkouts and lighting.
  06 Opening day (Sierra, Bridgeville, PA): Final inspections and the punch list are done, the lights are on, the lot is striped and the doors open.
  07 Ongoing care, 24/7: After opening we stay on call around the clock for the systems that keep the store trading: heating and cooling, roof, lighting, doors and plumbing.
  Phase 7 label "Request service for" + links (visually hidden prefix "Request service for "): Heating and cooling · Roof ·
  Lighting · Doors and storefront · Plumbing
- h2 **Three ways we work with you** · line: A store's life in seven phases, and which of our services takes each one.
  Chart head: Service · 1 2 3 4 5 6 7
  - Retail build-outs: Remodels, tenant improvements and interior build-outs for national brands, done with as little disruption to the store as we can. → "Retail build-outs" · Phases 1 and 3 to 6 of 7
  - Ground-up retail construction: New stores and pad buildings in shopping centers, from planning through completion, built on schedule, built well and ready to open. → "Ground-up retail" · Phases 1 to 6 of 7
  - Facility maintenance, 24/7: Proactive maintenance programs that keep multi-site portfolios open, compliant and performing, from small cosmetic repairs to large plumbing jobs, with 24/7 emergency response. → "Facility maintenance" · Phase 7 of 7
  Line under the chart: Many stores? National accounts: build-outs, new stores and 24/7 maintenance for multi-site retail brands, nationwide. ("National accounts" is the link)
- h2 **Latest jobs** · line: Dated from our own project posts, newest first. · link "See every job" · 5 job cards (Site-wide)
- h2 **Some of the brands we work for** (no line under it). Two rows of logos (alt = name), from the current site's client wall:
  Burlington · Chipotle · Five Below · Harbor Freight · HomeGoods · Marshalls · Michaels · Petco · Ross Dress for Less · Starbucks · TJ Maxx · Ulta Beauty · Verizon |
  Advance Auto Parts · Allied · CAVA · Club Champion · dd's DISCOUNTS · Federal Realty · Hallmark · HomeSense · Kimco Realty · Metro Commercial · Paramount Realty · Pretium · Sierra · Wilder
  (Owner confirmed 2026-12-02: "Allied", "Pretium", "Wilder", "Sierra" are the full names as used.)
- Facts line (under the brand wall): {years} years in business since 2001, as of {year} | 24/7 emergency response | 13-month warranty on qualifying projects | Nationwide (link to About, Where we work)
- h2 **News from NMBOC** · link "All news" · row buttons "Previous news" / "Next news" · 8 news cards (Site-wide)
- Closer band h2 **What do you need today?**
  - Something needs fixing · Call 888-340-6900, answered 24/7 for emergencies. → Request service
  - Planning a project · Remodels, build-outs and new stores for national brands. → Request a bid
  - Looking for work · We welcome people starting or growing a career in retail construction and field operations. Applying takes about 2 minutes on a phone. → Apply

## Retail build-outs (`retail-build-outs.html`)
- Title: Retail build-outs and remodels for national brands | NMBOC · Description: Remodels and interior build-outs in open stores for national retail brands, planned around store hours. Ivyland, PA, working nationwide.
- h1: Retail build-outs · Lede: Tenant improvements, retail fit-outs and interior build-outs for national retail chains and franchise programs. · Button: Request a bid
- Head ledger: Schedule · Off-hours and phased | Stores · Stay open | Standards · Your brand's, every location
- Head photos caption "Phase 5 · Fixtures and storefront" · button "Turn on 3D view" · under the 3D view: "Showing
  the build-out phases on a strip-center store."
- Layout: each section is a label-column row (h2 left, content right).
- h2 **What's included in a build-out** (ruled): Tenant improvements, retail fit-outs and interior build-outs · Off-hours and phased scheduling ·
  In-Store Productivity Audit · Value engineering: material alternatives and phased execution · National brand standards followed at every location ·
  Clear communication with your leadership team · Punch list oversight · A skilled, safety-focused crew · 13-month warranty on qualifying projects
- h2 **Build-out photos** · line: Real jobs, from stud walls to storefront glass. · 3 photo cards, caption "Real NMBOC job · {Brand}, {Town}, {ST}"
  (HomeGoods, Bridgeville, PA · Ross, Sunnyside, NY · Burlington, Montgomery Village, MD) · link "All build-out photos" (projects.html?type=buildout)
- Statement: Our proprietary In-Store Productivity Audit evaluates customer traffic flow, peak hours, and employee movement to develop construction strategies that reduce disruption and protect revenue.
- h2 **How a build-out works** (numbered, bold lead + line):
  1. Tell us about the project. Send a bid request or call. Our sales team follows up.
  2. We run the In-Store Productivity Audit. Customer traffic, peak hours and staff movement shape the schedule.
  3. Work is phased and off-hours. Our teams build inside occupied stores to keep disruption low.
  4. You stay informed. Milestone tracking and clear communication with your leadership team.
  5. We close out the punch list. Qualifying projects are backed by a 13-month warranty.
  Line: Build-outs skip phase 2: the structure is already there. · Phase links: 1 Site and demolition · 3 MEP rough-in · 4 Close-in and finishes · 5 Fixtures and storefront · 6 Opening day (each → tour.html?phase=N, aria-label "See phase N in 3D")
- h2 **Build-out questions** (details):
  - Can the store stay open during the work? · Yes. Our teams specialize in phased construction in occupied stores, with off-hours and phased scheduling to keep disruption low.
  - How do you plan around busy hours? · Our In-Store Productivity Audit looks at customer traffic, peak hours and how staff move through the store. The schedule is built from it.
  - Will every location match our brand standards? · That is the aim on every job. We follow national retail brand standards and keep them consistent from one location to the next.
  - Can you help control cost? · Yes, through value engineering: material alternatives, phased execution and tenant improvement optimization, without compromising quality or compliance.
  - Is the work under warranty? · Qualifying projects are backed by a 13-month warranty.
  - Where do you work? · Nationwide across the United States.
- h2 **Recent store jobs** (links to job pages): Burlington, Columbia, MD · Ross, Howell, NJ · Sierra, Bridgeville, PA
- Closer h2 **Planning a remodel or a new store?** · Request a bid · See build-out photos

## Ground-up retail construction (`commercial-construction.html`; file name kept, owner default: no URL change; nav/footer label "Ground-up retail")
- Title: Ground-up retail construction and pad buildings | NMBOC · Description: New stores and pad buildings in shopping centers, built from the ground up for national brands and landlords, from site work to opening day.
- Photo band caption "Phase 2 · Structure and framing" · h1: Ground-up retail construction · Lede: Full-service construction for new retail stores, pad buildings in shopping centers and major expansions, from planning through completion.
  · Button: Request a bid · button "Turn on 3D view" · under the 3D view: "Showing phases 1 to 6 on a retail pad building."
- h2 **What's included in ground-up work** (ruled): Dedicated executive project oversight · Permitting, procurement and scheduling ·
  Safety compliance and trade partner coordination · Milestone tracking and schedule accountability · Cost control through value engineering ·
  Quality assurance from start to finish · Multi-site retail construction management · 13-month warranty on qualifying projects
- h2 **Construction photos** · line: Real NMBOC jobs, from the first footing to the finished building. · link "All construction photos" (projects.html?type=construction)
- h2 **Seven phases, one schedule** · line: Our team oversees permitting, procurement, scheduling, safety compliance and trade partner coordination, so the building is ready to open and built to last. · link "See these phases in 3D"
  Spine rows (h3 = tour.json phase title, a link to tour.html?phase=N; text is this page's own):
  1 Site and demolition: We clear and grade the pad, bring in utilities and pour the footings, with erosion control around the site from day one.
  2 Structure and framing: The slab is poured and the walls, roof framing and the tower element at the entry are framed and braced.
  3 Mechanical, electrical and plumbing rough-in: Rooftop units, underground plumbing and, for a restaurant pad, the kitchen exhaust and grease interceptor go in, with power brought to the building.
  4 Close-in and finishes: Walls are clad and the roof is closed, the lot is paved and the curbs set, and the interior, restrooms and any dining room are finished.
  5 Fixtures and storefront: Glazing and doors go into the storefront, the sign band goes up and the sales floor fills with shelving, checkouts and lighting; on a restaurant pad, counters, seating, the pickup window and the drive-thru menu board go in too.
  6 Opening day: Final inspections and the punch list are done, the lot is striped, the lights are on and the building is ready to open (on a drive-thru pad, the first cars are in the lane).
  7 Ongoing care, 24/7: From there we keep it running: heating and cooling, roof, lighting, doors, plumbing and the kitchen exhaust, with help on the way 24/7.
- h2 **How a ground-up build works** (numbered, bold lead + line):
  1. Tell us about the site. Request a bid and our sales team follows up.
  2. We plan the build. Permitting, procurement, scheduling and safety compliance are set up before work starts.
  3. We build in phases. Seven phases from site work to opening day, with milestone tracking.
  4. You open. Final inspections and the punch list are done, and the building is ready to open.
  5. We keep it running. Phase 7 is ongoing care, with help 24/7.
- h2 **Ground-up questions** (details):
  - What kinds of buildings do you build? · New retail stores, pad buildings in shopping centers and major expansions.
  - Who handles permits and trades? · Our team oversees permitting, procurement, scheduling, safety compliance and trade partner coordination.
  - How will I know where the schedule stands? · Through dedicated executive project oversight, milestone tracking and schedule accountability.
  - Can you help keep costs down? · Yes. We use value engineering to find cost efficiencies without compromising quality or compliance.
  - Do you build more than one store? · Yes. We have multi-site retail construction management experience, and we work nationwide across the United States.
  - What happens after the store opens? · We stay on as the maintenance team, with 24/7 emergency response. Qualifying projects are also backed by a 13-month warranty.
- Closer h2 **Planning a new store?** · Request a bid · See construction photos
- (No job list on this page: no job on the site is confirmed ground-up yet, recent-work-2.md:26; owner list S10.)

## Facility maintenance (`facility-maintenance.html`)
- Title: 24/7 retail facility maintenance, nationwide | NMBOC · Description: Preventive maintenance programs and 24/7 emergency response for multi-site retail portfolios. Call 888-340-6900, answered day and night.
- h1: Facility maintenance, 24/7 · Lede: Maintenance programs for national retail portfolios that keep every location open, compliant and performing.
- Call block: Something broken right now? We answer 24/7. · button "Call 24/7: 888-340-6900" · Or email service@nmboc.com
- Head photos caption: Phase 7 starts on opening day. These are the parts of a store we keep working once it's open. · button "Turn on 3D view"
- h2 **What we look after** (ruled; h3 is a link to request-service.html?issue={id} + text, from tour.json Anchor store hotspots):
  Heating and cooling: Planned maintenance on every rooftop unit, and a technician on the way when one stops in the middle of a busy day. ·
  Roof: Inspections, drain clearing and leak repair before water reaches the sales floor. ·
  Lighting: Lot, storefront and interior lighting kept working, because a dark lot costs sales and feels unsafe. ·
  Doors and storefront: Automatic doors, glass and locks repaired fast, day or night, so the store can open and close securely. ·
  Plumbing: Restrooms, water heaters and drains looked after, with emergency response when something backs up.
  Line: Each one opens the service form with the problem chosen.
- h2 **Maintenance photos** · line: Real service calls and repairs on site. · link "All maintenance photos" (projects.html?type=maintenance)
- h2 **When something breaks** · 24/7 emergency response. Call first for water leaks, power, heating or cooling, security, or anything that keeps the store from opening.
  · h3 Have this ready: Brand and store number · Store address · What's wrong and when it started · Your work order number, if you have one
  · Already use a work-order platform? Include your work order number and the platform's name, and we'll match it. · link "Request service"
- h2 **Before it breaks** · Preventive maintenance planning keeps small problems small and every site on the same standard. Programs cover everything from small cosmetic repairs to large plumbing jobs.
  · h3 What's included in maintenance: 24/7 emergency response · Preventive maintenance planning · Real-time service tracking · Performance reporting and analytics · Verified quality control processes
- h2 **How a service call works** (numbered, bold lead + line):
  1. Call or request service. 888-340-6900 is answered 24/7.
  2. Give us the details. Brand and store number, address, what's wrong and when it started.
  3. We respond and track the call. Real-time service tracking from first call to finished work.
  4. The work is checked. Verified quality control processes on completed work.
  5. You see the results. Performance reporting you can share.
- h2 **Maintenance questions** (details):
  - Who do I call in an emergency? · Call 888-340-6900, answered 24/7. You can also email service@nmboc.com.
  - What counts as an emergency? · Water leaks, power, heating or cooling, security, or anything that keeps the store from opening.
  - What should I have ready when I call? · Your brand and store number, the store address, what's wrong and when it started, and your work order number if you have one.
  - We use a work-order platform. Can you match it? · Include your work order number and the platform's name, and we'll match it.
  - Do you do preventive maintenance? · Yes, as a program for your stores. To set one up, request a bid or email sales@nmboc.com.
  - Do you cover stores in every state? · We work nationwide across the United States.
- Closer h2 **Something broken right now?** · Call 24/7: 888-340-6900 · Request service
- (No job list on this page: no brand or region with a maintenance program is public, online-presence-2.md:133; owner list S11.)

## National accounts (`national-accounts.html`, F1, under Services)
- Title: National accounts for multi-site retail brands | NMBOC · Description: Build-outs, new stores and 24/7 maintenance for multi-site retail brands across the United States, with one number for every store: 888-340-6900.
- h1: National accounts · Lede: Build-outs, ground-up retail construction and 24/7 maintenance for retail brands with many locations, nationwide across the United States. · Button: Request a bid
- Head photos caption "Real NMBOC job · Five Below, Staten Island, NY"
- Logo strip label "Brands we work for" (TJ Maxx · Marshalls · HomeGoods · Ross Dress for Less · Burlington · Five Below · Ulta Beauty · Starbucks) + "and more"
  · line: We work nationwide across the United States, with 24/7 emergency response, {years} years in business and a 13-month warranty on qualifying projects.
- h2 **What's included for national accounts** · line: For enterprise retail chains, multi-site and franchise operators, and retail landlords.
  (ruled): Multi-site retail construction management, with project managers and service professionals on our own team · Brand standards
  kept consistent from one location to the next · Performance reporting you can share · One number for every store: 888-340-6900, answered
  24/7 for emergencies · A vetted national trade partner network
  · We provide retail build-outs and remodels, ground-up retail construction and facility maintenance with 24/7 emergency response. (three links)
  · button "Call 24/7: 888-340-6900" · link "Request service"
- h2 **Rollout photos** · line: Real jobs for national retail brands. · 3 cards: Real NMBOC job · HomeGoods, Brick, NJ | Real NMBOC job · Five Below, Gaithersburg, MD | Real NMBOC job · Marshalls, Cheektowaga, NY · link "All project photos"
- h2 **How a rollout works** (numbered, bold lead + line):
  1. Tell us about your portfolio. Request a bid and our sales team follows up.
  2. We plan around your standards. Brand standards and store operations set the schedule.
  3. Work is phased in open stores. Each location is held to the same standard.
  4. You track progress. Milestone tracking and performance reporting you can share.
  5. One number for service. 888-340-6900 is answered 24/7 for emergencies.
- h2 **Questions from multi-site teams** (details):
  - Who do you work for? · Enterprise retail chains, multi-site and franchise operators, and retail landlords.
  - Do you work in every state? · We work nationwide across the United States.
  - Can our stores stay open during the work? · Yes. Our teams specialize in phased construction in occupied stores, keeping disruption low.
  - Who do my stores call when something breaks? · One number for every store: 888-340-6900, answered 24/7 for emergencies.
  - Is the work done by your own people? · Our project managers and service professionals are on our own team. A vetted national trade partner network supports multi-site work.
  - Is there a warranty? · Qualifying projects are backed by a 13-month warranty.
- h2 **Who leads it** (name · title · line, same as About): John Folz · President · Leads corporate strategy, national client
  partnerships and operational oversight. | Brian Folz · VP of Service Operations · Leads nationwide facility maintenance programs
  and multi-site service delivery.
- h2 **Examples** (links to job pages): HomeGoods, Bridgeville, PA · Marshalls, Buffalo, NY · Five Below, Staten Island, NY ·
  label "Recent work by state": Pennsylvania · New Jersey · New York · Maryland (links to the state pages)
- Closer h2 **Planning work across many locations?** · button "Request a bid" · Email sales@nmboc.com

## Virtual tour (`tour.html`) — also the words for `data/tour.json`
- Title: Virtual tour: a store from site work to opening | NMBOC · Description: Walk a 3D store through seven phases, from empty site to opening day and ongoing care.
- h1: Virtual tour · Line: Walk through a store from empty site to opening day, then see what we look after once it's open.
- Building names: Anchor store · Strip-center store (rename tour.json "Inline store") · Pad building (was "Restaurant pad"). Taglines, phase titles,
  UI strings, per-building phase texts and hotspots: **keep `data/tour.json` as written** (US spelling), with these edits only:
  - A phase 6: "...ready for its first customers on the date it was promised." → "...ready for its first customers."
  - C phase 6: "The restaurant opens on schedule." → "The building is ready to open."
  - C name "Restaurant pad" → "Pad building"; C tagline → "A ground-up retail pad building with a drive-thru lane, on its own pad site in a shopping center."
  - a-site: "neighbouring" → "neighboring"
  - Phase index (first sentence shows, so phases 4 and 6 run 2-3 lines like the others): A phase 4 "The roof deck closes the building in, then the floor is finished and the stockroom, restrooms and offices take shape." · C phase 4 "Walls are clad and the roof is closed, the lot is paved and the curbs set, and the kitchen, restrooms and dining room are finished." · phase 6 of A, B and C starts "Final inspections and the punch list are done, the lights are on ..." (A: "... the lot is striped and the doors open."; B: "... and the doors open, with the shared lot restriped."; C: "... the lot is striped, the lights are on and the first cars are in the drive-thru lane."). The rest of each text is unchanged.
  - c-kitchen: label "Kitchen" · text "Kitchen hoods, exhaust and the rooms around them kept in working order, because a down kitchen can keep the store from opening." (no claim to repair cooking equipment)
  - c-hvac: "...serviced on schedule and repaired fast when they fail." → "...serviced on a schedule, with help on the way when they fail."
  - b-fix: "set to the planogram" → "set to the brand's layout"
  - C phase 5 (Q2-2): "Kitchen equipment, counters and seating arrive, ..." → "Counters and seating arrive, the storefront and pickup window are glazed, the lot is paved and curbed, and the drive-thru menu board goes up."
  - C phase 7 (Q2-2): "...plumbing and kitchen equipment..." → "From there we keep it running: heating and cooling, roof, lighting, doors, plumbing and the kitchen exhaust, with help on the way 24/7."
  - E note (Sunnyside) and G note (Staten Island) (Q2-2): ", shown as we handed it over" dropped. E: "A street-front store in a red-brick block in Sunnyside, Queens. Modelled from our own job photos; sizes are estimates." · G: "An inline store in a new strip center on Staten Island, NY. Modelled from our photo of the storefront from the lot; the other units are plain stand-ins and sizes are estimates."
  - The unused "modelSoon" string ("Model to come") is deleted (Q2-2).
  - Every phase-7 hotspot card ends with the shared hotspot link "Request service for this" (tour UI adds it; not in tour.json).
- Page-only words (not in tour.json): stepper "Previous phase" / "Next phase"; "Play all phases" / "Stop" (under reduced motion
  the button is "Next phase" only); live status "Playing phase {n} of 7" and, at the end, "Done. Showing phase 7."; loading "Loading the 3D model"; the noWebgl line
  from tour.json for errors; panel h2 uses the phase title; under the stepper on 390 the short names are hidden, numbers stay.
- Fallback figures (`[data-tour-fallback]`): figcaption = numeral + phase title + building A's phase text.
- Phase index (below the stepper), h2 **Seven phases**: one row per phase = numeral · short name · the first sentence of the chosen building's phase text (from tour.json); a click jumps the stage to that phase.
- h2 **Recent projects** · line: Real stores we have worked on lately, newest first. · link "See every project" · 4 job cards (Site-wide) · h2 **Project models**
- Closer h2 **Like what you see?** · Request a bid · See real projects

## Projects (`projects.html`)
- Title: Retail construction projects and job photos | NMBOC · Description: Photos from our retail jobs: build-outs, ground-up stores and maintenance for national brands in PA, NJ, NY, MD and beyond.
- h1: Projects · Line: Photos from our job sites: retail build-outs, ground-up retail construction, maintenance and finished stores.
- Filters (selects, r9 H12): "Show": All · Build-outs · Ground-up · Maintenance | "Brand": All + the brands with photos | "State": All ·
  Maryland · New Jersey · New York · Pennsylvania · count "Showing {j} jobs and {p} photos" (no job matches: "Showing {p} photos";
  one: "1 job", "1 photo"), e.g. "Showing 17 jobs and 148 photos" · button "Clear filters"
- h2 **Jobs** · link "Skip to all photos" · line: Dated from our own project posts, newest first. · the job wall (job cards, Site-wide)
- h2 **All photos** · link "Follow along on Instagram" (https://www.instagram.com/nmboc_/, new tab, visually hidden " (opens in a new tab)")
  · caption per photo: {job name or photo label} + "Phase {n}" · button "Show all {N} photos"
- Empty filter: h3 No photos in this group yet · Try another group. · button "Show all"
- Photo viewer (one for every photo preview, Q4): heading "{Brand}, {Town ST}" for a job photo, else "Photos from NMBOC job sites" (Q6) · Close · arrows "Previous photo" / "Next photo" · caption row: phase or category caption, visible "{i} of {n}" at its right end (Q2; none for a lone photo, Q5). Removed in Q4: the "{n} photos from this job" line and the "More from this job" and "Related work" rows
- Closer h2 **Planning a build-out or a new store?** · Request a bid · Open the virtual tour
- Removed (Q2-10 record): the F6 band and its four Instagram rows (Nov 2026 Retail store, Pennsylvania, Phase 4 · Oct 2026 Retail
  store, Pennsylvania, Phase 6 · May 2026 Retail store, New Jersey, Phase 1 · May 2026 Retail store, New York, Phase 6), its
  "Follow along on Instagram" link under the rows, and the old "Your big box retail specialist, delivering consistency at scale."
  closer quote. The job wall (h2 Jobs) and the generated job pages replaced them.

## Request service (`request-service.html`)
- Title: Request retail facility service, 24/7 | NMBOC · Description: Report a store problem and request service. For emergencies call 888-340-6900, answered 24/7.
- h1: Request service · 911 line (bold): Fire, gas smell or someone hurt? Call 911 first. · Line: Store emergency? Water, power,
  heating or cooling, security, or a store that can't open: call us now.
- Button: Call 24/7: 888-340-6900 · under it: Not urgent? Use the form below or email service@nmboc.com. · Head photo (right, >=820): maintenance photo, caption "Phase 7 · Ongoing care 24/7"
- h2 **In an emergency** (numbered, F2):
  1. Fire, gas smell, someone hurt, or water near power or outlets? Call 911 first.
  2. Keep people away from the area. Don't try to fix it yourself.
  3. Call us at 888-340-6900. We answer 24/7.
  4. Have your store number and work order number ready, if you have them.
- h2 **Send a service request** · strip: "Emergency? Don't use this form. Call 888-340-6900, answered 24/7." · then the nothing-is-sent line (Site-wide)
  - Prefill note (F3, only when `?issue=` matches the hotspot map): "From the virtual tour: {hotspot label}. We chose the type of
    problem for you; change it if it's wrong." · button "Clear"
  - Fieldset "Where": Brand or company (required) · Store or site number (required), hint "N/A is fine" · Street address (required) · City (required) · State (required, select of US states, first option "Choose a state") · ZIP code (required)
  - Fieldset "What": Type of problem (required, select, first option "Choose the type of problem"): Heating or cooling · Electrical or lighting · Plumbing or water · Roof or leak · Doors, locks or storefront · Floors, ceilings or walls · Fire or life safety · Signs · Something else
    (Something else shows: Tell us what's wrong (required)) · How urgent is it? (required): **Emergency** Safety, flooding, no power, or the store can't open · **Urgent** Affects the store, but it can stay open · **Routine** Can be scheduled
    Emergency reveal: Please call 888-340-6900 now as well. The line is answered 24/7 and is the fastest way to reach us in an emergency. [Call 888-340-6900]
    What's going on? (required), hint "A few sentences is plenty" · Photos (optional), hint "Up to 5 photos. On a phone this opens the camera."
  - Fieldset "Who": Your name (required) · Your role (optional), hint "For example store manager or facility manager" · Best phone number (required) · Email (required), hint "So the service team can reach you with updates"
  - Fieldset "Work order": Work order or PO number (optional), hint "We'll match it to your system." · Work-order platform (optional) · Best time to visit or site access (optional), hint "For example after 9 PM, or an on-site contact"
  - Button: Send request · Privacy line: What we ask for and why: see the privacy note. (link "privacy note" -> privacy.html)
  - Errors: Enter the brand or company. · Enter the store number, or N/A. · Enter the street address. · Enter the city. · Choose a state. · Enter a 5-digit ZIP code. · Choose the type of problem. · Tell us what the problem is. · Choose how urgent it is. · Tell us what's going on (at least 10 characters). · Enter your name. · Enter a phone number with at least 10 digits. · Enter an email address like name@example.com. · Choose up to 5 photos (JPG, PNG, HEIC or WebP, 10 MB each).
- Aside h2 **Have this ready** (ruled): Brand and store number · Store address · What's wrong and when it started · Whether the store is open or closed · Your work order number, if you have one
- Aside h2 **What happens next** (numbered): The service team reads your request. · They reach you by the phone or email you give.
  · Store emergency? Don't wait for a reply. Call 888-340-6900, answered 24/7.
- h2 **Questions about service** (F8, details):
  - Is the phone answered at night and on weekends? · Yes. 888-340-6900 is our 24/7 emergency response line.
  - Should I call or use the form? · Call for anything that keeps the store from opening or isn't safe. Use the form for work
    that can be scheduled.
  - Where do you work? · Nationwide, across the United States, from our headquarters in Ivyland, PA.
  - We already have a work order in our own system. · Add the work order number and the platform's name so nothing gets entered twice.
- Closer (dark band): Prefer to talk it through? · button "Call 888-340-6900" · Email service@nmboc.com

## Request a bid (`request-a-bid.html`)
- Title: Request a bid for a retail project | NMBOC · Description: Tell us about your build-out, new store or maintenance program and we will prepare a bid.
- h1: Request a bid · Lede: Planning a retail build-out, a new store or a maintenance program? A short description is enough to start.
- h2 **Project details** (F4 step form; every step starts with the nothing-is-sent line from Site-wide)
  - Progress (aria-label "Steps"): 1 Project · 2 Size · 3 Timing · 4 Your details · Review (a check mark instead of a number) · step heading pattern: "Step {n} of 4: {name}" · buttons "Back" · "Next" · on step 4 "Review your request"
  - Step 1 **Project**: Project type (required): Retail build-out or remodel · Ground-up retail construction · Facility maintenance program · Other retail work
    (Other retail work shows: What kind of retail project is it? (required))
  - Step 2 **Where and how big**: Location (required), hint "City and state, or a list of sites" · Number of sites (optional; digits only; error "Enter the number of sites as digits, like 12.") · Approximate size (optional), hint "Square feet, if you know it"
  - Step 3 **Timing and details**: When would you like to start? (optional): Within 3 months · 3 to 6 months · 6 to 12 months · Not sure yet · Tell us about the project (required)
  - Step 4 **Your details**: Company (required) · Your name (required) · Your role (optional) · Email (required) · Phone (required)
  - Review (progress name "Review"): h3 "Check your answers" · each answer has "Change" (visually hidden suffix ": {field label}") ·
    unanswered optional fields show "Not given" · button "Send bid request" -> not-sent panel ({team} = "the sales team")
  - Errors: Choose a project type. · Tell us what kind of retail project it is. · Enter a location. · Enter the number of sites as digits, like 12. · Tell us about the project (at least 10 characters). · Enter your company. · Enter your name. · Enter an email address like name@example.com. · Enter a phone number with at least 10 digits.
  - Privacy line under the form: What we ask for and why: see the privacy note. (link -> privacy.html)
- Aside h2 **What helps us quote**: Drawings or a scope of work · Square footage and number of sites · Your target dates · Brand standards or landlord rules
- Aside h2 **After you send it** (numbered): Our sales team reads your request. · They follow up by the email or phone you give. · Drawings or a scope help, but are not needed to start.
- Aside h2 **Prefer to talk?** Email sales@nmboc.com or call 888-340-6900. · For an urgent problem at an open store, use Request service or call the same number, answered 24/7.
- h2 **Questions about bids** (F8, details):
  - What kinds of projects do you take on? · Retail build-outs and remodels, ground-up retail construction, and facility maintenance programs for retail stores.
  - Can you work while our store stays open? · Yes. We plan phased and off-hours work around store operations.
  - Do you work outside Pennsylvania? · Yes. We work nationwide across the United States, with crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware.
  - Do you offer a warranty? · Yes, a 13-month warranty on qualifying projects.
  - Do I need drawings to ask for a bid? · No. A short description is enough to start. Drawings, square footage and target dates help us quote.
- (No closer band on this page; the aside carries the phone and email.)

## About (`about.html`)
- Title: Family-owned retail contractor in Ivyland, PA | NMBOC · Description: Founded in 2001 and family-owned, NMBOC builds and maintains stores for national retail brands and landlords from Ivyland, PA.
- h1: About NMBOC · Statement: We help protect your brand, your business and your bottom line.
- Facts: In business · {years} years | Warranty on qualifying projects · 13-month | Emergency response · 24/7 | Coverage · Nationwide
- Head photos (slides, label "Our crews at work")
- h2 **Our story** · NMBOC was founded in 2001 and is family-owned. From our headquarters in Ivyland, PA, we build and maintain stores for national retail brands and retail landlords: remodels and build-outs, new stores and pad buildings, and 24/7 maintenance.
  · In 2026 we marked 25 years. The year started with a company event in January, and in September our 9/11 flag raising ceremony, open to our neighbors, also marked our 25th anniversary.
  · link "See our events in News"
- h2 **Leadership team** · line: Family-owned and leadership-driven, we combine entrepreneurial responsiveness with structured execution systems typical of large national firms. Our organization includes experienced project managers, service professionals, and a vetted national trade partner network aligned to rigorous quality and safety standards.
  (name · title · line): John Folz · President · Leads corporate strategy, national client partnerships and operational oversight. | Stephen Folz · Vice President · Oversees estimating, operational management and large-scale project execution. | Brian Folz · VP of Service Operations · Leads nationwide facility maintenance programs and multi-site service delivery. | Leslie Folz · CFO · Oversees financial management, budgeting and fiscal controls. | Scott Duretz · Director of Operations · Supports daily operations and successful project delivery across internal teams and field operations. | Bill McCabe · Project Manager · Oversees complex multi-location construction programs. | Joe Kornsey · Project Manager · Provides field leadership and project execution oversight. | Tom McQuiggan · Project Manager · Manages open-store remodels and ADA compliance upgrades.
- h2 **Retail we serve**: Big box retail · National retail chains · Grocery and specialty retail · Restaurant chains on retail pads · Shopping-center pad buildings · Retail property management portfolios
- h2 **Where we work** · Nationwide, across the United States, from our headquarters in Ivyland, PA. Crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware. · link "See our headquarters in 3D" · HQ photo caption "Headquarters · Ivyland, PA"
  · h3 **Where we build** · line: Jobs with photos on this site, not a full count. We work nationwide. · table State · Jobs · Towns
  (state links to its page, visually hidden suffix " jobs"): New Jersey · 6 · Howell, Parsippany, Somers Point, Brick, Ocean City, Galloway |
  New York · 5 · Sunnyside, Buffalo, Cheektowaga, Lake Grove, Staten Island | Maryland · 3 · Columbia, Montgomery Village, Gaithersburg |
  Pennsylvania · 3 · Bridgeville, Cheltenham (counts and towns computed from the job pages)
- h2 **Where to meet us** (ruled rows, date label left; tag "Next" on the first row still ahead, "Recently" once past, computed at load):
  9-10 December 2026 · ICSC New York, Javits Center, New York
  18 November 2026 · Philly Buildings Engineering & Facility Maintenance Show, Greater Philadelphia Expo Center, Oaks, PA: Booth #409 and refreshment sponsor
  18-21 May 2026 · ICSC 2026 Las Vegas, Booth 151Y
  · h3 **Our headquarters** · 1044 Pulinski Road · Ivyland, PA 18974 · link "Open in Google Maps" (new tab, visually hidden " (opens in a new tab)")
- Closer h2 **Planning a project?** · Request a bid · link "Get directions" (https://www.google.com/maps/search/?api=1&query=1044+Pulinski+Road+Ivyland+PA+18974, new tab, visually hidden " (opens Google Maps in a new tab)")

## Careers (`careers.html`)
- Title: Retail construction jobs in PA, NJ, MD, DE | NMBOC · Description: Field and office jobs in retail construction and maintenance across PA, NJ, MD and DE. Apply on a phone; a resume is optional.
- h1: Careers · Lede: We welcome people starting or growing a career in retail construction and field operations. · Button: Apply now
- Ledger: Apply in · About 2 minutes | Resume · Optional | Based in · Ivyland, PA | Questions · employment@nmboc.com
- h2 **Open roles** · line: Roles as posted in December 2026, from NMBOC's public job links. Postings change, so if yours isn't here, apply below.
  Filter (F9) legend "Show": All roles · Field · Office · count "Showing {n} roles" (1: "Showing 1 role")
  Pay note: All our work is in retail stores. Pay depends on the role and your experience. We'll go over it with you when we talk.
  Two columns, h3 "Field" and "Office"; each role card: h4 title · optional note · button "Apply" (visually hidden suffix ": {title}")
  preselecting the role, from `data/roles.json` (NMBOC's own posted titles, kept word for word; see Facts to confirm):
  Field: Carpenter · Lead Commercial Electrician · Working Superintendent · Welder/Fabricator · Warehouse Worker / Delivery Driver (note "Supports our retail store crews.")
  Office: Facility Maintenance & Commercial Construction Support (Office Team Member) · Construction-Service Coordinator ·
  Administrative Assistant · Accounting & Bookkeeping Assistant · Project Manager Assistant
  (Field/Office split is ours from the role titles; listed under Facts to confirm.)
  Empty roles.json or a filter with 0 roles → h3 "No roles listed right now" · "Send us your details and we'll keep them on file." · button "Send us your details"
  No-JS line: The role list needs JavaScript. You can still apply below, or email employment@nmboc.com.
  Below: "Don't see your role? Apply anyway" (#apply)
- h2 **Why work here** (ruled list): A family-owned company with 25 years in business · Work for national retail brands, from new stores to day-to-day maintenance · Crews across Eastern Pennsylvania, New Jersey, Maryland and Delaware · Benefits named in our past job posts: 401(k) match, health, dental, vision, life insurance and paid time off
  Owner note (hidden unless owner notes are on): Confirm this benefits list is current before anything goes public
- h2 **Kinds of work** · line: Every job is in a retail store.
  - h3 Retail build-outs · Fit-outs and remodels inside open and new stores. · link "See retail build-outs"
  - h3 Ground-up retail · New retail buildings and pads, from site work to opening day. · link "See ground-up retail"
  - h3 Facility maintenance · Repairs and care for open stores, on call 24/7. · link "See facility maintenance"
- h2 **A day in the field** · photo captions: Marking a metal track in the field · Installing slatwall panels on a sales floor · Handling a storefront window pane · Installing fixtures above shelves · Repairing a wall from scaffolding
  Owner note: A short quote from a crew member, first name and role, used with their OK
- h2 **How hiring works** (four steps, h3 + line):
  Apply · A resume is optional. | We read it · The hiring team looks over your application. | We reach out · If it's a fit, we reach out by phone or email to talk it through.
  (owner note: Usual time from applying to a first call) | Role and pay · We go over the role and pay with you.
  · Prefer email? Write to employment@nmboc.com.
- h2 **Apply in about 2 minutes** (id apply): no-JS line, then the nothing-is-sent line (Site-wide) · Note: We don't ask for your Social Security number, date of birth or pay history.
  Fields: Full name (required) · Phone (required) · Email (required) · Role (required, select: first option "Choose a role", then General interest + roles) · City or ZIP code (required) · Years of trade experience (required, select: "Choose one", Less than 1 · 1 to 2 · 3 to 5 · 6 to 10 · More than 10) · Licenses and certifications (optional): EPA 608 · OSHA 10 · OSHA 30 · State trade license · Other (Other shows: Which license or certification? (required)) · Valid driver's license? (required) Yes / No · Authorized to work in the US? (required) Yes / No · Questions about pay or benefits? (optional, one free-text field), hint "Add the pay you're looking for (hourly or yearly), or ask us anything. Leave it blank if you'd rather talk about it." · Resume (optional) file, hint "PDF or Word, up to 10 MB.", or checkbox "I'll send it later"
  Button: Send application · Privacy line: What we ask for and why: see the privacy note. (link -> privacy.html)
  Errors: Enter your name. · Enter a phone number with at least 10 digits. · Enter an email address like name@example.com. · Choose a role, or General interest. · Choose from the list. · Enter your city or ZIP code. · Choose your years of experience. · Tell us which license or certification. · Answer yes or no. · Choose a PDF or Word file under 10 MB.
- h2 **Questions about applying** (details, exactly these four):
  - Do I need a resume? · No. Add one if you have it, or email a PDF to employment@nmboc.com later.
  - Where do I see the pay for a role? · We'll share the pay for a role when we talk. Feel free to tell us what you're looking for in the form.
  - Where is the work? · Every job is in a retail store. Our crews work across Eastern Pennsylvania, New Jersey, Maryland and Delaware, and we're based in Ivyland, PA.
  - Can I apply if I'm new to the trades? · Yes. We welcome people starting or growing a career in construction and field operations. Pick "Less than 1" for experience.
- Closer h2 **Not ready to apply yet?** · Email employment@nmboc.com · See open roles

## About this concept (`features.html`, footer link only)
- Title: About this concept | NMBOC · Description: A working concept for a new nmboc.com: what each feature does and why it helps, plus the facts to confirm with NMBOC. · h1: About this concept · Lede: A working concept for a new nmboc.com, built to show features that could help win national accounts, give clients a fast path to service and hire technicians. Each item below says what it does and why it helps.
- h2 **What is in the concept** · line: The seven phases are this concept's way to show how a store is built and cared for. They are not a published NMBOC process.
  Four groups (h3 · items as h4 + text · link):
  - **For a store that needs service** → Request service
    Call-first service page · 911 comes first for danger, then our 24/7 number, then a short form with store, problem, urgency and work order number. Emergencies go by phone; the form asks for the details the service team needs.
    Emergency steps · Four plain steps say what to do right now, with 911 first. They keep people safe and get the right details to the service team.
    From the model to a service request · Each hotspot in the 3D model has a "Request service for this" link that opens the form with the problem chosen. It is one less step for a store manager with a problem.
    Short FAQs · Plain answers sit on the service and bid pages. They answer the common questions before anyone has to call.
  - **For a buyer planning work** → Request a bid
    3D virtual tour · A store goes up phase by phase in three building types, with "Play all phases" and hotspots for what we maintain once it's open. A buyer can see every phase without a meeting.
    Step-by-step bid form · Four short steps and a review page replace one long form. It is easier to finish on a phone, and sales gets the details needed to start a quote.
    National accounts page · One page covers multi-site programs: rollouts, 24/7 service and reporting. It speaks to procurement at large brands, who buy across many stores.
    Job wall · Projects opens on a wall of dated jobs and their photos from public posts, with a full-screen photo viewer. It shows the work is current.
  - **For a job seeker** → Careers
    Careers with a 2-minute apply · Open roles sit in Field and Office columns, next to a short phone form with no resume needed. It is meant to make applying quick on a phone.
    Three actions on every page · Request service, Request a bid and Apply are one tap away in the header and, on phones, in a bar at the bottom. Clients, buyers and job seekers each find their own door.
    Fast on phones · Photos come in modern formats at the right size, fonts are served from the site itself, and 3D loads only when needed. It is meant for job-site phone connections.
    Privacy note · One page says what each form asks for and why. It builds trust before someone shares their details.
  - **Under the hood** → Home
    3D model on every key page · Home opens on a live 3D store; service pages show their own phases, with a "Turn on 3D view" button. It shows the whole build-and-maintain story in one place.
    Light and dark themes · A labeled switch in the header follows the phone's setting until changed. It makes reading easier on site at night and in bright daylight.
    Built for everyone · Pages are keyboard-friendly, with visible focus, large tap targets, zoom allowed and calm motion that stops when a visitor asks for less. It is built and tested against the WCAG 2.2 AA accessibility standard.
    Ready for Google · Each page has a clear title and description, plus business details search engines can read. Search engines get accurate details for each page.
- h2 **Facts to confirm with NMBOC** · line: This concept uses only public information. These items need NMBOC's answer before
  anything goes live; until then the site uses neutral wording. (ruled list)
  Pay for each open role · Which roles are field and which are office · Which roles are still open · Current benefits · What
  happens after someone applies (hiring steps) · What happens after a bid request or a service request · Memberships and
  credentials · Safety record (EMR), from the insurer's letter · Certifications and licenses held · Crew training records ·
  Work-order platforms NMBOC is set up on · Sign-off on each job on Projects and the phase tags on its photos · Privacy wording
  for the live site · Photos for phases that only have a 3D model still for now · The 25th-anniversary badge for the About page
- h2 **Owner notes** · Careers has a few spots waiting for NMBOC's own words, such as a crew quote and how soon we call applicants. They stay hidden so the page reads as finished. Turn them on to see where they go; the choice is saved in this browser.
  · button "Show owner notes" (a toggle, aria-pressed; ?notes=1 / ?notes=0 also work)
- h2 **Try the color sets** · Harbor Navy is the color set for this site. Nine others are here to compare, each with a light and a dark theme. Your pick applies to every page and is saved in this browser. The Colors button in the header changes it too.
  · legend "Color set" (the same ten sets as the Colors panel, Site-wide) · "Theme": Light · Dark
- Closer h2 **Where to next?** · Open the virtual tour · Back to Home

## Privacy note (`privacy.html`, F11, footer only)
- Title: Privacy note | NMBOC · Description: What each form on this site asks for and why. On this concept site, nothing is sent.
- h1: Privacy note · Lede: What each form asks for, and why we'd need it.
- h2 **Service request form** · What it asks: your store and address, the problem and how urgent it is, your name, phone and email,
  and your work order number. Photos are optional. · Why: so the service team can find the store, send the right person and
  reach you with updates.
- h2 **Bid request form** · What it asks: your company, name, email and phone, the project type, location and a short description.
  Size, number of sites and timing are optional. · Why: so the sales team can understand the project and follow up.
- h2 **Apply for a job** · What it asks: your name, phone, email, the role, your city or ZIP code, your experience, and two
  yes-or-no questions. Pay, licenses and a resume are optional. · Why: so the hiring team can match you to a role and call you.
  We never ask for your Social Security number, date of birth or pay history.
- h2 **On this concept site** (ruled): Nothing you type is sent anywhere. It stays in your browser tab until you leave the page. ·
  No cookies, analytics or tracking of our own. The map on About is a Google Maps embed. It loads from Google, which may set its own cookies. ·
  Your theme (light or dark), color set and 3D season are saved in your browser so the next page matches. You can clear them by clearing this site's data.
- Closer h2 **Where to next?** · Request service · Back to Home

## 404 (`404.html`)
- Title: Page not found | NMBOC (tab title, unchanged in the source) · Description: That page isn't here. It may have moved.
- h1: We can't find that page · Line: It may have moved. Try one of these.
- Buttons: Request service · Go to Home · Call 888-340-6900
- h2 **Where to next?** · Projects · Virtual tour · Services · Careers

## Job pages (`projects/*.html`, generated by `tools/seo-pages.mjs` from `data/job-meta.json`)
One page per job with a confirmed source row (month, quote and an NMBOC Instagram post). 17 pages today.
- Title: "{Brand} store project, {Town}, {ST} | NMBOC" (no brand: "{Kind or Retail project}, {Town}, {ST} | NMBOC") ·
  Description: "{job name}: {n} photos from our project posts, by NMBOC, a family-owned retail contractor in Ivyland, PA, for national brands."
  ("1 photo" for one)
- Job name: "{Brand}, {Town}, {ST}" (no brand: "{Kind}, {Town}, {ST}", e.g. "Interior fit-out, Ocean City, NJ")
- Crumbs: Home › Projects › {job name} · label "{Kind · }{Town}, {ST} · {Month YYYY}" · h1 {job name}
- Facts: Store · {Brand} | Town · {Town}, {ST} | Stage when posted · {Kickoff | In construction | Open | Complete} (a missing value is left out)
- Scope line (only where job-meta has one, from recent-work-2.md): Buffalo "The store stays open and operating while the work goes on." ·
  Brick "Photos in the kickoff post show work already under way inside the store." · Ocean City "Interior fit-out: kitchen, countertops, tilework
  and booth seating." · Galloway "The post names this former bank space as the future home of a Starbucks."
- Quote: "“{quote}”" (a quote cut mid-sentence starts with "…") + link "From our post" (visually hidden ": {job name} (opens in a new tab)");
  a quote under 4 words shows only the link. Where a start-of-job post exists: a second quote + "From our start-of-job post".
- With 2+ news posts about the job: label "Posts about this job" + rows "{Mon D, YYYY} {post title}"
- h2 **Before and after** (only with a phase 1 and a phase 6 photo): labels "Before" / "Opening day" · slider label (visually hidden) "Move to compare before and opening day"
- h2 **Photos** (visually hidden " from {job name}") · phase rail (aria-label "Photos by build phase"): seven rows "{n} {phase title}" +
  "{k} photo(s)" or "no photos posted" · line: Sorted by build phase, as read from each photo. · first photo of a phase captioned
  "{NN} {phase title}", the rest "Phase {n}" · each photo button aria-label "Open photo: {alt}"
- h2 **In 3D**:
  - Typical store (most jobs): visually hidden " view of a typical store, on the page for {job name}" · line: Walk a 3D store from empty
    site to opening day. · still alt "3D model of a typical {anchor store | strip-center store | pad building} at opening day" · caption
    "A typical {store type} in 3D, not this building."
  - Own model (Sunnyside, Ocean City, Staten Island): visually hidden " view of {job name}" · line: See this store in 3D. · still alt
    "3D model of this job, built from our job photos" · caption "This job in 3D, modelled from our job photos; sizes are estimates."
  - link "Open the virtual tour"
- h2 **Related work** (visually hidden " to {job name}"): up to 3 job cards (same brand, then state, then stage) · links "{Retail build-outs |
  Ground-up retail | Facility maintenance}" · "All projects" · "More work in {State}"
- h2 **Where to next?** · Request a bid · Request service

## Brand and state pages (generated by `tools/seo-pages.mjs`)
**Brand pages** (`brands/*.html`, one per brand with a confirmed job; 8 today):
- Title: "Our work for {Brand}: {n} retail jobs in {ST, ST} | NMBOC" (over 60 characters: "Our work for {Brand}: {n} retail jobs | NMBOC") ·
  Description: "Photos and dates from NMBOC's {Brand} job(s) in {towns}, from our own project posts." ("job" when there is 1, else "jobs") (up to 3 towns, then "and {n} more")
- Crumbs: Home › Projects › {Brand} · label "Client" · h1 "Our work for {Brand}" · lede "From NMBOC's own project posts: {n} jobs in {towns, or "{n} towns" past 3}."
- Facts: Jobs on this site · {n} | Photos · {n} | Latest post · {Month YYYY} · brand logo · Request a bid · All projects
- h2 **Jobs for {Brand}** · table Town · Stage when posted · Posted · Photos
- h2 **Photos from {Brand} jobs** · h3 per job ({job name}) · "More {Brand} photos" (h3 for 1-2 loose photos, its own h2 section for 3+)
- h2 **From our {Brand} posts** (up to 3 quotes of 20 words or fewer): "“{quote}”" · "{job name} · {Month YYYY}" · link "See the post"
  (visually hidden ": {job name} (opens in a new tab)")
- h2 **Clients besides {Brand}** (up to 6 other brand pages, the list rotated so each brand is left out on one page only) · logo tiles
- Link "Visit the {Brand} website" (only with a known https address; visually hidden " (opens in a new tab)")
- h2 **Where to next?** · Request a bid · Request service

**State pages** (`where-we-build/*.html`, states with 2+ jobs; 4 today):
- Title: "Retail construction projects in {State} | NMBOC" · Description = the state intro
- Crumbs: Home › Where we build › {State} · label "Where we build" · h1 "Retail construction in {State}" · lede = intro from `data/states.json`:
  - New Jersey: In New Jersey we have posted Ross jobs in Howell, Parsippany and Somers Point, HomeGoods in Brick, a Starbucks in Galloway, and a fit-out in Ocean City.
  - New York: In New York: Ross in Sunnyside and Lake Grove, Marshalls in Cheektowaga and in Buffalo (open during the work), and Five Below in Staten Island.
  - Maryland: In Maryland: Burlington in Columbia and Montgomery Village, plus a finished Five Below in Gaithersburg.
  - Pennsylvania: In Pennsylvania: Sierra and HomeGoods in Bridgeville, and the future home of a dd's DISCOUNTS in Cheltenham, posted in April 2023.
- Facts: Jobs on this site · {n} | Towns · {n} | Posted · Since {year}
- h2 **Jobs in {State}** · table Job · Stage when posted · Posted · Photos · line: Jobs with photos on this site, not a full count. We work
  nationwide, with crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware.
- h2 **Photos from {State}** · job cards · links "All states" + the other state pages
- h2 **Where to next?** · Request a bid · Request service

## News (`news.html`, generated by `tools/seo-pages.mjs` from `data/news.json`)
- Title: News: projects, events and team updates | NMBOC · Description: Project updates, trade shows and team news from NMBOC in Ivyland, PA.
- Crumbs: Home › News · h1: News · Lede: Project updates, events and team news, from NMBOC's own Instagram posts.
- Type chips (label "Type", one at a time): Project · Event · Team · Holiday · Hiring · count "Showing {n} posts" (filtered:
  "Showing {k} of {n} posts"; one: "post") · button "Clear filters"
- h2 **Project updates** · line: Updates with photos. Shorter project notes are listed by month under More news. · news cards (Site-wide), first 12 shown
  · button "Show all {n} project updates" · "Showing 12 of {n} project updates" · after the button: "Showing all {n} project updates" (news.js:34)
- h2 **More news** · h3 per month "{Month YYYY}" · rows "{Mon D} {type} {post title}" (type labels: Project update · Event · Team · Holiday · Hiring)
- No posts: "No posts to show yet."
- h2 **Where to next?** · Request a bid · Request service

## News post pages (`news/*.html`, generated by `tools/seo-pages.mjs` from `data/news.json`)
- Title: "{post title} | NMBOC" · Description: "{text} From NMBOC's {source} post of {Mon D, YYYY}." + " NMBOC builds retail stores from Ivyland, PA." when it fits in 155 characters
- Crumbs: Home › News › {post title} · label "{Mon D, YYYY} · {Project | Event | Team | Holiday | Hiring}" · h1 {post title} · lede = the post text (`news.json`)
- Link "View the original post on {source}" (visually hidden ": {post title} (opens in a new tab)")
- Hiring posts only: This opening was posted on {Mon D, YYYY}. The roles open now are listed on our Careers page.
- "See" links (only where `news.json` has one): Veterans Day → "Flags for veterans with Northampton Township police" · Thanks to our
  owners on National Boss's Day → "Meet our leadership team" (about.html#lead-h)
- Posts about a job with a page: h2 **See this job** (visually hidden " at {job name}, from the {Mon D, YYYY} post") + the job card
  (fallback without a card: link "See this job: {job name}")
- h2 **More news** (visually hidden " after {post title}") · rows "Newer {title}" · "Older {title}" · h3 "More {type} posts" (up to 3 more of the same type)
- h2 **Where to next?** · hiring posts: See open roles · All news; every other post: All news · All projects
