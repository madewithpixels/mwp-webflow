// npm run ship -- "what changed"
// Builds, commits everything, pushes, waits until jsDelivr serves the new files, then prints the tag lines to paste into Webflow.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const message = process.argv.slice(2).join(' ').trim();
if (!message) {
  console.error('Add a message:  npm run ship -- "what changed"');
  process.exit(1);
}
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { stdio: 'inherit' });
  if (r.status !== 0) {
    console.error(`\nStopped: "${cmd} ${args.join(' ')}" failed.`);
    process.exit(1);
  }
};
const read = (cmd, args) => spawnSync(cmd, args, { encoding: 'utf8' }).stdout.trim();

const branch = read('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
if (branch !== 'main') {
  console.error(`You are on "${branch}", not main. Switch to main first.`);
  process.exit(1);
}

run('npm', ['run', 'build']);
run('git', ['add', '-A']);
if (!read('git', ['status', '--porcelain'])) {
  console.log('\nNothing has changed since the last commit, so nothing to ship.');
  process.exit(0);
}
run('git', ['commit', '-m', message]);
run('git', ['push']);

const hash = read('git', ['rev-parse', '--short=7', 'HEAD']);
const base = `https://cdn.jsdelivr.net/gh/madewithpixels/mwp-webflow@${hash}/dist`;
const files = ['arrive.min.js', 'site.min.css', 'site.min.js', 'home.min.css', 'home-nojs.min.css', 'home.min.js']; // every file Webflow pins

(async () => {
  console.log(`\nPushed as ${hash}. Waiting for jsDelivr to serve it...`);
  for (const f of files) {
    const size = fs.statSync(path.join(__dirname, 'dist', f)).size;
    let ok = false;
    for (let i = 0; i < 30 && !ok; i++) {
      try {
        const r = await fetch(`${base}/${f}`, { cache: 'no-store' });
        ok = r.status === 200 && Buffer.byteLength(await r.text()) === size;
      } catch (e) {}
      if (!ok) await new Promise((r) => setTimeout(r, 4000));
    }
    console.log(`  ${f}: ${ok ? 'served' : 'NOT served yet (try the address in a browser in a minute)'}`);
  }
  // Cloudflare mirror (fallback for the stylesheets): upload dist/ so it matches what was just pushed. A failure here never stops the ship.
  console.log('\nUpdating the Cloudflare mirror...');
  const cf = spawnSync('npx', ['--yes', 'wrangler@4', 'deploy'], { stdio: 'inherit' });
  console.log(cf.status === 0 ? '  mirror updated' : '  mirror NOT updated (run "npx wrangler login" once, then "npx wrangler deploy"); the push and jsDelivr are fine');
  console.log(`\nCommit id: ${hash}\n\nSite head: change the id in the site.min.css link, and this tag:\n<script src="${base}/arrive.min.js"></script>\n\nHome head: change the id in the home.min.css link, and in the home-nojs.min.css link inside <noscript> under it.\n\nSite footer tag:\n<script defer src="${base}/site.min.js"></script>\n\nHome footer tag:\n<script defer src="${base}/home.min.js"></script>\n\nTell Claude "${hash}" and it will switch the tags on staging and test.`);
})();
