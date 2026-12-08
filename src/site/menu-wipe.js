// Menu wipe: plays the Webflow Interactions menu-open / menu-close (MenuWipe 1.0.0).
/* Menu wipe: plays the menu animations built in Webflow Interactions */
(function () {
/* The Instant Estimate button in the menu has no resting hidden state, so on the first open it showed for a frame
before the interaction took hold. Keep it invisible until the open animation has drawn its first frame. */
var held = document.querySelectorAll('[data-mwp-panel] .instant-quote-btn');
function show(on) {
held.forEach(function (b) { b.style.visibility = on ? '' : 'hidden'; });
}
show(false);
function play(name) {
return function (e) {
if (!e.target.matches('[data-mwp-navbar]')) return;
try {
Webflow.require('ix3').emit(name);
} finally {
if (name === 'menu-open') requestAnimationFrame(function () { requestAnimationFrame(function () { show(true); }); });
}
};
}
document.addEventListener('mwp-nav:open', play('menu-open'));
document.addEventListener('mwp-nav:close', play('menu-close'));
})();
