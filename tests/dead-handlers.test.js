// A handler nothing calls is code nobody can check. On 24 Dec 2026 fifteen were left behind by redesigned screens, one of them calling
// a constant that no longer existed. Every act handler must be named somewhere else in app/ (a data-a, act.x(), or a string).
const fs = require('node:fs'), path = require('node:path'), app = path.join(__dirname, '..', 'app'), errs = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : /\.js$/.test(e.name) ? [path.join(d, e.name)] : []);
if (!fs.existsSync(path.join(app, 'index.html'))) { console.log('no app here, nothing to check'); process.exit(0); }
const files = [...walk(path.join(app, 'js')), path.join(app, 'data.js'), path.join(app, 'index.html')].map(f => [path.relative(app, f), fs.readFileSync(f, 'utf8')]), all = files.map(f => f[1]).join('\n'), seen = new Map();
for (const w of all.match(/[A-Za-z_$][\w$]*/g)) seen.set(w, (seen.get(w) || 0) + 1);
let n = 0; for (const [f, s] of files) for (const block of s.matchAll(/^Object\.assign\(act, \{\n([\s\S]*?)\n\}\);/gm)) for (const m of block[1].matchAll(/^ {2}([a-z][A-Za-z0-9]*): /gm)) { n++; if (seen.get(m[1]) < 2) errs.push(f + ': nothing calls the handler "' + m[1] + '"'); }
if (n < 400) errs.push('only ' + n + ' handlers found, so this check is not looking in the right place');
console.log(errs.length ? 'dead-handlers: FAILED\n  ' + errs.join('\n  ') : 'ok: ' + n + ' handlers, all of them called'); process.exit(errs.length ? 1 : 0);
