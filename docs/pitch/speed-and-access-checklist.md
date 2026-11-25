# Idea 4 checklist: speed and accessibility (for whoever runs the site)

*Technical steps behind idea 4, for the agency or whoever maintains the WordPress site. Based on public
tests on 2026-11-24 (Lighthouse and an accessibility checker). Try each on a staging copy first if one exists.
Setting names can differ between Divi versions.*

## Images (biggest win)

- [ ] Replace `25th-Anniversary-Logo.png` (13,607 px wide, about 3 MB) with a copy about 1,000 px wide, saved
      as WebP or a compressed PNG (target under 100 KB).
- [ ] Install an image optimizer and bulk-optimize the existing library (probably a few hundred images; count them in the Media Library first). Free tiers will
      not cover that in one go: ShortPixel free is 100 credits a month (about 5 months), Imagify free is 20 MB
      a month (about 3 months, 2 MB max per image). Either take one paid month (ShortPixel unlimited, $9.99;
      Imagify Growth about $3 a month) or use EWWW Image Optimizer (free, compresses on our own server with no
      monthly cap, free WebP conversion, bulk optimize and resize; needs PHP `exec()`; AVIF and CDN are
      paid). Then leave new uploads to the plugin. Use only one optimizer, and do not turn on a second lazy
      load. Cloudflare Polish is not on the Free plan. WP Engine's Page Speed Boost is a paid add-on that
      conflicts with caching and lazy-load plugins and does not list Divi as tested; try it on Staging first
      if at all.
- [ ] Gallery: the Divi Pixel Filterable Gallery documents only a "Fix Lazy Loading Images" toggle (Grid
      section), plus lightbox and Image Count per device. There is no documented lazy-load or load-more
      option. Load-more and infinite scroll exist in Divi Pixel's separate Filterable Grid module, which
      filters custom post types, not Media Library images, so switching is a rebuild. Options: try the
      "Fix Lazy Loading Images" toggle; WordPress core adds `loading="lazy"` below the fold, but Divi has a
      known lazy-load bug (4.5.2 to at least 4.27.6) that the free plugin "Lazy Load Fix for Divi" patches;
      one forum thread reports a caching plugin's lazy load breaking this gallery. The 184 tags for 93 photos
      are most likely a lightbox or filter copy; nobody has verified it. Look at the module HTML in a
      logged-in editor.
- [ ] Contact page: same optimizer pass; its photos are a large share of its 3.1 MB.
- [ ] Give images fixed width and height (or an aspect ratio) so the homepage stops shifting while it loads
      (layout shift 0.155 on mobile, 0.301 on desktop).

## Fonts

- [ ] The site loads Open Sans in 12 styles and DM Sans in 6 from Google's servers. Cut the styles first: in
      Divi's Theme Customizer typography and in the modules, pick one body weight and one heading weight
      (about 2 to 3 styles in all). This is done by hand.
- [ ] Divi > Theme Options > General > Performance has "Improve Google Fonts Loading" and "Limit Google Fonts
      Support For Legacy Browsers". They make loading cheaper but do not self-host the fonts and do not
      reduce the number of styles. To serve the remaining fonts from our own site, use a free font plugin
      such as Custom Fonts or Yabe Webfont (neither confirmed against Divi 4.27.9, so test on staging), or
      upload `.ttf` or `.otf` files with Divi's own uploader (Text module > font dropdown > Upload; it does not
      accept `.woff` or `.woff2`). Turn Divi's Dynamic CSS, Critical CSS and Defer jQuery on one at a time and
      recheck the Gallery and forms; do not combine them with a caching plugin doing the same job.

## Accessibility

- [ ] **Allow zoom:** the viewport tag has `maximum-scale=1.0, user-scalable=0`. Divi 4 has no setting for
      it (Divi outputs the tag through `et_add_viewport_meta` on `wp_head`). Easiest: install the free plugin
      "Definitely allow mobile zooming" (no settings page; Divi's original tag stays and a second one follows).
      Or use a child-theme snippet (about 8 lines of PHP) that removes `et_add_viewport_meta` and prints a
      new tag with `user-scalable=yes, maximum-scale=10.0` (Lighthouse wants no `user-scalable=no` and a
      maximum-scale of 2 or more). Divi Booster has a paid toggle. Keep it as a plugin so it survives a move
      to Divi 5. Clear the WP Engine and Cloudflare caches afterward. About 10 minutes; the gain is mostly on
      Android, other browsers and the audit, since iOS 10 and newer ignores the block anyway.
- [ ] **Visible keyboard focus:** add to Divi Theme Options > General > Custom CSS (or Theme Customizer >
      Additional CSS; the two stay in sync). Keep at least a 3:1 contrast against the page (5 minutes):
      ```css
      a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
        outline: 2px solid #e8662c; outline-offset: 2px;
      }
      ```
- [ ] **Names for image links:** the header logo link and the image links on the homepage service cards
      need alt text on their images (for example "NMBOC home", "Ground-up commercial construction"). Set it
      per image: in the Media Library alt field or the Alt field of each Divi module. It is not one theme
      setting. The logo and the image-only card links take about 15 minutes.
- [ ] Do not install the plugin "Divi Accessibility" (accessible-divi): it was closed in 2020 and is not
      maintained for WCAG 2.2.
- [ ] **Tap targets:** the service card title links and footer email links are 24 px tall on phones; a little
      padding brings them to 48 px.
- [ ] **Heading order:** some module titles are `h4` with no `h3` above; set those modules to `h3`.

## Check the result

- Lighthouse in Chrome DevTools (or pagespeed.web.dev), mobile, on Home, Gallery, Contact and Capabilities.
  Before: performance 60 to 69, accessibility 74 to 88.
- Tab through a page with the keyboard: you should always see where you are.
- Pinch to zoom on a phone.
