# Fact-check of gift v6 and the docs/pitch/ drafts (changed lines only)

Date: 2026-11-25. Not committed. Only this file was written. Read: CONTEXT.md, `docs/review/writer-pass-2.md`, `git diff -- docs/pitch/`, `docs/research/wordpress-howto.md` (W), `client-platforms.md` (C), `hiring.md` (H), `competitors.md`, `lighthouse.md`, `site-audit.md`, and `docs/review/laptop-factcheck.md` (F). No live-site re-fetch (changed lines are about sources in docs/research/, not new site facts).

Verdict: **NEEDS FIXES** (3 fix, 7 soften; everything else OK). Line numbers are for the files as they stand now.

Checks that passed across all changed lines:
- No specific client is tied to a platform anywhere in docs/pitch/. ServiceChannel and Corrigo appear only as generic examples ("such as ...") or as bracketed "team to confirm" choices. No ISNetworld, Avetta or similar.
- No fixed response time is promised in the gift or drafts. The hour table is gone; "no response times are promised on the form"; the confirmation message is left to the team.
- Tone: no "at a glance", no "whenever", no timing demands; the "when" uses left are situations ("When something breaks"). Nothing blames the agency ("theme has no setting", "gallery add-on doesn't list a setting" are about the tools). Effort estimates ("about ten minutes", "a couple of hours", "a few hours in all") are sizes, not deadlines.
- Dollar figures trace to W: Ninja Forms Plus $59.40 / $99 (about $60 / about $100), ShortPixel $9.99, Imagify Growth $2.99-$3.59 (about $3), ShortPixel 100 credits, Imagify 20 MB, 2 MB max.
- 7 of 12 Careers links, Rycon 1 full plus partial, Indeed 20 questions about 40% (labeled their own data), NJ/MD/NY laws and dates all match competitors.md and H.

## Findings (changed or added lines)

