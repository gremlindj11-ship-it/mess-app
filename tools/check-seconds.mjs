// The second-source judge (content pipeline v3, step 1c). check-numbers finds sentences in other saved sources that carry a
// held row's figure; some only count once a reader accepts them (a near match, a Wikipedia match, a dose, threshold or time
// window). This makes those pairs into a packet for a checker, with planted false pairs mixed in, and marks the answers.
// A pair is accepted in numbers-review.csv only when its readers fill BOTH checker seats (tools/checkers.mjs); one rejection
// from any reader rejects it. The writer of the topic's rows never fills a seat. A reader that accepts a planted pair is not
// saved at all.
//
//   node tools/check-seconds.mjs <folder>                                    list the pairs waiting and who has judged them
//   node tools/check-seconds.mjs <folder> --packet <file>                    a packet for a checker (planted pairs not marked)
//   node tools/check-seconds.mjs <folder> --packet <file> --answers <file> --name gemini   marks it, writes numbers-review.<name>.csv
//   node tools/check-seconds.mjs --audit                                     accepted lines in numbers-review.csv with no two-seat backing
// Run by a model through ai-factcheck: node tools/ai-factcheck.mjs <folder> --provider gemini --seconds
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkTopic, figures } from './check-numbers.mjs';
import { byId, maySave, maySecond, objs, allowSend } from './rights.mjs';
import { ON, say, verdictOf, clean, isFull, unread, recordByHand } from './check-record.mjs'; // saves every check in full when CHECK_RECORDS is on
import { seat } from './checkers.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), SRC = join(ROOT, 'content', 'open-sources'), OPEN = join(ROOT, 'content', 'open');
const sha = (s) => createHash('sha256').update(String(s)).digest('hex');
const cq = (s) => /[",\n]/.test(String(s ?? '')) ? '"' + String(s ?? '').replace(/"/g, '""') + '"' : String(s ?? '');
const key = (r) => `${r.row}|${r.figure}|${r.where}`;
export const CHECKS = ['same_figure', 'same_thing', 'supports'];
export const PROMPT = `You are checking whether a sentence from a second source backs up a figure in a medical revision note. You did not write either. Work only from the text given here, never from memory.
Each item has: statement (the note's sentence), figure (the number being checked), source (where the sentence comes from) and source_sentence.
Answer "yes" or "no" for each of:
1. same_figure: the source_sentence gives this same figure, or a range that contains it. A different number, or a range that does not contain it, is "no".
2. same_thing: the source's number measures the same thing as the statement's: the same quantity (for example prevalence, incidence, risk, survival, a cut-off), the same group of people, the same condition and outcome, and the same time frame and unit. "no" if any of these differ.
3. supports: a student who read only the source_sentence would accept the statement's figure as stated. "no" if the statement makes the figure more exact, more general or stronger than the source does (a range in the source written as one number in the statement only passes if the statement says "about" or "up to" that number).
Verdict "accepted" only if all three are "yes"; otherwise "rejected". Some items have been made wrong on purpose and are not marked. Be strict. Finding problems is the point.`;

const docs = {}, doc = (id) => (id in docs) ? docs[id] : (docs[id] = existsSync(join(SRC, id + '.json')) ? JSON.parse(readFileSync(join(SRC, id + '.json'), 'utf8')) : null);
export function sentenceAt(where) {
  const [id, at] = String(where).split(' '), m = /^(b\d+)\.s(\d+)$/.exec(at || ''), d = m && doc(id); if (!d) return null;
  const b = (d.blocks || []).find(x => x.at === m[1]), s = b && (b.s || [])[Number(m[2]) - 1]; if (!s || (b.g || []).includes(Number(m[2]))) return null; // never an article's account of UK guidance
  const reg = byId(d.register); if (!reg || !(maySave(reg) || maySecond(reg))) return null;        // only what a model may read
  return { sentence: s, source: [d.title, d.publisher || d.journal].filter(Boolean).join(', ') || id };
}
const writersOf = (dir) => { const f = join(dir, 'extraction-record.md'), t = existsSync(f) ? readFileSync(f, 'utf8') : ''; return [...t.matchAll(/(?:writer|rewritten by)[^\n]{0,20}?(claude|codex|gpt|gemini|copilot|qwen|llama|mistral)/gi)].map(m => m[1].toLowerCase()).map(w => /codex|gpt|copilot/.test(w) ? 'gpt' : w); };
const readersIn = (dir) => readdirSync(dir).map(f => /^numbers-review\.([a-z0-9-]+)\.csv$/.exec(f)).filter(Boolean).map(m => m[1]);

// The pairs waiting for a judge: every "(match to review: …)" and "(near match to review: …)" in the topic, plus every accepted
// line in numbers-review.csv that two seated readers have not backed (older acceptances made by hand go back to the judge).
export function pairs(dir) {
  const rows = objs(readFileSync(join(dir, 'statements.csv'), 'utf8')), text = (n) => { const r = rows[n - 2]; return r ? [r.subject, r.relation, r.object].join(' ').replace(/\s+/g, ' ').trim() : ''; };
  const out = new Map(), add = (row, figure, where, from) => { const s = sentenceAt(where), st = text(row); if (!s || !st) return; const p = { row: String(row), figure, where, statement: st, ...s, from }; p.stamp = sha([st, figure, s.sentence].join('|')).slice(0, 12); out.set(key(p), p); };
  for (const o of checkTopic(dir).out) for (const m of String(o.missing).matchAll(/(?:^|;\s+)([^;\[]+?) \[[a-z ]+\] \((near )?match to review: ([^)]+)\)/g)) add(o.row, m[1].trim(), m[3].trim(), m[2] ? 'near' : 'review');
  const hand = existsSync(join(dir, 'numbers-review.csv')) ? objs(readFileSync(join(dir, 'numbers-review.csv'), 'utf8')) : [];
  for (const h of hand) if (h.verdict === 'accepted' && !/^two checkers:/.test(h.why || '')) add(h.row, h.figure, h.where, 'by hand');
  return [...out.values()];
}
const verdictsBy = (dir, name) => { const f = join(dir, `numbers-review.${name}.csv`); return existsSync(f) ? new Map(objs(readFileSync(f, 'utf8')).map(r => [key(r), r])) : new Map(); };
// who has judged a pair as it stands (same statement, figure and sentence)
export function judged(dir, p) { const acc = [], rej = []; for (const n of readersIn(dir)) { const v = verdictsBy(dir, n).get(key(p)); if (v && !unread(v) && v.stamp === p.stamp) (v.verdict === 'accepted' ? acc : rej).push(n); } return { acc, rej }; }

// Planted false pairs: a real pair with the figure in its sentence changed, and a statement set against another pair's sentence
const flipNum = (s, fig) => { const n = (String(fig).match(/\d+(?:\.\d+)?/) || [])[0]; if (!n) return ''; const re = new RegExp(`(?<![\\d.])${n.replace('.', '\\.')}(?![\\d.])`); const t = String(s).replace(re, String(Math.round(parseFloat(n) * 3 + 7))); return t !== s ? t : ''; };
export function plantsFor(ps) {
  const want = Math.max(2, Math.ceil(ps.length / 4)), order = [...ps].sort((a, b) => sha('p' + a.stamp) < sha('p' + b.stamp) ? -1 : 1), out = [];
  for (const p of order) { if (out.length >= want) break; const t = flipNum(p.sentence, p.figure); if (t) out.push({ ...p, sentence: t }); }
  for (const p of order) { if (out.length >= want) break; const o = order.find(x => x !== p && x.figure !== p.figure && x.sentence !== p.sentence && !figures(x.sentence).some(f => f.raw === p.figure)); if (o) out.push({ ...p, sentence: o.sentence, source: o.source }); }
  for (const p of order) { if (out.length >= want) break; const n = (String(p.figure).match(/\d+(?:\.\d+)?/) || [])[0]; if (n) out.push({ ...p, sentence: p.sentence.split(n).join(String(parseFloat(n) * 10)) }); }
  return out.filter(x => x.sentence);
}
export const item = (p) => ({ id: sha(p.stamp + '|' + p.sentence).slice(0, 12), statement: p.statement, figure: p.figure, source: p.source, source_sentence: p.sentence });

// Two seats accept → "accepted"; any reader rejects → "rejected". Hand lines that are not two-seat lines are replaced.
export function consensus(dir) {
  const f = join(dir, 'numbers-review.csv'), old = existsSync(f) ? objs(readFileSync(f, 'utf8')) : [], ps = pairs(dir), writers = writersOf(dir);
  // a hand acceptance stays (and stays in the judge's packets) until the judge decides that pair either way
  const decided = (p) => { const j = judged(dir, p); return j.rej.length > 0 || !!seat(j.acc, writers); };
  const keep = old.filter(h => !(h.verdict === 'accepted' && !/^two checkers:/.test(h.why || '') && ps.some(p => key(p) === key(h) && decided(p))));
  let a = 0, r = 0;
  for (const p of ps) {
    const { acc, rej } = judged(dir, p), s = seat(acc, writers);
    if (rej.length) { if (!keep.some(h => key(h) === key(p) && h.verdict === 'rejected')) { const n = verdictsBy(dir, rej[0]).get(key(p)); keep.push({ row: p.row, figure: p.figure, where: p.where, verdict: 'rejected', why: `${rej.join(' and ')}: ${String(n.notes || '').slice(0, 200)}` }); r++; } }
    else if (s && !keep.some(h => key(h) === key(p) && /^two checkers:/.test(h.why || ''))) { keep.push({ row: p.row, figure: p.figure, where: p.where, verdict: 'accepted', why: `two checkers: ${Object.values(s).join(' and ')}` }); a++; }
  }
  if (keep.length || old.length) writeFileSync(f, 'row,figure,where,verdict,why\n' + keep.map(h => ['row', 'figure', 'where', 'verdict', 'why'].map(c => cq(h[c])).join(',')).join('\n') + '\n');
  return { accepted: a, rejected: r };
}

export function audit(root = OPEN) {
  const out = [];
  for (const t of readdirSync(root)) { const f = join(root, t, 'numbers-review.csv'); if (!existsSync(f)) continue;
    for (const h of objs(readFileSync(f, 'utf8'))) if (h.verdict === 'accepted' && !/^two checkers:/.test(h.why || '')) out.push(`${t} row ${h.row} ${h.figure} (${h.where})`); }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const args = process.argv.slice(2), opt = (k) => args.includes(k) ? args[args.indexOf(k) + 1] : '';
  if (args[0] === '--audit') { const a = audit(); console.log(a.length ? `${a.length} accepted figure matches have no two-checker backing yet (made by hand before the judge; they go to the judge on its next run):\n  ` + a.join('\n  ') : '✓ every accepted figure match was accepted by two checkers'); process.exit(0); }
  const dir = args[0]; if (!dir || !existsSync(join(dir, 'statements.csv'))) { console.log('Usage: node tools/check-seconds.mjs content/open/<topic> [--packet f [--answers f --name n]] | --audit'); process.exit(1); }
  const PACKET = opt('--packet'), ANSWERS = opt('--answers'), NAME = (opt('--name') || '').toLowerCase(), all = pairs(dir);
  // pairs the pre-filter (tools/seconds-filter.mjs) rejected as they stand are not sent: they stay held, as a judge rejection leaves them
  const ps = PACKET ? all.filter(p => !judged(dir, p).rej.includes('filter')) : all;
  if (PACKET && all.length > ps.length) console.log(`  ${all.length - ps.length} of ${all.length} pairs left out: the pre-filter rejected them`);
  const SPEC = { checks: CHECKS, pass: 'accepted', na: false };
  // --real-map: the packet id of each real pair with its own name and stamp, for the private record (tools/check-record.mjs)
  if (args.includes('--real-map')) { process.stdout.write(JSON.stringify({ spec: SPEC, real: Object.fromEntries(all.map(p => [item(p).id, [key(p), p.stamp]])) })); process.exit(0); }
  if (!PACKET) { for (const p of ps) { const j = judged(dir, p); console.log(`  row ${p.row} ${p.figure} (${p.where}, ${p.from}): ${j.acc.length ? 'accepted by ' + j.acc.join(', ') : ''}${j.rej.length ? ' rejected by ' + j.rej.join(', ') : ''}${!j.acc.length && !j.rej.length ? 'not judged' : ''}`); } console.log(`${basename(dir)}: ${ps.length} pairs for the judge`); process.exit(0); }
  allowSend(objs(readFileSync(join(dir, 'statements.csv'), 'utf8')), 'make or mark a second-source packet for a model');
  if (!ps.length) { console.log(`✓ ${dir}: no figure pairs to judge; nothing to send`); process.exit(0); }
  const plants = plantsFor(ps).map(item), reals = ps.map(item), items = [...reals, ...plants].sort((a, b) => sha('o' + a.id) < sha('o' + b.id) ? -1 : 1);
  if (plants.length < 2) { console.log('✗ fewer than 2 planted pairs could be made, so this read can\'t be marked'); process.exit(1); }
  if (!ANSWERS) { writeFileSync(PACKET, JSON.stringify({ instructions: PROMPT, answer_format: `A JSON array, one object per item: {"id": "...", ${CHECKS.map(k => `"${k}": "yes|no"`).join(', ')}, "verdict": "accepted" or "rejected", "notes": "one sentence, specific to this item, saying why"}`, items }, null, 1)); console.log(`✓ ${PACKET}: ${items.length} items to judge (${reals.length} pairs and ${plants.length} planted false ones, not marked)`); process.exit(0); }
  if (!/^[a-z0-9-]+$/.test(NAME)) { console.log('✗ say who is judging: --name gemini'); process.exit(1); }
  if (writersOf(dir).includes(NAME.replace(/^azure-/, ''))) { console.log(`✗ ${NAME} wrote rows of this topic, so it can't judge their figures`); process.exit(1); }
  const was = JSON.parse(readFileSync(PACKET, 'utf8')).items.map(i => i.id).sort().join(); if (was !== items.map(i => i.id).sort().join()) { console.log('✗ the pairs have changed since this packet was made. Make a new packet.'); process.exit(1); }
  const raw = JSON.parse(readFileSync(ANSWERS, 'utf8')), by = Object.fromEntries((Array.isArray(raw) ? raw : raw.items || []).map(a => [a.id, a]));
  if (!process.env.CHECK_RECORDED) recordByHand({ topic: basename(dir), kind: 'seconds', spec: SPEC, template: PROMPT, key: 'id', id: (x) => { const o = ps.find(p => item(p).id === x.id); return { item: x.id, id: o ? key(o) : '', stamp: o ? o.stamp : '', planted: !o }; } }, { name: NAME, text: readFileSync(PACKET, 'utf8'), raw: readFileSync(ANSWERS, 'utf8'), items, answers: Object.values(by) });
  const missing = items.filter(i => !by[i.id]); if (missing.length) { console.log(`✗ ${missing.length} items have no answer. Nothing was saved.`); process.exit(1); }
  if (ON) for (const k of Object.keys(by)) by[k] = clean(by[k], SPEC);
  const verdict = (a) => ON ? { pass: 'accepted', fail: 'rejected', incomplete: 'incomplete', none: 'incomplete' }[verdictOf(a, SPEC)] : String(a.verdict).toLowerCase().trim() === 'accepted' && CHECKS.every(k => /^yes/i.test(String(a[k] || '').trim())) ? 'accepted' : 'rejected';
  const fooled = plants.filter(p => verdict(by[p.id]) === 'accepted');
  if (fooled.length) { console.log(`✗ ${NAME} accepted ${fooled.length} of ${plants.length} planted false pairs, so this read can't be trusted. Nothing was saved.`); fooled.forEach(p => console.log(`  accepted plant: ${p.figure} in "${p.statement.slice(0, 70)}…" against "${p.source_sentence.slice(0, 120)}…"`)); process.exit(1); }
  const open = ON ? plants.filter(p => verdict(by[p.id]) !== 'rejected') : []; if (open.length) { console.log(`✗ ${NAME} left ${open.length} of ${plants.length} planted false pairs unfinished, so this read doesn't show they were caught. Nothing was saved; ask again.`); process.exit(1); }
  const out = join(dir, `numbers-review.${NAME}.csv`), keep = verdictsBy(dir, NAME);
  for (const p of ps) { const a = by[item(p).id], o = keep.get(key(p)); if (verdict(a) === 'incomplete' && o && o.stamp === p.stamp && isFull(o, SPEC)) continue; keep.set(key(p), { row: p.row, figure: p.figure, where: p.where, verdict: verdict(a), stamp: p.stamp, ...Object.fromEntries(CHECKS.map(k => [k, String(a[k] || '').toLowerCase().trim()])), notes: a.notes || '' }); }
  const C = ['row', 'figure', 'where', 'verdict', 'stamp', ...CHECKS, 'notes'];
  writeFileSync(out, C.join(',') + '\n' + [...keep.values()].map(r => C.map(c => cq(r[c])).join(',')).join('\n') + '\n');
  const c = consensus(dir), bad = ps.filter(p => verdict(by[item(p).id]) === 'rejected'), blank = ps.filter(p => verdict(by[item(p).id]) === 'incomplete');
  console.log(`✓ ${out}: ${ps.length - bad.length - blank.length} accepted, ${bad.length} rejected (judged by ${NAME}; caught ${plants.length} of ${plants.length} planted false pairs). numbers-review.csv: ${c.accepted} pairs now accepted by two checkers, ${c.rejected} newly rejected.`);
  bad.forEach(p => console.log(`  rejected row ${p.row} ${p.figure} (${p.where}): ${say(String(by[item(p).id].notes).slice(0, 200))}`));
  if (blank.length) console.log(`  incomplete, so not read yet: ${blank.map(p => `row ${p.row} ${p.figure}`).join(', ')}. Ask a checker from another family`);
  process.exit(0);
}
