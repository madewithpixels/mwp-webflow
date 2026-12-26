// frame-probe (github.com/madewithpixels/frame-probe): add ?probe to any page address to list slow frames for 7s. Nothing loads without it.
if (/[?&]probe\b/.test(location.search)) document.write('<script src="https://cdn.jsdelivr.net/gh/madewithpixels/frame-probe@1.0.0/dist/frame-probe.min.js"><\/script>');
