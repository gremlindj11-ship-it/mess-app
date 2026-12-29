// Content rule B and check 1 (29 Dec 2026): in a live topic, a checklist item on a test, a first treatment or an emergency with
// no fully agreed line ("partly" counts as missing) is on content/open/vital-gaps.csv, decided as must-know (shown at the top of
// the story), not vital (with a written reason) or unsorted. Unsorted can only shrink. See tools/vital-gaps.mjs.
// The real misses this is for: pulmonary embolism's scan (item 13) and hypertension's first drug (item 28), both "partly".
const { readFileSync } = require('node:fs'), { join } = require('node:path');
(async () => {
  const { gaps, check, stateOf, VITAL } = await import('../tools/vital-gaps.mjs'), { objs } = await import('../tools/rights.mjs'), errs = [];
  const root = join(__dirname, '..'), csv = (f) => objs(readFileSync(join(root, 'content/open', f), 'utf8')), list = csv('vital-gaps.csv'), FLOOR = 324;
  const now = gaps(root); errs.push(...check(now, list, csv('must-know.csv')).slice(0, 12));
  const unsorted = list.filter(r => r.decided === 'unsorted').length;
  if (unsorted > FLOOR) errs.push(`${unsorted} vital gaps are unsorted: the number can only go down from ${FLOOR}. Decide the new ones (must-know or not vital, with a reason)`);
  // hypertension's first drug must be flagged for as long as it has no fully agreed line, and never as "not vital"
  const h = now.find(g => g.folder === 'hypertension' && g.n === '28'), hl = list.find(r => r.folder === 'hypertension' && r.n === '28');
  if (h && (!hl || hl.decided === 'not vital')) errs.push('hypertension item 28 (first drug) is a gap and must be flagged as vital');
  // the check itself, on made-up rows
  const rows = [{ covers: '1' }, { covers: '2p' }, { covers: '3' }], con = { 2: { status: 'agreed' }, 3: { status: 'agreed' } };
  if (stateOf(1, rows, con) !== 'agreed' || stateOf(2, rows, con) !== 'partly' || stateOf(3, rows, con) !== 'written, not agreed' || stateOf(4, rows, con) !== 'nothing found') errs.push('stateOf reads the checklist wrongly');
  if (!VITAL.test('Investigations') || !VITAL.test('Drug treatment') || !VITAL.test('Emergencies and referral') || VITAL.test('Pathophysiology')) errs.push('VITAL picks the wrong checklist groups');
  const g = [{ folder: 'x', n: '2', item: 'The first scan', state: 'partly' }];
  if (check(g, [], []).length !== 1) errs.push('the check missed a "partly" item that is on no list');
  if (check(g, [{ folder: 'x', n: '2', decided: 'not vital', why: '' }], []).length !== 1) errs.push('"not vital" with no reason passed');
  if (check(g, [{ folder: 'x', n: '2', decided: 'must-know', why: '' }], []).length !== 1) errs.push('"must-know" with no must-know line passed');
  if (check(g, [{ folder: 'x', n: '2', decided: 'must-know', why: '' }], [{ folder: 'x' }]).length) errs.push('a must-know item with its line failed');
  if (check([], [{ folder: 'x', n: '2', decided: 'unsorted' }], []).length !== 1) errs.push('a line that is no longer a gap passed');
  console.log('ERRS', errs); process.exit(errs.length ? 1 : 0);
})();
