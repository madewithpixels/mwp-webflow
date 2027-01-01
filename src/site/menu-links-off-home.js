// Every page except Home: the menu's "#" section links go to those sections on Home (menu closes over a slate layer, then navigates; Home's slate arrival cover takes over).
// The menu's Home link leaves the same way, with a note for Home to open with its hero already in place (src/arrive/home-still.js).
(function () {
  if (location.pathname === '/' || location.pathname === '') return;
  var MAP = { About: '/#about', Pricing: '/#pricing', Work: '/#portfolio', Testimonials: '/#testimonials', Contact: '/#contact' };
  function fix() {
    var links = document.querySelectorAll('a[href="#"]');
    for (var i = 0; i < links.length; i++) {
      var to = MAP[(links[i].textContent || '').trim()];
      if (to) {
        links[i].setAttribute('href', to);
        links[i].setAttribute('data-r145', '');
      }
    }
  }
  fix();
  new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener(
    'click',
    function (e) {
      var a = e.target.closest && e.target.closest('a[data-r145], [data-mwp-panel] .mwp-css-nav_link[href="/"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      e.stopPropagation();
      var to = a.getAttribute('href');
      if (to === '/') {
        try {
          sessionStorage.setItem('mwp-home-still', String(Date.now()));
        } catch (err) {}
      }
      var m = document.querySelector('[data-mwp-menu]');
      var s = m && m.open && m.querySelector('summary, [data-mwp-trigger]');
      if (!s || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.location.href = to;
        return;
      }
      // Slate layer under the menu (same colour as Home's arrival cover): the bars slide out over it, never over the page.
      // The header's Back / phone / email buttons are hidden for the same moment (the bars were covering them), so they don't pop in once the bars have gone.
      // The burger (the menu's summary) fades out over the close time instead of vanishing when the page changes.
      // All of it goes when the layer is removed (back/forward-cache return).
      var c = document.createElement('div');
      c.setAttribute('data-mwp-leave', '');
      c.style.cssText = 'position:fixed;inset:0;z-index:997;background:var(--slate,#2b464e)';
      c.innerHTML = '<style>.menu-button:not(summary, [data-mwp-trigger], [data-mwp-close]){visibility:hidden !important}[data-mwp-menu] .menu-button,[data-mwp-close]{opacity:0 !important;transition:opacity 500ms ease !important}</style>';
      document.body.appendChild(c);
      s.click();
      setTimeout(function () {
        window.location.href = to;
      }, parseInt(m.getAttribute('data-mwp-close-duration'), 10) || 1000);
    },
    true,
  );
})();
