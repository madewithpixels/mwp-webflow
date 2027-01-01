/* SmashBurger menu (1 Jan 2027). The panel is a native popover, opened by the burger and closed by the button inside it: the browser handles opening,
   Escape and focus. The styles are at the end of index.css, the look is on the classes in Webflow (SB Header).
   This sends the mwp-nav:open and mwp-nav:close events that the other menu scripts and the Menu Wipe interaction listen for. */
(function () {
  const root = document.querySelector('[data-mwp-navbar]');
  const menu = root && root.querySelector('[data-mwp-menu]');
  const panel = root && root.querySelector('[data-mwp-panel]');
  if (!menu || !panel || !panel.showPopover || root.sbMenu) return;
  root.sbMenu = true;
  const burger = root.querySelector('[data-mwp-trigger]');
  const cross = panel.querySelector('[data-mwp-close]');
  if (!burger || !cross) return;
  let open = false;

  // the other scripts read and set menu.open, as they would on a details element
  Object.defineProperty(menu, 'open', {
    configurable: true,
    get: () => open,
    set: (v) => {
      if (!!v === open) return;
      if (v) panel.showPopover();
      else panel.hidePopover();
    },
  });

  // the close button sits exactly over the burger, wherever the header has put it
  function place() {
    const r = burger.getBoundingClientRect();
    cross.style.left = r.left + 'px';
    cross.style.top = r.top + 'px';
    cross.style.width = r.width + 'px';
    cross.style.height = r.height + 'px';
  }
  function follow(until) {
    place();
    if (open && performance.now() < until) requestAnimationFrame(() => follow(until));
  }

  // an open popover sits above everything, so the cookie banner becomes one too while the menu is open
  function banner(on) {
    const b = document.getElementById('cc-banner');
    if (!b || on === b.hasAttribute('popover')) return;
    if (on) {
      b.setAttribute('popover', 'manual');
      b.showPopover();
    } else {
      if (b.matches(':popover-open')) b.hidePopover();
      b.removeAttribute('popover');
    }
  }

  // opened before this script arrived: closed again, then opened properly once the page is ready, so it gets its background and circles
  const early = panel.matches(':popover-open');
  if (early) panel.hidePopover();

  panel.addEventListener('beforetoggle', (e) => {
    open = e.newState === 'open';
    menu.toggleAttribute('open', open);
    root.dataset.state = open ? 'open' : 'closed';
    if (open) follow(performance.now() + 600);
    else banner(false);
    root.dispatchEvent(
      new CustomEvent('mwp-nav:' + (open ? 'open' : 'close'), { bubbles: true, detail: { root, menu, trigger: burger, panel } }),
    );
  });
  panel.addEventListener('toggle', () => banner(open));
  panel.addEventListener('click', (e) => {
    if (open && e.target.closest('a')) panel.hidePopover();
  });
  addEventListener('resize', () => {
    if (open) place();
  });
  if (early) addEventListener('DOMContentLoaded', () => panel.showPopover(), { once: true });
})();
