/* Easter egg on the hero heart (R-083). Mouse and keyboard only.
   Each pixel does a coin flip when the pointer crosses it. The central coral pixel wobbles and "degausses" instead,
   and clicking it opens or closes the faulty-terminal debug panel (the panel's own backtick key). */
  (function () {
    'use strict';
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var logo = document.querySelector('.hero .mwp-logo');
    if (!logo) return;
    var wraps = Array.prototype.slice.call(logo.querySelectorAll('.pixel-3d'));
    var centre = wraps.filter(function (w) {
      return w.firstElementChild && w.firstElementChild.classList.contains('centre');
    })[0];
    if (!centre || !logo.animate) return;
    var still = function () {
      return MWP.reduce.matches;
    };
    var lite = document.documentElement.hasAttribute('data-lite'); // no colour split in lite perf mode (filters cost too much)

    var FLIP_MS = MWP.tune('egg-flip-ms', 1300);
    var FLIP = [{ transform: 'perspective(60px) rotateY(0deg)' }, { transform: 'perspective(60px) rotateY(360deg)' }];
    var WOBBLE = [
      { transform: 'rotate(0deg) scale(1.15)' },
      { transform: 'rotate(-14deg) translateX(-1px) scale(1.2)' },
      { transform: 'rotate(11deg) translateX(1px) scale(1.15)' },
      { transform: 'rotate(-7deg) scale(1.2)' },
      { transform: 'rotate(0deg) scale(1.15)' }
    ];

    // The fixed header covers the heart: let the mouse through its empty areas, keep the menu and the buttons.
    var css = document.createElement('style');
    css.textContent =
      'html .header,html .header .mwp-css-nav,html .header .mwp-css-nav_inner{pointer-events:none}' +
      'html .header .mwp-css-nav_menu,html .header .nav-block-wrapper,html .header .mwp-css-nav_menu[open]~.mwp-css-nav_panel{pointer-events:auto}' +
      '.mwp-egg{cursor:pointer}.mwp-egg:focus-visible{outline:2px solid currentColor;outline-offset:3px}';
    document.head.appendChild(css);

    var flipping = new WeakSet();
    function flip(el) {
      if (still() || flipping.has(el)) return;
      flipping.add(el);
      el.animate(FLIP, { duration: FLIP_MS, easing: 'cubic-bezier(.12,.75,.2,1)' }).onfinish = function () {
        flipping['delete'](el);
      };
    }

    // a jolt that ripples outwards from the centre, with a red and blue colour split on the whole heart
    function degauss() {
      var c = centre.getBoundingClientRect();
      wraps.forEach(function (w) {
        if (w === centre) return;
        var r = w.getBoundingClientRect();
        var dx = r.left - c.left,
          dy = r.top - c.top,
          d = Math.hypot(dx, dy) || 1;
        w.firstElementChild.animate(
          [0, 5, -4, 3, -2, 1, 0].map(function (a) {
            return { transform: 'translate(' + (dx / d) * a + 'px,' + (dy / d) * a + 'px) skewX(' + a * 3 + 'deg)' };
          }),
          { duration: 700, delay: d * 1.6, easing: 'ease-out' }
        );
      });
      if (lite) return;
      logo.animate(
        [0, 7, -6, 4, -3, 2, 0].map(function (a) {
          return {
            filter: a ? 'drop-shadow(' + a + 'px 0 rgba(255,0,80,.7)) drop-shadow(' + -a + 'px 0 rgba(0,220,255,.7)) hue-rotate(' + a * 9 + 'deg)' : 'none'
          };
        }),
        { duration: 900, easing: 'linear' }
      );
    }

    var wobble = null;
    function start() {
      if (still() || wobble) return;
      degauss();
      wobble = centre.firstElementChild.animate(WOBBLE, { duration: 420, iterations: Infinity });
    }
    function stop() {
      if (wobble) wobble.cancel();
      wobble = null;
    }
    function toggle() {
      if (!document.getElementById('ft-debug')) return;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: '`' }));
    }

    wraps.forEach(function (w) {
      if (w !== centre)
        w.addEventListener('pointerenter', function () {
          flip(w.firstElementChild);
        });
    });
    centre.classList.add('mwp-egg');
    centre.setAttribute('role', 'button');
    centre.setAttribute('tabindex', '0');
    centre.setAttribute('aria-label', 'Open or close the background debug panel');
    centre.addEventListener('pointerenter', start);
    centre.addEventListener('pointerleave', stop);
    centre.addEventListener('focus', start);
    centre.addEventListener('blur', stop);
    centre.addEventListener('click', toggle);
    centre.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      toggle();
    });
  })();
