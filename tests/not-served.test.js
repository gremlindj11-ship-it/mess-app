// The whole repo folder is what Cloudflare serves (wrangler.jsonc, assets.directory "."), so a working file is public unless
// .assetsignore names it (28 Dec 2026: MAP.md and AI-HANDOFF.md were not named). A new top-level file has to be one or the other.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), errs = [];
const off = new Set(fs.readFileSync(path.join(ROOT, '.assetsignore'), 'utf8').split('\n').map(l => l.trim().replace(/^\//, '')).filter(Boolean));
// What the site itself needs, or shows on purpose. Folders are listed too.
const SITE = new Set(['404.html', 'app', 'art', 'favicon.ico', 'funding.json', 'help.html', 'index.html', 'kofi.html', 'packs', 'robots.txt', 'roofrun.js', 'site.css', 'sitemap.xml', 'stories.html', 'third-party-licences.txt', '_headers',
  'front-bell.js', 'front-day.js', 'front-feats.js', 'front-fly.js', 'front-hero.js', 'front-reveal.js', 'front-strings.js', 'heartstrings.js', 'home.js', 'site-visits.js', 'site-demo-1280-empty.png', 'site-demo-phone-empty.png']);
const files = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter(Boolean), top = [...new Set(files.map(f => f.split('/')[0]))];
for (const t of top) { if (!off.has(t) && !SITE.has(t)) errs.push(t + ' would be public: add it to .assetsignore, or to SITE in this test if the site needs it'); if (off.has(t) && SITE.has(t)) errs.push(t + ' is needed by the site but .assetsignore hides it'); }
for (const f of files) if (!off.has(f.split('/')[0]) && f.includes('/') && /\.(md|mjs|csv|map|ya?ml|jsonc|env)$/i.test(f)) errs.push(f + ' is a working file inside a public folder');
console.log('ERRS', errs); if (errs.length) process.exit(1);
