# Laptop fact-check of the gift, PROPOSAL.md and docs/pitch/

Date: 2026-11-25. Not committed. No files other than this one were changed.

## Method

- Read CONTEXT.md, website-ideas.md, PROPOSAL.md, every file in docs/pitch/, and docs/research/ (site-audit, lighthouse, competitors, presence-and-buyers, kit-standards-comparison).
- Fetched the 8 pages, /sitemap_index.xml, /page-sitemap.xml and /robots.txt read-only with curl (browser User-Agent). Saved under downloads/research/live-1125/ (gitignored).
- Counted img tags, alt values and loading attributes with a script. Sent HEAD requests (curl -sI) for the anniversary logo and for all 93 unique Gallery image URLs.
- Lighthouse numbers were not re-run; they are taken from docs/research/lighthouse.md (2026-11-24).
- Limits: keyboard focus outline, hero clipping on phones and the kit checker's 28 problems cannot be seen with curl, so they rest on the earlier runs.

## Findings

Gift = docs/pitch/website-ideas.md. Line numbers are for the files as they stand now.

| File:line | Claim | Live/evidence result | Verdict | Suggested wording |
|---|---|---|---|---|
| Gift:3-4 | "I've only been here a few weeks" | Planned start is Mon 2026-11-30. If the note goes out on day one this is untrue. README says weeks 2-4, CONTEXT says possibly day one. | fix | "I'm still fairly new here, so I may be missing context." |
| Gift:6-7 | Clear logo wall and 13-month warranty up front | Home has "13-month warranty protection on qualifying projects" and the logo wall. | OK | none |
| Gift:20-22 | 24/7 emergency is on Capabilities, not the homepage | "24/7 emergency response" appears only on /capabilities/ (0 hits on / and /contact/). | OK | none |
| Gift:21-22 | Main number in header; homepage button is "Request a Consultation" | Header menu shows no phone text in my extract, but the phone is on the page 888-340-6900 and the button text matches. Audit says header CTA phone. | OK | none |
| Gift:37 | Site already has Ninja Forms | Ninja Forms markup on /contact/ (nf-form, ninja-forms). | OK | none |
| Gift:40-42 | 12 other sites; only Rycon has separate Service Request and Urgent Emergency forms | competitors.md: 12 sites; 1 full (Rycon), 3 partial (CoolSys, Vixxo, Lessen). | soften | "Of the 12 other sites I looked at, Rycon has separate 'Service Request' and 'Urgent Emergency' forms (a few others have a partial version)." |
| Gift:49-51 | Four pages tested, 90+ is good, desktop about 1.5 to 3 s | Desktop LCP 1.5 / 3.2 / 3.1 / 2.7 s. | soften | "about 1.5 to 3 seconds" is fine; "about 1.5 to 3.2" is exact. |
| Gift:53-58 | Scores 69/60/62/69; times 7/18/18/11 s | Match lighthouse.md (69, 60, 62, 69; LCP 6.8, 17.8, 18.0, 10.7). Not re-run today. | OK | none |
| Gift:61 | Gallery downloads about 51 MB | Lighthouse 51.4 MB. My HEAD sum of all 93 unique files today: 52.4 MB (so the 24.5 MB in the audit was only 51 of 93 files). | OK | none |
| Gift:61-62 | Logo over 13,000 px wide, about 3 MB, shows about 480 px | Live: width 13607, 3,090,922 bytes, HTTP 200. The 480 px display size is not in the markup (CSS sets 100% of its column); audit figure only. | OK (480 px unverified) | "shows at roughly 480 pixels wide" |
| Gift:62 | 18 font styles from Google on every page | Live request: Open Sans 12 styles + DM Sans 6 = 18, from fonts.googleapis.com. | OK | none |
| Gift:66-69 | No visible focus outline; some image links unnamed; pinch-zoom off | Zoom: viewport still `maximum-scale=1.0, user-scalable=0` on all 8 pages. Link names: Lighthouse link-name failures (home 3). Focus ring: from kit checker, not re-seen. | OK | none |
| Gift:65-66 | "Layout held up well at every screen size" | Kit checker: no overflow 320-1600 px. But lighthouse.md says phone captures showed hero text clipped (probably a capture artifact, unverified). | soften | "held up well in my checks at most screen sizes" |
| Gift:76 | 184 images for 93 photos | Live: 184 img tags, 93 unique src, 182 eager and 1 lazy. | OK | none |
| Gift:108-110 | No meta description; titles like "Home - NMBOC"; Lighthouse SEO 92 | Live: 0 meta descriptions on all 8 pages; titles "Home - NMBOC", "Capabilities - NMBOC" etc. Yoast 28.8 present. | OK | none |
| Gift:110-111 | Most photos no alt, including all Gallery photos | Live empty alt: home 29/34, capabilities 2/5, industries 8/9, why 6/6, about 2/3, gallery 184/184, contact 2/3. | OK | none |
| Gift:90-91 | "Our old job ads on job boards have expired, so there is no current list" | Evidence: Indeed and Tallo ads found were expired; "no live postings found" (presence-and-buyers). Says "our" and states it as fact. | soften | "The job-board ads I could find have expired, so I couldn't find a current list of open roles." |
| Gift:101 | Most of the 12 sites link to a Careers page | 7 confirmed, 2 ambiguous (competitors.md). 7 of 12 is "more than half". | soften | "7 of the 12 other sites I looked at link to a Careers page." |
| Gift:101-102 | NJ and MD require pay ranges | site-requirements.md: NJ in force 2025-06-01 (10+ employees), MD in force; hedged "HR can confirm". | OK | none |
| Gift:144-146 | Outside listings show a different founding year or address | Siteline 1991; Blue Book and Levelset Warminster; GlobalSpec 48 Vincent Circle. Blue Book and Levelset pages were blocked, detail from search snippets. | OK (soften slightly) | "some outside listings appear to show..." |
| Gift:159-162 | Close | "whenever it works for you" is the only timing word. See tone notes. | fix (tone) | "I'm happy to talk through any of them." |
| PROPOSAL:5 | Gift is website-ideas.md | Correct. | OK | none |
| PROPOSAL:21-22 | Lighthouse 60-69; Gallery 51 MB; ~18 s; Contact ~18 s; 3 MB logo | Matches lighthouse.md and live HEAD. | OK | none |
| PROPOSAL:24-25 | "About a third are minutes-long fixes" | Fix list has about 10 of 24 rated minutes. Roughly right, no source. | soften | "Many are minutes-long fixes." |
| PROPOSAL:31 | None of 12 competitors make a warranty claim | competitors.md feature table: 0 of 12. | OK | none |
| PROPOSAL:32 | "a working contact form" | We never submitted it (hard rule), so "working" is not tested. Form is present. | soften | "a contact form" |
| PROPOSAL:44 | 1 of 12 splits routine and emergency | Matches (Rycon full; 3 partial). | OK | none |
| PROPOSAL:64 | At least 7 of 12 link careers | Matches. | OK | none |
| PROPOSAL:82 | "Gallery: 184 images ... 24 MB+" | Stale: 24.5 MB was a 51-file sample. Full 93 files = 52.4 MB today, Lighthouse 51.4 MB. Also contradicts PROPOSAL:21 and :89 (51 MB). | fix | "184 images (93 unique) all load at once, about 51 MB" |
| PROPOSAL:116, 122-127 | Kit checker 28 problems | Matches kit-standards-comparison.md line 8. Not re-run. | OK | none |
| PROPOSAL:126-127 vs speed checklist | PROPOSAL says reduced-motion fades stay in minor-notes | speed-and-access-checklist.md still has a reduced-motion item and the gift does not mention it. | fix | Either say "checklist also covers reduced motion" or remove the item from the checklist. |
| PROPOSAL:148 vs CONTEXT:38,44 | Hand over in weeks 2-4 vs "nothing shown before the 60-day review" vs "possibly day one" | Owner's later instruction (CONTEXT:44) allows day one; D6 covers it. CONTEXT:38 is older. | fix (consistency) | Add one line to PROPOSAL:148 noting CONTEXT:44 supersedes 38. |
| Pitch README:5 | "5/5 jury" | Cannot check here; not a site fact. | OK | none |
| google-titles:42 | Why NMBOC description: "Executive-level project leadership, multi-site construction management, value engineering..." | Live page says "Executive-Level Communication", "Value Engineering Expertise", "13-Month Warranty Protection". "Project leadership" and "multi-site construction management" are not headings there. The notes claim "every claim comes from the site's own pages". | fix | "Executive-level communication, value engineering and a 13-month warranty on qualifying projects, for national retail and commercial work." |
| google-titles:43 vs gift:144-146 | About title "25 Years" and "Since 2001" | Gift tells them to check the founding year against listings (1991), while the drafts hard-code 2001. Site itself says 2001, so it matches the site. | soften | Add to the notes: "confirm the founding year before using". |
| google-titles:45 | Contact line says "or service" | Already flagged in its own notes. | OK | none |
| google-titles lengths | Titles under 60, descriptions under 155 | Measured: titles 32-53, descriptions 106-147. | OK | none |
| request-service-form, careers-template, big-clients-template | Brackets for unknowns; NJ/MD/DE pay rules; states PA/NJ/MD/DE | States come from an expired public Indeed ad and are marked [confirm]. Delaware 2027 matches site-requirements. Example ref "SR-20261130-4K7Q" carries a date a few days from now; harmless. | OK | none |
| speed-and-access-checklist:222 | Open Sans 12 styles, DM Sans 6 | Confirmed live. | OK | none |
| speed-and-access-checklist:216 | Contact header photo is a large share of 3.1 MB | Not measured by me; lighthouse.md shows 1.8 MB image savings. | soften | "a large share" is fine; or "its photos" |
| logo-alt-text | tjmax-1.jpg labelled "Club Champion Logo"; hallmark labelled | Live: two "Club Champion Logo" alts (one is the TJ Maxx file), Hallmark alt present, 29 empty alts. | OK | none |
| minor-notes:21 | 888-242-6100 unlabeled; directories say fax | Live: still on /contact/ unlabeled. Fax claim is from directories (earlier site said "Fax"). | OK | none |
| minor-notes:25 | /sample-page/ live and in sitemap | Live: 200 and listed in page-sitemap.xml. | OK | none |

