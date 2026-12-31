// Build the Bedside case cards (app/js/game/bedside.js) from content/open/cases/<id>/card.json.
// A card never holds a clinical fact of its own: every patient line, finding, result, the observations, the real-case
// text, the intro and the right answers name the agreed statement rows they rest on ("rows"), and this tool copies
// each row's exact quote into the line's "q". The card's own wording (first-person lines, notes, the game's choices)
// is then read by two checker families that are not its writer, like a story's summaries (ai-factcheck --story
// reads a case folder through this tool's --items). Only a card with every row agreed and every line confirmed by
// two families, with no dispute from any, goes into app/assets/cases.js, as status "checked".
// Usage: node tools/build-case.mjs [content/open/cases/<id> ...]   (default: every case folder)
//        --check: change nothing; exit 1 if app/assets/cases.js is out of date (a card still being checked is listed, not an error)
//        --items <file>: write the lines to read ({writer, items}) for one folder, even before it is agreed
import { pathToFileURL } from 'node:url';
import { unread } from './check-record.mjs'; // an "incomplete" verdict is no reading yet
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { seat, blocked } from './checkers.mjs';
import { heldRows } from './audit-holds.mjs';

const ROOT = 'content/open/cases', OUT = 'app/assets/cases.js';
const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^\uFEFF/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const sentence = (o) => [o.subject, o.relation, o.object].join(' ').replace(/\s+;/g, ';').replace(/\s+/g, ' ').trim().replace(/[.;]\s*$/, '');
// A line may leave a number out, but may not bring one in (the case's own numbers come only from its rows).
const nums = (s) => new Set((String(s).match(/\d+(?:[.,/]\d+)*/g) || []).map(x => x.replace(/,/g, '')));
// Verdicts match on a line's text, so the choices and the topic facts are part of the next step's line: change either and it is read again.
const choices = (dp) => `Marked right: ${dp.options.find(x => x.id === dp.right).label}. Marked wrong: ${dp.options.filter(x => x.id !== dp.right).map(x => x.label).join('; ')}.`;
const KEYS = { ask: ['say', 'note'], exam: ['res'], tests: ['res'] };

