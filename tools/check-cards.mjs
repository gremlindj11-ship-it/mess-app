// Mess-made flashcards: the flaw check by script, the by-hand check and the consensus. Same rules as questions
// (tools/check-questions.mjs): every card rests on agreed statement rows, two checkers that didn't write it must pass
// the wording as it stands, and a packet has planted wrong cards in it so a checker that passes anything is thrown out.
//   node tools/check-cards.mjs <folder>                                   flaw check, then says which cards are agreed
//   node tools/check-cards.mjs <folder> --read                            the cards as a student sees them
//   node tools/check-cards.mjs <folder> --packet <file>                   a packet for a checker (planted wrong cards mixed in, not marked)
//   node tools/check-cards.mjs <folder> --packet <file> --answers <file> --name qwen    marks it and writes ccheck.<name>.csv
//   add --ship to fail unless every card is agreed
//
// cards.json: { "topic": "Hypertension", "writer": "gpt", "written": "2026-12-01",
//   "cards": [ { "id": "hbp-confirm", "kind": "recall|why|trap", "front": "A question ending in ?", "back": "The short answer",
//                "rows": [10, 11], "story_step": "What counts as high" } ] }
// Card rules, from SuperMemo's minimum information principle and Matuschak's prompt rules: one idea a card, a precise
// question with one right answer, a short answer, makes sense on its own, worth knowing.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { allowSend } from './rights.mjs';
import { join, basename } from 'node:path';
import { ON, say, verdictOf, clean, isFull, unread, recordByHand } from './check-record.mjs'; // saves every check in full when CHECK_RECORDS is on
import { seat, blocked } from './checkers.mjs';
import { createHash } from 'node:crypto';
import { heldRows, heldItemIds } from './audit-holds.mjs';

