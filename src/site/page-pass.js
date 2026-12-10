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

  // the arrow's striped tile is redrawn on the next page: send its shape and its stripes, in the colours they show here
  function tileOf(el) {
    var r = el.getBoundingClientRect(),
      bands = [],
      radius = [0, 0, 0, 0],
      slate = [34, 63, 69];
    Array.prototype.forEach.call(el.querySelectorAll('div'), function (n) {
      var c = getComputedStyle(n).backgroundColor,
        b = n.getBoundingClientRect();
      if (!b.width || c === 'rgba(0, 0, 0, 0)' || c === 'transparent') return;
      var v = c.match(/[\d.]+/g).map(Number),
        shown = v.length > 3 ? v[3] : 1;
      for (var m = n; m && m !== document.body; m = m.parentElement) shown *= +getComputedStyle(m).opacity;
      var mixed = slate.map(function (base, i) {
        return Math.round(base + (v[i] - base) * shown);
      });
      bands.push([b.left - r.left, b.right - r.left, 'rgb(' + mixed.join(',') + ')']);
    });
    [el].concat(Array.prototype.slice.call(el.querySelectorAll('div'))).some(function (n) {
      var s = getComputedStyle(n);
      radius = [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].map(function (v) {
        return parseFloat(v) || 0;
      });
      return radius.some(Boolean);
    });
    return bands.length ? { x: r.left, y: r.top, w: r.width, h: r.height, r: radius, b: bands } : null;
  }

  // the arrow that is about to travel: it leaves this page as the picture of it is taken, so only the moving one is seen
  var leaving = null,
    hidden = [];
  function showAgain() {
    hidden.forEach(function (h) {
      h[0].style.visibility = h[1];
    });
    hidden = [];
  }
  addEventListener('pageswap', function (e) {
    if (!e.viewTransition || !leaving) return;
    [leaving].concat(Array.prototype.slice.call(leaving.querySelectorAll('*'))).forEach(function (n) {
      hidden.push([n, n.style.visibility]);
      n.style.visibility = 'hidden';
    });
  });
  addEventListener('pageshow', function () {
    showAgain(); // back from the estimate page
    leaving = null;
  });

  document.addEventListener(
    'click',
    function (e) {
      leaving = null;
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
      var a = estimateLink(e.target);
      if (!a) return;
      var wrapper = null;
      var pricing = a.closest('.pricing');
      if (a.closest('[data-mwp-panel]')) wrapper = a.querySelector('.grad-arrow-wrapper');
      // pricing: the big arrow where it is on screen, else the button's own
      else if (pricing) {
        var big = pricing.querySelector('.grad-arrow-wrapper.xxl');
        wrapper = big && onScreen(big.querySelector('svg')) ? big : a.querySelector('.grad-arrow-wrapper');
      }
      var r = wrapper && onScreen(wrapper.querySelector('svg'));
      var tile = r && tileOf(wrapper);
      if (!tile) return;
      leaving = wrapper;
      mark({ k: 'zoom', to: '/estimate', x: r.left + r.width / 2, y: r.top + r.height / 2, s: Math.min(r.width, r.height), tile: tile });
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
