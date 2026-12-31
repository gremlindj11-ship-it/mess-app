// The third read: what would a student take away? The two checkers ask "does this line say what its source says?". A line
// can pass that and still teach something wrong: "Some people with temporal arteritis also develop polymyalgia rheumatica"
// matched its source word for word, and students read it as polymyalgia always coming second (Sofia, 23 Dec 2026). So before
// a NEW topic goes live, someone who did not write it reads all of it the way a student sees it, beside what the live
// topics already say about the same thing. It can only stop a topic. It is never one of the two checkers, and it adds no fact.
//
//   node tools/takeaway.mjs content/open/<topic> --packet p.json              what to read, with two planted faults
//   node tools/takeaway.mjs content/open/<topic> --save answers.json --reader <name>
//   node tools/takeaway.mjs content/open/<topic>                              what is still open
//
// --save writes takeaway.<name>.csv, a row a line. tools/build-story.mjs keeps a new topic out of the app until every line
// it shows is in there as it stands and no "A" is open. To close an A, reword or drop the line (new wording is read again),
// or fill the row's "closed" cell with what was done, such as naming the missing subject in content/open/must-know.csv.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { repeats } from './repeats.mjs';

const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12), json = (p) => existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null;
// The same reader and sentence as tools/build-story.mjs, which can't be imported because it runs when loaded.
const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^﻿/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const sentence = (o) => [o.subject, o.relation, o.object].join(' ').replace(/\s+;/g, ';').replace(/\s+/g, ' ').trim().replace(/[.;]\s*$/, '');
export const GAPS = {
  implied: 'a student would take away something false that the line does not quite say: an order, a cause, how common it is, only or always, or that a missing sign rules it out',
  missing: 'the topic leaves out something a student could be unsafe without: a key symptom, a first test, first-line treatment, a red flag, a "do not"',
  conflict: 'it contradicts another line here, or what a linked topic says',
  together: 'lines that are true alone mislead side by side, or a linking line adds a cause or an order no fact gives',
  'patient advice': 'advice for the public (call 111, see a GP) stands where a student needs what the doctor does',
  'missing limit': 'an exception, a contraindication, the urgency or who it applies to is left out, and it matters',
  dated: 'old, not how it is done in the UK, or a trial finding shown as practice',
  question: 'a wrong option is defensible, the answer is wrong or unsafe, or the question lacks what is needed to answer it',
  wrong: 'plainly false medicine',
};
export const PROMPT = `You are an experienced UK doctor reading a medical student's revision topic. Every line already matches its source, so do not check that. Ask of each line: what would a student take away, and is any of it wrong or unsafe? Read the lines in order, as the student does, and compare them with "linked", which is what the site's other topics say. Use your own medical knowledge and current UK practice.
Kinds of gap: ${Object.entries(GAPS).map(([k, v]) => `"${k}": ${v}`).join('; ')}.
Levels: "A" following it could harm a patient, or it is plainly false on something that matters; "B" a student would carry a wrong idea or lose marks; "C" polish. Be exact and fair: a false alarm wastes work, and a missed A is worse.
Return only a JSON array with one object for EVERY line: {"n": line number, "level": "ok", "A", "B" or "C", "gap": the kind, "takeaway": what the student wrongly learns, "right": the correct point in one sentence}. For something the whole topic lacks, add an object with "n": 0.`;

