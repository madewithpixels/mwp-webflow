// Everything that must run before first paint, on every page. Loaded by a plain (blocking) tag in the Site head, after site.min.css.
// Order matters: the two transition scripts and the page wipe check session flags that the scripts after them clear.
import '../_shared/core.js';
import './opened-scrolled.js';
import './view-transition.js';
import './page-wipe-head.js';
import './single-pass-wipe.js';
import './terminal-settings.js';
import './menu-arrival-cover.js';
import './home-still.js';
import './logo-hide.js';
import './sheffield-move.js'; // after home-still.js
import './frame-probe.js';

// Big phones held sideways (24 Dec 2026): iPhone Air, Pro Max and most Androids are wider than 767px in landscape, so they got
// Webflow's Tablet styles. This gives every sideways phone the same 760px page width, so they all use Mobile landscape in the Designer.
// It runs from the blocking tag in the Site head, so the page is never drawn at the other width first. Upright phones and tablets are untouched.
import './phone-landscape.js';
import './keep-place-cover.js';
import './cookie-banner-hold.js';

// Page passes, arrival half: the arrow zoom into /estimate and the two separators closing on /contact-success.
// Loaded by a plain (blocking) tag in the Site head, because pagereveal fires before
// the deferred bundle runs. The click and submit half is src/site/page-pass.js; the look of the separators is in src/site/index.css.
(function () {
  'use strict';
  var KEY = 'mwp-pass';
  // The zoom has three beats: the tile glides to the middle of the screen, rests, then the camera goes through the arrow.
  var MOVE_MS = 550,
    HOLD_MS = 100,
    ZOOM_MS = 1100;
  var TILE_PX = 150; // a smaller tile grows towards this on the way to the middle (never beyond 2.4 times), so it can be seen

  // The arrow's outline in its own 20 x 20 drawing: round ends of radius 0.75, drawn finely enough to stay round when huge.
  function arc(x, y, from, to) {
    var n = Math.ceil(Math.abs(to - from) / 4.5),
      pts = [];
    for (var i = 0; i <= n; i++) {
      var a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
      pts.push([x + 0.75 * Math.cos(a), y + 0.75 * Math.sin(a)]);
    }
    return pts;
  }
  var ARROW = [].concat(
    arc(5.75, 5.75, -45, -225),
    [[12.44, 13.5]],
    arc(6.75, 14.25, -90, -270),
    arc(14.25, 14.25, 90, 0),
    arc(14.25, 6.75, 0, -180),
    [[13.5, 12.44]],
  );

  function clamp(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  // the outline of the striped tile, rounded corners included, in page pixels
  function outline(t) {
    var pts = [];
    [
      [t.x + t.r[0], t.y + t.r[0], t.r[0], 180],
      [t.x + t.w - t.r[1], t.y + t.r[1], t.r[1], 270],
      [t.x + t.w - t.r[2], t.y + t.h - t.r[2], t.r[2], 0],
      [t.x + t.r[3], t.y + t.h - t.r[3], t.r[3], 90],
    ].forEach(function (c) {
      for (var i = 0; i <= 16; i++) {
        var a = ((c[3] + i * 5.625) * Math.PI) / 180;
        pts.push([c[0] + c[2] * Math.cos(a), c[1] + c[2] * Math.sin(a)]);
      }
    });
    return pts;
  }
  // its stripes, as a gradient with hard edges
  function stripes(t) {
    return (
      'linear-gradient(90deg,' +
      t.b
        .map(function (b) {
          return b[2] + ' ' + (b[0] / t.w) * 100 + '% ' + (b[1] / t.w) * 100 + '%';
        })
        .join(',') +
      ')'
    );
  }

  function zoom(d, vt) {
    vt.ready.then(function () {
      var root = document.documentElement,
        w = innerWidth,
        h = innerHeight,
        unit = d.s / 20,
        end = (Math.sqrt(w * w + h * h) / (0.9 * unit)) * 1.1,
        t = d.tile, // redrawn as true shapes, so it stays sharp; the original was hidden before the old page was pictured
        grow = Math.max(1, Math.min(2.4, TILE_PX / t.w)),
        ring = outline(t),
        fill = stripes(t),
        total = MOVE_MS + HOLD_MS + ZOOM_MS,
        count = Math.round((total * 60) / 1000),
        oldFrames = [],
        newFrames = [],
        tileFrames = [];
      for (var i = 0; i <= count; i++) {
        var ms = (total * i) / count,
          p = clamp(ms / MOVE_MS),
          q = clamp((ms - MOVE_MS - HOLD_MS) / ZOOM_MS),
          a = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(2 - 2 * p, 3) / 2, // the glide
          b = q < 0.5 ? 8 * q * q * q * q : 1 - Math.pow(2 - 2 * q, 4) / 2, // the zoom: strong ease in and out
          near = 1 + (grow - 1) * a,
          s = near * Math.pow(end / near, b),
          x = d.x + (w / 2 - d.x) * a, // where the arrow's centre is now
          y = d.y + (h / 2 - d.y) * a;
        var point = function (px, py) {
          return (x + (px - d.x) * s).toFixed(1) + 'px ' + (y + (py - d.y) * s).toFixed(1) + 'px';
        };
        var arrow = ARROW.map(function (v) {
          return point(d.x + (v[0] - 10) * unit, d.y + (v[1] - 10) * unit);
        });
        var edge = ring.map(function (v) {
          return point(v[0], v[1]);
        });
        oldFrames.push({ opacity: 1 - clamp(a * 1.15) }); // to the slate behind
        newFrames.push({ opacity: clamp(b / 0.28), clipPath: 'polygon(' + arrow.join(',') + ')' });
        tileFrames.push({
          backgroundImage: fill,
          backgroundRepeat: 'no-repeat',
          backgroundSize: (t.w * s).toFixed(1) + 'px 100%',
          backgroundPosition: (x + (t.x - d.x) * s).toFixed(1) + 'px 0px',
          // the tile with the arrow cut out of it
          clipPath: 'polygon(evenodd,' + edge.concat(edge[0], arrow, arrow[0], edge[0]).join(',') + ')',
        });
      }
      var opt = { duration: total, easing: 'linear', fill: 'both' };
      opt.pseudoElement = '::view-transition-old(root)';
      root.animate(oldFrames, opt);
      opt.pseudoElement = '::view-transition-new(root)';
      root.animate(newFrames, opt);
      opt.pseudoElement = '::view-transition-group(mwp-zoom-tile)';
      root.animate(tileFrames, opt);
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
    } else {
      if (!d.tile) return vt.skipTransition(); // marked by an older copy of the leaving script
      // an invisible element: the tile is painted on the transition's own copy of it (src/site/index.css)
      var tile = document.createElement('div');
      tile.className = 'mwp-zoom-tile';
      tile.setAttribute('aria-hidden', 'true');
      panels = [root.appendChild(tile)];
      zoom(d, vt);
    }
    vt.finished.finally(function () {
      panels.forEach(function (el) {
        el.remove();
      });
      root.removeAttribute('data-mwp-pass');
    });
  });
})();
