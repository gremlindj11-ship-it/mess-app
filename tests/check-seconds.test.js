// tools/check-seconds.mjs (content pipeline v3, step 1c): the second-source judge. A figure pair counts only when readers fill
// both checker seats; one rejection rejects it; a reader that accepts a planted false pair is not saved; the writer can't judge.
const { join } = require('node:path');
const fs = require('node:fs'), os = require('node:os');
const { spawnSync } = require('node:child_process');
const root = process.cwd(), tool = join(root, 'tools', 'check-seconds.mjs');
(async () => {
  const S = await import('file://' + tool);
  const src = join(root, 'content', 'open', 'hypertension'), tmp = join(fs.mkdtempSync(join(os.tmpdir(), 'secs-')), 'hypertension');
  fs.mkdirSync(tmp); for (const f of ['statements.csv', 'numbers-review.csv']) fs.copyFileSync(join(src, f), join(tmp, f));
  fs.writeFileSync(join(tmp, 'extraction-record.md'), 'Writer: claude\n');
  // hand acceptances (made before the judge existed) must go back to the judge; the live file may have none left, so turn
  // its two-checker acceptances into hand ones in this copy
  const rvf = join(tmp, 'numbers-review.csv'); fs.writeFileSync(rvf, fs.readFileSync(rvf, 'utf8').replace(/,accepted,"?two checkers:[^\n]*/g, ',accepted,by hand before the judge'));
  const run = (...a) => spawnSync(process.execPath, [tool, tmp, ...a], { cwd: root, encoding: 'utf8' });
  const ps = S.pairs(tmp); if (ps.length < 3) throw new Error('fewer than 3 hypertension pairs to judge: ' + ps.length);
  if (!ps.some(p => p.from === 'by hand')) throw new Error('hand-accepted lines did not go back to the judge');
  const before = S.audit(join(tmp, '..')).filter(a => a.startsWith('hypertension ')).length; if (!before) throw new Error('the audit did not list hand acceptances');
  // the packet: every pair plus planted false ones (a changed figure, or another pair's sentence), none identical to a real item
  const pk = join(tmp, 'p.json'); let r = run('--packet', pk); if (r.status) throw new Error(r.stdout);
  const items = JSON.parse(fs.readFileSync(pk, 'utf8')).items, real = new Set(ps.map(p => S.item(p).id)), plants = items.filter(i => !real.has(i.id));
  if (plants.length < 2 || items.length !== ps.length + plants.length) throw new Error(`packet has ${items.length} items, ${plants.length} plants`);
  if (plants.some(p => ps.some(x => x.statement === p.statement && x.sentence === p.source_sentence))) throw new Error('a planted pair is the same as a real one');
  const answer = (fn) => { const f = join(tmp, 'a.json'); fs.writeFileSync(f, JSON.stringify(items.map(i => { const ok = fn(i); return { id: i.id, same_figure: ok ? 'yes' : 'no', same_thing: ok ? 'yes' : 'no', supports: ok ? 'yes' : 'no', verdict: ok ? 'accepted' : 'rejected', notes: 'n' }; }))); return f; };
  const rv = () => Object.fromEntries(require('node:fs').readFileSync(join(tmp, 'numbers-review.csv'), 'utf8').trim().split('\n').slice(1).map(l => [l, 1]));
  // a reader that accepts a planted pair saves nothing
  r = run('--packet', pk, '--answers', answer(() => true), '--name', 'gemini'); if (!/planted false pairs/.test(r.stdout) || fs.existsSync(join(tmp, 'numbers-review.gemini.csv'))) throw new Error('a reader that accepted a plant was saved: ' + r.stdout);
  // the writer can't judge
  r = run('--packet', pk, '--answers', answer(i => real.has(i.id)), '--name', 'claude'); if (!/wrote rows/.test(r.stdout)) throw new Error('the writer was allowed to judge: ' + r.stdout);
  // one seat is not enough; two seats accept; hand lines are replaced by the two-seat line
  r = run('--packet', pk, '--answers', answer(i => real.has(i.id)), '--name', 'gemini'); if (r.status) throw new Error(r.stdout);
  if (Object.keys(rv()).some(l => /two checkers/.test(l))) throw new Error('one checker made a pair accepted');
  // a second seat (mistral stands in for qwen) that rejects one pair: that pair is rejected, the rest are accepted by two seats
  const first = S.item(ps[0]).id; r = run('--packet', pk, '--answers', answer(i => real.has(i.id) && i.id !== first), '--name', 'mistral'); if (r.status) throw new Error(r.stdout);
  const lines = Object.keys(rv()), k = `${ps[0].row},${/[",]/.test(ps[0].figure) ? '"' + ps[0].figure + '"' : ps[0].figure},${ps[0].where}`;
  if (!lines.some(l => l.startsWith(k + ',rejected,mistral'))) throw new Error('a rejection was not written: ' + lines.filter(l => l.startsWith(ps[0].row + ',')).join(' | '));
  const acc = lines.filter(l => /,accepted,two checkers: gemini and mistral/.test(l)); if (acc.length !== ps.length - 1) throw new Error(`${acc.length} of ${ps.length - 1} pairs accepted by two seats`);
  if (lines.some(l => /,accepted,/.test(l) && !/two checkers/.test(l) && l.startsWith(k))) throw new Error('a hand acceptance stayed after a rejection');
  // decided pairs leave the queue (a rejected one may bring the script's next-best sentence in its place, which is new)
  const left = S.pairs(tmp); if (left.some(p => ps.some(x => x.row === p.row && x.figure === p.figure && x.where === p.where))) throw new Error('decided pairs are still waiting for the judge');
  const { checkTopic } = await import('file://' + join(root, 'tools', 'check-numbers.mjs'));
  if (checkTopic(tmp).out.find(o => String(o.row) === ps[0].row).found.includes(`${ps[0].figure} (${ps[0].where})`)) throw new Error('a rejected pair still counted');
  checkTopic(src);
  // ai-factcheck sends --seconds to this judge
  if (!/check-seconds\.mjs/.test(fs.readFileSync(join(root, 'tools', 'ai-factcheck.mjs'), 'utf8'))) throw new Error('ai-factcheck does not run the judge');
  console.log(`Second-source judge works: ${ps.length} hypertension pairs, ${plants.length} plants, two seats needed, rejections win`);
})().catch(e => { console.error(e.message); process.exit(1); });
