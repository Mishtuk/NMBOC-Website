# Round 4 improvement loop, batch 4: candidates (lead, 2026-12-05)

Same owner brief; conserve tokens. Batches 1-3 done, QA gate passed, preview 25f311e (94 pages). Returns are now
diminishing: approve only items with clear value; zero is an acceptable answer for most.

| # | Candidate | Why | Rough cost |
|---|---|---|---|
| D1 | Job-page hero: add a 720w variant for job photos (media pipeline) and use it in phone srcset, so Burlington Columbia LCP (3.07 s live) drops under 2.5 s | the one page over the Core Web Vitals line | S |
| D2 | News video-poster crop: posters that crop the NMBOC logo/tagline get a better focal point (object-position per media entry) | polish on 55 new pages | S |
| D3 | og images for the 22 news pages whose source is under 1200 px: Real-ESRGAN x4 then crop (artefact check), so shares look sharp | sharing | S-M |
| D4 | News list page: filter chips (Projects / Events / Team / Hiring) reusing the Projects filter code | 55 posts are a lot to scroll | S |
| D5 | Home: "Latest news" reels slides link check + the 8-slide set auto-picks the 8 newest posts at build time (no hand list) | stays fresh without edits | S |
| D6 | Stop here: write the owner a one-page summary of round 4 (what changed, open questions) as docs/review/r4/summary.md | owner returns to a clear picture | S |
