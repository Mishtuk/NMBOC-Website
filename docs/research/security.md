# Security and privacy review of nmboc.com (passive)

Date: 2026-11-25. Researcher: Sonnet. Private repo, not for the printed gift.

**Method:** passive only, ordinary public browsing. About 30 requests to www.nmboc.com in 5 minutes (GETs to linked pages, robots.txt, sitemaps, /feed/, /wp-json/ index, /.well-known/security.txt; 4 header-only HEAD checks of redirects), 1 per second or slower, normal browser User-Agent. Plus about 8 TLS handshakes, DNS over HTTPS, RDAP, certificate transparency (listed names only, never requested), and public vulnerability pages. No unlinked paths, no logins, no forms, no scanners, no third-party scan services. Raw files: `downloads/research/sec/` (gitignored). Blocked: crt.sh (502 three times; used Certspotter's CT list instead), Wordfence Intelligence pages (empty to our fetcher; used Patchstack and wordpress.org). Anything marked "inferred" is a guess from public signals, not a test.

## Summary: top 5

1. **Medium: no HSTS, and the bare address bounces through plain http.** `https://nmboc.com/` redirects to `http://www.nmboc.com/` first, then to https. Free fix at the host, minutes.
2. **Medium: email is well set up on paper, so the remaining invoice-fraud risk is lookalike domains and inbox controls.** DMARC is already `p=reject`. The lookalikes nmboc.net, .org and .co do not exist in DNS, so anyone can register them. Inbox settings (MFA, forwarding rules) cannot be seen from outside.
3. **Low: Yoast SEO 28.8 is one release behind a security fix.** 28.9 (2026-11-18) stops private page content leaking through a REST endpoint. Update takes minutes.
4. **Low: analytics load before any notice, and there is no privacy policy, terms or accessibility statement.** The contact form and the resume mailbox collect personal data.
5. **Low (needs a quick check): `connect.nmboc.com` points at what looks like an office internet address.** Someone at NMBOC should confirm what it is and that it is patched and uses MFA.

Good news: TLS 1.2/1.3 only, valid certificate, DMARC reject with strict alignment, SPF hard fail, Microsoft 365 DKIM on, WordPress core 7.1.5 (current), Divi 4.27.9 (latest Divi 4), Ninja Forms 3.16.1 with no known issue, no mixed content, no cookies except Cloudflare's.

## Findings

| # | Sev | Finding | Business reason | Fix (stack) | Effort | Cost |
|---|---|---|---|---|---|---|
| 1 | Med | No HSTS; apex https goes to http www first | A visitor on hotel or store wifi could be handed a fake page in that one http hop | Change the apex redirect target to https; add HSTS (WP Engine, see below) | Minutes to 1 hr | $0 |
| 2 | Med | Lookalike domains unregistered; inbox side unseen | Invoice fraud usually comes from a lookalike domain or a hijacked mailbox, not from spoofing nmboc.com (that is blocked) | Register nmboc.net/.org/.co; in Microsoft 365 check MFA for all, external-sender tag, auto-forward block, anti-impersonation | 1-2 hrs | About $10-20 per domain per year (estimate); Defender for Office 365 P1 about $2 per user per month if not already in their plan (estimate, 47 users is about $94) |
| 3 | Low | Yoast 28.8, fixed in 28.9 | Private or draft page text could be read by anyone; site seems to have only 7 public pages (inferred) | Update the plugin in WordPress | Minutes | $0 |
| 4 | Low | GA4 loads before consent; no privacy policy, terms or accessibility statement | Procurement questionnaires ask for a privacy policy; resumes and forms hold personal data | Add short policy and statement pages, a one-line form notice, consent banner or Consent Mode | Hours | $0 to about $10 per month for a banner plugin (estimate) |
| 5 | Low | `connect.nmboc.com` A record 50.73.203.81 (inferred office or device address, no reverse name) | An unknown public service is a possible way in | Ask whoever manages IT what it is; if it is a VPN or camera, confirm updates and MFA | 30 min | $0 |
| 6 | Low | No CAA, no DNSSEC, only a transfer lock at the registrar | A hijacked domain or DNS account would give an attacker the company's email too | Turn on DNSSEC in Cloudflare and add the DS at the registrar; add CAA; 2FA on both accounts; ask the registrar for an update/delete lock | 1 hr | $0 |
| 7 | Low | No MTA-STS or TLS-RPT | Mail to NMBOC could be downgraded to unencrypted on a bad network path (rare) | Publish MTA-STS (testing mode first) and TLS-RPT; 3 DNS records plus a small policy file | 1-2 hrs | $0 to a few dollars per month for hosted MTA-STS (estimate) |
| 8 | Low | Mail senders: SendGrid in SPF, SMTP2GO on `link.nmboc.com`, no DKIM found at s1/s2 | With strict DMARC, a sender that is not DKIM-signed as nmboc.com is rejected (form notices, newsletters) | Check the dmarcian reports for failures; sign each sender with its own nmboc.com DKIM | 1 hr | $0 |
| 9 | Low | Security headers absent (nosniff only on /wp-json/) | Clickjacking and sniffing protections are free to add | Host-level rules: `X-Content-Type-Options`, `Referrer-Policy`, frame protection; CSP later | 1 hr | $0 |
| 10 | Info | /wp-login.php public; Wordfence appears installed (inferred from its REST namespace) | Normal for WordPress; brute force is the usual attempt | Confirm Wordfence 2FA for every admin; optional host rule | 30 min | $0 |
| 11 | Info | Plugin list readable at /wp-json/ (WP Engine cache and sign-on, Wordfence Login Security, WP Mail SMTP, Smush, Redirection, Duplicate Post, hub-connector, Ninja Forms, Yoast, Divi Pixel) | Lets someone check versions; common to all WordPress sites | Optional: limit the index to logged-in users with a small plugin or host rule | 30 min | $0 |
| 12 | Info | Plain-text addresses sales@, service@ and employment@ (mailto on every page) | Scrapers feed spam and fake-vendor mail to these inboxes | The Request Service form and careers form already proposed; keep Microsoft's spam filter on | Hours (with the form work) | $0 |
| 13 | Info | Two third-party resources, no SRI: Google Fonts CSS and gtag.js | SRI cannot apply to files that change; self-hosting fonts removes one outside dependency | Self-host fonts (already proposed) | Hours | $0 |
| 14 | Info | Stale `google._domainkey` key though mail is on Microsoft 365 | Old Google Workspace leftover (inferred); harmless unless that account still exists | Confirm no Google account sends mail, then delete the record | Minutes | $0 |

## TLS

- www.nmboc.com: TLS 1.3 (AES-256-GCM) and TLS 1.2 accepted. TLS 1.0 and 1.1 were not tested: this computer's OpenSSL 3.5 refuses to offer them, so "disabled" is unconfirmed.
- Certificate: Let's Encrypt (YE2, ECDSA P-256), valid 2026-11-15 to 2027-02-13, SAN `www.nmboc.com`; the apex has its own certificate, same dates. Chain verifies to ISRG Root X2. Auto-renewing 90-day certificates (inferred from repeated issuance in CT). Calendar the expiry once: if renewal ever fails, browsers show a full-page warning.
- OCSP stapling: none sent. Let's Encrypt retired OCSP, so this is not a problem.
- HTTP/3 advertised. The WP Engine edge (Cloudflare-powered) terminates TLS.

## Headers

- Present: `Server: cloudflare`, `X-Powered-By: WP Engine`, `Cache-Control: max-age=600`. On /wp-json/: `X-Content-Type-Options: nosniff`, `X-Robots-Tag: noindex`.
- Absent on every page: HSTS, CSP, X-Frame-Options or frame-ancestors, X-Content-Type-Options, Referrer-Policy, Permissions-Policy. The kit checklist asks for all of them (`standards/security-checklist.md`, headers section).
- Redirects: `http://nmboc.com` goes to `http://www.nmboc.com`; `http://www` goes to `https://www`; `https://nmboc.com` goes to `http://www.nmboc.com` (the downgrade). Fix: send `https://nmboc.com` straight to `https://www.nmboc.com`.
- Cookies: only Cloudflare's `__cf_bm` (HttpOnly, Secure, 30 min bot protection) on every page and `_cfuvid` on error pages. Nothing set by the site itself. GA4 cookies (`_ga`) would be set in a real browser once gtag runs (inferred, not observed with curl).
- `/.well-known/security.txt`: 404. Adding one is optional; it tells researchers whom to tell.

## DNS and email

- Mail: MX `nmboc-com.mail.protection.outlook.com` (Microsoft 365 / Exchange Online), no third-party gateway.
- SPF: `v=spf1 include:spf.protection.outlook.com include:sendgrid.net -all`. Hard fail, 3 lookups (limit 10).
- DMARC: `v=DMARC1; p=reject; rua=mailto:...@ag.dmarcian.com; adkim=s; aspf=s`. This is the strongest setting; direct spoofing of nmboc.com is blocked at receivers that honor DMARC. A dmarcian account receives the reports (someone should read them).
- DKIM: `selector1` and `selector2` CNAME to Microsoft (on). `google` has a 2048-bit key (stale, finding 14). `k1`, `default`, `s1`, `s2` empty. selector2's published key is 1024-bit (Microsoft 365 can rotate it to 2048-bit; low priority).
- No MTA-STS, TLS-RPT or BIMI records.
- Other TXT: two site-verification tokens (unknown owners), `wpe-verification=nmbocprod`.
- Subdomains from CT: `link.nmboc.com` (CNAME to `track.smtp2go.net`, an email-tracking host), `connect.nmboc.com` (A 50.73.203.81), plus a wildcard certificate `*.nmboc.com`. Resolved by DNS only, never requested.
- Nameservers: Cloudflare (`cruz` and `dom`). No CAA. DNSSEC not signed. `www` is a CNAME to `wp.wpenginepowered.com` and the apex A records (141.193.213.10 and .11) sit in WP Engine's address block (ARIN: WPENG). So the "Cloudflare" in front of the site is WP Engine's own edge, and NMBOC's Cloudflare account holds DNS only (inferred; the records are not proxied through the owner's zone).

