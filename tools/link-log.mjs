// The link log: every agreed statement that names another condition, for Paths (claude/chapters-plan.md, section 5).
//   node tools/link-log.mjs [folder]   writes (to the folder, for the test) content/open/link-log.csv and content/open/link-targets-missing.md
// Agreed rows only: a row is in the log only if it is in app/assets/evidence.js (two models that didn't write it
// confirmed its current wording; see tools/build-evidence.mjs), so run build-evidence first. tests/link-log.test.js
// fails when the log is out of date, so it is re-run whenever a topic's rows are agreed.
// Names come from the topic web (app/assets/topics.js: names, also-called, linked topics) and the condition names of
// the GMC MLA content map (app/assets/curricula.js). A name only counts as a whole word; a topic's own names don't count.
// The kind is set by rule from the row's step and wording, never by a model: looks like, leads to, comes from,
// treated together, or mentions (when no rule fits; read the row). Nobody adds a link by hand.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OPEN = join(ROOT, 'content', 'open'), OUT = process.argv[2] || OPEN;
const load = (f, name) => { const c = {}; vm.runInNewContext(readFileSync(join(ROOT, f), 'utf8') + `;this.out=${name}`, c); return c.out; };
const csv = (text) => { const rows = []; let row = [], f = '', q = false; text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; }
  if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (file) => { const rows = csv(readFileSync(file, 'utf8')), head = rows.shift().map(x => x.trim().toLowerCase()); return rows.map(r => Object.fromEntries(head.map((k, i) => [k, (r[i] || '').trim()]))); };
