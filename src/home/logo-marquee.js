/* Logo marquee: up on desktop, down at 991px and below (paused off screen; off for reduced motion).
   Desktop: the whole track moves by one set of logos and starts again, with a copy of the set following it.
   Tablets and phones: each logo goes round on its own and jumps back only while it is outside the box. Moving the track as one there made the
   logos flash on every lap: it is far larger than the box, so Safari paints only the part near the screen and had to repaint after the jump.
   Speed: Tuning variable "Logo Marquee Speed px per s", which can differ per breakpoint. If Logo Track is set to run across in the Designer
   (flex direction), the logos go leftwards instead. */
(function () {
  var CSS =
    '@keyframes mwp-logo-marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,calc(-1 * var(--mwp-logo-sy,0px)),0)}}' +
    '@keyframes mwp-logo-lap{from{transform:translate3d(var(--mwp-lap-from))}to{transform:translate3d(var(--mwp-lap-to))}}' +
    '@media (prefers-reduced-motion:no-preference){' +
    '.brands .logo-track:not(.is-laps){animation:mwp-logo-marquee var(--mwp-logo-dur,24s) linear infinite;will-change:transform}' +
    '.brands .logo-track.is-laps>*{animation:mwp-logo-lap var(--mwp-logo-dur,24s) linear var(--mwp-lap-delay,0s) infinite;will-change:transform}' +
    '.brands .logo-track.is-laps>[aria-hidden]{animation:none;will-change:auto;visibility:hidden}' + // the copies are only needed on desktop
    '.brands .logo-track.is-paused,.brands .logo-track.is-paused>*{animation-play-state:paused}}';

  function init() {
    var t = document.querySelector('.brands .logo-track');
    if (!t || t.dataset.mwpMarquee) return;
    t.dataset.mwpMarquee = '1';
    var logos = [].slice.call(t.children),
      n = logos.length;
    logos.forEach(function (el) {
      var c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      if (c.tagName === 'IMG') c.alt = '';
      t.appendChild(c);
    });
    var s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
    var side = window.matchMedia('(max-width: 991px)'); // tablet and phone
    // read from the track, not the page: Webflow sets each breakpoint's value on the body
    function speed() {
      return parseFloat(getComputedStyle(t).getPropertyValue('--_tuning---logo-marquee-speed-px-per-s')) || 180;
    }

    function laps() {
      var down = getComputedStyle(t).flexDirection.indexOf('column') === 0,
        at = down ? 'offsetTop' : 'offsetLeft',
        size = down ? 'offsetHeight' : 'offsetWidth',
        lap = t.children[n][at] - logos[0][at], // one set of logos, gaps included
        room = 8; // px clear of the box before a logo jumps
      if (lap <= 0) return;
      logos.forEach(function (el) {
        room = Math.max(room, el[size] + 8);
      });
      var dur = lap / speed();
      function shift(px) {
        return down ? '0,' + px + 'px,0' : px + 'px,0,0';
      }
      t.style.setProperty('--mwp-logo-dur', dur.toFixed(2) + 's');
      logos.forEach(function (el) {
        var x = el[at] - (el.offsetParent === t ? 0 : t[at]), // from the box's edge
          near = -room - x, // just out of the box at the top (or left)
          far = near + lap, // one lap on, out of the box at the other side
          done = (((down ? -near : far) / lap) % 1 + 1) % 1; // how far round it is when the marquee starts, so the logos keep their spacing
        el.style.setProperty('--mwp-lap-from', shift(down ? near : far));
        el.style.setProperty('--mwp-lap-to', shift(down ? far : near));
        el.style.setProperty('--mwp-lap-delay', (-done * dur).toFixed(3) + 's');
      });
    }
    function measure() {
      t.classList.toggle('is-laps', side.matches);
      if (side.matches) return laps();
      var d = t.children[n].offsetTop - logos[0].offsetTop;
      if (d > 0) {
        t.style.setProperty('--mwp-logo-sy', d + 'px');
        t.style.setProperty('--mwp-logo-dur', (d / speed()).toFixed(2) + 's');
      }
    }
    measure();
    window.addEventListener('load', measure);
    MWP.onResize(measure);
    if (side.addEventListener) side.addEventListener('change', measure);
    [].slice.call(t.querySelectorAll('img')).forEach(function (i) {
      if (!i.complete) i.addEventListener('load', measure, { once: true });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        t.classList.toggle('is-paused', !e[0].isIntersecting);
      }).observe(t.parentElement);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
