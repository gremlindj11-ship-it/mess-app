// The app's security policy is a header Cloudflare sends for /app/* (_headers). A tag in the page makes Chrome fetch the 60-odd scripts one
// at a time (29 Dec 2026), and a missing header would leave the app with no policy at all, so both are held here. No browser needed.
const fs = require('fs'), path = require('path'), read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), bad = [];
const csp = (/^\/app\/\*\n(?:[ \t]+.*\n)*?[ \t]+Content-Security-Policy: (.+)$/m.exec(read('_headers')) || [])[1] || '';
if (!csp) bad.push('_headers has no Content-Security-Policy under /app/*');
const has = d => csp.split(';').map(x => x.trim()).find(x => x.startsWith(d + ' '));
for (const [d, v] of [['default-src', "'self'"], ['script-src', "'self' 'wasm-unsafe-eval' https://challenges.cloudflare.com"], ['object-src', "'none'"], ['base-uri', "'none'"]])
  if (has(d) !== `${d} ${v}`) bad.push(`${d} should be ${v}, it is: ${has(d)}`);
for (const f of ['app/index.html', 'app/404.html']) if (/<meta[^>]+Content-Security-Policy/i.test(read(f))) bad.push(f + ' carries the policy as a tag again: that makes the app open slowly');
// The app puts the same rule in for itself, early, in case the header is ever lost (safety.js, before anything is drawn).
if ((read('app/js/safety.js').match(/const APP_POLICY = "([^"]+)"/) || [])[1] !== csp) bad.push('app/js/safety.js: APP_POLICY is not the same as the header in _headers');
{ const h = read('app/index.html'), at = (x) => h.indexOf('src="js/' + x + '.js"'); if (at('safety') < 0 || at('safety') > at('boot') || at('safety') > at('flow')) bad.push('safety.js must load before flow.js and boot.js'); }
if (csp.length > 1900) bad.push('the policy line is near Cloudflare\'s limit of 2,000 characters');
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('the app policy is a header, not a tag');
