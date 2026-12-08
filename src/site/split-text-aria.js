/* Split-text aria fix. Webflow's text-split interactions (GSAP SplitText) put aria-label on the element and
   aria-hidden on the split spans. aria-label is not allowed on a plain <p> or <div> (axe: aria-prohibited-attr;
   Lighthouse: "Elements must only use permitted ARIA attributes"). Headings can keep it.
   For a non-heading with no role: drop the label and un-hide the split spans, so the real text is read as normal.
   Nothing visual changes. Runs on load and again whenever an aria-label is added (the splits happen at different times). */
(function () {
  var HEAD = /^H[1-6]$/;
  function fix() {
    var els = document.querySelectorAll('[aria-label]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (HEAD.test(el.tagName) || el.hasAttribute('role')) continue;
      if (el.tagName !== 'P' && el.tagName !== 'DIV' && el.tagName !== 'SPAN') continue;
      var split = el.querySelectorAll('[class*="gsap_split"][aria-hidden="true"]');
      if (!split.length) continue;
      for (var j = 0; j < split.length; j++) split[j].removeAttribute('aria-hidden');
      el.removeAttribute('aria-label');
    }
  }
  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      fix();
    });
  }
  function init() {
    fix();
    new MutationObserver(queue).observe(document.documentElement, {
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-label'],
    });
    window.addEventListener('load', function () {
      setTimeout(fix, 1000);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
