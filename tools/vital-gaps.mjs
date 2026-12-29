// Vital gaps (content rules B and check 1, 29 Dec 2026): in a LIVE topic, a checklist item on a test, a first treatment or an
// emergency that has no fully agreed statement ("partly" counts as missing) cannot sit quietly in a gaps list at the end.
// content/open/vital-gaps.csv names every such item with what was decided about it:
//   must-know   the hole is shown at the top of the story (the folder has a line in content/open/must-know.csv)
//   not vital   with a written reason in "why"
//   unsorted    nobody has decided yet; the count of these can only go down (tests/vital-gaps.test.js)
//   node tools/vital-gaps.mjs          lists items that are missing from the file, and lines that are no longer gaps
//   node tools/vital-gaps.mjs --add    adds the missing ones as "unsorted" and drops the lines that are no longer gaps
// On 28 Dec 2026 the pulmonary embolism story was live with no line on its scan, and hypertension with only part of its first
// drug (item 28): both were "partly" on the checklist and on no list a reader or a test could see.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { objs } from './rights.mjs';
import { storiesOf } from './help-lines.mjs';

export const VITAL = /investigat|management|treatment|emergenc|assessment|red flag|urgent|escalat|diagnos|crisis|getting help|testing|screening|procedure|surgery|monitoring/i;
const cell = (v) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
const read = (p) => existsSync(p) ? objs(readFileSync(p, 'utf8')) : [];
// the state of one checklist item, as tools/check-open.mjs works it out
export function stateOf(n, rows, con) {
  const agreed = (i) => (con[String(i + 2)] || {}).status === 'agreed';
  const of = (full) => rows.map((r, i) => ({ r, i })).filter(({ r }) => String(r.covers || '').split(/[;,\s]+/).filter(Boolean).some(x => x === String(n) + (full ? '' : 'p') || (!full && x === String(n))));
  const full = of(true), any = of(false);
  return full.some(x => agreed(x.i)) ? 'agreed' : any.some(x => agreed(x.i)) ? 'partly' : any.length ? 'written, not agreed' : 'nothing found';
}
// every vital checklist item of a live topic that has no fully agreed statement
export function gaps(root) {
  const open = join(root, 'content', 'open'), live = new Set(Object.keys(storiesOf(root))), out = [];
  for (const d of readdirSync(open).sort()) {
    const sj = join(open, d, 'story.json'); if (!existsSync(sj) || !live.has(JSON.parse(readFileSync(sj, 'utf8')).topic)) continue;
    const rows = read(join(open, d, 'statements.csv')), con = Object.fromEntries(read(join(open, d, 'consensus.csv')).map(r => [r.row, r]));
    for (const it of read(join(open, d, 'coverage.csv'))) { if (!VITAL.test(it.group)) continue; const state = stateOf(it.n, rows, con); if (state !== 'agreed') out.push({ folder: d, n: String(it.n), group: it.group, item: it.item, state }); }
  }
  return out;
}
export const key = (r) => `${r.folder}|${r.n}`;
// what is wrong with the list, given today's gaps and the must-know list
export function check(now, list, must) {
  const errs = [], have = new Map(list.map(r => [key(r), r])), open = new Set(now.map(key)), mustIn = new Set(must.map(r => r.folder));
  for (const g of now) if (!have.has(key(g))) errs.push(`${g.folder} item ${g.n} ("${g.item}", ${g.state}) has no fully agreed line and is not in content/open/vital-gaps.csv: run node tools/vital-gaps.mjs --add, then decide it`);
  for (const r of list) {
    if (!open.has(key(r))) { errs.push(`${r.folder} item ${r.n} is no longer a gap: run node tools/vital-gaps.mjs --add to drop it`); continue; }
    if (!['must-know', 'not vital', 'unsorted'].includes(r.decided)) errs.push(`${r.folder} item ${r.n}: "decided" must be must-know, not vital or unsorted`);
    if (r.decided === 'not vital' && String(r.why || '').trim().length < 12) errs.push(`${r.folder} item ${r.n} is marked not vital with no written reason`);
    if (r.decided === 'must-know' && !mustIn.has(r.folder)) errs.push(`${r.folder} item ${r.n} is marked must-know, but content/open/must-know.csv has no line for ${r.folder}`);
  }
  return errs;
}
const FILE = 'content/open/vital-gaps.csv';
export const write = (root, list) => writeFileSync(join(root, FILE), 'folder,n,item,decided,why,since\n' + list.sort((a, b) => a.folder < b.folder ? -1 : a.folder > b.folder ? 1 : a.n - b.n).map(r => [r.folder, r.n, r.item, r.decided, r.why || '', r.since].map(cell).join(',')).join('\n') + '\n');
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = process.cwd(), now = gaps(root), list = read(join(root, FILE)), have = new Set(list.map(key)), open = new Set(now.map(key));
  const add = now.filter(g => !have.has(key(g))), gone = list.filter(r => !open.has(key(r)));
  if (process.argv.includes('--add')) { write(root, [...list.filter(r => open.has(key(r))), ...add.map(g => ({ folder: g.folder, n: g.n, item: g.item, decided: 'unsorted', why: '', since: new Date().toISOString().slice(0, 10) }))]); console.log(`added ${add.length} as unsorted, dropped ${gone.length} that are no longer gaps`); }
  else { for (const g of add) console.log(`missing: ${g.folder} item ${g.n} (${g.state}): ${g.item}`); for (const r of gone) console.log(`no longer a gap: ${r.folder} item ${r.n}`); console.log(`${now.length} vital gaps in live topics; ${list.filter(r => r.decided === 'unsorted').length} unsorted`); }
}
