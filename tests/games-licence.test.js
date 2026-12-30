// The games are all rights reserved and the rest of the code is AGPL (GAMES-LICENSE.md, 29 Dec 2026): every game file says so on its first line,
// every place that states the code's licence names the exception, no open part of Mess loads a game file, and each Bedside case can credit its report.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), errs = [], read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const LINE = '© 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.';
const games = [...fs.readdirSync(path.join(root, 'app/js/game')).map(f => 'app/js/game/' + f), 'app/js/oncall.js'];
for (const f of games) if (!read(f).split('\n')[0].includes(LINE)) errs.push(f + ' does not start with the games licence line');
if (games.length < 12) errs.push('only ' + games.length + ' game files found');
const g = read('GAMES-LICENSE.md'); if (!/All rights reserved/.test(g) || /\[DATE/.test(g)) errs.push('GAMES-LICENSE.md is missing its words or its date');
const help = read('help.html').replace(/<[^>]*>/g, '');
for (const [f, t, n] of [['help.html', help, 2], ['README.md', read('README.md'), 1], ['CONTENT-LICENSE.md', read('CONTENT-LICENSE.md'), 1], ['third-party-licences.txt', read('third-party-licences.txt'), 1]]) {
  const at = [...t.matchAll(/AGPL(?:-3\.0| v3)/g)].filter(m => /Mess's (own )?code|[Tt]he code|\*\*The code/.test(t.slice(Math.max(0, m.index - 90), m.index))); if (at.length < n) errs.push(f + ': only ' + at.length + ' of ' + n + ' places state the licence');
  for (const m of at) if (!/games/.test(t.slice(Math.max(0, m.index - 90), m.index + 130))) errs.push(f + ' says all of the code is open: …' + t.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, ' ') + '…');
}
if (/CC BY-SA 4\.0 \(see messmed/.test(read('third-party-licences.txt'))) errs.push("third-party-licences.txt has the old licence for Mess's own writing");
// Only the games' own loader (practice.js) names a file in js/game/.
const js = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === 'game' ? [] : js(d + '/' + e.name)) : e.name.endsWith('.js') ? [d + '/' + e.name] : []);
for (const f of js('app/js')) if (!/practice\.js$/.test(f) && /loadScript\(\s*'js\/game\//.test(read(f))) errs.push(f + ' loads a game file');
if (!/loadScript\('js\/sums\.js'/.test(read('app/js/practice.js'))) errs.push("Home's prescribing sum should come from the open js/sums.js");
const CASES = new Function(read('app/assets/cases.js') + ';return CASES')();
for (const c of CASES) { const s = c.source || {}; if (!s.cite || !s.licence || !/^https:\/\//.test(s.url || '')) errs.push(c.id + ' has no full credit'); }
console.log('ERRS', errs);
