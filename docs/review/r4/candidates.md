# Round 4 improvement loop: candidates (lead, 2026-12-05)

Owner (leaving for a while): "come up with a list of 10 things to do to improve the website in a positive way, and then
base off a judge and jury, subagents, the decisions will be decided ... don't ask me any questions ... if you finish the
10 things ... come up with new things and do a loop of that until I get back. Remember to conserve token usage."
Earlier owner guidance: benefit but don't overdo; Google visibility is the top priority; "I would like to really be
amazed"; public information only; real photos only. Already rejected as overdoing it: chatbot, newsletter pop-up, cookie
banner, weekly blog, per-town pages, more 3D buildings/scroll effects, more art-direction loops.

| # | Candidate | Why | Rough cost |
|---|---|---|---|
| C1 | Phone performance pass: Lighthouse mobile on Home, tour, projects, a job page; fix the top LCP/INP/CLS findings (3D loads only near view, poster first, font/image priorities) | speed is a Google ranking factor; the 3D is heavy | M |
| C2 | Facts box on job/project pages: store, town, work type, stage, dates, photo count, from job-meta.json and public posts only | buyers skim for this; indexable content | S |
| C3 | Trust strip: public credentials only (years in business, states served, licences/insurance/safety if publicly stated) on About and Request a bid; skip items not public | clients check before asking for a bid | S (research first) |
| C4 | Keyboard + screen-reader audit of the news slider, hero dots, brand viewer, tour controls and season switch; fix findings | WCAG 2.2 AA is a hard rule; drag sliders often fail | M |
| C5 | Staff guide: "how to add a news post / a project" one page + a validating script (JSON schema check run in tests) | a stale news section looks worse than none | S |
| C6 | 60-90 s walkthrough recording (GIF/MP4 from headless Chrome) of the preview for the owner's review meeting | makes the case without the reviewers exploring | S |
| C7 | Service pages: short "what's included / how it works / common questions" blocks from public NMBOC info | more indexable, useful text; answers before the call | M |
| C8 | Request forms UX: clear steps, inline validation, "what happens next" panel (forms stay non-submitting in the preview) | fewer abandoned requests at launch | S |
| C9 | Careers: open roles from NMBOC's public job postings (public boards only), each with what/where/apply path | careers is a real visitor reason; indexable | S-M (research) |
| C10 | Loading polish: dominant-colour placeholders under every photo so no empty grey boxes while images load; check no layout shift | feels faster and more finished | S |
| R1 | Reserve: footer "where we work" states list/map from states.json | trust + local relevance | S |
| R2 | Reserve: print stylesheet for job pages and the bid request (clean one-page print) | contractors print things | S |
| R3 | Reserve: 404 page with search-like links to services/projects | small polish | S |
