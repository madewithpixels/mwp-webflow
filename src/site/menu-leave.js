// Menu closed when the page is left, and again on a back/forward-cache return (Back must not restore an open menu).
// The slate layer the section links put up while leaving is removed on a back/forward-cache return too.
(function () {
  function closeMenu() {
    var m = document.querySelector('[data-mwp-menu]');
    if (m && m.open) m.open = false;
  }
  window.addEventListener('pagehide', closeMenu);
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      closeMenu();
      var l = document.querySelectorAll('[data-mwp-leave]');
      for (var i = 0; i < l.length; i++) l[i].remove();
    }
  });
})();
