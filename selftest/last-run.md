# Night-shift self-test (Claude)

**Run:** 18 December 2026, about 12:25 (GMT). Brief #619. Read-only: nothing was changed, published or backed up in Webflow, and nothing was signed in to.

- **Page opened:** https://madewithpixels-dev.webflow.io/ in a new Chrome tab (Claude in Chrome, Mac Studio; window size not changed).
- **Page title:** "Independent Web Design in Sheffield | madewithpixels"
- **First H1:** "Website design in Sheffield since 2008" (the only H1 on the page).
- **Console:** none. No errors and no warnings. The Console tool only records from its first call, so I started it, then reloaded the page and read it again after about 7 seconds. (An earlier run today saw one warning from the faulty-terminal script, "no does-ripple after 5000ms". It did not appear this time.)
- **Network:** 96 requests, from the page's own timing record. The network tool listed 97 because it also counts one empty `data:` item. The slowest was `staging.js` from mwp-interaction-maps.madewithpixels.workers.dev, 63 ms. Its neighbours were two `/estimate` prefetches at 41 ms and 38 ms. The page itself took about 0.66 seconds to load. Every request returned 200 or 304 (cached).
- **Webflow site:** named "madewithpixels" (short name madewithpixels-dev, ID 683cced100c63d0f60a847a3). It has 49 pages, one of them a draft (the "Project Page" template). No custom domain is attached. Last published 18 December 2026, 11:31.
- **Tabs:** both tabs I used (the one Chrome opened for the group and my own) were closed.
- **Not run:** the Webflow audits, because nothing was changed.
