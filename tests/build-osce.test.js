// Partner-mode OSCE stations (tools/build-osce.mjs): each station's copy of its rows is up to date, every clinical line
// names a real row, and a station is not ready with an unagreed row, a number its rows don't have, a line with no
// source, or only one checker family. No browser and no network.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, cpSync, readFileSync, writeFileSync, readdirSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const root = join(__dirname, '..'), errs = [], E = (m) => errs.push(m), S = join(root, 'content/open/osce');
const run = (...a) => { const r = spawnSync(process.execPath, [join(root, 'tools/build-osce.mjs'), ...a], { cwd: root, encoding: 'utf8' }); return { code: r.status, out: r.stdout + r.stderr }; };

const all = run('--check'); if (all.code) E('a statements.csv copy is out of date: ' + all.out);
for (const bad of all.out.match(/.*(there is no row|names no row|is not in its rows).*/g) || []) E(bad.trim());

const id = readdirSync(S)[0], T = mkdtempSync(join(tmpdir(), 'mess-osce-'));
const tryCase = (name, change, want) => { const d = join(T, name.replace(/\W+/g, '-')); cpSync(join(S, id), d, { recursive: true });
  const p = join(d, 'station.json'), j = JSON.parse(readFileSync(p, 'utf8')); change(j, d); writeFileSync(p, JSON.stringify(j));
  const o = run(d).out; if (!want.test(o)) E(`${name}: expected ${want}, got: ${o.slice(0, 400)}`); if (/ready, /.test(o)) E(`${name}: was called ready`); };
const items = (d) => { const f = join(T, 'items.json'); run(d, '--check', '--items', f); return JSON.parse(readFileSync(f, 'utf8')).items; };
const save = (d, who, dispute) => writeFileSync(join(d, `storycheck.${who}.csv`), 'row,verdict,notes,text\n' + items(d).map((x, i) => `${i + 1},"${dispute && !i ? 'disputed' : 'confirmed'}","","${x.summary.replace(/"/g, '""')}"`).join('\n') + '\n');
try {
  tryCase('a line with no source', (j) => { j.ddx[0][3] = ''; }, /names no row/);
  tryCase('a row that does not exist', (j) => { j.ddx[0][3] = 'gout 9999'; }, /there is no row "gout 9999"/);
  tryCase('a number the rows do not have', (j) => { j.ddx[0][1] += ' for 77 days'; }, /the number 77 is not in its rows/);
  tryCase('one checker family', (j, d) => save(d, 'gemini'), /need two checker families .*have: gemini/);
  tryCase('a dispute', (j, d) => { save(d, 'gemini'); save(d, 'qwen', true); }, /qwen disputes: /);
} finally { rmSync(T, { recursive: true, force: true }); }

if (errs.length) { console.log('✗ build-osce\n  ' + errs.join('\n  ')); process.exit(1); }
console.log(`✓ build-osce: ${readdirSync(S).length} station(s), every clinical line names a real row; unchecked stations are never ready`);
