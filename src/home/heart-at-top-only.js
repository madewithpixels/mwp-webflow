/* The heart intro plays only at the top of the page (26 Dec 2026).
   Why: on tablets and phones the headline has its own stretch of page (.hero-panel) between the hero and Work. The heart script
   (faulty-terminal repo) counts everything before Work as the hero, so opening there (a refresh, Back, or turning the phone) played
   the heart over the headline.
   What it does: while the intro plays, if the page is past the point where the heart starts to fade, the intro jumps to its end.
   That also covers scrolling down to the headline before it has finished. Desktop has no .hero-panel, so nothing changes there. */
(function () {
  var PAST = 0.6; // of a screen: the heart starts to fade here and is gone by about 0.77
  var LEAD_MS = 20; // the terminal's own fade-in ends at p0; stop just before the first heart cells show (same as the heart script)
  var panel = document.querySelector('.hero-panel');
  if (!panel) return;
  document.addEventListener('faulty-terminal:ready', function (e) {
    var ft = e.detail && e.detail.instance;
    if (!ft || !ft.liftTimeline || !ft.ctn.closest('.ft-wrapper')) return;
    var began = performance.now();
    var played = false;
    (function watch() {
      var lt = ft.liftTimeline;
      if (lt.playing) played = true;
      else if (played || performance.now() - began > 15000) return; // finished, or never started: leave it alone from here
      if (played && lt.time >= lt.schedule.p0 - LEAD_MS && panel.offsetHeight && window.scrollY > window.innerHeight * PAST)
        return lt.seek(lt.schedule.done);
      requestAnimationFrame(watch);
    })();
  });
})();
