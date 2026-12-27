/* Pricing call to action: the big tricolour arrow builds itself once, in the native interaction "Pricing CTA Arrow Build".
   This only covers what that interaction can't:
   1. a click through to /estimate while the arrow is still building: the page pass (site/page-pass.js) starts from where the arrow is,
      so the arrow is put in place first;
   2. stacked pricing: the interaction's scroll position is set for the pinned layout, so here the build starts when the arrow is in view;
   3. the light version, which switches scroll triggers off: the finished arrow just stands there. */
(function () {
  var tile = document.querySelector('.pricing-cta .grad-arrow-wrapper.xxl'),
    arrow = tile && tile.querySelector('.gradient-arrow');
  if (!arrow) return;
  // the interaction's timeline, and when the arrow lands in it (null when it isn't running: tablets, phones, reduced motion)
  function build() {
    var move = window.gsap && gsap.getTweensOf(arrow)[0],
      timeline = move && move.parent;
    return timeline && timeline !== gsap.globalTimeline && !timeline.scrollTrigger ? { timeline: timeline, landed: move.startTime() + move.duration() } : null;
  }

  // on window, so it runs before page-pass.js measures the arrow (that listens on document)
  addEventListener(
    'click',
    function (e) {
      if (!e.target.closest || !e.target.closest('.pricing-cta a[href]')) return;
      var b = build();
      if (b && b.timeline.time() < b.landed) b.timeline.play(b.landed);
    },
    true,
  );

  // same query as pricing-stacked-switch.js
  var stacked = matchMedia('(min-width: 992px) and (max-height: 749px), (min-width: 992px) and (max-width: 1100px) and (orientation: portrait)').matches,
    lite = document.documentElement.hasAttribute('data-lite');
  if (!stacked && !lite) return;
  var tries = 0,
    wait = setInterval(function () {
      var b = build();
      if (b || ++tries > 50) clearInterval(wait);
      if (!b) return;
      if (lite) return b.timeline.progress(1);
      new IntersectionObserver(
        function (seen, watch) {
          if (!seen[seen.length - 1].isIntersecting) return;
          watch.disconnect();
          b.timeline.play();
        },
        { threshold: 0.3 },
      ).observe(tile);
    }, 200);
})();
