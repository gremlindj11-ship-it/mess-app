// Every sum is an amount somebody could really be given (content-rules/RULES.md C4), 400 of each kind made: no dose over 4 tablets or 1 g, no drip
// faster than 150 mL an hour, no syringe faster than 25 mL an hour, and a bag or syringe lasts two hours. An answer typed with its unit counts.
const fs = require('fs'), path = require('path'), errs = [];
const SUMS = new Function(fs.readFileSync(path.join(__dirname, '../app/js/sums.js'), 'utf8') + '\nreturn SUMS;')(), num = (s) => parseFloat(s.replace(/,/g, ''));
for (const k of SUMS.ORDER) {
  const r = SUMS.rng(7), seen = new Set();
  for (let i = 0; i < 400; i++) {
    const q = SUMS.MAKE[k](r), a = q.answer, bad = (m) => errs.push(`${k}: ${m}: ${q.ask} (${a} ${q.unit})`); seen.add(q.ask);
    if (!(a > 0) || Math.abs(a * 1000 - Math.round(a * 1000)) > 1e-6) bad('not a tidy answer');
    if (/\b1 (tablets|mLs)\b/.test(q.steps)) bad('"1 tablets"');
    if (k === 'dose' && a > 1000) bad('over 1 g'); if (k === 'divided' && a > 500) bad('over 500 mg a dose'); if (k === 'units' && a > 4) bad('over 4 tablets a dose'); if (k === 'liquid' && a > 15) bad('over 15 mL');
    if (k === 'strength' && (a < .5 || a > 10)) bad('outside 0.5 to 10 mL');
    if (k === 'supply') { const d = num(q.ask.match(/Drug X (\d+) mg/)[1]), t = num(q.ask.match(/Tablets are (\d+) mg/)[1]); if (d / t > 4) bad('over 4 tablets a dose'); if (d / 2 / t % 1) bad('half a tablet'); }
    if (k === 'infusion') { const v = num(q.ask.match(/in a (\d+) mL bag/)[1]); if (a > 150) bad('too fast'); if (v / a < 2) bad('the bag runs out inside two hours'); }
    if (k === 'microrate') { const v = num(q.ask.match(/in (\d+) mL/)[1]); if (a > 25) bad('too fast'); if (v / a < 2) bad('the syringe runs out inside two hours'); }
    if (!SUMS.same(SUMS.parse(a + ' ' + q.unit, q.unit), a)) bad('its own answer with the unit is refused');
  }
  if (seen.size < 6) errs.push(k + ': only ' + seen.size + ' different sums');
}
// A wrong answer with a likely reason says so, and never says the answer
{ const q = { answer: 0.5, flip: 2 }; for (const [v, re] of [[500, /thousand/], [0.0005, /thousand/], [5, /decimal/], [0.05, /decimal/], [50, /decimal/], [2, /wrong way/], [0.7, /^$/], [0, /^$/]]) if (!re.test(SUMS.slip(v, q))) errs.push('slip ' + v + ' says "' + SUMS.slip(v, q) + '"');
  for (const k of ['units', 'liquid', 'infusion']) { const r = SUMS.rng(3); for (let i = 0; i < 50; i++) { const q = SUMS.MAKE[k](r); if (!(q.flip > 0) || Math.abs(q.flip * q.answer - (k === 'liquid' ? 25 : 1)) > 1e-6) errs.push(k + ': its upside-down answer is wrong'); if (/\d/.test(SUMS.slip(q.flip, q))) errs.push('a hint gives a number'); } } }
if (SUMS.parse('10 mg', 'mL') !== null) errs.push('a different unit was taken');
if (errs.length) { console.error('Real sums: FAILED\n  ' + errs.slice(0, 15).join('\n  ')); process.exit(1); } console.log('Real sums: OK');
