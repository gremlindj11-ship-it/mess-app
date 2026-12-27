// Anything picked looks the same everywhere (23 Dec 2026): one rule in styles.css, "Picked, everywhere". No browser needed.
// A new picker joins that rule's list. A rule of its own that gives a picked thing a background fails here, unless it is one of
// the things below that are not a picker: navigation, switches, progress dots, or a scene with its own painted look.
const fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app'), errs = [];
const OWN = /^(:where\(\.lhpage\) )?(html\[data-rail=colour\] )?\.(tab|railb|bbar|trail|choice|toggle|calcitem|tswitch|calcworkb|pfseg|lmic|gico|ghopt|ghlen|hxt|bwi|osw|opk|wts|wayrow)\b|( |^|\.)i\.on\b| i$|\.cbox\.on|li\.on/;
const files = ['styles.css', ...fs.readdirSync(path.join(APP, 'js'), { recursive: true }).filter(f => f.endsWith('.css')).map(f => 'js/' + f)];
const css = files.map(f => [f, fs.readFileSync(path.join(APP, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')]);
const one = css[0][1].match(/([^{}]*\.seg\.on[^{}]*)\{([^{}]*)\}/); let n = 0;
if (!one || !/background:var\(--soft\)/.test(one[2]) || !/var\(--ring\)/.test(one[2])) errs.push('the "Picked, everywhere" rule is missing from styles.css');
for (const [f, s] of css) for (const m of s.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  if (one && m[1] === one[1]) continue; if (!/background/.test(m[2])) continue;
  for (const sel of m[1].split(',').map(x => x.trim())) if (/\.(on|sel)(?![\w-])|\[aria-(pressed|selected|checked)="?true"?\]/.test(sel) && !/:not\(\.on\)/.test(sel)) { n++; if (!OWN.test(sel)) errs.push(f + ': ' + sel + ' has a picked look of its own'); }
}
console.log('one picked look; ' + n + ' rules that are not pickers'); console.log('ERRS', errs); process.exit(errs.length ? 1 : 0);
