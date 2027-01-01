// What's new in Mess is ONE list (app/js/features.js). The front page draws its "What's new" panel from it.
// Nothing on it may name something that isn't in the app: each entry says where it lives (in: [file, text that must be there]).
// Also: names are unique, lines are plain (no exclamation marks, no "coming soon"), each has an icon and a real live date not in the future.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), errs = [];
const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(root, 'app/js/features.js'), 'utf8').replace(/^var /gm, 'this.'), c);
const F = c.FEATURES, PX = c.FPX, GROUPS = ['Read', 'Practise', 'Bring your own', 'Plan', 'Placement', 'Play', 'Yours'];
if (!Array.isArray(F) || F.length < 3) errs.push('FEATURES is missing or nearly empty');
const names = new Set(), WALKS = fs.existsSync(path.join(root, 'tests/smoke.test.js'));
for (const f of F || []) {
  if (names.has(f.name)) errs.push('named twice: ' + f.name); names.add(f.name);
  if (!f.line || /!|coming soon|soon\b|will\b/i.test(f.line)) errs.push(f.name + ': the line is empty or promises something: ' + f.line);
  if (!PX[f.px]) errs.push(f.name + ': no icon called ' + f.px);
  if (!GROUPS.includes(f.group)) errs.push(f.name + ': not in one of the groups on the front page: ' + f.group);
  if (f.live !== undefined && (!/^\d{4}-\d\d-\d\d$/.test(f.live) || new Date(f.live) > new Date())) errs.push(f.name + ': live date missing or in the future: ' + f.live);
  if (!Array.isArray(f.in) || f.in.length !== 2) { errs.push(f.name + ': no in:[file, text] saying where it lives'); continue; }
  // 21 Dec 2026 (code-health 19): each feature names the test that walks to it as a student would, on an iPhone and a computer.
  // The public copy has no browser tests, so there only the name is checked.
  if (!/^[a-z0-9-]+$/.test(f.test || '')) errs.push(f.name + ': no test:\'name\' saying which tests/<name>.test.js walks through it');
  else if (WALKS) { const t = path.join(root, 'tests', f.test + '.test.js'), src = fs.existsSync(t) ? fs.readFileSync(t, 'utf8') : ''; if (!src) errs.push(f.name + ': tests/' + f.test + '.test.js does not exist'); else for (const [what, re] of [['open a browser', /playwright/], ['use an iPhone', /iPhone/], ['use a computer width', /1280/], ['fail on a page error', /pageerror/]]) if (!re.test(src)) errs.push(f.name + ': tests/' + f.test + '.test.js does not ' + what); }
  const p = path.join(root, f.in[0]);
  if (!fs.existsSync(p)) errs.push(f.name + ': ' + f.in[0] + ' does not exist, so the feature is not in the app');
  else if (!fs.readFileSync(p, 'utf8').includes(f.in[1])) errs.push(f.name + ': ' + f.in[0] + ' no longer has "' + f.in[1] + '"');
}
// 14 Dec 2026: every line a pet or the game can say on the front page, not just what shows on load, keeps the page's word rules
{ const NEG = /\b(checked|check|verified|reviewed|accurate|trusted|evidence-based|doctor|clinician|expert)\b/i;
  const said = [];
  for (const f of ['front-hero.js', 'heartstrings.js', 'roofrun.js']) { const src = fs.readFileSync(path.join(root, f), 'utf8'); for (const m of src.matchAll(/LINES\s*=\s*(\{[^;]*?\}|\[[^;]*?\]);/gs)) said.push(...[...m[1].matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(x => x[1]).filter(x => x.length > 8)); }
  for (const f of F || []) said.push(f.name, f.line);
  if (said.length < 20) errs.push('could not find the pet and game lines to check: ' + said.length);
  for (const l of said) { if (/!/.test(l)) errs.push('an exclamation mark: ' + l); if (NEG.test(l)) errs.push('a checking word: ' + l); } }
console.log('ERRS', errs); process.exit(errs.length ? 1 : 0);
