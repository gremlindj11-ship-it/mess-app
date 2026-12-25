// The checker case study (Sofia, 15 Dec 2026): an open, running record of how each AI model family does as an independent
// checker in Mess, for anyone to read on mess-app. It joins two things Mess already keeps:
//   - planted faults and tokens, run by run, from content/open/checker-scorecard.csv (tools/scorecard.mjs reads the Action logs)
//   - every verdict each family has written in content/open/<topic>/ (claims, story wording, questions, cards, second sources)
// and writes, beside the scorecard:
//   content/open/checker-study.csv            per kind and family: planted caught / planted, items read, agreed, disputed,
//                                             tokens per item read
//   content/open/checker-study-agreement.csv  per kind and pair of families: items both read as they stand, same verdict, split
//   content/open/checker-study-disputes.csv   every dispute: kind, topic, item, family, verdict, the family's own reason
//   content/open/checker-study.md             the readable summary
// Only open-source topics (content/open) are read. Claude writes the content, so it is never in this study as a checker.
//   node tools/case-study.mjs [content/open]
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unread } from './check-record.mjs'; // an "incomplete" verdict is no reading yet
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { objs } from './rights.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const cq = (s) => /[",\n]/.test(String(s ?? '')) ? '"' + String(s ?? '').replace(/"/g, '""') + '"' : String(s ?? '');
const csvOut = (cols, rows) => cols.join(',') + '\n' + rows.map(r => cols.map(c => cq(r[c])).join(',')).join('\n') + (rows.length ? '\n' : '');
const YES = /^(confirmed|agreed|accepted)$/i;

// Which files hold which kind of verdict, and what makes two families' verdicts about the SAME thing as it stands.
export const KINDS = [
  { kind: 'claims', re: /^factcheck\.([a-z0-9-]+)\.csv$/, key: (r) => `${r.row}|${r.stamp || ''}` },
  { kind: 'story wording', re: /^storycheck\.([a-z0-9-]+)\.csv$/, key: (r) => r.text || r.row },
  { kind: 'questions', re: /^qcheck\.([a-z0-9-]+)\.csv$/, key: (r) => `${r.id}|${r.stamp}` },
  { kind: 'cards', re: /^ccheck\.([a-z0-9-]+)\.csv$/, key: (r) => `${r.id}|${r.stamp}` },
  { kind: 'second sources', re: /^numbers-review\.([a-z0-9-]+)\.csv$/, key: (r) => `${r.row}|${r.figure}|${r.where}|${r.stamp || ''}` },
];
// The Action's task names in the scorecard, mapped to the same kinds
const TASK = { claims: 'claims', story: 'story wording', questions: 'questions', cards: 'cards', seconds: 'second sources' };
// A model name or provider → its family, so Flash and Pro count as Gemini, Llama on Groq or Cloudflare as Llama, and so on
export const family = (s) => { s = String(s || '').toLowerCase();
  for (const [f, re] of [['gemini', /gemini/], ['qwen', /qwen/], ['kimi', /kimi|moonshot/], ['glm', /glm|zai|z\.ai/], ['llama', /llama/], ['mistral', /mistral|magistral/], ['nemotron', /nemotron|nvidia/], ['deepseek', /deepseek|sambanova/], ['cohere', /cohere|command/], ['gpt', /gpt|openai|azure/]]) if (re.test(s)) return f;
  return s || 'unknown'; };

export function collect(base) {
  const reads = [];   // { kind, topic, fam, key, item, verdict, notes }
  for (const t of readdirSync(base).sort()) { const dir = join(base, t); if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir)) for (const k of KINDS) { const m = k.re.exec(f); if (!m || m[1] === 'filter') continue; /* the NLI pre-filter is a script, not a checker */ const fam = family(m[1]);
      let rows; try { rows = objs(readFileSync(join(dir, f), 'utf8')); } catch { continue; }
      for (const r of rows) if (r.verdict && !unread(r)) reads.push({ kind: k.kind, topic: t, fam, key: k.key(r), item: r.id || (r.row ? `row ${r.row}` : '') + (r.figure ? ` ${r.figure}` : ''), verdict: r.verdict.toLowerCase(), notes: r.notes || '' }); } }
  return reads;
}