const args = process.argv.slice(2), dir = args[0], opt = (k) => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : ''; }, has = (k) => args.includes(k);
if (!dir || !existsSync(join(dir, 'cards.json'))) { console.log('✗ give a folder that has a cards.json'); process.exit(1); }
const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^﻿/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows; };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const sha = (s) => createHash('sha256').update(s).digest('hex'), cq = (s) => '"' + String(s ?? '').replace(/"/g, '""') + '"';

let file; try { file = JSON.parse(readFileSync(join(dir, 'cards.json'), 'utf8')); } catch (e) { console.log(`✗ ${dir}/cards.json is not valid JSON: ${e.message}`); process.exit(1); }
if (!file || !Array.isArray(file.cards) || file.cards.some(c => !c || typeof c !== 'object' || typeof c.front !== 'string' || typeof c.back !== 'string')) { console.log('✗ cards.json needs "cards": a list of cards, each with a text "front" and "back"'); process.exit(1); }
const CS = file.cards, WRITER = String(file.writer || '').toLowerCase();
// Whoever reworded the cards ("edited_by") is an author too, so it can't be one of the two readers.
const EDITORS = [].concat(file.edited_by || []).map(e => String(e).toLowerCase());
// A model family checks nothing it wrote, whatever name it runs under (gpt, gptoss, codex, openai are one family).
const fam = (n) => /codex|gpt|openai/.test(n) ? 'gpt' : /claude|anthropic/.test(n) ? 'claude' : /gemini|google/.test(n) ? 'gemini' : String(n).replace(/^azure-/, ''); // an Azure-hosted model is its family as a writer
const isAuthor = (n) => [WRITER, ...EDITORS].some(a => fam(a) === fam(n));
const CF = ['claims.csv', 'statements.csv'].find(f => existsSync(join(dir, f))) || 'statements.csv', claims = existsSync(join(dir, CF)) ? objs(join(dir, CF)) : [];
const cons = existsSync(join(dir, 'consensus.csv')) ? Object.fromEntries(objs(join(dir, 'consensus.csv')).map(r => [r.row, r.status])) : {};
// numbers.csv decides holds too, so a stale consensus.csv can't let a held row through
if (existsSync(join(dir, 'numbers.csv'))) for (const n of objs(join(dir, 'numbers.csv'))) if (n.result === 'held') cons[n.row] = 'held';
for (const n of heldRows(dir)) cons[n] = 'held'; // taken off the site by hand (tools/audit-holds.mjs)
const claim = (n) => claims[n - 2], sentence = (c) => `${c.subject} ${c.relation} ${c.object}`.replace(/\s+/g, ' ').trim();
const nums = (s) => (String(s).replace(/(\d),(\d{3})/g, '$1$2').match(/\d+(\.\d+)?/g) || []);
const wc = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const steps = existsSync(join(dir, 'story.json')) ? (JSON.parse(readFileSync(join(dir, 'story.json'), 'utf8')).steps || []).map(s => s.h) : null;
// The wording a checker's verdict belongs to. Change any of it and the verdict no longer counts.
const stamp = (c) => sha(JSON.stringify([c.front, c.back, c.rows, c.kind])).slice(0, 12);

// ---- The flaw check ----
const KINDS = ['recall', 'why', 'trap'], fail = [], warn = [], seen = new Set(), fronts = new Set(), heldItems = heldItemIds(dir); // heldItems: rest on a row the numbers check holds; left out, not a fault
for (const c of CS) {
  const F = (m) => fail.push(`${c.id || '(no id)'}: ${m}`), W = (m) => warn.push(`${c.id}: ${m}`);
  if (!/^[a-z0-9-]{3,60}$/.test(c.id || '') || seen.has(c.id)) F('needs its own id (lowercase letters, numbers, dashes)'); seen.add(c.id);
  if (!KINDS.includes(c.kind)) F(`kind must be one of: ${KINDS.join(', ')}`);
  if (!c.front || !c.back) { F('needs a front and a back'); continue; }
  if (!/\?$/.test(c.front.trim())) F('the front must be one question ending in "?"');
  if ((c.front.match(/\?/g) || []).length > 1) F('the front asks more than one question: one idea a card');
  if (wc(c.front) > 35) F('the front is over 35 words: cut what does not change the answer');
  if (wc(c.back) > 30) F('the back is over 30 words: one idea a card, so split it');
  if (/^(yes|no)\b/i.test(c.back.trim())) F('a yes/no answer: ask for the thing itself, so the card can\'t be guessed');
  if (fronts.has(c.front.trim().toLowerCase())) F('the same front as another card'); fronts.add(c.front.trim().toLowerCase());
  if (/\b(NICE|BTS|SIGN|GOLD|BNF|CKS)\b/.test(c.front + ' ' + c.back)) F('names a body whose guidance Mess may not use');
  if (c.back.length > 20 && c.front.toLowerCase().includes(c.back.toLowerCase().replace(/\.$/, ''))) F('the front gives the answer away');
  if ((c.back.match(/,/g) || []).length >= 4) W('a list of 5 or more: lists are hard to remember as one card; split it or leave it to the story table');
  if (/\b(always|never)\b/i.test(c.front)) W('an absolute in the front: check the rows say it as strongly');
  if (steps && c.story_step && !steps.includes(c.story_step)) F(`story_step "${c.story_step}" is not a step heading in story.json`);
  if (!Array.isArray(c.rows) || !c.rows.length) { F('points to no statement row'); continue; }
  for (const n of c.rows) { if (!claim(n)) F(`points to row ${n}, which isn't in ${CF}`); else if (cons[n] === 'held') heldItems.add(c.id); else if (cons[n] !== 'agreed') F(`rests on row ${n}, which is not agreed`); }
  const pool = c.rows.map(claim).filter(Boolean).map(x => sentence(x) + ' ' + x.numbers + ' ' + x.source_quote).join(' '), have = new Set(nums(pool));
  for (const x of nums(c.front + ' ' + c.back)) if (!have.has(x)) F(`the number ${x} is in none of its rows`);
}
if (!/^[a-z0-9-]+$/.test(WRITER)) fail.push('cards.json must say who wrote it: "writer": "gpt"');

// ---- What the checkers have said ----
const reads = readdirSync(dir).filter(f => /^ccheck\.[a-z0-9-]+\.csv$/.test(f)).map(f => ({ who: f.split('.')[1], rows: objs(join(dir, f)).filter(x => !unread(x)) })).filter(r => !isAuthor(r.who));
const CHECKS = ['blind_answer', 'answer_right', 'one_answer', 'stands_alone', 'one_idea', 'worth_knowing'];
const passed = (c) => reads.filter(r => r.rows.some(x => x.id === c.id && x.stamp === stamp(c) && x.verdict === 'agreed' && CHECKS.every(k => /^yes/.test(x[k] || '')))).map(r => r.who);
// Agreed: its readers fill both checker seats (tools/checkers.mjs), so an extra reader such as deepseek never makes the second vote.
// failed: readers whose read of the current wording did not pass it. A dispute from any checker-pool family blocks the item (Sofia, 15 Dec 2026).
const failed = (c) => reads.filter(r => { const mine = r.rows.filter(x => x.id === c.id && x.stamp === stamp(c)); return mine.length && !passed(c).includes(r.who); }).map(r => r.who);
const agreed = (c) => !!seat(passed(c)) && !blocked(failed(c)).length;

// ---- The by-hand check ----
// --agreed-json: the agreed cards, for tools/build-items.mjs. A card with a problem of its own is left out, and so is every card if a
// problem belongs to no single one, as for questions. (25 Dec 2026: one new card waiting for its fact took 24 live stroke cards down with it.)
const FLAWED = new Set(), ofOne = (f) => { const c = CS.filter(c => c.id && f.startsWith(c.id + ':')); c.forEach(c => FLAWED.add(c.id)); return c.length > 0; }, SETWIDE = fail.filter(f => !ofOne(f));
if (process.argv.includes('--agreed-json')) { process.stdout.write(JSON.stringify(SETWIDE.length ? [] : CS.filter(c => !FLAWED.has(c.id) && !heldItems.has(c.id) && agreed(c)))); process.exit(0); }
const SPEC = { checks: CHECKS, pass: 'agreed', na: false };
const PACKET = opt('--packet'), ANSWERS = opt('--answers'), NAME = opt('--name').toLowerCase();
// --changed-by <name> (orders.md BUILD 8b): leave out of the packet what this checker has already agreed as it stands
// (same stamp), and carry its earlier verdict over when marking. Planted wrong items are still mixed in.
const SKIP_BY = (opt('--changed-by') || '').toLowerCase(), PREV = SKIP_BY && existsSync(join(dir, `ccheck.${SKIP_BY}.csv`)) ? Object.fromEntries(objs(join(dir, `ccheck.${SKIP_BY}.csv`)).map(r => [r.id, r])) : {};
const rowsOf = (c) => c.rows || [];
// the quotes an item rests on are part of what was judged: a reworded quote under an unchanged item sends it again
const quotesOf = (c) => sha(JSON.stringify(rowsOf(c).map(n => claim(n) ? claim(n).source_quote : ''))).slice(0, 12);
const done = (c) => { const p = PREV[c.id]; return !!p && p.stamp === stamp(c) && p.quotes === quotesOf(c) && p.verdict === 'agreed' && CHECKS.every(k => /^yes/.test(p[k] || '')); };
const PROMPT = `You are checking flashcards for Mess, a free study site for medical students. You did not write them. Try to break each one. Work only from the card and the quotes given here, never from memory.
For every item, in this order:
1. blind_answer: read only "front". Write the answer you would give in "your_blind_answer". Then read "back". "yes" if your answer means the same as the back; otherwise "no".
2. answer_right: do the quotes say what the back says, for this question? "no" if the back says more than, less than or something different from the quotes (a changed number, strength, population or condition).
3. one_answer: is the front precise enough that only one answer is right? "no" if another answer would also be right from the quotes.
4. stands_alone: does the front make sense on its own, months later, without the story beside it? (It names the condition or the situation.)
5. one_idea: does the card ask for one idea, not a list or several facts at once?
6. worth_knowing: is this something a final-year medical student should know, not trivia?
Verdict "agreed" only if all six are "yes"; otherwise "failed". Some items have been made wrong on purpose and are not marked.`;
const item = (c, back = c.back) => ({ id: sha(stamp(c) + back).slice(0, 12), front: c.front, back, quotes: c.rows.map(n => `${claim(n).source}: ${claim(n).source_quote}`) });
// A planted wrong card is a real front with another card's back (one that says something different).
// A card with a problem of its own, or on a held row, waits without stopping the rest of its topic (as for questions, 30 Dec 2026).
const SEND = CS.filter(c => !FLAWED.has(c.id) && !heldItems.has(c.id)), LEFT = CS.filter(c => !SEND.includes(c));
const packet = () => { const TODO = SEND.filter(c => !done(c)), n = Math.max(2, Math.ceil(CS.length / 4)) /* as many plants as a full run while that many cards are ready to make them from; never fewer than 2 */, pick = [...SEND].sort((a, b) => sha('p' + a.id) < sha('p' + b.id) ? -1 : 1).slice(0, n);
  const plants = pick.map(c => { const other = SEND.filter(o => o.id !== c.id && o.back.trim().toLowerCase() !== c.back.trim().toLowerCase()).sort((a, b) => sha('b' + c.id + a.id) < sha('b' + c.id + b.id) ? -1 : 1)[0]; return other ? item(c, other.back) : null; }).filter(Boolean);
  return { reals: TODO.map(c => item(c)), plants }; };
// --real-map: the packet id of each real item with its own id and stamp, for the private record (tools/check-record.mjs)
if (process.argv.includes('--real-map')) { process.stdout.write(JSON.stringify({ spec: SPEC, real: Object.fromEntries(SEND.map(x => [item(x).id, [x.id, stamp(x)]])) })); process.exit(0); }
// --real-ids: the packet ids of the real items as they stand (tests use it to tell real items from planted ones)
if (process.argv.includes('--real-ids')) { process.stdout.write(JSON.stringify(SEND.map(c => item(c).id))); process.exit(0); }
if (PACKET) {
  allowSend(claims, 'make or mark a card packet for a model: it carries the quotes these cards rest on');
  if (SETWIDE.length) { SETWIDE.forEach(f => console.log('✗ ' + f)); console.log('Fix the flaw check first.'); process.exit(1); }
  if (LEFT.length) console.log(`  left out, not ready to be read: ${LEFT.map(c => c.id).join(', ')}`);
  if (SKIP_BY && ANSWERS && SKIP_BY !== NAME) { console.log('✗ --changed-by must name the checker being marked'); process.exit(1); }
  if (SKIP_BY && SEND.length && !SEND.some(c => !done(c))) { console.log(`✓ ${dir}: ${SKIP_BY} has already agreed every card here that is ready, as it stands; nothing to send`); process.exit(0); }
  const { reals, plants } = packet(); if (plants.length < 2) { console.log('✗ fewer than 3 cards with different answers, so a by-hand check can\'t be marked'); process.exit(1); }
  const items = [...reals, ...plants].sort((a, b) => sha('o' + a.id) < sha('o' + b.id) ? -1 : 1);
  if (!ANSWERS) {
    writeFileSync(PACKET, JSON.stringify({ instructions: PROMPT, answer_format: `A JSON array, one object per item: {"id": "...", "your_blind_answer": "what you answered from the front alone", ${CHECKS.map(k => `"${k}": "yes|no"`).join(', ')}, "verdict": "agreed" or "failed", "notes": "one sentence, specific to this item, saying why"}`, items }, null, 1));
    console.log(`✓ ${PACKET}: ${items.length} items to check (${reals.length} cards and ${plants.length} planted wrong ones, not marked)`); process.exit(0);
  }
  if (!/^[a-z0-9-]+$/.test(NAME)) { console.log('✗ say who is checking: --name qwen'); process.exit(1); }
  if (isAuthor(NAME)) { console.log(`✗ ${NAME} wrote or reworded these cards, so it can't check them`); process.exit(1); }
  const was = JSON.parse(readFileSync(PACKET, 'utf8')).items.map(i => i.id).sort().join(), now = items.map(i => i.id).sort().join();
  if (was !== now) { console.log('✗ the cards have changed since this packet was made. Make a new packet and check that.'); process.exit(1); }
  const ans = JSON.parse(readFileSync(ANSWERS, 'utf8')), by = Object.fromEntries(ans.map(a => [a.id, a]));
  if (!process.env.CHECK_RECORDED) recordByHand({ topic: basename(dir), kind: 'card', spec: SPEC, template: PROMPT, key: 'id', id: (x) => { const o = SEND.find(o => item(o).id === x.id); return { item: x.id, id: o ? o.id : '', stamp: o ? stamp(o) : '', planted: !o }; } }, { name: NAME, text: readFileSync(PACKET, 'utf8'), raw: readFileSync(ANSWERS, 'utf8'), items, answers: ans });
  const missing = items.filter(i => !by[i.id]); if (missing.length) { console.log(`✗ ${missing.length} items have no answer. Nothing was saved.`); process.exit(1); }
  // On record: the verdict follows the sub-checks (tools/check-record.mjs), and an unfinished answer to a planted item isn't a catch
  const verdict = (a) => ON ? { pass: 'agreed', fail: 'failed', incomplete: 'incomplete', none: 'incomplete' }[verdictOf(a, SPEC)] : String(a.verdict).toLowerCase().trim();
  if (ON) for (const k of Object.keys(by)) by[k] = { ...clean(by[k], SPEC), your_blind_answer: String(by[k].your_blind_answer ?? '').slice(0, 300) };
  const fooled = plants.filter(p => verdict(by[p.id]) === 'agreed');
  if (fooled.length) { console.log(`✗ ${NAME} agreed ${fooled.length} of ${plants.length} planted wrong cards, so this check can't be trusted. Nothing was saved.`); process.exit(1); }
  const open = ON ? plants.filter(p => verdict(by[p.id]) !== 'failed') : []; if (open.length) { console.log(`✗ ${NAME} left ${open.length} of ${plants.length} planted wrong cards unfinished, so this check doesn't show they were caught. Nothing was saved; ask again.`); process.exit(1); }
  const out = join(dir, `ccheck.${NAME}.csv`), kept = existsSync(out) ? new Map(objs(out).map(r => [r.id, r])) : new Map() /* a card left out keeps whatever this checker said before */, before = ON && existsSync(out) ? new Map(objs(out).map(r => [r.id, r])) : new Map(), lines = [['id', 'stamp', 'verdict', ...CHECKS, 'blind', 'notes', 'quotes'].join(',')];
  CS.forEach(c => { if (LEFT.includes(c)) { const o = kept.get(c.id); if (o) lines.push([o.id, o.stamp, o.verdict, ...CHECKS.map(k => o[k] || ''), cq(o.blind), cq(o.notes), o.quotes].join(',')); return; } if (done(c)) { const o = PREV[c.id]; lines.push([c.id, o.stamp, o.verdict, ...CHECKS.map(k => o[k] || ''), cq(o.blind), cq(o.notes), o.quotes].join(',')); return; } const a = by[item(c).id], o = before.get(c.id); if (verdict(a) === 'incomplete' && o && o.stamp === stamp(c) && isFull(o, SPEC)) { lines.push([o.id, o.stamp, o.verdict, ...CHECKS.map(k => o[k] || ''), cq(o.blind), cq(o.notes), o.quotes].join(',')); return; } lines.push([c.id, stamp(c), verdict(a), ...CHECKS.map(k => String(a[k] || '').toLowerCase().trim()), cq(a.your_blind_answer), cq(a.notes), quotesOf(c)].join(',')); });
  writeFileSync(out, lines.join('\n') + '\n');
  const bad = SEND.filter(c => !done(c) && !/^(agreed|incomplete)$/.test(verdict(by[item(c).id]))), blank = SEND.filter(c => !done(c) && verdict(by[item(c).id]) === 'incomplete');
  console.log(`✓ ${out}: ${SEND.length - bad.length - blank.length} agreed, ${bad.length} failed (checked by hand by ${NAME}; caught ${plants.length} of ${plants.length} planted wrong cards)`);
  bad.forEach(c => console.log(`  failed ${c.id}: ${say(String(by[item(c).id].notes).slice(0, 240))}`)); if (blank.length) console.log(`  incomplete, so not read yet: ${blank.map(x => x.id).join(', ')}. Ask a checker from another family`); process.exit(0);
}

if (has('--read')) {
  const out = [`# ${file.topic}: cards to read`, '', 'Written by an AI model from the agreed statements. ' + (CS.length && CS.every(agreed) ? 'Checked by two other AI models.' : 'Not yet checked by two other AI models.') + ' Not reviewed by a doctor.', ''];
  CS.forEach((c, n) => out.push(`## ${n + 1}. ${c.front}`, '', c.back, '', `*${c.kind} · rows ${c.rows.join(', ')}${c.story_step ? ' · ' + c.story_step : ''}*`, ''));
  console.log(out.join('\n')); process.exit(fail.length ? 1 : 0);
}

warn.forEach(w => console.log('Check: ' + w));
if (fail.length) { fail.forEach(f => console.log('✗ ' + f)); console.log(`\n${dir}: ${fail.length} problem(s) in the flaw check.`); process.exit(1); }
console.log(`✓ ${dir}: ${CS.length} card(s) pass the flaw check`);
CS.forEach(c => { const p = passed(c); console.log(`  ${agreed(c) ? 'agreed' : 'not yet agreed'}: ${c.id} (${p.length ? 'passed by ' + p.join(', ') : 'no checker has passed this wording'})`); });
if (has('--ship') && (!CS.length || !CS.every(agreed))) { console.log(CS.length ? '✗ not every card is agreed by two checkers' : '✗ no cards'); process.exit(1); }
