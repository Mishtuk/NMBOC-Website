# Fact-check of gift v8 and PROPOSAL v6 (uncommitted rewrite)

Date: 2026-11-25. Fact-checker role. Not committed. Only this file was written; `PROPOSAL.md`, `GAMEPLAN.md` and `docs/pitch/` were not touched. No request to nmboc.com was made (rule 9a). Checked against `docs/research/` (site-crawl, lighthouse, competitors, hiring, client-platforms, wordpress-howto, peer-scorecard with its correction note, security, site-audit), `docs/review/factcheck-v5.md`, `docs/review/reevaluation.md` sections 3 and 4, `HANDOFF.md` log, and the saved page copies in `.work/html/` (home buttons, mailto and tel links, 24/7 mentions per page).

Files: gift = `docs/pitch/website-ideas.md` (115 lines), PROPOSAL = `PROPOSAL.md` (195 lines). Line numbers are for the files as they stand now.

Verdict: **NEEDS FIXES** (8 fix, 11 soften; everything else OK). None of the fixes is large.

## Headline problems

1. **Gift line 17: the service email is not on the homepage buttons.** The home buttons are "Request a Consultation" (x2, to /contact/), "Call 888-340-6900" (x2) and "Learn about our Capabilities". `service@nmboc.com` is only in the footer (and Contact body). A reader can disprove it in a minute.
2. **PROPOSAL 48-49 ("Ninja Forms 3.16.1 ... current ... no known issues") is stale and reads like a vulnerability check.** 3.16.2 shipped 2026-11-23 (factcheck-v5, `security.md:74`). The version list comes from `security.md` (feed generator tag, `?ver=` strings, Patchstack lookups). Gift rule from the brief is "never mention versions or security"; for the showable PROPOSAL the same instinct applies (item 2 of the task: nothing reads as a security review).
3. **PROPOSAL leaks internal scaffolding into a document meant to be shown.** Line 3 ("re-evaluated by four planners and the strategist") and about 25 internal row codes ((N-C2), (N-R2), (N-W2), (X5), (N-W3), (G5), (G7), (S2), (P1), (H3), (A3), (F5), (G2, C2, G4), (N-W1, N-C1)) mean nothing to NMBOC and point at a hidden review trail. Lines 60, 63, 67-71, 77, 84, 85, 91, 153.
4. **PROPOSAL 47 ("sensible redirects from old URLs")** rests on guessed, unlinked legacy paths (`/contact-us/`, `/about-us/`, `/careers/`, `/services/` in `site-audit.md:56`). That is the same kind of check as the 2026-11-24 path checks; if someone asks "how did you know?", the answer is a probe. Cut it.
5. **PROPOSAL 15-17 contradict themselves and the source.** Line 15-16 says the homepage "only offers Request a Consultation"; line 17 and the home HTML show a Call button in the hero. "11 of 12 pages have no button" is literally false for Contact (a "Submit Your Resume" mailto button), as factcheck-v5 already said.
6. **Effort numbers disagree.** PROPOSAL row 1 says 2-4 hours; the Costs table says 3-6 hrs for the same header, call-first page and 404; the crawl said 1-3 hours.

## Table

