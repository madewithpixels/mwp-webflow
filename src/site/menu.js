/* SmashBurger menu (1 Jan 2027). The panel is a native popover, opened by the burger and closed by the button inside it: the browser handles opening,
   Escape and focus. The styles are at the end of index.css, the look is on the classes in Webflow (SB Header).
   This sends the mwp-nav:open and mwp-nav:close events that the other menu scripts and the Menu Wipe interaction listen for. */
(function () {
  const root = document.querySelector('[data-mwp-navbar]');
  const menu = root && root.querySelector('[data-mwp-menu]');
  const panel = root && root.querySelector('[data-mwp-panel]');
  if (!menu || !panel || root.sbMenu) return;
  root.sbMenu = true;
  const burger = root.querySelector('[data-mwp-trigger]');
  const cross = panel.querySelector('[data-mwp-close]');
  if (!burger || !cross) return;
  // Browsers from before popovers (Safari 16, Chrome 113, Firefox 124 and older): this script opens and closes the panel itself, see "Older browsers" below
  const native = !!panel.showPopover;
  let open = false;

  // the other scripts read and set menu.open, as they would on a details element
  Object.defineProperty(menu, 'open', {
    configurable: true,
    get: () => open,
    set: (v) => {
      if (!!v === open) return;
      if (v) show();
      else hide();
    },
  });

  // the close button sits exactly over the burger, wherever the header has put it. Also while the menu closes: it stays drawn on top for a second
  // (index.css) as a link to or from the hero slides the burger across, and has to slide with it.
  function place() {
    const r = burger.getBoundingClientRect();
    cross.style.left = r.left + 'px';
    cross.style.top = r.top + 'px';
    cross.style.width = r.width + 'px';
    cross.style.height = r.height + 'px';
  }
  function follow(until) {
    place();
    if (performance.now() < until) requestAnimationFrame(() => follow(until));
  }

  // an open popover sits above everything, so the cookie banner becomes one too while the menu is open
  function banner(on) {
    const b = document.getElementById('cc-banner');
    if (!native || !b || on === b.hasAttribute('popover')) return; // without popovers the banner is on top anyway
    if (on) {
      b.setAttribute('popover', 'manual');
      b.showPopover();
    } else {
      if (b.matches(':popover-open')) b.hidePopover();
      b.removeAttribute('popover');
    }
  }

  // opened before this script arrived: closed again, then opened properly once the page is ready, so it gets its background and circles
  const early = native && panel.matches(':popover-open');
  if (early) panel.hidePopover();

  function change(now) {
    open = now;
    menu.toggleAttribute('open', open);
    root.dataset.state = open ? 'open' : 'closed';
    follow(performance.now() + (open ? 600 : 1100));
    if (!open) banner(false);
    root.dispatchEvent(
      new CustomEvent('mwp-nav:' + (open ? 'open' : 'close'), { bubbles: true, detail: { root, menu, trigger: burger, panel } }),
    );
  }
  function show() {
    if (native) return panel.showPopover();
    if (open) return;
    panel.setAttribute('data-mwp-open', '');
    change(true);
    document.documentElement.style.overflow = 'hidden';
    if (window.lenis) window.lenis.checkOverflow(); // it only notices a locked page by itself in newer browsers
    cross.focus({ preventScroll: true });
  }
  function hide() {
    if (native) return panel.hidePopover();
    if (!open) return;
    const inside = panel.contains(document.activeElement);
    panel.removeAttribute('data-mwp-open');
    change(false);
    document.documentElement.style.overflow = '';
    if (window.lenis) window.lenis.checkOverflow();
    if (inside) burger.focus({ preventScroll: true });
  }
  if (native) {
    panel.addEventListener('beforetoggle', (e) => change(e.newState === 'open'));
    panel.addEventListener('toggle', () => banner(open));
  } else {
    // Older browsers: what the popover would have done. The CSS reads data-mwp-open where it reads :popover-open.
    root.setAttribute('data-mwp-fallback', '');
    [burger, cross].forEach((b) => b.addEventListener('click', () => (open ? hide() : show())));
    addEventListener('keydown', (e) => {
      if (open && e.key === 'Escape') hide();
    });
  }
  panel.addEventListener('click', (e) => {
    if (open && e.target.closest('a')) hide();
  });
  addEventListener('resize', () => {
    if (open) place();
  });
  if (early) addEventListener('DOMContentLoaded', () => panel.showPopover(), { once: true });
})();