export function build(dir) {
  const errs = [], E = (m) => errs.push(m), items = [];
  let cd; try { cd = JSON.parse(readFileSync(join(dir, 'card.json'), 'utf8')); } catch (e) { return { dir, errs: [`card.json won't parse: ${e.message}`], items }; }
  if (!cd.writer) E('card.json doesn\'t say who wrote it ("writer")');
  if (!cd.id || cd.id !== dir.split('/').filter(Boolean).pop()) E('"id" must be the folder name');
  for (const f of ['statements.csv', 'consensus.csv']) if (!existsSync(join(dir, f))) return { dir, errs: [...errs, `${f} is missing, so no row can be shown to be agreed`], items, card: cd };
  const claims = objs(join(dir, 'statements.csv')), cons = new Map(objs(join(dir, 'consensus.csv')).map(c => [Number(c.row), c.status]));
  const quote = (r) => (claims[r - 2] || {}).source_quote || '';
  const rowsOk = (rows, where) => { if (!Array.isArray(rows) || !rows.length || rows.some(r => !Number.isInteger(r))) { E(`${where}: needs "rows", the agreed statement rows it rests on`); return false; }
    let ok = true; for (const r of rows) { const c = claims[r - 2]; if (!c) { E(`${where}: there is no statement row ${r}`); ok = false; } else if (!c.source_quote) { E(`${where}: row ${r} has no quote`); ok = false; } else if (cons.get(r) !== 'agreed') { E(`${where}: row ${r} is not agreed by two checkers (${cons.get(r) || 'not checked'})`); ok = false; } } return ok; };
  const item = (kind, text, rows, where, own = text, more = []) => { if (!text) return; const from = [...rows.map(r => claims[r - 2]).filter(Boolean), ...more], known = new Set(from.flatMap(c => [...nums(sentence(c)), ...nums(c.source_quote)]));
    for (const n of nums(own)) if (!known.has(n)) E(`${where}: the number ${n} is not in its rows`);
    items.push({ kind, summary: text, claims: from.map(c => ({ claim: sentence(c), guideline_quote: c.source_quote })) }); };
  const q = (rows) => rows.map(quote).join(' … ');
  if (cd.hold) E(`held: ${cd.hold}`); // off the site until the "hold" line is taken out of card.json
  const out = { id: cd.id, status: 'checked', title: cd.title, missedInRealLife: !!cd.missedInRealLife, source: cd.source };
  if (!cd.source || !cd.source.cite || !cd.source.licence || !cd.source.via) E('"source" needs cite, licence and via (the credit the report and GTAgentClinic ask for)');
  const p = cd.patient || {}; if (!p.name || !p.initials || !p.age || !p.intro || !p.clock) E('"patient" needs name (made up), initials, age, intro and clock');
  if (rowsOk(p.rows, 'patient intro')) item('short case line: how the patient arrives', p.intro, p.rows, 'patient intro');
  out.patient = { name: p.name, initials: p.initials, age: p.age, sex: p.sex, intro: p.intro, clock: p.clock };
  const o = cd.obs || {}; if (rowsOk(o.rows, 'obs')) { item('short case line: the observations', o.text, o.rows, 'obs');
    for (const k of ['hr', 'bp', 'rr', 'spo2', 'temp', 'gcs']) if (o[k] != null && !String(o.text || '').includes(String(o[k]).replace(/%$/, ''))) E(`obs: ${k} ${o[k]} is not in the obs "text" the checkers read`); }
  out.obs = { ...Object.fromEntries(['hr', 'bp', 'rr', 'spo2', 'temp', 'gcs'].filter(k => o[k] != null).map(k => [k, String(o[k])])), high: o.high || [], q: q(o.rows || []), row: (o.rows || []).map(r => `${cd.id}#${r}`).join(' ') };
  for (const part of ['ask', 'exam', 'tests']) { out[part] = []; const ids = new Set();
    for (const a of cd[part] || []) { const w = `${part} "${a.id}"`; if (!a.id || ids.has(a.id)) E(`${w}: needs its own id`); ids.add(a.id); if (!a.label) E(`${w}: needs a label`);
      if (!KEYS[part].every(k => a[k])) E(`${w}: needs ${KEYS[part].join(' and ')}`);
      if (rowsOk(a.rows, w)) for (const k of KEYS[part]) item(`short case line: ${part === 'ask' ? (k === 'say' ? "the patient's own words (first person)" : "the doctor's note of the answer") : part === 'exam' ? 'an examination finding' : 'a test result'}, for "${a.label}"`, a[k], a.rows, w);
      const { rows, ...rest } = a; out[part].push({ ...rest, q: q(rows || []), row: (rows || []).map(r => `${cd.id}#${r}`).join(' ') }); } }
  if (!out.ask.length) E('a card needs at least one "ask"');
  // Game text: calls and worsening lines carry no clinical fact of their own; the checkers read them all the same.
  out.calls = (cd.calls || []).map(c => { for (const k of ['say', 'sayAfter']) if (c[k]) items.push({ kind: 'game text: a phone call reply (must add no clinical fact)', summary: `${c.label}: ${c[k]}`, claims: [] }); return c; });
  if (cd.worsen) { out.worsen = cd.worsen; cd.worsen.forEach(w => items.push({ kind: 'game text: a line when the patient gets worse (must add no clinical fact)', summary: w.say, claims: [] })); }
  const dx = cd.dx || {}; if (!Array.isArray(dx.options) || !dx.options[dx.right]) E('"dx" needs options and "right" (an index)');
  else if (rowsOk(dx.rows, 'dx')) item(`the case's diagnosis (the right one of the choices: ${dx.options.join(', ')})`, dx.text, dx.rows, 'dx');
  out.dx = { options: dx.options, right: dx.right };
  const dp = cd.dispo || {}, opts = Array.isArray(dp.options) ? dp.options : [], right = opts.find(x => x.id === dp.right);
  if (!right) E('"dispo" needs options and "right" (an option id)');
  if (opts.length < 3) E('"dispo" needs at least three next steps');
  if (opts.some(x => !x.id || !String(x.label || '').trim()) || new Set(opts.map(x => x.id)).size < opts.length || new Set(opts.map(x => String(x.label).trim().toLowerCase())).size < opts.length) E('"dispo": every next step needs its own id and its own label');
  // B1: one patient shows what happened, not what to do. The right next step also rests on agreed rows of its topic ("topic": {"folder", "rows"}).
  const tp = dp.topic || {}, td = join(ROOT, '..', String(tp.folder || '')), facts = [];
  if (!/^[a-z0-9-]+$/.test(tp.folder || '') || !Array.isArray(tp.rows) || !tp.rows.length || !existsSync(join(td, 'consensus.csv'))) E('"dispo" needs "topic": the folder and the agreed rows its right next step rests on');
  else { const tc = objs(join(td, 'statements.csv')), ts = new Map(objs(join(td, 'consensus.csv')).map(c => [Number(c.row), c.status])), held = new Set([...heldRows(td), ...(existsSync(join(td, 'numbers.csv')) ? objs(join(td, 'numbers.csv')).filter(r => /^held/.test(r.result || '')).map(r => Number(r.row)) : [])]);
    for (const r of tp.rows) if (!tc[r - 2] || ts.get(r) !== 'agreed' || held.has(r)) E(`dispo: ${tp.folder} row ${r} is not an agreed row that can show`); else facts.push(tc[r - 2]); }
  // the wrong choices may carry a number of their own (a wrong dose); the reason and the right choice may not
  if (right && rowsOk(dp.rows, 'dispo')) item(`why the right next step is "${right.label}" (the other choices: ${opts.filter(x => x.id !== dp.right).map(x => x.label).join(', ')})`, `${dp.text} [${choices(dp)} It rests on: ${facts.map(sentence).join('. ')}.]`, dp.rows, 'dispo', `${dp.text} ${right.label}`, facts);
  out.dispo = { options: dp.options, right: dp.right };
  const re = cd.real || {}; if (rowsOk(re.rows, 'real')) item('short case line: what happened in the real case', re.text, re.rows, 'real');
  out.real = { text: re.text, q: (re.rows || []).map(quote) };
  out.learn = cd.learn || [];
  // Who has read the card's lines, as they stand now (storycheck.<reader>.csv from ai-factcheck --story).
  const readers = readdirSync(dir).filter(f => /^storycheck\.[a-z0-9-]+\.csv$/.test(f)).map(f => ({ name: f.split('.')[1], by: new Map(objs(join(dir, f)).filter(r => !unread(r)).map(r => [r.text, r])) }));
  const conf = [], dis = [];
  for (const { name, by } of readers) { if (name === cd.writer) { E(`storycheck.${name}.csv: the writer of a card can't be its checker`); continue; }
    const bad = items.filter(x => by.has(x.summary) && by.get(x.summary).verdict !== 'confirmed');
    for (const x of bad) E(`${name} disputes: "${x.summary.slice(0, 90)}" (${by.get(x.summary).notes || ''})`);
    if (bad.length) dis.push(name); else if (items.every(x => by.has(x.summary))) conf.push(name); }
  const sat = seat(conf, [cd.writer]), block = blocked(dis, [cd.writer]);
  if (!sat) E(`the card's ${items.length} lines need two checker families that read every line as it stands (have: ${conf.join(', ') || 'none'}). Run: node tools/ai-factcheck.mjs ${dir} --story --provider <provider>`);
  return { dir, errs: errs.concat(block.length && !errs.some(e => / disputes: /.test(e)) ? [`disputed by ${block.join(', ')}`] : []), items, card: out, writer: cd.writer };
}

