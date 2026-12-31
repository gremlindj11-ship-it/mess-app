// Consensus: merges independent fact checks of the same claims by different models.
// Each checker writes content/<area>/<condition>/factcheck.<model>.csv (Brief 2 columns), without seeing the others.
// A row is "agreed" only if its readers fill both checker seats (tools/checkers.mjs: gemini and qwen, or a stand-in) and at least MIN
// different models checked it, and every one says confirmed. An extra reader (deepseek, claude, gpt) can block a row but never fills a seat. Anything else is "unresolved" and stays out of stories.
// Run: node tools/consensus.mjs content/<area>/<condition> [--min 2]   → writes consensus.csv, prints what's unresolved.
import { unread, say } from './check-record.mjs'; // an "incomplete" verdict is no reading yet
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { stamp, rowsFile } from './rights.mjs';
import { seat as seatOf, emptySeats, localCounts, familyOf } from './checkers.mjs';
const dir = process.argv[2], mi = process.argv.indexOf('--min'), MIN = mi > 0 ? +process.argv[mi + 1] : 2;
const CHECKS = ['population', 'trigger', 'action', 'strength', 'numbers', 'alternatives', 'exceptions', 'safety'];
const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^﻿/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const files = readdirSync(dir).filter(f => /^factcheck\.[a-z0-9-]+\.csv$/i.test(f)).sort(), models = files.map(f => f.split('.')[1]);
// Statements written from open sources live in statements.csv (same columns); the old guideline work is in claims.csv.
// The self-run Qwen (factcheck.local-qwen.csv) stands in for Qwen only in the folders Sofia allowed it for (tools/local-seat.json), and only
// on a row Qwen itself has not read as it stands: once Qwen reads the row, Qwen's verdict is the one that counts.
const seat = (seen) => seatOf(seen.map(familyOf));
const claims = objs(join(dir, rowsFile(dir))), by = files.map(f => Object.fromEntries(objs(join(dir, f)).map(r => [r.row, r])));
const out = [['row', 'status', 'checked_by', 'confirmed_by', 'disagreement'].join(',')], unresolved = [];
const stale = [];
// A checker never counts for rows it wrote (the same rule ai-factcheck applies before a check): the main writer named in
// extraction-record.md ("Writer: ...") for every row, and a "Rows rewritten by <model>: 24-43" line for those rows. Codex and GPT are one writer.
const fam = (n) => /codex|gpt|openai/i.test(n) ? 'gpt' : String(n).toLowerCase().replace(/^(azure|local)-/, ''), rec = existsSync(join(dir, 'extraction-record.md')) ? readFileSync(join(dir, 'extraction-record.md'), 'utf8') : '';
// Writers, read as pipeline.mjs reads them: every "Writer:" / "Writers:" line, up to its first bracket or full stop, and every
// model named there ("Writer: Mistral and Claude" is both; ChatGPT, Codex and OpenAI are GPT). The old first-match reading is kept
// as well ("Main writer: Claude ..."), so nothing it caught is lost.
const KNOWN = [[/\b(gpt|codex|chatgpt|openai)/i, 'gpt'], [/\bclaude/i, 'claude'], [/\bgemini/i, 'gemini'], [/\bqwen/i, 'qwen'], [/\bllama/i, 'llama'], [/\bmistral/i, 'mistral'], [/\bcopilot/i, 'copilot']];
const mainWriters = new Set(), rewrote = [];
for (const m of rec.matchAll(/^[ \t]*\**writers?\b[ \t]*\**:?\**[ \t]*(.*)$/gim)) { const who = m[1].split(/\(|;|\.(?:\s|$)|\s-\s/)[0]; for (const [re, n] of KNOWN) if (re.test(who)) mainWriters.add(n); }
{ const old = (rec.match(/writer[^\n]{0,20}?(claude|codex|gpt|gemini|copilot)/i) || [])[1]; if (old) mainWriters.add(fam(old)); }
for (const m of rec.matchAll(/rows rewritten by (claude|codex|gpt|gemini|qwen|llama|mistral)[^\n]*(?:\n(?!\s*rows rewritten by)[^\n#]*)?/gi)) for (const r of m[0].replace(/rows rewritten by \w+/i, '').matchAll(/(\d+)(?:\s*(?:-|–|to)\s*(\d+))?/g)) rewrote.push([fam(m[1]), +r[1], +(r[2] || r[1])]);
const wroteIt = (model, row) => { const f = fam(model); return mainWriters.has(f) || rewrote.some(([w, lo, hi]) => w === f && row >= lo && row <= hi); };
const own = [], short = [];
const held = new Set(existsSync(join(dir, 'numbers.csv')) ? objs(join(dir, 'numbers.csv')).filter(r => r.result === 'held').map(r => r.row) : []);
claims.forEach((c, i) => {
  const n = String(i + 2), seen = [], yes = [], why = [];
  const qi = models.indexOf('qwen'), qr = qi >= 0 && by[qi][n], qwenRead = !!(qr && qr.verdict && !unread(qr) && (!qr.stamp || qr.stamp === stamp(c)));
  by.forEach((m, k) => { const r = m[n]; if (!r || !r.verdict || unread(r)) return;
    // the self-run Qwen: only where it is allowed, and its yes not where the quote has a figure the fact leaves out (the approved Qwen reads those)
    if (models[k].startsWith('local-')) { const l = localCounts(dir, c, r.verdict, qwenRead); if (l.short) short.push(n); if (!l.counts) return; }
    // A verdict with a stamp counts only for the wording it judged. One without (written before stamps) counts as before.
    if (wroteIt(models[k], i + 2)) { own.push(`row ${n}: ${models[k]} wrote it, so its verdict does not count`); return; }
    if (r.stamp && r.stamp !== stamp(c)) { stale.push(`row ${n}: ${models[k]} read an earlier wording`); return; } seen.push(models[k]);
    const ok = r.verdict === 'confirmed' && CHECKS.every(x => /^(yes|n\.a\.)/i.test(r[x] || ''));
    if (ok) yes.push(models[k]); else why.push(`${models[k]}: ${r.verdict}${r.verdict === 'confirmed' ? ' but ' + CHECKS.filter(x => !/^(yes|n\.a\.)/i.test(r[x] || '')).join('/') + ' not yes' : ''}${r.notes ? ' — ' + r.notes : r.disagreement_reason ? ' — ' + r.disagreement_reason : ''}`); });
  // A row held by the numbers check (a dose, threshold or time window with no second source) is not agreed, whatever the checkers said
  const seated = !!seat(seen);
  const status = seated && seen.length >= MIN && yes.length === seen.length ? (held.has(n) ? 'held' : 'agreed') : 'unresolved';
  if (status === 'unresolved') unresolved.push(`row ${n}: ${seen.length < MIN ? `only ${seen.length} of ${MIN} checkers` : !seated ? `no check by ${emptySeats(seen.map(familyOf)).join(' or ')}` : say(why.join(' | '))}`);
  out.push([n, status, q(seen.join(' ')), q(yes.join(' ')), q(why.join(' | '))].join(','));
});
writeFileSync(join(dir, 'consensus.csv'), out.join('\n') + '\n');
const nHeld = out.filter(l => /^\d+,held,/.test(l)).length;
console.log(`${dir}: ${claims.length} claims, ${claims.length - unresolved.length - nHeld} agreed${nHeld ? ` (${nHeld} more held by the numbers check)` : ''} by ${MIN}+ models (${models.join(', ') || 'no checks found'}), ${unresolved.length} unresolved`);
unresolved.slice(0, 60).forEach(u => console.log('  unresolved: ' + u));
stale.forEach(u => console.log('  set aside: ' + u));
own.forEach(u => console.log('  set aside: ' + u));
if (short.length) console.log(`  waiting for the approved Qwen, a figure in the quote is not in the fact: rows ${short.join(', ')}`);
