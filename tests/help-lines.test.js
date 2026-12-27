// A live story must keep its "call 999 / go to A&E / NHS 111 / urgent GP" lines (content/open/help-lines.csv). On 26 Dec 2026
// a rewritten story went live without one and no test noticed. See tools/help-lines.mjs.
const { readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const { tmpdir } = require('node:os');

(async () => {
  const { check, missing, unshown, back, storiesOf, write } = await import('../tools/help-lines.mjs'), { objs } = await import('../tools/rights.mjs'), bad = [];
  // 1. the real list against the real live stories
  const open = join('content', 'open'), list = objs(readFileSync(join(open, 'help-lines.csv'), 'utf8')), stories = storiesOf('.');
  bad.push(...check(open, stories, list));
  for (const m of missing(open, stories, list)) bad.push(`${m.folder} (${m.source_id} ${m.source_at}): a live story shows this help line but the list does not name it. Run node tools/help-lines.mjs --add`);
  for (const h of list) if (!h.folder || !h.source_id || !h.source_at) bad.push(`a line of the list has no folder, source or quote address: ${JSON.stringify(h)}`);
  for (const m of unshown(open, stories, list)) bad.push(`${m.folder} (${m.source_id} ${m.source_at}): an agreed help fact that the live story does not show and the list does not name. Put it in the story, or record it with node tools/help-lines.mjs --unshown "<why>"`);
  for (const h of back(open, stories, list)) bad.push(`${h.folder} (${h.source_id} ${h.source_at}): the live story shows this line again; clear its removed_why so it is guarded`);
  // a line deleted from the list would hide a loss: the list only grows, or a line gets a removed_why
  if (list.length < 57) bad.push(`the list has only ${list.length} lines; it had 57 on 26 Dec 2026. Take a line off with removed_why, never by deleting it`);
  // 2. made-up topics: the check must catch a lost line, let a line go with a reason, and follow a row whose number moved
  const t = mkdtempSync(join(tmpdir(), 'help-')), head = 'subject,relation,object,source_id,source_at';
  const topic = (folder, name, rows) => { mkdirSync(join(t, folder)); writeFileSync(join(t, folder, 'story.json'), JSON.stringify({ topic: name })); writeFileSync(join(t, folder, 'statements.csv'), head + '\n' + rows.join('\n') + '\n'); };
  topic('made-up-pain', 'Made-up pain', ['A made-up rule,is,first,made-up-source,b1', 'A person with made-up pain,should,call 999,made-up-source,b2']);
  writeFileSync(join(t, 'made-up-pain', 'consensus.csv'), 'row,status\n2,agreed\n3,agreed\n');
  const S = (rows, words = 'Call 999 for made-up pain.') => ({ 'Made-up pain': { steps: [{ rows: [2], pts: [{ t: 'A rule.' }] }, { rows, pts: [{ t: words }] }] } }), line = { folder: 'made-up-pain', source_id: 'made-up-source', source_at: 'b2', fact: '', removed_why: '' };
  if (check(t, S([3]), [line]).length) bad.push('a help line that the story shows was called lost');
  if (!/no longer shows/.test(check(t, S([]), [line]).join())) bad.push('a story that lost its 999 line passed');
  if (check(t, S([]), [{ ...line, removed_why: 'made-up reason' }]).length) bad.push('a line taken off with a reason was still called lost');
  if (!/no live story/.test(check(t, {}, [line]).join())) bad.push('a topic with no live story passed');
  if (!/no fact has this source/.test(check(t, S([3]), [{ ...line, source_at: 'b9' }]).join())) bad.push('a line whose fact is gone passed');
  if (missing(t, S([3]), []).length !== 1 || missing(t, S([3]), [line]).length) bad.push('the finder of unlisted help lines is wrong');
  if (!/no longer shows/.test(check(t, S([3], 'Made-up pain is common.'), [line]).join())) bad.push('a step that still cites the row but dropped the 999 wording passed');
  if (unshown(t, S([]), []).length !== 1 || unshown(t, S([]), [line]).length || unshown(t, S([3]), []).length) bad.push('the finder of agreed help facts that no story shows is wrong');
  if (back(t, S([3]), [{ ...line, removed_why: 'made-up reason' }]).length !== 1 || back(t, S([]), [{ ...line, removed_why: 'made-up reason' }]).length) bad.push('the finder of recorded lines that are shown again is wrong');
  rmSync(t, { recursive: true, force: true });
  if (objs(write([{ ...line, fact: 'a, "b"' }]))[0].fact !== 'a, "b"') bad.push('the list writer loses a comma or a quote');
  if (bad.length) { console.log('✗ help lines:\n  ' + bad.join('\n  ')); process.exit(1); }
  console.log(`✓ help lines: ${list.filter(h => !h.removed_why).length} help lines are in their live stories; a lost line is caught`);
})();
