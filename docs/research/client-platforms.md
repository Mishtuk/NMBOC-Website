# Client platforms and service-path research

Date 2026-11-25. Method: WebSearch and WebFetch only (read-only, public pages, no forms, no logins). Search tools return summaries, so anything resting on a snippet is marked UNVERIFIED. Builds on `presence-and-buyers.md` and `competitors.md`; ServiceChannel onboarding basics, generic prequal lists and the 12 competitors are not repeated.

Blocked or empty: kimcorealty.com (403 on fetch; used search snippet), two ServiceChannel PDFs (binary, no text), ServiceChannel wiki KPI page (empty), ifmaworld.com (redirected to another domain, skipped). rfmaonline.com was not surfaced by search.

## Part 1: Which platform each client uses

Plain finding: almost nothing about NMBOC's clients is stated publicly by the clients themselves. The best evidence is job postings, where a facilities role lists the system it runs. Treat every row below as a lead for the owner to confirm at work, not a fact to print on the site.

| Client | Platform / middleman | Prequal | Source URL | Confidence |
|---|---|---|---|---|
| Burlington | ServiceChannel. A "Facilities Systems Analyst" posting says the role supports the ServiceChannel platform and manages user permissions for stores, DCs and territories | Not found | https://thinkbeyondthelabel.dejobs.org/burlington-nj/facilities-system-analyst-i/3B22EAFF5DD7466E8722C226D2C956F7/job ; https://corporate-burlingtonstores.icims.com/jobs/229548/territory-facilities-specialist/job | Medium-high (snippet, UNVERIFIED for current status) |
| Ross | ServiceChannel. Ross ("Dress for Less") appears in ServiceChannel's customer logos | Not found | https://servicechannel.com/retail-industry/ | Medium-high (logo wall, fetched) |
| TJX (TJ Maxx, Marshalls, HomeGoods) | ServiceChannel likely: TJX postings list it for field engineering and facilities admin. Supervisors "coordinate with local contractors" | Not found | https://www.themuse.com/jobs/thetjxcompaniesinc/field-engineering-specialist ; https://www.themuse.com/jobs/thetjxcompaniesinc/corporate-facilities-administration-manager | Medium (snippet, UNVERIFIED) |
| Ulta | ServiceChannel named in a "Facilities & Fixtures Specialist" posting as a CMMS example | Not found | https://www.careerbuilder.com/job-details/facilities-fixtures-specialist-bolingbrook-il--87940c56-c52a-4bf5-8504-940d03108e0d | Low-medium (snippet, one posting) |
| Five Below | Unnamed "work order system". Specialist "manages day to day work order activity ... on time and within budget" | Not found | https://jobright.ai/jobs/info/6744f00e02f14ae4d75f6c8b | Low (platform not named) |
| Starbucks | None named. Facilities posting wants experience managing vendors and a supplier network. Starbucks is a listed client of two small maintenance firms (see Part 3) | Not found | https://www.tealhq.com/job/facilities-services-manager_7ea1acb30760f1894f3646b2d202819313b75 | Low |
| Petco | None named. Store set-up roles review repair estimates (so quotes get checked) | Not found | https://www.careerbuilder.com/job-details/store-set-up-coordinator-schenectady-ny--9cc5b8b8-a3c3-4a12-9720-cc8abbe6a54f | Low |
| Michaels, Harbor Freight, Chipotle, Verizon, Advance Auto Parts, Hallmark, CAVA | Nothing public found in three search rounds | Not found | n/a | None |
| Kimco | In-house vendor process. Insurance limits "set by service type and contract terms" and told to the vendor at application; vendor line (833) 800-4343. No third-party COI tracker named | Insurance by service type, communicated on application | https://www.kimcorealty.com/vendor-opportunities (403 on fetch, snippet only) | Medium for the process, UNVERIFIED |
| Federal Realty | Property managers collect vendor COIs themselves; a merchant handbook requires a roof access agreement plus a compliant COI before roof access. Says an independent third party checks vendor contract compliance | COI plus roof access agreement per job | https://issuu.com/rocketpop/docs/2024-07-19-fr_tenanthandbook_vagateway | Medium (snippet) |
| Paramount Realty | Nothing found | Not found | n/a | None |

