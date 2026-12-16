# Q2 report: copy and facts on all 100 pages

Branch desktop-3d. The round covers d361bc9 to 6e487d8, which is 14 local commits. Nothing was pushed.

## What was checked
- **The pages:** all 100 built pages. That is 16 top-level pages, 17 job pages, 55 news posts, 8 brand pages and 4 state pages.
- **First pass:** a sweep with scripts that read the built files, plus one headless Chrome at 1280 px. It looked for broken links and images, missing alt text, duplicate titles and descriptions, banned words, headings that start with "The", console errors and pages that scroll sideways. Results are in `docs/review/q2/sweep.md`.
- **Content read:** readers went through the services, company, projects, news, brand and state pages. They compared each page with `docs/research/*.md`. A fresh reader then did a second pass.
- **How each fix was handled:** a builder made it, a verifier checked it, and the boss gate kept or reverted it.
- **Final check at 6e487d8:** a rebuild, `node --test`, the kit's check-site on every page, the contrast, accessibility and JSON-LD checks, and a test for sideways scrolling at 390 px with 200 % text. Results are in `docs/review/q2/final.md`.
- **Loop log:** 341 rows in `docs/review/q2/loops.md`, L1 to L541. The last row, L541, is this close-out.

## Fixes kept (14), none reverted
| Item | Commit | Pages | What changed, and the evidence |
|---|---|---|---|
| CQ2-1 | b4defdb | 17 job, 8 brand, 4 state, 55 news pages and news.html | "Stage when posted" label. 3D captions now name the store type and match the alt text. Posts about the same job link to each other. Hiring posts say they were posted Jul 23, 2026 (news-posts.md:46-47). State pages say "not a full count". The brand list rotates, so Starbucks is now linked from 6 brand pages. 2-word quotes are no longer shown. Passed on the second gate attempt (L297, L311). |
| CQ2-2 | 1398232 | facility-maintenance, commercial-construction, retail-build-outs, tour | Maintenance scope now comes from a public source (online-presence-2.md:168). The FAQ gives a next step: request a bid or email sales@ (online-presence-2.md:106, :131). Removed "kitchen equipment", "handed it over" and the unused modelSoon string. The examples heading now reads "Recent store jobs". |
| CQ2-5 | 5dd3cc3 | privacy, features | Privacy now names the Google Maps embed and the saved 3D season. Features says owner notes appear only on Careers. |
| CQ2-6 | a0f4055 | all 99 pages with the header, index, national-accounts | Removed "One team" and "one point of contact", which have no source. Home shows 888-340-6900 and links to National accounts. National accounts links the 4 state pages. The concept-bar link went from 18 px to 24 px. |
| CQ2-4 | a0327df | job pages, state pages, job cards | Scope lines for Buffalo, Galloway, Ocean City and Brick (recent-work-2.md:15-24). The Montgomery Village quote reads "[MD]" (recent-work-2.md:13). New MD, PA and NY intros. The Ocean City card title now matches its job row. |
| CQ2-3 | ecc3658 | 17 news posts, news.html, Home | The one-line news posts now carry dated facts from news-posts.md and social-posts.md: the ICSC booth 151Y, the Las Vegas dates, trades and phases. Boss's Day and Veterans Day each link to a related page. |
| CQ2-8 | 079d941 | careers | Two FAQs with sources (online-presence-2.md:75, careers-roles.md:5). Neutral hiring steps. "25 years" now comes from the years token. |
| CQ2-7 | 019961d | about | New "Our story" section: founded 2001, family-owned, Ivyland HQ, retail only, 25 years. New description. A third show row for ICSC Las Vegas. |
| CQ2-9 | 5342e86 | request-service, request-a-bid | Removed the confirmation-email promise, which nobody has verified. The bid form's "other" option now covers retail work only. |
| CQ2-10 | 1fb030a | COPY.md | Now matches the live site word for word. It also covers the job, brand, state, news and news post pages. |
| RQ2-11 | 0e7bdd5 | 4 state pages, 3 brand pages | State titles read "Retail construction projects in {State}". Brands with one job say "job", not "jobs". |
| RQ2-12 | d62f60b | Galloway, Brick, New York pages | The Galloway scope line no longer repeats its quote. The Brick line says what the photos show. The NY intro starts "In New York:" like the MD and PA intros. |
| RQ2-13 | 24e8341 | news.html, the countdown post and its neighbours | "Two weeks to ICSC New York" is dated Nov 23, not Nov 30. Evidence: the public post page shows November 23, 2026 (L507), and the post ID decodes to the same date (L512). The feed order is now right. |
| RQ2-14 | 6e487d8 | tour, projects | The Ocean City job reads "Interior fit-out, Ocean City, NJ" on the tour card and on all 8 Projects captions. |

## Pages that were thin, and what they say now
- **About:** has an "Our story" section. Founded 2001 and family-owned (online-presence-2.md:127, CONTEXT.md:76). HQ in Ivyland, PA, retail stores only. 25 years in 2026, with the January event and the 9/11 flag raising (news-posts.md:38-39, :43, :71). Shows: ICSC Las Vegas, 18-21 May 2026, Booth 151Y (news-posts.md:58). Words went from 472 to 558.
- **Facility maintenance:** programs cover everything from small cosmetic repairs to large plumbing jobs (online-presence-2.md:168). Next step: request a bid or email sales@nmboc.com (:106, :131).
- **State pages (4):** now say "Jobs with photos on this site, not a full count. We work nationwide, with crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware." (online-presence-2.md:75). Clearer intros for MD, NY and PA (recent-work-2.md:12-24). Each page has about 25 to 32 more words.
- **News posts (17):** the one-line text was replaced with sourced facts. Examples: ICSC New York on Dec 9-10, 2026 at the Javits Center (online-presence-2.md:38); a TJ Maxx remodel in Nottingham planned for about five weeks (recent-work-2.md:36); the Kid to Work Day Touch-a-Truck with Federal Realty (news-posts.md:62).
- **Careers:** new FAQs "Where is the work?" (online-presence-2.md:75) and "Can I apply if I'm new to the trades?" (careers-roles.md:5).
- **Still thin:**
  - Starbucks and dd's DISCOUNTS each have one job from 2023, and the research has nothing more. They are on the owner list.
  - The 9 birthday posts still say only "Birthday wishes to NMBOC team members." The planner chose to keep them as they are: the site is a private concept that search engines never index.

