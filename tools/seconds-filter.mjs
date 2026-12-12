// A pre-filter in front of the second-source judge (Sofia 12 Dec 2026: "All" = yes to a small free open model as a filter only).
// A small open natural-language-inference model (cross-encoder/nli-deberta-v3-xsmall, Apache 2.0, in its Xenova ONNX copy; run on the Actions runner, no key) scores how
// far each figure pair's source sentence supports the note's statement. Pairs that score very low are marked "rejected" in
// numbers-review.filter.csv, so the judge is not asked about them and their rows stay held, exactly as a judge rejection would
// leave them. The filter can only reject: it is never a checker seat (tools/checkers.mjs), so it can never accept a pair or
// release a figure. Gemini and Qwen still decide every pair it lets through.
//
// Threshold: on the 35 hypertension pairs the Gemini judge decided on 12 Dec, the lowest score of a pair it accepted was 0.209;
// 16 of the 26 it rejected scored below 0.15 and no accepted pair did. 35 pairs is a small sample, so the cut-off sits below
// every accepted pair, and every rejection names its score so it can be audited.
//
//   node tools/seconds-filter.mjs content/open/<topic> [more folders]   needs @huggingface/transformers (the workflow installs it)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { objs } from './rights.mjs';

export const THRESHOLD = 0.15, MODEL = 'Xenova/nli-deberta-v3-xsmall', NAME = 'filter';
const key = (r) => `${r.row}|${r.figure}|${r.where}`;
const cq = (s) => /[",\n]/.test(String(s ?? '')) ? '"' + String(s ?? '').replace(/"/g, '""') + '"' : String(s ?? '');
const C = ['row', 'figure', 'where', 'verdict', 'stamp', 'notes'];

// score(sentence, statement) → 0..1. Returns what it marked. Pairs it does not reject are left for the judge (nothing written).
export async function filterTopic(dir, score, { pairs, judged }) {
  const f = join(dir, `numbers-review.${NAME}.csv`), keep = new Map((existsSync(f) ? objs(readFileSync(f, 'utf8')) : []).map(r => [key(r), r]));
  const ps = pairs(dir), now = new Set(ps.map(key)); let dropped = 0, passed = 0, scored = 0;
  for (const k of [...keep.keys()]) if (!now.has(k)) keep.delete(k);                          // pairs that no longer exist
  for (const p of ps) {
    const old = keep.get(key(p)); if (old && old.stamp === p.stamp) continue;                  // already scored as it stands
    const j = judged(dir, p); if (j.acc.length || j.rej.some(n => n !== NAME)) continue;       // a judge has already read it as it stands
    const s = await score(p.sentence, p.statement); scored++;
    if (s < THRESHOLD) { keep.set(key(p), { row: p.row, figure: p.figure, where: p.where, verdict: 'rejected', stamp: p.stamp, notes: `filter (${MODEL}): support score ${s.toFixed(3)}, below ${THRESHOLD}; not sent to the judge` }); dropped++; }
    else { keep.delete(key(p)); passed++; }
  }
  if (keep.size || existsSync(f)) writeFileSync(f, C.join(',') + '\n' + [...keep.values()].map(r => C.map(c => cq(r[c])).join(',')).join('\n') + '\n');
  return { scored, dropped, passed, total: ps.length };
}

// The model is checked before it is trusted: a sentence must strongly support itself, and a flipped figure must score lower.
export async function selfTest(score) {
  const a = 'About 1 in 3 adults in the UK has high blood pressure.';
  const same = await score(a, a), other = await score('About 1 in 30 children in the UK has asthma.', a);
  return same > 0.8 && other < same ? '' : `self-test failed (same ${same.toFixed(3)}, other ${other.toFixed(3)})`;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const dirs = process.argv.slice(2).filter(d => existsSync(join(d, 'statements.csv')));
  if (!dirs.length) { console.log('Usage: node tools/seconds-filter.mjs content/open/<topic> [more]'); process.exit(1); }
  const { pairs, judged, consensus } = await import('./check-seconds.mjs');
  let pipeline; try { ({ pipeline } = await import('@huggingface/transformers')); } catch { console.log('… filter skipped: @huggingface/transformers is not installed; the judge reads every pair'); process.exit(0); }
  const nli = await pipeline('zero-shot-classification', MODEL);
  const score = async (premise, hypothesis) => (await nli(premise, [hypothesis], { hypothesis_template: '{}', multi_label: true })).scores[0];
  const bad = await selfTest(score); if (bad) { console.log(`… filter skipped: ${bad}; the judge reads every pair`); process.exit(0); }
  for (const d of dirs) { const r = await filterTopic(d, score, { pairs, judged }); consensus(d); console.log(`✓ ${d}: filter scored ${r.scored} of ${r.total} pairs; ${r.dropped} below ${THRESHOLD} marked rejected (not sent to the judge), ${r.passed} go to the judge`); }
}
