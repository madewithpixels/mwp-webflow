/* About sequence letter-window mask (was Home footer inline script). Cut unchanged. */
  /* About sequence: native GSAP phases; an SVG clip follows the H2 */
  (function () {
    'use strict';

    function init() {
      const panel = document.querySelector('.ticker__sticky');
      const source = panel && panel.querySelector('.ticker__mask');
      const heading = source && source.querySelector('.type__mask');
      if (!heading || panel.querySelector('[data-ticker-mask-content]')) return;
      if (!CSS.supports('clip-path', 'url("#mwp-ticker-letter-window")')) return;
      const rows = Array.from(panel.children).filter((el) => el.matches('.ticker__row'));
      if (!rows.length) return;
      const sequence = panel.closest('[data-mwp-sequence]');
      const wipePhase = sequence && sequence.querySelector('[data-sequence-phase="wipe"]');
      const maskPhase = sequence && sequence.querySelector('[data-sequence-phase="mask"]');
      const reducedMotion = MWP.reduce;
      if (sequence && wipePhase && maskPhase) sequence.setAttribute('data-mwp-sequence-ready', '');
      let readDistance = 0;
      let wipeDistance = 0;
      let textDistance = 0;
      let lastSequenceHeight = 0;
      const stage = panel.closest('.about-section');
      const landscapePhone = window.matchMedia('(min-width: 480px) and (max-width: 767px)');

      function measureSequence(height) {
        if (!sequence || !wipePhase || !maskPhase) return;
        // lengths come from the Webflow "Tuning" variables (hold and sweep in screen heights)
        // landscape phones: the panel may be taller than the screen; it scrolls to its end first, then holds
        const extra = landscapePhone.matches && stage ? Math.max(0, stage.offsetHeight - height) : 0;
        sequence.style.setProperty('--about-stage-top', -extra + 'px');
        readDistance = height * MWP.tune('about-top-hold-screens', 1.15) + extra;
        wipeDistance = height * MWP.tune('about-top-sweep-screens', 1.76);
        // mask (marquee) phase scroll distance = the heading's width x "About Marquee Length"
        textDistance = heading.getBoundingClientRect().width * MWP.tune('about-marquee-length', 1);
        const total = height + readDistance + wipeDistance + textDistance;
        wipePhase.style.top = readDistance + 'px';
        wipePhase.style.height = wipeDistance + 'px';
        maskPhase.style.top = readDistance + wipeDistance + 'px';
        maskPhase.style.height = textDistance + 'px';
        sequence.style.height = total + 'px';
        sequence.setAttribute('data-sequence-text-distance', textDistance.toFixed(2));
        if (Math.abs(total - lastSequenceHeight) > 1) {
          lastSequenceHeight = total;
          // fire resize so Webflow re-measures when the page length changes
          requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
        }
      }

      const baseline = document.createElement('span');
      baseline.setAttribute('aria-hidden', 'true');
      baseline.style.cssText = 'display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline;';
      heading.appendChild(baseline);

      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('width', '0');
      svg.setAttribute('height', '0');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      svg.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;';
      const defs = document.createElementNS(ns, 'defs');
      const clip = document.createElementNS(ns, 'clipPath');
      clip.id = 'mwp-ticker-letter-window';
      clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
      const letters = document.createElementNS(ns, 'text');
      letters.setAttribute('xml:space', 'preserve');
      clip.appendChild(letters);
      defs.appendChild(clip);
      svg.appendChild(defs);
      panel.insertBefore(svg, source);

      const backing = document.createElement('div');
      backing.setAttribute('data-ticker-mask-backing', '');
      backing.setAttribute('aria-hidden', 'true');
      backing.style.cssText = 'position:absolute;inset:0;pointer-events:none;mix-blend-mode:hard-light;opacity:0.7;';
      panel.insertBefore(backing, source);

      const layer = document.createElement('div');
      layer.setAttribute('data-ticker-mask-content', '');
      layer.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;box-sizing:border-box;';
      panel.insertBefore(layer, source);
      rows.forEach((row) => layer.appendChild(row));

      let queued = false;
      let needsMeasure = true;
      let paddingLeft = 0;
      function sync() {
        queued = false;
        const p = panel.getBoundingClientRect();
        if (!p.width || !p.height) {
          // marquee hidden (portrait): give back the height set for landscape, or turning the phone leaves a gap
          if (lastSequenceHeight) {
            lastSequenceHeight = 0;
            sequence.style.height = '';
            sequence.style.removeProperty('--about-stage-top');
            needsMeasure = true;
            requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
          }
          return;
        }
        if (needsMeasure) {
          needsMeasure = false;
          const type = getComputedStyle(heading);
          const layout = getComputedStyle(panel);
          letters.textContent = heading.textContent.replace(/\s+/g, ' ').trim();
          ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontStretch', 'letterSpacing', 'fontKerning', 'fontFeatureSettings', 'fontVariationSettings'].forEach((key) => {
            letters.style[key] = type[key];
          });
          paddingLeft = parseFloat(type.paddingLeft) || 0;
          ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'justifyContent', 'alignItems', 'rowGap'].forEach((key) => {
            layer.style[key] = layout[key];
          });
          backing.style.backgroundColor = type.color;
          backing.style.clipPath = 'url("#mwp-ticker-letter-window")';
          layer.style.clipPath = 'url("#mwp-ticker-letter-window")';
          measureSequence(p.height);
          if (heading.style.opacity !== '0') heading.style.opacity = '0';
          if (!panel.hasAttribute('data-ticker-mask-ready')) panel.setAttribute('data-ticker-mask-ready', '');
        }
        const h = heading.getBoundingClientRect();
        const b = baseline.getBoundingClientRect();
        letters.setAttribute('x', String(h.left - p.left + paddingLeft));
        letters.setAttribute('y', String(b.top - p.top));
        if (sequence && wipePhase && maskPhase) {
          const distance = -sequence.getBoundingClientRect().top;
          const phase = distance < readDistance ? 'read' : distance < readDistance + wipeDistance ? 'wipe' : distance < readDistance + wipeDistance + textDistance ? 'mask' : 'exit';
          if (sequence.getAttribute('data-sequence-state') !== phase) sequence.setAttribute('data-sequence-state', phase);
          const visible = reducedMotion.matches || phase === 'mask' || phase === 'exit';
          layer.style.visibility = backing.style.visibility = visible ? 'visible' : 'hidden';
        }
      }
      function queue(measure) {
        needsMeasure = needsMeasure || measure === true;
        if (queued) return;
        queued = true;
        requestAnimationFrame(sync);
      }
      window.mwpRefreshTickerMask = () => queue(true);
      const resize = new ResizeObserver(() => queue(true));
      resize.observe(panel);
      resize.observe(heading);
      new MutationObserver((records) => queue(records.some((r) => r.type !== 'attributes'))).observe(heading, { attributes: true, attributeFilter: ['style'], childList: true, characterData: true, subtree: true });
      window.addEventListener('resize', () => queue(true), { passive: true }); // not MWP.onResize: re-measure at once
      MWP.onScroll(() => queue(false), sequence || panel); // rests while About is far away
      reducedMotion.addEventListener('change', () => queue(true));
      window.addEventListener('pageshow', () => queue(true));
      if (document.fonts) {
        document.fonts.ready.then(() => queue(true));
        document.fonts.addEventListener('loadingdone', () => queue(true));
      }
      queue(true);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
  })();
