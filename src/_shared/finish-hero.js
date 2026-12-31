// Finishes Webflow's page-load timeline on Home (heading, menu buttons, wordmark, strapline, scroll cue) at once.
// True once that is done; false while the timeline isn't built yet. Used by reload-on-breakpoint.js and home-still.js.
var done = false;
export function finishHero() {
  var g = window.gsap;
  var mark = document.querySelector('.hero .hero-h1');
  if (done || !g || !mark) return done;
  g.globalTimeline.getChildren(false, false, true).forEach(function (t) {
    if (t.scrollTrigger || t.totalDuration() > 60) return;
    var inIt = t.getChildren(true, true, false).some(function (k) {
      return k.targets().indexOf(mark) > -1;
    });
    if (!inIt) return;
    done = true;
    t.progress(1);
  });
  return done;
}
