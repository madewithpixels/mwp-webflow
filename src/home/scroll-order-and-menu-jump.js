/* Scroll animation redraw order + menu jump and hash landing (was Home head inline script). Contains the heatmap recordNavigationJump hook: do not edit.. Cut unchanged. */
  // Scroll animations: sticky ancestors are unstuck while measuring; after any re-measure, scrubbed animations are redrawn in page order.
  // window.mwpPlayInOrder (menu jumps) also redraws from the end at the very start (stops the H1 showing over the hero).
  (function () {
    function stickies(el) {
      var out = [];
      while (el && el !== document.body) {
        if (getComputedStyle(el).position === 'sticky') out.push(el);
        el = el.parentElement;
      }
      return out;
    }
    function playInOrder(fromJump) {
      var ST = window.ScrollTrigger;
      if (!ST || !ST.getAll) return;
      ST.getAll()
        .filter(function (s) {
          return s.vars && s.vars.scrub && s.animation;
        })
        .sort(function (a, b) {
          return a.start - b.start;
        })
        .forEach(function (s) {
          var tw = s.getTween && s.getTween();
          if (tw) tw.progress(1);
          var a = s.animation;
          var total = a.totalDuration();
          var at = total * s.progress;
          // end first, so the redraw runs backwards (after a re-measure only part-way: Safari hero stutter)
          if (at < total && (fromJump || at > 0)) a.render(total, true, true);
          a.render(at, true, true);
        });
    }
    window.mwpPlayInOrder = function () {
      playInOrder(true);
    };
    var queued = false;
    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        playInOrder(false);
      });
    }
    function wrap(st) {
      if (st.__mwpWrapped || typeof st.refresh !== 'function') return;
      st.__mwpWrapped = true;
      var measure = st.refresh;
      st.refresh = function () {
        var list = st.trigger ? stickies(st.trigger) : [];
        list.forEach(function (e) {
          e.style.position = 'relative';
          e.style.top = 'auto';
          e.style.bottom = 'auto';
        });
        try {
          return measure.apply(this, arguments);
        } finally {
          list.forEach(function (e) {
            e.style.position = e.style.top = e.style.bottom = '';
          });
          queue();
        }
      };
    }
    MWP.scrollTrigger(function (ST) {
      function wrapAll() {
        ST.getAll().forEach(wrap);
      }
      // wait until Webflow has built its scroll animations, wrap them, re-measure once
      function whenBuilt() {
        var last = -1,
          same = 0,
          tries = 0;
        (function check() {
          var count = ST.getAll().length;
          if (count > 0 && count === last) same++;
          else same = 0;
          last = count;
          if (same >= 3 || ++tries > 60) {
            wrapAll();
            // only when opened part-way down (at the top it made the hero heart hitch in Safari)
            if (window.scrollY > window.innerHeight * 0.5) ST.refresh();
          } else setTimeout(check, 150);
        })();
      }
      ST.addEventListener('refresh', wrapAll);
      // Measure in page order. Webflow sets its animations up in its own order, and one measured before a pinned section further up the page
      // misses the length that pin adds: on tablets, everything after About was 3,975px early after any re-measure (27 Dec 2026).
      ST.addEventListener('refreshInit', function () {
        ST.sort();
      });
      if (document.readyState === 'complete') whenBuilt();
      else window.addEventListener('load', whenBuilt);
    });
  })();

  // Menu jump: blur, instant jump, redraw until the blur lifts. The only landing logic (don't re-add MobileNavLanding).
  // Target attributes: data-nav-offset (screens) or data-nav-progress (through a pin); suffix -medium / -small / -tiny per band; none = top.
  document.addEventListener('DOMContentLoaded', function () {
    var SETTLE_MS = MWP.tune('menu-jump-settle-ms', 450); // safety margin for the scrubs
    var menu = document.querySelector('[data-mwp-menu]');
    if (!menu) {
      document.documentElement.classList.remove('mwp-arriving');
      return;
    }

    var blur = document.createElement('div');
    blur.className = 'mwp-nav-blur';
    blur.setAttribute('aria-hidden', 'true');
    document.body.appendChild(blur);

    var jumping = false;
    function sync() {
      if (!jumping) blur.classList.toggle('is-on', menu.open);
    }
    new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ['open'] });

    function settleTimelines() {
      var ST = window.ScrollTrigger;
      if (!ST || !ST.getAll) return;
      ST.update();
      if (window.mwpPlayInOrder) window.mwpPlayInOrder();
    }

    function band() {
      var w = window.innerWidth;
      return w >= 992 ? '' : w >= 768 ? 'Medium' : w >= 479 ? 'Small' : 'Tiny';
    }

    function landing(target) {
      if (target === 0) return 0;
      var spacer = target.closest('.pin-spacer');
      var base = spacer || target;
      var y = base.getBoundingClientRect().top + window.scrollY;
      // Contact held in place under the wall (contact-under.js): land where the wall has just gone
      if (target.hasAttribute('data-mwp-under')) y = target.previousElementSibling.getBoundingClientRect().bottom + window.scrollY;
      var d = target.dataset || {};
      var b = band();
      var progress = parseFloat(d['navProgress' + b]);
      var offset = parseFloat(d['navOffset' + b]);
      if (spacer && !isNaN(progress)) {
        var pinned = spacer.firstElementChild;
        var lock = spacer.offsetHeight - (pinned ? pinned.offsetHeight : 0);
        return y + progress * Math.max(0, lock);
      }
      // reduced motion and lite have no pinned sections: an offset of a screen or more would skip real content, so land at the top
      if (offset >= 1 && (MWP.reduce.matches || document.documentElement.hasAttribute('data-lite'))) return y;
      if (!isNaN(offset)) return y + offset * window.innerHeight;
      return y;
    }

    function recordNavigationJump(y) {
      if (location.origin !== 'https://madewithpixels-dev.webflow.io') return;
      window.dispatchEvent(new CustomEvent('mwp:navigation-jump', {
        detail: { from: window.scrollY, position: y }
      }));
    }

    document.addEventListener(
      'click',
      function (e) {
        var a = e.target.closest('.mwp-css-nav_link[href]');
        if (!a) return;
        var href = a.getAttribute('href');
        var target = href === '/' ? 0 : href.charAt(0) === '#' ? document.querySelector(href) : null;
        if (target === null) return;
        e.preventDefault();
        e.stopPropagation(); // stop Webflow's anchor scroll
        jumping = true;
        blur.classList.add('is-on');
        if (menu.open) menu.open = false;
        // section links set the #hash; Home clears it
        if (history.replaceState) {
          if (href.charAt(0) === '#') history.replaceState(null, '', href);
          else if (location.hash) history.replaceState(null, '', location.pathname + location.search);
        }
        setTimeout(function () {
          var y = landing(target);
          recordNavigationJump(y);
          if (window.lenis) window.lenis.scrollTo(y, { immediate: true, force: true });
          else window.scrollTo(0, y);
          // redraw every frame while the blur is up
          var started = performance.now();
          (function hold() {
            settleTimelines();
            if (performance.now() - started < SETTLE_MS) requestAnimationFrame(hold);
            else {
              jumping = false;
              sync();
            }
          })();
        }, 0);
      },
      true,
    );

    // Hash arrival: land like the menu once the layout settles, then lift the cover. Back/forward/reload below 992px: land after 1.8s.
    var root = document.documentElement;
    var arriving = root.classList.contains('mwp-arriving');
    function uncover() {
      if (!arriving) return;
      root.classList.add('mwp-landed');
      setTimeout(function () {
        root.classList.remove('mwp-arriving', 'mwp-landed');
      }, 600);
    }
    // loaded, animations built, count + height stable for 500ms (3s max)
    function whenSettled(go) {
      var started = performance.now();
      var lastSig = '';
      var since = started;
      (function check() {
        var ST = window.ScrollTrigger;
        var n = ST && ST.getAll ? ST.getAll().length : 0;
        var sig = n + '/' + document.documentElement.scrollHeight;
        var now = performance.now();
        if (sig !== lastSig) {
          lastSig = sig;
          since = now;
        }
        if ((document.readyState === 'complete' && n > 0 && now - since >= 500) || now - started > 3000) go();
        else setTimeout(check, 100);
      })();
    }
    // On a slow load the sections above can still change height after landing. Keep to the target until the page has loaded and stayed the same
    // for 15 checks (counted, not timed: a frozen page would use up a time limit), or the visitor touches, scrolls or types.
    function follow(target) {
      var ST = null; // may load after the landing
      var inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
      var measured = 0;
      var calm = 0;
      var checks = 0;
      var was = '';
      var at = window.scrollY;
      function count() {
        measured++;
      }
      function stop() {
        checks = Infinity;
        inputs.forEach(function (n) {
          window.removeEventListener(n, stop, true);
        });
        if (ST) ST.removeEventListener('refresh', count);
      }
      inputs.forEach(function (n) {
        window.addEventListener(n, stop, { capture: true, passive: true });
      });
      (function check() {
        if (checks === Infinity) return;
        if (!ST && window.ScrollTrigger && window.ScrollTrigger.getAll) {
          ST = window.ScrollTrigger;
          ST.addEventListener('refresh', count);
        }
        var now = measured + '/' + (ST ? ST.getAll().length : 0) + '/' + root.scrollHeight;
        var same = now === was;
        was = now;
        // moved with nothing re-measured: the visitor (scrollbar, assistive tech)
        if (same && Math.abs(window.scrollY - at) > 2) return stop();
        var to = Math.min(landing(target), root.scrollHeight - window.innerHeight);
        if (Math.abs(to - window.scrollY) > 2) {
          if (window.lenis) window.lenis.scrollTo(to, { immediate: true, force: true });
          else window.scrollTo(0, to);
          settleTimelines();
        }
        at = window.scrollY;
        calm = same && document.readyState === 'complete' ? calm + 1 : 0;
        if (calm >= 15 || ++checks > 120) return stop();
        setTimeout(check, 150);
      })();
    }
    if (location.hash.length > 1 && (arriving || band() !== '')) {
      var wanted = location.hash;
      var land = function () {
        var linked = Array.prototype.some.call(document.querySelectorAll('.mwp-css-nav_link[href]'), function (l) {
          return l.getAttribute('href') === wanted;
        });
        var target = null;
        try {
          target = document.querySelector(wanted);
        } catch (err) {}
        if (!linked || !target) {
          uncover();
          return;
        }
        var y = landing(target);
        recordNavigationJump(y);
        if (window.lenis) window.lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
        var began = performance.now();
        var shown = false;
        (function hold() {
          settleTimelines();
          var t = performance.now() - began;
          if (!shown && t > 200) {
            shown = true;
            uncover();
          }
          if (t < 700) requestAnimationFrame(hold);
        })();
        follow(target);
      };
      if (arriving) whenSettled(land);
      else setTimeout(land, Math.round(MWP.tune('back-landing-delay-s', 1.8) * 1000));
    }
  });