const q = (s) => /[",\n]/.test(s) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);

// ---- Which rows are agreed: exactly those in evidence.js (same id rule as build-evidence.mjs) ----
const EVIDENCE = load('app/assets/evidence.js', 'EVIDENCE'), agreedIds = new Set(Object.values(EVIDENCE).flat().map(x => x.id));
const idOf = (s) => 'open-' + createHash('sha256').update([s.topic, s.step, s.subject, s.relation, s.object, s.source_id, s.source_at].join('\u001f')).digest('hex').slice(0, 16);

// ---- Names ----
const names = new Map(); // lower-case name -> { topic, listed }
const add = (n, topic, listed) => { n = String(n || '').trim(); if (n.length < 3 && !/^[A-Z]{2,}$/.test(n)) return; const k = n.toLowerCase(); if (!names.has(k) || listed && !names.get(k).listed) names.set(k, { name: n, topic, listed }); };
const raw = load('app/assets/topics.js', 'TOPIC_RAW').split('\n').filter(l => l.includes('|')).map(l => l.split('|'));
const listed = new Set(raw.map(r => r[0].trim()));
for (const [name, also] of raw) { add(name, name.trim(), true); for (const a of (also || '').split(',')) add(a, name.trim(), true); }
for (const r of raw) for (const t of (r[3] || '').split(',').map(x => x.trim()).filter(Boolean)) if (!listed.has(t)) add(t, t, false);
const GMC = load('app/assets/curricula.js', 'CURRICULA').gmc2026;
for (const list of Object.values(GMC.areas)) for (const [cond, mess] of list) {
  const short = cond.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  if ((mess || []).length) continue; // the map already points this condition at Mess topics
  add(short, short, false);
}
// a folder may name its topic by an alias ("Type 2 diabetes"): resolve it to the listed topic before any comparison (review on #378)
const canon = (t) => { const n = names.get(String(t || '').trim().toLowerCase()); return n && n.listed ? n.topic : String(t || '').trim(); };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const finders = [...names.values()].sort((a, b) => b.name.length - a.name.length)
  .map(n => ({ ...n, re: new RegExp(`(^|[^A-Za-z0-9-])${esc(n.name)}(?![A-Za-z0-9-])`, /^[A-Z0-9-]{2,5}s?$/.test(n.name) ? '' : 'i') }));

// ---- Kinds, by rule ----
const CAUSE = /\b(cause[sd]?|caused by|due to|result(s|ed)? (from|in)|lead(s|ing)? to|risk (factor|of)|increase[sd]? the risk|more likely|complicat\w*|trigger\w*|after|develop\w*)\b/i;
const kindOf = (s, inSubject) => {
  const all = `${s.subject} ${s.relation} ${s.object}`;
  if (/differential/i.test(s.step) || /\b(mistaken|mimic\w*|confused|similar|look(s)? like|resembl\w*|differential)\b/i.test(all)) return 'looks like';
  if (/complications|consequences|prognosis/i.test(s.step) && !inSubject) return 'leads to';
  if (/risk factors/i.test(s.step) && !inSubject) return 'comes from';
  if (CAUSE.test(s.relation + ' ' + s.object)) return inSubject ? 'comes from' : 'leads to';
  if (/management|indications/i.test(s.step)) return 'treated together';
  return 'mentions';
};

// ---- The log ----
const written = new Set(), log = [];
const folders = readdirSync(OPEN, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort();
const rowsOf = {};
for (const f of folders) { const sf = join(OPEN, f, 'statements.csv'); if (!existsSync(sf)) continue;
  rowsOf[f] = objs(sf).map((s, i) => ({ ...s, row: i + 2, agreed: agreedIds.has(idOf(s)), topic: canon(s.topic) }));
  if (rowsOf[f].some(s => s.agreed)) rowsOf[f].forEach(s => written.add(s.topic)); }
for (const f of Object.keys(rowsOf)) for (const s of rowsOf[f].filter(x => x.agreed)) {
  const own = new Set([...names.values()].filter(n => n.topic === s.topic).map(n => n.name.toLowerCase())); own.add(s.topic.toLowerCase());
  let text = `${s.subject} ${s.relation} ${s.object}`; const seen = new Set();
  for (const n of finders) {
    const m = text.match(n.re); if (!m) continue;
    text = text.replace(n.re, (x, p) => p + ' '.repeat(x.length - p.length)); // a longer name wins over a name inside it
    if (own.has(n.name.toLowerCase()) || n.topic === s.topic || seen.has(n.topic)) continue; seen.add(n.topic);
    const inSubject = n.re.test(s.subject);
    log.push({ from: s.topic, to: n.topic, status: written.has(n.topic) ? 'written' : n.listed ? 'listed, no agreed statements' : 'not in Mess', kind: kindOf(s, inSubject), folder: f, row: s.row, step: s.step, matched: m[0].replace(/^[^A-Za-z0-9]/, ''), statement: `${s.subject} ${s.relation} ${s.object}`.replace(/\s+/g, ' ').trim(), quote: s.source_quote, source: s.source });
  }
}
log.sort((a, b) => a.from.localeCompare(b.from) || a.to.localeCompare(b.to) || a.row - b.row);
const head = ['from_topic', 'to_topic', 'to_status', 'kind', 'folder', 'row', 'step', 'matched', 'statement', 'quote', 'source'];
writeFileSync(join(OUT, 'link-log.csv'), [head.join(','), ...log.map(l => [l.from, l.to, l.status, l.kind, l.folder, l.row, l.step, l.matched, l.statement, l.quote, l.source].map(q).join(','))].join('\n') + '\n');

// ---- Links to topics Mess hasn't written ----
const miss = {}; for (const l of log.filter(l => l.status !== 'written')) (miss[l.to] ||= { status: l.status, from: new Set(), rows: [] }, miss[l.to].from.add(l.from), miss[l.to].rows.push(`${l.folder} ${l.row} (${l.kind})`));
const order = Object.entries(miss).sort((a, b) => b[1].from.size - a[1].from.size || b[1].rows.length - a[1].rows.length || a[0].localeCompare(b[0]));
writeFileSync(join(OUT, 'link-targets-missing.md'), [
  '# Links to topics Mess has not written yet', '',
  'Built by `node tools/link-log.mjs` from agreed rows only (the ones in app/assets/evidence.js). Do not edit by hand.',
  'Most-linked first: a topic many written topics point at closes more chains for Paths (claude/chapters-plan.md).',
  '"listed" means the topic web has it but no statement about it is agreed yet; "not in Mess" means only the GMC map names it.',
  'Kinds are set by rule from the row\'s step and wording: read the row before building on one.', '',
  '| Topic | Status | Linked from | Rows (folder, row, kind) |', '|---|---|---|---|',
  ...order.map(([t, m]) => `| ${t} | ${m.status} | ${[...m.from].sort().join(', ')} | ${m.rows.join('; ')} |`), ''].join('\n'));
const kinds = log.reduce((o, l) => (o[l.kind] = (o[l.kind] || 0) + 1, o), {});
console.log(`✓ content/open/link-log.csv: ${log.length} links from ${new Set(log.map(l => l.from)).size} topics (${Object.entries(kinds).map(([k, n]) => `${n} ${k}`).join(', ')}); ${order.length} target topics not written yet, in content/open/link-targets-missing.md`);