## Domain

RDAP (Verisign): registered 2002-02-25, expires 2030-02-25, registrar Network Solutions / Domain.com (IANA 886), status `client transfer prohibited` only, last changed 2026-07-12, DNSSEC off. Founding year note: the domain dates from 2002; the site says 2001 (not a contradiction, just a data point for the 2001 vs 1991 question in site-audit.md).

## Software versions

| Item | Seen at | Source | Known issue vs this version | Action |
|---|---|---|---|---|
| WordPress core | 7.1.5 | `/feed/` generator tag | 7.1.5 is the latest stable (2026-11-18, security release) https://wordpress.org/news/category/releases/ | None; 7.2 RC3 is not final |
| Divi theme | 4.27.9 | `?ver=` | Patchstack lists issues up to 4.27.6 (fixed 4.27.7) and Divi 5.x only; 4.27.9 outside ranges. Latest Divi 4 (2026-09-18). https://patchstack.com/database/wordpress/theme/divi | None; Divi 4 gets fixes for at least 12 months from Feb 2026 (wordpress-howto.md topic 10) |
| Divi Pixel | 2.52.0 | `?ver=` | No advisory found (Patchstack slug page 404, search empty). Latest version unconfirmed | Check "update available" in WP admin |
| Yoast SEO | 28.8 | HTML comment | Unauthenticated private content disclosure, affects below 28.9, fixed in 28.9 https://patchstack.com/database/wordpress/plugin/wordpress-seo/vulnerability/wordpress-yoast-seo-plugin-28-9-unauthenticated-private-content-disclosure-vulnerability ; changelog https://wordpress.org/plugins/wordpress-seo/#developers | Update to 28.9 |
| Ninja Forms | 3.16.1 | `?ver=` | Patchstack ranges end at 3.15.5; 3.16.1 not listed. Current is 3.16.2 (2026-11-23), no security items https://patchstack.com/database/wordpress/plugin/ninja-forms | Routine update |
| jQuery / Migrate | 3.7.1 / 3.4.1 | wp-includes | No CVE against 3.7.1 found; jQuery 4.0 exists but 3.x is fine | None |
| Wordfence, WP Mail SMTP, Smush, Redirection, Duplicate Post, WPE plugins | version unknown | REST namespaces | Cannot check without versions | List versions in WP admin |

