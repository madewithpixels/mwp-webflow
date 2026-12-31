/* Pricing desktop colour shapes (was Home footer inline script). Cut unchanged. */
  // Pricing (desktop): scroll-tied colour shapes; text and CTA are the native "Pricing Section Desktop" interaction
  (function () {
    // The pin is 8.58 screens: the 7-screen sequence, one screen where everything stands still so the cards can be read, and 0.58
    // of a screen so the colour blocks take 50% longer to leave. This turns a share of the pin into a share of the sequence.
    // Keep with "Pricing Section Desktop" (end "bottom -608%") and "Pricing CTA Arrow Build" (start "bottom -713%").
    MWP.pricingSequence = function (p) {
      var HOLD_AT = 0.47,
        EXIT_FROM = 0.565, // MASK_FROM and MASK_TO in pricing-exit.js
        EXIT_TO = 0.73,
        SLOWER = 1.5,
        x = (p * 8.58) / 7;
      if (x <= HOLD_AT) return x;
      x = Math.max(HOLD_AT, x - 1 / 7);
      if (x <= EXIT_FROM) return x;
      var slow = EXIT_FROM + (x - EXIT_FROM) / SLOWER;
      return slow < EXIT_TO ? slow : x - (EXIT_TO - EXIT_FROM) * (SLOWER - 1);
    };
    var START = MWP.tune('pricing-shapes-start', 0), // hold before the first card drops (share of the pin)
      DROP_END = MWP.tune('pricing-shapes-drop-end', 0.15),
      FORM_END = MWP.tune('pricing-shapes-form-end', 0.32),
      CARD_STAGGER = MWP.tune('pricing-card-stagger', 0.025); // per-card delay
    var INNER_VW = MWP.tune('pricing-inner-inset-vw', 3),
      MIN_INSET_VH = MWP.tune('pricing-minimum-top-inset-screens', 0.06),
      RADIUS = MWP.tune('pricing-corner-radius-px', 48);
    var GAP_VW = MWP.tune('pricing-card-gap-vw', 2.4); // edge and card gap (vw)
    var MAX_CARD_PX = MWP.tune('pricing-card-maximum-width-px', 600); // max card width
    var MAX_GAP_PX = MWP.tune('pricing-card-maximum-gap-px', 48); // max gap between cards
    var INNER_X_VW = MWP.tune('pricing-text-inset-vw', 2.4); // text inset (vw)
    var s = document.querySelector('.pricing');
    if (!s) return;
    var wrapper = s.querySelector('.pricing-wrapper');
    var blocks = Array.prototype.slice.call(s.querySelectorAll('.pricing-block'));
    var boxes = blocks.map(function (b) {
      return b.querySelector('.price-card-content') || b;
    });
    var kids = boxes.map(function (c) {
      return Array.prototype.slice.call(c.children);
    });
    var CLEAR_PX = MWP.tune('pricing-menu-clearance-px', 16); // space kept between the menu buttons and the cards
    // 992px+ and 750px+ tall, and not an upright tablet (992-1100px wide, portrait); other windows get the stacked layout (Home head, keep 750 and 1100 in step)
    var desktop = window.matchMedia('(min-width: 1101px) and (min-height: 750px), (min-width: 992px) and (min-height: 750px) and (orientation: landscape)');
    var reduce = MWP.reduce;
    var wasDesktop = null;
    var insetV = 0,
      cardH = 0,
      sides = blocks.map(function () {
        return { l: 0, r: 0, d: 0 };
      });
    var clamp = MWP.clamp,
      ease = MWP.ease;
    function progress() {
      // progress through the pin (.pin-spacer)
      var sp = s.parentElement;
      var host = sp && sp.classList.contains('pin-spacer') ? sp : s;
      return MWP.pricingSequence(clamp(-host.getBoundingClientRect().top / Math.max(1, host === s ? s.offsetHeight : host.offsetHeight - s.offsetHeight)));
    }
    function measure() {
      if (!desktop.matches) return;
      var vh = window.innerHeight,
        vw = window.innerWidth / 100;
      if (wrapper) {
        blocks.forEach(unslide);
        var wr = wrapper.getBoundingClientRect(),
          g = Math.min(GAP_VW * vw, MAX_GAP_PX),
          cw = Math.min((wr.width - 4 * g) / 3, MAX_CARD_PX),
          edge = (wr.width - 3 * cw - 2 * g) / 2,
          ix = INNER_X_VW * vw;
        blocks.forEach(function (b, i) {
          var br = b.getBoundingClientRect();
          var left = edge + i * (cw + g);
          var l = left - (br.left - wr.left),
            r = br.right - wr.left - (left + cw),
            d = 0;
          // card wider than its third: slide the block instead
          if (r < 0) {
            d = -r;
            l += r;
            r = 0;
          } else if (l < 0) {
            d = l;
            r += l;
            l = 0;
          }
          sides[i] = { l: l, r: r, d: d };
          b.style.paddingLeft = l + ix + 'px';
          b.style.paddingRight = r + ix + 'px';
        });
      }
      var inner = INNER_VW * vw,
        below = INNER_X_VW * vw, // under the prices: the same gap as beside them
        tallest = 0;
      kids.forEach(function (list, i) {
        var gap = parseFloat(getComputedStyle(boxes[i]).rowGap) || 0,
          h = 0;
        list.forEach(function (k, n) {
          h += k.offsetHeight;
          if (n < list.length - 1) h += parseFloat(getComputedStyle(k).marginBottom) || 0; // space under the text counts too
        });
        h += gap * Math.max(0, list.length - 1);
        if (h > tallest) tallest = h;
      });
      // measured to the letters of the last line, not to its line box
      var last = boxes[0] && boxes[0].querySelector('.price-block > :last-child'),
        type = last && getComputedStyle(last);
      if (type) below -= Math.max(0, (parseFloat(type.lineHeight) - parseFloat(type.fontSize) * 0.7) / 2 || 0);
      cardH = tallest + inner + below;
      insetV = Math.max(vh * MIN_INSET_VH, (vh - cardH) / 2);
      // centred cards that would sit under the menu buttons drop to the bottom (margin = the card gap)
      // (where the buttons rest: they start a little higher while the page loads, and the bar is fixed)
      var nav = document.querySelector('.mwp-css-nav_summary'),
        navBottom = nav ? nav.offsetHeight : 0;
      for (var el = nav; el; el = el.offsetParent) navBottom += el.offsetTop;
      if (nav && insetV < navBottom + CLEAR_PX) {
        var margin = Math.min(GAP_VW * vw, MAX_GAP_PX);
        insetV = vh - margin - cardH;
        // still too tall (1024 x 768): first less space above the heading, then a smaller margin under the card
        var over = navBottom + CLEAR_PX / 2 - insetV;
        if (over > 0) {
          var trim = Math.min(over, Math.max(0, inner - INNER_X_VW * vw));
          inner -= trim;
          cardH -= trim;
          insetV += trim + Math.min(over - trim, margin / 2);
        }
      }
      blocks.forEach(function (b, i) {
        var end = kids[i][kids[i].length - 1],
          spare = end ? parseFloat(getComputedStyle(end).marginBottom) || 0 : 0; // a margin under the prices is part of the gap, not extra
        b.style.paddingTop = insetV + inner + 'px';
        b.style.paddingBottom = Math.max(0, Math.max(0, vh - insetV - cardH) + below - spare) + 'px';
      });
    }
    // only remove transforms this script set (below 992px the interactions use transform)
    function unslide(b) {
      if (!b.dataset.mwpSlide) return;
      b.style.transform = '';
      delete b.dataset.mwpSlide;
    }
    function clear() {
      s.classList.remove('js-form');
      blocks.forEach(function (b) {
        b.style.clipPath = b.style.paddingTop = b.style.paddingBottom = b.style.paddingLeft = b.style.paddingRight = b.style.visibility = '';
        unslide(b);
      });
    }
    function render() {
      if (!desktop.matches) {
        if (wasDesktop !== false) clear();
        wasDesktop = false;
        return;
      }
      wasDesktop = true;
      s.classList.add('js-form');
      var p = progress(),
        vh = window.innerHeight;
      // +2px so nothing peeks out
      var bh = (blocks[0] ? blocks[0].getBoundingClientRect().height : vh) + 2;
      blocks.forEach(function (bl, i) {
        var q = p - START - i * CARD_STAGGER;
        var a = ease(clamp(q / DROP_END));
        var b = ease(clamp((q - DROP_END) / (FORM_END - DROP_END)));
        // reduced motion: no pin and no build, the finished cards just stand there (layout in index.css)
        if (reduce.matches) a = b = 1;
        bl.style.visibility = a > 0 ? '' : 'hidden';
        var top = b * insetV,
          left = b * sides[i].l,
          right = b * sides[i].r,
          bottom = (1 - a) * bh + b * Math.max(0, bh - 2 - insetV - cardH), // the 2px is only for hiding the card
          r = b * RADIUS;
        if (sides[i].d) {
          bl.style.transform = 'translateX(' + b * sides[i].d + 'px)';
          bl.dataset.mwpSlide = '1';
        } else unslide(bl);
        bl.style.clipPath = 'inset(' + top + 'px ' + right + 'px ' + bottom + 'px ' + left + 'px round 0px ' + r + 'px ' + r + 'px ' + r + 'px)';
      });
    }
    function refresh() {
      measure();
      render();
    }
    MWP.onScroll(render, s); // rests while Pricing is far away; pricing-exit.js must use the same element
    MWP.onResize(refresh);
    refresh();
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(refresh);
    window.addEventListener('load', refresh);
  })();
