/* Logo marquee (was Home footer inline script). Cut unchanged. */
  /* Logo marquee: up on desktop, sideways at 991px and below (paused off screen; off for reduced motion) */
  (function () {
    var SPEED = MWP.tune('logo-marquee-speed-px-per-s', 180); // px per second - TUNE
    function init() {
      var t = document.querySelector('.brands .logo-track');
      if (!t || t.dataset.mwpMarquee) return;
      t.dataset.mwpMarquee = '1';
      var n = t.children.length;
      [].slice.call(t.children).forEach(function (el) {
        var c = el.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        if (c.tagName === 'IMG') c.alt = '';
        t.appendChild(c);
      });
      var s = document.createElement('style');
      s.textContent = '@keyframes mwp-logo-marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(-1 * var(--mwp-logo-sx,0px)),calc(-1 * var(--mwp-logo-sy,0px)),0)}}' + '.brands .logo-track{animation:mwp-logo-marquee var(--mwp-logo-dur,24s) linear infinite;will-change:transform}' + '.brands .logo-track.is-paused{animation-play-state:paused}' + '@media (prefers-reduced-motion:reduce){.brands .logo-track{animation:none}}';
      document.head.appendChild(s);
      var side = window.matchMedia('(max-width: 991px)'); // tablet and phone: runs sideways
      function measure() {
        var x = side.matches;
        var d = x ? t.children[n].offsetLeft - t.children[0].offsetLeft : t.children[n].offsetTop - t.children[0].offsetTop;
        if (d > 0) {
          t.style.setProperty('--mwp-logo-sx', x ? d + 'px' : '0px');
          t.style.setProperty('--mwp-logo-sy', x ? '0px' : d + 'px');
          t.style.setProperty('--mwp-logo-dur', (d / SPEED).toFixed(2) + 's');
        }
      }
      measure();
      window.addEventListener('load', measure);
      MWP.onResize(measure);
      if (side.addEventListener) side.addEventListener('change', measure);
      [].slice.call(t.querySelectorAll('img')).forEach(function (i) {
        if (!i.complete) i.addEventListener('load', measure, { once: true });
      });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) {
          t.classList.toggle('is-paused', !e[0].isIntersecting);
        }).observe(t.parentElement);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  })();
