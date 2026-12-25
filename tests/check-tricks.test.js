// Memory tricks, the script part: tricks only on agreed, unheld rows tagged memorise, no number the rows don't have, no
// cause, qualifiers kept, every element mapped, and no pun used twice across Mess. No browser and no network.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, writeFileSync, mkdirSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const root = join(__dirname, '..'), tmp = mkdtempSync(join(tmpdir(), 'mess-tricks-')), a = join(tmp, 'a'), b = join(tmp, 'b');
const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const setup = (dir) => { mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'statements.csv'), ['subject', 'relation', 'object', 'condition_or_population', 'source_quote'].map(q).join(',') + '\n' +
    [['High blood pressure', 'is usually', 'a reading of 140/90 or higher', '', 'usually 140/90 or higher'], ['The condition', 'is', 'the most common form', '', 'the most common form'], ['A held figure', 'is', '5 to 10%', '', '5 to 10%']].map(r => r.map(q).join(',')).join('\n') + '\n');
  writeFileSync(join(dir, 'consensus.csv'), 'row,status\n2,agreed\n3,agreed\n4,agreed\n');
  writeFileSync(join(dir, 'numbers.csv'), 'row,result\n4,held\n');
  writeFileSync(join(dir, 'story.json'), JSON.stringify({ steps: [{ pts: [{ row: 2, learn: 'memorise' }, { row: 3, learn: 'understand', why_rows: [2] }, { row: 4, learn: 'memorise' }] }] })); };
const good = () => ({ writer: 'claude', tricks: [{ id: 't1', type: 'scene', trick: 'The doorman lets in anyone at 140/90 or taller.', fact: 'High blood pressure is usually a reading of 140/90 or higher.', rows: [2], map: [['doorman', 'row 2: the threshold'], ['140/90 or taller', 'row 2: 140/90 or higher']], pun: 'doorman' }] });
const run = (dir) => spawnSync(process.execPath, ['tools/check-tricks.mjs', dir], { cwd: root, encoding: 'utf8' });
const expectFail = (name, change, needle) => { const t = good(); change(t); writeFileSync(join(a, 'tricks.json'), JSON.stringify(t)); const r = run(a); if (r.status !== 1 || !r.stdout.includes(needle)) throw new Error(`${name}: expected "${needle}", got ${r.status}: ${r.stdout}`); };
try {
  setup(a); setup(b);
  writeFileSync(join(a, 'tricks.json'), JSON.stringify(good())); let r = run(a); if (r.status !== 0) throw new Error('a good trick failed: ' + r.stdout);
  expectFail('number not in the rows', t => { t.tricks[0].trick = 'The doorman lets in anyone at 150/90 or taller.'; }, 'the number 150');
  expectFail('cause smuggled in', t => { t.tricks[0].trick += ' He is strict because the heart strains.'; }, 'never gives a cause');
  expectFail('qualifier lost', t => { t.tricks[0].fact = 'High blood pressure is a reading of 140/90 or higher.'; }, 'the rows say "usually"');
  expectFail('trick on an understand point', t => { t.tricks[0].rows = [3]; t.tricks[0].map[1][1] = 'row 3'; t.tricks[0].trick = 'The doorman.'; t.tricks[0].map = [['doorman', 'row 3: most common']]; t.tricks[0].map.push(['doorman', 'row 3']); t.tricks[0].fact = 'It is the most common form.'; }, 'tagged understand');
  expectFail('trick on a held row', t => { t.tricks[0].rows = [4]; }, 'row 4 is held');
  expectFail('map element missing from the trick', t => { t.tricks[0].map[0][0] = 'bouncer'; }, 'map element "bouncer" is not in the trick');
  expectFail('row with no map entry', t => { t.tricks[0].map = [['doorman', 'the threshold'], ['taller', 'higher']]; }, 'no map entry points to row 2');
  // the same pun in two topics fails across Mess
  writeFileSync(join(a, 'tricks.json'), JSON.stringify(good())); writeFileSync(join(b, 'tricks.json'), JSON.stringify(good()));
  r = run(tmp); if (r.status !== 1 || !r.stdout.includes('already used by')) throw new Error('a repeated pun was let through: ' + r.stdout);
  r = spawnSync(process.execPath, ['tools/check-tricks.mjs', 'content/open'], { cwd: root, encoding: 'utf8' }); if (r.status !== 0) throw new Error('a tricks.json in content/open fails its script check:\n' + r.stdout);
  console.log('tricks ok');
} finally { rmSync(tmp, { recursive: true, force: true }); }
