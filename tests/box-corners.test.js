// One box kit (DESIGN.md): controls 12 px, cards 14 px, sheets 22 px, chips fully round, and no half-pixel words.
// Reads styles.css, so a new box with its own corner fails here. No browser needed.
//   node tests/box-corners.test.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), errs = [];
const css = fs.readFileSync(path.join(root, 'app/styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
// Corners that aren't boxes: drawings, bars, tick boxes, highlighter marks and icon tiles.
const DRAWN = /sketch|dlamp|dleaf|dsign|\.corr|\.door|\.hic|\.htile|\.sbpet|\.sbsay|sbbar|bbar|pgwrap|\.bun|\.buic|bustrip|buulm|tlev|dayev|lbar|ankirows|lhit|ymine|rdnow|camefrom|petcard|ihead::before/;
const KIT = /^(var\(--r-(ctl|card|sheet)(,\d+px)?\)|0|50%|9{2,3}px|[1-4]px)$/;
for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const sel = m[1].trim().replace(/\s+/g, ' ');
  for (const r of m[2].matchAll(/border-radius:([^;}]+)/g)) if (!DRAWN.test(sel) && !r[1].replace('!important', '').trim().split(/ (?![^(]*\))/).every(x => KIT.test(x))) errs.push(sel.slice(0, 80) + ' has its own corner (' + r[1] + '). Use --r-ctl, --r-card or --r-sheet.');
  if (/font(-size)?:[^;}]*\b\d+\.5px/.test(m[2])) errs.push(sel.slice(0, 80) + ' has a half-pixel font size.');
}
// The floating boxes share the sheet's corner, shadow and header band.
const rule = (sel) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(m => m[1].trim().split(',').includes(sel)).map(m => m[2]).join(';');
for (const s of ['.panel', '.toolpop', '.twin', '.tourbub']) if (!/--r-sheet/.test(rule(s)) || !/--float/.test(rule(s))) errs.push(s + ' should have the sheet corner and shadow.');
for (const s of ['.mbox>.ihead', '.panelhd', '.toolhead2', '.twhead']) if (!/radial-gradient/.test(rule(s))) errs.push(s + ' should have the shared header band.');
if (errs.length) { console.log('box-corners FAIL\n' + errs.join('\n')); process.exit(1); }
console.log('box-corners: every box in styles.css is on the kit');
