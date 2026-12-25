// tools/link-check.mjs (links pipeline L1 to L4): content/open/links.csv must be current, and the L3 marking must refuse a
// checker that agrees a planted fault or fails a control, and save one that gets them right.
const { execFileSync, spawnSync } = require('node:child_process');
const { mkdtempSync, readFileSync, writeFileSync, rmSync, existsSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const root = process.cwd(), temp = mkdtempSync(join(tmpdir(), 'mess-linkcheck-')), saved = join(root, 'content', 'open', 'linkcheck.testrun.csv');
const run = (...a) => spawnSync(process.execPath, ['tools/link-check.mjs', ...a], { cwd: root, encoding: 'utf8' });
try {
  execFileSync(process.execPath, ['tools/link-check.mjs', '--out', temp], { cwd: root, stdio: 'ignore' });
  if (readFileSync(join(root, 'content', 'open', 'links.csv'), 'utf8') !== readFileSync(join(temp, 'links.csv'), 'utf8')) throw new Error('content/open/links.csv is out of date; run node tools/link-check.mjs');
  // L1 wording stays inside the quote (6 Dec, Qwen's failures): never "often", "usually" or "rarely" (the quote may mean something else); a
  // describing word in front of a name and a "while taking ..." condition are kept
  const rows = []; { let row = [], f = '', q = false; for (const c of readFileSync(join(temp, 'links.csv'), 'utf8')) {
    if (q) { if (c === '"') q = false; else f += c; } else if (c === '"') { if (f) f += '"'; q = true; } else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else f += c; } }
  const head = rows.shift(), col = (r, k) => r[head.indexOf(k)] || '', L = rows.map(r => col(r, 'forward') + ' ' + col(r, 'reverse'));
  const wider = rows.filter(r => ['forward', 'reverse'].some(k => /\b(often|usually|rarely)\b/i.test(col(r, k))));
  if (wider.length) throw new Error(`a link says how often when its quote doesn't: ${col(wider[0], 'forward')}`);
  for (const want of ['Paralytic stroke (Stroke) can raise the risk of Pulmonary embolism', 'Some types of congenital heart disease (Congenital heart disease)', 'Kidney stones as a complication (while taking steroid medicine)'])
    if (!L.some(l => l.includes(want))) throw new Error(`L1 lost a qualifier the quote has: expected "${want}"`);
  const pkF = join(temp, 'p.json'), anF = join(temp, 'a.json');
  if (run('--packet', pkF, '--slice', '1-12').status !== 0) throw new Error('no packet');
  const pk = JSON.parse(readFileSync(pkF, 'utf8')), plants = new Set(pk.planted.map(p => p[0]));
  const yes = { both_named: 'yes', relationship_stated: 'yes', direction_right: 'yes', kind_right: 'yes', scope_kept: 'yes' };
  const answer = (agreePlant, failControl) => pk.items.map(i => plants.has(i.id) && !agreePlant ? { id: i.id, ...yes, kind_right: 'no', verdict: 'failed', notes: 'x' }
    : pk.controls.includes(i.id) && failControl ? { id: i.id, ...yes, scope_kept: 'no', verdict: 'failed', notes: 'x' } : { id: i.id, ...yes, verdict: 'agreed', notes: 'x' });
  for (const [ap, fc, want] of [[true, false, 1], [false, true, 1], [false, false, 0]]) {
    writeFileSync(anF, JSON.stringify(answer(ap, fc)));
    const r = run('--packet', pkF, '--answers', anF, '--name', 'testrun');
    if (r.status !== want) throw new Error(`marking with plant agreed=${ap}, control failed=${fc} exited ${r.status}: ${r.stdout}`);
  }
  if (!existsSync(saved) || readFileSync(saved, 'utf8').trim().split('\n').length !== 1 + Object.keys(pk.real).length) throw new Error('a good check did not save every wording');
  // --open-only never lets the test run's own saved verdicts settle a link: the open packet is the same with or without them
  const openReal = () => { const f = join(temp, 'o.json'), r = run('--packet', f, '--open-only'); if (/nothing to send/.test(r.stdout)) return 0; if (r.status !== 0) return -1; return Object.keys(JSON.parse(readFileSync(f, 'utf8')).real).length; };
  const withTest = openReal(); rmSync(saved, { force: true }); const without = openReal();
  if (withTest < 0 || withTest !== without) throw new Error(`the test run's verdicts changed which links are open (${withTest} with them, ${without} without)`);
  if (!/at least 3 planted|planted/.test(JSON.stringify(pk)) || pk.planted.length < 3 || pk.controls.length < 2) throw new Error('a packet needs at least 3 planted faults and 2 controls');
  console.log(`Link check works: ${pk.items.length} items, ${pk.planted.length} planted faults, ${pk.controls.length} controls`);
} finally { rmSync(temp, { recursive: true, force: true }); rmSync(saved, { force: true }); }
