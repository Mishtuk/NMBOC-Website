# Round 4 improvement loop, batch 3: candidates (lead, 2026-12-05)

Same owner brief (benefit, don't overdo; Google first; amaze; public info only; real photos only; conserve tokens).
Batches 1-2 done (see jury.md, jury-2.md). Preview 82891ac. Owner rulings: no Pause/Prev/Next on the news slider;
generic store models unbranded; HQ keeps logos; founding year 2001.

| # | Candidate | Why | Rough cost |
|---|---|---|---|
| B1 | New job pages from Instagram posts that clearly show NMBOC's own job: Five Below Staten Island NY + Gaithersburg MD, dd's DISCOUNTS Cheltenham PA, Starbucks Galloway NJ (job-meta entries from the post captions/dates; same generator; brand page for Five Below if the brand-page rule is met) | more indexable real work; brand pages | M |
| B2 | News posts as their own indexable pages (/news/<slug>.html) with unique titles (dedupe the six "Team birthdays" etc. by date), NewsArticle JSON-LD in the source, linked from the news list and Home reels | Google; shareable posts | M |
| B3 | Re-measure job-page LCP on the live preview (GitHub Pages, HTTP/2); if still > 2.5 s on throttled phone, deprioritise below-fold thumbs (fetchpriority=low / smaller sizes) | Core Web Vitals | S |
| B4 | Settle the proofread flags: one service name ("Ground-up retail construction" everywhere, short form in nav), soften features.html to "built and tested against WCAG 2.2 AA", check restaurant-pad wording stays retail-centre framing | consistency, no over-claim | S |
| B5 | Upscale the Sunnyside NY lead photo (Real-ESRGAN, artefact check) so its job page and the NY page get og images and a sharper hero; give the 14 static pages their own relevant og photo instead of one shared | sharing looks right | S |
| B6 | Home hero phase-card captions: name the store/town for phase photos where job data now confirms it (round-3 open item) | owner asked captions say the store | S |
| B7 | Tour: the ~7-point luminance jump on the first building switch on phones (round-3 open item): find cause with the lighting meter, fix | owner asked for clean lighting | S-M |
| B8 | Full regression QA: kit check on all 37 pages, screenshots at 320/768/1600 + Edge, console errors, broken links; fix what breaks | everything added this round still holds | S |
