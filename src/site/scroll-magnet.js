// Scroll magnet (desktop): sections with the attribute data-snap catch a downward scroll at their start, keeping its speed
// and absorbing the trackpad's leftover coasting; a slow scroll that stops just short of (or just past) a start glides the
// last bit. data-snap="" catches at the top; a number lands that many screen heights in (data-snap="1").
// data-snap-ahead="0.9" gives one section its own settle zone before it (screen heights) in place of the Tuning default.
// Such a section also takes over a coasting scroll that would run out inside that zone, so it never stops and restarts.
// Off for reduced motion and while the menu is open; menu jumps are never caught.
(function () {
  'use strict';
  // --- SETTINGS ---
  var CATCH = MWP.tune('magnet-catch-on-1-or-0', 1) !== 0; // false = settle only (v1 behaviour)
  var QUIET_MS = MWP.tune('magnet-coast-absorb-ms', 220); // after a catch, coasting is absorbed until the wheel has been quiet this long (ms),
  // or until a NEW scroll starts (the wheel speeds up again) - then scrolling is free again
  var ABSORB_MAX = MWP.tune('magnet-absorb-limit-ms', 2500); // safety: never hold for longer than this (ms)
  var MIN_GLIDE = MWP.tune('magnet-glide-shortest-s', 0.35); // catch deceleration time limits (s) - the actual time matches the incoming speed
  var MAX_GLIDE = MWP.tune('magnet-glide-longest-s', 1.1);
  var AHEAD = MWP.tune('magnet-settle-zone-before-screens', 0.35); // settle zone before a section (screen heights)
  var PAST = MWP.tune('magnet-settle-zone-after-screens', 0.2); // settle zone after a section start (screen heights)
  var REST_MS = MWP.tune('magnet-settle-wait-ms', 140); // settle: how long the scroll must be still first
  var MIN_WIDTH = 992; // only at this width and up
  // ---
  var desktop = window.matchMedia('(min-width: ' + MIN_WIDTH + 'px)');
  var reduce = MWP.reduce;
  var armed = false,
    down = false,
    lastY = window.scrollY,
    timer = 0,
    gliding = false;
  var moving = false,
    startY = 0;
  var absorbing = false,
    absorbStart = 0,
    lastWheel = 0,
    lastDelta = 0,
    glideDone = true;
  var coast = { last: 0, peak: 0, falls: 0, t: 0 }; // the wheel's recent downward deltas
  var prevX = 0,
    prevT = 0;

  // Has the push finished? Trackpad coasting only ever slows; a mouse wheel's equal notches never count.
  function trackCoast(d) {
    var now = performance.now();
    if (d <= 0 || now - coast.t > 200) {
      coast.peak = 0;
      coast.falls = 0;
    } else if (d > coast.last * 1.2 + 2) {
      coast.falls = 0;
    } else if (d < coast.last) {
      coast.falls++;
    }
    coast.peak = Math.max(coast.peak, d);
    coast.last = d;
    coast.t = now;
  }
  function coasting() {
    return coast.falls >= 4 && coast.last < coast.peak * 0.6;
  }
  // From the incoming speed (m = start slope, 0 to 3) to a standstill, with no jump in speed.
  function carryEase(m) {
    return function (t) {
      return m * t + (3 - 2 * m) * t * t + (m - 2) * t * t * t;
    };
  }

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  function active() {
    var l = window.lenis;
    return desktop.matches && !reduce.matches && !(l && l.isStopped);
  }
  function starts() {
    // absolute scroll position (y) and settle zone (ahead) of each data-snap section's start (a GSAP pin's .pin-spacer if it has one)
    var out = [];
    document.querySelectorAll('[data-snap]').forEach(function (el) {
      if (!el.offsetHeight) return; // hidden at this breakpoint
      var p = el.parentElement,
        h = p && p.classList.contains('pin-spacer') ? p : el;
      var at = parseFloat(el.getAttribute('data-snap')) || 0; // optional: land this many screen heights INTO the section
      var own = parseFloat(el.getAttribute('data-snap-ahead')) || 0;
      out.push({
        y: window.scrollY + h.getBoundingClientRect().top + at * window.innerHeight,
        ahead: own || AHEAD,
        carry: own > 0,
      });
    });
    return out;
  }

  // ---- 1. CATCH ----
  function onLenisScroll(l) {
    var now = performance.now(),
      speed = now > prevT && now - prevT < 100 ? ((l.animatedScroll - prevX) / (now - prevT)) * 1000 : 0; // px per second
    prevX = l.animatedScroll;
    prevT = now;
    if (!CATCH || !armed || absorbing || gliding || !active()) return;
    var x = l.animatedScroll,
      target = l.targetScroll;
    if (!(target > x + 1)) return; // only while heading down
    var hit = null,
      early = null,
      list = starts();
    list.forEach(function (snap) {
      var s = snap.y;
      if (x < s - 1 && target > s + 1 && (hit === null || s < hit)) hit = s;
    });
    // carry: coasting that would run out inside a data-snap-ahead zone is taken in while still moving
    if (hit === null && speed > 0 && coasting()) {
      list.forEach(function (snap) {
        var s = snap.y;
        if (snap.carry && x < s - 1 && target >= s - snap.ahead * window.innerHeight) {
          if (early === null || s < early) early = s;
        }
      });
      hit = early;
    }
    if (hit === null) return;
    // keep the incoming speed: an ease-out curve starts at 3 x (distance / time), so pick the time that matches
    var dist = hit - x,
      v = early === null ? Math.abs(l.velocity || 0) * 60 : speed; // px per second
    var dur = v > 1 ? (3 * dist) / v : MAX_GLIDE; // seconds
    dur = Math.min(MAX_GLIDE, Math.max(MIN_GLIDE, dur));
    var ease = early === null ? easeOut : carryEase(Math.min(3, (v * dur) / dist));
    armed = false;
    absorbing = true;
    glideDone = false;
    absorbStart = lastWheel = performance.now();
    lastDelta = Infinity;
    if (location.origin === 'https://madewithpixels-dev.webflow.io') {
      window.dispatchEvent(
        new CustomEvent('mwp:scroll-motion', {
          detail: {
            kind: 'catch',
            from: x,
            position: hit,
            durationMs: dur * 1000,
            incomingPxPerSecond: v,
          },
        }),
      );
    }
    l.scrollTo(hit, {
      duration: dur,
      easing: ease,
      force: true,
      onComplete: function () {
        glideDone = true;
      },
    });
    setTimeout(
      function () {
        glideDone = true;
      },
      dur * 1000 + 150,
    ); // in case onComplete doesn't fire
    requestAnimationFrame(release);
  }
  function release() {
    var now = performance.now();
    if (!absorbing) return; // a new scroll already released it
    if (glideDone && (now - lastWheel > QUIET_MS || now - absorbStart > ABSORB_MAX)) {
      absorbing = false;
      return;
    }
    requestAnimationFrame(release);
  }
  // Wheel events reach this before Lenis (capture on window). While absorbing, the coasting is swallowed.
  window.addEventListener(
    'wheel',
    function (e) {
      if (absorbing) {
        var d = Math.abs(e.deltaY);
        // coasting only ever slows down; a wheel that speeds up again (once the catch has finished) is a new scroll
        if (glideDone && d > lastDelta * 1.5 + 4) {
          absorbing = false;
        } else {
          lastDelta = Math.min(lastDelta, d); // the slowest coasting seen - a new flick stands out against it
          lastWheel = performance.now();
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
      }
      armed = true;
      gliding = false;
      trackCoast(e.deltaY);
    },
    { passive: false, capture: true },
  );

  // ---- 2. SETTLE ----
  function check() {
    moving = false;
    if (!armed || !down || gliding || absorbing || !active()) return;
    var vh = window.innerHeight,
      y = window.scrollY,
      best = null;
    starts().forEach(function (snap) {
      var s = snap.y;
      var top = s - y; // the section start, measured from the screen top
      var startedAbove = startY < s - 2; // never pull someone back who was already inside the section
      if (startedAbove && top <= snap.ahead * vh && top >= -PAST * vh && Math.abs(top) > 2) {
        if (best === null || Math.abs(top) < Math.abs(best)) best = top;
      }
    });
    if (best === null) return;
    armed = false;
    var dur = 0.45 + Math.min(1, Math.abs(best) / (Math.max(AHEAD, PAST) * vh)) * 0.45;
    var l = window.lenis;
    if (l && l.scrollTo) {
      gliding = true;
      l.scrollTo(y + best, {
        duration: dur,
        easing: MWP.ease,
        onComplete: function () {
          gliding = false;
        },
      });
      setTimeout(
        function () {
          gliding = false;
        },
        dur * 1000 + 200,
      );
    } else {
      window.scrollTo({ top: y + best, behavior: 'smooth' });
    }
  }
  window.addEventListener(
    'scroll',
    function () {
      var y = window.scrollY;
      if (!moving) {
        moving = true;
        startY = lastY;
      }
      if (y !== lastY) down = y > lastY;
      lastY = y;
      clearTimeout(timer);
      timer = setTimeout(check, REST_MS);
    },
    { passive: true },
  );
  window.addEventListener(
    'touchmove',
    function () {
      armed = true;
    },
    { passive: true },
  );
  window.addEventListener('keydown', function (e) {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Spacebar', 'End', 'Home'].indexOf(e.key) > -1) armed = true;
  });

  MWP.lenis(function (l) {
    l.on('scroll', onLenisScroll);
  });
})();
