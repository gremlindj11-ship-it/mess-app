// Partner-mode OSCE stations: list each station's clinical lines for the two checkers, and say when a station is ready.
// content/open/osce/<id>/station.json holds one station. The patient is made up, so their answers carry no source. Every
// clinical line (why a question matters, a differential, an examiner's answer) names the statement rows it rests on, as
// "topic-folder 12; other-folder 7". A plain communication step that states no medical fact says "not clinical".
// statements.csv in the station's folder is a copy of the rows it names, made here, so the checkers' tool can read them.
// A station is ready only when every named row is agreed and two checker families that are not its writer confirmed
// every line as it stands, with no dispute from any (ai-factcheck --story reads the folder through --items).
// content/open/lines/<id>/station.json holds loose lines instead (a game round, a reel): {writer, id, title, about, lines: [[where, text, rows]]}.
// Usage: node tools/build-osce.mjs [content/open/osce/<id> ...]   (default: every station)
// Ready stations go into app/assets/histories.js (app: partner mode) with checked: true; the rest stay out.
//        --check: change nothing; exit 1 if a statements.csv copy or histories.js is out of date
//        --items <file>: write the lines to read ({writer, items}) for one folder
import { pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { seat, blocked } from './checkers.mjs';

const ROOT = 'content/open/osce', NONE = 'not clinical', OUT = 'app/assets/histories.js';
const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^\uFEFF/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f.replace(/\r$/, '')); rows.push(row); row = []; f = ''; } else f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.length > 1); };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const sentence = (o) => [o.subject, o.relation, o.object].join(' ').replace(/\s+;/g, ';').replace(/\s+/g, ' ').trim().replace(/[.;]\s*$/, '');
const nums = (s) => String(s).match(/\d+(?:[.,/]\d+)*/g) || [];
const cell = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
const COPY = ['topic', 'subject', 'relation', 'object', 'source', 'source_version', 'source_url', 'source_quote', 'source_id', 'from'];

const cache = new Map();
const topic = (f) => { if (!cache.has(f)) { const d = join('content/open', f), s = join(d, 'statements.csv'), c = join(d, 'consensus.csv');
  cache.set(f, { rows: existsSync(s) ? objs(s) : [], status: new Map(existsSync(c) ? objs(c).map(x => [Number(x.row), x.status]) : []) }); } return cache.get(f); };

