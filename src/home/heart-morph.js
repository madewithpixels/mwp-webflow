/* Testimonials to bubble to heart (was Home footer inline script). Cut unchanged. */
  // Testimonials -> pixel speech bubble -> MWP heart. Wall bubbles fly into the Contact logo (.mwp-logo-2), tied to scroll (992px and up only); then the pixels spin between bubble and heart.
  (function () {
    'use strict';
    var ENABLED = !document.documentElement.hasAttribute('data-lite'); // off in lite perf mode (data-lite)
    var START_UNIT = MWP.tune('heart-flyin-start-unit-of-192', 182); // wall timeline unit (of 192) where the fly-in starts
    var END_AT = MWP.tune('heart-flyin-end-screens', -0.5); // fly-in ends when Contact's top is this many screens below the top (negative = above)
    var SPREAD = MWP.tune('heart-flyin-stagger', 0.35); // stagger (0 = together)
    var PICK_MARGIN = MWP.tune('heart-bubble-pick-margin-screens', 0.25); // off-screen margin for picking bubbles (screens)
    var WALL_FADE = MWP.tune('heart-wall-fade-point', 0.55); // wall faded out by this point of the fly-in
    var HOLD_MS = MWP.tune('heart-shape-hold-ms', 4000); // shape hold
    var SPIN_MS = MWP.tune('heart-spin-ms', 900); // spin + glide time
    var RIPPLE_MS = MWP.tune('heart-ripple-ms', 500); // left-to-right ripple
    var SPIN_BACK = MWP.tune('heart-spin-back-on-1-or-0', 0) === 1; // spin when scrolling back up from the heart
    // Below 992px (no fly-in):
    var TRIGGER_AT = MWP.tune('heart-smaller-screens-start-point', 0.1); // the bubble/heart cycle starts when Contact's top reaches this screen fraction
    var REARM_AT = MWP.tune('heart-smaller-screens-reset-point', 0.9); // back to the bubble when scrolled back above this
    // speech bubble rows (r/c/t = raspberry/coral/teal); keep 14 r, 12 c, 16 t
    var BUBBLE = ['.rrrcctt.', 'rrrcccttt', 'rr.c.c.tt', 'rrrcccttt', '.rrrcctt.', '......tt.', '.......tt'];
    if (!ENABLED) return;
    var testi = document.querySelector('.testi-wall');
    var contact = document.querySelector('.contact');
    var logo = contact && contact.querySelector('.mwp-logo-2');
    var stage = testi && testi.querySelector('.testi-wall_stage');
    if (!contact || !logo) return;
    var reduce = MWP.reduce;
    var small = window.matchMedia('(max-width: 991px)');

    var wraps = Array.prototype.slice.call(logo.querySelectorAll('.pixel-3d'));
    var cells = wraps.map(function (w) {
      return w.querySelector('.pixel-2');
    });
    if (!cells.length || cells.indexOf(null) > -1) return;

    function colourOf(el) {
      var c = el.classList;
      if (c.contains('is-teal') || c.contains('px-teal')) return 't';
      if (c.contains('is-raspberry') || c.contains('px-raspberry')) return 'r';
      return 'c';
    }
    var clamp = MWP.clamp,
      ease = MWP.ease,
      lerp = MWP.lerp;
    function rgb(s) {
      // handles rgb() and color(srgb ...)
      var m = s.match(/[\d.]+/g) || [0, 0, 0];
      var k = /^color\(/.test(s) ? 255 : 1;
      return [m[0] * k, m[1] * k, m[2] * k];
    }
    function radii(cs) {
      return [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(function (v) {
        return parseFloat(v) || 0;
      });
    }
    function matrixOf(el) {
      var t = getComputedStyle(el).transform;
      if (!t || t === 'none') return { a: 0, s: 1 };
      var m = new DOMMatrixReadOnly(t);
      return { a: (Math.atan2(m.b, m.a) * 180) / Math.PI, s: Math.hypot(m.a, m.b) };
    }

    var pitch = MWP.tune('heart-pixel-pitch-px', 18);
    var px = wraps.map(function (w, i) {
      return { w: w, col: colourOf(cells[i]), hx: 0, hy: 0, bx: 0, by: 0, x: 0, y: 0 };
    });
    function measureGrid() {
      var gap = parseFloat(getComputedStyle(logo).columnGap) || 0;
      pitch = (wraps[0].offsetWidth || 16) + gap;
      var o = logo.children[0];
      px.forEach(function (p) {
        p.hx = Math.round((p.w.offsetLeft - o.offsetLeft) / pitch);
        p.hy = Math.round((p.w.offsetTop - o.offsetTop) / pitch);
      });
      var spots = [];
      BUBBLE.forEach(function (row, y) {
        row.split('').forEach(function (ch, x) {
          if ('rct'.indexOf(ch) > -1) spots.push({ x: x, y: y, col: ch, used: false });
        });
      });
      var pairs = [];
      px.forEach(function (p, i) {
        spots.forEach(function (s, j) {
          if (s.col === p.col) pairs.push({ i: i, j: j, d: Math.hypot(s.x - p.hx, s.y - p.hy) });
        });
      });
      pairs.sort(function (a, b) {
        return a.d - b.d;
      });
      var done = {};
      pairs.forEach(function (q) {
        if (done[q.i] || spots[q.j].used) return;
        done[q.i] = true;
        spots[q.j].used = true;
        px[q.i].bx = spots[q.j].x;
        px[q.i].by = spots[q.j].y;
      });
      px.forEach(function (p, i) {
        if (!done[i]) {
          p.bx = p.hx;
          p.by = p.hy;
        }
      });
    }
    function place(p, gx, gy, spin) {
      p.x = gx;
      p.y = gy;
      p.spin = spin || 0;
      var dx = (gx - p.hx) * pitch,
        dy = (gy - p.hy) * pitch;
      p.w.style.transform = spin ? 'translate(' + dx + 'px,' + dy + 'px) perspective(120px) rotateY(' + spin + 'deg)' : dx || dy ? 'translate(' + dx + 'px,' + dy + 'px)' : '';
    }
    var shape = 'heart';
    var anim = null;
    function setShape(s) {
      anim = null;
      shape = s;
      px.forEach(function (p) {
        if (s === 'bubble') place(p, p.bx, p.by, 0);
        else place(p, p.hx, p.hy, 0);
      });
    }
    function startSpin(to, now, quiet) {
      shape = to;
      anim = {
        t0: now,
        quiet: !!quiet,
        from: px.map(function (p) {
          return { x: p.x, y: p.y };
        }),
      };
    }
    function stepSpin(now) {
      if (!anim) return false;
      var allDone = true;
      px.forEach(function (p, i) {
        var fx = anim.from[i].x,
          fy = anim.from[i].y,
          tx = shape === 'heart' ? p.hx : p.bx,
          ty = shape === 'heart' ? p.hy : p.by;
        var delay = (Math.min(fx, tx) / 8) * RIPPLE_MS;
        var t = clamp((now - anim.t0 - delay) / SPIN_MS);
        if (t < 1) allDone = false;
        var e = ease(t);
        place(p, lerp(fx, tx, e), lerp(fy, ty, e), t > 0 && t < 1 && !anim.quiet ? 360 * e : 0);
      });
      if (allDone) anim = null;
      return true;
    }

    // Desktop fly-in: stand-in tiles in a fixed layer in .contact (falls back to body)
    var layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;display:none;';
    contact.insertBefore(layer, contact.firstChild);
    var layerChecked = false;
    var pairs = null;

    // testi-reveal.js: the wall stays still while the bubbles leave, instead of scrolling away
    function held() {
      return (testi && parseFloat(testi.getAttribute('data-mwp-held'))) || 0;
    }
    function scrolled(vh) {
      var tr = testi.getBoundingClientRect();
      var at = START_UNIT / 192, // how far through the wall's timeline
        height = tr.height - held(), // without the extra screen the wall is held for
        units = parseFloat(testi.getAttribute('data-mwp-reveal')) || 0;
      // with the reveal (testi-reveal.js) the timeline starts at the top of the screen and has 8 more units up front
      var startTop = units ? -((at * units + 8) / (units + 8)) * height : vh - at * (height + vh);
      return startTop - tr.top;
    }
    function progress(vh) {
      if (!testi || !stage) return 1;
      var s = scrolled(vh),
        cr = contact.getBoundingClientRect();
      var total = cr.top + s - END_AT * vh;
      return total > 0 ? s / total : 1;
    }

    function assign(vh, vw) {
      var cr = contact.getBoundingClientRect();
      // pair by start/end positions so scrolling up and down picks the same bubbles
      var back = held() ? 0 : Math.max(0, scrolled(vh)); // a held wall's tiles are still where they started
      var shift = cr.top - END_AT * vh;
      var chips = Array.prototype.slice.call(testi.querySelectorAll('.testi-wall_chip')).filter(function (c) {
        return !c.closest('.testi-wall_backrow');
      });
      var all = chips.map(function (c) {
        var r = c.getBoundingClientRect();
        return { el: c, x: r.left + r.width / 2, y: r.top + r.height / 2 + back, col: colourOf(c) };
      });
      var cand = [],
        margin = PICK_MARGIN;
      for (var tries = 0; tries < 6; tries++) {
        var mx = vw * margin,
          my = vh * margin;
        cand = all.filter(function (b) {
          return b.x > -mx && b.x < vw + mx && b.y > -my && b.y < vh + my;
        });
        if (cand.length >= cells.length * 1.5) break;
        margin *= 2;
      }
      var ls = matrixOf(logo).s;
      var targets = cells.map(function (c, i) {
        var r = c.getBoundingClientRect();
        var sx = (px[i].bx - px[i].x) * pitch * ls,
          sy = (px[i].by - px[i].y) * pitch * ls;
        return { el: c, x: r.left + r.width / 2 + sx, y: r.top + r.height / 2 - shift + sy, col: colourOf(c), p: px[i] };
      });
      var list = [];
      targets.forEach(function (t, i) {
        cand.forEach(function (b, j) {
          list.push({ i: i, j: j, d: Math.hypot(t.x - b.x, t.y - b.y), same: t.col === b.col });
        });
      });
      list.sort(function (a, b) {
        return (a.same === b.same ? 0 : a.same ? -1 : 1) || a.d - b.d;
      });
      var usedT = {},
        usedB = {},
        out = [];
      list.forEach(function (p) {
        if (usedT[p.i] || usedB[p.j]) return;
        usedT[p.i] = usedB[p.j] = true;
        out.push({ cell: targets[p.i].el, px: targets[p.i].p, chip: cand[p.j].el, d: p.d });
      });
      if (!out.length) return null;
      out.sort(function (a, b) {
        return a.d - b.d;
      });
      out.forEach(function (p, k) {
        p.delay = out.length > 1 ? (SPREAD * k) / (out.length - 1) : 0;
        var cs = getComputedStyle(p.chip),
          ts = getComputedStyle(p.cell);
        p.c0 = rgb(cs.backgroundColor);
        p.c1 = rgb(ts.backgroundColor);
        p.r0 = radii(cs);
        p.r1 = radii(ts);
        p.el = document.createElement('div');
        p.el.style.cssText = 'position:absolute;left:0;top:0;will-change:transform;';
        layer.appendChild(p.el);
        p.chip.style.visibility = 'hidden';
        p.cell.style.visibility = 'hidden';
      });
      return out;
    }

    function reset() {
      armed = true;
      if (pairs) {
        pairs.forEach(function (p) {
          p.chip.style.visibility = p.cell.style.visibility = '';
        });
        pairs = null;
      }
      layer.innerHTML = '';
      layer.style.display = 'none';
      if (stage) stage.style.opacity = stage.style.visibility = '';
    }

    function flyIn(p, vh, vw) {
      if (!pairs) {
        pairs = assign(vh, vw);
        if (!pairs) return;
      }
      layer.style.display = 'block';
      if (!layerChecked) {
        layerChecked = true;
        var lr = layer.getBoundingClientRect();
        if (Math.abs(lr.top) > 1 || Math.abs(lr.left) > 1) {
          document.body.appendChild(layer);
          layer.style.zIndex = '50';
        }
      }
      stage.style.opacity = String(1 - ease(clamp(p / WALL_FADE)));
      var sm = matrixOf(stage),
        lm = matrixOf(logo),
        lo = parseFloat(getComputedStyle(logo).opacity);
      if (isNaN(lo)) lo = 1;
      var boxes = pairs.map(function (q) {
        var a = q.chip.getBoundingClientRect(),
          b = q.cell.getBoundingClientRect();
        return {
          ax: a.left + a.width / 2,
          ay: a.top + a.height / 2,
          aw: q.chip.offsetWidth * sm.s,
          ah: q.chip.offsetHeight * sm.s,
          bx: b.left + b.width / 2,
          by: b.top + b.height / 2,
          bw: q.cell.offsetWidth * lm.s,
          bh: q.cell.offsetHeight * lm.s,
        };
      });
      pairs.forEach(function (q, i) {
        var t = ease(clamp((p - q.delay) / (1 - SPREAD))),
          k = boxes[i];
        var w = lerp(k.aw, k.bw, t),
          h = lerp(k.ah, k.bh, t);
        var x = lerp(k.ax, k.bx, t) - w / 2,
          y = lerp(k.ay, k.by, t) - h / 2;
        var ang = lerp(sm.a, lm.a, t);
        var s = q.el.style;
        s.width = w + 'px';
        s.height = h + 'px';
        var spin = q.px && q.px.spin ? ' perspective(' + 120 * lm.s + 'px) rotateY(' + q.px.spin + 'deg)' : '';
        s.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + ang + 'deg)' + spin;
        s.borderRadius = [0, 1, 2, 3]
          .map(function (n) {
            return lerp(q.r0[n] * sm.s, q.r1[n] * lm.s, t) + 'px';
          })
          .join(' ');
        s.backgroundColor =
          'rgb(' +
          [0, 1, 2]
            .map(function (n) {
              return Math.round(lerp(q.c0[n], q.c1[n], t));
            })
            .join(',') +
          ')';
        s.opacity = lerp(1, lo, t);
      });
    }

    var armed = true; // below 992px: holding the bubble until Contact arrives

    var onScreen = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        onScreen = e[0].isIntersecting;
      }).observe(contact);
    } else onScreen = true;
    var lastChange = 0;

    function frame(now) {
      if (reduce.matches) {
        if (pairs || layer.style.display !== 'none') reset();
        if (shape !== 'heart' || anim) setShape('heart');
        return;
      }
      var vh = window.innerHeight,
        vw = window.innerWidth;
      var cr = contact.getBoundingClientRect();
      if (small.matches) {
        if (pairs || layer.style.display !== 'none') {
          pairs &&
            pairs.forEach(function (p) {
              p.chip.style.visibility = p.cell.style.visibility = '';
            });
          pairs = null;
          layer.innerHTML = '';
          layer.style.display = 'none';
        }
        // Contact is held in place under the wall (contact-under.js): go by the wall's edge as it leaves
        var ct = (contact.hasAttribute('data-mwp-under') ? testi.getBoundingClientRect().bottom : cr.top) / vh;
        if (!armed && ct > REARM_AT) armed = true;
        if (armed) {
          if (shape !== 'bubble' || anim) setShape('bubble');
          lastChange = now;
          if (ct <= TRIGGER_AT) armed = false;
          return;
        }
      } else {
        armed = true;
        var p = cr.top > vh * 4 ? 0 : progress(vh);
        if (p > 0 && p < 1) {
          // flying in: hold as the bubble
          if (shape !== 'bubble') startSpin('bubble', now, !SPIN_BACK);
          stepSpin(now);
          flyIn(p, vh, vw);
          lastChange = now;
          return;
        }
        if (pairs || layer.style.display !== 'none') reset();
        if (p <= 0) {
          if (shape !== 'bubble' || anim) setShape('bubble');
          lastChange = now;
          return;
        }
      }
      if (stepSpin(now)) {
        lastChange = now;
        return;
      }
      if (onScreen && now - lastChange > HOLD_MS) startSpin(shape === 'bubble' ? 'heart' : 'bubble', now);
    }

    function init() {
      wraps.forEach(function (w) {
        w.style.transition = 'none'; // the Designer's CSS transition would lag every frame
        w.style.willChange = 'transform';
      });
      measureGrid();
      setShape(reduce.matches ? 'heart' : 'bubble');
      // runs while the testimonial wall (where the fly-in starts) or Contact is within a screen
      MWP.loop(testi ? [testi, contact] : contact, frame);
    }

    var lastW = window.innerWidth;
    MWP.onResize(function () {
      // ignore toolbar-only resizes
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      reset();
      var s = shape;
      measureGrid();
      setShape(s);
    });
    init();
  })();
