/* Starts the Sheffield opening when the heart is ready (29 Dec 2026).
   The terminal builds the heart on its own clock and Webflow can't see when it has finished. This asks the terminal to build it, then
   emits "sheffield-open", which plays the "Sheffield Hero Opening Desktop" interaction. If there is no terminal (software graphics, a file
   that failed to load) the opening plays anyway, so the page is never left waiting. */
(function () {
  var WAIT_MS = 6000; // longest wait for the terminal to be ready
  var LAND_MS = 6000; // longest wait for it to finish the heart
  var LEAD_MS = 20; // the terminal's own fade-in ends at p0; stop just before the first heart cells show (same as Home's heart script)
  var logo = document.querySelector('.mwp-logo');
  var term = document.querySelector('.ft-wrapper [data-faulty-terminal], .ft-wrapper [class*="faulty-terminal"]');
  var opened = false;
  var ft = null;

  // the heart starts hidden (index.css). In the Designer's preview the page's address is "/", so Home's own hiding (ft-lr) applies there too
  function show() {
    document.documentElement.setAttribute('data-sheffield-heart', '');
    document.documentElement.classList.remove('ft-lr');
  }
  function open() {
    if (opened) return;
    opened = true;
    show();
    window.Webflow = window.Webflow || [];
    window.Webflow.push(function () {
      window.Webflow.require('ix3').emit('sheffield-open');
    });
  }
  if (!logo || !term) return open();

  // data-ft-* attributes beat window.FaultyTerminalConfig whatever order the scripts run in
  term.setAttribute('data-ft-logo-lift', '.mwp-logo');
  term.setAttribute('data-ft-origin', '.mwp-logo');

  document.addEventListener('faulty-terminal:ready', function (e) {
    var inst = e.detail && e.detail.instance;
    if (ft || opened || !inst || inst.ctn !== term) return;
    if (e.detail.static || !inst.liftTimeline) return open();
    ft = inst;
    // two frames: Webflow has put the heart in its starting place, mid-screen, before the terminal measures it
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var lift = ft.liftTimeline;
        lift.relayout();
        ft.resolveLogo().then(open, open); // hides the heart itself until the hand-off
        show();
        setTimeout(open, LAND_MS);
        // opened part-way down the page: let the field fade in, then skip the heart being built
        if (window.scrollY > window.innerHeight / 2)
          (function skip() {
            if (!lift.playing || lift.time >= lift.schedule.p0 - LEAD_MS) return lift.seek(lift.schedule.done);
            requestAnimationFrame(skip);
          })();
      });
    });
  });
  document.addEventListener('faulty-terminal:cdn-error', open);
  window.addEventListener('faulty-terminal:cdn-error', open);
  setTimeout(function () {
    if (!ft) open();
  }, WAIT_MS);
})();