| File:line | Claim | Source | Verdict | Suggested wording |
|---|---|---|---|---|
| Gift 3-4 | "from the public website, before I started. I haven't logged in to or changed anything." | HANDOFF log and research: all work 2026-11-24/25, start is 2026-11-30; no login, no form submit, no edit anywhere (site-audit: "no form submits"; security.md: login and xmlrpc "not touched"; wp-login only GET). Sources also include peer sites, DNS, Lighthouse and Indeed/Tallo. | OK as written. See "Gift line 3 check" below | Keep. Do not add "ordinary browsing" or "only the public pages"; the logs hold more than that. If the note is refreshed after 2026-11-30, drop "before I started" (brief). |
| Gift 3-4 | "I'm still fairly new here" next to "before I started" | Handover is after the start date (D6/D7); both can be true at handover | OK | |
| Gift 6-7 | Clear wall of national brands, 13-month warranty up front | home: 27-logo wall; "13-month warranty protection on qualifying projects" | OK | |
| Gift 17-18 | "main number and the service email are at the bottom of every page and on the homepage buttons" | `.work/html/home.html`: tel on buttons, mailto only in footer; footer has tel + sales@ + service@ on all pages | fix | "The main number and the service email are at the bottom of every page, and the number is on the homepage buttons." |
| Gift 18-21 | Not at top; most pages have no call or request button; homepage button is "Request a Consultation" | crawl finding 2: buttons on `/` only (Contact has only a resume mailto) | OK | |
| Gift 24-26 | Menu bar looks like one shared template | body classes `et-tb-has-header/footer`; hedged | OK | |
| Gift 26-29 | Work-order platform line "we'd confirm first"; optional states line; 404 shows number | brief; client-platforms (gated) | OK | No platform named, good |
| Gift 31-34 | Many requests probably come via platforms; form is a later step after owner, after-hours and email test | brief and gates (N-C2, N-W2) | OK | Form is correctly a later step |
| Gift 36-38 | "Of the 12 other company sites ... Rycon separate forms (a few others partial)" | competitors.md:99: 1 full (Rycon), 3 partial (CoolSys, Vixxo, Lessen) | OK | |
| Gift 36-39 | "I also looked at 10 other contractors ... 4 of them put a 24/7 line on their homepage" | peer-scorecard correction note: 4 of 10 (Chain Store, RMS, T&J, RMM) | OK (corrected count used) | |
| Gift 36-39 | Rycon is in both the "12 other sites" and the "10 other contractors" | scorecard peers list includes Rycon, A F Alber, Plescia, MYCON | soften | "I also looked at 10 other contractors doing similar work (a few were in the first group too)" or drop "other" from the second group |
| Gift 40 | "Small: one shared header change, one short page, and a check on phones" | brief | OK | |
| Gift 44-46 | Careers is a short paragraph at the bottom of Contact; ads I could find have expired | crawl; presence-and-buyers:36-38 (Indeed, Tallo expired) | OK | |
| Gift 50-52 | Example roles Service Technician, Carpenter, Superintendent | presence-and-buyers:36-38 (expired ads) | OK | |
| Gift 54-56 | 7 of 12 sites link a Careers page; of 10 contractors 9 link from homepage, 7 in main menu | competitors.md:102 (7 confirmed, 2 unclear); scorecard correction (9 of 10 / 7 of 10) | OK | |
| Gift 56-58 | Indeed: 20 screening questions lose about 40% (their own data) | hiring.md:49 | OK | |
| Gift 57-58 | NJ and MD ask for a pay range for work there; HR would know | hiring.md table | OK | Softened to defer to HR, good |
| Gift 64-66 | Titles like "Home - NMBOC"; Lighthouse SEO 92; missing descriptions the one thing flagged; 7 of 10 contractors have them | lighthouse.md (92 on 4 pages, meta-description only SEO failure); scorecard 7 of 10 | OK | |
| Gift 66-68 | Most photos no alt text, all Gallery photos | crawl: 243 of 254 empty, gallery 184 of 184 | OK | |
| Gift 72-73 | Example title; Yoast already installed | google-titles.md; Yoast comment is in page markup | OK | Only plugin named, as the brief allows |
| Gift 85-86 | Gallery about 51 MB; logo over 13,000 px shown at about 480 | lighthouse 51.4 MB (HEAD sum 52.4 MB); `width="13607"`; 480 px is from the audit, not the markup (laptop-factcheck) | OK | "shows at roughly 480 pixels" if wanting to hedge |
| Gift 86-87 | Desktop pages "about 1.5 to 3 seconds" | LCP desktop 1.5 / 3.2 / 3.1 / 2.7 s | OK | |
| Gift 87-89 | Gallery and Contact about 18 s on slow-phone setting, one test per page | LCP 17.8 s and 18.0 s | OK | |
| Gift 89-90 | "A free accessibility check showed no visible outline ... image links with no name" | focus outline is from the kit checker, link names from Lighthouse | OK (generic) | "a couple of free accessibility checks" is more exact |
| Gift 90, 97 | Can't be pinched larger on many phones | viewport `user-scalable=0`; iPhones ignore it | OK | |
| Gift 95-96 | Gallery loads 184 images for 93 photos | crawl, laptop-factcheck | OK | |
| Gift 106-110 | Questions | brief | OK | |
| Gift whole | Tone: humble, business casual, no "at a glance", no timing column, close with questions and thanks; four ideas in the brief's order; form as a later step; headings do not start with "The" | read in full | OK | "When something breaks" (35) and "When Google lists" (64) are plain conjunctions, not the timing "When" the owner objected to. Length is 115 lines against the 100-110 target; fine |
| Gift whole | Nothing about path checks, certificate logs, connect.nmboc.com, Wordfence, Smush, WP Mail SMTP, stock photo, security, versions, the crawl, checker counts | grep of the file for these terms: none | OK | "Check what the site already uses for images" (95) is neutral |
| PROPOSAL 3-4 | "re-evaluated by four planners and the strategist: `docs/review/reevaluation.md`" | internal process | fix | "Draft v6, 2026-11-25. Working document by Alex Mishtuk, based on public information only." |
| PROPOSAL 3-8 | Evidence file list names `site-crawl`; points to private notes | brief asks for the private-notes pointer | soften | Keep the GAMEPLAN pointer; replace the file list with "Evidence: docs/research/" and drop "site-crawl" and `laptop-factcheck` |
| PROPOSAL 12-13 | Clean modern site, real photos, logo wall, 13-month warranty | home | OK | |
| PROPOSAL 15-17 | "homepage only offers 'Request a Consultation'"; "11 of 12 pages have no button" | home HTML (Call button in hero); Contact has a resume mailto button | fix | "the homepage's main button is 'Request a Consultation'. The phone is on the home hero and, with service@, in every footer, but not at the top, and 11 of 12 pages have no call or request button." |
| PROPOSAL 18-22 | Little proof for procurement; hiring hidden; search basics missing; live `/sample-page/` | crawl | OK | |
| PROPOSAL 22 | "a few outside listings show older details" | only GlobalSpec's street is plausibly older; Siteline year and Warminster are "different", and Warminster is valid for 18974 (red team) | soften | "a few outside listings differ from the site" (or drop) |
| PROPOSAL 23-25 | Mobile performance 60-69; Gallery 51 MB, about 18 s; Contact about 18 s; one lab run per page | lighthouse.md | OK | |
| PROPOSAL 24-25 | "Two copies of a 3 MB logo (home and About)" | net2: 3,090,922 B and 2,929,017 B, two different files (factcheck-v5) | soften | "two 3 MB logo files (home and About)" |
| PROPOSAL 25 | 3.2 MB PNG in gallery | 3,183,597 B | OK | |
| PROPOSAL 26-29 | 8 of 10 zoom, 7 of 10 Careers in main menu (9 of 10 from homepage), 7 of 10 meta descriptions, 4 of 10 24/7 | scorecard correction note, factcheck-v5 | OK (all four corrected counts) | |
| PROPOSAL 28-29 | DMARC reject, 8 of 10 peers weaker | scorecard (4 none, 4 quarantine) | OK on the number | Comes from DNS lookups on 10 peer domains; harmless but not needed in a showable page. See row for 48-51 |
| PROPOSAL 29, 44 | "few competitors state a warranty period (one says '100% guaranteed')" | competitors.md:115: 0 of 12; correction note: 0 of 10 state a period, RMM says "100% guaranteed" | soften | "none of the 22 sites I studied states a warranty period (one says '100% guaranteed')" (this is what the data says; "few" implies some do) |
| PROPOSAL 31-32 | Free of licence costs; agency time is the real cost | wordpress-howto; paid items are labeled optional in the Costs table | OK | |
| PROPOSAL 34-38 | Order of work and rank numbers | reevaluation rank column (1,2,3,4,5,6,7,8,9,10,11, 15-18 and 22, 19, 20, 21, 23) | OK | Matches, including the gated rows |
| PROPOSAL 43 | 8+ of 12 competitors use a logo wall | competitors.md:114 | OK | |
| PROPOSAL 46 | "a contact form (not test-submitted, by rule)" | rule 2 | soften | "a contact form (not tested)". "By rule" points to an internal rulebook |
| PROPOSAL 46-47 | "sensible redirects from old URLs" | `site-audit.md:56`: guessed unlinked paths | fix | Delete the phrase; keep "a real 404 status" (one mistyped address, which any visitor can do) |
| PROPOSAL 48-49 | "WP Engine (its Cloudflare-based network); WordPress 7.1.5, Divi 4.27.9, Ninja Forms 3.16.1 with no known issues" | security.md:15, 70-74; Ninja Forms 3.16.2 is current | fix | Delete the sentence, or "Hosting on WP Engine; the site software looks well maintained." Never "no known issues" |
| PROPOSAL 50-51 | "DMARC p=reject with strict alignment, SPF -all, Microsoft 365 DKIM on" | security.md (DNS lookups incl. DKIM selector names) | soften | Keep only "Email protection is strong (DMARC at reject); most peers are weaker." The rest is in-person material (GAMEPLAN item 3) |
| PROPOSAL 57-65 | Section 1 rows 1, 5, 9; Rycon only; 4 of 10 peers have a separate request path | competitors.md; scorecard B (Rycon, T&J, Chain Store, Retail Fix It) | OK | Matches the gift (Rycon split, a few partial) |
| PROPOSAL 60 | "24/7 emergency is promised only on /capabilities/" | home HTML has no 24/7; capabilities has one | OK | |
| PROPOSAL 60 | Effort "2-4 hours" for the header, page, 404 and footer band | Costs table says 3-6 hrs; crawl said 1-3 | fix | Use "3-6 hours" in both places |
| PROPOSAL 60, 67-71, 77, 84, 85, 91, 153 | Internal codes (G5, G7, S2, P1, N-C2, N-R2, N-W2, X5, N-W3, H3, A3, F5, G2/C2/G4, N-W1/N-C1) | reevaluation IDs | fix | Remove the codes; keep the plain text before each |
| PROPOSAL 61 | "Several named clients appear to use ServiceChannel (likely, from public job ads)" | client-platforms.md:13-16 (Burlington and Ulta job ads, TJX postings; Ross is a logo wall) | OK | Red-team wording applied; gated on NMBOC confirming |
| PROPOSAL 65 | Ninja Forms Plus $59.40 first year | wordpress-howto:63 | OK | |
| PROPOSAL 67-71 | Gates before a form; strict email policy can reject form mail | brief; DNS facts | OK | Remove the codes (see above) |
| PROPOSAL 77 | Past ads offered $25+/hr, 401(k) match, dental; NJ (10+), MD (all), NY, DE from 2027-09-26; PA has none | presence-and-buyers:36; hiring.md:11-17 | soften | "PA has no such law yet (bills pending)" |
| PROPOSAL 77 | Free form has no resume upload (needs Plus) | wordpress-howto:63 | OK | |
| PROPOSAL 79 | At least 7 of 12 link a careers page | competitors.md:102 | OK | |
| PROPOSAL 84 | Meta descriptions, sample page, 4 archives noindex, favicon | crawl; 4 pages in sitemap | OK | |
| PROPOSAL 85 | 29 of 34 home images and all 184 gallery images no alt; TJ Maxx logo labeled "Club Champion Logo" | crawl finding 6 | OK | |
| PROPOSAL 86 | Contact: no hours, no directions link, form needs JavaScript | crawl, site-audit:102 | OK | |
| PROPOSAL 91 | Logo 13,607 px, about 3 MB, shown at about 480 px (two copies) | audit; two files | soften | "(two files)" |
| PROPOSAL 92 | "Check the image tool already on the site before adding one"; "$9.99 month ... ~500 images" | wordpress-howto:56-58 (price is ShortPixel's unlimited month, tool not named) | soften | "Check whether the site already has an image tool before adding one" (do not assert one exists); price is fine |
| PROPOSAL 93 | Gallery 184 images (93 unique), about 51 MB, cause unknown | crawl, lighthouse | OK | |
| PROPOSAL 96-105 | Lighthouse table and "13 MB saved by modern formats on the Gallery" | lighthouse.md (all cells and weights match; savings 13.4 MB) | OK | |
| PROPOSAL 110, 162, 168 | "24 px tap targets" listed as a site-wide cause | crawl: 2 of 12 pages (home card links, contact email links); Lighthouse `target-size` passes | soften | "24 px tap targets on the home and Contact pages" and drop it from the "site-wide causes" list on line 162 |
| PROPOSAL 110 | Zoom blocked (iPhones already allow zoom); fades under reduced motion | lighthouse, crawl; factcheck-v5 | OK | |
| PROPOSAL 111 | Paragraph inside an H2 on /why-nmboc/ | crawl | OK | |
| PROPOSAL 115-121 | Proof rows (case studies, industries, vendor docs, stats, capability statement) | crawl persona gaps | OK | Never post W-9 or COI: good |
| PROPOSAL 123 | "A few hosting notes are best shared in person with whoever runs it." | reevaluation line 156 (prescribed) | OK | Reads as a hint that there is more; acceptable, but do not add detail |
| PROPOSAL 130-138 | $100-250/hr (Freshy Sites); bundles 6-9, 3-6, 8-14, 3-5 hrs and dollar ranges; "about a day and a half with tests" | planner-company.md:11-21; planner-builder.md:160 | OK | Arithmetic checks (hours x $100-250). The builder's day and a half (about 12 hrs) is a little above the 6-9 hrs row; both are labeled estimates |
| PROPOSAL 140-147 | Free routes and paid options | wordpress-howto | OK | "WP Engine's Page Speed Boost" (147) is a host product, not a plugin detection |
| PROPOSAL 149 | Divi 4 supported to at least February 2027; Divi 5 launched 2026-02-26 | wordpress-howto:89-90 | OK | |
| PROPOSAL 159-163 | "kit's own checker (`tools/check-site.mjs --live` ...) all 12 pages" and `site-crawl.md` | crawl | soften | "A free automated check of all 12 public pages (2026-11-25) points to a few site-wide causes"; drop the tool path and the crawl file name |
| PROPOSAL 165 | Passes: contrast, one h1, no console errors, real photos | crawl "Passes on all 12" | OK | "real photos" is right for the 33 project photos but the crawl also notes one stock-named image; write "project photos" so nothing contradicts hard rule 7 |
| PROPOSAL 167 | Fails: focus ring 12 of 12, fades 6 of 12, no meta description, zoom blocked | check-site-all counts | OK | |
| PROPOSAL 172-183 | Phases; Phase 1 about a day and a half | reevaluation | OK | |
| PROPOSAL 186-188 | Rycon service division, A F Alber (Bucks County, stats bar, testimonials), Lessen | competitors.md | OK | |
| PROPOSAL 190-195 | Considered and left out ($118.80 schema, public response times, leader photos) | wordpress-howto:71; reevaluation | OK | No criticism of the founder or agency |
| PROPOSAL whole | Nothing names the 2026-11-24 path checks (users endpoint, xmlrpc, readme, wp-login), certificate logs, connect.nmboc.com, Wordfence, Smush, WP Mail SMTP or the stock photo | grep of the file: none | OK | Only Divi Booster (a suggestion, not detected) and Yoast/Ninja Forms (visible in markup) are named |
| PROPOSAL whole | Does not read as a security review once the version sentence and the DKIM detail are cut | read in full | soften | Remaining security-flavored lines: 28-29 and 50-51 (DMARC), 69-70 (mail test), 123 (hosting notes); all brief-prescribed except the DMARC detail |
| PROPOSAL whole | Red-team corrections: no "no path to service"; Ivyland/Warminster not called a conflict; 4 of 10 peers with a separate request path; ServiceChannel "likely, from public job ads" | grep: wording at 15, 22, 61, 64 | OK | All four applied (and none of 1991, Ivyland vs Warminster, street names) |
| Gift vs PROPOSAL | Consistency of numbers and claims | cross-read | OK | 51 MB, 18 s, 184/93, 7 of 12, 4 of 10, 9 of 10 / 7 of 10, 7 of 10 descriptions, order of ideas, form gated, no platform named in the gift. Differences are only the ones listed above (gift line 17; the "button" wording on PROPOSAL 17) |

## Gift line 3 check (item 5)

"from the public website, before I started. I haven't logged in to or changed anything."

- **No login:** the only login-adjacent request was a plain GET of `/wp-login.php` (200) in the 2026-11-24 audit; no credentials, no POST. `security.md` says login and xmlrpc were not touched in the later review.
- **No change:** no form submitted (audit: "no form submits"; Contact form never tested), nothing edited.
- **Before I started:** all work is dated 2026-11-24 and 2026-11-25; start is 2026-11-30. True as long as nothing new is fetched for the note after that date. HANDOFF next-up item 4 (fetcher re-check before P2) would be after the start, so a note refreshed from it must drop "before I started".
- **"public website":** accurate for every claim in the gift. The research also used DNS, peer sites and job boards, but none of that is in the gift.
- **Do not widen it.** The server logs hold more than ordinary page views: the 2026-11-24 path checks (users, xmlrpc, readme, wp-login), about 30 requests in 5 minutes on 2026-11-25, 144 image HEADs that drew 31 Cloudflare 429s, and headless Chrome runs of Lighthouse and the kit checker. The sentence claims only "no login, no change", which stays true; "ordinary browsing" would not.
- **HANDOFF gap (not a gift fix):** the HANDOFF log records the crawl, the checker and rule 9a, but not the 2026-11-24 path checks or the certificate-log lookups. Adding one line there would let the owner see what his sentence does and does not cover.

## Notes

- Peer counts used in both files are the corrected ones (4 of 10, 7 of 10 menu, 8 of 10 zoom). The table in `peer-scorecard.md` still shows the old numbers under the correction note; the note says to use the corrected ones, and both files do.
- Length: gift 115 lines (target 100-110), PROPOSAL 195 (target about 170). Not a fact issue.
- Still open from earlier checks and not in these two files: `site-crawl.md` says 3.19 MB for the PNG (3.18 MB exact) and 52.37 MB for the Gallery; both documents here use "3.2 MB" and "51 MB", which are fine.
