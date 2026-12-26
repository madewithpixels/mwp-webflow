// Home: hold the cookie banner until the intro has played, or the visitor scrolls or presses a key.
// Here because it must be set before first paint. The site can end it early with: dispatchEvent(new Event('cc:show'))
(function () {
  var root = document.documentElement,
    done = false;
  if ((location.pathname.replace(/\/+$/, '') || '/') !== '/' || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.setAttribute('data-cc-wait', '');
  function show() {
    if (!done) {
      done = true;
      root.removeAttribute('data-cc-wait');
    }
  }
  setTimeout(show, 12000);
  addEventListener('load', function () {
    setTimeout(show, 5100);
  });
  addEventListener('cc:show', show);
  addEventListener(
    'scroll',
    function () {
      if (scrollY > 40) show();
    },
    { passive: true },
  );
  addEventListener('keydown', show);
})();
