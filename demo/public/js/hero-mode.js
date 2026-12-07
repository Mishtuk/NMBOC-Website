// Home hero mode, set before first paint so the page never jumps between layouts (hero-r3 section 2).
// build-scroll: the store builds as you scroll (motion allowed, viewport at least 560 px tall, and on phones room for the pinned caption); build-tap: reduced motion
// or a short viewport, tap the dots. Neither class (no JS): the static stacked version. hero.js keeps it current.
(function () {
  var d = document.documentElement;
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches || d.getAttribute('data-motion') === 'off';
  var w = innerWidth, scroll = !rm && innerHeight >= 560 && (w >= 1100 || innerHeight >= (w < 360 ? 720 : w < 375 ? 680 : 620));   // hero-core.js heroMode
  d.classList.add(scroll ? 'build-scroll' : 'build-tap');
  // tap mode shows the finished-store still first (the LCP): start it from the head, before the img is parsed. The img itself
  // is eager + fetchpriority="high" (review-3 S3-2: a lazy LCP image waits for layout); in scroll mode it is a ~25 KB cost.
  if (!scroll) {
    var l = document.createElement('link');
    l.rel = 'preload'; l.as = 'image'; l.type = 'image/webp'; l.fetchPriority = 'high'; l.setAttribute('fetchpriority', 'high');
    // dark theme: hero.css shows the dark render (image-set 1x / 2x) instead, so that is the one to start
    var t = d.getAttribute('data-theme'), dark = t === 'dark' || (!t && matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) l.href = '/media/model-a-6-dark-' + (w < 700 ? (devicePixelRatio > 1.5 ? 960 : 480) : (devicePixelRatio > 1.5 ? 1600 : 960)) + '.webp';
    else {
      l.setAttribute('imagesrcset', '/media/model-a-6-480.webp 480w, /media/model-a-6-960.webp 960w, /media/model-a-6-1600.webp 1600w');
      l.setAttribute('imagesizes', '(min-width: 1100px) 58vw, 100vw');
    }
    document.head.appendChild(l);
  }
})();
