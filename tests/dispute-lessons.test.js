// tools/dispute-lessons.mjs: a saved dispute is read by which checks said no; a confirmed line is not a dispute.
const { join } = require('node:path');
const { existsSync, readFileSync } = require('node:fs');
(async () => {
  const D = await import('file://' + join(process.cwd(), 'tools', 'dispute-lessons.mjs'));
  const s = D.parse('storycheck', '3,"disputed","yes","yes","no","no","Adds a cause the rows do not state.","Trapped bile causes pain."');
  if (!s || s.failed.join() !== 'nothing_added,not_misleading' || !/Adds a cause/.test(s.notes)) throw new Error('story dispute read wrong: ' + JSON.stringify(s));
  if (D.parse('storycheck', '3,"confirmed","yes","yes","yes","yes","Fine.","x"')) throw new Error('a confirmed line counted as a dispute');
  const c = D.parse('ccheck', 'abc,123,failed,yes,yes,no,yes,no,yes,"x","A list card.","q"'); if (!c || c.failed.join() !== 'one_answer,one_idea') throw new Error('card dispute read wrong: ' + JSON.stringify(c));
  const md = D.render([{ ...s, file: 'gout (qwen)', date: '2026-12-11' }]); if (!/## Rules learned so far/.test(md) || !/nothing_added \(1\)/.test(md)) throw new Error('render is wrong');
  if (!existsSync(join(process.cwd(), 'content', 'open', 'dispute-lessons.md')) || !/## Rules learned so far/.test(readFileSync(join(process.cwd(), 'content', 'open', 'dispute-lessons.md'), 'utf8'))) throw new Error('content/open/dispute-lessons.md is missing');
  console.log('Dispute lessons work: disputes read by failed check, confirmed lines left out');
})().catch(e => { console.error(e.message); process.exit(1); });