| File:line | Claim | Source | Verdict | Suggested wording |
|---|---|---|---|---|
| website-ideas.md:80-83; speed-and-access-checklist.md:11 | "free plans ... only cover a few hundred images a month" and "our roughly 500 existing images" / "(about 500 images)" | W: ShortPixel free 100 credits/month, Imagify free 20 MB (about 200 images). "~500" appears in W's summary table with no source; the library size cannot be seen from public pages (only 93 gallery photos are counted). | **fix** | Gift: "The free plans of the common ones (ShortPixel, Imagify) only cover about 100 to 200 images a month, so the first pass over our existing photo library (probably a few hundred images) could use one low-cost month (about $10) or EWWW ...". Checklist: "(roughly 500 images, an estimate: count them in the Media Library first)". |
| website-ideas.md:89-90; speed-and-access-checklist.md:63-66 | Image-only links to name: "the logo and the four service-card images on the homepage" / "logo and four service cards take about 15 minutes" | lighthouse.md:36: link-name fails on home = 3 links (the logo link and two image-only links to /capabilities/). kit-standards says "logo, card images". "Four" is not in any source. | **fix** | "Give the image-only links a name (the logo and the image-only links on the homepage cards)." Checklist: "The logo and the homepage card images (Lighthouse flagged three links on the homepage) take about 15 minutes." |
| website-ideas.md:40-41; request-service-form.md:52-53 | Ninja Forms does "the form, the email to the service team and the 'we got it' reply for free" | W:65: auto-reply "not named as a feature", second Email action to the merge tag is the usual method, **unverified**. Form and email actions are free (W:62). | **fix** (free claim stronger than source) | Gift: "It can do the form and the email to the service team for free, and the 'we got it' reply is usually a second email of the same kind." Form file: "covers the questions, the email to the service team and spam protection for free; the 'we got it' reply is usually a second email action (to test)." |
| website-ideas.md:41-42; request-service-form.md:53-54 | Paid add-on "about $60 the first year and about $100 a year after" | W: Plus plan $59.40 / $99, list prices seen 2026-11-25. We do not know whether the site already has a paid plan. | soften | Add "if the site's plan doesn't already include it" and "(list prices today)". |
| website-ideas.md:113-114 | "Pennsylvania has no such rule" | H table: "No law found; bills pending (HB 2321 in committee)", from secondary sources. Careers-template says "no such law yet". | soften | "...New York require a pay range in job posts for jobs there, and I didn't find a Pennsylvania rule (HR can confirm what applies to us)." |
| careers-template.md:6-7 | Delaware starts 2027-09-26 "for employers over 25" | H: date from Duane Morris/Cooley (secondary); threshold "25 or 26+, sources differ", unclear if DE staff only. | soften | "Delaware starts in September 2027 for larger employers (reported as over 25 employees)." |
| careers-template.md:46-48 | Form is "about 8 fields without the last one" | H change 7 says the form is "9 to 10" fields and to cut to about 8. The table has 9 rows, but row 1 is three fields (name, phone, email), so 10 inputs without the last row. | soften | "About 8 questions without the last one (10 boxes to fill in) ..." or drop one question (for example City or ZIP). |
| website-ideas.md:160 | "our profile on the client work-order platforms" | C:28: profiles exist on ServiceChannel Provider Search; whether NMBOC has one is an open owner question (CONTEXT open questions). | soften | "...The same goes for our profile on any client work-order platform we're on (trades, coverage, licenses, insurance, hours)." |
| big-clients-template.md:27 (unchanged line, next to new text) | "we'll send it the same business day **[confirm]**" | C:36: do not publish fixed tiers. This is a response promise, though bracketed. | soften | "Request our onboarding packet and we'll send it **[confirm how quickly]**." |
| website-ideas.md:86 | Fonts "takes a small font plugin" | W:36,38: alternatives (upload .ttf/.otf with Divi's uploader); plugins unconfirmed on Divi 4.27.9. | soften (low) | "This usually takes a small font plugin or a font upload." |
| website-ideas.md:84-85; checklist:20-28 | Gallery add-on "doesn't list a setting" for scrolling load; 184 tags for 93 photos | W:47-49 (only "Fix Lazy Loading Images"; 184 cause unverified) | OK | none (hedged "may need", "find why") |
| website-ideas.md:32-35, 38 | Platforms "many national chains use, such as ServiceChannel or Corrigo"; "a lot of service work probably already arrives through those client platforms" | C:26, 83 (Corrigo second platform in industry; inference, hedged with "probably"). No client named. | OK | none |
| website-ideas.md:29-30, 46-48, 51 | Priority on work order; Rycon wording; "a couple of hours to build" | C:82; competitors.md:99; W summary 1-2 h plus 15 min | OK | none |
| website-ideas.md:71, 79, 96 | "most screen sizes"; "about ten minutes"; "a few small pieces" | F soften; W summary (10 min); W contradictions 2-3 | OK | none |
| website-ideas.md:87-88 | Zoom needs snippet or free plugin; focus outline is one change | W:27-31 and contradiction 5 | OK | none |
| website-ideas.md:101, 106-107, 111-114, 116 | Expired-ads wording; low and high; 7 of 12; Indeed 40%; NJ, MD, NY; "a few hours" | F soften; H changes 1-2; competitors.md:102; H:49 (vendor data labeled); W summary 2-4 h | OK (except the PA line above) | none |
| website-ideas.md:144-147, 153-156, 158-159 | "How we respond" without times; platforms and memberships on the paperwork list; COI by form or email; job-title quotes; "appear to show" | C:81-91, F | OK | none |
| website-ideas.md:172, 176-178 | New platform question; close without timing | C:29; F tone fix | OK | none |
| request-service-form.md:27-33, 38, 45, 68, 71 | Urgency choices with no times; 9b priority; photo needs paid add-on; platform choice marked team to confirm; NTE; next-steps wording; "sort easily" | C:94-98; W:63 | OK | none |
| request-service-form.md:55-57 | Free version: two forms each with its own recipient, or one form with a choice field | W:66 (two forms). A choice field alone does not route to a second person. | OK (note) | Optional: "or one form with a choice field that shows in the subject line". |
| careers-template.md:4-8, 25-28, 49-51, 57-58, 62 | Corrected law paragraph; one range per role and location; Plain-English proof; Indeed 40%; no pay history (Philadelphia, Pittsburgh); floor and ceiling; Overtime line; named benefits | H changes 1-7 and table (NJ 10+, MD all, NY 4+, PA none found) | OK (except Delaware and field count above) | none |
| careers-template.md:22 | "Paid training and certifications" kept in the careers "Why work here" list | H:52: no evidence it matters; it is under "[confirm each]" | OK | none (bracketed) |
| careers-template.md:80-89 | Google section: same low and high, end date on every post, directApply only without login, still supported 2026, WP Job Manager or hand-written | H:35-43; W:77-79 | OK (note) | Optional: add "WP Job Manager has no pay field by default, so the pay line may need a small custom field" (W:78). |
| big-clients-template.md:13-19, 28, 31-33, 48-50, 61-62, 69-72 | Response lines bracketed; platforms "team to confirm"; COI by email, no upload or login; landlords collect COIs; Memberships only if held; job-title quotes; questions | C:86-91, 21-22 | OK | Optional: "some landlords collect COIs themselves" (Kimco and Federal Realty evidence is snippet-level, and they are not named, which is right). |
| google-titles.md:12, 19-21 | Why NMBOC description matches the live headings; confirm founding year before using | F (live page headings); F soften | OK, applied. Description is about 139 characters, under 155. | none |
| speed-and-access-checklist.md:11-19 | ShortPixel 100 credits (about 5 months), Imagify 20 MB (about 3 months), $9.99, about $3, EWWW free local, Polish not on Free, Page Speed Boost paid and caveats | W:53-58 | OK (500 figure flagged above) | none |
| speed-and-access-checklist.md:35-45 | 18 styles cut by hand; Divi Performance options do not self-host; font plugins unconfirmed on 4.27.9; .ttf/.otf only | W:34-38; site-audit.md:3 (Divi 4.27.9) | OK | none |
| speed-and-access-checklist.md:48-69 | Zoom steps, 10 minutes; focus CSS, 3:1 contrast; "Divi Accessibility" closed 2020 | W:27-31, 40-44. `#e8662c` is about 3.3:1 on white (computed), so the 3:1 note holds on a white page. | OK | none |
| speed-and-access-checklist.md:29 | "its photos are a large share of its 3.1 MB" | F soften | OK, applied | none |
| README.md:8 | Checklist row now lists "link names" instead of "reduced motion" | minor-notes.md:15 still carries reduced motion, matching PROPOSAL:145 | OK | none |

## Fact-check items applied (laptop-factcheck.md items that concern docs/pitch/)

| laptop-factcheck item | Applied? |
|---|---|
| Gift:3-4 "only been here a few weeks" -> "still fairly new" | yes (website-ideas.md:4) |
| Gift:40-42 Rycon only -> "a few others have a partial version" | yes (:47-48) |
| Gift:65-66 "every screen size" -> "most screen sizes" | yes (:71) |
| Gift:90-91 expired ads wording | yes (:101) |
| Gift:101 "7 of the 12" | yes (:111) |
| Gift:144-146 "appear to show" | yes (:158-159) |
| Gift:159-162 close without "whenever it works for you" | yes (:177) |
| google-titles:42 Why NMBOC description from live headings | yes (:12) |
| google-titles:43 confirm founding year | yes (:20-21) |
| speed-checklist:216 "its photos" | yes (:29) |
| Reduced-motion item vs PROPOSAL minor-notes | yes (removed from checklist and README; minor-notes keeps it) |
| "24 MB+" wording in the checklist | yes (no longer present in docs/pitch/) |

Fact-check items applied: **12 of 12**. Not counted: the "about 1.5 to 3 seconds" and "about 480 pixels" lines, which F marked fine or with an optional word swap (unchanged, hedged with "about"); the PROPOSAL.md items and the D6 timing ruling, which are outside docs/pitch/ and were deliberately left (README:5 still says "weeks 2-4 (D6)", which is internal and not in the gift).

## For the writer, in order

1. Replace the "500 images" and "a few hundred a month" numbers (gift:80-83, checklist:11).
2. Replace "four service-card images" (gift:89-90, checklist:63-66).
3. Soften the free "we got it" reply (gift:40-41, form file:52-53).
4. Soften the rest of the "soften" rows above.
After these, the gift and drafts should be READY; the PDF still needs a rebuild afterward.
