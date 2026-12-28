// Topic suggestions (12 Dec 2026, Sofia "All" + decision 4: an embedding model ranks Mess's real topics; the student taps; nothing files itself).
// Runs in GitHub Actions (the cloud container can't reach huggingface.co): .github/workflows/topic-vecs.yml.
// 1. Makes one meaning vector per Mess topic from its NAME, OTHER NAMES and AREA only (no guideline or clinical text).
// 2. Scores two small open models against word match on the dev set in tests/suggest/set/ (written and labelled on 8 Dec,
//    see knowledge/claude/filing-testset-plan.md; the fresh 300-item set is not ready yet, so this is a dev measure, not the pass mark).
// 3. Writes tests/suggest/out/report.json and one vectors file per model (int8, base64) for app/assets/.
import { pipeline, env } from '@huggingface/transformers';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import vm from 'node:vm';
const root = new URL('../../', import.meta.url).pathname;
const ctx = {}; vm.createContext(ctx); vm.runInContext(readFileSync(root + 'app/assets/topics.js', 'utf8') + ';this.TOPIC_RAW=TOPIC_RAW;this.topicsIn=topicsIn;', ctx);
const rows = ctx.TOPIC_RAW.trim().split('\n').map(l => l.split('|')).filter(r => r[0]);
const names = rows.map(r => r[0].trim());
const topicText = rows.map(([n, also, area]) => [n, also ? 'Also called ' + also.split(',').join(', ') : '', area ? 'Area: ' + area : ''].filter(Boolean).join('. '));
const set = [];
for (const f of ['histories', 'hard']) for (const x of JSON.parse(readFileSync(root + `tests/suggest/set/${f}.json`, 'utf8'))) set.push({ id: x.id, text: x.text, want: x.main ? [x.main] : [] });
for (const x of JSON.parse(readFileSync(root + 'tests/suggest/set/lectures.json', 'utf8'))) set.push({ id: x.id, text: (x.slides || []).map(s => typeof s === 'string' ? s : Object.values(s).join(' ')).join('\n'), want: x.topics || [] });
const MODELS = [['minilm', 'Xenova/all-MiniLM-L6-v2', ''], ['bge', 'Xenova/bge-small-en-v1.5', 'Represent this sentence for searching relevant passages: ']];
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
const report = { at: new Date().toISOString(), items: set.length, named: set.filter(x => x.want.length).length, topics: names.length, models: {} };
// word match baseline: the first names topicsIn finds
{ let t1 = 0, t3 = 0; for (const x of set) { if (!x.want.length) continue; const f = ctx.topicsIn(x.text); if (x.want.includes(f[0])) t1++; if (f.slice(0, 3).some(n => x.want.includes(n))) t3++; } report.wordMatch = { top1: t1, top3: t3 }; }
mkdirSync(root + 'tests/suggest/out', { recursive: true });
for (const [key, id, qpre] of MODELS) {
  const ex = await pipeline('feature-extraction', id, { dtype: 'q8' });
  const emb = async (t) => Array.from((await ex(t, { pooling: 'mean', normalize: true })).data);
  const tv = []; for (const t of topicText) tv.push(await emb(t));
  const res = [];
  for (const x of set) { const q = await emb(qpre + x.text.slice(0, 2000)); const sc = tv.map((v, i) => [names[i], dot(q, v)]).sort((a, b) => b[1] - a[1]); res.push({ id: x.id, want: x.want, top: sc.slice(0, 3).map(([n, s]) => [n, +s.toFixed(4)]) }); }
  const named = res.filter(r => r.want.length);
  // combined, as the app does it: word-match finds first, then the model fills up to 3; and the case the app is for: word match found nothing
  const comb = (r) => { const w = ctx.topicsIn(set.find(x => x.id === r.id).text).slice(0, 3); for (const [n] of r.top) if (w.length < 3 && !w.includes(n)) w.push(n); return w; };
  const combTop3 = named.filter(r => comb(r).some(n => r.want.includes(n))).length;
  const noWord = named.filter(r => !ctx.topicsIn(set.find(x => x.id === r.id).text).length), noWordTop3 = noWord.filter(r => r.top.some(([n]) => r.want.includes(n))).length;
  const top1 = named.filter(r => r.want.includes(r.top[0][0])).length, top3 = named.filter(r => r.top.some(([n]) => r.want.includes(n))).length;
  // "sure" only where the top score and the gap to #2 are both high; find the loosest cut-off with no wrong "sure" on named items,
  // and count unnamed items (the right answer is to ask) that would still look sure.
  const cuts = []; for (let s = 0.4; s <= 0.9; s += 0.02) for (let g = 0; g <= 0.12; g += 0.01) { const sure = (r) => r.top[0][1] >= s && r.top[0][1] - r.top[1][1] >= g; const wrong = named.filter(r => sure(r) && !r.want.includes(r.top[0][0])).length, ok = named.filter(r => sure(r) && r.want.includes(r.top[0][0])).length, askSure = res.filter(r => !r.want.length && sure(r)).length; cuts.push({ s: +s.toFixed(2), g: +g.toFixed(2), wrong, ok, askSure }); }
  const safe = cuts.filter(c => c.wrong === 0 && c.askSure === 0).sort((a, b) => b.ok - a.ok)[0] || null;
  report.models[key] = { id, top1, top3, combTop3, noWord: noWord.length, noWordTop3, safe, misses: named.filter(r => !r.top.some(([n]) => r.want.includes(n))).map(r => ({ id: r.id, want: r.want, top: r.top })) };
  const q8 = tv.map(v => Buffer.from(Int8Array.from(v.map(x => Math.max(-127, Math.min(127, Math.round(x * 127))))).buffer).toString('base64'));
  writeFileSync(root + `tests/suggest/out/topic-vecs-${key}.js`, `// Topic meaning vectors for suggestions only (${id}, int8, base64), made by tests/suggest/build-vecs.mjs from topic names, other names and areas.\nconst TOPIC_VEC_MODEL = '${id}', TOPIC_VEC_QPRE = ${JSON.stringify(qpre)};\nconst TOPIC_VECS = ${JSON.stringify(Object.fromEntries(names.map((n, i) => [n, q8[i]])))};\n`);
}
writeFileSync(root + 'tests/suggest/out/report.json', JSON.stringify(report, null, 1));
console.log(JSON.stringify({ wordMatch: report.wordMatch, models: Object.fromEntries(Object.entries(report.models).map(([k, v]) => [k, { top1: v.top1, top3: v.top3, combTop3: v.combTop3, noWord: v.noWord, noWordTop3: v.noWordTop3, safe: v.safe }])) }, null, 1));
