// Home to Estimate: the navbar glides across in a view transition. Every other route skips it.
(function () {
  'use strict';
  if (!('onpageswap' in window)) return; // no cross-document view transitions: these routes just navigate normally

  const NAV_KEY = 'mwp-vt-nav';
  const clean = (p) => p.replace(/\/+$/, '') || '/';
  const pathOf = (url) => clean(new URL(url, location.href).pathname);
  const here = () => clean(location.pathname);
  const isHome = (p) => p === '/';
  const isEstimate = (p) => p === '/estimate';
  const navRoute = (a, b) => isHome(a) && isEstimate(b);

  const named = [];
  const name = (el, n) => {
    if (!el) return;
    el.style.viewTransitionName = n;
    named.push(el);
  };
  const clearNames = () => named.splice(0).forEach((el) => (el.style.viewTransitionName = ''));
  const navMenu = () => document.querySelector('.header .mwp-css-nav_menu');
  const navBtns = () => document.querySelector('.header .nav-block-wrapper');
  const nameNav = () => {
    name(navMenu(), 'mwp-nav-menu');
    name(navBtns(), 'mwp-nav-btns');
  };
  // Home's nav still has to travel only if it is not already at the left (page near the top); the open menu is not animated
  const navNeedsMove = () => {
    const m = navMenu();
    const inner = document.querySelector('.header .mwp-css-nav_inner');
    if (!m || !inner || m.hasAttribute('open')) return false;
    return m.getBoundingClientRect().left - inner.getBoundingClientRect().left > 40;
  };

  // Leaving a page: Home -> Estimate moves the navbar; everything else navigates normally
  window.addEventListener('pageswap', (e) => {
    if (!e.viewTransition) return;
    if (sessionStorage.getItem('mwp-single') || sessionStorage.getItem('mwp-pass')) return; // project arrows (the single-pass wipe below) and page passes (arrive.min.js)
    const to = e.activation && e.activation.entry && e.activation.entry.url;
    if (to && window.mwpLeaving && window.mwpLeaving === pathOf(to)) return; // Home and Sheffield (src/site/sheffield-move.js)
    if (to && navRoute(here(), pathOf(to)) && navNeedsMove()) {
      try {
        sessionStorage.setItem(NAV_KEY, '1');
      } catch (err) {}
      nameNav();
      return;
    }
    e.viewTransition.skipTransition();
  });

  // Arriving on a page
  window.addEventListener('pagereveal', (e) => {
    if (!e.viewTransition) return;
    if (sessionStorage.getItem('mwp-single') || sessionStorage.getItem('mwp-pass')) return; // project arrows (the single-pass wipe below) and page passes (arrive.min.js)
    if (window.mwpMove) return; // Home and Sheffield (sheffield-move.js)
    let navMove = false;
    try {
      navMove = sessionStorage.getItem(NAV_KEY) === '1';
      sessionStorage.removeItem(NAV_KEY);
    } catch (err) {}
    if (isHome(here())) clearNames(); // leftovers from a back/forward-cache return
    if (navMove && isEstimate(here())) {
      nameNav();
      e.viewTransition.finished.finally(clearNames);
      return;
    }
    e.viewTransition.skipTransition();
  });

  // Back/forward-cache return to Home: take the names off again
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) clearNames();
  });
})();
