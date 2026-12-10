// Scroll magnet (desktop): sections with the attribute data-snap catch a downward scroll at their start, keeping its speed
// and absorbing the trackpad's leftover coasting; a slow scroll that stops just short of (or just past) a start glides the
// last bit. data-snap="" catches at the top; a number lands that many screen heights in (data-snap="1").
// data-snap-progress="0.5" on a pinned section catches that far through its pin.
// data-snap-ahead="1.4" gives one section its own settle zone before its start (screen heights), in place of the Tuning default.
// data-snap-wait="300" is how long the scroll must be still before settling on that section (ms), in place of the Tuning default.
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

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  function active() {
    var l = window.lenis;
    return desktop.matches && !reduce.matches && !(l && l.isStopped);
  }
  var longZones = [],
    waits = []; // sections with their own settle wait: where each starts, and how long (ms)
  function waitFor(s) {
    for (var i = 0; i < waits.length; i++) if (Math.abs(waits[i].at - s) < 1) return waits[i].ms;
    return REST_MS;
  }
  // the first check comes after the shortest wait on the page; a longer one is then seen out in check()
  var FIRST_MS = REST_MS;
  document.querySelectorAll('[data-snap-wait]').forEach(function (el) {
    var ms = parseFloat(el.getAttribute('data-snap-wait'));
    if (ms >= 0 && ms < FIRST_MS) FIRST_MS = ms;
  });
  function zone(s) {
    for (var i = 0; i < longZones.length; i++) if (longZones[i].at === s) return longZones[i].ahead;
    return AHEAD;
  }
  function starts() {
    // absolute scroll position of each data-snap section's start (a GSAP pin's .pin-spacer if it has one)
    var out = [];
    longZones = []; // sections with their own settle zone: where each starts, and how far before it (screens)
    waits = [];
    document.querySelectorAll('[data-snap-progress]').forEach(function (el) {
      var spacer = el.parentElement;
      if (!spacer || !spacer.classList.contains('pin-spacer')) return; // not pinned at this size
      var p = parseFloat(el.getAttribute('data-snap-progress')) || 0;
      out.push(window.scrollY + spacer.getBoundingClientRect().top + p * (spacer.offsetHeight - el.offsetHeight));
    });
    document.querySelectorAll('[data-snap]').forEach(function (el) {
      if (!el.offsetHeight) return; // hidden at this breakpoint
      var p = el.parentElement,
        h = p && p.classList.contains('pin-spacer') ? p : el;
      // an element INSIDE a pinned section is caught where the pin lets go (while pinned its own position just follows the scroll)
      var held = 0,
        spacer = h === el && el.closest('.pin-spacer');
      if (spacer && spacer.firstElementChild) {
        var pinned = spacer.firstElementChild;
        h = spacer;
        held = spacer.offsetHeight - pinned.offsetHeight + el.getBoundingClientRect().top - pinned.getBoundingClientRect().top;
      }
      var at = parseFloat(el.getAttribute('data-snap')) || 0; // optional: land this many screen heights INTO the section
      var start = window.scrollY + h.getBoundingClientRect().top + held + at * window.innerHeight;
      var ahead = parseFloat(el.getAttribute('data-snap-ahead'));
      if (ahead > 0) longZones.push({ at: start, ahead: ahead });
      var ms = parseFloat(el.getAttribute('data-snap-wait'));
      if (ms >= 0) waits.push({ at: start, ms: ms });
      out.push(start);
    });
    return out;
  }

  // ---- 1. CATCH ----
  function onLenisScroll(l) {
    if (!CATCH || !armed || absorbing || gliding || !active()) return;
    var x = l.animatedScroll,
      target = l.targetScroll;
    if (!(target > x + 1)) return; // only while heading down
    var hit = null;
    starts().forEach(function (s) {
      if (x < s - 1 && target > s + 1 && (hit === null || s < hit)) hit = s;
    });
    if (hit === null) return;
    // keep the incoming speed: an ease-out curve starts at 3 x (distance / time), so pick the time that matches
    var dist = hit - x,
      v = Math.abs(l.velocity || 0) * 60; // px per second
    var dur = v > 1 ? (3 * dist) / v : MAX_GLIDE; // seconds
    dur = Math.min(MAX_GLIDE, Math.max(MIN_GLIDE, dur));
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
      easing: easeOut,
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
    },
    { passive: false, capture: true },
  );

  // ---- 2. SETTLE ----
  function check(waited) {
    moving = false;
    if (!armed || !down || gliding || absorbing || !active()) return;
    var vh = window.innerHeight,
      y = window.scrollY,
      best = null;
    starts().forEach(function (s) {
      var top = s - y; // the section start, measured from the screen top
      var startedAbove = startY < s - 2; // never pull someone back who was already inside the section
      if (startedAbove && top <= zone(s) * vh && top >= -PAST * vh && Math.abs(top) > 2) {
        if (best === null || Math.abs(top) < Math.abs(best)) best = top;
      }
    });
    if (best === null) return;
    var need = waitFor(y + best);
    if (need > waited) {
      timer = setTimeout(check, need - waited, need);
      return;
    }
    armed = false;
    var dur = 0.45 + Math.min(1, Math.abs(best) / (Math.max(AHEAD, PAST) * vh)) * 0.45;
    // a long pull (data-snap-ahead) takes longer, so what is tied to the scroll can still be seen
    dur += Math.min(0.7, Math.max(0, best / vh - AHEAD) * 0.6);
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
      timer = setTimeout(check, FIRST_MS, FIRST_MS);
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