const HEAD = `// Bedside case cards (app/js/game/bedside.js). BUILD writes these; the format is in
// /mnt/project-files/build-app/games/bedside/teardown.md ("Case card format").
// A case is played only when status is "checked": every clinical line has its exact quote (q)
// and its agreed row (row), and both checkers agreed. With no checked case, Bedside stays hidden.
// Built by tools/build-case.mjs from content/open/cases/<id>/card.json. Do not edit by hand.
`;
const render = (cards) => HEAD + (cards.length ? `const CASES = [\n${cards.map(c => '  ' + JSON.stringify(c)).join(',\n')}\n];\n` : 'const CASES = [];\n');

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), CHECK = args.includes('--check'), itemsOut = args.includes('--items') ? args[args.indexOf('--items') + 1] : '';
  const dirs = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--items');
  const all = existsSync(ROOT) ? readdirSync(ROOT).map(d => join(ROOT, d)).filter(d => existsSync(join(d, 'card.json'))).sort() : [];
  const res = (dirs.length ? dirs : all).map(d => build(d.replace(/\/$/, '')));
  if (itemsOut && res[0]) writeFileSync(itemsOut, JSON.stringify({ writer: res[0].writer || '', items: res[0].items }));
  // cases.js holds every case folder's card that passes, whichever folders this run named
  const ready = all.map(d => res.find(r => r.dir === d) || build(d)).filter(r => !r.errs.length).map(r => r.card);
  const js = render(ready), cur = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
  for (const r of res) console.log(r.errs.length ? `✗ ${r.dir}: not playable yet\n  - ${r.errs.join('\n  - ')}` : `✓ ${r.dir}: checked, ${r.items.length} lines confirmed by two checker families`);
  if (CHECK) { if (js !== cur) { console.log(`✗ ${OUT} is out of date. Run: node tools/build-case.mjs`); process.exit(1); } process.exit(0); }
  if (js !== cur) { writeFileSync(OUT, js); console.log(`wrote ${OUT}: ${ready.length} case(s)`); }
}
