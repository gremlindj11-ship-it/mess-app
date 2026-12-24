// tools/seconds-filter.mjs (Sofia 12 Dec): a small open model may only REJECT figure pairs before the judge, never accept one.
// A fake scorer stands in for the model here.
const { join } = require('node:path');
const fs = require('node:fs'), os = require('node:os');
const { spawnSync } = require('node:child_process');
const root = process.cwd();
(async () => {
  const S = await import('file://' + join(root, 'tools', 'check-seconds.mjs')), F = await import('file://' + join(root, 'tools', 'seconds-filter.mjs'));
  const src = join(root, 'content', 'open', 'hypertension'), tmp = join(fs.mkdtempSync(join(os.tmpdir(), 'secf-')), 'hypertension');
  fs.mkdirSync(tmp); for (const f of ['statements.csv', 'numbers-review.csv']) fs.copyFileSync(join(src, f), join(tmp, f));
  fs.writeFileSync(join(tmp, 'extraction-record.md'), 'Writer: claude\n');
  const ps = S.pairs(tmp); if (ps.length < 3) throw new Error('fewer than 3 pairs: ' + ps.length);
  const low = new Set([S.item(ps[0]).id, S.item(ps[1]).id]); let calls = 0; const seen = [];
  const score = async (sentence, statement) => { calls++; seen.push(sentence + '|' + statement); const p = ps.find(x => x.sentence === sentence && x.statement === statement); return p && low.has(S.item(p).id) ? 0.05 : 0.9; };
  // a broken model fails the self-test; a sane one passes
  if (!(await F.selfTest(async () => 0.5))) throw new Error('a model that scores everything 0.5 passed the self-test');
  if (await F.selfTest(async (a, b) => (a === b ? 0.99 : 0.1))) throw new Error('a sane model failed the self-test');
  let r = await F.filterTopic(tmp, score, S); S.consensus(tmp);
  if (r.dropped !== 2 || r.passed !== ps.length - 2) throw new Error(JSON.stringify(r));
  const rows = fs.readFileSync(join(tmp, 'numbers-review.filter.csv'), 'utf8').trim().split('\n').slice(1);
  if (rows.length !== 2 || rows.some(l => !/,rejected,/.test(l))) throw new Error('the filter wrote something other than 2 rejections: ' + rows.join(' | '));
  const review = fs.readFileSync(join(tmp, 'numbers-review.csv'), 'utf8');
  if (/,accepted,two checkers: [^\n]*filter/.test(review)) throw new Error('the filter filled a seat');
  // the packet leaves the two filtered pairs out; the rest still go, with plants
  const pk = join(tmp, 'p.json'), out = spawnSync(process.execPath, [join(root, 'tools', 'check-seconds.mjs'), tmp, '--packet', pk], { cwd: root, encoding: 'utf8' });
  if (out.status) throw new Error(out.stdout);
  const ids = new Set(JSON.parse(fs.readFileSync(pk, 'utf8')).items.map(i => i.id));
  if ([...low].some(id => ids.has(id))) throw new Error('a filtered pair was still sent to the judge');
  if (ps.filter(p => !low.has(S.item(p).id)).some(p => !ids.has(S.item(p).id))) throw new Error('a pair the filter passed was not sent');
  // a second run scores nothing new
  // a second run never re-scores a pair it already rejected as it stands (rejections can bring the next-best sentence in, which is new)
  seen.length = 0; r = await F.filterTopic(tmp, score, S); const lowKeys = ps.filter(p => low.has(S.item(p).id)).map(p => p.sentence + '|' + p.statement);
  if (seen.some(k => lowKeys.includes(k))) throw new Error('re-scored pairs it had already rejected');
  console.log(`✓ seconds-filter: rejects only, never seats, filtered pairs left out of the packet (${ps.length} pairs)`);
})().catch(e => { console.error('✗ ' + e.message); process.exit(1); });
