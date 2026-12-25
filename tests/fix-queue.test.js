// tools/fix-queue.mjs: unresolved statements and disputed story lines, questions and cards are listed with the checkers' notes.
const { join } = require('node:path');
(async () => {
  const F = await import('file://' + join(process.cwd(), 'tools', 'fix-queue.mjs'));
  const q = F.queue(); if (!Array.isArray(q) || q.some(t => !t.topic || !t.items.length || t.items.some(i => !i.kind || !i.where))) throw new Error('fix queue is malformed');
  const md = F.render([{ topic: 'gout', items: [{ kind: 'card', where: 'gout-01', text: 'Front', notes: ['qwen: a list card'] }] }]);
  if (!/## gout \(1\)/.test(md) || !/qwen: a list card/.test(md)) throw new Error('render is wrong: ' + md);
  console.log(`Fix queue works: ${q.reduce((a, t) => a + t.items.length, 0)} items in ${q.length} topics`);
})().catch(e => { console.error(e.message); process.exit(1); });
