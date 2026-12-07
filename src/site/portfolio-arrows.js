// Portfolio prev/next arrows (project pages): set each arrow's link and label, then preload both neighbours.
// ORDER follows the Home folio list top to bottom (wraps round): when a project is added, removed or moved there, change it here too.
document.addEventListener('DOMContentLoaded', function () {
  'use strict';
  if (!location.pathname.startsWith('/portfolio/')) return;
  var PORTFOLIO = [
    { slug: 'farmer-norton', title: 'Farmer Norton' },
    { slug: 'shepherd-machinery', title: 'Shepherd Machinery' },
    { slug: 'halstead-glass', title: 'Halstead Glass' },
    { slug: 'travel-ledger', title: 'Travel Ledger' },
    { slug: 'origin-global', title: 'Origin Global' },
    { slug: 'shogun-nutrients', title: 'Shogun Nutrients' },
    { slug: 'dolphin-dynamics', title: 'Dolphin Dynamics' },
    { slug: 'ay-pe', title: 'ay-pe' },
    { slug: 'continuum-group', title: 'Continuum Group' },
    { slug: 'marek-wojciechowski', title: 'Marek Wojciechowski' },
    { slug: 'futura', title: 'Futura' },
    { slug: 'jessop-financial-planning', title: 'Jessop Financial Planning' },
    { slug: 'erich-kadow', title: 'Erich Kadow' },
    { slug: 'now-then-magazine', title: 'Now Then Magazine' },
    { slug: 'fairness-on-the-83', title: 'Fairness on the 83' },
    { slug: 'opus-independents', title: 'Opus Independents' },
    { slug: 'guild-of-st-george', title: 'Guild of St George' },
    { slug: 'writing-sheffield', title: 'Writing Sheffield' },
    { slug: 'trading-histories', title: 'Trading Histories' },
    { slug: 'coronation-street-the-tour', title: 'Coronation Street The Tour' },
    { slug: 'oxford-castle', title: 'Oxford Castle' },
    { slug: 'kent-life', title: 'Kent Life' },
    { slug: 'the-antonine-wall', title: 'The Antonine Wall' },
    { slug: 'creswell-crags', title: 'Creswell Crags' },
    { slug: 'black-cat-white-cat', title: 'Black Cat White Cat' },
    { slug: 'mustt-audio', title: 'Mustt Audio' },
    { slug: 'club-60', title: 'Club 60' },
    { slug: 'dionne-bromfield', title: 'Dionne Bromfield' },
    { slug: 'soyo', title: 'Soyo' },
    { slug: 'soyo-live', title: 'Soyo Live' },
    { slug: 'molly-malones', title: "Molly Malone's" },
    { slug: 'code', title: 'Code' },
    { slug: 'mr-wilsons', title: "Mr Wilson's" },
    { slug: 'ohm', title: 'OHM' },
    { slug: 'voice-focus', title: 'Voice Focus' },
    { slug: 'mednet', title: 'Mednet' },
    { slug: 'insight-cbt-partnership', title: 'Insight CBT Partnership' },
    { slug: 'stephen-mcculley', title: 'Stephen McCulley' },
    { slug: 'origin-e-commerce', title: 'Origin E-commerce' },
    { slug: 'aquaculture', title: 'Aquaculture' },
  ];
  var prevEl = document.querySelector('[data-portfolio-nav="prev"]');
  var nextEl = document.querySelector('[data-portfolio-nav="next"]');
  if (!prevEl || !nextEl) return;
  var slug = location.pathname.replace(/\/$/, '').split('/').pop();
  var index = -1;
  for (var i = 0; i < PORTFOLIO.length; i++)
    if (PORTFOLIO[i].slug === slug) {
      index = i;
      break;
    }
  if (index === -1) return;
  var prev = PORTFOLIO[(index - 1 + PORTFOLIO.length) % PORTFOLIO.length];
  var next = PORTFOLIO[(index + 1) % PORTFOLIO.length];
  prevEl.setAttribute('href', '/portfolio/' + prev.slug);
  prevEl.setAttribute('aria-label', 'Previous project: ' + prev.title);
  prevEl.setAttribute('title', prev.title);
  nextEl.setAttribute('href', '/portfolio/' + next.slug);
  nextEl.setAttribute('aria-label', 'Next project: ' + next.title);
  nextEl.setAttribute('title', next.title);

  // preload (not on data-saver / 2G)
  var targets = ['/portfolio/' + prev.slug, '/portfolio/' + next.slug];
  var conn = navigator.connection;
  if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) return;
  // Chrome/Edge: speculation rules keep the prefetched pages ready
  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    var rules = document.createElement('script');
    rules.type = 'speculationrules';
    rules.textContent = JSON.stringify({ prefetch: [{ source: 'list', urls: targets, eagerness: 'immediate' }] });
    document.head.appendChild(rules);
  }
  // all browsers: fetch each page once and warm its first project image
  function attr(tag, name) {
    var m = tag.match(new RegExp('\\s' + name + '="([^"]+)"'));
    return m ? m[1].replace(/&amp;/g, '&') : '';
  }
  function warm() {
    targets.forEach(function (url) {
      fetch(url, { credentials: 'same-origin' })
        .then(function (r) {
          return r.ok ? r.text() : '';
        })
        .then(function (html) {
          var tag = (html.match(/<img[^>]*class="[^"]*project-page-image[^"]*"[^>]*>/) || [])[0];
          if (!tag) return;
          var img = new Image();
          if (attr(tag, 'sizes')) img.sizes = attr(tag, 'sizes');
          if (attr(tag, 'srcset')) img.srcset = attr(tag, 'srcset');
          if (attr(tag, 'src')) img.src = attr(tag, 'src');
        })
        .catch(function () {});
    });
  }
  var idle =
    window.requestIdleCallback ||
    function (fn) {
      setTimeout(fn, 1500);
    };
  if (document.readyState === 'complete') idle(warm);
  else
    window.addEventListener('load', function () {
      idle(warm);
    });
});
