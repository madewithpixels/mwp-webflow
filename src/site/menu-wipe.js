// Menu wipe: plays the Webflow Interactions menu-open / menu-close (MenuWipe 1.0.0).
/* Menu wipe: plays the menu animations built in Webflow Interactions */
(function () {
function play(name) {
return function (e) {
if (!e.target.matches('[data-mwp-navbar]')) return;
Webflow.require('ix3').emit(name);
};
}
document.addEventListener('mwp-nav:open', play('menu-open'));
document.addEventListener('mwp-nav:close', play('menu-close'));
})();
