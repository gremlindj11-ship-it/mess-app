// --changed-by (orders.md BUILD 8b): a checker is only sent what it hasn't already agreed as it stands (wording and quotes),
// a full run's worth of planted wrong items still goes, and marking carries its earlier verdicts over. No network.
const { execFileSync } = require('node:child_process');
const { mkdtempSync, cpSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const os = require('node:os');
const yes = Object.fromEntries(['blind_answer', 'answer_right', 'one_answer', 'stands_alone', 'one_idea', 'worth_knowing', 'key_right', 'wrong_options_wrong', 'one_best_answer', 'no_flaws', 'right_level', 'feedback_right'].map(k => [k, 'yes']));
for (const [tool, file, out] of [['check-cards', 'cards.json', 'ccheck'], ['check-questions', 'questions.json', 'qcheck']]) {
  const tmp = mkdtempSync(join(os.tmpdir(), 'mess-changed-')), dir = join(tmp, 'heart-failure');
  cpSync('content/open/heart-failure', dir, { recursive: true });
  const run = (a) => execFileSync(process.execPath, [`tools/${tool}.mjs`, dir, ...a], { encoding: 'utf8' });
  const list = () => { const j = JSON.parse(readFileSync(join(dir, file), 'utf8')); return j.cards || j.questions; };
  // an honest checker: agrees every real item, fails every planted one
  const answer = (pk, extra = []) => { const P = JSON.parse(readFileSync(pk, 'utf8')).items, real = new Set(JSON.parse(readFileSync(pk + '.real', 'utf8')));
    const ans = P.map(i => real.has(i.id) ? { id: i.id, ...yes, mostly_right: 'yes', verdict: 'agreed', your_blind_answer: 'x', notes: 'ok' } : { id: i.id, ...yes, answer_right: 'no', key_right: 'no', verdict: 'failed', your_blind_answer: 'x', notes: 'wrong' });
    const af = pk + '.ans'; writeFileSync(af, JSON.stringify(ans)); return run(['--packet', pk, '--answers', af, '--name', 'qwen', ...extra]); };
  // Mark a full run first, so the earlier verdicts carry the quotes they were judged against.
  const full = join(tmp, 'full.json'); run(['--packet', full]);
  const mod = await_import_marks(tool, dir, full); writeFileSync(full + '.real', JSON.stringify(mod));
  const o1 = answer(full); if (!/caught (\d+) of \1 planted/.test(o1)) throw new Error(tool + ': full run not marked: ' + o1);
  const plantsFull = JSON.parse(readFileSync(full, 'utf8')).items.length - mod.length;
  // Nothing changed: nothing to send.
  if (!/nothing to send/.test(run(['--packet', join(tmp, 'none.json'), '--changed-by', 'qwen']))) throw new Error(tool + ': an unchanged set was sent again');
  // Reword one item: only it goes, with a full run's worth of plants.
  const j = JSON.parse(readFileSync(join(dir, file), 'utf8')), items = j.cards || j.questions, first = items[0];
  if (j.cards) first.front = first.front.replace(/\?$/, ', in heart failure?'); else first.task = first.task.replace(/\?$/, ' here?');
  writeFileSync(join(dir, file), JSON.stringify(j, null, 1));
  const some = join(tmp, 'some.json'); run(['--packet', some, '--changed-by', 'qwen']);
  const S = JSON.parse(readFileSync(some, 'utf8')).items, realS = await_import_marks(tool, dir, some, true);
  if (realS.length !== 1) throw new Error(`${tool}: ${realS.length} real items sent after rewording one`);
  if (S.length - 1 !== plantsFull) throw new Error(`${tool}: ${S.length - 1} plants sent, not the ${plantsFull} a full run has`);
  writeFileSync(some + '.real', JSON.stringify(realS));
  const before = readFileSync(join(dir, `${out}.qwen.csv`), 'utf8').trim().split('\n');
  answer(some, ['--changed-by', 'qwen']);
  const after = readFileSync(join(dir, `${out}.qwen.csv`), 'utf8').trim().split('\n');
  if (after.length !== items.length + 1) throw new Error(tool + ': marking lost items');
  for (const l of before.slice(1)) if (!l.startsWith(first.id + ',') && !after.includes(l)) throw new Error(tool + ': an earlier verdict was not carried over');
  // An earlier failed verdict is sent again.
  const k = after.findIndex((l, i) => i > 0 && !l.startsWith(first.id + ','));
  writeFileSync(join(dir, `${out}.qwen.csv`), after.map((l, i) => i === k ? l.replace(',agreed,', ',failed,') : l).join('\n') + '\n');
  const again = join(tmp, 'again.json'); run(['--packet', again, '--changed-by', 'qwen']);
  if (await_import_marks(tool, dir, again, true).length !== 1) throw new Error(tool + ': an earlier failed verdict was not sent again');
  console.log(`${tool}: changed-only passed (1 of ${items.length} sent after one rewording, ${plantsFull} plants kept)`);
}
// Which packet items are real (not planted): a real item's id is what the tool itself gives the item as it stands.
function await_import_marks(tool, dir, pk, onlyTodo) {
  const ids = execFileSync(process.execPath, ['-e', `
    const { readFileSync } = require('node:fs');
    const P = JSON.parse(readFileSync(${JSON.stringify(pk)}, 'utf8')).items;
    process.stdout.write(JSON.stringify(P.map(i => i.id)));`], { encoding: 'utf8' });
  const real = JSON.parse(execFileSync(process.execPath, [`tools/${tool}.mjs`, dir, '--real-ids'], { encoding: 'utf8' }));
  return JSON.parse(ids).filter(id => real.includes(id));
}
