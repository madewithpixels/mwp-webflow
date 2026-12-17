/* Pricing on portrait phones: the cards and the estimate panel stack. The sticky layout itself is set in Webflow
   (mobile portrait styles). This adds what Webflow can't know, because it depends on the text size:
   - a card that fits the screen pins; a card taller than the screen doesn't pin, it scrolls like the rest of the page
   - the last card, if it fits, stays put while the estimate panel slides over it
   - the estimate panel stays put while the Work section slides over it (a taller panel scrolls to its end first)
   Without this script the cards still stack and the rest scrolls normally. */
(function () {
  var wrapper = document.querySelector('.pricing-wrapper'),
    cta = document.querySelector('.pricing-cta');
  if (!wrapper || !cta || !window.ResizeObserver) return;
  var cards = Array.prototype.slice.call(wrapper.querySelectorAll('.pricing-block'));
  if (!cards.length) return;

  var style = document.head.appendChild(document.createElement('style'));
  // same width as Webflow's mobile portrait breakpoint
  var phone = window.matchMedia('(max-width: 478px)');

  // the height the cards are built to (min-height 100lvh), so Safari's toolbar doesn't change the answer
  var probe = document.body.appendChild(document.createElement('div'));
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';

  function set() {
    if (!phone.matches) {
      style.textContent = '';
      return;
    }
    var screen = probe.offsetHeight;
    var tall = cards.map(function (card) {
      return card.offsetHeight > screen + 1;
    });
    // a tall card: no pin, no reading hold after it, and no fade while it is still being read
    var css = cards
      .map(function (card, i) {
        if (!tall[i]) return '';
        var sel = '.pricing-wrapper > .pricing-block:nth-child(' + (i + 1) + ')';
        return (
          sel +
          '{position:relative;top:auto;margin-bottom:0}' +
          sel +
          ' .price-card-content{opacity:1 !important;visibility:inherit !important}'
        );
      })
      .join('');
    // apply those first: the wrapper's height below depends on the margins they remove
    style.textContent = '@media (max-width: 478px){' + css + '}';

    if (tall[cards.length - 1]) {
      css += '.pricing-wrapper{position:relative;top:auto}.pricing-cta{margin-top:0 !important}';
    } else {
      css += '.pricing-wrapper{top:-' + (wrapper.offsetHeight - cards[cards.length - 1].offsetHeight) + 'px}';
    }
    // 0, or negative by however much the panel is taller than the screen
    css += '.pricing-cta{top:min(0px, 100dvh - ' + cta.offsetHeight + 'px)}';
    // lvh, not dvh: these change the page's layout, which must not move when Safari's toolbar shows or hides
    css += '.section-clipping-mask > .container{min-height:calc(' + cta.offsetHeight + 'px + 100lvh)}';
    css += 'section.portfolio{margin-top:-100lvh}';
    style.textContent = '@media (max-width: 478px){' + css + '}';
  }

  var watch = new ResizeObserver(set);
  cards.concat(cta, probe).forEach(function (el) {
    watch.observe(el);
  });
  phone.addEventListener('change', set);
})();