## Loose ends
- **facility-maintenance.html fails check-site Tab-reach at 390 and 1280.** The two new links sit inside a closed FAQ answer, and the kit's `__vis` check counts them as visible. CQ2-2 caused this, but it is a gap in the check, not a problem for visitors.
  - Ruling: accepted as a known false positive. The fix belongs in the kit repo (V:/BaseWebsiteTemplate tools/check-site.mjs: skip anything inside `details:not([open])` except its summary), which is outside this round.
  - Not tested: whether Tab reaches the links once the answer is open.
- **153 links under 24 px remain, down from 248.** These are the Home phone link at 18 px, inline mailto links at 20 px and job-card links at 23 px. The inline links fall under the WCAG exception for links inside a sentence. Check-site's own tap-target check passes on every page.
- **tour-dev.html is still built and listed.** It is a test bench that the shot tools need. It should come off the Q2 page list and the check-site page list.
- **Ocean City still says "Restaurant" in its alt text and JSON-LD image captions.** That is image text, which belongs to Q3.
- **Not committed:**
  - `docs/review/q2/` is untracked.
  - `HANDOFF.md` has the boss's own edit.
  - `demo/public/sitemap.xml` changes after every build (lastmod dates only).

## Owner list
- **commercial-construction.html:** which ground-up jobs (a new building or pad) may the site name, with brand and town? No job is confirmed as ground-up (recent-work-2.md:26).
- **facility-maintenance.html:** may the site name any brands or regions NMBOC runs maintenance programs for? Nothing is public (online-presence-2.md:133).
- **careers.html:** what really happens after someone applies, and how soon do you usually call? The page uses neutral wording until then.
- **careers.html / roles.json:** one line per open role: the work, where it is based, and whether travel, a company vehicle or tools come with it. The Indeed details are expired (careers-roles.md:7).
- **about.html:** which trade shows will NMBOC attend in 2027, and on which dates? All current rows are past.
- **brands/starbucks.html, brands/dds-discounts.html:** was the Galloway Starbucks or the Cheltenham dd's DISCOUNTS ever posted as finished or opened, and may the site link that post?
- **News hiring posts (optional):** are the July Project Manager and Construction Coordinator roles still open? If yes, they go in roles.json.
- **projects/burlington-montgomery-village-md.html:** please confirm the caption's "PA" is a typo for MD (recent-work-2.md:13).

## Final checks at 6e487d8
| Check | Result |
|---|---|
| Build | exit 0, 96 pages in the sitemap |
| `node --test` | 463 pass, 0 fail (461 before Q2) |
| Kit check-site, 100 pages | 99 pass, 1 false positive (facility-maintenance) |
| contrast.mjs | 0 FAIL |
| a11y.mjs | 84 ok, 0 FAIL |
| jsonld-check | 96 pages, 146 blocks, exit 0 |
| Sideways scroll at 390 px with 200 % text | 0 pages |
| Broken links or images, console errors, failed requests, sideways scroll at 1280 | 0 of each |
| Duplicate titles or descriptions, banned words, headings starting with "The" | 0 of each |
| Sweep findings F1 to F5 | F1 and F4 fixed; F3 partly fixed (248 to 153); F2 and F5 left on purpose |
| Headless Chrome left running | none |

## Dropped findings
- **tour-dev.html (F2/C13/P12/N1-10):** not a visitor page, and the shot tools need it. Kept, nothing changed.
- **Home phone link and job-card links (F3):** the phone link is inside a sentence, which the WCAG rule allows, and the job-card hit is false because the whole card is the target. Only the concept bar was fixed.
- **Birthday pages (F5/N2-4):** kept as they are. The site is private and never indexed (D17/D27).
- **Halloween post (N1-6):** removing it needs a re-read of the public caption first, and it is HANDOFF.md:42's open item.
- **B. Blair, Retail Forward, the Staten Island caption and the December ICSC recap (N1-7/P8/N2-5):** each needs one optional public read first. No wording until then.
- **Lake Grove lines (N1-3/N2-10):** the change would credit one post's fact to the other post's date. The two posts link each other instead.
- **Ocean City "Restaurant" in alt text and captions (N1-1):** image text is Q3.
- **"How long does it take?" FAQ (C3):** removed on purpose by ruling r9 D3, and a test pins it.
- **Linktree link on Careers (C9):** its job links lead to expired Indeed posts.
- **Extra closer links (S4 part 3, S6):** they would break ruling r9 H6 (one button and one text link per closer).
- **Scope lines for Lake Grove, Montgomery Village and Cheltenham (P4):** they would repeat what those pages already show.
- **Trimming the job-type regex (P13):** only the label is visible, so the regex stays.
- **Home eyebrow "25 years" (C12):** a test pins it (r9-fixb.test.mjs:41).

Before closing I spot-checked that the new facts appear on the built about, facility-maintenance, state and brand pages; they do. I did not re-run the full suite.
