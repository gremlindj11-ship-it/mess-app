// Disagreement fix queue (content pipeline v3, improvement 5). A disputed item is not sent round again unchanged: it goes on this
// list with every checker's own note, so the writer fixes the wording (or the row, or drops it) first, and only then asks for a
// re-read. Lists, per topic: statement rows that consensus.csv leaves unresolved, and story lines, questions and cards that a
// reader currently disputes. Writes content/open/fix-queue.md.
//   node tools/fix-queue.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unread } from './check-record.mjs'; // an "incomplete" verdict is no reading yet
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { objs } from './rights.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OPEN = join(ROOT, 'content', 'open');
const one = (s, n = 220) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);
export function queue(open = OPEN) {
  const out = [];
  for (const t of readdirSync(open).sort()) {
    const D = join(open, t); if (!existsSync(join(D, 'statements.csv'))) continue;
    const rows = objs(readFileSync(join(D, 'statements.csv'), 'utf8')), items = [];
    const files = readdirSync(D), notesFor = (re, match) => files.filter(f => re.test(f)).flatMap(f => objs(readFileSync(join(D, f), 'utf8')).filter(match).map(r => `${f.split('.')[1]}: ${one(r.notes)}`));
    if (existsSync(join(D, 'consensus.csv'))) for (const c of objs(readFileSync(join(D, 'consensus.csv'), 'utf8')).filter(c => c.status === 'unresolved')) {
      const r = rows[Number(c.row) - 2]; if (!r) continue;
      items.push({ kind: 'statement', where: `row ${c.row}`, text: one([r.subject, r.relation, r.object].join(' ')), notes: notesFor(/^factcheck\./, x => x.row === c.row && !unread(x) && x.verdict !== 'confirmed') });
    }
    for (const f of files.filter(f => /^storycheck\./.test(f))) for (const r of objs(readFileSync(join(D, f), 'utf8')).filter(r => r.verdict && !unread(r) && r.verdict !== 'confirmed'))
      items.push({ kind: 'story line', where: f.split('.')[1], text: one(r.text), notes: [`${f.split('.')[1]}: ${one(r.notes)}`] });
    for (const [re, kind, file] of [[/^qcheck\./, 'question', 'questions.json'], [/^ccheck\./, 'card', 'cards.json']]) {
      const list = existsSync(join(D, file)) ? JSON.parse(readFileSync(join(D, file), 'utf8')) : null, all = Array.isArray(list) ? list : (list && (list.questions || list.cards)) || [];
      for (const f of files.filter(f => re.test(f))) for (const r of objs(readFileSync(join(D, f), 'utf8')).filter(r => r.verdict && !unread(r) && !/^(agreed|confirmed)$/.test(r.verdict))) {
        const it = all.find(x => x.id === r.id); if (!it) continue;              // an item since removed is not on the list
        items.push({ kind, where: r.id, text: one(it.front || it.stem || it.q || ''), notes: [`${f.split('.')[1]}: ${one(r.notes)}`] });
      }
    }
    if (items.length) out.push({ topic: t, items });
  }
  return out;
}
export function render(q) {
  const n = q.reduce((a, t) => a + t.items.length, 0), L = ['# Fix queue', '', `${n} items that a checker disputes or that are unresolved, in ${q.length} topics. Fix the wording first (see dispute-lessons.md), then ask for a re-read; a re-run of unchanged wording only spends quota. Made by \`node tools/fix-queue.mjs\`.`, ''];
  for (const t of q) { L.push(`## ${t.topic} (${t.items.length})`, ''); for (const i of t.items) L.push(`- **${i.kind}, ${i.where}**: ${i.text}`, ...i.notes.map(x => `  - ${x}`)); L.push(''); }
  return L.join('\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const q = queue(), f = join(OPEN, 'fix-queue.md'); writeFileSync(f, render(q));
  console.log(`✓ ${f}: ${q.reduce((a, t) => a + t.items.length, 0)} items in ${q.length} topics`);
}
