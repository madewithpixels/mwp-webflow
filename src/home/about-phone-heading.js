// Portrait phones: the two About headings (Webflow brings their lines in). Part-way through the
// pinned sequence this hides every line but the first, bold one and slides the heading up until that
// line sits centred on the baseline of the big background word (HOW?, TECH).
// Start and end are fractions of the same scroll range as the Webflow interactions.
(function () {
  var TRACKS = ['.about-section .is-about-stage', '.about-section .is-about-track'];
  var FADE = [0.34, 0.39]; // other lines fade out
  var MOVE = [0.37, 0.49]; // heading travels up
  var BASELINE = 0.752; // baseline of the big word, as a share of its font size (line-height .8)
  var on = window.matchMedia('(max-width: 479px) and (prefers-reduced-motion: no-preference)');

  var sets = TRACKS.map(function (sel) {
    var track = document.querySelector(sel);
    if (!track) return null;
    var head = track.querySelector('.about-stage h3, .about-stage h4');
    var big = track.querySelector('.about-phone-big');
    return head && big ? { track: track, head: head, big: big } : null;
  }).filter(Boolean);
  if (!sets.length) return;

  function share(p, range) {
    var t = Math.min(1, Math.max(0, (p - range[0]) / (range[1] - range[0])));
    return t * t * (3 - 2 * t);
  }

  function clear(s) {
    s.head.style.translate = s.head.style.maskImage = s.head.style.webkitMaskImage = '';
  }

  function draw() {
    queued = false;
    var vh = window.innerHeight;
    sets.forEach(function (s) {
      if (!on.matches) return clear(s);
      var box = s.track.getBoundingClientRect();
      var p = (0.4 * vh - box.top) / (box.height - 0.6 * vh);
      var fade = share(p, FADE);
      var move = share(p, MOVE);
      var line = parseFloat(getComputedStyle(s.head).lineHeight) || 30;
      var baseline = s.big.offsetTop + BASELINE * parseFloat(getComputedStyle(s.big).fontSize);
      var travel = baseline - line / 2 - s.head.offsetTop;
      var mask = fade ? 'linear-gradient(#000 ' + line + 'px, rgba(0,0,0,' + (1 - fade) + ') ' + line + 'px)' : '';
      s.head.style.webkitMaskImage = s.head.style.maskImage = mask;
      s.head.style.translate = move ? '0px ' + travel * move + 'px' : '';
    });
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(draw);
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  queue();
})();
