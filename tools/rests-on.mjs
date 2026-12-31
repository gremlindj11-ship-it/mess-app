// Links pipeline L7 (claude/links-pipeline.md v2), the editor's list: for every statement row, everything that rests on it.
//   node tools/rests-on.mjs [folder]        writes content/open/rests-on.csv (or into the folder given, for the test)
//   node tools/rests-on.mjs --row <topic folder> <row>   prints what rests on one row, for an editor about to reword it
// What rests on a row: links in content/open/links.csv, story points, tables, flows, predict and explain in story.json,
// question options in questions.json, cards in cards.json, and the row's own state (agreed in evidence.js, held in numbers.csv).
// When a row is reworded, disputed or withdrawn, everything listed against it drops out until it is checked again:
// links by their stamp (which carries the row's stamp), and stories, questions and cards because their builders take agreed
// rows only. This list is how an editor sees that before making the change.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { objs, stamp } from './rights.mjs';
import { heldRows } from './audit-holds.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OPEN = join(ROOT, 'content', 'open');
const args = process.argv.slice(2), ROWQ = args.includes('--row') ? args.slice(args.indexOf('--row') + 1, args.indexOf('--row') + 3) : null;
const OUT = !ROWQ && args[0] && !args[0].startsWith('--') ? args[0] : OPEN;
const read = (f) => existsSync(f) ? objs(readFileSync(f, 'utf8')) : [];
const json = (f) => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
const E = {}; vm.runInNewContext(readFileSync(join(ROOT, 'app/assets/evidence.js'), 'utf8') + ';this.E=EVIDENCE', E);
const live = new Set(Object.values(E.E).flat().map(x => x.id));
const idOf = (s) => 'open-' + createHash('sha256').update([s.topic, s.step, s.subject, s.relation, s.object, s.source_id, s.source_at].join('\u001f')).digest('hex').slice(0, 16);

const out = [];
const add = (folder, row, thing, id, status) => out.push({ folder, row: Number(row), thing, id, status });
const folders = readdirSync(OPEN, { withFileTypes: true }).filter(e => e.isDirectory() && existsSync(join(OPEN, e.name, 'statements.csv'))).map(e => e.name).sort();
const rowInfo = {};
for (const f of folders) {
  const held = new Set(read(join(OPEN, f, 'numbers.csv')).filter(r => r.result === 'held').map(r => Number(r.row)).concat(heldRows(f)));
  read(join(OPEN, f, 'statements.csv')).forEach((s, i) => { rowInfo[f + '|' + (i + 2)] = { stamp: stamp(s), state: held.has(i + 2) ? 'held (numbers)' : live.has(idOf(s)) ? 'agreed, in the app' : 'not agreed' }; });
  const st = json(join(OPEN, f, 'story.json'));
  if (st) {
    for (const r of st.idea_rows || []) add(f, r, 'story', 'the one idea', 'story');
    (st.steps || []).forEach((step, k) => {
      for (const p of [...(step.pts || []), ...(step.more || [])]) add(f, p.row, 'story', `step ${k + 1} "${step.h}"`, 'story');
      for (const r of (step.table || {}).claims || []) add(f, r, 'story', `step ${k + 1} table`, 'story');
      for (const r of (step.flow || {}).claims || []) add(f, r, 'story', `step ${k + 1} flow`, 'story');
    });
    for (const part of ['predict', 'explain', 'explain2']) for (const r of (st[part] || {}).rows || []) add(f, r, 'story', part, 'story');
  }
  for (const q of (json(join(OPEN, f, 'questions.json')) || {}).questions || []) for (const o of q.options || []) for (const r of o.rows || []) add(f, r, 'question', q.id, 'question');
  for (const c of (json(join(OPEN, f, 'cards.json')) || {}).cards || []) for (const r of c.rows || []) add(f, r, 'card', c.id, 'card');
}
for (const l of read(join(OPEN, 'links.csv'))) add(l.folder, l.row, 'link', `${l.id} ${l.from_topic} → ${l.to_topic}`, l.status);
const seen = new Set(), rows = out.filter(o => { const k = [o.folder, o.row, o.thing, o.id].join('|'); if (seen.has(k)) return false; seen.add(k); return true; })
  .map(o => ({ ...o, row_state: (rowInfo[o.folder + '|' + o.row] || {}).state || 'no such row', row_stamp: (rowInfo[o.folder + '|' + o.row] || {}).stamp || '' }))
  .sort((a, b) => a.folder.localeCompare(b.folder) || a.row - b.row || a.thing.localeCompare(b.thing) || a.id.localeCompare(b.id));
const COLS = ['folder', 'row', 'row_state', 'row_stamp', 'thing', 'id', 'status'];
const q = (s) => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
if (ROWQ) {
  const [f, r] = ROWQ, mine = rows.filter(o => o.folder === f && o.row === Number(r));
  console.log(`${f} row ${r} (${(rowInfo[f + '|' + r] || {}).state || 'no such row'}): ${mine.length ? '' : 'nothing rests on it'}`);
  mine.forEach(o => console.log(`  ${o.thing}: ${o.id}${o.thing === 'link' ? ` (${o.status})` : ''}`));
  if (mine.length) console.log('  Rewording or withdrawing it drops all of these until they are checked again.');
  process.exit(0);
}
writeFileSync(join(OUT, 'rests-on.csv'), [COLS.join(','), ...rows.map(o => COLS.map(c => q(o[c] ?? '')).join(','))].join('\n') + '\n');
const count = (t) => rows.filter(o => o.thing === t).length;
console.log(`✓ rests-on.csv: ${new Set(rows.map(o => o.folder + o.row)).size} rows carry something (${count('link')} links, ${count('story')} story places, ${count('question')} question options, ${count('card')} cards)`);