export function study(reads, scoreLines) {
  const fams = {}, pairs = {};
  const F = (kind, fam) => fams[`${kind}|${fam}`] ||= { kind, family: fam, planted: 0, caught: 0, runs: 0, read: 0, agreed: 0, disputed: 0, tokens: 0, tokItems: 0 };
  for (const r of reads) { const b = F(r.kind, r.fam); b.read++; YES.test(r.verdict) ? b.agreed++ : b.disputed++; }
  for (const l of scoreLines) { const kind = TASK[l.task]; if (!kind) continue; const b = F(kind, family(l.model || l.provider));
    if (l.plants) { b.runs++; b.planted += +l.plants; b.caught += +l.plants - +l.missed; }
    const tok = (+l.tokens_in || 0) + (+l.tokens_out || 0) + (+l.thinking || 0); if (tok && +l.items) { b.tokens += tok; b.tokItems += +l.items; } }
  // Agreement: two families' verdicts on the same item as it stands (same stamp or same wording)
  const by = new Map(); for (const r of reads) { const k = `${r.kind}|${r.topic}|${r.key}`; if (!by.has(k)) by.set(k, new Map()); by.get(k).set(r.fam, YES.test(r.verdict)); }
  for (const [k, m] of by) { const kind = k.split('|')[0], fs = [...m.keys()].sort();
    for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) { const p = pairs[`${kind}|${fs[i]}|${fs[j]}`] ||= { kind, a: fs[i], b: fs[j], both: 0, same: 0, a_only_yes: 0, b_only_yes: 0 };
      p.both++; const x = m.get(fs[i]), y = m.get(fs[j]); if (x === y) p.same++; else if (x) p.a_only_yes++; else p.b_only_yes++; } }
  const pct = (a, b) => b ? Math.round(100 * a / b) + '%' : '';
  const famRows = Object.values(fams).filter(b => (b.read || b.planted) && !['unknown', 'its'].includes(b.family)).sort((a, b) => a.kind.localeCompare(b.kind) || b.read - a.read).map(b => ({ ...b, caught_rate: pct(b.caught, b.planted), agreed_rate: pct(b.agreed, b.read), tokens_per_item: b.tokItems ? Math.round(b.tokens / b.tokItems) : '' }));
  const pairRows = Object.values(pairs).filter(p => p.both).sort((a, b) => a.kind.localeCompare(b.kind) || b.both - a.both).map(p => ({ ...p, agreement: pct(p.same, p.both) }));
  const disputes = reads.filter(r => !YES.test(r.verdict)).map(r => ({ kind: r.kind, topic: r.topic, item: r.item, family: r.fam, verdict: r.verdict, reason: r.notes }));
  return { famRows, pairRows, disputes };
}

export function render({ famRows, pairRows, disputes }, runs) {
  return ['# How AI model families do as independent checkers in Mess', '',
    'Mess (messmed.co.uk) is a free study site for medical students. Claude writes every statement, story, question and card from an exact quote in an open source; nothing goes live until two checkers from two other model families have read it as it stands and agreed, and each checker run has planted faults mixed in that it must catch. This file is made from those reads by `node tools/case-study.mjs` and grows as Mess does. Raw data: checker-study.csv, checker-study-agreement.csv, checker-study-disputes.csv and checker-scorecard.csv (run by run).', '',
    `From ${runs} checker runs and ${famRows.reduce((s, b) => s + b.read, 0)} verdicts.`, '',
    '## Per family', '', '| kind | family | planted caught | runs | items read | agreed | disputed | tokens per item |', '|---|---|---|---|---|---|---|---|',
    ...famRows.map(b => `| ${b.kind} | ${b.family} | ${b.planted ? `${b.caught} of ${b.planted} (${b.caught_rate})` : '-'} | ${b.runs || '-'} | ${b.read} | ${b.agreed} (${b.agreed_rate || '-'}) | ${b.disputed} | ${b.tokens_per_item || '-'} |`), '',
    '## Agreement between families', '', 'Items both families read in the same wording. "Only A said yes" counts items A agreed and B disputed.', '',
    '| kind | A | B | both read | same verdict | only A said yes | only B said yes |', '|---|---|---|---|---|---|---|',
    ...pairRows.map(p => `| ${p.kind} | ${p.a} | ${p.b} | ${p.both} | ${p.same} (${p.agreement}) | ${p.a_only_yes} | ${p.b_only_yes} |`), '',
    `## Disputes`, '', `${disputes.length} disputes, each with the checker's own reason, are in checker-study-disputes.csv.`, ''].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = process.argv[2] || join(ROOT, 'content', 'open'), sc = join(base, 'checker-scorecard.csv');
  const lines = existsSync(sc) ? objs(readFileSync(sc, 'utf8')) : [], s = study(collect(base), lines);
  writeFileSync(join(base, 'checker-study.csv'), csvOut(['kind', 'family', 'planted', 'caught', 'caught_rate', 'runs', 'read', 'agreed', 'disputed', 'agreed_rate', 'tokens_per_item'], s.famRows));
  writeFileSync(join(base, 'checker-study-agreement.csv'), csvOut(['kind', 'a', 'b', 'both', 'same', 'agreement', 'a_only_yes', 'b_only_yes'], s.pairRows));
  writeFileSync(join(base, 'checker-study-disputes.csv'), csvOut(['kind', 'topic', 'item', 'family', 'verdict', 'reason'], s.disputes));
  writeFileSync(join(base, 'checker-study.md'), render(s, new Set(lines.filter(l => l.task).map(l => l.run)).size));
  console.log(`✓ ${s.famRows.length} kind/family lines, ${s.pairRows.length} pairs, ${s.disputes.length} disputes → ${join(base, 'checker-study.md')}`);
}
