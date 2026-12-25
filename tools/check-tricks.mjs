// Memory tricks (Sofia, 12 Dec 2026: claude/understand-link-memorise.md). A trick is only for a fact with no sourced reason
// (a story point tagged "memorise"), is shown after the fact, never instead of it, and is checked like a card.
// This is the script part: the AI part (two checkers, planted wrong tricks) comes next and reuses the card machinery.
//   node tools/check-tricks.mjs <folder>        checks <folder>/tricks.json
//   node tools/check-tricks.mjs content/open    checks every tricks.json and the pun ledger across Mess
//
// tricks.json: { "topic": "Hypertension", "writer": "claude", "written": "2026-12-13",
//   "tricks": [ { "id": "hbp-coat", "type": "scene|acronym|palace|number|odd-one-out", "trick": "the words",
//                 "fact": "the plain fact", "rows": [2], "map": [["the clinic coat", "row 2: 140/90 by a professional"], ...],
//                 "pun": "optional: the pun it leans on, so no other trick reuses it" } ] }
// Rules checked here: rows exist, are agreed and not held; each row is a story point tagged memorise; every number in the
// trick or the fact is in its rows; a qualifier in the rows ("usually", "at least", "may") is kept in the fact; the map has
// an entry per element and covers every row; no "because"/"so"/"due to" (a trick that hints at a cause makes a claim);
// one trick per row; puns are not reused anywhere in Mess.
import { pathToFileURL } from 'node:url';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^﻿/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows; };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const nums = (s) => (String(s).replace(/(\d),(\d{3})/g, '$1$2').match(/\d+(\.\d+)?/g) || []);
const QUALS = ['usually', 'at least', 'may', 'can', 'often', 'about', 'around', 'more than', 'less than', 'under', 'over', 'or higher', 'or more'];
const CAUSE = /\b(because|so that|due to|caused by|causes|that's why|which is why)\b/i;
const TYPES = ['scene', 'acronym', 'palace', 'number', 'odd-one-out'];
const sentence = (c) => [c.subject, c.relation, c.object, c.condition_or_population].filter(Boolean).join(' ');
const has = (text, w) => new RegExp(`\\b${w}\\b`, 'i').test(text);

export function checkFolder(dir) {
  const errs = [], E = (m) => errs.push(m);
  let file; try { file = JSON.parse(readFileSync(join(dir, 'tricks.json'), 'utf8')); } catch (e) { return { errs: [`tricks.json is not valid JSON: ${e.message}`], puns: [] }; }
  if (!file || !Array.isArray(file.tricks)) return { errs: ['tricks.json needs "tricks": [...]'], puns: [] };
  if (!file.writer) E('tricks.json needs "writer"');
  const rows = existsSync(join(dir, 'statements.csv')) ? objs(join(dir, 'statements.csv')) : [];
  const cons = existsSync(join(dir, 'consensus.csv')) ? new Map(objs(join(dir, 'consensus.csv')).map(c => [Number(c.row), c.status])) : new Map();
  if (existsSync(join(dir, 'numbers.csv'))) for (const n of objs(join(dir, 'numbers.csv'))) if (n.result === 'held') cons.set(Number(n.row), 'held');
  const learn = new Map(); if (existsSync(join(dir, 'story.json'))) { const st = JSON.parse(readFileSync(join(dir, 'story.json'), 'utf8')); for (const s of st.steps || []) for (const p of [...(s.pts || []), ...(s.more || [])]) if (p && p.learn) learn.set(p.row, p.learn); }
  const seenRow = new Map(), seenId = new Set(), puns = [];
  for (const t of file.tricks) { const w = `trick ${t.id || '?'}`;
    if (!t.id || seenId.has(t.id)) E(`${w}: needs a unique id`); seenId.add(t.id);
    if (!TYPES.includes(t.type)) E(`${w}: type must be one of ${TYPES.join(', ')}`);
    if (!t.trick || !t.fact) { E(`${w}: needs "trick" and "fact"`); continue; }
    if (!Array.isArray(t.rows) || !t.rows.length) { E(`${w}: needs "rows"`); continue; }
    const cs = []; for (const r of t.rows) { const c = rows[r - 2];
      if (!c) { E(`${w}: there is no row ${r}`); continue; }
      if (cons.get(r) !== 'agreed') E(`${w}: row ${r} is ${cons.get(r) || 'not checked'}, not agreed; tricks only go on agreed, unheld rows`);
      if (learn.get(r) !== 'memorise') E(`${w}: row ${r} is ${learn.get(r) ? `tagged ${learn.get(r)}` : 'not a tagged story point'}; tricks only go on points tagged memorise (teach the reason or the link instead)`);
      if (seenRow.has(r)) E(`${w}: row ${r} already has trick ${seenRow.get(r)}; one trick per fact`); seenRow.set(r, t.id); cs.push(c); }
    const pool = new Set(cs.flatMap(c => nums(sentence(c) + ' ' + c.source_quote)));
    for (const [what, text] of [['trick', t.trick], ['fact', t.fact]]) { for (const n of nums(text)) if (!pool.has(n)) E(`${w}: the ${what} has the number ${n}, which is not in its rows`); if (CAUSE.test(text)) E(`${w}: the ${what} says "${text.match(CAUSE)[0]}": a trick never gives a cause the rows don't`); }
    const rowText = cs.map(sentence).join(' ');
    for (const q of QUALS) if (has(rowText, q) && !has(t.fact, q)) E(`${w}: the rows say "${q}" and the fact has lost it`);
    if (!Array.isArray(t.map) || t.map.length < 2 || t.map.some(m => !Array.isArray(m) || m.length !== 2 || !m[0] || !m[1])) { E(`${w}: "map" needs at least 2 [element, what it stands for] pairs`); continue; }
    for (const [el] of t.map) if (!t.trick.toLowerCase().includes(String(el).toLowerCase())) E(`${w}: map element "${el}" is not in the trick`);
    for (const r of t.rows) if (!t.map.some(([, s]) => new RegExp(`\\brow ${r}\\b`).test(s))) E(`${w}: no map entry points to row ${r}`);
    if (t.pun) puns.push([String(t.pun).toLowerCase().trim(), `${dir}:${t.id}`]); }
  return { errs, puns, n: file.tricks.length };
}

const find = (d) => existsSync(join(d, 'tricks.json')) ? [d] : readdirSync(d).filter(x => statSync(join(d, x)).isDirectory() && x !== 'sources').flatMap(x => find(join(d, x)));
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = process.argv[2]; if (!root || !existsSync(root)) { console.log('✗ give a folder'); process.exit(1); }
  let bad = 0; const ledger = new Map();
  for (const d of find(root)) { const r = checkFolder(d);
    for (const [p, where] of r.puns) { if (ledger.has(p)) { r.errs.push(`pun "${p}" is already used by ${ledger.get(p)}: no repeated puns`); } else ledger.set(p, where); }
    if (r.errs.length) { bad++; console.log(`✗ ${d}: ${r.errs.length} to fix`); r.errs.forEach(e => console.log('  fix: ' + e)); } else console.log(`✓ ${d}: ${r.n} trick(s) pass the script check (still need two checkers)`); }
  process.exit(bad ? 1 : 0);
}
