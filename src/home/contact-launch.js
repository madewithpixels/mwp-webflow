// Written by Claude — 10 December 2026 — Faulty Terminal page transition from the contact form to /contact-success.
// Contact form → success page, without leaving the page: a second Faulty Terminal, tuned like /contact-success,
// is built hidden while the form is being filled in (so it is already awake), then ripples out of the Send button.
// The tuning and the words are read from /contact-success itself, so they are still edited in Webflow.
// Takes over Webflow's redirect with the Navigation API. Where that is missing, with reduced motion, in lite mode,
// without WebGL or if the terminal is not ready, the form redirects as before.
(function () {
  'use strict';
  var nav = window.navigation;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var form = document.querySelector('.contact form');
  if (!nav || !form || !window.CSSScopeRule || reduce.matches || document.documentElement.hasAttribute('data-lite')) return;

  var TO = '/contact-success';
  var ARMED_MS = 60000; // how long after a send the redirect still counts as ours
  var RIPPLE_MS = 1500;
  var QUART = 5; // Faulty Terminal's quart in-out curve (1.17.0), the same strength as the other page passes
  var button = form.querySelector('[type=submit]');
  var layer = null, term = null, inst = null, doc = null;
  var preparing = false, armed = 0, shown = false, anims = [];

  function path(url) {
    return new URL(url, location.href).pathname.replace(/\/+$/, '') || '/';
  }

  function prepare() {
    if (preparing || !window.FaultyTerminal) return;
    preparing = true;
    fetch(TO)
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then(function (html) {
        doc = new DOMParser().parseFromString(html, 'text/html');
        return styles(doc).then(build);
      })
      .catch(function () {
        preparing = false;
      });
  }

  // Webflow splits CSS by page, so the success page has rules this page never loaded.
  // Fetch them and keep them to the overlay, so nothing behind it is restyled.
  function styles(page) {
    var have = Array.prototype.map.call(document.querySelectorAll('link[rel=stylesheet]'), function (l) {
      return l.href;
    });
    var wanted = Array.prototype.map
      .call(page.querySelectorAll('link[rel=stylesheet]'), function (l) {
        return new URL(l.getAttribute('href'), location.origin).href;
      })
      .filter(function (href) {
        return have.indexOf(href) < 0;
      });
    return Promise.all(
      wanted.map(function (href) {
        return fetch(href).then(function (r) {
          if (!r.ok) throw new Error(r.status);
          return r.text();
        });
      })
    ).then(function (sheets) {
      return sheets.join('\n');
    });
  }

  function build(css) {
    var main = doc.querySelector('main');
    var from = main && main.querySelector('[data-faulty-terminal], [class*="faulty-terminal"]');
    if (!from) return;

    layer = document.createElement('div');
    layer.setAttribute('data-mwp-launch', '');
    layer.style.cssText = 'position:fixed;inset:0;z-index:900;visibility:hidden;overflow:hidden;';

    if (css) {
      var own = document.createElement('style');
      own.textContent = '@scope ([data-mwp-launch]) {\n' + css + '\n}';
      layer.appendChild(own);
    }
    // the success page's own head rules for its heading
    doc.querySelectorAll('head style').forEach(function (s) {
      if (s.textContent.indexOf('#ft-thanks') > -1) layer.appendChild(s.cloneNode(true));
    });
    // an inner copy of <main>: scoped rules reach the descendants of the layer, not the layer itself
    var wrap = document.createElement('div');
    wrap.className = main.className;
    Array.prototype.forEach.call(main.children, function (child) {
      wrap.appendChild(document.importNode(child, true));
    });
    layer.appendChild(wrap);

    term = layer.querySelector('[data-faulty-terminal], [class*="faulty-terminal"]');
    term.querySelectorAll('canvas, .ft-cell-probe').forEach(function (n) {
      n.remove();
    });
    term.setAttribute('data-faulty-terminal', 'launch');
    term.setAttribute('data-ft-cell-px', 'clamp(9px, 2.3vw, 30px)');
    // wait for the ripple instead of fading in, and start it from the Send button
    term.setAttribute('data-ft-reveal', 'ripple');
    term.setAttribute('data-ft-reveal-fallback', '0');
    term.setAttribute('data-ft-origin', '[data-mwp-launch-origin]');
    button.setAttribute('data-mwp-launch-origin', '');

    layer.querySelectorAll('.utility-page-content').forEach(function (el) {
      el.style.opacity = '0';
    });
    document.body.appendChild(layer);
    window.FaultyTerminal.init(layer);
    inst = window.FaultyTerminal.instances.filter(function (i) {
      return i.ctn === term;
    })[0];
  }

  function easeInOut(x) {
    return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(2 - 2 * x, 4) / 2;
  }

  // end the ripple just past the farthest corner, so the slow-down happens on screen
  function tune(x, y) {
    var squash = Number(inst.getParam('rippleAspect')) || 1.23;
    var dx = Math.max(x, innerWidth - x);
    var dy = Math.max(y, innerHeight - y) * squash;
    inst.setParam('rippleCurve', QUART);
    inst.setParam('rippleDuration', RIPPLE_MS);
    inst.setParam('rippleReach', (Math.sqrt(dx * dx + dy * dy) * 1.08) / (innerHeight * (inst.overscanScale || 1)));
  }

  // the ring's size on screen, from the engine's own settings
  function ring() {
    var get = function (k, d) {
      var v = Number(inst.getParam(k));
      return isFinite(v) && v > 0 ? v : d;
    };
    var h = innerHeight * (inst.overscanScale || 1);
    return { ms: get('rippleDuration', 1150), reach: get('rippleReach', 2.5) * h, squash: get('rippleAspect', 1.23), lead: h * 0.08 };
  }

  function launch() {
    shown = true;
    var b = button.getBoundingClientRect();
    var x = b.left + b.width / 2;
    var y = b.top + b.height / 2;
    tune(x, y);
    var r = ring();
    layer.style.clipPath = 'ellipse(0px 0px at ' + x + 'px ' + y + 'px)';
    layer.style.visibility = 'visible';
    if (window.lenis) window.lenis.stop();

    // the form's pieces get pushed away just ahead of the ring
    var contact = document.querySelector('.contact');
    var pieces = contact.querySelectorAll('h2, h3, p, input:not([type=hidden]), textarea');
    Array.prototype.forEach.call(pieces, function (el) {
      var e = el.getBoundingClientRect();
      var dx = e.left + e.width / 2 - x;
      var dy = e.top + e.height / 2 - y;
      var d = Math.sqrt(dx * dx + dy * r.squash * (dy * r.squash));
      var reachAt = Math.min(1, d / r.reach);
      var t = reachAt < 0.5 ? Math.pow(reachAt / 8, 0.25) : 1 - Math.pow(2 * (1 - reachAt), 0.25) / 2; // ease reversed
      var push = d ? 48 / d : 0;
      anims.push(
        el.animate([{ translate: '0 0', opacity: 1 }, { translate: dx * push + 'px ' + dy * push + 'px', opacity: 0 }], {
          duration: 280,
          delay: Math.max(0, t * r.ms - 140),
          easing: 'cubic-bezier(.4,0,1,1)',
          fill: 'both',
        })
      );
    });

    term.classList.add('does-ripple');
    var start = performance.now();
    return new Promise(function (done) {
      (function step(now) {
        var p = Math.min(1, Math.max(0, (now - start) / r.ms));
        var rx = easeInOut(p) * r.reach + r.lead * Math.min(1, p * 6);
        layer.style.clipPath = 'ellipse(' + rx + 'px ' + rx / r.squash + 'px at ' + x + 'px ' + y + 'px)';
        if (p < 1) return requestAnimationFrame(step);
        layer.style.clipPath = '';
        done();
      })(start);
    }).then(arrive);
  }

  function arrive() {
    layer.querySelectorAll('.utility-page-content').forEach(function (el) {
      anims.push(
        el.animate([{ opacity: 0, translate: '0 1.5rem' }, { opacity: 1, translate: '0 0' }], {
          duration: 600,
          easing: 'cubic-bezier(.22,1,.36,1)',
          fill: 'forwards',
        })
      );
    });
    var h1 = layer.querySelector('h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
    }
    document.title = doc.title;
  }

  // the visitor pressed Back: put the Home page as it was
  var homeTitle = document.title;
  function leave() {
    shown = false;
    anims.forEach(function (a) {
      a.cancel();
    });
    anims = [];
    document.title = homeTitle;
    if (window.lenis) window.lenis.start();
    location.reload(); // the quickest honest reset of the form, its spam check and the terminal
  }

  form.addEventListener('focusin', prepare);
  form.addEventListener('pointerenter', prepare);
  form.addEventListener(
    'submit',
    function () {
      armed = Date.now();
      prepare();
    },
    true
  );

  nav.addEventListener('navigate', function (e) {
    var to = path(e.destination.url);
    if (shown) {
      if (e.navigationType === 'traverse' && to === '/' && e.canIntercept) {
        e.intercept({ handler: async function () { leave(); } });
      } else if (e.hashChange && e.cancelable) {
        // a menu link such as #about: those sections live on Home, so load it
        e.preventDefault();
        location.assign('/' + new URL(e.destination.url).hash);
      }
      return;
    }
    if (to !== TO || !e.canIntercept || !armed || Date.now() - armed > ARMED_MS) return;
    if (!inst || inst.static) return;
    try {
      sessionStorage.removeItem('mwp-pass'); // the older two-line transition stands down
    } catch (err) {}
    e.intercept({ scroll: 'manual', focusReset: 'manual', handler: launch });
  });

  // staging only: try the transition without sending anything
  if (location.hostname.indexOf('webflow.io') > -1) {
    window.mwpLaunchTest = function () {
      prepare();
      armed = Date.now();
      location.assign(TO);
    };
  }
})();
