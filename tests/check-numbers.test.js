// tools/check-numbers.mjs (content pipeline stage 5): finds figures, ignores names and phone numbers, holds a figure with
// no second source, and --check fails on a missing or stale numbers.csv.
const { spawnSync } = require('node:child_process');
const { readFileSync, writeFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const root = process.cwd(), tool = join(root, 'tools', 'check-numbers.mjs');
(async () => {
  const { figures } = await import('file://' + tool);
  const vals = (t) => figures(t).map(f => f.value + (f.unit ? ' ' + f.unit : ''));
  const want = [
    ['stroke symptoms lasting less than 24 hours', ['24 hour']],
    ['a prevalence of 70–80% among people with kidney failure', ['70-80 %']],
    ['only around 2 in 100 progress to kidney failure', ['2/100']],
    ['estimated at 1:100 pregnancies', ['1/100 pregnancy']],
    ['stroke risk is five-fold', ['5 time']],
    ['aspirin (300mg) within 24h', ['300 mg', '24 hour']],
    ['for two to three days, then four hours', ['2-3 day', '4 hour']],
    ['below 140/90 mmHg', ['140/90 mmhg']],
    ['24/7 care', ['24/7']],
    ['call 999 now; type 2 diabetes; SGLT2 inhibitors; vitamin B12; COVID-19', []],
    ['one of the main causes', []],
  ];
  for (const [t, v] of want) { const got = vals(t); if (JSON.stringify(got) !== JSON.stringify(v)) throw new Error(`figures("${t}") gave ${JSON.stringify(got)}, wanted ${JSON.stringify(v)}`); }
  // every topic that has a numbers.csv must have a current one
  const dirs = require('node:fs').readdirSync(join(root, 'content', 'open')).filter(d => existsSync(join(root, 'content', 'open', d, 'numbers.csv')));
  for (const d of dirs) { const r = spawnSync(process.execPath, [tool, join('content', 'open', d), '--check'], { cwd: root, encoding: 'utf8' }); if (r.status !== 0) throw new Error(r.stdout); }
  // a stale file fails --check
  if (dirs.length) { const f = join(root, 'content', 'open', dirs[0], 'numbers.csv'), keep = readFileSync(f, 'utf8');
    try { writeFileSync(f, keep + 'x\n'); if (spawnSync(process.execPath, [tool, join('content', 'open', dirs[0]), '--check']).status === 0) throw new Error('--check passed a stale numbers.csv'); } finally { writeFileSync(f, keep); } }
  console.log(`Numbers check works: ${want.length} figure cases, ${dirs.length} numbers.csv files current`);
})().catch(e => { console.error(e.message); process.exit(1); });