CVE-matching rule used: a plugin counts only if the shown version is in the affected range. Only Yoast is.

## Third parties and privacy

- Third parties: Google Tag Manager `gtag.js` (GA4 `G-FGM0B2M5SK`) on every page, Google Fonts CSS, Biondo Creative credit link (`rel="noopener"`). No embeds, no ad pixels, no mixed content (no `http://` resources).
- No consent banner, privacy policy, terms or accessibility statement is linked on any of the 7 pages (searched all HTML). The footer has no policy links.
- Contact form (Ninja Forms): name, email, phone, message. Built-in honeypot; no CAPTCHA or Turnstile field in the form definition (inferred from the page data). Careers use `mailto:employment@nmboc.com`, so resumes arrive as plain email.
- US law note (not legal advice): Pennsylvania has no general consent-banner rule; California and EU visitors may trigger rules depending on company size. A short policy and a banner are cheap cover.

## Exposure

- Not touched, by design: backups, `.git`, `.env`, debug logs, wp-config, user lists, xmlrpc, login. site-audit.md already recorded `/xmlrpc.php` and `/readme.html` as 403 and REST users as 401; this review did not re-test them.
- `/sample-page/` is live in the sitemap (already in site-audit.md). `/feed/` has no posts (last build 2026-08-17). `robots.txt` blocks nothing; fine.
- The `/wp-json/` index lists plugin namespaces (finding 11) but no content.

