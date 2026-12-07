// Project pages, touch: a quick sideways swipe taps the next / previous arrow (so it gets the slide), and the content follows
// the finger. Ignores scrolls, pinches and swipes that start in a sideways-scrolling strip.
(function () {
  if (location.pathname.indexOf('/portfolio/') !== 0) return;
  var MIN = MWP.tune('swipe-minimum-distance-px', 60),
    MAX_MS = MWP.tune('swipe-maximum-time-ms', 700),
    x0,
    y0,
    t0,
    ok = false;
  function scrollsSideways(el) {
    for (; el && el !== document.body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) return true;
    }
    return false;
  }
  addEventListener(
    'touchstart',
    function (e) {
      var t = e.touches[0];
      ok = e.touches.length === 1 && !scrollsSideways(e.target);
      x0 = t.clientX;
      y0 = t.clientY;
      t0 = Date.now();
    },
    { passive: true },
  );
  addEventListener(
    'touchend',
    function (e) {
      if (!ok) return;
      ok = false;
      var t = e.changedTouches[0],
        dx = t.clientX - x0,
        dy = t.clientY - y0;
      if (Date.now() - t0 > MAX_MS || Math.abs(dx) < MIN || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      var a = document.querySelector('a.project-nav_arrow[data-portfolio-nav="' + (dx < 0 ? 'next' : 'prev') + '"][href]');
      if (a) {
        a.setAttribute('data-mwp-swipe', dx < 0 ? '-1' : '1');
        a.click();
        a.removeAttribute('data-mwp-swipe');
      }
    },
    { passive: true },
  );
})();