export function build(dir) {
  const errs = [], E = (m) => errs.push(m), items = [], used = new Map();
  let st; try { st = JSON.parse(readFileSync(join(dir, 'station.json'), 'utf8')); } catch (e) { return { dir, errs: [`station.json won't parse: ${e.message}`], items, copy: '' }; }
  if (!st.writer) E('station.json doesn\'t say who wrote it ("writer")');
  const line = (kind, text, src, where) => {
    if (!src) return E(`${where}: names no row. Give one, cut the line, or say "${NONE}" if it states no medical fact`);
    if (src === NONE) return items.push({ kind: `${kind}. It should be a plain step that adds no medical fact`, summary: text, claims: [] });
    const claims = [];
    for (const r of src.split(/\s*;\s*/)) { const m = r.match(/^([a-z0-9-]+) (\d+)$/), t = m && topic(m[1]), c = t && t.rows[m[2] - 2];
      if (!c || !c.source_quote) { E(`${where}: there is no row "${r}" with a quote`); continue; }
      if (t.status.get(Number(m[2])) !== 'agreed') E(`${where}: row ${r} is not agreed yet`);
      used.set(r, c); claims.push({ claim: sentence(c), guideline_quote: c.source_quote }); }
    const known = new Set(claims.flatMap(c => [...nums(c.claim), ...nums(c.guideline_quote)]));
    for (const n of nums(text.replace(/\b(?:CO|SpO)2\b/gi, ''))) if (!known.has(n) && n !== '999') E(`${where}: the number ${n} is not in its rows`);
    items.push({ kind, summary: text, claims }); };
  const who = 'an OSCE practice station with a made-up patient';
  for (const [, qs] of st.hx || []) for (const [id, ask, , why, src] of qs) if (why) line(`${who}: why asking "${ask}" matters`, why, src, `history "${id}"`);
  for (const [dx, yes, no, src] of st.ddx || []) line(`${who}: a possible diagnosis. What this patient has or lacks is made up, so judge only whether the features named fit the diagnosis`, `${dx}. For: ${yes}. Against: ${no}.`, src, `differential "${dx}"`);
  for (const [q, as] of st.qs || []) for (const [a, src] of as) line(`${who} (the patient has: ${st.dx}): one point of the answer to "${q}"`, a, src, `answer "${a.slice(0, 40)}"`);
  // content/open/lines/<id>: short lines from a game or a reel, each with its rows. Read the same way, and never put in the app from here
  for (const [where, text, src] of st.lines || []) line(`${st.about}: ${where}`, text, src, `line "${text.slice(0, 40)}"`);
  const readers = readdirSync(dir).filter(f => /^storycheck\.[a-z0-9-]+\.csv$/.test(f)).map(f => ({ name: f.split('.')[1], by: new Map(objs(join(dir, f)).map(r => [r.text, r])) })), conf = [], dis = [];
  for (const { name, by } of readers) { const bad = items.filter(x => by.has(x.summary) && by.get(x.summary).verdict !== 'confirmed');
    for (const x of bad) E(`${name} disputes: "${x.summary.slice(0, 90)}" (${by.get(x.summary).notes || ''})`);
    if (bad.length) dis.push(name); else if (items.every(x => by.has(x.summary))) conf.push(name); }
  if (!seat(conf, [st.writer])) E(`its ${items.length} lines need two checker families that read every line as it stands (have: ${conf.join(', ') || 'none'})`);
  if (blocked(dis, [st.writer]).length && !errs.some(e => / disputes: /.test(e))) E(`disputed by ${dis.join(', ')}`);
  const copy = COPY.map(cell).join(',') + '\n' + [...used].sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })).map(([from, c]) => COPY.map(k => cell(k === 'from' ? from : c[k])).join(',')).join('\n') + '\n';
  return { dir, errs, items, copy, writer: st.writer, station: st };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), CHECK = args.includes('--check'), out = args.includes('--items') ? args[args.indexOf('--items') + 1] : '';
  const named = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--items').map(d => d.replace(/\/$/, ''));
  const res = (named.length ? named : existsSync(ROOT) ? readdirSync(ROOT).map(d => join(ROOT, d)).filter(d => existsSync(join(d, 'station.json'))).sort() : []).map(build);
  if (out && res[0]) writeFileSync(out, JSON.stringify({ writer: res[0].writer || '', items: res[0].items }));
  let stale = 0;
  for (const r of res) { const p = join(r.dir, 'statements.csv'), old = !existsSync(p) || readFileSync(p, 'utf8') !== r.copy;
    if (old && CHECK) { stale++; console.log(`✗ ${p} is out of date. Run: node tools/build-osce.mjs`); } else if (old) writeFileSync(p, r.copy);
    console.log(r.errs.length ? `… ${r.dir}: not ready\n  - ${r.errs.join('\n  - ')}` : `✓ ${r.dir}: ready, ${r.items.length} lines confirmed by two checker families`); }
  // histories.js holds every ready station, whichever folders this run named
  if (existsSync(OUT)) { const cur = readFileSync(OUT, 'utf8'), all = existsSync(ROOT) ? readdirSync(ROOT).map(d => join(ROOT, d)).filter(d => existsSync(join(d, 'station.json'))).sort() : [];
    const ready = all.map(d => res.find(r => r.dir === d) || build(d)).filter(r => !r.errs.length).map(({ station: { writer, ...s } }) => ({ checked: true, ...s }));
    const js = cur.slice(0, cur.indexOf('const HISTORIES')) + `const HISTORIES = [${ready.length ? '\n' + ready.map(s => '  ' + JSON.stringify(s)).join(',\n') + '\n' : ''}];\n`;
    if (js !== cur) { if (CHECK) { stale++; console.log(`✗ ${OUT} is out of date. Run: node tools/build-osce.mjs`); } else { writeFileSync(OUT, js); console.log(`wrote ${OUT}: ${ready.length} station(s)`); } } }
  process.exit(stale ? 1 : 0);
}
