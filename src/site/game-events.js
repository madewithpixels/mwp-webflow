// GA4 events for the hidden terminal game: game_launched, and high_score_entered (score, level, rank; never the initials).
// The game belongs to the faulty-terminal library, which only announces its closing, so this listens at its two edges:
//   launch      the library loads the game file on demand, which sets window.FaultyTerminalGame; its open() is wrapped as it arrives
//   high score  the game posts to <gameScores>/scores; fetch is watched only while the game is open, and passed straight through
// If the library changes either, events stop but the game is unaffected.
(function () {
  // Google's script is only on the page once analytics has been accepted (and never off the live domain). Checked each time, because
  // gtag() itself always exists and would queue events from before the visitor's answer.
  function send(name, params) {
    try {
      if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) window.gtag('event', name, params || {});
    } catch (e) {}
  }

  function watchScores() {
    var base = String((window.FaultyTerminalConfig || {}).gameScores || '').replace(/\/+$/, '');
    var original = window.fetch;
    if (!base || !original) return;
    function watched(url, options) {
      var request = original.apply(this, arguments);
      try {
        if (url === base + '/scores' && options && options.method === 'POST') {
          var entry = JSON.parse(options.body);
          request.then(function (r) { return r.ok ? r.clone().json() : null; }).then(function (saved) {
            if (!saved) return;
            var params = { score: entry.score, level: entry.level };
            if (saved.index >= 0) params.rank = saved.index + 1;
            send('high_score_entered', params);
          }).catch(function () {});
        }
      } catch (e) {}
      return request;
    }
    window.fetch = watched;
    window.addEventListener('faulty-terminal:game-closed', function () {
      if (window.fetch === watched) window.fetch = original;
    }, { once: true });
  }

  function wrap(game) {
    if (!game || typeof game.open !== 'function' || game.mwpEvents) return game;
    var open = game.open;
    game.mwpEvents = true;
    game.open = function () {
      watchScores();
      send('game_launched');
      return open.apply(this, arguments);
    };
    return game;
  }

  var current = wrap(window.FaultyTerminalGame);
  try {
    Object.defineProperty(window, 'FaultyTerminalGame', {
      configurable: true,
      get: function () { return current; },
      set: function (game) { current = wrap(game); },
    });
  } catch (e) {}
})();
