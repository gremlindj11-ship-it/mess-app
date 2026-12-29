// Rule H (content rules, 29 Dec 2026): a line that rests on an older source and states something UK guidance chooses (which
// drug, dose, threshold, time limit, who gets it) waits for Sofia's "yes, still current" before it can be in a live story.
// content/open/still-current.csv is BUILD's copy of the list the content rules thread keeps (knowledge/claude/content-rules/
// still-current.csv in the project files); a fact is named by its folder, source and quote address, never its row number.
// A line with no answer beginning "yes" must not be shown by a live story. No browser, no network.
const { readFileSync, existsSync } = require('node:fs'), { join } = require('node:path');
(async () => {
  const { storiesOf } = await import('../tools/help-lines.mjs'), { objs } = await import('../tools/rights.mjs'), errs = [];
  const open = join(__dirname, '..', 'content', 'open'), list = objs(readFileSync(join(open, 'still-current.csv'), 'utf8'));
  const yes = (r) => /^\s*yes\b/i.test(r.answer || '');
  // the rows a live story shows, by topic name
  const check = (list, stories, rowsOf, topicOf) => list.filter(r => !yes(r)).flatMap(r => {
    // every statement at that address (several can share one), by row number
    const ns = rowsOf(r.folder).map((x, i) => x.source_id === r.source_id && x.source_at === r.source_at ? i + 2 : 0).filter(Boolean), s = stories[topicOf(r.folder)];
    if (!ns.length) return [`${r.folder}: no statement rests on ${r.source_id} ${r.source_at} any more, so update content/open/still-current.csv`];
    const live = new Set(s ? (s.steps || []).flatMap(st => (st.rows || []).map(Number)) : []);
    return ns.filter(n => live.has(n)).map(n => `${r.folder} row ${n} is in the live story but has no "yes, still current" from Sofia: "${String(r.line).slice(0, 90)}"`); });
  const rowsOf = (f) => existsSync(join(open, f, 'statements.csv')) ? objs(readFileSync(join(open, f, 'statements.csv'), 'utf8')) : [];
  const topicOf = (f) => existsSync(join(open, f, 'story.json')) ? JSON.parse(readFileSync(join(open, f, 'story.json'), 'utf8')).topic : '';
  errs.push(...check(list, storiesOf(join(__dirname, '..')), rowsOf, topicOf));
  if (list.length < 10) errs.push('the still-current list lost lines: it had 10 on 29 Dec 2026, and a line leaves only by being answered');
  // the check itself, on made-up rows: an unanswered line that a live story shows fails; an answered one, or one not shown, passes
  const fake = [{ folder: 'x', source_id: 's', source_at: 'b1.s1', line: 'A is given first.', answer: '' }], fr = () => [{ source_id: 'q', source_at: 'b9' }, { source_id: 's', source_at: 'b1.s1' }];
  if (check(fake, { X: { steps: [{ rows: [3] }] } }, fr, () => 'X').length !== 1) errs.push('the check missed an unanswered line shown live');
  if (check(fake, { X: { steps: [{ rows: [2] }] } }, fr, () => 'X').length) errs.push('the check failed a line that is not shown');
  if (check([{ ...fake[0], answer: 'Yes, 29 Dec' }], { X: { steps: [{ rows: [3] }] } }, fr, () => 'X').length) errs.push('the check failed an answered line');
  if (check([{ ...fake[0], answer: 'Not yet' }], { X: { steps: [{ rows: [3] }] } }, fr, () => 'X').length !== 1) errs.push('"Not yet" was read as a yes');
  console.log('ERRS', errs); process.exit(errs.length ? 1 : 0);
})();