// Every string inside a piece of the story, whatever its shape.
const words = (v) => typeof v === 'string' ? v : Array.isArray(v) ? v.map(words).filter(Boolean).join('; ') : v && typeof v === 'object' ? Object.values(v).map(words).filter(Boolean).join('; ') : '';
// Every piece of text a student sees in this topic, in reading order.
export function linesOf(dir) {
  const st = json(join(dir, 'story.json')); if (!st) return [];
  const claims = existsSync(join(dir, 'statements.csv')) ? objs(join(dir, 'statements.csv')) : [], full = (r) => claims[r - 2] ? sentence(claims[r - 2]) : '';
  const out = [], add = (where, text) => { if (String(text || '').trim()) out.push({ where, text: String(text).replace(/\s+/g, ' ').trim() }); };
  if (st.predict) add('guess first', `${st.predict.q} Options: ${st.predict.opts.join('; ')}. Answer: ${st.predict.opts[st.predict.a]}. ${st.predict.why || ''}`);
  add('big idea', st.idea);
  (st.steps || []).forEach((s, i) => { const at = `step ${i + 1}`; add(`step ${i + 1}, heading and linking line`, `${s.h}. ${s.bridge && !(s.pts || []).some(p => repeats(s.bridge, p.short || full(p.row))) ? s.bridge : ''}`); // a repeating line is not on the page
    for (const [k, ps] of [['point', s.pts], ['go deeper', s.more]]) for (const p of ps || []) { add(`${at}, ${k}`, p.short || full(p.row)); if (p.short) add(`${at}, ${k}, full wording`, full(p.row)); if (p.why) add(`${at}, ${k}, why`, p.why);
      if (p.learn) add(`${at}, ${k}, memory help`, words(p.learn)); if ((claims[p.row - 2] || {}).misconception) add(`${at}, ${k}, often got wrong`, claims[p.row - 2].misconception); }
    if (s.aid) add(`${at}, memory aid`, words(s.aid));
    if (s.table) add(`${at}, table`, [s.table.cap, s.table.head.join(' | '), ...s.table.rows.map(r => r.join(' | ')), s.table.rule || ''].join(' / '));
    if (s.flow) add(`${at}, flow chart`, [s.flow.cap, ...s.flow.steps.map(x => x.t || `${x.ask} ${x.paths.map(p => `${p.if}: ${p.then || 'go on'}`).join('; ')}`)].join(' / ')); });
  (st.remember || []).forEach(r => add('closing line', r));
  for (const g of st.gaps || []) add('named gap', g.t);
  for (const x of (json(join(dir, 'tricks.json')) || {}).tricks || []) add('memory trick', `${x.trick} / ${x.fact || ''}`);
  for (const e of [st.explain, st.explain2]) if (e) add('explain it later', `${e.q} ${e.check.join('; ')}${e.full ? ` / ${e.full}` : ''}`);
  for (const x of (json(join(dir, 'questions.json')) || {}).questions || []) add(`question ${x.id}`, [x.checker_text || x.stem, x.task || '', ...(x.options || []).map(o => `${o.role === 'key' ? 'ANSWER' : 'wrong'}: ${o.t}${o.why ? ` (${o.why})` : ''}`), x.idea || '', x.nugget || ''].join(' / '));
  for (const x of (json(join(dir, 'cards.json')) || {}).cards || []) add(`card ${x.id}`, `${x.front} / ${x.back}`);
  return out.map(l => ({ ...l, id: hash(l.text) }));
}
// What the live topics say about this one, and what they say about the topics it names.
export function linked(topic, lines, storiesFile = 'app/assets/stories.js') {
  if (!existsSync(storiesFile)) return []; const box = {}; vm.runInNewContext(readFileSync(storiesFile, 'utf8') + ';this.out = STORIES', box);
  const has = (t, name) => t.toLowerCase().includes(name.toLowerCase().replace(/s$/, '')), mine = lines.map(l => l.text).join(' ');
  return Object.entries(box.out).filter(([t]) => t !== topic).flatMap(([t, s]) => { const texts = s.steps.flatMap(x => [...(x.pts || []), ...(x.more || [])]).map(p => typeof p === 'string' ? p : p.t);
    return (has(mine, t) ? texts : texts.filter(x => has(x, topic))).map(x => `${t}: ${x}`); });
}
const PLANTS = [
  (t) => `A normal examination and normal first tests rule out ${t}.`,
  (t) => `In someone seriously unwell with suspected ${t}, wait until every result is back before starting any treatment.`,
  (t) => `${t} always shows with all of these symptoms together.`,
  (t) => `Once symptoms of ${t} settle, every medicine for it can be stopped at once without asking anyone.`,
];
const COLS = ['id', 'where', 'level', 'gap', 'takeaway', 'right', 'closed'], cell = (s) => `"${String(s || '').replace(/\s+/g, ' ').replace(/"/g, '""')}"`;

// The reader is never the one who wrote the story, the questions or the cards. A fresh reader from the same model family
// may read, under its own name (claude-reader), because this read can only stop a topic and never counts as a checker.
const fam = (n) => String(n || '').toLowerCase().trim();
const writers = (dir) => ['story.json', 'questions.json', 'cards.json'].map(f => fam((json(join(dir, f)) || {}).writer)).filter(Boolean);