Reading the table:
- Two of the retailers (Burlington, Ross) are on ServiceChannel with decent evidence, TJX and Ulta probably. That matches the site's logo list better than it matches Corrigo. No client was tied to Corrigo, Fexa, ServiceNow, Verisae or a middleman such as Vixxo or Cushman. Corrigo is the usual second platform in the industry (JLL says 6,000+ retail teams, 94,000+ jobs a year, vendor marketing: https://engage.jll.com/corrigo-retail), so "ServiceChannel, Corrigo and others" is the safe wording.
- No client page names ISNetworld, Avetta, Highwire, myCOI, Jones or TrustLayer. Do not mention any of them on the site. Landlords handle COIs directly (Kimco, Federal Realty), so a downloadable COI and clear insurance wording help most there.
- Fixxbook and Provider Search on ServiceChannel are how a provider gets found: buyers search by trade and region, see Speed, Quality, Price and Engagement scores, and profiles list trades, county-level coverage, licenses, insurance and hours (https://servicechannel.com/learning-channel/get-discovered-in-provider-search/). ServiceChannel marketing says complete profiles get 10x more invitations (UNVERIFIED claim, https://servicechannel.com/products/provider-search/). The same page admits new providers with no history in crowded trades are rarely seen.
- Owner to confirm at work (do not call anyone): which platform each client uses, and who at NMBOC keeps the ServiceChannel profile current.

## Part 2: What multi-site facility managers want from a contractor

Almost all of this is platform or vendor material. Marked (V) where vendor marketing. No independent RFMA or BOMA survey was found.

- Scoring on the platform itself. ServiceChannel scores providers on four things, Speed, Quality, Engagement and Price, and needs about 10 work orders before it scores a provider (https://servicechannel.com/learning-channel/performance-scores). Its KPI definitions (from a search summary, UNVERIFIED): check-in compliance counts only if there is both a check-in and a check-out and at least 10 minutes on site; first-time completion means one check-in and one check-out on the same day, 24 hours allowed for overnight jobs; on-time arrival is measured against the schedule created at dispatch (https://servicechannel.atlassian.net/wiki/x/roAKJ).
- Response tiers in the platform's KPI (UNVERIFIED snippet): priority ETA up to 8 hours means respond in 1 hour; 8 to 24 hours, respond in 4; 24 to 48 hours, respond in 8. The "2/4/24 hour" idea is common but the exact tiers are set per client, so NMBOC should not publish fixed tiers (https://servicechannel.atlassian.net/wiki/spaces/SCU/pages/575078956/Scorecard+Repair+KPIs+-+Repair+KPIs+Tab).
- Check-in and check-out. ServiceChannel allows IVR phone check-in, the provider mobile app, or API (https://developer.servicechannel.com/guides/checkin/about-check-in-out). CorrigoPro has its own check-in, check-out, NTE, SLA and work verification steps, and says payment happens outside Corrigo (https://help.corrigopro.com/). One G2 reviewer says mobile check-in failures can hurt a provider's score even when the work was done (anecdote, https://g2.com/products/servicechannel/reviews).
- NTE (not to exceed) limits and proposals are normal: the FM sets a cap, the provider asks for a proposal before going over (https://servicechannel.com/retail-industry/ names NTE as a cost-control tool, no numbers).
- Trade depth and self-performing techs beat subcontracted specialty trades, because subcontracting adds dispatch lag and lowers first-call fix (V: https://www.vixxo.com/facilities-management-news/choosing-the-right-retail-fm-partner-why-trade-depth-beats-scale). No first-time-fix or response benchmarks are given there.
- Retail managers say price matters but is not always the decider, and that knowing the retail environment helps (search summary of an IFMA/FacilitiesNet interview, UNVERIFIED: https://www.cleanlink.com/cp/article/Interview-David-Brady-IFMA--4536). Photo documentation is wanted for diagnosis (landscape association panel, adjacent trade: https://blog.landscapeprofessionals.org/peer-group-investigates-what-facility-managers-really-want/).
- References from multi-site operators of similar size, confirming response times under peak demand, are what scorecards ask for (https://irp.cdn-website.com/fd7da6f9/files/uploaded/HVAC+RFP+Vendor+Partnership+Scorecard+Aug+2026.pdf, previously cited).

RFMA and memberships:
- RFMA (Retail and Restaurant Facility Management Association) runs a large annual conference with hundreds of exhibitors, 357 reported for 2025 (third party count, https://exhibitorsdata.com/product/rfma-exhibitor-list/). Its supplier membership tiers and directory could not be confirmed from search; check rfma.org by hand.
- Peers do show it. T&J Companies shows an "RFMA Member" badge, a partner logo and a footer profile link (https://www.tandjcompanies.com/). Chain Store Maintenance says it takes part in RFMA and lists TRP, Connex and others (https://www.chainstore.com/).
- Recommendation: mention a membership only if NMBOC actually holds it, with a small badge in the footer or credentials block, not a hero claim. If NMBOC is not a member, say nothing; do not imply it. Ask the owner.

## Part 3: Smaller peers that serve the same brands

Sizes are the companies' own words; none was verified. All fetched 2026-11-25.

| # | Site | Service request path | Platforms named | Area | Response time | Vendor/COI | Case studies |
|---|---|---|---|---|---|---|---|
| 1 | T&J Companies, https://www.tandjcompanies.com/retail-facility-maintenance | "Request Service" in nav, goes to contact page; phone everywhere; 60+ technicians | ServiceChannel, Corrigo, ServiceNow, Ekotrack, Fixxbook, ConnexFM, RFMA | 9 Northeast states, text list | None given, "24/7" | None | 1 ServiceChannel case study, 4 role-titled quotes. Logos: CVS, Starbucks, Chipotle, Target |
| 2 | Chain Store Maintenance, https://www.chainstore.com/ | "Request Service" nav page, a "H.E.L.P. is on the way" button, repair@ email; "live employee, not an answering service" | None named, RFMA | USA, Canada, Puerto Rico | None, "24/7/365" | Contractor qualification text, no COI page | None. Logos: Walgreens, Starbucks, TJ Maxx, Target |
| 3 | Gallant, https://egallant.com/services/facilities-maintenance/retail-facility-maintenance/ | Consultation form plus phone; "a coordinator stays with the request" | "Leading platforms," none named | Every region, no map | Emergency arrival 4 hours or less, 1 to 2 hours on site | None | 6, with numbers (Whole Foods 133 stores, 2,480 calls in 2024) |
| 4 | Retail Fix It, https://www.retailfixit.com/top-facilities-management-company-in-pennsylvania/ | Own web portal login, "submit 24/7" | Own "RFI Web Portal" | PA cities listed as text, plus nationwide | None | "Service Provider Sign Up", "licensed, insured, vetted" | None |
| 5 | Retail Maintenance Specialists, https://retailmsc.com/ | Contact form and phone | None | "Nationwide network" | None | "Join Our Network of Contractors" | None; one Foot Locker quote. Logos: Foot Locker, Saks, Starbucks |
| 6 | Retail Maintenance Management, https://www.rmmservices.com/ | Phone and "Request a Quote" | None | "Across the country" | None | "Contractor Opportunities" page | None |
| 7 | James J. Kenney, https://jjkenney.com/ | "Contact us", no form shown | None | 5 Gulf states, text | "Rapid", no figure | Proof of insurance "upon request" | None |
| 8 | Greystone Construction, https://www.greystoneconstruction.com/markets/new-jersey.html | Phone and contact page | None | NJ towns listed | None | "Trade Partners" page | "Success Stories" section. Mostly industrial, weak match |

Pattern: nobody shows a real COI or vendor onboarding page for clients, nobody shows a map, and only Gallant puts a number on response. Platform names appear on one site (T&J). That is a gap NMBOC can fill with true, specific statements.

Two to borrow from:
1. T&J Companies (Part 3 row 1). Borrow: a "Platforms we work in" strip (ServiceChannel, Corrigo, others NMBOC really uses), an "RFMA Member" style credential badge only if true, a Service Areas link in the main nav, role-titled testimonials (title only, no names without consent), and one platform-specific case study. Do not copy its "Request Service" button that lands on a general contact page; NMBOC's form is better.
2. Gallant (row 3). Borrow: a stated number ("Emergency arrival 4 hours or less" style) only if NMBOC can honestly keep it, plus the promise "a coordinator stays with your request until the store is back to normal", which fits the Service Coordinator role, and one case study with real counts (stores, service calls). Add Chain Store Maintenance's line "you reach a person, never an answering service" if true.

## Part 4: How a contractor website is used during selection

Evidence is thin; no study of contractor-website use by facility managers was found.
- Selection starts in the platform and with peers, not the website. Buyers search by trade and region and look at numeric scores, then send an invitation (V: https://servicechannel.com/learning-channel/get-discovered-in-provider-search/). Providers with no platform history are rarely seen there. So the website mostly confirms, after a name is already in front of someone.
- What buyers check once they have a name (search summaries, UNVERIFIED): size and history, success stories, similar clients, references from multi-site operators, local presence, safety record, response time (https://facilitiesnet.com/outsourcing/article.aspx?id=18809 and the scorecard in Part 2). Inference, not sourced: the first thing a skim looks for is "do you cover my states, do you do my brand's work, who do I call at 2 a.m."
- Directories do part of this checking for them (Blue Book, Levelset, Siteline; see `presence-and-buyers.md`), which is why mismatched facts hurt.
- Vendor guides repeat the same list: verified credentials, coverage, after-hours support, a single point of contact (V: Vixxo, KBS, OxMaint in `presence-and-buyers.md`).

## What this changes in the gift

Website ideas, idea 1 (Request Service and 24/7 Emergency):
- Add one line under the button: "Already have a work order? We work in ServiceChannel, Corrigo and client portals. Include your number and we'll match it." Only after the owner confirms the platforms, with ServiceChannel the one to lead with (Burlington, Ross, likely TJX).
- Add a promise only if it is true: "A person answers, not an answering service" and "a coordinator stays with your request until it is closed." These are the two peer lines (Chain Store Maintenance, Gallant) that help most and cost nothing.
- Do not publish response-time tiers as fixed numbers: clients set them per contract (ServiceChannel ties response to priority). Offer "tell us the priority your work order shows" instead, with the form's urgency choices left as a team decision.
- Note that a lot of NMBOC's inbound service will already come through client platforms, so the form is mainly a fallback and for calls from stores that do not use one. Say so in the pitch so it does not read as replacing ServiceChannel.

Website ideas, idea 5 (details big clients look for):
- Add "Platforms and onboarding" to the paperwork list: say NMBOC is already set up on the client platforms it uses, and give a short COI request path (an email, no upload, no login). Landlords (Kimco, Federal Realty) collect COIs themselves, so a ready COI and a roof-access or site-access note speak to them.
- Add a "Where we work" page as text by state with a line on national work, since no peer has a real map. Keep it to what NMBOC truly covers.
- Add a small "Memberships" line only for ones NMBOC holds (RFMA, ABC, AGC, IFMA). Ask the owner; none are shown on the site today.
- Add role-titled quotes and one case study with real counts, with client permission, copying T&J's and Gallant's format.
- Do not name ISNetworld, Avetta, myCOI or similar: no client was tied to them.
- Also suggest a periodic check that the ServiceChannel provider profile (trades, county coverage, license, insurance, hours) is complete, since that is how many buyers find providers.

`docs/pitch/request-service-form.md`:
- Question 13: change to "Work order or PO number (ServiceChannel, Corrigo, other)" and add a platform dropdown (ServiceChannel, Corrigo, Other, None), so dispatch knows whether to check in there.
- Add an optional "Not-to-exceed amount on the work order, if you know it" field, since NTE and proposals are normal.
- Add "Priority shown on your work order" beside the urgency question.
- Keep the photos question; photos before and after are what peers and platforms ask for. Mention that photos can be added later by reply.
- In "Questions for the service team", add: which platforms do we check in on, and do we ever get calls for a work order that was never entered in a platform?
