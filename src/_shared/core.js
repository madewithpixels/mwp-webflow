// Shared core (window.MWP, docs/shared-core.md): one scroll dispatcher, one debounced resize, frame loops that sleep off screen,
// ready signals and helpers. Page scripts register here instead of adding their own listeners and polls.
// In both arrive.min.js and site.min.js: arrive normally sets it up; if that file ever fails to load, site does, so the rest still runs.
(function () {
  if (window.MWP) return; // already set up by the other bundle
  var scrollFns = [],
    resizeFns = [],
    layoutFns = [],
    lastY = null,
    queued = false,
    rt;
  function call(list) {
    for (var i = 0; i < list.length; i++) {
      try {
        list[i]();
      } catch (e) {
        console.error(e);
      }
    }
  }
  // onScroll(fn, el): fn rests while el is more than a screen away. It still runs once whenever el goes from above to near to below
  // (or back, or straight past in a jump), so the section is always left in its finished state. el's place on the page is measured
  // once and again after a layout change, not on every frame.
  function rests(fn, el) {
    var top, bottom, side;
    function run(force) {
      if (top === undefined) {
        var p = el.parentElement,
          r = (p && p.classList.contains('pin-spacer') ? p : el).getBoundingClientRect(); // a pinned section moves; its spacer doesn't
        top = r.top + window.scrollY;
        bottom = r.bottom + window.scrollY;
      }
      var y = window.scrollY,
        vh = window.innerHeight;
      var now = bottom === top ? 0 : y + 2 * vh < top ? -1 : y - vh > bottom ? 1 : 0; // no size (hidden): never rest
      if (force === true || now === 0 || now !== side) {
        side = now;
        fn();
      }
    }
    layoutFns.push(function () {
      top = undefined;
      run();
    });
    return run;
  }
  // the page got longer or shorter, or ScrollTrigger re-measured its pins
  function layout() {
    call(layoutFns);
  }
  // at most once per scroll position; inside Lenis's own callback while it scrolls (no frame of lag)
  function dispatch(force) {
    var y = window.scrollY;
    if (!force && y === lastY) return;
    lastY = y;
    for (var i = 0; i < scrollFns.length; i++) {
      try {
        scrollFns[i](force);
      } catch (e) {
        console.error(e);
      }
    }
  }
  addEventListener(
    'scroll',
    function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        dispatch();
      });
    },
    { passive: true },
  );
  addEventListener(
    'resize',
    function () {
      dispatch(true);
      clearTimeout(rt);
      rt = setTimeout(
        function () {
          call(resizeFns);
        },
        M.tune('resize-wait-ms', 150),
      );
    },
    { passive: true },
  );
  // fn(value) once test() returns something (checked every 100ms for up to 10s)
  function when(test, fn) {
    var n = 0;
    (function check() {
      var v = test();
      if (v) fn(v);
      else if (++n < 100) setTimeout(check, 100);
    })();
  }
  var M = (window.MWP = {
    desktop: matchMedia('(min-width: 992px)'),
    reduce: matchMedia('(prefers-reduced-motion: reduce)'),
    // fn on every scroll frame (and on resize); with an element, only while that element is within a screen of the viewport
    onScroll: function (fn, el) {
      scrollFns.push(
        el
          ? rests(fn, el)
          : function () {
              fn();
            },
      );
    },
    onResize: function (fn) {
      resizeFns.push(fn);
    },
    // fn when the page's length changes or ScrollTrigger re-measures
    onLayout: function (fn) {
      layoutFns.push(fn);
    },
    lenis: function (fn) {
      when(function () {
        return window.lenis && window.lenis.on ? window.lenis : null;
      }, fn);
    },
    scrollTrigger: function (fn) {
      when(function () {
        return window.ScrollTrigger && window.ScrollTrigger.getAll ? window.ScrollTrigger : null;
      }, fn);
    },
    // fn(now) every frame, only while el (or one of several) is within a screen of the viewport
    loop: function (el, fn) {
      var els = !el ? [] : el.nodeType ? [el] : Array.prototype.slice.call(el),
        near = new Set();
      var on = !els.length || !('IntersectionObserver' in window),
        running = false;
      function tick(now) {
        if (!on) return (running = false);
        fn(now);
        requestAnimationFrame(tick);
      }
      function start() {
        if (on && !running) {
          running = true;
          requestAnimationFrame(tick);
        }
      }
      if (on) start();
      else {
        var io = new IntersectionObserver(
          function (list) {
            list.forEach(function (e) {
              if (e.isIntersecting) near.add(e.target);
              else near.delete(e.target);
            });
            on = near.size > 0;
            start();
          },
          { rootMargin: '100% 0px' },
        );
        els.forEach(function (x) {
          io.observe(x);
        });
      }
    },
    // a number from the Webflow Variables collection "Tuning" (CSS name --_tuning---<name>), else the fallback
    tune: function (name, fallback) {
      var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--_tuning---' + name));
      return v === v ? v : fallback;
    },
    clamp: function (x) {
      return x < 0 ? 0 : x > 1 ? 1 : x;
    },
    lerp: function (a, b, t) {
      return a + (b - a) * t;
    },
    ease: function (x) {
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    },
  });
  M.lenis(function (l) {
    l.on('scroll', function () {
      dispatch();
    });
  });
  M.scrollTrigger(function (ST) {
    ST.addEventListener('refresh', layout);
  });
  // this runs in the head, before there is a body to watch
  function watch() {
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(document.body);
  }
  if (document.body) watch();
  else addEventListener('DOMContentLoaded', watch);
})();
