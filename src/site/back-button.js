// Home: remember the scroll position when leaving (the project back button and the page wipe return to it)
if (location.pathname === '/') {
  window.addEventListener('pagehide', function () {
    try {
      sessionStorage.setItem('mwp-home-y', String(Math.round(window.scrollY)));
    } catch (e) {}
  });
}

// Back button with reduced motion (the page wipe handles it otherwise): back to Home where the visitor left it, else the portfolio section
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-back]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const nav = window.navigation;
      const prev = nav && nav.currentEntry && nav.entries()[nav.currentEntry.index - 1];
      if (prev && new URL(prev.url).pathname === '/') history.back();
      else location.href = '/#portfolio';
    });
  });
});
