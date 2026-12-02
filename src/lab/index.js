// Colour lab (R-228, D-030): a floating panel for trying colour schemes on the staging site. Dev tool, not part of the launch bundles.
// Runs only on *.webflow.io and only with ?lab in the address (or the session flag it sets); ?lab=0 switches it off. Preview only: nothing is written to Webflow.
// Served from jsDelivr (dist/lab.min.js) by a one-line loader, phase 2. See docs/colour-lab.md.
(function () {
if (!/\.webflow\.io$/.test(location.hostname)) return;
var q = /[?&]lab(?:=([^&]*))?(?:&|$)/.exec(location.search), on = false;
try {
if (q) { if (q[1] === '0') sessionStorage.removeItem('mwp-lab'); else sessionStorage.setItem('mwp-lab', '1'); }
on = sessionStorage.getItem('mwp-lab') === '1';
} catch (e) { on = !!q && q[1] !== '0'; }
if (!on) return;
function go() { setTimeout(start, 300); }
if (document.readyState === 'complete') go(); else addEventListener('load', go);
function start() {
if (window.__mwpLab) window.__mwpLab.remove();
var root = document.documentElement;
var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
var probe = document.createElement('i'); probe.style.display = 'none'; document.body.appendChild(probe);
var toRgb = function (str) {
probe.style.color = ''; probe.style.color = str; if (!probe.style.color) return null;
var s = getComputedStyle(probe).color, m = s.match(/[\d.]+/g); if (!m) return null; m = m.map(Number);
if (/^color\(/.test(s)) m = m.slice(0, 3).map(function (v) { return v * 255; });
return m;
};
var h2 = function (v) { return Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0'); };
var rgb2hex = function (a) { return '#' + h2(a[0]) + h2(a[1]) + h2(a[2]); };
var hex2rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); };
var inv = function (h) { return rgb2hex(hex2rgb(h).map(function (v) { return 255 - v; })); };
var lum = function (h) { var c = hex2rgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
var ratio = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
var badge = function (r) { return r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large' : 'FAIL'; };
var hex2hsv = function (h) { var c = hex2rgb(h).map(function (v) { return v / 255; }), r = c[0], g = c[1], b = c[2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, H = 0; if (d) { H = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; } return [H, mx ? d / mx : 0, mx]; };
var hsv2hex = function (a) { var H = ((a[0] % 360) + 360) % 360, S = a[1], V = a[2], c = V * S, x = c * (1 - Math.abs((H / 60) % 2 - 1)), m = V - c, t = H < 60 ? [c, x, 0] : H < 120 ? [x, c, 0] : H < 180 ? [0, c, x] : H < 240 ? [0, x, c] : H < 300 ? [x, 0, c] : [c, 0, x]; return rgb2hex([(t[0] + m) * 255, (t[1] + m) * 255, (t[2] + m) * 255]); };
var hex2hsl = function (h) { var c = hex2rgb(h).map(function (v) { return v / 255; }), r = c[0], g = c[1], b = c[2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), H = 0, S = 0, L = (mx + mn) / 2; if (mx !== mn) { var d = mx - mn; S = L > .5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; } return [H, S, L]; };
var hsl2hex = function (a) { var H = ((a[0] % 360) + 360) % 360, S = a[1], L = a[2], c = (1 - Math.abs(2 * L - 1)) * S, x = c * (1 - Math.abs((H / 60) % 2 - 1)), m = L - c / 2, t = H < 60 ? [c, x, 0] : H < 120 ? [x, c, 0] : H < 180 ? [0, c, x] : H < 240 ? [0, x, c] : H < 300 ? [x, 0, c] : [c, 0, x]; return rgb2hex([(t[0] + m) * 255, (t[1] + m) * 255, (t[2] + m) * 255]); };
var names = {}, declared = {};
Array.prototype.forEach.call(document.styleSheets, function (sh) {
var rs; try { rs = sh.cssRules; } catch (e) { return; }
Array.prototype.forEach.call(rs, function (r) {
if (r.style && r.selectorText && /^(:root|html)$/.test(r.selectorText.trim()))
Array.prototype.forEach.call(r.style, function (p) { if (p.indexOf('--') === 0) { names[p] = 1; declared[p] = r.style.getPropertyValue(p).trim(); } });
});
});
var cs = getComputedStyle(root), LABELS = { slate: 'Background (slate)', offwhite: 'Main text (offwhite)' }, vars = [];
Object.keys(names).forEach(function (n) {
var key = n.slice(2);
if (/^mwp-component-library/.test(key) || /^_/.test(key) || key === 'transparent') return;
var comp = cs.getPropertyValue(n).trim(); if (!comp || /^[\d.]/.test(comp)) return;
if (!/^(#|rgb|hsl|color-mix|oklch|color\()/i.test(comp) && !/^var\(/.test(declared[n])) return;
var rgb = toRgb('var(' + n + ')'); if (!rgb) return;
var orig = rgb2hex(rgb);
vars.push({ n: n, key: key, label: LABELS[key] || key.replace(/-/g, ' '), derived: /color-mix|var\(/.test(declared[n]) || /-dark$/.test(key), orig: orig, base: inv(orig), cur: inv(orig) });
});
var libRgb = {}; Object.keys(names).forEach(function (n) { if (/^--mwp-component-library/.test(n)) { var c = toRgb('var(' + n + ')'); if (c) libRgb[c.slice(0, 3).map(Math.round).join()] = 1; } });
var byRgb = {}; vars.forEach(function (v) { byRgb[hex2rgb(v.orig).join()] = v; });
var hard = {}, locs = [], reCol = /rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)(?:[\s,/]+([\d.]+%?))?\s*\)/g;
var walk = function (list) {
Array.prototype.forEach.call(list, function (r) {
if (r.cssRules && !r.style) { walk(r.cssRules); return; } if (!r.style) return;
for (var i = 0; i < r.style.length; i++) {
var p = r.style[i]; if (p.indexOf('--') === 0) continue;
var val = r.style.getPropertyValue(p); if (!val || val.indexOf('rgb') < 0) continue;
var found = false;
val.replace(reCol, function (m, R, G, B) { var k = [R, G, B].join(); if (libRgb[k] || k === '0,0,0') return m; found = true; if (!byRgb[k]) { (hard[k] = hard[k] || { k: k, orig: rgb2hex([+R, +G, +B]), count: 0 }).count++; } return m; });
if (found) locs.push({ style: r.style, prop: p, orig: val, pri: r.style.getPropertyPriority(p) });
}
});
};
Array.prototype.forEach.call(document.styleSheets, function (sh) { var rs; try { rs = sh.cssRules; } catch (e) { return; } walk(rs); });
var hardList = Object.keys(hard).map(function (k) { return hard[k]; }).filter(function (h) { return h.count >= 2; }).sort(function (a, b) { return b.count - a.count; }).slice(0, 18).map(function (h) { h.base = inv(h.orig); h.cur = inv(h.orig); return h; });
var hardByK = {}; hardList.forEach(function (h) { hardByK[h.k] = h; });
var live = locs.filter(function (l) { var ok = false; l.orig.replace(reCol, function (m, R, G, B) { var k = [R, G, B].join(); if (byRgb[k] || hardByK[k]) ok = true; return m; }); return ok; });
var css = document.createElement('style');
css.textContent=('#mwp-lab{position:fixed;z-index:2147483647;width:340px;max-height:88vh;overflow:auto;resize:both;min-width:280px;min-height:120px;max-width:92vw;background:rgba(8,12,16,.93);color:#ccc;font:11px/1.5 monospace;border:1px solid rgba(255,255,255,.14);border-radius:6px;box-shadow:0 6px 30px rgba(0,0,0,.5);backdrop-filter:blur(6px);box-sizing:border-box}' +
'#mwp-lab.popped{position:static;width:auto;max-width:none;max-height:none;height:100vh;resize:none;border:0;border-radius:0;box-shadow:none}#mwp-lab.popped .hd{cursor:default}' +
'~*{box-sizing:border-box;font-family:inherit}~.hd{display:flex;justify-content:space-between;align-items:center;cursor:move;padding:7px 10px;background:rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.1);position:sticky;top:0;z-index:2;user-select:none;color:#eee;text-transform:uppercase;letter-spacing:.06em;font-weight:700}' +
'~.bd{padding:8px 10px;user-select:none}~.sec{margin:10px 0 4px;color:#8a949c;text-transform:uppercase;letter-spacing:.08em;font-size:10px;border-top:1px solid rgba(255,255,255,.12);padding-top:8px}' +
'~button{background:rgba(255,255,255,.08);color:#ddd;border:1px solid rgba(255,255,255,.18);border-radius:4px;padding:3px 7px;font-size:11px;cursor:pointer}~button:hover{background:rgba(255,255,255,.18)}' +
'~.row{display:flex;align-items:center;gap:6px;margin:3px 0}~.sw{width:26px;height:20px;border-radius:4px;border:1px solid rgba(255,255,255,.35);cursor:pointer;flex:none;padding:0}' +
'~.nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}~input.hx{width:68px;background:rgba(255,255,255,.07);color:#eee;border:1px solid rgba(255,255,255,.18);border-radius:4px;padding:2px 4px;font-size:11px}' +
'~.ct{width:64px;text-align:right;font-size:10px}~.ok{color:#4cd08a}~.mid{color:#e0a83a}~.bad{color:#ff6b7d}' +
'~.pk{margin:4px 0 8px 32px;display:flex;flex-direction:column;gap:6px}~.sv{position:relative;height:110px;border-radius:4px;touch-action:none;cursor:crosshair}' +
'~.hue{position:relative;height:14px;border-radius:7px;touch-action:none;cursor:ew-resize;background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}' +
'~.dot{position:absolute;width:12px;height:12px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px #000;transform:translate(-50%,-50%);pointer-events:none}' +
'~.sl{display:flex;align-items:center;gap:8px;margin:5px 0}~.sl .lb{width:74px}~.trk{position:relative;flex:1;height:18px;touch-action:none;cursor:ew-resize}' +
'~.trk:before{content:"";position:absolute;left:0;right:0;top:8px;height:3px;border-radius:2px;background:rgba(255,255,255,.22)}~.knob{position:absolute;top:3px;width:12px;height:12px;border-radius:50%;background:#eee;transform:translateX(-50%);pointer-events:none}' +
'~input.num{width:52px;background:rgba(255,255,255,.07);color:#eee;border:1px solid rgba(255,255,255,.18);border-radius:4px;padding:2px 4px;font-size:11px;text-align:right}~.note{color:#8a949c;font-size:10px;margin-top:6px}~select{background:#222;color:#eee;border:1px solid rgba(255,255,255,.18);border-radius:4px;font:11px monospace;padding:2px;max-width:130px}').replace(/~/g,'#mwp-lab ');
document.head.appendChild(css);
var vstyle = document.createElement('style'); document.head.appendChild(vstyle);
var G = { hue: 0, sat: 100, lig: 0 }, rows = [], sliders = [];
var bgVar = function () { return vars.filter(function (v) { return v.key === 'slate'; })[0]; };
var txVar = function () { return vars.filter(function (v) { return v.key === 'offwhite'; })[0]; };
var tf = function (h) { if (!G.hue && G.sat === 100 && !G.lig) return h; var a = hex2hsl(h); return hsl2hex([a[0] + G.hue, clamp(a[1] * G.sat / 100, 0, 1), clamp(a[2] + G.lig / 100, 0, 1)]); };
function apply() {
vars.forEach(function (v) { v.cur = tf(v.base); });
var t = ':root{';
vars.forEach(function (v) {
if (v.derived) { var p = vars.filter(function (x) { return x.key === v.key.replace(/-dark$/, '') && x !== v; })[0]; if (/-dark$/.test(v.key) && p && !/color-mix/.test(declared[v.n])) t += v.n + ':color-mix(in srgb,var(' + p.n + ') 92%,#000)!important;'; }
else t += v.n + ':' + v.cur + '!important;';
});
vstyle.textContent = t + '}';
vars.forEach(function (v) { if (v.derived) { var c = toRgb('var(' + v.n + ')'); if (c) v.cur = rgb2hex(c); } });
hardList.forEach(function (h) { h.cur = tf(h.base); });
var lookup = function (k) { var v = byRgb[k]; if (v && !v.derived) return v.cur; var h = hardByK[k]; return h ? h.cur : null; };
live.forEach(function (l) {
var nv = l.orig.replace(reCol, function (m, R, G2, B, A) { var c = lookup([R, G2, B].join()); if (!c) return m; var x = hex2rgb(c); return A !== undefined ? 'rgba(' + x[0] + ', ' + x[1] + ', ' + x[2] + ', ' + A + ')' : 'rgb(' + x[0] + ', ' + x[1] + ', ' + x[2] + ')'; });
l.style.setProperty(l.prop, nv, l.pri);
});
rows.forEach(function (r) { r.upd(); });
save();
}
var keep = false, restoring = false;
function save() { if (!keep || restoring) return; try { localStorage.setItem('mwp-lab-state', JSON.stringify({ v: vars.filter(function (v) { return !v.derived; }).map(function (v) { return [v.n, v.base]; }), h: hardList.map(function (h) { return [h.k, h.base]; }), G: G })); } catch (_) {} }
var panel = document.createElement('div'); panel.id = 'mwp-lab'; document.body.appendChild(panel);
var el = function (tag, c, p) { var e = document.createElement(tag); if (c) e.className = c; if (p) p.appendChild(e); return e; };
var hd = el('div', 'hd', panel); hd.innerHTML = '<span>Colour lab</span>'; var hbx = el('div', '', hd), popb = el('button', '', hbx), minb = el('button', '', hbx); hbx.style.cssText = 'display:flex;gap:4px'; popb.textContent = '\u29C9'; popb.title = 'Pop out into its own window (shift-click: always on top, closes on reload)'; minb.textContent = '\u2013';
var bd = el('div', 'bd', panel); minb.onclick = function () { bd.style.display = bd.style.display === 'none' ? '' : 'none'; };
var pre = el('div', '', bd); pre.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px';
var mkBtn = function (t, f, p) { var b = el('button', '', p || pre); b.textContent = t; b.onclick = f; return b; };
function resetSliders() { G.hue = 0; G.sat = 100; G.lig = 0; sliders.forEach(function (s) { if (s.global) s.set(s.def, true); }); }
function setAll(fn) { vars.forEach(function (v) { v.base = fn(v); }); hardList.forEach(function (h) { h.base = fn(h); }); resetSliders(); apply(); }
mkBtn('Inverse (start)', function () { setAll(function (x) { return inv(x.orig); }); });
mkBtn('Original dark', function () { setAll(function (x) { return x.orig; }); });
mkBtn('Swap bg/text', function () { var a = bgVar(), b = txVar(), s = a.base; a.base = b.base; b.base = s; apply(); });
mkBtn('Flip all', function () { setAll(function (x) { return inv(x.cur); }); });
function mkRow(parent, label, obj, isVar) {
var wrap = el('div', '', parent), r = el('div', 'row', wrap), sw = el('button', 'sw', r), nm = el('span', 'nm', r); nm.textContent = label; nm.title = label;
var hx = el('input', 'hx', r); hx.spellcheck = false; var ct = el('span', 'ct', r), pk = null;
hx.onchange = function () { var v = hx.value.trim(); if (/^#?[0-9a-f]{6}$/i.test(v)) { if (v[0] !== '#') v = '#' + v; obj.base = v.toLowerCase(); resetSliders(); apply(); } else hx.value = obj.cur; };
var row = { upd: function () {
sw.style.background = obj.cur; if (hx.ownerDocument.activeElement !== hx) hx.value = obj.cur;
if (isVar && obj.derived) { hx.disabled = true; nm.title = label + ' (follows its source colour)'; }
var rr = (obj.key === 'slate' || obj.key === 'offwhite') ? ratio(txVar().cur, bgVar().cur) : ratio(obj.cur, bgVar().cur);
ct.textContent = rr.toFixed(1) + ' ' + badge(rr); ct.className = 'ct ' + (rr >= 4.5 ? 'ok' : rr >= 3 ? 'mid' : 'bad');
if (pk) pk.upd();
} };
sw.onclick = function () {
if (isVar && obj.derived) return;
if (pk) { pk.box.remove(); pk = null; return; }
var box = el('div', 'pk'); wrap.appendChild(box);
var sv = el('div', 'sv', box), sd = el('div', 'dot', sv), hu = el('div', 'hue', box), hd2 = el('div', 'dot', hu), H = 0, S = 0, V = 0, drag = false;
var sync = function () { sv.style.background = 'linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(' + H + ',100%,50%))'; sd.style.left = (S * 100) + '%'; sd.style.top = ((1 - V) * 100) + '%'; hd2.style.left = (H / 360 * 100) + '%'; hd2.style.top = '50%'; };
pk = { box: box, upd: function () { if (drag) return; var a = hex2hsv(obj.cur); H = a[0]; S = a[1]; V = a[2]; sync(); } };
var a0 = hex2hsv(obj.cur); H = a0[0]; S = a0[1]; V = a0[2]; sync();
var drive = function (node, fn) {
node.addEventListener('pointerdown', function (e) { drag = true; node.setPointerCapture(e.pointerId); fn(e, node); e.preventDefault(); });
node.addEventListener('pointermove', function (e) { if (drag && node.hasPointerCapture(e.pointerId)) fn(e, node); });
var end = function (e) { drag = false; try { node.releasePointerCapture(e.pointerId); } catch (_) {} };
node.addEventListener('pointerup', end); node.addEventListener('pointercancel', end); node.addEventListener('lostpointercapture', function () { drag = false; });
};
var commit = function () { sync(); obj.base = hsv2hex([H, S, V]); resetSliders(); apply(); };
drive(sv, function (e, n) { var b = n.getBoundingClientRect(); S = clamp((e.clientX - b.left) / b.width, 0, 1); V = 1 - clamp((e.clientY - b.top) / b.height, 0, 1); commit(); });
drive(hu, function (e, n) { var b = n.getBoundingClientRect(); H = clamp((e.clientX - b.left) / b.width, 0, 1) * 360; commit(); });
row.upd();
};
rows.push(row); return row;
}
el('div', 'sec', bd).textContent = 'Your variables';
var vbox = el('div', '', bd); vars.forEach(function (v) { mkRow(vbox, v.label, v, true); });
function mkSlider(parent, label, min, max, def, obj, key, step, isGlobal) {
var w = el('div', 'sl', parent), lb = el('span', 'lb', w); lb.textContent = label;
var trk = el('div', 'trk', w), kn = el('div', 'knob', trk), num = el('input', 'num', w);
var s = { def: def, global: isGlobal, obj: obj, key: key, set: function (v, silent) { v = clamp(Math.round(v / step) * step, min, max); v = +v.toFixed(3); obj[key] = v; kn.style.left = ((v - min) / (max - min) * 100) + '%'; if (num.ownerDocument.activeElement !== num) num.value = v; if (!silent) apply(); } };
var dragging = false, sx = 0, sv = 0;
trk.addEventListener('pointerdown', function (e) { dragging = true; trk.setPointerCapture(e.pointerId); var b = trk.getBoundingClientRect(); if (!e.shiftKey) s.set(min + clamp((e.clientX - b.left) / b.width, 0, 1) * (max - min)); sx = e.clientX; sv = obj[key]; e.preventDefault(); });
trk.addEventListener('pointermove', function (e) { if (!dragging) return; var b = trk.getBoundingClientRect(); if (e.shiftKey) s.set(sv + (e.clientX - sx) / b.width * (max - min) * 0.1); else { s.set(min + clamp((e.clientX - b.left) / b.width, 0, 1) * (max - min)); sx = e.clientX; sv = obj[key]; } });
var end = function (e) { dragging = false; try { trk.releasePointerCapture(e.pointerId); } catch (_) {} };
trk.addEventListener('pointerup', end); trk.addEventListener('pointercancel', end); trk.addEventListener('lostpointercapture', function () { dragging = false; });
trk.addEventListener('dblclick', function () { s.set(def); });
trk.addEventListener('wheel', function (e) { e.preventDefault(); s.set(obj[key] - Math.sign(e.deltaY) * (e.shiftKey ? step : step * 5)); }, { passive: false });
num.onchange = function () { var v = parseFloat(num.value); if (!isNaN(v)) s.set(v); else num.value = obj[key]; };
num.onkeydown = function (e) { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); s.set(obj[key] + (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? step * 10 : step)); } };
s.set(def, true); sliders.push(s); return s;
}
el('div', 'sec', bd).textContent = 'Whole palette';
var sb = el('div', '', bd);
mkSlider(sb, 'Hue shift °', -180, 180, 0, G, 'hue', 0.5, true); mkSlider(sb, 'Saturation %', 0, 200, 100, G, 'sat', 0.5, true); mkSlider(sb, 'Lightness', -30, 30, 0, G, 'lig', 0.25, true);
el('div', 'note', bd).textContent = 'Shift = fine, double-click resets.';
if (hardList.length) { el('div', 'sec', bd).textContent = 'Hard-coded (not variables)'; var hb = el('div', '', bd); hardList.forEach(function (h) { mkRow(hb, 'used ' + h.count + '×', h, false); }); }
var act = el('div', '', bd); act.style.cssText = 'display:flex;gap:6px;margin-top:10px';
mkBtn('Copy variables', function (e) { (panel.ownerDocument.defaultView || window).navigator.clipboard.writeText(vars.filter(function (v) { return !v.derived; }).map(function (v) { return v.n + ': ' + v.cur + ';'; }).join('\n')).then(function () { e.target.textContent = 'Copied'; setTimeout(function () { e.target.textContent = 'Copy variables'; }, 1200); }); }, act);
mkBtn('Remove panel', function () { try { sessionStorage.removeItem('mwp-lab'); } catch (_) {} window.__mwpLab.remove(); }, act);
var kr = el('div', 'row', bd), kc = el('input', '', kr); kc.type = 'checkbox'; el('span', '', kr).textContent = 'Keep changes on refresh';
try { keep = localStorage.getItem('mwp-lab-keep') !== '0'; } catch (_) {}
kc.checked = keep;
kc.onchange = function () { keep = kc.checked; try { localStorage.setItem('mwp-lab-keep', keep ? '1' : '0'); if (keep) save(); else localStorage.removeItem('mwp-lab-state'); } catch (_) {} };
if (keep) { try { var st = JSON.parse(localStorage.getItem('mwp-lab-state') || 'null'); if (st) { restoring = true;
st.v.forEach(function (p) { vars.forEach(function (v) { if (v.n === p[0] && !v.derived) v.base = p[1]; }); });
st.h.forEach(function (p) { hardList.forEach(function (h) { if (h.k === p[0]) h.base = p[1]; }); });
Object.keys(st.G).forEach(function (k) { G[k] = st.G[k]; }); 
sliders.forEach(function (x) { x.set(x.obj[x.key], true); });
restoring = false; apply(); } } catch (_) { restoring = false; } }
el('div', 'note', bd).textContent = 'Saved in this browser only. ?lab=0 switches the panel off.';
var popWin = null, popPip = false;
var place = function (x, y) { panel.style.left = clamp(x, 0, innerWidth - 80) + 'px'; panel.style.top = clamp(y, 0, innerHeight - 40) + 'px'; };
var pos = null; try { pos = JSON.parse(localStorage.getItem('mwp-lab-pos') || 'null'); } catch (e) {}
place(pos ? pos.x : innerWidth - 356, pos ? pos.y : 16);
hd.addEventListener('pointerdown', function (e) {
if (e.target.closest('button') || popWin) return;
var r = panel.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; hd.setPointerCapture(e.pointerId);
var mv = function (ev) { place(ev.clientX - dx, ev.clientY - dy); };
var up = function (ev) { hd.removeEventListener('pointermove', mv); hd.removeEventListener('pointerup', up); hd.removeEventListener('pointercancel', up); try { hd.releasePointerCapture(ev.pointerId); } catch (_) {} try { localStorage.setItem('mwp-lab-pos', JSON.stringify({ x: parseInt(panel.style.left, 10), y: parseInt(panel.style.top, 10) })); } catch (_) {} };
hd.addEventListener('pointermove', mv); hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up); e.preventDefault();
});
addEventListener('resize', function () { if (!popWin) place(parseInt(panel.style.left, 10), parseInt(panel.style.top, 10)); });
// Pop out: a named popup window (copies the Faulty Terminal debug panel's approach). The panel element moves into the popup; the code keeps running here.
// It survives reloads and page changes: the old page leaves the window open with a note, and the next page finds it by name (no click needed) and moves the panel back in.
// Shift-click: Document Picture-in-Picture instead (Chrome/Edge): always on top, but the browser closes it on every reload.
var POP_NAME = 'mwp-lab-panel', POP_FLAG = 'mwp-lab-popped', popIv = 0;
var popFlag = function (v) { try { v ? sessionStorage.setItem(POP_FLAG, '1') : sessionStorage.removeItem(POP_FLAG); } catch (_) {} };
function popOut(pip) {
var w = null, h = Math.min(1000, (screen.availHeight || 900) - 80);
function fin() { if (!w) w = window.open('', POP_NAME, 'popup,width=400,height=' + h); if (w) attachPop(w); }
if (pip && window.documentPictureInPicture) { window.documentPictureInPicture.requestWindow({ width: 400, height: h }).then(function (x) { w = x; popPip = true; fin(); }, function () { popPip = false; fin(); }); return; }
popPip = false; fin();
}
function attachPop(w) {
var d; try { d = w.document; d.body; } catch (e) { return false; }
popWin = w;
d.title = 'Colour lab';
d.querySelectorAll('style[data-mwp-lab]').forEach(function (n) { n.remove(); });
var cs = css.cloneNode(true); cs.setAttribute('data-mwp-lab', ''); d.head.appendChild(cs);
d.body.innerHTML = ''; d.body.style.cssText = 'margin:0;background:#080c10;';
panel.classList.add('popped'); panel.style.left = panel.style.top = '';
d.body.appendChild(panel);
popb.setAttribute('aria-pressed', 'true'); popb.title = 'Back into the page';
if (!popPip) popFlag(true);
function back() {
if (popWin !== w) return;
popWin = null; clearInterval(popIv); popFlag(false);
panel.classList.remove('popped'); document.body.appendChild(panel);
popb.setAttribute('aria-pressed', 'false'); popb.title = 'Pop out into its own window (shift-click: always on top, closes on reload)';
place(pos ? pos.x : innerWidth - 356, pos ? pos.y : 16);
}
w.addEventListener('pagehide', back);
clearInterval(popIv); popIv = setInterval(function () { if (w.closed) back(); }, 500);
return true;
}
popb.onclick = function (e) { if (popWin) popWin.close(); else popOut(e.shiftKey); };
// This page is going away (reload / navigation): leave the popup open for the next page.
addEventListener('pagehide', function () {
if (!popWin || popPip) return;
try { popWin.document.body.innerHTML = '<div style="font:12px/1.5 ui-monospace,Menlo,monospace;color:#7fa;padding:16px">Colour lab · reconnecting…<br><span style="color:#577">The panel comes back when the next page loads. Close this window to stop popping out.</span></div>'; } catch (_) {}
});
(function () {
var flag = null; try { flag = sessionStorage.getItem(POP_FLAG); } catch (_) {}
if (!flag) return;
var w = null; try { w = window.open('', POP_NAME); } catch (_) {}
if (!w || w.closed) { popFlag(false); return; }
popPip = false;
if (!attachPop(w)) popFlag(false);
})();
window.__mwpLab = { remove: function () {
if (popWin) { try { popWin.close(); } catch (_) {} popWin = null; popFlag(false); clearInterval(popIv); } panel.remove(); css.remove(); vstyle.remove(); probe.remove();
live.forEach(function (l) { l.style.setProperty(l.prop, l.orig, l.pri); }); delete window.__mwpLab;
} };
apply();
}
})();