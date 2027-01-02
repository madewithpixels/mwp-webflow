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
  function play(then) {
    window.Webflow = window.Webflow || [];
    window.Webflow.push(function () {
      if (then) then();
      else window.Webflow.require('ix3').emit('sheffield-open');
    });
  }
  function open() {
    if (opened) return;
    opened = true;
    show();
    play();
  }

  // The terminal notes where the heart is once, as it starts. On a slow load Webflow puts the heart in its starting place just after that, and the
  // pixels flew to its resting place, top left, then jumped. So it is told whenever the heart moves, until the opening takes over.
  function follow(lift) {
    var was = '';
    (function look() {
      if (opened) return;
      var r = logo.getBoundingClientRect();
      var at = [r.left, r.top, r.width].map(Math.round).join();
      if (was && at !== was) lift.relayout();
      was = at;
      requestAnimationFrame(look);
    })();
  }

  // Arriving from another page of this site, or Back (src/arrive/sheffield-move.js, which has a slate sheet in front): the heart doesn't build
  // itself again. It is put in place with the word "Sheffield", and the opening is joined where the wall starts to come in.
  var arrival = window.mwpSheffieldArrival;
  if (arrival) {
    if (term) term.setAttribute('data-ft-origin', '.mwp-logo');
    opened = true;
    show();
    return play(function () {
      joinOpening(logo, arrival);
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
        follow(lift);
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

function joinOpening(logo, arrival) {
  var JOIN_S = 2.42; // seconds into the "Sheffield Hero Opening" interactions: "Wall tilts from flat" starts here. Change it with them
  var FIND_MS = 1000; // phones held sideways have no opening
  var CAP_MS = 3500; // the sheet goes by now, whatever has loaded (it has its own failsafe at 5s)
  var place = document.querySelector('.mwp-logo_place');
  var word = [].filter.call(document.querySelectorAll('h1 span'), function (s) {
    return s.textContent.trim() === 'Sheffield';
  })[0];
  var began = performance.now();
  var steady = 0; // smooth frames in a row: the page is busy as it starts, and the wall would jump in
  var last = began;
  var moved = false;
  arrival.ready().then(function () {
    moved = true;
  });

  function find() {
    return (
      window.gsap &&
      window.gsap.globalTimeline.getChildren(false, false, true).filter(function (t) {
        return (
          !t.scrollTrigger &&
          t.getChildren(true, true, false).some(function (k) {
            return k.targets().indexOf(logo) > -1;
          })
        );
      })[0]
    );
  }
  function settle(tween) {
    tween.progress(1);
    tween.kill();
  }
  function join(tl) {
    tl.pause();
    if (arrival.whole) return tl.progress(1);
    tl.time(JOIN_S);
    tl.getChildren(true, true, false).forEach(function (k) {
      var on = k.targets();
      if (on.indexOf(logo) > -1 || on.indexOf(place) > -1) return settle(k);
      // the title comes in letter by letter: only the letters of "Sheffield" are settled
      if (!word || !k.timeline || !on.some(function (el) { return word.contains(el); })) return;
      k.timeline.getChildren(true, true, false).forEach(function (letter) {
        if (letter.targets().every(function (el) { return word.contains(el); })) settle(letter);
      });
    });
  }

  var tl = null;
  (function wait() {
    var now = performance.now();
    var late = now - began;
    steady = now - last < 40 ? steady + 1 : 0;
    last = now;
    if (!tl && logo && (tl = find())) join(tl);
    if ((moved && steady > 5 && (tl || late > FIND_MS)) || late > CAP_MS) {
      arrival.lift();
      if (tl && !arrival.whole) tl.play();
      dispatchEvent(new Event('cc:show')); // the cookie banner waits for the intro
      return;
    }
    requestAnimationFrame(wait);
  })();
}
