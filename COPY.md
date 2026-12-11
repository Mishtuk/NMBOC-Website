# Copy: NMBOC concept site (every visible word)

Paste verbatim. US English. Sources: nmboc.com saved pages (`.work/html/`), `docs/research/`. Facts appear once per
page. Unknowns get neutral wording on the page and are listed under "Facts to confirm with NMBOC" on About this concept
(D16); no `.todo` on built pages. Never invent a fact, number, state, role, pay or phone. "911" is plain text, never a link. The only phone is **888-340-6900** (`tel:+18883406900`); owner confirmed 2026-12-02 it is the 24/7 emergency response line, so "Call 24/7" is allowed. Emails: sales@, service@, employment@nmboc.com.
Online facts come from `docs/research/online-presence-2.md` ("Usable on the concept site") and the lead's rulings:
**founded 2001** (owner confirmed 2026-12-02; LinkedIn's 1991 is wrong): "25 years" and "since 2001" both fine (nmboc.com: "Celebrating 25 years"); "13-month warranty on qualifying projects" is from nmboc.com Home and Why NMBOC; **no star ratings**
anywhere; **no pay figures**; no headcount or revenue. Project-photo captions may grow from `docs/research/social-posts.md` later.

## Site-wide
- Name: NMBOC · Full name: National Maintenance & Build Out Company · Legal: National Maintenance & Build Out Company, LLC
- Slogan: Built Right. Maintained Right. Delivered Right.
- Skip link: Skip to content
- Utility row: Call 24/7: 888-340-6900 · Emergency response · Apply for a job · Theme: Light / Dark
- Wordmark: NMBOC + small line "National Maintenance & Build Out Company" (link label: "NMBOC, home")
- Nav: Services (panel: **Retail build-outs**: Remodels and interior build-outs in open stores. **Retail construction**:
  New stores and pad buildings in shopping centers, built from the ground up. **Facility maintenance**: Preventive programs and 24/7 emergency response.
  **National accounts**: Build-outs, new stores and maintenance for multi-site retail brands, nationwide.) ·
  Virtual tour · Projects · About · Careers · buttons: Request a bid · Request service · phone menu: Menu / Close menu
- Phone action bar: visible labels Call (tel:+18883406900) · Service · Bid · Apply, with full aria-labels "Call 24/7" · "Request service" · "Request a bid" · "Apply for a job"
- Footer: col 1 wordmark, "National Maintenance & Build Out Company, LLC", "1044 Pulinski Road, Ivyland, PA 18974",
  "Phone 888-340-6900", "Sales sales@nmboc.com", "Service service@nmboc.com", "Careers employment@nmboc.com".
  col 2 heading "Pages": Home, Retail build-outs, Retail construction, Facility maintenance, National accounts, Virtual tour,
  Projects, About, Careers, Request service, Request a bid. col 3 heading "More": Privacy note · About this
  concept. col 4 heading "Follow us": LinkedIn (https://www.linkedin.com/company/national-maintenance-&-build-out-company) ·
  Facebook (https://www.facebook.com/p/National-Maintenance-Build-Out-Company-100050520895835/) · Instagram (https://www.instagram.com/nmboc_/) ·
  TikTok and job links (https://linktr.ee/nmboc). Text links, 48px rows, `rel="noopener"`, open in a new tab with "(opens in a new tab)" as visually hidden text.
  Bottom: "© 2026 National Maintenance & Build Out Company, LLC"
- Palette chooser (features.html only, legend "Palette"): **Harbor Navy** (this site) Deep navy on cool grey, close to the navy
  in the NMBOC logo · **Slate & Steel** Blue-grey steel on concrete grey · **Spruce** Plan-room green on warm grey
- 3D stage, shared (all pages with a stage): "Pause rotation" / "Resume rotation" (tour.json) · "Turn on 3D view" / "Turn off
  3D view" · loading "Loading the 3D model" · poster caption for a model still "3D model" · no-WebGL line = tour.json `noWebgl`.
- Hotspot link (Home phase panel, Facility maintenance, Tour): "Request service for this" (visually hidden suffix ": {hotspot label}")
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

## Home (`index.html`)
- Title: Retail contractor for build-outs, new stores and 24/7 maintenance | NMBOC
- Description: Retail contractor for build-outs, ground-up retail construction and 24/7 facility maintenance for national retail brands. Ivyland, PA, 25 years.
- Eyebrow: Retail contractor for national brands · Ivyland, PA · 25 years
- h1: We build your stores. Then we keep them open.
- Lede: Retail build-outs, ground-up stores and 24/7 maintenance for national brands and landlords.
- Emergency line (after the three actions, at the panel foot): Fire, gas smell or someone hurt? Call 911 first. Store emergency? Call 888-340-6900, answered 24/7. (only the 888 number is a link)
- Buttons: Request service · Request a bid · link: Apply for a job
- Stage: aria-label from tour.json (`canvasLabel` + building name); hint = tour.json `hintCompact`; building picker label "Building type"
  with Anchor store · Strip-center store · Pad building; Pause rotation / Resume rotation; link "Open the full tour"
- h2 **From empty site to opening day, and every day after** · line: Every store goes through the same seven phases. Pick one
  to see it on the model and read about it below.
  Stepper (numeral + short name): 1 Site and demolition · 2 Structure and framing · 3 MEP rough-in · 4 Close-in and finishes ·
  5 Fixtures and storefront · 6 Opening day · 7 Ongoing care 24/7 · buttons "Previous phase" / "Next phase" · button
  "See phase 7, ongoing care"
  Phase panel: label "Phase {n} of 7" · h3 = tour.json phase title · text = the chosen building's phase text (tour.json) ·
  label "Covered by" + links: phases 1-2 "Retail construction" · phases 3-6 "Retail build-outs" and "Retail construction" ·
  phase 7 "Facility maintenance" · phase 7 only: label "What we look after" + the building's phase-7 hotspot labels, each with
  "Request service for this" · link "See this phase in the full tour" (tour.html?phase={n}) · photo caption "Phase {n} · {short name}"
  or "3D model" for a model still
- h2 **Three ways we work with you** · line: A store's life in seven phases, and which of our services takes each one.
  - Retail build-outs: Remodels, tenant improvements and interior build-outs for national brands, done with as little disruption to the store as we can. → "Retail build-outs"
  - Ground-up retail construction: New stores and pad buildings in shopping centers, from planning through completion, built around schedule accountability, quality execution and operational readiness. → "Retail construction"
  - Facility maintenance, 24/7: Proactive maintenance programs that keep multi-site portfolios open, compliant and performing, from small cosmetic repairs to large plumbing jobs, with 24/7 emergency response. → "Facility maintenance"
- h2 **Latest jobs** · line: Dated from our own project posts, newest first. · link "See every job"
- Facts line (no heading, under the brand wall since r9 B3): {years} years in business since 2001, as of {date} | 24/7 emergency response | 13-month warranty on qualifying projects | Nationwide (link to About, Where we build)
- h2 **Some of the brands we work for** (r8 G9, B4; no line under it)
  Names (text, alphabetical, from the current site's client wall): Advance Auto Parts · Allied · Burlington · CAVA · Chipotle · Club Champion · dd's DISCOUNTS · Federal Realty · Five Below · Hallmark · Harbor Freight · HomeGoods · HomeSense · Kimco Realty · Marshalls · Metro Commercial · Michaels · Paramount Realty · Petco · Pretium · Ross Dress for Less · Sierra · Starbucks · TJ Maxx · Ulta Beauty · Verizon · Wilder
  (Owner confirmed 2026-12-02: "Allied", "Pretium", "Wilder", "Sierra" are the full names as used.)
- h2 **News from NMBOC** · link "All news" · row buttons "Previous news" / "Next news" (r9 B4)
- (Cut in r9: the "Build a career with us" band; its sentence lives on in the closer's "Looking for work" card.)
- Closer band h2 **What do you need today?** · Something needs fixing → Request service · Planning a project → Request a bid · Looking for work → Apply · line: Or call 888-340-6900, answered 24/7 for emergencies.

## Retail build-outs (`retail-build-outs.html`)
- Title: Retail build-outs and remodels | NMBOC · Description: Tenant improvements, retail fit-outs and interior build-outs for national retail chains, phased to keep stores open.
- h1: Retail build-outs · Lede: Tenant improvements, retail fit-outs and interior build-outs for national retail chains and franchise programs. · Button: Request a bid
- Still caption: "Phase 4 · Close-in and finishes" (photo) or "3D model" · button "Turn on 3D view" · under the 3D view: "Showing
  the build-out phases on a strip-center store."
- Jump list ("On this page", inline under the head): What we do · What to expect · Open stores · Phases · Photos
- Layout: each section is a label-column row (h2 left, content right).
- h2 **What we do** · Our teams specialize in phased construction in stores that stay open, keeping disruption low and your brand standards consistent from one location to the next.
- h2 **What to expect** (ruled rows): Off-hours and phased scheduling · Work planned around store operations · Clear communication with your leadership team · National brand standards followed · A skilled, safety-focused crew
- h2 **Building inside an open store** · Our In-Store Productivity Audit looks at customer traffic, peak hours and how staff move through the store, so the work schedule protects your busiest times.
- h2 **Phases in a build-out** · 1 Site and demolition · 3 MEP rough-in · 4 Close-in and finishes · 5 Fixtures and storefront · 6 Opening day (each → tour.html?phase=N, link text "See phase N in 3D" as aria-label)
- h2 **Build-out photos** · 3 framed photos · link "All build-out photos" (projects.html?type=buildout)
- Closer h2 **Planning a remodel or a new store?** · Request a bid · See build-out photos

## Ground-up retail construction (`commercial-construction.html`; file name kept, owner default: no URL change; nav/footer label "Retail construction")
- Title: Ground-up retail construction | NMBOC · Description: Ground-up construction of new retail stores and pad buildings in shopping centers, plus major expansions: permitting, procurement, scheduling and trade coordination.
- h1: Ground-up retail construction · Lede: Full-service construction for new retail stores, pad buildings in shopping centers and major expansions, from planning through completion.
- Still caption: "Phase 2 · Structure and framing" (photo) or "3D model" · button "Turn on 3D view" · under the 3D view: "Showing
  phases 1 to 6 on a retail pad building."
- Intro: Our team oversees permitting, procurement, scheduling, safety compliance and trade partner coordination, so the building is ready to open and built to last.
- h2 **Seven phases, one schedule** · spine rows = tour.json phase titles + building C (ground-up retail pad building) phase texts as edited in the Tour section + link "See it in 3D"
- h2 **What you can expect**: Executive project oversight · Milestone tracking and schedule accountability · Cost control through value engineering · Quality assurance from start to finish · Multi-site retail construction management
- Closer pull quote: "Facilities built for performance, longevity and operational readiness." · NMBOC

## Facility maintenance (`facility-maintenance.html`)
- Title: 24/7 facility maintenance for multi-site retail | NMBOC · Description: Preventive maintenance and 24/7 emergency response for national retail portfolios. Call 888-340-6900.
- h1: Facility maintenance, 24/7 · Lede: Maintenance programs for national retail portfolios that keep every location open, compliant and performing.
- Call block: Something broken right now? We answer 24/7. · button "Call 24/7: 888-340-6900" · Or email service@nmboc.com
- Jump list: What we look after · When something breaks · Before it breaks · Work orders · Photos · What to expect (the section h2 reads "What to expect from us")
- h2 **What we look after** · line: Phase 7 starts on opening day. These are the parts of a store we keep working once it's open.
  Still caption: "Phase 7 · Ongoing care 24/7" (photo) or "3D model" · button "Turn on 3D view"
  Ruled list (Anchor store hotspots, label as h3 + text, both from tour.json, + "Request service for this"): Heating and cooling ·
  Roof · Lighting · Doors and storefront · Plumbing
- Spread left h2 **When something breaks** · 24/7 emergency response. Call first for water leaks, power, heating or cooling, security, or anything that keeps the store from opening. · h3 Have this ready: Brand and store number · Store address · What's wrong and when it started · Your work order number, if you have one · link "Request service"
- Spread right h2 **Before it breaks** · Preventive maintenance planning keeps small problems small and every site on the same standard. · h3 What you get: A maintenance plan per location · Performance reporting you can share · Quality control on completed work
- h2 **Work orders** · Already use a work-order platform? Include your work order number and the platform's name, and we'll match it.
- h2 **Maintenance photos** · 3 framed photos · link "All maintenance photos" (projects.html?type=maintenance)
- h2 **What to expect from us**: 24/7 emergency response · Preventive maintenance planning · Performance reporting · Verified quality control
- Closer (phone line): Protecting uptime. Supporting growth. · Call 888-340-6900 · Email service@nmboc.com

## National accounts (`national-accounts.html`, F1, under Services)
- Title: National accounts: multi-site build-outs and maintenance | NMBOC · Description: One retail contractor for build-outs, ground-up retail construction and 24/7 maintenance across multi-site retail portfolios, nationwide.
- h1: National accounts · Lede: Build-outs, ground-up retail construction and 24/7 maintenance for retail brands with many locations, nationwide across the United States.
- Facts: Nationwide · across the United States | 24/7 · emergency response | 25 years · in business | 13-month · warranty on qualifying projects
- h2 **Built for multi-site programs** (ruled): Enterprise retail chains, multi-site and franchise operators, and retail landlords ·
  Multi-site retail construction management · Maintenance programs that keep multi-site portfolios open, compliant and performing ·
  A vetted national trade partner network · Project managers and service professionals on our own team
- h2 **Rollouts across many stores** · Our teams keep your brand standards consistent from one location to the next, with phased
  work in stores that stay open. · link "See a store go up in 3D" (tour.html)
- h2 **Every location, 24/7** · One number for every store: 888-340-6900, answered 24/7 for emergencies. · button "Call 24/7: 888-340-6900" · link "Request service"
- h2 **Reporting and quality** (ruled): Milestone tracking and schedule accountability · Performance reporting you can share ·
  Verified quality control · Quality assurance from start to finish
- h2 **Who leads it** (name · title · line, same as About): John Folz · President · Leads corporate strategy, national client
  partnerships and operational oversight. | Brian Folz · VP of Service Operations · Leads nationwide facility maintenance programs
  and multi-site service delivery.
- Closer (sales line) h2 **Planning work across many locations?** · Tell us about your portfolio and our sales team will follow
  up. · button "Request a bid" · Email sales@nmboc.com · Call 888-340-6900

## Virtual tour (`tour.html`) — also the words for `data/tour.json`
- Title: Virtual tour: a store from site to opening day | NMBOC · Description: Walk through a store in 3D, phase by phase, from empty site to opening day and the care that follows.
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
  - Every phase-7 hotspot card ends with the shared hotspot link "Request service for this" (tour UI adds it; not in tour.json).
- Page-only words (not in tour.json): stepper "Previous phase" / "Next phase"; "Play all phases" / "Stop" (under reduced motion
  the button is "Next phase" only); live status "Playing phase {n} of 7" and, at the end, "Done. Showing phase 7."; loading "Loading the 3D model"; the noWebgl line
  from tour.json for errors; panel h2 uses the phase title; under the stepper on 390 the short names are hidden, numbers stay.
- Fallback figures (`[data-tour-fallback]`): figcaption = numeral + phase title + building A's phase text.
- Phase index (below the stepper), h2 **Seven phases**: one row per phase = numeral · short name · the first sentence of the chosen building's phase text (from tour.json); a click jumps the stage to that phase.
- Closer h2 **Like what you see?** · Request a bid · See real projects

## Projects (`projects.html`)
- Title: Project photos: retail build-outs, new stores, maintenance | NMBOC · Description: Photos from NMBOC job sites: retail build-outs, ground-up retail construction, maintenance and finished stores.
- h1: Projects · Line: Photos from our job sites: retail build-outs, ground-up retail construction, maintenance and finished stores.
- Filter legend "Show": All · Build-outs · Construction · Maintenance · Completed · Team and office (only if media.json has team/facility photos)
- Count: "Showing 16 of 56 photos" (first 16 of the current group; "Showing {n} photos" when all are shown) · button "Show all {N} photos" · Caption pattern: {Category} · Phase {n} {phase name} (omit phase part if none)
- Empty filter: h3 No photos in this group yet · Try another group. · button "Show all"
- Lightbox: Previous · Next · Close · {i} of {n}
- Closer pull quote: "Your big box retail specialist, delivering consistency at scale." · NMBOC
- h2 **Recent work** (F6; band after the 8th photo at every width) · line: A few recent jobs from our Instagram posts. Brand names and street
  addresses are left out. · Each row: month label · h3 "{type}, {state}" · one line · phase tag "Phase {n}" or "Phases {a} to {b}"
  (links to tour.html?phase={first}, aria-label "See phase {first} in the 3D tour") · link "See the post" (new tab, visually hidden
  " on Instagram (opens in a new tab)"). Only these 4 rows (fact-checked 2026-12-03, `docs/review/factcheck-log.md`; 2 rows dropped for unsupported phase tags); the fact-checker matches each to its source before the build ships,
  and drops any that don't match (fewer than 4 left = remove the section). Phase tags are our reading of the post, by the 7-phase
  scheme. Source: `docs/research/social-posts.md` "Project posts" table (that table holds the researcher's caption summaries,
  quoted word for word below; check each against the live caption). **Build gate:** the source comments below stay in COPY.md
  only and are never copied into built HTML (they name clients and towns); the fact-checker's word-for-word check runs before
  the Projects page is built.
  1. November 2026 · **Retail store, Pennsylvania** · Flooring crew on self-leveler, cove base and tile; carpenters on the ceiling tile. Paint is next. · Phase 4 · https://www.instagram.com/nmboc_/p/Dfks_K-I4ab/
     `<!-- source: "Middletown PA retail: flooring crew, self-leveler, cove base, tile; carpenters on ceiling tile; paint next" | Phase 4 | Nov 10 -->`
  2. October 2026 · **Retail store, Pennsylvania** · Construction wrapped up and the store is open. · Phase 6 · https://www.instagram.com/nmboc_/p/De2ACsjG0D_/
     `<!-- source: "Sierra, Bridgeville PA, construction wrapped, store open" | Phase 6 | Oct 23 -->`
  3. May 2026 · **Retail store, New Jersey** · Project kickoff. · Phase 1 · https://www.instagram.com/nmboc_/p/DYAf112Fjth/
     `<!-- source: "HomeGoods, Brick NJ, project kickoff" | Phase 1 | May 6 -->`
  4. May 2026 · **Retail store, New York** · Finished store delivered. · Phase 6 · https://www.instagram.com/nmboc_/p/DYAbw0Plpnv/
     `<!-- source: "Marshalls, Cheektowaga NY, finished store delivered" | Phase 6 | May 6 -->`
  Link under the rows: "Follow along on Instagram" (https://www.instagram.com/nmboc_/, new tab)

## Request service (`request-service.html`)
- Title: Request service | NMBOC · Description: Emergency? Call 888-340-6900. For everything else, send a service request with your store, problem and work order number.
- h1: Request service · 911 line (bold): Fire, gas smell or someone hurt? Call 911 first. · Line: Store emergency? Water, power,
  heating or cooling, security, or a store that can't open: call us now.
- Button: Call 24/7: 888-340-6900 · under it: Not urgent? Use the form below or email service@nmboc.com. · Head photo (right, >=820): maintenance photo, caption "Phase 7 · Ongoing care 24/7"
- h2 **In an emergency** (numbered, F2):
  1. Fire, gas smell, someone hurt, or water near power or outlets? Call 911 first.
  2. Keep people away from the area. Don't try to fix it yourself.
  3. Call us at 888-340-6900. We answer 24/7.
  4. Have your store number and work order number ready, if you have them.
- h2 **Have this ready** (ruled): Brand and store number · Store address · What's wrong and when it started · Whether the store is open or closed · Your work order number, if you have one
- h2 **Send a service request** · then the nothing-is-sent line (Site-wide)
  - Prefill note (F3, only when `?issue=` matches the hotspot map): "From the virtual tour: {hotspot label}. We chose the type of
    problem for you; change it if it's wrong." · button "Clear"
  - Fieldset "Where": Brand or company (required) · Store or site number (required), hint "N/A is fine" · Street address (required) · City (required) · State (required, select of US states, first option "Choose a state") · ZIP code (required)
  - Fieldset "What": Type of problem (required, select): Heating or cooling · Electrical or lighting · Plumbing or water · Roof or leak · Doors, locks or storefront · Floors, ceilings or walls · Fire or life safety · Signs · Something else · How urgent is it? (required): **Emergency** Safety, flooding, no power, or the store can't open · **Urgent** Affects the store, but it can stay open · **Routine** Can be scheduled
    Emergency reveal: Please call 888-340-6900 now as well. The line is answered 24/7 and is the fastest way to reach us in an emergency. [Call 888-340-6900]
    What's going on? (required), hint "A few sentences is plenty" · Photos (optional), hint "Up to 5 photos. On a phone this opens the camera."
  - Fieldset "Who": Your name (required) · Your role (optional), hint "For example store manager or facility manager" · Best phone number (required) · Email (required), hint "We send the confirmation here"
  - Fieldset "Work order": Work order or PO number (optional), hint "So nothing gets entered twice" · Work-order platform (optional) · Best time to visit or site access (optional), hint "For example after 9 PM, or an on-site contact"
  - Button: Send request · Privacy line: What we ask for and why: see the privacy note. (link "privacy note" -> privacy.html)
  - Errors: Enter the brand or company. · Enter the store number, or N/A. · Enter the street address. · Enter the city. · Choose a state. · Enter a 5-digit ZIP code. · Choose the type of problem. · Choose how urgent it is. · Tell us what's going on (at least 10 characters). · Enter your name. · Enter a phone number with at least 10 digits. · Enter an email address like name@example.com. · Choose up to 5 photos (JPG, PNG, HEIC or WebP, 10 MB each).
- h2 **Questions about service** (F8, details):
  - Is the phone answered at night and on weekends? · Yes. 888-340-6900 is our 24/7 emergency response line.
  - Should I call or use the form? · Call for anything that keeps the store from opening or isn't safe. Use the form for work
    that can be scheduled.
  - Where do you work? · Nationwide, across the United States, from our headquarters in Ivyland, PA.
  - We already have a work order in our own system. · Add the work order number and the platform's name so nothing gets entered twice.
- Closer: Prefer to talk it through? Call 888-340-6900 or email service@nmboc.com.

## Request a bid (`request-a-bid.html`)
- Title: Request a bid | NMBOC · Description: Planning a retail build-out, a new store or a maintenance program? Tell us about it and our sales team will follow up.
- h1: Request a bid · Lede: Planning a retail build-out, a new store or a maintenance program? A short description is enough to start.
- h2 **Project details** (F4 step form; every step starts with the nothing-is-sent line from Site-wide)
  - Progress label "Steps" (Review shows a check mark instead of a number) · step heading pattern (legend): "Step {n} of 4: {name}" · buttons "Back" · "Next" · on step 4 "Review your request"
  - Step 1 **Project**: Project type (required): Retail build-out or remodel · Ground-up retail construction · Facility maintenance program · Something else
  - Step 2 **Where and how big**: Location (required), hint "City and state, or a list of sites" · Number of sites (optional; digits only, 1 to 5; error "Enter the number of sites as digits, like 12.") · Approximate size (optional), hint "Square feet, if you know it"
  - Step 3 **Timing and details**: When would you like to start? (optional): Within 3 months · 3 to 6 months · 6 to 12 months · Not sure yet · Tell us about the project (required)
  - Step 4 **Your details**: Company (required) · Your name (required) · Your role (optional) · Email (required) · Phone (required)
  - Review (progress name "Review"): h3 "Check your answers" · each answer has "Change" (visually hidden suffix ": {field label}") ·
    unanswered optional fields show "Not given" · button "Send bid request" -> not-sent panel ({team} = "the sales team")
  - Errors: Enter your company. · Enter your name. · Enter an email address like name@example.com. · Enter a phone number with at least 10 digits. · Choose a project type. · Enter a location. · Tell us about the project (at least 10 characters).
  - Privacy line under the form: What we ask for and why: see the privacy note. (link -> privacy.html)
- Aside h2 **What helps us quote**: Drawings or a scope of work · Square footage and number of sites · Your target dates · Brand standards or landlord rules
- Aside h2 **Prefer to talk?** Email sales@nmboc.com or call 888-340-6900.
- Aside h2 **What happens next** · Our sales team will follow up by email or phone.
- h2 **Questions about bids** (F8, details):
  - What kinds of projects do you take on? · Retail build-outs and remodels, ground-up retail construction, and facility maintenance programs for retail stores.
  - Can you work while our store stays open? · Yes. We plan phased and off-hours work around store operations.
  - Do you work outside Pennsylvania? · Yes. We work nationwide across the United States, with crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware.
  - Do you offer a warranty? · Yes, a 13-month warranty on qualifying projects.
  - Do I need drawings to ask for a bid? · No. A short description is enough to start. Drawings, square footage and target dates help us quote.
- Closer band h2 **Rather start with a call?** · Our sales team is at 888-340-6900 and sales@nmboc.com. · Call 888-340-6900

## About (`about.html`)
- Title: About NMBOC: 25 years, Ivyland, PA | NMBOC · Description: Family-owned for 25 years, NMBOC builds and maintains stores for national retail brands from Ivyland, PA.
- h1: About NMBOC · Line: Family-owned and leadership-driven, building and maintaining stores for national brands for 25 years.
- Head sig: the NMBOC mark (decorative); the 25th-anniversary badge was not supplied.
- Statement: We do not just build structures. We help protect your brand, your business and your bottom line.
- Facts: In business · 25 years | Headquarters · 1044 Pulinski Road, Ivyland, PA 18974 | Ownership · Family-owned | Our people · Project managers, service professionals and a vetted national trade partner network
- h2 **Leadership team** (name · title · line): John Folz · President · Leads corporate strategy, national client partnerships and operational oversight. | Stephen Folz · Vice President · Oversees estimating, operational management and large-scale project execution. | Brian Folz · VP of Service Operations · Leads nationwide facility maintenance programs and multi-site service delivery. | Leslie Folz · CFO · Oversees financial management, budgeting and fiscal controls. | Scott Duretz · Director of Operations · Supports daily operations and successful project delivery across internal teams and field operations. | Bill McCabe · Project Manager · Oversees complex multi-location construction programs. | Joe Kornsey · Project Manager · Provides field leadership and project execution oversight. | Tom McQuiggan · Project Manager · Manages open-store remodels and ADA compliance upgrades.
- h2 **Who we work for** · Enterprise retail chains, multi-site and franchise operators, and retail landlords, including: (same name list as Home)
- h2 **Retail we serve**: Big box retail · National retail chains · Grocery and specialty retail · Restaurant chains on retail pads · Shopping-center pad buildings · Retail property management portfolios
- h2 **Where we work** · Nationwide, across the United States, from our headquarters in Ivyland, PA. Crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware. · HQ photo caption "Headquarters · Ivyland, PA"
- h2 **Where to meet us** (ruled rows, date label left): 9-10 December 2026 · ICSC New York, Javits Center, New York · 18 November 2026 · Philly Buildings Engineering & Facility Maintenance Show, Greater Philadelphia Expo Center, Oaks, PA: Booth #409 and refreshment sponsor
  (Coder: past events stay as "Recently"; label the first row "Next" while its date is in the future, computed at load.)
- Closer (visit line): 1044 Pulinski Road, Ivyland, PA 18974 · 888-340-6900 · link "Get directions" (https://www.google.com/maps/search/?api=1&query=1044+Pulinski+Road+Ivyland+PA+18974, new tab, says "(opens Google Maps)")

## Careers (`careers.html`)
- Title: Careers in retail construction and field operations | NMBOC · Description: Retail construction and field operations jobs at NMBOC in Ivyland, PA. Apply in about 2 minutes, no resume needed.
- h1: Careers · Lede: We welcome people starting or growing a career in retail construction and field operations.
- Ledger: Apply in · About 2 minutes | Resume · Optional | Based in · Ivyland, PA | Questions · employment@nmboc.com
- h2 **Open roles** · line: Roles from our job links page.
  Filter (F9) legend "Show": All roles · Field · Office · count "Showing {n} roles" (1: "Showing 1 role")
  Ruled rows (title h3 · type label "Field" or "Office" · pay line "Pay: to be confirmed by NMBOC" · button "Apply" (visually
  hidden suffix ": {title}") preselecting the role), from `data/roles.json`:
  (Job titles below are NMBOC's own posted titles, kept word for word; see Facts to confirm.)
  Field: Carpenter · Lead Commercial Electrician · Working Superintendent · Welder/Fabricator · Warehouse Worker / Delivery Driver
  Office: Facility Maintenance & Commercial Construction Support (Office Team Member) · Construction-Service Coordinator ·
  Administrative Assistant · Accounting & Bookkeeping Assistant · Project Manager Assistant
  (Field/Office split is ours from the role titles; listed under Facts to confirm.)
  Below: "Don't see your role? Apply anyway" (#apply). Empty roles.json or a filter with 0 roles → h3 "No roles listed right now" · "Send us your details and we'll keep them on file." · button "Send us your details"
- h2 **Why work here** (ruled list): A family-owned company with 25 years in business · Work for national retail brands, from new stores to day-to-day maintenance · Crews across Eastern Pennsylvania, New Jersey, Maryland and Delaware · Benefits named in our past job posts: 401(k) match, health, dental, vision, life insurance and paid time off
- h2 **Apply in about 2 minutes** (id apply): Full name (required) · Phone (required) · Email (required) · Role (required, select: General interest + roles) · City or ZIP code (required) · Years of trade experience (required): Less than 1 · 1 to 2 · 3 to 5 · 6 to 10 · More than 10 · Licenses and certifications (optional): EPA 608 · OSHA 10 · OSHA 30 · State trade license · Other · Valid driver's license? (required) Yes / No · Authorized to work in the US? (required) Yes / No · Questions about pay or benefits? (optional, one free-text field), hint "Add the pay you're looking for (hourly or yearly), or ask us anything. Leave it blank if you'd rather talk about it." · (11 fields in all) · Resume (optional) file, or checkbox "I'll send it later"
  First line of the form: the nothing-is-sent line (Site-wide).
  Note: We don't ask for your Social Security number, date of birth or pay history. · Button: Send application ·
  Privacy line: What we ask for and why: see the privacy note. (link -> privacy.html)
  Errors: Enter your name. · Enter a phone number with at least 10 digits. · Enter an email address like name@example.com. · Choose a role, or General interest. · Enter your city or ZIP code. · Choose your years of experience. · Answer yes or no. · Choose a PDF or Word file under 10 MB.
- Closer h2 **Questions about applying** (details): Do I need a resume? No. Add one if you have it, or email a PDF to employment@nmboc.com later. · How long does it take? About 2 minutes on a phone. · Where do I see the pay for a role? Pay for each role will be confirmed by NMBOC. You can tell us what you're looking for in the form.

## About this concept (`features.html`, footer link only)
- Title: About this concept | NMBOC · Description: A working concept for a new nmboc.com: what each feature does and why it helps, plus the facts to confirm with NMBOC. · h1: About this concept · Lede: A working concept for a new nmboc.com, built to show features that could help win national accounts, give clients a fast path to service and hire technicians. Each item below says what it does and why it helps.
- Palette block h2 **Try the palettes** · Harbor Navy is the palette for this site. Two other directions are here to compare, each
  with a light and a dark theme. Your pick changes this page only. (palette chooser + theme switch)
- h2 **What is in the concept** · Features (h3 · What it does · Why it helps · link):
  1. 3D model on every key page · Home opens on a live 3D store; service pages show their own phases, with a "Turn on 3D view" button. · Shows the whole build-and-maintain story at a glance. · Home
  2. Three actions on every page · Request service, Request a bid and Apply are one tap away in the header and, on phones, a bar at the bottom. · Clients, buyers and job seekers each find their door in seconds. · Home
  3. Call-first service page · 911 first for danger, then our 24/7 number, then a short form with store, problem, urgency and work order number. · Emergencies go by phone; the form asks for the details the service team needs. · Request service
  4. Emergency steps · Four plain steps for what to do right now, with 911 first. · Keeps people safe and gets the right details to the service team. · Request service
  5. 3D virtual tour · A store goes up phase by phase in three building types, with "Play all phases" and hotspots for what we maintain once it's open. · Lets a buyer see every phase without a meeting. · Virtual tour
  6. From the model to a service request · Each hotspot has a "Request service for this" link that opens the form with the problem chosen. · One less step for a store manager with a problem. · Virtual tour
  7. Step-by-step bid form · Four short steps and a review page instead of one long form. · Easier to finish on a phone; sales gets the details needed to start a quote. · Request a bid
  8. National accounts page · One page for multi-site programs: rollouts, 24/7 service and reporting. · Speaks to procurement at large brands, who buy across many stores. · National accounts
  9. Project gallery and recent work · Job-site photos by type with a full-screen viewer, plus a short log of recent jobs from public posts. · Shows the work is current, without naming clients. · Projects
  10. Careers with a 2-minute apply · Open roles you can filter by field or office, and a short phone form, no resume needed. · Meant to make applying quick on a phone. · Careers
  11. Short FAQs · 4 or 5 plain answers on the service and bid pages. · Answers the common questions before anyone has to call. · Request service
  12. Privacy note · Says what each form asks for and why. · Builds trust before someone shares their details. · Privacy note
  13. Light and dark themes · A labeled switch in the header; it follows the phone's setting until changed. · Easier reading on site at night and in bright daylight. · (header)
  14. Built for everyone · Keyboard-friendly, visible focus, large tap targets, zoom allowed, calm motion that stops when a visitor asks for less. · Built to the WCAG 2.2 AA accessibility standard. · (all pages)
  15. Fast on phones · Photos in modern formats at the right size, fonts served from the site itself, 3D loaded only when needed. · Meant for job-site phone connections. · (all pages)
  16. Ready for Google · A clear title and description per page and business details search engines can read. · Gives search engines clear, accurate details for each page. · (all pages)
- h2 **Facts to confirm with NMBOC** · line: This concept uses only public information. These items need NMBOC's answer before
  anything goes live; until then the site uses neutral wording. (ruled list)
  Pay for each open role · Which roles are field and which are office · Which roles are still open · Current benefits · What
  happens after someone applies (hiring steps) · What happens after a bid request or a service request · Memberships and
  credentials · Work-order platforms NMBOC is set up on · Sign-off on each recent-work entry and its phase tag · Privacy wording
  for the live site · Photos for phases that only have a 3D model still for now · The 25th-anniversary badge
- Closer (no heading): Back to Home · Open the virtual tour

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
  No cookies, no analytics, no tracking. · Your theme choice (light or dark) is saved in your browser so the next page matches.
  You can clear it by clearing this site's data.
- Closer h2 **Where to next?** · Back to Home · Request service

## 404 (`404.html`)
- Title: Page not found | NMBOC · h1: Page not found · Line: That page isn't here. It may have moved.
- Buttons: Request service · Go to Home · Call 888-340-6900