## What changed vs site-audit.md

- Apex redirect verified: `https://nmboc.com` goes to **http** www first (audit said "target not verified").
- WordPress core version found (7.1.5, current); audit said not exposed.
- Yoast 28.8 was already one release behind when the audit ran: 28.9 shipped 2026-11-18 with a security fix (the audit listed 28.8 without a note).
- Added: plugin namespaces (Wordfence, WP Mail SMTP, Smush, Redirection), email/DNS/domain/TLS review, cookie list, subdomains, form fields, privacy pages.
- Corrected: the audit's "behind Cloudflare" is WP Engine's own Cloudflare-powered edge, with NMBOC's Cloudflare used for DNS only (inferred).
- Against PROPOSAL.md section 7: (a) "Cloudflare Transform Rules (free plan)" and the free Managed Challenge on wp-login may not apply, because traffic is not proxied through NMBOC's own zone; the route is WP Engine (Web Rules per wordpress-howto.md topic 9, menu names unconfirmed) or turning the proxy on. (b) Section 7 has no email item; email is the bigger risk and DMARC is already reject, so the work is lookalike domains and Microsoft 365 settings. (c) wp-login may already be covered by Wordfence. (d) Add HSTS plus the http hop fix and the Yoast update.

## For whoever runs the hosting

1. Make `https://nmboc.com` go straight to `https://www.nmboc.com`, then turn on HSTS (start with a short `max-age`, no preload).
2. Add `X-Content-Type-Options: nosniff`, a Referrer-Policy and frame protection at WP Engine (or Cloudflare if the proxy is switched on). Leave CSP for later, since Divi and Google Fonts need care.
3. Update Yoast SEO to 28.9 and Ninja Forms to 3.16.2; note every plugin's version in one list.
4. In Microsoft 365: MFA for everyone, block auto-forwarding to outside addresses, show an "external sender" tag, review anti-phishing impersonation for the owner and accounting names.
5. Register nmboc.net, nmboc.org and nmboc.co (and any near-spellings the owner likes) so nobody else can.
6. Read the DMARC reports; make sure SendGrid and SMTP2GO mail is signed with nmboc.com DKIM.
7. Turn on DNSSEC and a CAA record in Cloudflare; ask the registrar for update and delete locks; confirm 2FA on the registrar, Cloudflare, WP Engine and Microsoft admin accounts.
8. Find out what `connect.nmboc.com` is and confirm it is updated and uses MFA.
9. Add short privacy, terms and accessibility pages, a form notice, and a consent choice for analytics.
10. Optional: a `security.txt`, MTA-STS, and removing the stale Google DKIM record.
