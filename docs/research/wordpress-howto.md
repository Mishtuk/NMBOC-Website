# WordPress how-to for the nmboc.com fixes

Date 2026-11-25. Method: read-only web research of vendor docs (Elegant Themes, Divi Pixel, Yoast, Ninja Forms, WP Engine, Cloudflare, Google, wordpress.org). Nothing was tested on the live site and no one was contacted. Items marked (unverified) came from forum or third-party pages. Prices are list prices seen on 2026-11-25.

## Fix summary

| Fix | Where in this stack | Steps | Time | Cost | Source |
|---|---|---|---|---|---|
| Pinch-zoom on | Child theme or plugin (no Divi 4 toggle) | Add 8-line PHP snippet to child theme functions.php, or install free "Definitely allow mobile zooming", clear caches | 10 min | Free (Divi Booster option is paid) | https://divibooster.com/enable-mobile-pinch-zooming-in-divi |
| Focus outline CSS | Divi > Theme Options > General > Custom CSS | Paste the `:focus-visible` rule from speed-and-access-checklist.md, save | 5 min | Free | https://help.elegantthemes.com/en/articles/8357875-how-to-add-custom-css-to-divi |
| Logo alt text, image link names | Media Library alt field, or Divi module Alt field | Edit alt on logo and 4 service cards | 15 min | Free | (standard Divi/WordPress; no doc fetched) |
| Resize 13,607 px logo | Media Library, replace file | Export 1,000 px WebP/PNG, upload, swap in Divi | 10 min | Free | n/a |
| Bulk image optimization (~500 images) | Plugin | EWWW free (local) or ShortPixel/Imagify over several months | 30 min setup, hours in background | Free to about $10 | see topic 5 |
| Cut 18 font styles | Divi Performance + font plugin or child theme | Reduce styles in Divi Theme Customizer typography, then self-host with a font plugin | 30-60 min | Free | see topic 2 |
| Page title and meta description | Yoast box under each page | Fill SEO title and meta description, update | 3-5 min per page | Free | https://yoast.com/help/how-to-customize-the-sitemap-index/ |
| Delete /sample-page/ | WP Admin > Pages > Trash, then empty Trash | 2 clicks | 1 min | Free | n/a |
| Remove empty dipi_media_category sitemap | Yoast settings, or one filter | Turn off its "show in search results" if it appears; else add `wpseo_sitemap_exclude_taxonomy` filter | 5-15 min | Free | https://wordpress.org/support/?p=14385094 (forum, unverified) |
| GeneralContractor schema | Child theme code on a Yoast filter | Hook `wpseo_schema_organization`, set @type, add address, phone, sameAs | 30-60 min | Free (Premium route $118.80/yr) | https://developer.yoast.com/features/schema/api/ |
| Request Service form | Ninja Forms Core | Build form, set email action to service inbox, add Turnstile | 1-2 hours | Free without photo or routing | https://ninjaforms.com/pricing/ |
| Photo upload, emergency routing | Ninja Forms add-ons | Plus plan covers File Uploads and Conditional Logic | +15 min | $59.40 first year, $99 after | https://ninjaforms.com/pricing/ |
| Careers + JobPosting schema | WP Job Manager (free) or hand-written JSON-LD | Install, add jobs, validate in Rich Results Test | 2-4 hours | Free | https://wpjobmanager.com/document/google-job-search-integration/ |
| Security headers | WP Engine Web Rules or Cloudflare Transform Rules | Add HSTS, X-Content-Type-Options, Referrer-Policy | 15-30 min | Free | https://developers.cloudflare.com/rules/transform/ |
| Protect wp-login.php | Cloudflare custom WAF rule | Path equals /wp-login.php, action Managed Challenge | 10 min | Free | https://developers.cloudflare.com/waf/custom-rules/ |

## Notes by topic

