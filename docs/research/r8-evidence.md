# Round 8 evidence: what helps and hurts a site like this

Researched 2026-12-10, web only, read-only. "Opened" means I read the page through the fetch tool. "Search summary" means I only saw a search result summary. "Unverified" means I could not open the source, so no number from it is trusted. Evidence grades: STUDY (peer reviewed or controlled), SURVEY (large survey), EXPERT (standards body or usability firm guidance), VENDOR (vendor or blog claim).

Already covered elsewhere, not repeated: buyer paperwork and prequal needs (`docs/research/presence-and-buyers.md`).

Site in one line: a calm contractor site for retail chain buyers, with a 3D line-drawing store that builds in 7 phases as you scroll.

## 1. First impressions

**1.1 People judge looks in a blink.** Visual appeal ratings made after 50 ms matched ratings made after 500 ms.
Source: Lindgaard et al., Behaviour and Information Technology, 2006, https://tandfonline.com/doi/abs/10.1080/01449290500330448 (page blocked, 403; claim from search summaries of the abstract and Nature news coverage https://www.nature.com/news/2006/060109/full/news060109-13.html, not opened). Grade: STUDY, but I did not read the paper. Critics say the 50 ms framing is loose and the viewers had no task.
Implies: DO make the first screen calm and clear. The first glance is a gut call, before any scroll or animation starts.

**1.2 Simple and familiar wins; complexity hurts even when familiar.** Visual complexity and prototypicality (how typical a layout is for its type) shaped beauty ratings within 17 to 50 ms. Google's write-up says that if complexity is high, users rate the site as less beautiful "even if the design is familiar", and advises "simple and familiar".
Source: Tuch et al., Int. J. Human-Computer Studies 70(11), 2012 (Basel and Google), abstract at https://research.google/pubs/pub38315/ (search summary), blog opened: https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/ (2012). Study set: 119 site screenshots (search summary figure). Grade: STUDY.
Implies: DO keep the above-the-fold layout conventional (logo, nav, one headline, one action, one image). DO put the unusual part (the 3D store) inside a familiar frame. AVOID a first screen with many competing elements.

**1.3 Complexity slows people down, not just their taste.** A CHI 2020 study of 165 people found higher visual complexity increased time to find information, regardless of preference.
Source: CHI 2020 paper, DOI 10.1145/3313831.3376849, via search summary and https://par.nsf.gov/servlets/purl/10156432 (PDF opened but unreadable; authors and title unverified). Grade: STUDY, details unverified.
Implies: AVOID dense decoration around content a buyer needs to find fast (phone, services, proof).

**1.4 Looks drive credibility.** Stanford says "people quickly evaluate a site by visual design alone". Its guidelines also say: show a real organization with address, make contact easy, look professional "or is appropriate for your purpose", show recent updates, use "restraint with any promotional content", and avoid errors, because typos and broken links "hurt a site's credibility more than most people imagine". The 2002 Stanford-Makovsky study had 2,684 raters (search summary).
Source: https://credibility.stanford.edu/guidelines (opened, no year shown; research dated 2002). Grade: STUDY plus EXPERT.
Implies: DO show address, phone, a recent date or update, and zero broken links or typos. AVOID pop-ups and loud offer banners.

## 2. B2B and contractor buyers

**2.1 B2B sites fail more often than consumer sites.** In NN/g tests, B2B sites had 58% task success against 66% for consumer sites. Hidden price is called "the most user-hostile element"; forms in front of content push users away; weak credibility signals can lose leads before sales is involved; vague or jargon-heavy copy breeds doubt.
Source: https://www.nngroup.com/articles/b2b-usability/ (opened; NN/g, year not shown on page). Grade: EXPERT (usability firm testing).
Implies: DO say plainly what the firm builds and maintains, and for whom. DO show real proof before any form. AVOID gating basics (coverage, services, how to start) behind contact forms. Note: contractors rarely list prices, so show scope and process instead (inference).

**2.2 Contact details are what B2B visitors miss most.** In the 2015 B2B web usability survey, 86% wanted product or service information on the homepage, 64% wanted contact information, 52% wanted company information, and 51% said thorough contact information is the element most often missing.
Source: Huff Industrial Marketing, KoMarketing and BuyerZone, April 2015, via search summary of https://webcf.waybackmachine.org/web/20211007154524/https://komarketing.com/files/b2b-web-usability-report-2015.pdf (not opened). A widely repeated "98% would leave or be annoyed" figure came only from a news repost (Fox/Entrepreneur) and is UNVERIFIED, so do not use it. Grade: SURVEY, sponsor-run, old.
Implies: DO keep phone and a request action visible on every page.

