# W5 copy fact-check (copy-r2.md)

Verdict: FIX

| item | problem | source evidence | fix |
|---|---|---|---|
| demo/data/news.json (live file) | 60 items, not the 55 in copy-r2 section 2. 26 per-post "Team birthday" items with no `text` field (renders undefined) and no month grouping. 22 copy items are absent. | copy-r2.md section 2 (grouping rule, 55 items); docs/research/news-posts.md birthday rows | Regenerate demo/data/news.json from the copy-r2 section 2 JSON block. |
| Item 2026-06-24 "Burlington store complete in Montgomery Village, MD" | Source caption says "Montgomery Village, PA"; copy uses MD. Owner confirmation still open. | docs/research/social-posts.md (Jun 24 row), docs/research/recent-work-2.md:13; jobs.json says MD | Owner confirms before build; keep MD only if confirmed. |
| Section 4, McCabe line | Section 4 says the lines are already in COPY, but "retail" is dropped. | COPY.md:242 "Oversees complex multi-location retail construction programs." | Either keep COPY wording or change COPY.md:242 and about.html together (FLAG 1). Say it is a change, not existing copy. |
| Section 9, service and bid card lines | Not word for word in COPY.md ("Emergency line answered 24/7.", "Remodels, build-outs and new stores for national brands."). Copy-r2 admits this. | COPY.md:205, COPY.md:66, 68 | Use the verbatim fallbacks in section 9, or label them as new writer strings. |
| Section 10, "Questions: employment@nmboc.com" | Colon form; existing copy uses a middle dot. | COPY.md:253 "Questions · employment@nmboc.com" | Use "Questions · employment@nmboc.com". |
| Section 9, chip 1 "Store emergency, call now" | Differs from spec label "Store emergency right now". Not a copy quote. | refine-2.md:434 (as cited in copy-r2) | Keep only if the lead accepts the change. |

Checked and passing: all 55 copy items have URLs on instagram.com over https and no tel/mail/other hosts; URL and date match the source rows (project rows matched by post code in social-posts.md); all job slugs exist in jobs.json (13 jobs; NJ 5, NY 4, MD 2, PA 2 match section 6); no staff names in news titles or texts; no "The ..." headings; figures (660 flags, 25 years, Booth 151Y, 6th Annual, 13-month warranty) appear in sources; HQ note and band line match tour.json lines 144 and 7; "Applying takes about 2 minutes on a phone." and "Or call 888-340-6900, answered 24/7 for emergencies." match COPY.md:73-74 word for word.

## Lead resolution (Desktop)
1. demo/data/news.json is W7's file (Laptop, 956ead3): the coder regenerates it from copy-r2 section 2 when W5 runs (one item per month for birthdays, no names). Not a copy-r2 defect.
2. Montgomery Village: MD (Montgomery County, Maryland; jobs.json agrees). Caption "PA" is a typo. Closed.
3. McCabe: source (nmboc.com) wording wins; copy-r2 already says COPY.md:242 + about.html should drop "retail". Coder applies.
4. Service/bid card lines: spec wording, marked as new in copy-r2 section 9 with verbatim fallbacks. Accepted.
5. Fixed: "Questions · employment@nmboc.com" now verbatim.
6. Chip 1 "Store emergency, call now": writer's call allowed by the spec ("writer confirms words"). Accepted.
Verdict after resolution: PASS.
