#!/usr/bin/env node
// Weekly third-model audit (Sofia, 15 Dec 2026; knowledge/claude/free-ai-models.md section 7, item 3).
// Picks a random sample of AGREED rows, a few topics at a time, for readers outside the checker pool (DeepSeek on SambaNova,
// Cohere Command A) to re-read with `ai-factcheck.mjs --audit`. Their verdicts go to audit.<name>.csv, which no gate reads:
// a dispute there is a lead for a person to look at, never an automatic change. Planted faults go in every run as usual.
//   node tools/audit-sample.mjs [--topics 3] [--rows 8] [--seed 2026-51]   prints one "content/open/<topic> <rows>" per line
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
const args = process.argv.slice(2), opt = (k, d) => args.includes(k) ? args[args.indexOf(k) + 1] : d;
const T = +opt('--topics', 3), R = +opt('--rows', 8);
// A week number as the default seed, so a re-run in the same week picks the same sample.
const seed = opt('--seed', (() => { const d = new Date(), y = d.getUTCFullYear(), w = Math.ceil(((d - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7); return `${y}-${w}`; })());
const h = (s) => createHash('sha256').update(seed + '|' + s).digest('hex');
const root = 'content/open', agreedRows = (t) => { const f = join(root, t, 'consensus.csv'); if (!existsSync(f)) return [];
  return readFileSync(f, 'utf8').split('\n').slice(1).map(l => l.split(',')).filter(x => x[1] === 'agreed').map(x => +x[0]); };
const topics = readdirSync(root).filter(t => agreedRows(t).length >= R).sort((a, b) => h(a) < h(b) ? -1 : 1).slice(0, T);
for (const t of topics) console.log(`${root}/${t} ${agreedRows(t).sort((a, b) => h(t + a) < h(t + b) ? -1 : 1).slice(0, R).sort((a, b) => a - b).join(',')}`);
