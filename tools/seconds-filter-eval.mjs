// Experiment (12 Dec): can a small open model, run on the Actions runner, drop figure matches whose sentence is about
// something else, before the Gemini judge? Scores the 35 hypertension pairs the judge has already decided.
import { pairs } from './check-seconds.mjs';
import { readFileSync } from 'fs';
import { pipeline } from '@huggingface/transformers';
const dir = 'content/open/hypertension', ps = pairs(dir);
const v = new Map(readFileSync(dir + '/numbers-review.gemini.csv', 'utf8').trim().split('\n').slice(1).map(l => { const c = l.split(','); return [c[0] + '|' + c[1] + '|' + c[2], c[3]]; }));
const emb = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
const cos = async (a, b) => { const o = await emb([a, b], { pooling: 'mean', normalize: true }); const [x, y] = o.tolist(); return x.reduce((s, xi, i) => s + xi * y[i], 0); };
const nli = await pipeline('zero-shot-classification', 'Xenova/nli-deberta-v3-xsmall');
const rows = [];
for (const p of ps) { const verdict = v.get(p.row + '|' + p.figure + '|' + p.where) || '?';
  const c = await cos(p.statement, p.sentence);
  const z = await nli(p.sentence, [p.statement], { hypothesis_template: '{}', multi_label: true });
  rows.push({ verdict, cos: c, nli: z.scores[0], row: p.row, fig: p.figure }); }
rows.sort((a, b) => b.cos - a.cos);
for (const r of rows) console.log(`${r.verdict.padEnd(9)} cos ${r.cos.toFixed(3)} nli ${r.nli.toFixed(3)} row ${r.row} ${r.fig}`);
for (const k of ['cos', 'nli']) { const acc = rows.filter(r => r.verdict === 'accepted').map(r => r[k]), rej = rows.filter(r => r.verdict === 'rejected').map(r => r[k]);
  let wins = 0; for (const a of acc) for (const b of rej) wins += a > b ? 1 : a === b ? 0.5 : 0;
  const t = Math.min(...acc); console.log(`${k}: AUC ${(wins / (acc.length * rej.length)).toFixed(2)}; at the lowest accepted score (${t.toFixed(3)}) it would drop ${rej.filter(x => x < t).length} of ${rej.length} rejected`); }
