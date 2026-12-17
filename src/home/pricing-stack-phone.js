/* Pricing on portrait phones: the cards and the estimate panel stack. The sticky layout itself is set in Webflow
   (mobile portrait styles). This adds the offsets Webflow can't know, because they depend on the text size:
   - a card or panel taller than the screen scrolls to its end before it pins
   - the last card stays put while the estimate panel slides over it
   - the estimate panel stays put while the Work section slides over it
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

  // 0, or negative by however much the element is taller than the screen.
  // The cards are measured against lvh, the height they are built to (min-height 100lvh): against dvh a card
  // that fits would pin higher by the height of Safari's toolbar and slide its heading under the nav.
  function pin(height, unit) {
    return 'min(0px, 100' + (unit || 'lvh') + ' - ' + height + 'px)';
  }

  function set() {
    if (!phone.matches) {
      style.textContent = '';
      return;
    }
    var last = cards[cards.length - 1].offsetHeight;
    var css = cards
      .map(function (card, i) {
        return '.pricing-wrapper > .pricing-block:nth-child(' + (i + 1) + '){top:' + pin(card.offsetHeight) + '}';
      })
      .join('');
    css += '.pricing-wrapper{top:calc(' + pin(last) + ' - ' + (wrapper.offsetHeight - last) + 'px)}';
    css += '.pricing-cta{top:' + pin(cta.offsetHeight, 'dvh') + '}';
    // lvh, not dvh: these change the page's layout, which must not move when Safari's toolbar shows or hides
    css += '.section-clipping-mask > .container{min-height:calc(' + cta.offsetHeight + 'px + 100lvh)}';
    css += 'section.portfolio{margin-top:-100lvh}';
    style.textContent = '@media (max-width: 478px){' + css + '}';
  }

  var watch = new ResizeObserver(set);
  cards.concat(cta).forEach(function (el) {
    watch.observe(el);
  });
  phone.addEventListener('change', set);
})();
