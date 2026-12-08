// Home hero mode, set before first paint so the page never jumps between layouts (hero-r3 section 2).
// build-scroll: the store builds as you scroll (motion allowed, viewport at least 560 px tall, and on phones room for the pinned caption); build-tap: reduced motion
// or a short viewport, tap the dots. Neither class (no JS): the static stacked version. hero.js keeps it current.
(function () {
  var d = document.documentElement;
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches || d.getAttribute('data-motion') === 'off';
  var w = innerWidth, scroll = !rm && innerHeight >= 560 && (w >= 1100 || innerHeight >= (w < 360 ? 720 : w < 375 ? 680 : 620));   // hero-core.js heroMode
  d.classList.add(scroll ? 'build-scroll' : 'build-tap');
})();
