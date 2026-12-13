// tools/topic-quality.mjs: six checklists scored on their own; safety must be 100% for "complete".
const { join } = require('node:path');
(async () => {
  const Q = await import('file://' + join(process.cwd(), 'tools', 'topic-quality.mjs'));
  const s = Q.slots({ idea: 'x', steps: [{ pts: [{ t: 'a', full: 'b', why: 'c' }, 'Often thought: x. In fact, y [NHS]'], table: {} }, {}, {}], predict: {}, explain: {}, remember: ['a', 'b'], gaps: [{ t: 'g' }] });
  if (s.score !== 1 || s.missing.length) throw new Error('a full story is missing slots: ' + s.missing);
  if (Q.slots(null).score !== 0) throw new Error('no story scored above 0');
  if (Math.abs(Q.coverage('- Checklist items: 10. **With an agreed statement: 4.** Partly: 2. Written') - 0.5) > 1e-9) throw new Error('coverage score wrong');
  const rows = [{ subject: 'Call 999', relation: 'if', object: 'chest pain lasts over 15 minutes.' }, { subject: 'Angina', relation: 'is', object: 'chest pain.' }, { subject: 'Do not', relation: 'drive', object: 'to A&E.' }];
  const sf = Q.safety(rows, new Set([2, 4]), new Set([2])); if (sf.n !== 2 || sf.score !== 0.5 || !/row 4 \(agreed, not in the story\)/.test(sf.missing.join())) throw new Error('safety: ' + JSON.stringify(sf));
  const ts = Q.build(); if (!ts.length || ts.some(t => t.complete && t.safety.score !== null && t.safety.score < 1)) throw new Error('a topic is complete without 100% safety');
  console.log(`Topic quality works: ${ts.length} topics scored on six lists, ${ts.filter(t => t.live).length} live`);
})().catch(e => { console.error(e.message); process.exit(1); });
