// Page passes, leaving half (the arrival half is src/arrive/index.js):
//   the menu's Instant Estimate button and the pricing call-to-action zoom through their slate arrow into /estimate;
//   sending the contact form closes the two separators and parts them on /contact-success.
// Browsers without cross-page view transitions (Firefox) and reduced motion just change page.
(function () {
  'use strict';
  if (!('onpagereveal' in window)) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var clean = function (p) {
    return p.replace(/\/+$/, '') || '/';
  };
  function mark(d) {
    d.t = Date.now();
    try {
      sessionStorage.setItem('mwp-pass', JSON.stringify(d));
    } catch (e) {}
  }
  function onScreen(el) {
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return r.width && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight ? r : null;
  }
  function estimateLink(target) {
    var a = target.closest && target.closest('a[href]');
    if (!a || a.target === '_blank') return null;
    var url = new URL(a.href, location.href);
    return url.origin === location.origin && clean(url.pathname) === '/estimate' && clean(location.pathname) !== '/estimate' ? a : null;
  }

  document.addEventListener(
    'click',
    function (e) {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
      var a = estimateLink(e.target);
      if (!a) return;
      var r = null;
      var pricing = a.closest('.pricing');
      if (a.closest('[data-mwp-panel]')) r = onScreen(a.querySelector('.grad-arrow-wrapper svg'));
      // pricing: the big arrow where it is on screen, else the button's own
      else if (pricing) r = onScreen(pricing.querySelector('.grad-arrow-wrapper.xxl svg')) || onScreen(a.querySelector('.grad-arrow-wrapper svg'));
      if (r) mark({ k: 'zoom', to: '/estimate', x: r.left + r.width / 2, y: r.top + r.height / 2, s: Math.min(r.width, r.height) });
    },
    true,
  );

  // have the estimate page waiting, so the zoom starts at once
  var fetched = false;
  document.addEventListener(
    'pointerover',
    function (e) {
      if (fetched || !estimateLink(e.target)) return;
      fetched = true;
      var l = document.createElement('link');
      l.rel = 'prefetch';
      l.href = '/estimate';
      document.head.appendChild(l);
    },
    { passive: true },
  );

  document.addEventListener(
    'submit',
    function (e) {
      if (!reduce.matches && e.target.closest('.contact')) mark({ k: 'shut', to: '/contact-success' });
    },
    true,
  );
})();
