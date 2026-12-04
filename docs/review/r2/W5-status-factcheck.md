# W5 status fact-check

Verdict: PASS

Scope: every job in demo/data/job-meta.json with a status (plus kind). Caption sources: docs/research/recent-work-2.md (r2), docs/research/social-posts.md (sp). docs/research/news-posts.md has no matching caption for any of these jobs. Town check: demo/public/data/jobs.json (job-meta.json has no town field, so the town comes from the job id in jobs.json). Montgomery Village = MD.

| job | field | value | source line | OK/wrong | correct value |
|---|---|---|---|---|---|
| anchor-columbia-md | status | In construction | r2:8, sp:16 ("Work is moving along") | OK | - |
| anchor-columbia-md | town | Columbia, MD | jobs.json | OK | - |
| anchor-howell-nj | status | In construction | r2:9, sp:18 ("Construction is ongoing") | OK | - |
| anchor-howell-nj | town | Howell, NJ | jobs.json | OK | - |
| anchor-bridgeville-pa | status | Open | r2:10, sp:19 ("store is now officially open") | OK | - |
| anchor-bridgeville-pa | town | Bridgeville, PA | jobs.json | OK | - |
| anchor-bridgeville-pa-2 | status | In construction | r2:11, sp:22 ("Construction is progressing") | OK | - |
| anchor-bridgeville-pa-2 | town | Bridgeville, PA | jobs.json | OK | - |
| anchor-sunnyside-ny | status | In construction | r2:12, sp:21 ("making steady progress") | OK (caption says progress, not the word construction) | - |
| anchor-sunnyside-ny | town | Sunnyside, NY | jobs.json | OK | - |
| anchor-montgomery-village-md | status | Complete | r2:13, sp:23 ("officially complete") | OK | - |
| anchor-montgomery-village-md | town | Montgomery Village, MD | jobs.json | OK | - |
| anchor-montgomery-village-md | state (caption) | caption says PA | r2:13, sp:23 | Source discrepancy, not a job-meta error | MD (jobs.json and Montgomery Village is in MD). Owner should check the caption typo. |
| anchor-parsippany-nj | status | In construction | r2:14, sp:24 ("continues to move forward") | OK | - |
| anchor-parsippany-nj | town | Parsippany, NJ | jobs.json | OK | - |
| anchor-buffalo-ny | status | In construction | r2:15, sp:27 ("Work is moving forward") | OK | - |
| anchor-buffalo-ny | town | Buffalo, NY | jobs.json | OK | - |
| anchor-somers-point-nj | status | In construction | r2:16, sp:26, sp:28 ("Work is underway") | OK | - |
| anchor-somers-point-nj | town | Somers Point, NJ | jobs.json | OK | - |
| anchor-brick-nj | status | Kickoff | r2:17, sp:29 ("officially kicking off") | OK | - |
| anchor-brick-nj | town | Brick, NJ | jobs.json | OK | - |
| anchor-cheektowaga-ny | status | Complete | r2:18, sp:30 ("finished Marshalls location") | OK | - |
| anchor-cheektowaga-ny | town | Cheektowaga, NY | jobs.json | OK | - |
| restaurant-ocean-city-nj | status | In construction | r2:19, sp:31 ("executed the latest phase") | OK, weakly supported (caption implies ongoing work but does not use the word) | - |
| restaurant-ocean-city-nj | kind | interior fit-out | r2:19 (kitchen, countertops, tilework, booth seating) | OK | - |
| restaurant-ocean-city-nj | town | Ocean City, NJ | jobs.json | OK | - |
| anchor-lake-grove-ny | status | Kickoff | r2:20, r2:77 ("officially underway"; Dec 2025 post) | OK | - |
| anchor-lake-grove-ny | town | Lake Grove, NY | jobs.json | OK | - |

Notes:
- All status words are supported by their captions. Only the Montgomery Village caption (PA) disagrees with jobs.json (MD); job-meta itself is correct.
- Ocean City status is the weakest match and could be changed to a safer word if the owner wants a strict reading.

## Lead ruling (Desktop)
- Ocean City "In construction": caption says "executed the latest phase" (kitchen, countertops installed) in Apr 2026, so work was ongoing; keep.
- Montgomery Village caption "PA" is a source typo; MD stands.
