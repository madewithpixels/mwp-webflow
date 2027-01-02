// Home and Sheffield, arrival half (2 Jan 2027). The leaving half is src/site/sheffield-move.js; the look is in src/site/index.css.
// The heart only builds itself for someone arriving from outside. Between the two pages it is already lit:
//   Home to Sheffield: the heart settles into place, and the word "Sheffield" in the strapline grows into the title. A slate sheet with copies
//     of both stands in front until the opening is ready to be joined part-way (src/sheffield/opening.js takes the sheet away).
//   Sheffield to Home, from the big heart at the end: it shrinks to Home's own, which opens as it does from the menu (home-still.js).
//   Any other way in from this site, or Back: no heart animation, just the slate sheet or cover.
// The copies are drawn from what is on the page, so a change of size, colour or font in the Designer carries over.
(function () {
  'use strict';
  var KEY = 'mwp-move';
  var page = location.pathname.replace(/\/+$/, '') || '/';
  var move = null;
  try {
    move = JSON.parse(sessionStorage.getItem(KEY));
    sessionStorage.removeItem(KEY);
  } catch (e) {}
  if (move && (move.to !== page || Date.now() - move.t > 15000)) move = null;
  if ((page !== '/' && page !== '/sheffield') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var root = document.documentElement;
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var back = !!nav && nav.type === 'back_forward';
  var inside = !!nav && nav.type === 'navigate' && document.referrer.indexOf(location.origin + '/') === 0;
  if (!move && !back && !inside) return;
  window.mwpMove = !!move; // view-transition.js leaves this one alone

  function box(cls) {
    var el = document.createElement('div');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    return root.appendChild(el);
  }
  // a flat copy of the heart, pixel for pixel, where it comes to rest: the opening may already have moved it to its starting place
  function copyHeart(into) {
    var logo = document.querySelector('.mwp-logo');
    if (!logo) return;
    var held = page === '/' ? [] : [logo, logo.closest('.mwp-logo_place')].filter(Boolean);
    var was = held.map(function (el) {
      var css = el.style.cssText;
      el.style.transform = el.style.translate = el.style.scale = el.style.rotate = 'none';
      return css;
    });
    var r = logo.getBoundingClientRect();
    var copy = document.createElement('div');
    copy.className = 'mwp-move_heart';
    copy.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    logo.querySelectorAll('.pixel').forEach(function (p) {
      var s = getComputedStyle(p);
      if (s.backgroundColor === 'transparent' || /, 0\)$/.test(s.backgroundColor)) return;
      var b = p.getBoundingClientRect();
      var i = document.createElement('i');
      i.style.cssText =
        'left:' + (b.left - r.left) + 'px;top:' + (b.top - r.top) + 'px;width:' + b.width + 'px;height:' + b.height + 'px;background:' + s.backgroundColor + ';border-radius:' + s.borderTopLeftRadius;
      copy.appendChild(i);
    });
    held.forEach(function (el, n) {
      el.style.cssText = was[n];
    });
    if (r.width) into.appendChild(copy);
  }
  // a copy of the word "Sheffield" in the title; placed again when the font arrives
  function copyWord(into) {
    var word = [].filter.call(document.querySelectorAll('h1 span'), function (s) {
      return s.textContent.trim() === 'Sheffield';
    })[0];
    if (!word) return;
    var s = getComputedStyle(word);
    var copy = document.createElement('div');
    copy.className = 'mwp-move_word';
    copy.textContent = 'Sheffield';
    into.appendChild(copy);
    function place() {
      var r = word.getBoundingClientRect();
      copy.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;line-height:' + r.height + 'px;font-family:' + s.fontFamily.replace(/"/g, "'") + ';font-size:' + s.fontSize + ';font-weight:' + s.fontWeight + ';letter-spacing:' + s.letterSpacing + ';color:' + s.color + ';font-kerning:none'; // no kerning: the title is in separate letters when this hands over to it
    }
    place();
    if (document.fonts) document.fonts.ready.then(place);
  }

  // The big heart's flight, as one picture moved and scaled. The browser's own way changes its width and height, which needs the page's main thread:
  // that is busy starting Home at this moment, so the heart stuck and jumped. This runs on the graphics chip. from = [left, top, width, height]
  function flight(from, copy) {
    if (!from || !copy || !from[2] || !from[3]) return;
    var r = copy.getBoundingClientRect();
    var set = {
      w: from[2] + 'px',
      h: from[3] + 'px',
      from: 'translate(' + from[0] + 'px,' + from[1] + 'px) scale(1)',
      to: 'translate(' + r.left + 'px,' + r.top + 'px) scale(' + r.width / from[2] + ',' + r.height / from[3] + ')',
    };
    for (var k in set) root.style.setProperty('--mwp-heart-' + k, set[k]);
    root.setAttribute('data-mwp-flight', '');
  }

  var sheet = null;
  // settled when the browser has finished carrying things across; home-still.js reads the flag, opening.js the promise
  var arrived;
  var moving = new Promise(function (resolve) {
    arrived = function () {
      window.mwpMoving = false;
      resolve();
    };
  });
  if (move && 'onpagereveal' in window) window.mwpMoving = true;
  else arrived();
  if (page === '/sheffield') {
    sheet = box('mwp-move');
    root.setAttribute('data-mwp-scrolled', ''); // the menu buttons stay (src/arrive/opened-scrolled.js takes this off again)
    window.mwpSheffieldArrival = {
      whole: back, // Back: everything in place at once. Otherwise the opening is joined as the wall comes in
      ready: function () {
        return moving;
      },
      lift: function () {
        sheet.classList.add('is-gone');
        setTimeout(function () {
          sheet.remove();
        }, 400);
      },
    };
  }

  addEventListener('pagereveal', function (e) {
    var vt = e.viewTransition;
    if (!vt || !move) return arrived();
    if (page === '/') sheet = box('mwp-move mwp-move--bare'); // Home has its own cover (home-still.js): only the heart goes in front of it
    copyHeart(sheet);
    if (page === '/') flight(move.heart, sheet.querySelector('.mwp-move_heart'));
    if (page === '/sheffield') copyWord(sheet);
    root.setAttribute('data-mwp-move', page === '/' ? 'home' : 'sheffield');
    vt.finished.catch(function () {}).then(function () {
      root.removeAttribute('data-mwp-move');
      root.removeAttribute('data-mwp-flight');
      arrived();
    });
    if (page !== '/') return;
    // the copy goes once Home's cover has lifted from the real heart
    var gone = false;
    function away() {
      if (gone) return;
      gone = true;
      watch.disconnect();
      moving.then(function () {
        setTimeout(function () {
          sheet.remove();
        }, 350);
      });
    }
    var watch = new MutationObserver(function () {
      if (root.classList.contains('mwp-landed') || !root.classList.contains('mwp-arriving')) away();
    });
    watch.observe(root, { attributes: true, attributeFilter: ['class'] });
    setTimeout(away, 5000);
  });
})();
