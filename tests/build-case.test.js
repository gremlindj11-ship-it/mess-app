// Bedside case cards (tools/build-case.mjs): app/assets/cases.js must be up to date; every quote in a shipped card is
// a whole saved quote of an agreed row the line names; a card with a disputed line, an unagreed row, a number its rows
// don't have, or only one checker family is not playable. No browser and no network.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, cpSync, readFileSync, writeFileSync, readdirSync, existsSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const root = join(__dirname, '..'), errs = [], E = (m) => errs.push(m);
const csv = (t) => { const rows = []; let row = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const run = (...a) => spawnSync(process.execPath, [join(root, 'tools/build-case.mjs'), ...a], { cwd: root, encoding: 'utf8' });

// 1. the app copy is up to date
const chk = run('--check'); if (chk.status !== 0) E('app/assets/cases.js is out of date or build-case failed: ' + chk.stdout + chk.stderr);

// 2. every shipped card: checked, and each quote is the saved quote of an agreed row it names
const CASES = new Function(readFileSync(join(root, 'app/assets/cases.js'), 'utf8') + ';return CASES')();
for (const c of CASES) { const dir = join(root, 'content/open/cases', c.id);
  if (c.status !== 'checked') E(c.id + ': shipped but not checked');
  if (!existsSync(join(dir, 'statements.csv'))) { E(c.id + ': no statements.csv'); continue; }
  const st = objs(join(dir, 'statements.csv')), cons = new Map(objs(join(dir, 'consensus.csv')).map(r => [Number(r.row), r.status]));
  const lines = [...c.ask, ...c.exam, ...c.tests, { id: 'obs', q: c.obs.q, row: c.obs.row }];
  for (const l of lines) { const rows = String(l.row || '').split(' ').filter(Boolean).map(r => Number(r.split('#')[1]));
    if (!rows.length) { E(`${c.id} ${l.id}: no row`); continue; }
    const want = rows.map(r => (st[r - 2] || {}).source_quote).join(' … ');
    if (!l.q || l.q !== want) E(`${c.id} ${l.id}: its quote is not the saved quote of rows ${rows.join(', ')}`);
    for (const r of rows) if (cons.get(r) !== 'agreed') E(`${c.id} ${l.id}: row ${r} is not agreed`); }
  for (const q of c.real.q) if (!st.some(s => s.source_quote === q)) E(c.id + ': a real-case quote is not a saved quote');
  if (!c.source || !/CC BY/.test(c.source.licence || '') || !/GTAgentClinic/.test(c.source.via || '')) E(c.id + ': the credit is missing'); }

// 3. a card that is not fully agreed is not playable
const ids = readdirSync(join(root, 'content/open/cases')).filter(d => existsSync(join(root, 'content/open/cases', d, 'card.json')));
if (ids.length) { const id = ids[0], src = join(root, 'content/open/cases', id);
  const tryCase = (name, change, must = /not playable yet/) => { const tmp = mkdtempSync(join(tmpdir(), 'mess-case-')), dir = join(tmp, id); cpSync(src, dir, { recursive: true }); { const c = join(dir, 'card.json'), j = JSON.parse(readFileSync(c, 'utf8')); delete j.hold; writeFileSync(c, JSON.stringify(j)); } /* a held card says "not playable yet" whatever else is wrong */ change(dir);
    const o = run(dir, '--check'); rmSync(tmp, { recursive: true, force: true }); if (!/not playable yet/.test(o.stdout) || !must.test(o.stdout)) E(`${name}: still playable, or not for that reason`); };
  tryCase('a held case', (d) => { const p = join(d, 'card.json'), j = JSON.parse(readFileSync(p, 'utf8')); j.hold = 'why'; writeFileSync(p, JSON.stringify(j)); }, /held: why/);
  tryCase('a disputed line', (d) => { const f = readdirSync(d).find(x => /^storycheck\./.test(x)), p = join(d, f), said = JSON.parse(readFileSync(join(d, 'card.json'), 'utf8')).real.text.replace(/"/g, '""'); /* a line the card has now: the file keeps old wordings too */
    writeFileSync(p, readFileSync(p, 'utf8').split('\n').map(l => l.includes(said) ? l.replace('confirmed', 'disputed') : l).join('\n')); }, / disputes: /);
  tryCase('an unagreed row', (d) => { const p = join(d, 'consensus.csv'); writeFileSync(p, readFileSync(p, 'utf8').replace(/\n(\d+),agreed/, '\n$1,unresolved')); });
  tryCase('one checker family', (d) => { const f = readdirSync(d).filter(x => /^storycheck\./.test(x)); rmSync(join(d, f[0])); }, /need two checker families/);
  tryCase('a number the rows do not have', (d) => { const p = join(d, 'card.json'), j = JSON.parse(readFileSync(p, 'utf8')); j.ask[0].note += ' 9 out of 10.'; writeFileSync(p, JSON.stringify(j)); }, /the number 9 is not in its rows/);
  // B1 and B5: the right next step rests on agreed rows of its topic, and there are at least three to choose from
  const card = (d, f) => { const p = join(d, 'card.json'), j = JSON.parse(readFileSync(p, 'utf8')); f(j); writeFileSync(p, JSON.stringify(j)); };
  tryCase('a next step with no topic row', (d) => card(d, j => { delete j.dispo.topic; }), /"dispo" needs "topic"/);
  tryCase('a next step on a row that is not there', (d) => card(d, j => { j.dispo.topic = { folder: 'addisons-disease', rows: [999] }; }), /row 999 is not an agreed row/);
  tryCase('two next steps', (d) => card(d, j => { j.dispo.options = j.dispo.options.slice(0, 2); }), /at least three next steps/);
  tryCase('two next steps with one id', (d) => card(d, j => { j.dispo.options.push({ ...j.dispo.options.find(x => x.id === j.dispo.right), label: 'Nobody read this' }); }), /its own id/);
  tryCase('a next step resting on a case', (d) => card(d, j => { j.dispo.topic = { folder: 'cases/' + id, rows: [2] }; }), /"dispo" needs "topic"/);
  const hold = readFileSync(join(root, 'content/open/audit-holds.csv'), 'utf8').split('\n').map(l => l.split(',')).find(l => l[1] === 'row' && existsSync(join(root, 'content/open', l[0], 'consensus.csv')) && objs(join(root, 'content/open', l[0], 'consensus.csv')).some(c => c.row === l[2] && c.status === 'agreed'));
  if (hold) tryCase('a next step on a row held by hand', (d) => card(d, j => { j.dispo.topic = { folder: hold[0], rows: [Number(hold[2])] }; }), /is not an agreed row that can show/);
  // the topic facts are in the text a checker reads, so changing them asks for a new read
  const f = join(tmpdir(), `mess-case-items-${process.pid}.json`); run(join('content/open/cases', id), '--check', '--items', f);
  const line = JSON.parse(readFileSync(f, 'utf8')).items.find(x => /^why the right next step/.test(x.kind)); rmSync(f, { force: true });
  if (!line || !/It rests on: \S/.test(line.summary)) E('the topic facts are not in the line the checkers read'); }

if (errs.length) { console.log('✗ build-case\n  ' + errs.join('\n  ')); process.exit(1); }
console.log(`✓ build-case: ${CASES.length} checked case card(s), every quote saved and agreed; unagreed cards are not played`);
