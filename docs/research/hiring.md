# Hiring research: pay-range laws, Google for Jobs, what trades applicants respond to, local pay

Date: 2026-11-25. Method: read-only public web research (state labor department pages first, Google's own docs, BLS data pulled from the public BLS API, then law-firm and vendor summaries labeled as secondary). Nothing was submitted, no logins, no contact. Raw BLS output sits in `downloads/research/` (gitignored). This is information, not legal advice: **HR or a lawyer should confirm** anything below before a job is posted.

## 1. Pay-range laws that could touch an NMBOC posting

NMBOC is a ~47-employee PA employer. Most laws below are triggered by where the work is done or where applicants are recruited, not where the company sits, so a "travel to NJ, MD, DE" ad can be covered even though the office is in PA.

| Place | In force | Employer size | What the posting must show | Internal promotions |
|---|---|---|---|---|
| Pennsylvania (state) | No law found. Bills pending (HB 2321 in committee as of 2026-03-26; others) | n/a | Nothing required today | n/a |
| Philadelphia, Pittsburgh | No posting-range ordinance found. Both ban asking salary history | n/a | Nothing required for ranges | n/a |
| New Jersey | 2025-06-01 | 10+ employees over 20+ weeks, doing business, employing or taking applications in NJ | Hourly or salary range with a floor and a ceiling ("up to $35" or "$70,000 and up" does not count), general benefits description, other pay (bonus, commission) | Yes: reasonable efforts to tell current employees in the department; exemptions for experience-based or emergency promotions |
| Maryland | 2024-10-01 | All employers | Min and max pay in good faith, general benefits, other compensation (overtime, bonus). One range per position and location | Internal postings covered; a promotion that is never posted needs no notice |
| Delaware | 2027-09-26 (not yet) | More than 25 employees (whether this counts only DE staff is unclear) | Pay range, general benefits and other compensation | Internal and external postings covered |
| New York State | In force since 2023 (exact date not on the DOL page) | 4+ employees | Good-faith min and max pay, job description, commission-based disclosure | Promotions and transfers covered |
| New York City | In force since 2022-11-01 | 4+ employees, one working in NYC (a 2022 factsheet; verify current threshold) | Good-faith min and max, no open-ended ranges | Promotions and transfers covered |

Maryland's own FAQ gives the case closest to NMBOC: a Pennsylvania company advertising for Maryland-based workers is covered; only occasional Maryland work (a meeting) is not. NJ's guidance says an out-of-state employer is covered if it takes NJ applications or does business in NJ, and a nationwide ad must comply. Penalties are small but real: NJ up to $300 first, $600 after, and one opening on many sites counts once; Maryland starts with a compliance order, then up to $300 per affected person.

Other places a nationwide or travel ad could reach (secondary summaries; confirm each):
- Newer and easy to miss: **Virginia** (2026-07-01, no size threshold, range only, internal postings too), **Connecticut** (2026-10-01, all employers, range plus benefits description, covers out-of-state workers who report to a CT site), **Maine** (2026-07-29, 10+ employees).
- **Colorado:** an employer with even one CO employee must show pay and benefits on any posting that could be done in CO, and "no CO applicants" wording does not avoid it. **Washington:** 15+ employees, wage scale plus benefits; the out-of-state exception is narrow. **California:** 15+ employees (Jan 2026 amendment). **Illinois:** 15+ employees, roles partly in IL or reporting to IL. **Minnesota:** 30+. **Massachusetts:** 25+ (Oct 2025). **Vermont:** 5+. **Hawaii:** 50+ (NMBOC is under it). **DC:** any employer with a DC employee.
- Practical reading: if NMBOC has no staff or sites in these places and the ad names only PA, NJ, MD, DE, the live ones are NJ and MD today, DE in Sept 2027, and NY if any NY work is advertised. A national travel ad is the one to check with HR.

Sources: NJ DOL https://www.nj.gov/labor/myworkrights/wages/pay-transparency ; MD DOL https://labor.maryland.gov/labor/wages/esswagerangefaq.shtml ; NY DOL https://www.dol.ny.gov/pay-transparency ; NYC CCHR factsheet https://www.nyc.gov/assets/cchr/downloads/pdf/publications/Salary-Transparency-Factsheet.pdf ; Delaware (Duane Morris, secondary) https://www.duanemorris.com/alerts/delaware_enacts_new_pay_transparency_law_to_go_into_effect_september_2027_1025.html ; VA, ME, CT, DE comparison (Cooley, secondary) https://www.cooley.com/news/insight/2026/2026-07-06-show-me-the-money-or-the-wage-range-new-state-pay-transparency-laws ; state-by-state table (SixFifty, secondary) https://www.sixfifty.com/resource-library/pay-transparency-laws-by-state/ ; Colorado (SHRM, Gibson Dunn) https://www.gibsondunn.com/colorado-department-of-labor-and-employment-takes-hard-line-on-remote-jobs-that-exclude-colorado-applicants/ ; Washington (L&I policy ES.E.1) https://lni.wa.gov/workers-rights/_docs/ES.E.2.pdf ; PA bills (Bloomberg Law, secondary) https://news.bloomberglaw.com/states-of-play/state-job-ad-bills-shift-from-pay-ranges-to-ghost-jobs-ai-use ; Philadelphia salary history https://www.shrm.org/topics-tools/employment-law-compliance/philadelphia-employers-cant-ask-salary-history

Gaps: the PA bill status came from secondary sources (check palegis.us); NYC's current threshold and NJ's final rules (N.J.A.C. 12:74, still proposed on the NJ page) were not confirmed; DE/PA/NY/CA/WA out-of-state details beyond the above were not checked on official pages. Colorado's DOL pages returned 403 (blocked, skipped).

### Is the careers-template wording accurate?
Mostly, but thin. "New Jersey and Maryland require a range, and Delaware will from 2027" is right but: (a) NJ has a 10-employee floor (NMBOC is over it); (b) NJ and MD also require a **benefits description** and other pay (overtime), not only the range; (c) the range must have a floor and a ceiling, so past wording like "from $25.00/hr" (their old Indeed carpenter ad) and "salary based on experience" (Tallo ad) would not pass NJ or MD; (d) Delaware's date is 2027-09-26 and it covers internal postings; (e) NY (4+ employees) is missing; (f) it should say the rule follows the work location, not the office.

## 2. Google for Jobs and JobPosting markup (2026)

Still supported. Google's JobPosting doc is live, and the 2025 clean-up (Book Actions, Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing) did not touch it. I found no 2025-26 JobPosting-specific change. Sources: https://developers.google.com/search/docs/appearance/structured-data/job-posting ; https://developers.google.com/search/blog/2025/06/simplifying-search-results

- **Required:** title, description, datePosted, hiringOrganization, jobLocation.
- **Recommended:** baseSalary, validThrough, employmentType, directApply, identifier, jobLocationType, applicantLocationRequirements.
- **baseSalary:** the employer's real figure, not an estimate; use minValue and maxValue for a range; unitText is case-sensitive (HOUR, YEAR). It must also be visible on the page.
- **directApply:** true only if the applicant can apply without extra clicks, logins or multi-step forms. Google says visible effects are still in development.
- **TELECOMMUTE:** only for 100% remote jobs, with applicantLocationRequirements; not relevant to field technicians.
- **Common mistakes (from the doc):** markup on a listing or search page (single-job pages only); pay in markup but not on the page; job code, city or pay stuffed into the title; description under a login; description that is just the title; fake or filled jobs left up.
- **Expired jobs:** set validThrough to a past date, or return 404 or 410, or remove the markup, then tell Google (Indexing API for faster recrawl, plus an accurate sitemap). Leaving filled jobs live can bring a manual action.
- Use the Rich Results Test to check each page. Description allows only p, ul, li tags.

## 3. What trades and maintenance applicants respond to

- **Short application.** Appcast study of 500,000 viewers (SHRM, 2016, old but the most cited): cutting to 5 minutes or less raised completion by up to 365%; completion fell almost half at 50+ questions versus 25 or fewer. https://www.shrm.org/topics-tools/news/technology/study-job-seekers-abandon-online-job-applications
- **Fewer screening questions.** Indeed (its own article): forms with 20 screener questions lose 40% of candidates; AT&T halved questions and cut drop-off 55% (company example, no study cited). "Five minutes or less" is Indeed's advice, not a measured threshold. https://www.indeed.com/lead/job-seekers-abandoning-application-what-to-do
- **Mobile.** Kelton (via SHRM): 86% of active candidates start a job search on a smartphone. That is search, not finishing an application; no mobile-specific completion data found.
- **Pay and stability first.** ZipRecruiter research: trade workers stay for pay (74%), stability (46%), benefits (46%). https://www.ziprecruiter-research.org/economic-insights-research/unclogging-the-pipeline-why-arent-more-workers-flocking-to-lucrative-trade-jobs . TrueBlue/PeopleReady survey (vendor): paid training or apprenticeship 31%, higher pay 30%, stability 21% for people drawn to trades. https://skilled.peopleready.com/?p=28330
- **Gap:** no data source found on company van, tools, per diem, schedule or OT specifically. Treat those as sensible but unproven; they cost nothing to state and answer the first questions a tech asks.
- The common competitor pattern in live postings is a pay band, take-home truck or stipend, and a standard benefits list (one example, location not checked: "up to $36/hr + company truck + rotating 4-day weeks"). https://www.simplyhired.com/job/4VLHQz-AM7Rd1gDE0CJCKWPdxbB4_AV-9B3AtBT8pSCyN_i_o0Erzg

## 4. Realistic pay, Philadelphia metro (includes Bucks County)

BLS OEWS, May 2025 data, Philadelphia-Camden-Wilmington metro, hourly dollars (pulled from the BLS public API, series OEUM0037980000000<SOC><datatype>; mean-wage cross-check against the BLS release https://www.bls.gov/regions/mid-atlantic/news-release/2026/occupationalemploymentandwages_philadelphia_20260710.htm ; the group means there are installation/maintenance/repair $31.67 and construction/extraction $34.78).

| Occupation (SOC) | 10th pct | Median | Mean | 75th pct |
|---|---|---|---|---|
| Maintenance and repair workers, general (49-9071) | 17.56 | 24.14 | 26.27 | 30.24 |
| Carpenters (47-2031) | 21.97 | 29.70 | 31.70 | 36.83 |
| HVAC and refrigeration mechanics (49-9021) | 21.88 | 31.05 | 33.38 | 37.99 |
| Electricians (47-2111) | 22.59 | 35.86 | 39.29 | 50.11 |
| Plumbers etc. (47-2152) | 23.27 | 35.99 | 40.22 | 49.89 |
| Construction laborers (47-2061) | 18.46 | 26.50 | 28.34 | 34.37 |
| First-line supervisors, construction (47-1011) | 30.11 | 46.08 | 47.80 | 58.29 |
| Construction managers (11-9021) | 40.39 | 60.09 | 64.96 | 77.27 |

Posted ranges nearby (search snippets, not verified on the pages): Bucks County Community College Maintenance II, Newtown, from $32.53/hr (Apr 2026); a Newtown custom builder service technician $30 to $40/hr; a Bucks restoration company $20 to $40/hr; a Holicong property maintenance tech $22/hr. NMBOC's own old carpenter ad: from $25.00/hr. Sources: https://www.career.com/job/bucks/maintenance-ii/j202512210543140676836 ; https://www.careerbuilder.com/job-details/service-technician-newtown-pa--21c0ce56-0f29-4b30-b435-210a5b35ad95 ; https://www.indeed.com/job/carpenter-85ac5eb7009dd5cf

Reading: a service technician range anywhere from the mid-$20s to the mid-$30s per hour is consistent with the market; a carpenter around the BLS median ($29.70) with a spread to the 75th percentile ($36.83). **The real range must come from NMBOC (HR or the owner); these are market checks only, not recommendations to publish.**

## 5. Careers pages worth copying

Searches found few small-contractor careers pages that do everything; these are the best partial models.
- **Lee Lewis Construction (TX), https://leelewis.com/careers:** icon cards for each benefit (PTO, vehicle incentive, bonuses, health, 401(k)), a "10-year average tenure" callout, a short culture statement, filters by department, location and type with a clear empty-state message, and an accommodations contact. Copy all of that. It does not show pay ranges or a visible apply button, so do not copy those gaps.
- **Plumbing and mechanical contractor posting (SimplyHired) and MAC Construction (iHire):** headline pay band plus "take-home company truck, fuel card, rotating 4-day weeks", then a plain benefits list. Copy putting the pay, truck and schedule in the first lines. https://www.ihire.com/orgs/753559/
- **EMCOR Facilities Services and Continuum Services (retail maintenance, large firms):** a "Retail Maintenance Technician" posting with pay range and travel stated; useful wording model for NMBOC's exact job type. https://careers-emcorgroup.icims.com/jobs/49701/emcor-facilities-services%2c-inc./job
- Gap: no small Northeast commercial contractor page was found with all of pay, truck, travel and a two-minute mobile apply. That combination would be a differentiator.

## Changes to careers-template.md and gift idea 3

careers-template.md
1. Replace the italic note with: "Pay must be a real range with a low and a high. New Jersey (10+ employees) and Maryland (all employers) already require the range plus a general description of benefits and other pay such as overtime; New York (4+) does if any work is there; Delaware starts 2027-09-26 for employers over 25. The rule follows where the work is, not where the office is. HR or a lawyer should confirm. Pennsylvania has no such law yet."
2. In the job post template add "Overtime: [rate, typical hours]" and a one-line "Benefits" requirement that is specific (health, dental, vision, 401(k) match, PTO, holidays). Add: "Do not write 'from $25' or 'up to $35' or 'DOE'; use a floor and a ceiling."
3. Add: "Do not ask for current or past pay (Philadelphia and Pittsburgh ban it)."
4. Add to the Open roles card: "one range per role and per location."
5. Google section: add that baseSalary must use the same min and max shown on the page, set validThrough on every post, set directApply true only if the form needs no login, and return 404 or 410 (or a past validThrough) when filled; JobPosting is still supported in 2026.
6. Add a "Plain-English proof" line: show a tenure or years-in-business stat only if true, and an accommodations contact (copied from the Lee Lewis page).
7. Keep the form to about 8 fields (it is now 9 to 10); drop "How did you hear about us" or make it optional, per the screener-question data.

Gift idea 3 (website-ideas.md)
1. If it cites the laws, use the corrected sentence in change 1 and do not say "New Jersey and Maryland" alone.
2. Cite Indeed's "20 questions lose 40%" and the Appcast 5-minute finding for the short form claim, labeled as vendor data.
3. If a pay figure is quoted, use the BLS metro median (carpenters $29.70, general maintenance $24.14, HVAC $31.05, May 2025) with "market check, not a promise".