### 1. Pinch-zoom
- Divi outputs the tag through `et_add_viewport_meta` on `wp_head`. Divi has no built-in option to allow zoom (Divi Booster guide above, tested on Divi 4).
- Supported fixes, easiest first: free plugin "Definitely allow mobile zooming" (7,000+ installs, updated Sept 2026, no settings page; Divi's original tag stays and a second one follows) https://wordpress.org/plugins/definitely-allow-mobile-zooming/ ; child theme snippet that removes `et_add_viewport_meta` and echoes a new tag with `user-scalable=yes, maximum-scale=10.0`; Divi Booster toggle (paid plugin, price not confirmed, a reseller lists $4.99).
- Lighthouse wants no `user-scalable=no` and maximum-scale of 2 or more (https://web.dev/meta-viewport). iOS 10+ already ignores the block, so the gain is mostly Android, other browsers and the audit.
- Clear the WP Engine and Cloudflare caches afterward.

### 2. Fonts and Divi performance
- Settings live at Divi > Theme Options > General > Performance (https://www.elegantthemes.com/blog/divi-resources/divi-critical-css and https://help.elegantthemes.com/en/articles/5502417-divi-dynamic-css-frontend-performance-feature).
- "Improve Google Fonts Loading" caches Google Fonts and inlines them to cut render blocking. "Limit Google Fonts Support For Legacy Browsers" shrinks the font files. Neither self-hosts the fonts, and neither reduces the number of styles.
- Divi has a native font uploader (Text module > font dropdown > Upload) but it accepts .ttf and .otf; .woff and .woff2 hit a security restriction (https://help.elegantthemes.com/en/articles/2315966-how-to-upload-custom-fonts-using-divi-font-upload-feature). Uploaded fonts can be set globally in Divi > Theme Customizer > General Settings > Typography.
- Least effort to cut 18 styles: in Customizer typography and in modules, pick one body weight and one heading weight (about 2 to 3 styles). Dynamic CSS, Critical CSS and Defer jQuery are Divi Performance toggles; turn on one at a time and recheck the Gallery and forms, since Critical CSS has broken blog grids (forum, unverified). Do not enable them alongside a caching plugin that does the same job.
- True self-hosting of the remaining Google fonts needs a free plugin such as Custom Fonts (https://wordpress.org/plugins/custom-fonts/) or Yabe Webfont (https://wordpress.org/plugins/yabe-webfont/). Neither was confirmed against Divi 4.27.9. Alternative: upload the .ttf/.otf with Divi's uploader.

### 3. Keyboard focus, link names, accessibility plugin
- Site-wide CSS: Divi > Theme Options > General > Custom CSS, or Theme Customizer > Additional CSS (the two stay in sync), or child theme style.css (https://help.elegantthemes.com/en/articles/8357875-how-to-add-custom-css-to-divi). Sources were mostly Divi 5 pages; the same boxes exist in Divi 4.
- Keep at least a 3:1 contrast focus indicator (https://dash.uga.edu/accessibility-techniques/visible-focus/).
- Link names: set the Alt text on the logo image and on each image inside a link module. This is per module, not one theme setting (contradicts website-ideas.md wording, see below).
- "Divi Accessibility" (slug accessible-divi, CampusPress) was last updated April 2020 and closed on 2020-05-12, so it is not installable: https://wordpress.org/plugins/accessible-divi/ . Do not recommend it. A GitHub copy exists (https://github.com/campuspress/divi-accessibility) but is unmaintained for WCAG 2.2.

### 4. Divi Pixel filterable gallery
- Divi Pixel docs list only a "Fix Lazy Loading Images" toggle (Grid section) for the Filterable Gallery, plus lightbox and "Image Count" per device: https://docs.divi-pixel.com/documentation/filterable-gallery/ . No documented lazy-load or load-more option for this module, and no explanation of duplicate images.
- Load-more, numbered and infinite scroll pagination exist in Divi Pixel's separate Filterable Grid module, which filters custom post types, not Media Library images (https://www.divi-pixel.com/introducing-filterable-grid/). Switching modules would be a rebuild, not a setting.
- The 184 images for 93 photos is most likely a lightbox or filter copy; only a look at the module HTML in a logged-in editor can confirm (nobody has verified).
- WordPress core adds `loading="lazy"` since 5.7 for below-the-fold images. Divi has a known lazy-load bug from 4.5.2 through at least 4.27.6; the free plugin "Lazy Load Fix for Divi" patches it and sets a threshold (https://wordpress.org/plugins/lazy-load-fix-for-divi/). A forum thread reports caching-plugin lazy load breaking this gallery.

### 5. Images, WP Engine, Cloudflare
- WP Engine "Page Speed Boost" is NitroPack, a paid add-on bought in the User Portal under Products, priced by license; no current price was published on the pages fetched (a 2025 review said about $13/year, outdated). It compresses, converts to WebP and lazy loads, but conflicts with caching plugins, EWWW/Smush lazy load and Cloudflare Rocket Loader, and Divi is not on its tested list: https://wpengine.com/support/page-speed-boost/ . Test on Staging first.
- Cloudflare Polish needs Pro, Business or Enterprise, not Free: https://developers.cloudflare.com/images/polish/
- EWWW (free): unlimited local compression plus free WebP conversion, bulk optimize, resize, lazy load. Paid: AVIF, CDN, auto-scaling. Needs PHP exec(). Version 8.9.2, 2026-11-10: https://wordpress.org/plugins/ewww-image-optimizer/
- ShortPixel free: 100 credits per month; unlimited monthly plan $9.99; one-time packs from $19.99 (https://wordpress.org/plugins/shortpixel-image-optimiser/). Each thumbnail size can count as a credit.
- Imagify free: 20 MB per month (about 200 images), 2 MB max per image; Growth 500 MB $2.99 to $3.59 per month; Infinite $5.99 to $7.19 (https://imagify.io/pricing).
- Fit for about 500 existing images: ShortPixel free needs about 5 months, Imagify free about 3. EWWW free or one paid month ($9.99 ShortPixel unlimited) finishes in one go.
- WP Engine's disallowed list covers caching, backup, related-posts, duplicate-behaviour plugins; ShortPixel, Imagify, EWWW, Yoast, Ninja Forms, WP Job Manager are not on it: https://wpengine.com/support/disallowed-plugins/ . Cache plugins are not allowed because WP Engine caches itself.

### 6. Ninja Forms
- Core (free): honeypot on every form, Turnstile, reCAPTCHA, hCaptcha, Akismet, unlimited email actions to any recipients, 31 field types (https://wordpress.org/plugins/ninja-forms/ and https://ninjaforms.com/pricing/).
- File Uploads: paid. Plus plan $59.40 first year, $99 standard (Pro $119.40/$199, Elite $299.40/$499).
- Conditional email routing needs the Conditional Logic add-on, also in Plus. Not free.
- Auto-reply to the sender: not named as a feature, but a second free Email action addressed to the form's email field merge tag is the usual method (inferred from "any number of notifications", unverified).
- Free workaround for routing: two forms, "Emergency" and "Routine", each with its own recipient, no add-on. Photo: ask for it by reply email, or buy Plus.
- Alternatives not researched in depth: Divi's built-in Contact Form module (no file upload; unverified here), WPForms Lite (check its current file-upload limit before relying on it).

### 7. Yoast 28.x
- Per-page title and description are free: edit the page, Yoast box, SEO title and Meta description (https://yoast.com/help/how-to-customize-the-sitemap-index/ for sitemap behaviour).
- Free Yoast outputs Organization and WebSite schema. LocalBusiness comes with Local SEO, now bundled in Yoast SEO Premium at $118.80/yr ex. VAT: https://yoast.com/wordpress/plugins/seo/pricing/
- Cleanest free GeneralContractor output: a short snippet (child theme or a code-snippets plugin) on Yoast's `wpseo_schema_<class>` pattern, here `wpseo_schema_organization` (https://developer.yoast.com/features/schema/api/). Test in Google's Rich Results Test. Premium Local SEO is the no-code route; it does not necessarily offer the GeneralContractor subtype (unverified).
- /sample-page/: trash it in Pages; it drops out of the sitemap.
- dipi_media_category: Yoast docs say turning off "Show in search results" for a content type or taxonomy removes it from the sitemap; the filter `wpseo_sitemap_exclude_taxonomy` is the fallback if it does not show in settings (forum reports this for plugin taxonomies, unverified).

### 8. JobPosting
- Google still documents and supports JobPosting. Required: datePosted, description (HTML), hiringOrganization, jobLocation (not for fully remote), title. Recommended: baseSalary, employmentType, validThrough, directApply, identifier. Education and experience fields are beta: https://developers.google.com/search/docs/appearance/structured-data/job-posting
- WP Job Manager (free) prints JobPosting JSON-LD on each listing page since 1.28.0, has no salary field by default, and does not submit jobs to Google: https://wpjobmanager.com/document/google-job-search-integration/ . "Job Postings" on wordpress.org also outputs JSON-LD. No Yoast job-posting feature was found.
- Hand-built option: one JSON-LD block per job in a Divi Code module; fine for 2 to 5 jobs, must be updated and expired by hand.
- Google changes: June 2025 retired 7 features (Book Actions, Course Info, ClaimReview, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing); Nov 2025 removed more Search Console reports (effective Jan 2026); FAQ rich results no longer appear. JobPosting was not on any list: https://developers.google.com/search/blog/2025/06/simplifying-search-results and https://developers.google.com/search/blog/2025/11/update-on-our-efforts . Note Estimated Salary is different from employer baseSalary.

### 9. Security headers and login
- Cloudflare Response Header Transform Rules are on the Free plan, limit 10 rules: https://developers.cloudflare.com/rules/transform/ . They cannot touch headers starting cf- or x-cf-.
- WP Engine's own route: User Portal > environment > Web Rules (Advanced), e.g. HSTS `max-age=63072000; includeSubDomains; preload` (https://wpengine.com/support/?p=33518 and a secondary wiki https://wiki.choctawnation.com/?p=174). WP Engine does not support .htaccess. Confirm exact menu names in the portal. Set HSTS only after HTTPS works everywhere, and skip `preload` at first.
- Pick one place for headers, not both, to avoid duplicates. A strict CSP can break Divi and Google Fonts; leave CSP for later.
- wp-login.php: Cloudflare Free allows 5 custom rules with Managed Challenge (https://developers.cloudflare.com/waf/custom-rules/) and 1 rate limiting rule, 10-second window, IP only (https://developers.cloudflare.com/waf/rate-limiting-rules/). Rule: URI Path equals /wp-login.php, action Managed Challenge. Whoever manages the site must keep their own access working.
- Caveat: whether nmboc.com's Cloudflare is on the Free plan is unknown.

### 10. Divi 5 status
- Divi 5 went official on 2026-02-26 (https://www.elegantthemes.com/blog/theme-releases/divi-5-official). Divi 4 gets security and critical fixes only, supported "at least 12 months" from launch, so to at least Feb 2027, with no end-of-life date: https://help.elegantthemes.com/en/articles/12767407-how-to-safely-migrate-from-divi-4-to-divi-5
- Migration is one-way after edits, needs staging, and third-party modules (such as Divi Pixel) must be Divi 5 compatible. ET calls staying on Divi 4 a short-term choice.
- Practical: CSS, alt text, Yoast and form work are theme-independent and survive a move. Child theme PHP that removes `et_add_viewport_meta` is Divi 4 specific; Divi Booster documents a Divi 5 path too. Keep the zoom fix as a plugin so it does not depend on the theme version.

## Contradictions with website-ideas.md and the checklist

1. "No new software should be needed" (idea 1): true for the form itself, but the optional photo and any emergency vs routine email routing need Ninja Forms Plus ($59.40 first year, $99 after). Free alternative: two separate forms, no photo.
2. "Turn on pinch-to-zoom (one setting)" (idea 2, checklist says "small child-theme change"): Divi 4 has no setting. It takes a child-theme snippet or a small free plugin; not one click.
3. "Load the fonts from our own site" (idea 2): Divi's Google Font options do not self-host; needs a font plugin or uploaded .ttf/.otf, and the style cut is done in Customizer and modules by hand.
4. "Have the Gallery load photos as you scroll, each photo once" (idea 2): Divi Pixel documents no lazy-load or pagination setting for the Filterable Gallery (only "Fix Lazy Loading Images"); load-more is in a different module. May need a module swap or custom code.
5. "Names for image-only links ... site-wide setting in the theme, one change covers every page" (idea 2): alt text is set per image/module; only the focus outline is truly one site-wide CSS change.
6. "ShortPixel and Imagify ... free or low-cost plans": true, but free tiers (100 credits, 20 MB per month) cannot cover about 500 images in one month; EWWW free can. Cloudflare Polish is paid (Pro and up).
7. "A few minutes per page" (idea 4) holds for Yoast titles. GeneralContractor schema is not in free Yoast without a code filter or Premium ($118.80/yr).
8. Checklist suggests Divi Accessibility-style fixes nowhere, but do not add the plugin: it was closed in 2020.
