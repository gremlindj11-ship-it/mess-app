// tools/consistency.mjs: two topics giving the same thing a different figure are listed; same figure or other things are not.
const { join } = require('node:path');
(async () => {
  const C = await import('file://' + join(process.cwd(), 'tools', 'consistency.mjs'));
  const ev = { A: [{ id: 'a1', text: 'Gestational diabetes affects about 5% of pregnancies in England and Wales each year.' }],
    B: [{ id: 'b1', text: 'Gestational diabetes affects about 18% of pregnancies in England and Wales each year.' }, { id: 'b2', text: 'Asthma attacks kill about 3 people a day in the United Kingdom.' }],
    D: [{ id: 'd1', text: 'Gestational diabetes affects about 5% of pregnancies in England and Wales each year, mostly later on.' }] };
  const cs = C.clashes(ev); const ids = cs.map(c => [c.a.id, c.b.id].sort().join('-')).sort();
  if (JSON.stringify(ids) !== JSON.stringify(['a1-b1', 'b1-d1'])) throw new Error('clashes: ' + JSON.stringify(ids));
  console.log('Consistency check works: a different figure for the same thing in two topics is listed');
})().catch(e => { console.error(e.message); process.exit(1); });
