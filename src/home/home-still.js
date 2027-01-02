/* Home opened from the menu's Home link on another page: the hero as it ends up, no heart animation (31 Dec 2026).
   src/arrive/home-still.js puts the slate cover up. Under it the heart and the hero's page-load animation are taken to their ends; then the
   cover lifts and the nav slides from the left, where it sits on the other pages, to its place on the right (the Hero Nav Slide interaction, reversed). */
import { finishHero } from '../_shared/finish-hero.js';
(function () {
  var navRight = !!window.mwpMove; // from the big heart on Sheffield (src/arrive/sheffield-move.js), or from the logo at the top of it (src/sheffield/faded-links.js)
  try {
    if (Date.now() - (+sessionStorage.getItem('mwp-nav-right') || 0) < 15000) navRight = true;
    sessionStorage.removeItem('mwp-nav-right');
  } catch (e) {}
  if (!window.mwpHomeStill) return;
  var CAP_MS = 4000; // lift the cover by now whatever has loaded (the cover has its own failsafe at 4.5s)
  var root = document.documentElement;
  var began = performance.now();
  var heart = false;
  var slide = null;
  var lifted = false;
  var steady = 0; // smooth frames in a row: the page is busy as it starts, and the nav would jump instead of sliding
  var last = began;

  document.addEventListener('faulty-terminal:ready', function (e) {
    var ft = e.detail && e.detail.instance;
    if (!ft || !ft.ctn.closest('.ft-wrapper')) return;
    if (!ft.liftTimeline) return (heart = true); // no heart animation in this version: nothing to skip
    (function watch() {
      var lt = ft.liftTimeline;
      if (lt.playing) {
        lt.seek(lt.schedule.done);
        heart = true;
      } else if (performance.now() - began < 15000) requestAnimationFrame(watch);
    })();
  });

  // the interaction's timeline, found by the variable it animates (not running on tablets and upright phones, where the nav doesn't slide)
  function navSlide() {
    var bar = document.querySelector('.header .mwp-css-nav_inner');
    if (!window.gsap || !bar) return null;
    var tween = window.gsap.getTweensOf(bar).filter(function (k) {
      return '--_animation---hero-nav-right' in k.vars;
    })[0];
    return tween && tween.parent !== window.gsap.globalTimeline ? tween.parent : null;
  }
  function lift() {
    lifted = true;
    root.classList.add('mwp-landed');
    setTimeout(function () {
      root.classList.remove('mwp-arriving', 'mwp-landed');
    }, 600);
    // navRight: the heart is already where the nav would slide from, so the nav goes straight to the right, unseen
    if (slide && window.scrollY < 2) navRight ? slide.progress(0).pause() : slide.reverse();
    dispatchEvent(new Event('cc:show')); // the cookie banner waits for the intro
  }
  (function wait() {
    var now = performance.now();
    var late = now - began;
    steady = now - last < 40 ? steady + 1 : 0;
    last = now;
    var hero = finishHero();
    if (!slide && !lifted && (slide = navSlide())) slide.progress(1).pause();
    if (!lifted && ((hero && heart && steady > 5 && !window.mwpMoving) || late > CAP_MS)) lift(); // mwpMoving: the big heart is on its way from Sheffield (src/arrive/sheffield-move.js)
    if (!(lifted && hero) && late < 15000) requestAnimationFrame(wait);
  })();
})();
