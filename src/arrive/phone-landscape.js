// See the note at the top of index.js.
(function () {
  var meta = document.querySelector('meta[name="viewport"]');
  // phones only: short side under 500px, and long enough sideways to pass 767px
  if (!meta || Math.min(screen.width, screen.height) >= 500 || Math.max(screen.width, screen.height) <= 767) return;
  if (!matchMedia('(pointer: coarse)').matches) return;
  var normal = meta.content;
  var so = screen.orientation;

  // the way the phone is held, not the shape of the window: the keyboard makes an upright phone's window wider than it is tall
  function sideways() {
    return so && so.type ? so.type.indexOf('landscape') === 0 : Math.abs(window.orientation) === 90;
  }
  function set() {
    var want = sideways() ? 'width=760' : normal;
    if (meta.content !== want) meta.content = want;
  }
  set();
  if (so && so.addEventListener) so.addEventListener('change', set);
  else window.addEventListener('orientationchange', set);
})();
