/* Reload in place when a breakpoint is crossed (26 Dec 2026). Used by Home and Sheffield.
   Why: when a phone or tablet is turned, Webflow rebuilds every scroll animation part-way through the page. It sends the page to the
   top, and some sections come back broken (Pricing on a phone: empty colour blocks). A fresh load is always right.
   What it does: notes the section in view and how far through it the visitor is; when the width settles in a different Webflow band,
   covers the page (the menu-arrival cover), reloads once, and goes back to the same place before the cover lifts.
   It never reloads while a form has something in it: it only goes back to the place. Not used in lite mode (nothing to rebuild).
   It stops after two reloads in a row, so it can never loop. The Pricing height switch (pricing-stacked-switch.js) reloads through
   window.mwpReloadInPlace too, so the place is kept there as well.
   A toolbar sliding away or the keyboard opening changes the height only, so neither can set it off.
   The cover on the new page is put up before first paint by src/arrive/keep-place-cover.js. Same key name in both files. */
(function () {
  var KEY = 'mwp-keep-place';
  var SETTLE_MS = 350; // the width must hold still this long (phone-landscape.js changes it just after the phone turns)
  var root = document.documentElement;
  var bands = [991, 767, 479].map(function (w) {
    return matchMedia('(max-width: ' + w + 'px)');
  });
  function band() {
    return bands.filter(function (q) {
      return q.matches;
    }).length; // 0 desktop, 1 tablet, 2 mobile landscape, 3 mobile portrait
  }

  // ---- where the visitor is
  // Every section's place on the page. Sticky ones are let go while measuring (their position moves with the scroll), and the
  // result is kept until the page changes size, so scrolling only does sums.
  var kept = null;
  var keptFor = '';
  function boxes() {
    var sig = window.innerWidth + '/' + root.scrollHeight;
    if (kept && sig === keptFor) return kept;
    var outers = [].map.call(document.querySelectorAll('.hero-panel, .content-main section'), function (el) {
      return el.closest('.pin-spacer') || el;
    });
    var stuck = [];
    outers.forEach(function (el) {
      for (; el && el !== document.body; el = el.parentElement)
        if (stuck.indexOf(el) < 0 && getComputedStyle(el).position === 'sticky') stuck.push(el);
    });
    var styles = stuck.map(function (el) {
      var was = el.style.cssText;
      el.style.position = 'relative';
      el.style.top = el.style.bottom = 'auto';
      return was;
    });
    var y = window.scrollY;
    kept = outers.map(function (el) {
      var r = el.getBoundingClientRect();
      return r.height ? { top: r.top + y, height: r.height } : null;
    });
    stuck.forEach(function (el, i) {
      el.style.cssText = styles[i];
    });
    keptFor = sig;
    return kept;
  }
  function read() {
    var y = window.scrollY;
    var found = [];
    if (y < window.innerHeight * 0.5) return found; // still in the hero: the top will do
    boxes().forEach(function (b, i) {
      if (b && y >= b.top - 1 && y < b.top + b.height) found.push([i, (y - b.top) / b.height]);
    });
    return found;
  }
  function find(place) {
    kept = null;
    var all = boxes();
    for (var k = place.length - 1; k >= 0; k--) {
      var b = all[place[k][0]];
      if (b) return Math.round(b.top + place[k][1] * b.height);
    }
    return 0;
  }
  function goTo(y) {
    if (window.lenis) window.lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  }

  // ---- the cover
  function cover() {
    root.classList.remove('mwp-landed');
    root.classList.add('mwp-arriving');
  }
  function uncover() {
    root.classList.add('mwp-landed');
    setTimeout(function () {
      root.classList.remove('mwp-arriving', 'mwp-landed');
    }, 600);
  }

  // The hero is sticky, so its opening animation would show through further down the page. Once back at a place below it, finish
  // Webflow's page-load timeline (logo, heading, menu buttons) at once; the redraw that follows puts the scrolled state back on top.
  var heroDone = false;
  function finishHero() {
    var g = window.gsap;
    var mark = document.querySelector('.hero .hero-h1');
    if (heroDone || !g || !mark) return;
    g.globalTimeline.getChildren(false, false, true).forEach(function (t) {
      if (t.scrollTrigger || t.totalDuration() > 60) return;
      var inIt = t.getChildren(true, true, false).some(function (k) {
        return k.targets().indexOf(mark) > -1;
      });
      if (!inIt) return;
      heroDone = true;
      t.progress(1);
    });
  }

  // go back to the place once the page has stopped changing, redraw the scroll animations there, then lift the cover
  function restore(place, done) {
    var began = performance.now();
    var last = '';
    var since = began;
    (function wait() {
      var ST = window.ScrollTrigger;
      var count = ST && ST.getAll ? ST.getAll().length : 0;
      var sig = count + '/' + root.scrollHeight;
      var now = performance.now();
      if (sig !== last) {
        last = sig;
        since = now;
      }
      var ready = document.readyState === 'complete' && count > 0 && now - since >= 500;
      if (!ready && now - began < 3500) return setTimeout(wait, 100);
      if (place.length) goTo(find(place));
      if (!ready && place.length) correctLater(place, window.scrollY);
      var landed = performance.now();
      (function hold() {
        if (place.length) finishHero();
        if (ST) ST.update();
        if (window.mwpPlayInOrder) window.mwpPlayInOrder();
        if (performance.now() - landed < 450) return requestAnimationFrame(hold);
        uncover();
        done();
      })();
    })();
  }

  // slow connection: the page was still loading when the cover had to lift, so land again once it has loaded, unless the visitor has moved
  function correctLater(place, landedAt) {
    if (document.readyState === 'complete') return;
    window.addEventListener('load', function () {
      setTimeout(function () {
        if (Math.abs(window.scrollY - landedAt) < 5) goTo(find(place));
      }, 1000);
    });
  }

  // ---- a form with something in it (or being typed in) is never thrown away
  function formInUse() {
    var a = document.activeElement;
    if (a && a.matches('input, textarea, select')) return true;
    return [].some.call(document.querySelectorAll('form input, form textarea'), function (f) {
      if (/^(hidden|submit|button|reset)$/.test(f.type)) return false;
      return f.type === 'checkbox' || f.type === 'radio' ? f.checked !== f.defaultChecked : f.value !== f.defaultValue;
    });
  }

  var busy = true; // until the page has settled, positions mean nothing
  var was = band();
  var place = [];
  var timer = 0;
  var chain = 0; // reloads in a row

  // Safari changes the width and moves the scroll itself before it reports the new breakpoint, so the first sign of a turn
  // (the orientation event, or any other width) stops the note-taking: the last place noted is where the visitor really was.
  var wide = window.innerWidth;
  var turned = -1e4;
  function note() {
    if (busy || window.innerWidth !== wide || band() !== was || performance.now() - turned < 1000) return;
    place = read();
  }
  window.addEventListener('orientationchange', function () {
    turned = performance.now();
  });
  // a new width inside the same band (a desktop window being resized): carry on from there
  function sameBand() {
    if (busy || band() !== was || window.innerWidth === wide) return;
    wide = window.innerWidth;
    note();
  }
  function reload() {
    if (chain >= 2) return false;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), place: place, n: chain + 1 }));
    } catch (e) {
      return false; // no storage: a reload would lose the place
    }
    // The turn has already sent the page to the top, so that is what gets remembered on leaving, and the hero intro (the heart, in the
    // faulty-terminal repo) would play again behind the section. It skips itself when the page opens further down: say so. Added now so
    // it runs after back-button.js, which saves the same key on leaving.
    if (place.length)
      window.addEventListener('pagehide', function () {
        try {
          sessionStorage.setItem(location.pathname === '/' ? 'mwp-home-y' : 'mwp-page-y', String(4 * Math.max(screen.width, screen.height)));
        } catch (e) {}
      });
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search); // or the #section would win
    location.reload();
    return true;
  }
  function settled() {
    if (band() === was) return back(); // turned back again before it settled
    inPlace();
  }
  function inPlace() {
    clearTimeout(timer);
    if (formInUse() || !reload()) back();
  }
  window.mwpReloadInPlace = function () {
    if (!ready) return location.reload();
    if (!busy) {
      busy = true;
      cover();
    }
    inPlace();
  };
  function back() {
    was = band();
    wide = window.innerWidth;
    restore(place, function () {
      busy = false;
      note();
    });
  }
  function crossed() {
    if (!ready || root.hasAttribute('data-lite')) return;
    if (!busy) {
      busy = true;
      cover();
    }
    clearTimeout(timer);
    timer = setTimeout(settled, SETTLE_MS);
  }

  var ready = false;
  function start() {
    ready = true;
    busy = false;
    if (band() !== was) return crossed(); // turned while the page was loading
    wide = window.innerWidth;
    note();
    setTimeout(function () {
      chain = 0; // it held still: the next turn starts a new count
    }, 3000);
  }

  var saved = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY));
    sessionStorage.removeItem(KEY);
  } catch (e) {}
  if (saved && Date.now() - saved.t < 15000 && !root.hasAttribute('data-lite')) {
    place = saved.place || [];
    chain = saved.n || 1;
    restore(place, function () {
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
      // ScrollTrigger notes the setting as it starts and puts it back on every refresh: if it noted 'manual', the visitor's next
      // refresh would open at the top
      if (window.ScrollTrigger && ScrollTrigger.clearScrollMemory) ScrollTrigger.clearScrollMemory('auto');
      start();
    });
  } else {
    if (root.classList.contains('mwp-arriving') && !location.hash) uncover();
    if (document.readyState === 'complete') setTimeout(start, 500);
    else
      window.addEventListener('load', function () {
        setTimeout(start, 500);
      });
  }

  bands.forEach(function (q) {
    q.addEventListener('change', crossed);
  });
  MWP.onScroll(note);
  MWP.onResize(sameBand);
  // turned while the visitor was on another page, then came back to a kept copy of this one
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && band() !== was) crossed();
  });
})();
