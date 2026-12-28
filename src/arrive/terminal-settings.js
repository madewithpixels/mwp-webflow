// Faulty Terminal settings. Read by the terminal's own script (Site footer) when it starts.
// Portfolio + estimate pages fade the terminal in; elsewhere wait up to 5s for the Hero interaction's does-ripple before the fallback fade
// gameScores: the hidden game's shared high score table (scores-worker/ in the faulty-terminal repo). If it can't be reached, scores stay in the visitor's browser.
window.FaultyTerminalConfig = Object.assign({ warmStart: false, gameScores: 'https://faulty-terminal-scores.madewithpixels.workers.dev' }, location.pathname.startsWith('/portfolio/') || /^\/estimate\/?$/.test(location.pathname) ? { reveal: 'fade' } : { revealFallback: 5000 });
// Character size: the Webflow variable "FT cell size" (Logo collection, per breakpoint; higher = bigger), applied by src/site/terminal-cell-size.js.
