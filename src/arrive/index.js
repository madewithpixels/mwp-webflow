// Page passes, arrival half: the arrow zoom into /estimate and the two separators closing on /contact-success.
// Loaded by a plain (blocking) tag in the Site head, after the view transition script there, because pagereveal fires before
// the deferred bundle runs. The click and submit half is src/site/page-pass.js; the look of the separators is in src/site/index.css.
(function () {
  'use strict';
  var KEY = 'mwp-pass';
  var ZOOM_MS = 1200;
  // The arrow's outline in its own 20 x 20 drawing, rounded ends included. FOCUS is a solid point at its corner: the camera aims there.
  var ARROW = [
    [6.28, 5.22], [5.75, 5], [5.22, 5.22], [5, 5.75], [5.22, 6.28], [12.44, 13.5],
    [6.75, 13.5], [6.22, 13.72], [6, 14.25], [6.22, 14.78], [6.75, 15],
    [14.25, 15], [14.78, 14.78], [15, 14.25],
    [15, 6.75], [14.78, 6.22], [14.25, 6], [13.72, 6.22], [13.5, 6.75], [13.5, 12.44],
  ];
  var FOCUS = 14;

  function zoom(d, vt) {
    vt.ready.then(function () {
      var root = document.documentElement,
        w = innerWidth,
        h = innerHeight,
        unit = d.s / 20,
        fx = d.x + (FOCUS - 10) * unit,
        fy = d.y + (FOCUS - 10) * unit,
        end = (Math.sqrt(w * w + h * h) / (0.9 * unit)) * 1.1,
        oldFrames = [],
        newFrames = [];
      for (var i = 0; i <= 60; i++) {
        var p = i / 60,
          e = p < 0.5 ? 8 * p * p * p * p : 1 - Math.pow(2 - 2 * p, 4) / 2, // strong ease in and out
          s = Math.pow(end, e),
          x = fx + (w / 2 - fx) * e,
          y = fy + (h / 2 - fy) * e,
          o = Math.min(s, 60); // the old page's picture stops growing here; by then it is flat colour
        oldFrames.push({ transform: 'translate(' + (x - fx * o) + 'px,' + (y - fy * o) + 'px) scale(' + o + ')' });
        newFrames.push({
          opacity: Math.min(1, e / 0.28),
          clipPath:
            'polygon(' +
            ARROW.map(function (a) {
              return (x + (a[0] - FOCUS) * unit * s).toFixed(1) + 'px ' + (y + (a[1] - FOCUS) * unit * s).toFixed(1) + 'px';
            }).join(',') +
            ')',
        });
      }
      var opt = { duration: ZOOM_MS, easing: 'linear', fill: 'both' };
      opt.pseudoElement = '::view-transition-old(root)';
      root.animate(oldFrames, opt);
      opt.pseudoElement = '::view-transition-new(root)';
      root.animate(newFrames, opt);
    }, function () {});
  }

  addEventListener('pagereveal', function (e) {
    var d = null;
    try {
      d = JSON.parse(sessionStorage.getItem(KEY));
      sessionStorage.removeItem(KEY);
    } catch (err) {}
    var vt = e.viewTransition;
    if (!d || !vt) return;
    var path = location.pathname.replace(/\/+$/, '') || '/';
    if (path !== d.to || Date.now() - d.t > 15000) return vt.skipTransition();

    var root = document.documentElement;
    var panels = [];
    root.setAttribute('data-mwp-pass', d.k);
    if (d.k === 'shut') {
      panels = ['top', 'bottom'].map(function (side) {
        var el = document.createElement('div');
        el.className = 'mwp-shut mwp-shut-' + side;
        el.setAttribute('aria-hidden', 'true');
        return root.appendChild(el);
      });
    } else zoom(d, vt);
    vt.finished.finally(function () {
      panels.forEach(function (el) {
        el.remove();
      });
      root.removeAttribute('data-mwp-pass');
    });
  });
})();
