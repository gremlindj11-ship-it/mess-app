// Cross-topic consistency (content pipeline v3, improvement 3: one fact, one home). Two agreed rows in different topics that talk
// about the same thing should not give it different figures. This finds pairs of statement rows (every content/open/*/statements.csv,
// agreed or still held: most figures are held until a second source is found, and a clash is worth seeing before then) that share
// most of their content words and a unit, but give a different figure for it, and writes content/open/consistency.md for a
// person or a checker to look at. Usually one is about a different group or setting (then both can stand, and the rows should
// say so); sometimes one is out of date or wrong. No model reads anything here.
//   node tools/consistency.mjs [--min 0.5]
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { objs } from './rights.mjs';
import { figures, tokens, kindOf } from './check-numbers.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const unit = (raw) => String(raw).replace(/^[\d.,\s\-–to]+/i, '').trim().toLowerCase() || 'bare';
// Same thing: share at least `min` of the smaller row's content words (and 4 at least), and a figure of the same unit and kind
export function clashes(evidence, { min = 0.5 } = {}) {
  const all = []; for (const [topic, rows] of Object.entries(evidence)) for (const r of rows) { const figs = figures(r.text); if (!figs.length) continue; all.push({ topic, id: r.id, text: r.text, words: tokens(r.text), figs: figs.map(f => ({ raw: f.raw, unit: unit(f.raw), kind: kindOf(f, r.text) })) }); }
  const out = [];
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j]; if (a.topic === b.topic) continue;
    const shared = [...a.words].filter(w => b.words.has(w)).length, small = Math.min(a.words.size, b.words.size); if (shared < 4 || shared / small < min) continue;
    for (const fa of a.figs) for (const fb of b.figs) if (fa.unit === fb.unit && fa.kind === fb.kind && fa.unit !== 'bare' && fa.raw !== fb.raw && !a.figs.some(x => x.raw === fb.raw) && !b.figs.some(x => x.raw === fa.raw)) {
      out.push({ a, b, fa: fa.raw, fb: fb.raw, overlap: shared / small }); }
  }
  const seen = new Set(); return out.filter(c => { const k = c.a.id + c.b.id; if (seen.has(k)) return false; seen.add(k); return true; }).sort((x, y) => y.overlap - x.overlap);
}
export function render(cs) {
  return ['# Cross-topic consistency', '', `${cs.length} pairs of statement rows in different topics that talk about the same thing with a different figure. Each needs a look: if they are about different groups or settings, both rows should name theirs; if one is wrong or out of date, fix it. Made by \`node tools/consistency.mjs\`.`, '',
    ...cs.flatMap(c => [`- **${c.fa}** vs **${c.fb}** (${Math.round(c.overlap * 100)}% shared words)`, `  - ${c.a.id}: ${c.a.text}`, `  - ${c.b.id}: ${c.b.text}`]), ''].join('\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const OPEN = join(ROOT, 'content', 'open'), byTopic = {};
  for (const t of readdirSync(OPEN)) { const f = join(OPEN, t, 'statements.csv'); if (existsSync(f)) byTopic[t] = objs(readFileSync(f, 'utf8')).map((r, i) => ({ id: `${t} row ${i + 2}`, text: [r.subject, r.relation, r.object].join(' ').replace(/\s+/g, ' ').trim() })); }
  const min = Number(process.argv.includes('--min') ? process.argv[process.argv.indexOf('--min') + 1] : 0.5), cs = clashes(byTopic, { min });
  writeFileSync(join(ROOT, 'content', 'open', 'consistency.md'), render(cs)); console.log(`✓ content/open/consistency.md: ${cs.length} pairs to look at`);
}
