// Content taken off the site by hand (content/open/audit-holds.csv) must really be off it, and the must-know gaps
// (content/open/must-know.csv) must really show. See tools/audit-holds.mjs for why these lists exist.
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const load = (f, name) => { const c = {}; vm.runInNewContext(readFileSync(join('app', 'assets', f), 'utf8') + `;this.out = ${name}`, c); return c.out; };
const json = (p) => existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null;
(async () => {
  const { readHolds } = await import('../tools/audit-holds.mjs'), bad = [];
  const holds = readHolds(readFileSync('content/open/audit-holds.csv', 'utf8')), must = readHolds(readFileSync('content/open/must-know.csv', 'utf8'));
  const S = load('stories.js', 'STORIES'), I = load('items.js', 'ITEMS');
  if (readHolds('a,b\n"x, ""y""",z')[0].a !== 'x, "y"') bad.push('the list reader does not read a quoted comma or quote');
  for (const h of holds) {
    const dir = join('content', 'open', h.folder), at = `${h.folder} ${h.kind} ${h.id}`, story = json(join(dir, 'story.json'));
    if (!story) { bad.push(`${at}: no such folder or story`); continue; }
    if (!h.why || !h.gap || !h.since) bad.push(`${at}: needs a gap, a why and a date`);
    const live = I[story.topic] || { questions: [], cards: [] }, all = [...((json(join(dir, 'questions.json')) || {}).questions || []), ...((json(join(dir, 'cards.json')) || {}).cards || [])];
    const rests = (x) => (x.rows || (x.options || []).flatMap(o => o.rows)).map(Number);
    if (h.kind === 'item') {
      if (!all.some(x => x.id === h.id)) bad.push(`${at}: no question or card has that id`);
      if ([...live.questions, ...live.cards].some(x => x.id === h.id)) bad.push(`${at}: still live`);
    } else if (h.kind === 'row') {
      if (S[story.topic] && S[story.topic].steps.some(s => (s.rows || []).includes(+h.id))) bad.push(`${at}: still in the live story`);
      for (const x of [...live.questions, ...live.cards]) if (rests(x).includes(+h.id)) bad.push(`${at}: ${x.id} still rests on it`);
    } else bad.push(`${at}: kind must be row or item`);
  }
  for (const m of must) { const story = json(join('content', 'open', m.folder, 'story.json')); if (!story || !m.missing) { bad.push(`must-know ${m.folder}: no such folder, or nothing named`); continue; } if (S[story.topic] && !(S[story.topic].must || []).includes(m.missing)) bad.push(`must-know ${m.folder}: "${m.missing}" does not show in the story`); }
  if (bad.length) { console.log('✗ audit holds:\n  ' + bad.join('\n  ')); process.exit(1); }
  console.log(`✓ audit holds: ${holds.length} held and off the site, ${must.length} missing must-knows named`);
})();
