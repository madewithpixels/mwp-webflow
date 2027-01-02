// Page passes, leaving half (the arrival half is src/arrive/index.js):
//   the menu's Instant Estimate button (also at the end of Sheffield) and the pricing call-to-action zoom through their slate arrow into /estimate;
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

  // Both arrows have an animation of their own ("Pricing CTA Arrow Build", and "Estimate Button Hover Build" in the menu), and the zoom
  // starts from where the arrow is. If it is on the move when it is clicked, put it in place first.
  function settle(el) {
    if (!el || !window.gsap) return;
    var landed = new Map(); // each animation, and when its last moving part is in place
    gsap.getTweensOf(el.querySelectorAll('.gradient-arrow, .grad-bg-strip')).forEach(function (t) {
      var tl = t.parent;
      if (!('xPercent' in t.vars || 'yPercent' in t.vars) || !tl || tl === gsap.globalTimeline || tl.scrollTrigger) return;
      landed.set(tl, Math.max(landed.get(tl) || 0, t.startTime() + t.duration()));
    });
    landed.forEach(function (at, tl) {
      if (tl.time() < at) tl.play(at);
    });
  }

  // the arrow that is about to travel: named as the zoom tile, so the picture of this page is taken without it while it stays on
  // screen (hiding it instead showed as a flash before the next page arrived)
  var leaving = null,
    named = null;
  addEventListener('pageswap', function (e) {
    if (!e.viewTransition || !leaving) return;
    named = leaving;
    named.style.viewTransitionName = 'mwp-zoom-tile';
  });
  addEventListener('pageshow', function () {
    if (named) named.style.viewTransitionName = ''; // back from the estimate page
    named = leaving = null;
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
      if (a.closest('[data-mwp-panel], .case-wall')) wrapper = a.querySelector('.grad-arrow-wrapper'); // .case-wall: the same button at the end of Sheffield
      // pricing: the big arrow where it is on screen, else the button's own
      else if (pricing) {
        var big = pricing.querySelector('.grad-arrow-wrapper.xxl');
        settle(big);
        wrapper = big && onScreen(big.querySelector('svg')) ? big : a.querySelector('.grad-arrow-wrapper');
      }
      settle(wrapper);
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