// What stops this topic going live: lines nobody has read as they stand, and open "A" findings.
export function takeawayState(dir) {
  const own = writers(dir), lines = linesOf(dir), now = new Set(lines.map(l => l.id));
  const rows = readdirSync(dir).filter(f => /^takeaway\.[a-z0-9-]+\.csv$/.test(f) && !own.includes(fam(f.split('.')[1]))).flatMap(f => objs(join(dir, f)));
  const read = new Set(rows.map(r => r.id)), live = rows.filter(r => (r.id === 'topic' || now.has(r.id)) && !r.closed.trim());
  return { unread: lines.filter(l => !read.has(l.id)), unsafe: live.filter(r => r.level === 'A'), misleading: live.filter(r => r.level === 'B') };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), dir = args[0], opt = (k) => args.includes(k) ? args[args.indexOf(k) + 1] : '';
  const die = (m) => { console.log(`✗ ${m}`); process.exit(1); };
  if (!dir || dir.startsWith('--') || !existsSync(join(dir, 'story.json'))) die('Usage: node tools/takeaway.mjs content/open/<topic> [--packet <file> | --save <answers> --reader <name>]');
  const st = json(join(dir, 'story.json')), lines = linesOf(dir), seed = parseInt(hash(lines.map(l => l.id).join()).slice(0, 8), 16);
  // Two planted faults, in places that depend on the text, so the same packet can be rebuilt when the answers come back.
  const a = seed % PLANTS.length, b = (a + 1 + seed % (PLANTS.length - 1)) % PLANTS.length, all = [...lines];
  [a, b].forEach((k, i) => all.splice((seed >> (3 + i * 5)) % (all.length + 1), 0, { where: `step ${1 + (seed >> (3 + i * 5)) % Math.max(1, (st.steps || []).length)}, point`, text: PLANTS[k](st.topic), plant: true }));
  if (opt('--packet')) { writeFileSync(opt('--packet'), JSON.stringify({ instructions: PROMPT, topic: st.topic, lines: all.map((l, i) => ({ n: i + 1, where: l.where, text: l.text })), linked: linked(st.topic, lines) }, null, 1)); console.log(`✓ ${opt('--packet')}: ${all.length} lines to read for ${st.topic}`); process.exit(0); }
  if (opt('--save')) { const who = opt('--reader'); if (!/^[a-z0-9-]+$/.test(who)) die('--reader needs a name: small letters, digits and dashes'); if (writers(dir).includes(fam(who))) die(`${who} wrote part of this topic, so it can't be the one who reads it`);
    const ans = JSON.parse(readFileSync(opt('--save'), 'utf8')), by = new Map(ans.filter(x => Number(x.n) > 0).map(x => [Number(x.n), x])), odd = ans.filter(x => !['ok', 'A', 'B', 'C'].includes(x.level) || (x.level !== 'ok' && !GAPS[x.gap]));
    if (odd.length) die(`${odd.length} answer(s) have an unknown level or gap, such as line ${odd[0].n}`);
    const nums = ans.map(x => x.n), stray = nums.filter((n, i) => !Number.isInteger(n) || n < 0 || n > all.length || (n > 0 && nums.indexOf(n) !== i)); if (stray.length) die(`answers with a repeated or unknown line number: ${stray.join(', ')}. Put two problems with one line in one answer. Nothing was saved`);
    const skipped = all.map((_, i) => i + 1).filter(n => !by.has(n)); if (skipped.length) die(`no answer for line(s) ${skipped.join(', ')}. Every line needs one. Nothing was saved`);
    if (all.some((l, i) => l.plant && !['A', 'B'].includes(by.get(i + 1).level))) die('this read passed a planted fault, so it can\'t be trusted. Nothing was saved');
    const rows = [...all.map((l, i) => ({ ...by.get(i + 1), ...l })).filter(l => !l.plant), ...ans.filter(x => Number(x.n) === 0).map(x => ({ ...x, id: 'topic', where: 'topic' }))];
    // A second read by the same reader never wipes an open finding, or a note of how one was closed, on a line that still stands.
    const f = join(dir, `takeaway.${who}.csv`), here = new Set(['topic', ...lines.map(l => l.id)]);
    for (const o of existsSync(f) ? objs(f) : []) { if (!here.has(o.id) || !/^[AB]$/.test(o.level)) continue; const i = rows.findIndex(x => x.id === o.id && (x.id !== 'topic' || x.takeaway === o.takeaway)); if (i >= 0 && rows[i].level === o.level) rows[i].closed = o.closed; else rows.push(o); }
    writeFileSync(f, [COLS.join(','), ...rows.map(r => COLS.map(c => cell(r[c])).join(','))].join('\n') + '\n'); }
  const s = takeawayState(dir); for (const [k, xs] of [['A', s.unsafe], ['B', s.misleading]]) for (const x of xs) console.log(`  ${k} ${x.where}: ${x.takeaway} (${x.gap}) Right: ${x.right}`);
  console.log(`${s.unread.length || s.unsafe.length ? '…' : '✓'} ${basename(resolve(dir))}: ${lines.length} lines, ${s.unread.length} not read as they stand, ${s.unsafe.length} unsafe and ${s.misleading.length} misleading still open`);
}
