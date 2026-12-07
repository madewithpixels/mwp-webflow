document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('.contact-btn-wrapper .menu-button');
  if (!links.length) return;
  var canHover = matchMedia('(hover: hover)');
  var EDGE = MWP.tune('contact-bubble-screen-margin-px', 12); // px kept clear of the screen edges
  var GAP = MWP.tune('contact-bubble-button-gap-px', 14); // px between the button and the bubble
  Array.prototype.forEach.call(links, function (link, n) {
    var label = link.querySelector('.menu-button-label');
    var href = link.getAttribute('href') || '';
    var text = (label ? label.textContent : decodeURIComponent(href.replace(/^(tel:|mailto:)/, '').split('?')[0])).trim();
    if (!text) return;

    var tip = document.createElement('div');
    tip.className = 'mwp-contact-tip';
    tip.id = 'mwp-contact-tip-' + n;
    var span = document.createElement('span');
    span.className = 'mwp-contact-tip__text';
    span.textContent = text;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mwp-contact-tip__copy';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy ' + text);
    tip.appendChild(span);
    tip.appendChild(btn);
    link.insertAdjacentElement('afterend', tip);
    link.setAttribute('aria-describedby', tip.id);

    var hideTimer, resetTimer;
    // place in screen coordinates, then convert to the wrapper's (it may be moved by the hero nav slide)
    function place() {
      var box = tip.offsetParent || document.body;
      var p = box.getBoundingClientRect();
      var r = link.getBoundingClientRect();
      var w = tip.offsetWidth;
      var h = tip.offsetHeight;
      var vw = document.documentElement.clientWidth;
      var vh = window.innerHeight;
      var mid = r.left + r.width / 2;
      var left = Math.max(EDGE, Math.min(mid - w / 2, vw - EDGE - w));
      var above = r.bottom + GAP + h > vh - EDGE && r.top - GAP - h > EDGE;
      var top = above ? r.top - GAP - h : r.bottom + GAP;
      tip.classList.toggle('is-above', above);
      tip.style.left = Math.round(left - p.left - box.clientLeft) + 'px';
      tip.style.top = Math.round(top - p.top - box.clientTop) + 'px';
      tip.style.setProperty('--tip-arrow', Math.round(Math.max(18, Math.min(w - 18, mid - left))) + 'px');
    }
    function show() {
      clearTimeout(hideTimer);
      place();
      tip.classList.add('is-on');
    }
    function hide() {
      clearTimeout(hideTimer);
      tip.classList.remove('is-on');
    }
    function hideSoon() {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, MWP.tune('contact-bubble-hide-delay-ms', 250));
    }

    link.addEventListener('mouseenter', function () {
      if (canHover.matches) show();
    });
    link.addEventListener('mouseleave', hideSoon);
    tip.addEventListener('mouseenter', function () {
      clearTimeout(hideTimer);
    });
    tip.addEventListener('mouseleave', hideSoon);
    link.addEventListener('focus', function () {
      try {
        if (link.matches(':focus-visible')) show();
      } catch (e) {}
    });
    [link, tip].forEach(function (el) {
      el.addEventListener('focusout', function (e) {
        var to = e.relatedTarget;
        if (!to || (to !== link && !tip.contains(to))) hide();
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !tip.classList.contains('is-on')) return;
      var inside = tip.contains(document.activeElement);
      hide();
      if (inside) link.focus();
    });
    MWP.onScroll(hide); // also runs on resize

    function fallbackCopy() {
      var t = document.createElement('textarea');
      t.value = text;
      t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(t);
      t.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (e) {}
      t.remove();
      return ok;
    }
    function copied(ok) {
      btn.textContent = ok ? 'Copied' : 'Copy failed';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(
        function () {
          btn.textContent = 'Copy';
        },
        MWP.tune('contact-bubble-copied-message-ms', 1600),
      );
    }
    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            copied(true);
          },
          function () {
            copied(fallbackCopy());
          },
        );
      } else copied(fallbackCopy());
    });
  });
});
