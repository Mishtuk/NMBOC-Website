// Home hero mode, set before first paint so the page never jumps between layouts (hero-r3 section 2).
// build-scroll: the store builds as you scroll (motion allowed, viewport at least 560 px tall); build-tap: reduced motion
// or a short viewport, tap the dots. Neither class (no JS): the static stacked version. hero.js keeps it current.
(function () {
  var d = document.documentElement;
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches || d.getAttribute('data-motion') === 'off';
  d.classList.add(!rm && innerHeight >= 560 ? 'build-scroll' : 'build-tap');
})();