**2.3 Bad site experience costs shortlist places.** Gartner reports 76% of B2B buyers say they will avoid suppliers with bad website experiences (Gartner abstract, July 2025, https://www.gartner.com/en/documents/6709234; page returned 403, figure confirmed only by search summary; method and sample unverified). A separate Gartner release (June 2025) says 69% of buyers see inconsistencies between a seller's website and what sellers tell them, and 61% prefer a rep-free experience (survey of 632 buyers, per Gartner press release, search summary: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience).
Grade: SURVEY by an analyst firm, partly unverified.
Implies: DO make every claim on the site match what the firm will say on a call. AVOID claims you cannot back (see 4.3).

**2.4 Facility buyers want proof of similar work.** Guidance says to vet on references from similar projects and facilities. A 2021 cleaning-vendor survey found certifications mattered to 49% of facility executives; a roofing-buyer survey put proof of quality and safety first at 65% (both from search summaries of trade-press pages; https://www.facilitiesnet.com/equipmentrentaltools/article/Choosing-National-Regional-Contractors--3438 and https://www.cleanlink.com/cp/article/Survey-What-Facility-Executives-Expect-From-BSCs--27525, not opened). No survey of what facility managers want from a contractor website was found. That is a gap.
Grade: SURVEY (trade press), trade-specific, indirect.
Implies: DO show store type, scale and real photos of finished work. DO show certifications and safety record only if held. AVOID presenting logos alone as proof (see 4.3).

## 3. Motion and 3D

**3.1 Scroll-controlled pages disorient most people.** In an NN/g usability study, "the majority" of participants were at least mildly disoriented by scrolljacking; long ones were worse; some users thought they were bugs; task-focused users had the least patience; the worst case was altered scroll plus text to read. NN/g says scrolljacking "leads to more user pain than benefits", is tolerable when it progressively discloses relevant information, and advises: keep sections that scroll normally, never change scroll direction, limit text in it, avoid it on mobile or build a mobile version, use it below the fold only, and test the scroll speed.
Source: https://www.nngroup.com/articles/scrolljacking-101/ (opened; NN/g; study size not stated on page). Grade: EXPERT (qualitative study).
Implies: This is the key risk for the 7-phase build. DO let the page scroll at its normal speed and tie the drawing to scroll position without hijacking it (inference: this is not scrolljacking if the browser scroll is untouched, but NN/g did not test that case). DO keep text out of the build section or beside it. DO give mobile a simpler version. AVOID reversing or slowing the user's scroll. AVOID putting the key message only inside the animation.

**3.2 Scroll animation annoys task-focused buyers.** NN/g: "Task-focused users don't want to be wowed by a website"; animations can delay access to text; subtle ones can add interest and support brand; apply them to secondary content, not body text; play them only the first time.
Source: https://www.nngroup.com/articles/scroll-animations/ (opened; NN/g; year not shown). Grade: EXPERT.
Implies: DO treat the 3D store as a supporting story, with all key facts also present as plain text. DO play reveal effects once. AVOID animating body copy or making text wait for an effect.

**3.3 Animation helps when it explains, hurts when it fills time.** Short animation helps with feedback, state change and direction; irrelevant motion "can substantially degrade the user experience"; "down-time" animations frustrate; urgency animations are dark patterns.
Source: https://www.nngroup.com/articles/animation-purpose-ux/ (opened; NN/g; year not shown). Grade: EXPERT.
Implies: DO make each build phase show something true about construction (this is the strongest case for the signature piece). AVOID looping or idle motion that carries no meaning.

**3.4 Auto-moving banners are missed and ignored.** NN/g found a carousel hid an offer that was "visible only 20% of the time", motion reads as advertising, and auto-rotation fails slow readers and users with motor limits. Advice: change panels only on request.
Source: https://www.nngroup.com/articles/auto-forwarding/ (opened; NN/g; year not shown). Secondary click figures (1%, 84%, 2% versus 40%) are UNVERIFIED, do not use. Grade: EXPERT.
Implies: AVOID auto-advancing slides or rotating hero text. DO let the user move between phases.

**3.5 Reduced motion and pausing are standards, not extras.** WCAG 2.2.2 (Level A) requires a way to pause, stop or hide any moving content that starts automatically, lasts over 5 seconds and sits beside other content. WCAG 2.3.3 (Level AAA) covers motion from interaction; W3C says some users "experience distraction or nausea from animated content", especially vestibular disorders, and lists the CSS `prefers-reduced-motion` technique (C39).
Sources: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html and https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html (both opened, W3C, WCAG 2.2, 2023). Technique C39: https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html (search summary only). Grade: EXPERT (standard).
Implies: DO keep the reduced-motion path (already D20) and make it show the 7 phases as still frames. DO add a visible pause control for any loop that runs over 5 seconds.

**3.6 Evidence on 3D or WebGL heroes is thin and mostly vendor claims.** I found no controlled study of 3D heroes against bounce. Bounce gains like 85% or "54% vs 18%" appear on vendor blogs with no method, so they are UNVERIFIED and should be ignored. What is consistent, from developer write-ups, is that a heavy canvas can push LCP up (one reported moving from under 2 s to 5.3 s) and that the fix is to paint a static headline or image first and load the 3D code later.
Sources (search summaries, not opened): https://www.hontran.dev/blog/core-web-vitals-for-animation-heavy-sites, https://discourse.threejs.org/t/why-a-heavy-three-js-scene-tanks-pagespeed-and-it-is-not-your-javascript/94734. Grade: VENDOR and practitioner anecdote.
Implies: DO paint the headline, copy and a static poster of the store first; load 3D after. DO pause rendering off-screen. AVOID claiming 3D raises conversion. The owner's own frame-time tests count for more than any of this.

## 4. Progressive disclosure, density, repeated actions

**4.1 Show less first; two levels at most.** NN/g: what appears first signals importance; hiding advanced items helps novices, learnability and error rate; but "designs that go beyond 2 disclosure levels typically have low usability"; offering several ways to reach the secondary level is rarely wise.
Source: https://www.nngroup.com/articles/progressive-disclosure/ (opened; NN/g; year not shown). Grade: EXPERT.
Implies: DO use one level of "see more" (for example phase detail, spec lists, service lists). AVOID nested tabs inside accordions inside a phase.

**4.2 Calls to action and badges: no solid source.** My searches found no study on how many repeated calls to action or badges are too many. NN/g's progressive disclosure and Stanford's "restraint with promotional content" are the nearest guidance. Treat as a gap, not a finding.
Implies: DO use one primary action, repeated in the same wording and place rather than many different asks (inference, not evidence). AVOID stacking badges and labels in the first screen (inference).

**4.3 Logo walls and stat bands: no primary evidence found.** I found no NN/g or academic study on logo walls. Blog claims such as "64% of B2B buyers look for client logos in 10 seconds" (attributed to an NN/g 2026 report that I could not find) and a "20% trust lift from named quotes" are UNVERIFIED. The supportable points are indirect: NN/g B2B guidance says weak credibility signals lose leads (2.1), Stanford says make claims verifiable and cite third parties (1.4), and Gartner says site and seller claims must agree (2.3).
Grade: gap.
Implies: DO pair a logo strip with one concrete, true project fact or named result. DO make any number sourceable. AVOID unsourced stat bands. A separate rule here already bars client logos on the 3D buildings (brief).

## 5. Speed

**5.1 Current thresholds (75th percentile of visits).** LCP good at or under 2.5 s, poor over 4 s. INP good at or under 200 ms, poor over 500 ms. CLS good at or under 0.1, poor over 0.25. A page passes when all three are good.
Source: https://web.dev/articles/defining-core-web-vitals-thresholds (opened; Google; last updated 2025-05-07). Grade: EXPERT (the standard Google uses).
Implies: DO budget the home page to LCP 2.5 s or less on a mid phone, INP 200 ms or less during scroll, and CLS near 0 (already the brief's rule).

**5.2 Small speed gains moved sales in a Google-commissioned study.** A 0.1 s mobile speed gain was linked to conversion up 8.4% for retail and 10.1% for travel, across 37 European and US brand sites and 30 million sessions, measured for 30 days at the end of 2019. Commissioned by Google, run by 55 and Deloitte.
Source: https://web.dev/case-studies/milliseconds-make-millions (opened; 2019 data, published 2020). Grade: STUDY, sponsor-funded, correlational, retail and travel not B2B contractors.
Implies: DO treat speed as a trust and conversion feature. Do not quote the percentages for this site. They do not transfer to a lead-gen contractor page.

## 6. Dark mode and theme switch

**6.1 Light reads better for most people; offer dark as a choice.** NN/g: for users with normal vision, light mode "leads to better performance most of the time", more so with small text; dark can help some users with cloudy ocular media; do not default to dark for a general audience; "strongly recommend" letting users switch; use the OS setting where available.
Source: https://www.nngroup.com/articles/dark-mode/ (opened; NN/g; year not shown). Grade: EXPERT, drawing on small vision studies.
Implies: DO keep the labelled light/dark switch and respect the system setting. DO make light the default for text-heavy pages (the current palettes are kept per the brief). AVOID a dark-only 3D section that breaks the theme the user chose.

## Good for this site

- Calm, conventional first screen with one message and one action (1.1, 1.2, Tuch 2012 and Google blog).
- Keep the 3D store inside a familiar frame: logo, nav, headline, photo, phone (1.2).
- Real address, phone, request action and a recent update date on every page (1.4 Stanford, 2.2 KoMarketing 2015).
- Plain statement of what is built and maintained, for whom, before any form (2.1 NN/g B2B).
- Real photos and project facts of similar stores as proof (2.4 trade surveys, 1.4 Stanford, 2.3 Gartner).
- Each of the 7 phases explains something true about building a store (3.3 NN/g animation).
- Normal browser scroll speed, text kept apart from the animated section, a simpler mobile version (3.1 NN/g scrolljacking).
- Key facts also present as plain text, with the 3D as a supporting story (3.2 NN/g scroll animations).
- Reveal effects that play once (3.2).
- Reduced-motion path that shows the phases as stills, plus a pause control for loops over 5 seconds (3.5 WCAG 2.2.2 and 2.3.3).
- Paint headline and a static store poster first, load 3D code after, pause off-screen (3.6 practitioner reports; weak evidence, but consistent).
- One level of "see more", never nested (4.1 NN/g progressive disclosure).
- One primary action repeated in the same words (4.2, inference only).
- LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less at the 75th percentile (5.1 web.dev).
- Keep the labelled light/dark switch, light by default for reading, respect the system setting (6.1 NN/g dark mode).
- Every claim on the site matches what the firm says by phone (2.3 Gartner, 1.4 Stanford).
- No typos or broken links (1.4 Stanford).

## Bad for this site

- Dense or decorative first screen (1.2 Tuch 2012, 1.3 CHI 2020).
- Hijacking, slowing or reversing scroll, or long scroll-locked sections (3.1 NN/g).
- Key message only inside the animation (3.1, 3.2).
- Text that waits for an effect, or animated body copy (3.2 NN/g).
- Idle or looping motion with no meaning (3.3 NN/g animation).
- Auto-advancing slides or rotating hero text (3.4 NN/g auto-forwarding).
- Motion with no pause control, or no reduced-motion fallback (3.5 W3C).
- A heavy 3D canvas as the LCP element or loaded before text (3.6 practitioner reports; 5.1 web.dev).
- Quoting 3D conversion or bounce gains, or the retail speed percentages, as proof (3.6, 5.2; vendor or non-transferable).
- Forms in front of basic information (2.1 NN/g B2B).
- Hidden or thin contact details (2.2 KoMarketing 2015).
- Jargon or vague service copy (2.1 NN/g B2B).
- Logo walls or stat bands with no source or project fact behind them (4.3 gap; 1.4 Stanford, 2.3 Gartner).
- Stacked badges and mixed calls to action above the fold (4.2, inference only).
- More than two levels of hidden content (4.1 NN/g).
- Pop-ups and loud offer banners (1.4 Stanford).
- Defaulting to dark mode for everyone, or a dark section that ignores the user's choice (6.1 NN/g).

## Gaps and unverified

- No study found on facility managers' website needs, 3D hero outcomes, repeated call-to-action counts or logo-wall effects.
- Not opened: Lindgaard 2006 (403), Gartner abstract (403), KoMarketing 2015 PDF, trade-press surveys, CHI 2020 text, WCAG C39. Figures from these are marked as search summaries.
- Most NN/g pages do not show a publication date in the fetch, so years are left blank rather than guessed.
