// Home and Sheffield, leaving half (2 Jan 2027). The arrival half is src/arrive/sheffield-move.js.
//   Home: any link to /sheffield. The heart, the wordmark and the word that was clicked are named, so the browser carries them across.
//   Sheffield: the link over the big heart at the end (.case-wall_home). The wall's tiles are swapped for one copy of the heart, which shrinks.
// Browsers without cross-page view transitions and reduced motion just change page.
(function () {
  'use strict';
  var page = location.pathname.replace(/\/+$/, '') || '/';
  if (page !== '/' && page !== '/sheffield') return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var clicked = null;
  var undo = [];

  function target(el) {
    var a = el && el.closest && el.closest('a[href]');
    if (!a || a.target === '_blank') return null;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.hash) return null;
    var to = url.pathname.replace(/\/+$/, '') || '/';
    return page === '/' ? to === '/sheffield' && a : to === '/' && a.classList.contains('case-wall_home') && a;
  }
  function set(el, prop, value) {
    if (!el) return;
    var was = el.style[prop];
    el.style[prop] = value;
    undo.push(function () {
      el.style[prop] = was;
    });
  }

  document.addEventListener(
    'click',
    function (e) {
      clicked = null;
      window.mwpLeaving = '';
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
      var a = target(e.target);
      if (!a) return;
      clicked = a;
      window.mwpLeaving = page === '/' ? '/sheffield' : '/';
      try {
        sessionStorage.setItem('mwp-move', JSON.stringify({ to: window.mwpLeaving, t: Date.now() }));
        if (page !== '/') sessionStorage.setItem('mwp-home-still', String(Date.now())); // Home opens with its hero in place
      } catch (err) {}
    },
    true,
  );

  // the big heart as one element, drawn from the wall's coloured tiles
  function bigHeart() {
    var tiles = [].slice.call(document.querySelectorAll('.case-wall .folio-wall_tile.is-raspberry, .case-wall .folio-wall_tile.is-coral, .case-wall .folio-wall_tile.is-teal'));
    var rs = tiles.map(function (t) {
      return t.getBoundingClientRect();
    });
    if (!rs.length || !rs[0].width) return;
    var l = Math.min.apply(0, rs.map(function (r) { return r.left; }));
    var t = Math.min.apply(0, rs.map(function (r) { return r.top; }));
    var right = Math.max.apply(0, rs.map(function (r) { return r.right; }));
    var bottom = Math.max.apply(0, rs.map(function (r) { return r.bottom; }));
    var copy = document.createElement('div');
    copy.className = 'mwp-move_heart';
    copy.setAttribute('aria-hidden', 'true');
    copy.style.cssText = 'left:' + l + 'px;top:' + t + 'px;width:' + (right - l) + 'px;height:' + (bottom - t) + 'px';
    tiles.forEach(function (tile, n) {
      var s = getComputedStyle(tile);
      var i = document.createElement('i');
      i.style.cssText =
        'left:' + (rs[n].left - l) + 'px;top:' + (rs[n].top - t) + 'px;width:' + rs[n].width + 'px;height:' + rs[n].height + 'px;background:' + s.backgroundColor + ';border-radius:' + (parseFloat(s.borderTopLeftRadius) * rs[n].width) / tile.offsetWidth + 'px';
      copy.appendChild(i);
    });
    document.documentElement.appendChild(copy);
    // where it leaves from, for Home (src/arrive/sheffield-move.js)
    try {
      var note = JSON.parse(sessionStorage.getItem('mwp-move'));
      note.heart = [l, t, right - l, bottom - t];
      sessionStorage.setItem('mwp-move', JSON.stringify(note));
    } catch (e) {}
    undo.push(function () {
      copy.remove();
    });
    set(document.querySelector('.case-wall .folio-wall_stage'), 'visibility', 'hidden');
  }

  addEventListener('pageswap', function (e) {
    if (!e.viewTransition || !clicked) return;
    var to = e.activation && e.activation.entry && new URL(e.activation.entry.url).pathname.replace(/\/+$/, '');
    if ((to || '/') !== window.mwpLeaving) return;
    if (page === '/') {
      set(document.querySelector('.hero .mwp-logo'), 'viewTransitionName', 'mwp-heart');
      set(document.querySelector('.hero .hero-wordmark'), 'viewTransitionName', 'mwp-wordmark');
      if (clicked.textContent.trim() === 'Sheffield') {
        set(clicked, 'display', 'inline-block'); // one box, without its dotted line
        set(clicked, 'textDecoration', 'none');
        set(clicked, 'viewTransitionName', 'mwp-word');
      }
    } else bigHeart();
  });
  addEventListener('pageshow', function () {
    undo.splice(0).forEach(function (f) {
      f();
    });
    clicked = null;
    window.mwpLeaving = '';
  });

  // have the next page waiting, so it starts at once
  var fetched = false;
  document.addEventListener(
    'pointerover',
    function (e) {
      var a = !fetched && target(e.target);
      if (!a) return;
      fetched = true;
      var l = document.createElement('link');
      l.rel = 'prefetch';
      l.href = a.href;
      document.head.appendChild(l);
    },
    { passive: true },
  );
})();
