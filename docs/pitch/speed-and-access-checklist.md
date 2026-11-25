# Idea 2 checklist: speed and accessibility (for whoever runs the site)

*Technical steps behind idea 2, for the agency or whoever maintains the WordPress site. Based on public
tests on 2026-11-24 (Lighthouse and an accessibility checker). Try each on a staging copy first if one exists.
Setting names can differ between Divi versions.*

## Images (biggest win)

- [ ] Replace `25th-Anniversary-Logo.png` (13,607 px wide, about 3 MB) with a copy about 1,000 px wide, saved
      as WebP or a compressed PNG (target under 100 KB).
- [ ] Install an image optimizer (ShortPixel or Imagify), turn on WebP/AVIF delivery and "resize large
      images", then bulk-optimize the existing library.
- [ ] Gallery: turn on lazy loading in the gallery module (images currently load eagerly), and find why the
      page outputs 184 image tags for 93 photos (often a second copy for the lightbox or a filter view).
- [ ] Contact page: same optimizer pass; its header photo is a large share of its 3.1 MB.
- [ ] Give images fixed width and height (or an aspect ratio) so the homepage stops shifting while it loads
      (layout shift 0.155 on mobile, 0.301 on desktop).

## Fonts

- [ ] The site loads Open Sans in 12 styles and DM Sans in 6 from Google's servers. Keep only the styles the
      design uses (usually 2 to 3) and serve them from the site itself. Divi's Performance settings include
      Google Fonts options, or a local-fonts plugin can do it.

## Accessibility

- [ ] **Allow zoom:** the viewport tag has `maximum-scale=1.0, user-scalable=0`. It should be just
      `width=device-width, initial-scale=1`. In Divi this is usually a small child-theme change.
- [ ] **Visible keyboard focus:** add to Divi Theme Options > General > Custom CSS:
      ```css
      a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
        outline: 2px solid #e8662c; outline-offset: 2px;
      }
      ```
- [ ] **Reduced motion:** visitors who ask their device for less motion still get the fade-ins. Add:
      ```css
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
      }
      ```
- [ ] **Names for image links:** the header logo link and the image links on the homepage service cards
      need alt text on their images (for example "NMBOC home", "Ground-up commercial construction").
- [ ] **Tap targets:** the service card title links and footer email links are 24 px tall on phones; a little
      padding brings them to 48 px.
- [ ] **Heading order:** some module titles are `h4` with no `h3` above; set those modules to `h3`.

## Check the result

- Lighthouse in Chrome DevTools (or pagespeed.web.dev), mobile, on Home, Gallery, Contact and Capabilities.
  Before: performance 60 to 69, accessibility 74 to 88.
- Tab through a page with the keyboard: you should always see where you are.
- Pinch to zoom on a phone.
