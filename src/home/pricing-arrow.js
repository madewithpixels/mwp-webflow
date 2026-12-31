/* Pricing call to action: the big tricolour arrow builds itself once, in the native interaction "Pricing CTA Arrow Build".
   This only covers what that interaction can't:
   - stacked pricing: the interaction's scroll position is set for the pinned layout, so here the build starts when the arrow is in view;
   - the light version, which switches scroll triggers off: the finished arrow just stands there.
   A click while it is still building is handled in site/page-pass.js. */
(function () {
  var tile = document.querySelector('.pricing-cta .grad-arrow-wrapper.xxl'),
    arrow = tile && tile.querySelector('.gradient-arrow');
  if (!arrow) return;
  // same query as pricing-stacked-switch.js
  var stacked = matchMedia('(min-width: 992px) and (max-height: 749px), (min-width: 992px) and (max-width: 1100px) and (orientation: portrait)').matches,
    lite = document.documentElement.hasAttribute('data-lite');
  if (!stacked && !lite) return;
  // the interaction's timeline (null when it isn't running: tablets, phones, reduced motion). "Pricing CTA Arrow Hover" moves the same arrow:
  // the build is the longer of the two.
  function build() {
    var found = null;
    if (window.gsap)
      gsap.getTweensOf(arrow).forEach(function (move) {
        var timeline = move.parent;
        if (!timeline || timeline === gsap.globalTimeline || timeline.scrollTrigger) return;
        if (!found || timeline.duration() > found.duration()) found = timeline;
      });
    return found;
  }
  var tries = 0,
    wait = setInterval(function () {
      var timeline = build();
      if (timeline || ++tries > 50) clearInterval(wait);
      if (!timeline) return;
      if (lite) return timeline.progress(1);
      new IntersectionObserver(
        function (seen, watch) {
          if (!seen[seen.length - 1].isIntersecting) return;
          watch.disconnect();
          timeline.play();
        },
        { threshold: 0.3 },
      ).observe(tile);
    }, 200);
})();
