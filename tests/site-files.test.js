// The files crawlers and browsers ask the website for by themselves: /robots.txt, /sitemap.xml, /favicon.ico.
// Without them every such request is a 404 (Cloudflare's analytics showed /robots.txt among the top addresses, 12 Dec 2026).
// Also the website's own 404 page: absolute links (it can be sent at any depth), no scripts, kept out of search results.
const fs = require('fs'), path = require('path');
const R = f => path.join(__dirname, '..', f), errs = [];
const robots = fs.existsSync(R('robots.txt')) ? fs.readFileSync(R('robots.txt'), 'utf8') : '';
if (!/^User-agent: \*/m.test(robots)) errs.push('robots.txt is missing or has no "User-agent: *"');
if (!/^Sitemap: https:\/\/messmed\.co\.uk\/sitemap\.xml$/m.test(robots)) errs.push('robots.txt must point to https://messmed.co.uk/sitemap.xml');
if (/^Disallow: \/\s*$/m.test(robots)) errs.push('robots.txt must not shut out the whole website');
const map = fs.existsSync(R('sitemap.xml')) ? fs.readFileSync(R('sitemap.xml'), 'utf8') : '';
for (const u of ['https://messmed.co.uk/', 'https://messmed.co.uk/help', 'https://messmed.co.uk/stories'] /* Cloudflare sends /help.html on to /help, so the map says /help */) if (!map.includes('<loc>' + u + '</loc>')) errs.push('sitemap.xml must list ' + u);
for (const m of map.matchAll(/<loc>https:\/\/messmed\.co\.uk\/([^<]*)<\/loc>/g)) if (m[1] && !fs.existsSync(R(m[1])) && !fs.existsSync(R(m[1] + '.html'))) errs.push('sitemap.xml lists a page with no file: ' + m[1]);
const ico = fs.existsSync(R('favicon.ico')) ? fs.readFileSync(R('favicon.ico')) : Buffer.alloc(0);
if (ico.length < 6 || ico.readUInt16LE(0) !== 0 || ico.readUInt16LE(2) !== 1) errs.push('favicon.ico is missing or is not an icon file');
const nf = fs.existsSync(R('404.html')) ? fs.readFileSync(R('404.html'), 'utf8') : '';
if (!nf) errs.push('404.html (the website\'s own not-found page) is missing');
else {
  if (/<script/i.test(nf)) errs.push('404.html must not load scripts');
  if (!/name="robots" content="noindex"/.test(nf)) errs.push('404.html must say noindex');
  for (const m of nf.matchAll(/(?:href|src)="([^"]+)"/g)) if (!/^(\/|https:|#)/.test(m[1])) errs.push('404.html link must be absolute: ' + m[1]);
  for (const m of nf.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)) { const f = m[1].replace(/\/$/, '/index.html').slice(1) || 'index.html'; if (!fs.existsSync(R(f))) errs.push('404.html links to a missing file: ' + m[1]); }
}
console.log(errs.length ? 'FAIL\n' + errs.join('\n') : 'PASS site-files');
process.exit(errs.length ? 1 : 0);
