// Webflow's page-load timeline on Home (heading, menu buttons, wordmark, strapline, scroll cue).
// finishHero: takes it to its end at once. True once that is done; false while the timeline isn't built yet. Used by reload-on-breakpoint.js and home-still.js.
// skipHeroWait: jumps over the wait for the heart, to where the wordmark starts to come in. Same true and false. Used by hero-no-wait.js.
var done = false;
function heroTimeline(mark) {
  return window.gsap.globalTimeline.getChildren(false, false, true).filter(function (t) {
    return (
      !t.scrollTrigger &&
      t.totalDuration() <= 60 &&
      t.getChildren(true, true, false).some(function (k) {
        return k.targets().indexOf(mark) > -1;
      })
    );
  });
}
export function finishHero() {
  var mark = document.querySelector('.hero .hero-h1');
  if (done || !window.gsap || !mark) return done;
  heroTimeline(mark).forEach(function (t) {
    done = true;
    t.progress(1);
  });
  return done;
}
export function skipHeroWait() {
  var mark = document.querySelector('.hero .hero-h1');
  if (done || !window.gsap || !mark) return done;
  var found = false;
  heroTimeline(mark).forEach(function (t) {
    found = true;
    var start = 0; // the wordmark's last step is its entrance; the one before holds it hidden
    t.getChildren(true, true, false).forEach(function (k) {
      if (k.targets().indexOf(mark) < 0) return;
      var at = k.startTime();
      for (var p = k.parent; p && p !== t; p = p.parent) at = p.startTime() + at / p.timeScale();
      start = Math.max(start, at);
    });
    if (t.time() < start) t.time(start);
  });
  return found;
}