Count: 24 OK (some with caveats), 9 soften, 6 fix. Live-site changes since 2026-11-24: none.

## Changed on the live site since 2026-11-24

Nothing found. Every number I could re-check matches the audit: viewport, titles, zero meta descriptions, alt counts per page, 184 gallery tags, 93 unique files, logo 3,090,922 bytes, 18 font styles, phone numbers, /sample-page/ in sitemap, no Careers in the menu, no LinkedIn link. Page dateModified values are all June to mid-August 2026 (home 2026-08-17), so the agency has not edited since. Only difference: the Gallery total is now measured on all 93 files (52.4 MB), which settles the 51 MB vs 24.5 MB question in favour of 51 MB.

Numbers that disagree between files:
- 24.5 MB (site-audit.md, PROPOSAL:82, speed checklist wording "24 MB+") is a 51-file sample. The 51 MB figure is right for the whole page.
- Careers links: 7 confirmed (+2 ambiguous). Gift says "most", PROPOSAL says "at least 7". Use "7 of 12".
- Competitor count 12 is consistent everywhere.
- The audit said gallery images are "all eager"; live is 182 eager, 1 lazy (a header logo). Immaterial.

## Tone notes (owner's instructions, CONTEXT.md lines 48-58)

- No "at a glance" anywhere. "When" used as a timing instruction: only gift:161 "whenever it works for you" (reads as setting timing). The other "when" uses ("When something breaks", "When Google lists") describe situations and are fine.
- Gift:3-4 "only been here a few weeks" is a factual risk, see table.
- Gift lines 53-58 table is Lighthouse data, not a timeline; keep, but it is the only table and could read as formal.
- Gift:73 "Resize the anniversary logo (a few minutes)" and gift:124 "a few minutes per page" are effort estimates, not deadlines. They are fine but could be called "quick".
- No wording blames the agency. Gift:98 and PROPOSAL "Credit the agency" line are fine. Pitch checklist says "for the agency or whoever maintains the site", neutral. Site-audit.md uses "copy error" and "typo"; keep those out of anything handed over.
- Gift:144-146 naming Blue Book and Siteline as having wrong data is gentle enough; "appear to show" is safer.
- The gift ends with thanks and questions, as asked.
