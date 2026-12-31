// Build a topic's story from its agreed claims. A story never holds a fact of its own: every point names
// the claim row it comes from, and this tool refuses a row that two checkers have not agreed.
//
// Source: content/<area>/<condition>/story.json  (written with story-plan.md beside it)
// Output: that topic's entry in app/assets/stories.js, between "// built:<topic>" markers.
//
// Run:  node tools/build-story.mjs content/<area>/<condition>          build one and write it
//       node tools/build-story.mjs content                             build every story.json found
//       add --check to change nothing: exit 1 if anything is wrong or app/assets/stories.js is out of date
//
// story.json:
// { "topic": "Exact Mess topic name", "shape": "mechanism|presentation|comparison|emergency|drug",
//   "from": "NICE NG196", "covers": "It covers ...", "not_covered": "It does not cover ...",
//   "idea": "One or two sentences everything hangs off", "idea_rows": [2, 3],
//   "steps": [ { "h": "Heading", "bridge": "How this follows from the last step",
//       "pts":  [ { "row": 16, "short": "Shorter wording", "why": "Why it matters" },   full wording = the claim itself
//                 { "row": 21, "kind": "wrong" } ],                                    "Often thought ... In fact ..."
//       "more": [ { "row": 7, "kind": "aid", "text": "Memory aid ..." }, { "row": 9 } ],
//       "table": { "cap": "", "head": ["", ""], "rows": [["", ""]], "claims": [16, 17], "rule": "The one feature that tells them apart" },
//       "read_more": [ { "t": "NHS: High blood pressure", "url": "https://www.nhs.uk/..." } ],   optional, sources in content/rights.json only
//       "flow":  { "cap": "", "claims": [55, 56], "steps": [ { "t": "A box" }, { "ask": "A question?", "paths": [ { "if": "Yes", "then": "What happens" }, { "if": "No" } ] } ] } } ],
//   steps may carry "section": one of Pathophysiology, Presentation, Investigations, Management, Complications (optional).
//   Built steps carry "rows": every claim row the step uses, so the app joins steps to cards and questions on shared rows.
//   "remember": ["", "", ""], "writer": "claude", "tag": "BTS pleural 2023", "tags": { "20": "C2" },
//   "gaps": [ { "t": "What no open source covers yet", "url": "https://... where to read it (link only)" } ],
//   "moves": [ { "move": "tell apart", "step": 3 } ] }   the teaching moves story-plan.md question 9 names, each with the step (from 1) that uses it
// Teaching moves (claude/story-by-topic-type.md, Sofia 6 Dec): a move that needs a shape is checked for it. "tell apart" needs
// a table with a closing "rule" (the principle after the comparison: Alfieri 2013); "schema" needs a flow with a question in it;
// "threshold ladder" needs a table; "sequence" needs a flow or at least 3 points in order.
//
// Open sources: a folder with statements.csv (content/open/<topic>/) builds the same way. Each point is tagged with its
// source's short name, the story lists every source it used with the credit line its licence asks for, and "gaps"
// names what no open source covered. The status line says the points were checked against their sources, not a guideline.
//
// A story goes into the app only once Gemini and Qwen (neither its writer) have each confirmed every summary. Until then
// "node tools/build-story.mjs <dir>" builds and checks it but leaves the app alone (--draft writes it anyway, for a
// local look only; the tests refuse a story in the app that nobody has read).
//
// "writer" is the model that wrote story.json. It never checks its own story (tools/ai-factcheck.mjs --story).
//
// "tag" and "tags" are only for sources without NICE-style numbers: the source tag shown is "<tag> <tags[row]>".
import { fileURLToPath } from 'node:url';
import { unread as notRead } from './check-record.mjs'; // an "incomplete" verdict is no reading yet
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { rowsFile, sourceFor, byId, maySecond, mayWrite } from './rights.mjs';
// The two story readers every story needs: the same two seats as every claim, gemini and qwen, or a stand-in for one (tools/checkers.mjs)
import { seat, emptySeats, blocked } from './checkers.mjs';
import { heldRows, mustKnow } from './audit-holds.mjs';
import { ukUnchecked, ukKeptOpen, repeatsRow } from './uk-check.mjs';
import { takeawayState } from './takeaway.mjs';
import { repeats } from './repeats.mjs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const TOOLS = fileURLToPath(new URL('.', import.meta.url));

const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^﻿/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const SHAPES = ['mechanism', 'presentation', 'comparison', 'emergency', 'drug'];
const LONG = 190;        // a point longer than this needs a short version (Sofia, 17 Nov 2026: short points, detail one tap away)
// visuals the numbers check removed, kept by the builder (never read from story.json): a move that needed one is only a look
const HELD_VIS = new WeakMap();
const Q9_LEGACY = ['Atrial fibrillation', 'Heart failure', 'Hypertension'];
const SHORT = 160;       // a short version should be under this (Sofia, 6 Dec 2026: no huge paragraphs; one idea a chunk, Rey 2019)
const MOVES = ['cause first', 'illness script', 'schema', 'tell apart', 'sequence', 'mechanism first', 'natural frequencies', 'threshold ladder', 'spaced cards', 'word parts'];
const SECTIONS = ['Pathophysiology', 'Presentation', 'Investigations', 'Management', 'Complications'];
const MAX_PTS = 6;       // points showing in a step before "Go deeper" (short steps: Mayer's segmenting)
const sentence = (o) => [o.subject, o.relation, o.object].join(' ').replace(/\s+;/g, ';').replace(/\s+/g, ' ').trim().replace(/[.;]\s*$/, '');
const lcfirst = (s) => /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
const words = (s) => String(s).split(/\s+/).filter(Boolean).length;
// Numbers carry meaning. A summary may leave one out, but it may not bring one in.
const nums = (s) => new Set((String(s).replace(/CHA2DS2-VASc/gi, '').match(/\d+(?:[.,/]\d+)*/g) || []).map(x => x.replace(/,/g, '')));
// Strength words, strongest reading first. A summary may not use one its claim does not.
const STRENGTH = [['should not', /\b(should|must) not\b|\bdo not\b/i], ['can be considered', /\b(can|may) be considered\b/i], ['should be considered', /\bshould be considered\b/i], ['may', /\bmay\b(?! be considered)/i], ['should', /\b(should|must)\b(?! not)(?! be considered)/i]];
const strengths = (s) => new Set(STRENGTH.filter(([, re]) => re.test(s)).map(([k]) => k));

function build(dir) {
  const errs = [], looks = [], E = (m) => errs.push(m), L = (m) => looks.push(m);
  const sp = join(dir, 'story.json');
  let st; try { st = JSON.parse(readFileSync(sp, 'utf8')); } catch (e) { return { dir, errs: [`story.json won't parse: ${e.message}`], looks }; }
  const rf = rowsFile(dir), open = rf === 'statements.csv';
  for (const f of [rf, 'consensus.csv']) if (!existsSync(join(dir, f))) return { dir, errs: [`${f} is missing, so no row can be shown to be agreed`], looks };
  const claims = objs(join(dir, rf)), cons = new Map(objs(join(dir, 'consensus.csv')).map(c => [Number(c.row), c.status]));
  // numbers.csv decides holds too, so a consensus.csv written before the latest numbers check can't let a held row through
  if (existsSync(join(dir, 'numbers.csv'))) for (const n of objs(join(dir, 'numbers.csv'))) if (n.result === 'held') cons.set(Number(n.row), 'held');
  for (const n of heldRows(dir)) cons.set(n, 'held'); // taken off the site by hand (tools/audit-holds.mjs)
  const claim = (row, where) => { const c = claims[row - 2]; if (!Number.isInteger(row) || !c) { E(`${where}: there is no claim row ${row}`); return null; } if (!c.source_quote) { E(`${where}: row ${row} has no quote`); return null; } if (cons.get(row) !== 'agreed') E(`${where}: row ${row} is not agreed by two checkers (${cons.get(row) || 'not checked'}), so it can't be in a story`); return c; };
  // Open sources: each statement names its saved source (content/open-sources/<id>.json), which carries the credit line.
  const srcs = new Map(), srcFile = (id) => { if (!srcs.has(id)) { const f = new URL(`../content/open-sources/${id}.json`, import.meta.url); srcs.set(id, existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null); } return srcs.get(id); };
  const shortOf = (c) => { const j = srcFile(c.source_id); if (!j) { E(`row ${claims.indexOf(c) + 2}: its source ${c.source_id || '(none)'} is not saved in content/open-sources`); return c.source_id || '?'; } return j.kind === 'article' ? `${(j.authors || '').split(/\s+/)[0]} ${j.year}` : j.kind === 'nhs' ? 'NHS' : 'GOV.UK'; };

  // Rows held by the numbers check (a dose, threshold or time window with no second source; consensus.csv says "held") come
  // out of the story by themselves: their points go, and so does any table, flow, guess-first or explain item resting on one,
  // and any step left with no points. The big idea and the closing lines cannot lose a row quietly: they must be rewritten.
  // "trim": true in story.json (24 Dec 2026): a story written before its facts were checked goes ahead on the agreed ones. A row two
  // checkers have not agreed is left out the same way as a held one, and comes back by itself once it is agreed (then the story is read again).
  // "wait_rows": [n] in story.json: an agreed row whose story line two checkers have not read yet. It stays out of a live story until they have; then take it off the list.
  const isHeld = (r) => cons.get(r) === 'held' || (st.wait_rows || []).includes(r) || (st.trim === true && cons.has(r) && cons.get(r) !== 'agreed'), heldUsed = [];
  if (st.trim === true) { // a closing line that names no row but mostly repeats a left-out one goes with it
    const words = (t) => new Set((String(t || '').toLowerCase().match(/[a-z]{4,}/g) || []).map(w => w.replace(/(ies|es|s|ed|ing)$/, ''))), out = claims.filter((c, i) => isHeld(i + 2)).map(c => words([c.subject, c.relation, c.object].join(' ')));
    const gone = (st.remember || []).map((t, i) => ((st.remember_rows || [])[i] || []).some(isHeld) || (w => w.length > 2 && out.some(b => w.filter(x => b.has(x)).length >= w.length * 0.75))([...words(t)]));
    if (gone.some(Boolean)) { st.remember = st.remember.filter((t, i) => !gone[i]); if (st.remember_rows) st.remember_rows = st.remember_rows.filter((t, i) => !gone[i]); } }
  // "Show me where" (Sofia, 15 Dec): a reason or hook names the topic and row it points to, and every point in a learn story
  // carries its row, so the app jumps by row rather than by matching text. A memorise point shows its trick only once the trick
  // has passed two checker families (trickcheck.<name>.csv, read against the trick as it stands) and none of them disputes it.
  const topicName = (od, folder) => { try { return JSON.parse(readFileSync(join(od, 'story.json'), 'utf8')).topic || folder; } catch { return folder; } };
  let tf = null; try { tf = existsSync(join(dir, 'tricks.json')) ? JSON.parse(readFileSync(join(dir, 'tricks.json'), 'utf8')) : null; } catch { E('tricks.json will not parse'); }
  const tricks = Array.isArray(tf?.tricks) ? tf.tricks : [], trickStamp = (t) => createHash('sha256').update(JSON.stringify([t.trick, t.fact, t.rows])).digest('hex').slice(0, 12);
  const trickReads = readdirSync(dir).filter(f => /^trickcheck\.[a-z0-9-]+\.csv$/.test(f)).map(f => ({ who: f.split('.')[1], rows: objs(join(dir, f)).filter(r => !notRead(r)) }));
  const trickAgreed = (t) => { const mine = trickReads.map(r => ({ who: r.who, v: r.rows.filter(x => x.id === t.id && x.stamp === trickStamp(t)).map(x => x.verdict) })).filter(r => r.v.length && r.who !== tf.writer);
    return !!seat(mine.filter(r => r.v.every(v => v === 'agreed')).map(r => r.who), [tf.writer].filter(Boolean)) && !blocked(mine.filter(r => r.v.some(v => v !== 'agreed')).map(r => r.who), [tf.writer].filter(Boolean)).length; };
  { const keep = (p) => { if (p && isHeld(p.row)) { heldUsed.push(p.row); return false; } return true; }; const map = [];
    st.steps = (st.steps || []).map((x, k) => { const y = { ...x, pts: (x.pts || []).filter(keep), more: (x.more || []).filter(keep) };
      for (const v of ['table', 'flow']) if (y[v] && (y[v].claims || []).some(isHeld)) { heldUsed.push(...y[v].claims.filter(isHeld)); delete y[v]; (HELD_VIS.get(y) || HELD_VIS.set(y, new Set()).get(y)).add(v); }
      if (!y.more.length) delete y.more; map[k] = y.pts.length > 0 || !(x.pts || []).length; return y; }); // a step that had no points to begin with stays, so the usual check reports it
    const idx = []; let n = 0; st.steps.forEach((y, k) => { idx[k] = map[k] ? n++ : -1; }); st.steps = st.steps.filter((y, k) => map[k]);
    if (st.steps[0]) delete st.steps[0].bridge;
    for (const v of ['predict', 'explain', 'explain2']) if (st[v] && ((st[v].rows || []).some(isHeld) || (v === 'predict' && idx[st[v].step] < 0))) { heldUsed.push(...(st[v].rows || []).filter(isHeld)); delete st[v]; }
    if (st.predict) st.predict = { ...st.predict, step: idx[st.predict.step] };
    for (const v of ['explain', 'explain2']) if (st[v] && Number.isInteger(st[v].step) && idx[st[v].step] !== undefined) { const { step, ...rest } = st[v]; st[v] = idx[step] >= 0 ? { ...rest, step: idx[step] } : rest; }
    // teaching moves follow their step through the renumbering; a move whose step was dropped goes with it (#265 review)
    if (Array.isArray(st.moves)) st.moves = st.moves.filter(m => !(m && Number.isInteger(m.step) && idx[m.step - 1] < 0)).map(m => m && Number.isInteger(m.step) && idx[m.step - 1] >= 0 ? { ...m, step: idx[m.step - 1] + 1 } : m);
    // without its rows a closing line can carry a held fact and nothing notices (two did, 23 Dec)
    if (heldRows(dir).length && (st.remember || []).some((r, i) => !((st.remember_rows || [])[i] || []).length)) E('this topic has rows held by hand, so "remember_rows" must name the rows behind each closing line');
    (st.remember_rows || []).forEach((rs, i) => { if ((rs || []).some(isHeld)) E(`closing line ${i + 1} rests on held row(s) ${rs.filter(isHeld).join(', ')}: rewrite it on rows that are not held`); });
    if ((st.idea_rows || []).some(isHeld)) E(`the big idea rests on held row(s) ${(st.idea_rows || []).filter(isHeld).join(', ')}: rewrite it on rows that are not held`);
    if (heldUsed.length) L(`${[...new Set(heldUsed)].length} held row(s) left out of the story (numbers check): ${[...new Set(heldUsed)].sort((a, b) => a - b).join(', ')}`); }
  // Stories written from a frozen source (NICE, BTS, SIGN, GOLD) live in app/assets/frozen.js as they stood at the stop. They are never rebuilt.
  if (claims.some(c => (sourceFor({ label: c.source, url: c.source_url }) || {}).use === 'frozen')) return { dir, frozen: true, errs, looks };
  // The thinking comes first: a story plan that answers all nine questions (content/agents.md).
  const plan = existsSync(join(dir, 'story-plan.md')) ? readFileSync(join(dir, 'story-plan.md'), 'utf8') : '';
  if (!plan) E('story-plan.md is missing: write the plan before the story'); else for (let i = 1; i <= 8; i++) if (!new RegExp(`^${i}\\.\\s+\\*\\*[^*]+\\*\\*\\s*\\S`, 'm').test(plan)) E(`story-plan.md has no answer to question ${i}`);
  // Question 9, which teaching moves and why (Sofia, 6 Dec 2026). A story built before then is only reminded; a new one needs it.
  // The three stories in the app before then are let off until their next rewrite: take a topic off this list when it is rewritten.
  const builtBefore = Q9_LEGACY.includes(st.topic);
  const q9 = /^9\.\s+\*\*[^*]+\*\*\s*\S/m.test(plan);
  if (plan && !q9) (builtBefore ? L : E)(`story-plan.md has no answer to question 9 (which teaching moves, and why)${builtBefore ? ': add it at the next rewrite' : ''}`);
  if (q9 && (!Array.isArray(st.moves) || !st.moves.length)) E('story-plan.md answers question 9, so story.json needs "moves": each move it names, with the step that uses it');

  if (!/^[a-z0-9-]+$/.test(st.writer || '')) E('no "writer" (the model that wrote this story, for example "claude"), so nobody can tell which model must not check it');
  if (!st.topic) E('no "topic"'); if (!SHAPES.includes(st.shape)) E(`"shape" must be one of ${SHAPES.join(', ')}`);
  if (!st.from) E(`no "from" (${open ? 'the open sources' : 'the guideline'} the story is written from)`); if (!st.covers || !st.not_covered) E('"covers" and "not_covered" are both needed, so the status line is honest about gaps');
  if (!st.idea) E('no "idea"'); else if (words(st.idea) > 75) L(`the big idea is ${words(st.idea)} words; aim for under 75`);
  if (st.idea && (st.idea.match(/[.!?](\s|$)/g) || []).length > 2) L(`the big idea is ${(st.idea.match(/[.!?](\s|$)/g) || []).length} sentences; make it one or two, cause first, and move the rest into the steps`);
  if (!Array.isArray(st.idea_rows) || !st.idea_rows.length) E('"idea_rows" must list the claim rows the big idea rests on');
  if (!Array.isArray(st.remember) || st.remember.length < 2 || st.remember.length > 3) E('"remember" needs 2 or 3 lines');
  if (!Array.isArray(st.steps) || st.steps.length < 3) { E('a story needs at least 3 steps'); return { dir, errs, looks }; }

  const used = new Set(), tagOf = (row, c) => open ? shortOf(c) : st.tag ? `${st.tag}${(st.tags || {})[row] ? ' ' + st.tags[row] : ''}` : c.source.replace(/\s*\+heading\s*$/i, '');
  let aids = 0, visuals = 0, wrongs = 0; const story_extra = {};
  // Everything in the story that is Mess's own wording and not a claim word for word. A second model reads these against their claims.
  const items = [], item = (kind, text, rows) => items.push({ kind, summary: text, claims: [...new Set(rows)].map(r => claims[r - 2]).filter(Boolean).map(c => ({ claim: sentence(c), guideline_quote: c.source_quote })) });
  // Understand / link / memorise (Sofia, 12 Dec 2026; claude/understand-link-memorise.md). A teaching choice, not a claim:
  // "understand" names the agreed row(s) that give the reason (why_rows), "link" names an agreed row it hangs on (hook "#12" in
  // this topic, "topic-folder#12" in another), "memorise" is what's left and is the only kind that may carry a trick. A story
  // with "learn": true must tag every main point. A reason or hook from another row goes to the story readers as a summary.
  const learnTag = (p, c, full, where) => { const w = `${where}, row ${p.row}`; let out = null;
    if (!['understand', 'link', 'memorise'].includes(p.learn)) { E(`${w}: "learn" must be understand, link or memorise`); return null; }
    if (p.learn === 'understand') { const ws = p.why_rows;
      if (!Array.isArray(ws) || !ws.length || ws.some(r => !Number.isInteger(r))) { E(`${w}: "understand" needs why_rows, the agreed row(s) that give the reason`); return; }
      const rc = ws.map(r => claim(r, w + ' (why_rows)')).filter(Boolean); if (rc.length !== ws.length) return;
      for (const r of ws) if (isHeld(r)) E(`${w}: why_rows ${r} is held, so it can't give the reason`);
      const others = ws.filter(r => r !== p.row); if (others.length) item('the reason behind one point', `${full} This follows from: ${others.map(r => sentence(claims[r - 2])).join(' ')}`, [p.row, ...others]);
      out = { k: 'u', why: (others.length ? others : [p.row]).map(r => sentence(claims[r - 2])).join(' '), at: others.map(r => ({ n: st.topic, row: r })) }; }
    if (p.learn === 'link') { const m = /^([a-z0-9-]*)#(\d+)$/.exec(p.hook || ''); if (!m) { E(`${w}: "link" needs a hook like "#12" or "atrial-fibrillation#7"`); return; }
      const r = Number(m[2]);
      if (!m[1]) { if (r === p.row) E(`${w}: a point can't hook onto itself`); const hc = claim(r, w + ' (hook)'); if (!hc) return; if (isHeld(r)) E(`${w}: hook row ${r} is held`); item('what one point hooks onto', `${full} This hooks onto: ${sentence(hc)}`, [p.row, r]); out = { k: 'l', hook: sentence(hc), at: [{ n: st.topic, row: r }] }; }
      else { const od = join(dir, '..', m[1]); if (!existsSync(join(od, 'consensus.csv'))) { E(`${w}: hook topic ${m[1]} has no consensus.csv`); return; }
        const oc = objs(join(od, rowsFile(od) || 'statements.csv'))[r - 2], os = new Map(objs(join(od, 'consensus.csv')).map(x => [Number(x.row), x.status])).get(r);
        if (!oc || os !== 'agreed') { E(`${w}: hook ${p.hook} is not an agreed row (${os || 'missing'})`); return; }
        items.push({ kind: 'what one point hooks onto (another topic)', summary: `${full} This hooks onto: ${sentence(oc)}`, claims: [{ claim: full, guideline_quote: c.source_quote }, { claim: sentence(oc), guideline_quote: oc.source_quote }] }); out = { k: 'l', hook: sentence(oc), at: [{ n: topicName(od, m[1]), row: r }], ...(ukUnchecked(od, objs(join(od, rowsFile(od) || 'statements.csv'))).has(r) ? { uk: 0 } : {}) }; } }
    if (p.learn === 'memorise') { out = { k: 'm' }; const tr = tricks.find(t => (t.rows || []).includes(p.row));
      if (tr && trickAgreed(tr)) { const words = Array.isArray(tr.words) ? tr.words : [], text = [full, p.short || ''].join(' ');
        if (!words.length) E(`${w}: trick ${tr.id} has passed its checks but has no "words" (the exact words in the point it is about)`);
        else { const miss = words.filter(x => typeof x !== 'string' || !x || !text.includes(x)); if (miss.length) E(`${w}: trick ${tr.id} "words" not in the point: ${miss.join(', ')}`); else out.trick = { text: tr.trick, words }; } } }
    if (p.learn === 'memorise' && (c.mechanism_why || '').trim()) E(`${w}: tagged memorise, but the row has a mechanism_why. It has a reason: teach it (understand)`);
    if (p.learn !== 'understand' && p.why_rows) E(`${w}: why_rows only goes with "understand"`);
    if (p.learn !== 'link' && p.hook) E(`${w}: hook only goes with "link"`); return out; };
  // "UK practice not checked yet" (tools/uk-check.mjs): a point, table, flow or line resting on such a row carries uk: 0.
  const UKO = open ? ukKeptOpen(dir, claims) : new Set(), UKX = open ? ukUnchecked(dir, claims) : new Set(), ukx = (rows) => (rows || []).some(r => UKX.has(Number(r))), ukMark = (r) => r === null || r === undefined ? r : typeof r === 'string' ? { t: r, uk: 0 } : { ...r, uk: 0 };
  const point = (p, where, main) => { const r = point0(p, where, main); if (r && typeof r === 'object' && r.learn && (r.learn.at || []).some(a => a.n === st.topic && UKX.has(a.row))) r.learn = { ...r.learn, uk: 0 }; return r && UKX.has(p.row) ? ukMark(r) : r && UKO.has(Number(p.row)) ? (typeof r === 'string' ? { t: r, uk: 'open' } : { ...r, uk: 'open' }) : r; };
  // A kept-open row (keep_open in uk-not-checked.csv) stays on the page; uk: "open" lets the app put "UK practice not checked yet" beside it. Points only, never a closing line.
  const point0 = (p, where, main) => {
    const c = claim(p.row, where); if (!c) return null; used.add(p.row);
    const full = sentence(c), tag = ` [${tagOf(p.row, c)}]`, n = nums(full + ' ' + c.source_quote), s = strengths(full);
    const summary = (text, what) => { for (const x of nums(text)) if (!n.has(x)) E(`${where}, row ${p.row}: the ${what} has the number ${x}, which is not in the claim`); for (const x of strengths(text)) if (!s.has(x)) E(`${where}, row ${p.row}: the ${what} says "${x}" but the claim does not. Keep the claim's strength`); if (s.has('should not') && s.size === 1 && !/\bnot\b/i.test(text)) E(`${where}, row ${p.row}: the claim says "should not" and the ${what} has lost the "not"`); };
    const lt = (p.learn !== undefined || (st.learn && main && !p.kind)) ? learnTag(p, c, full, where) : null, withR = (r) => !st.learn ? r : typeof r === 'string' ? { t: r, r: p.row } : { ...r, r: p.row }, withL = (r) => withR(!lt ? r : typeof r === 'string' ? { t: r, learn: lt } : { ...r, learn: lt });
    if (p.kind === 'wrong') { wrongs++;
      if (!c.misconception) { E(`${where}, row ${p.row}: "often got wrong" needs the claim's misconception column filled from a source. The story never invents a wrong idea`); return null; }
      return withR(`Often thought: ${lcfirst(c.misconception.replace(/\.\s*$/, ''))}. In fact, ${lcfirst(full)}${tag}`); }
    if (p.kind === 'aid') { aids++; if (main) E(`${where}, row ${p.row}: a memory aid goes under "more" (Go deeper), after the explanation`); if (!p.text || !/^Memory aid/.test(p.text)) { E(`${where}, row ${p.row}: a memory aid needs "text" starting "Memory aid"`); return null; } summary(p.text, 'memory aid'); item('memory aid', p.text, [p.row]); return withR(p.text + tag); }
    if (p.why && p.why !== c.why_it_matters && p.why !== c.mechanism_why) L(`${where}, row ${p.row}: the "why" line is not the claim's own why_it_matters or mechanism_why text, so read it against the quote`);
    if (p.short) { summary(p.short, 'short version'); item('short version of one claim', p.short, [p.row]); if (p.short.length >= full.length) L(`${where}, row ${p.row}: the short version is no shorter than the claim`); if (p.short.length > SHORT) L(`${where}, row ${p.row}: the short version is ${p.short.length} characters; aim for under ${SHORT}`);
      return withL({ t: p.short + tag, full, ...(p.why ? { why: p.why } : {}) }); }
    if (main && full.length > LONG) E(`${where}, row ${p.row}: the claim is ${full.length} characters, so it needs a "short" version (the whole claim stays one tap away)`);
    return withL(p.why ? { t: full + tag, why: p.why } : full + tag);
  };
  const cellCheck = (cells, rows, where) => { const pool = rows.map(r => claim(r, where)).filter(Boolean); if (!pool.length) return; rows.forEach(r => used.add(r)); const n = nums(pool.map(c => sentence(c) + ' ' + c.source_quote).join(' ')), s = new Set(pool.flatMap(c => [...strengths(sentence(c))]));
    for (const t of cells) { for (const x of nums(t)) if (!n.has(x)) E(`${where}: "${t.slice(0, 50)}" has the number ${x}, which is in none of its claims`); for (const x of strengths(t)) if (!s.has(x)) E(`${where}: "${t.slice(0, 50)}" says "${x}" but none of its claims does`); } };
  const srcOf = (rows) => { const cs = rows.map(r => claims[r - 2]).filter(Boolean); if (open) return [...new Set(cs.map(shortOf))].join('; '); if (st.tag) { const refs = [...new Set(rows.map(r => (st.tags || {})[r]).filter(Boolean))]; return st.tag + (refs.length ? ' ' + refs.join(', ') : ''); } const parts = cs.map(c => c.source.replace(/\s*\+heading\s*$/i, '')), pre = (parts[0] || '').replace(/\s+\S+$/, ''); return parts.every(x => x.startsWith(pre + ' ')) ? pre + ' ' + parts.map(x => x.slice(pre.length + 1)).join(', ') : parts.join('; '); };

  const steps = st.steps.map((s, k) => { const where = `step ${k + 1} "${s.h || '?'}"`, o = {};
    if (!s.h) E(`${where}: no heading`); o.h = s.h;
    // A linking line that only repeats a point showing in its step is left out: the page draws the arrow alone (Sofia, 24 Dec 2026).
    const said = s.bridge && (s.pts || []).find(p => p && claims[p.row - 2] && repeats(s.bridge, p.short || sentence(claims[p.row - 2])));
    if (s.bridge && !said) o.bridge = s.bridge; if (said) L(`${where}: the linking line only repeats row ${said.row}, so the page shows the arrow alone. Say what the last step leaves open, or leave the line out`);
    if (!Array.isArray(s.pts) || !s.pts.length) { E(`${where}: no points`); return o; }
    if (s.pts.length > MAX_PTS) E(`${where}: ${s.pts.length} points showing. At most ${MAX_PTS}: move the rest under "more" or split the step`);
    o.pts = s.pts.map(p => point(p, where, true)).filter(Boolean); if (Array.isArray(s.more) && s.more.length) o.more = s.more.map(p => point(p, where + ' (more)', false)).filter(Boolean);
    if (s.table) { visuals++; const t = s.table; if (!t.cap || !Array.isArray(t.head) || t.head.length < 2 || t.head.length > 4 || !Array.isArray(t.rows) || !t.rows.length || t.rows.some(r => !Array.isArray(r) || r.length !== t.head.length) || !Array.isArray(t.claims) || !t.claims.length) E(`${where}: the table needs "cap", 2 to 4 "head" columns, "rows" of the same width, and "claims"`); else { cellCheck(t.rows.flat(), t.claims, where + ' table'); o.table = { cap: t.cap, head: t.head, rows: t.rows, src: srcOf(t.claims) }; item('table', `${t.cap}. Columns: ${t.head.join(' | ')}. ` + t.rows.map(r => r.join(' | ')).join('. '), t.claims);
      if (t.rule !== undefined) { if (!t.rule || typeof t.rule !== 'string') E(`${where}: the table's "rule" is empty`); else if (/[\r\n\u2028\u2029]/.test(t.rule)) E(`${where}: the table's "rule" must be one line`); else { cellCheck([t.rule], t.claims, where + ' table rule'); o.table.rule = t.rule; item('the rule that tells the table\'s columns apart', t.rule, t.claims); } } } }
    if (s.flow) { visuals++; const f = s.flow; if (!f.cap || !Array.isArray(f.steps) || f.steps.length < 2 || f.steps.length > 8 || !Array.isArray(f.claims) || !f.claims.length || f.steps.some(x => !(x.t || (x.ask && Array.isArray(x.paths) && x.paths.length >= 1 && x.paths.length <= 4 && x.paths.every(p => p.if))))) E(`${where}: the diagram needs "cap", "claims", and 2 to 8 "steps", each a box { "t" } or a question { "ask", "paths": [{ "if", "then" }] }`); else { cellCheck(f.steps.flatMap(x => x.t ? [x.t] : [x.ask, ...x.paths.flatMap(p => [p.if, p.then || ''])]), f.claims, where + ' diagram'); o.flow = { cap: f.cap, steps: f.steps.map(x => x.t ? { t: x.t } : { ask: x.ask, paths: x.paths.map(p => ({ if: p.if, ...(p.then ? { then: p.then } : {}) })) }), src: srcOf(f.claims) }; item('diagram, read top to bottom', `${f.cap}. ` + f.steps.map(x => x.t ? `Box: ${x.t}` : `Question: ${x.ask} ` + x.paths.map(p => `If ${p.if}: ${p.then || 'carry on to the next step'}`).join('; ')).join('. '), f.claims); } }
    // A linking line joins two steps, so its readers see the points of both: the step it leaves and the step it leads to
    // (Sofia, 23 Dec 2026). Before, they saw only the next step, so a line that looked back was disputed as unsupported.
    if (o.bridge) { item('linking line between two steps', s.bridge, [...new Set([k ? st.steps[k - 1] : {}, s].flatMap(x => [...(x.pts || []).map(p => p.row), ...(x.table?.claims || []), ...(x.flow?.claims || [])]))].filter(r => claims[r - 2]));
      const again = s.pts.find(p => claims[p.row - 2] && repeats(s.bridge, sentence(claims[p.row - 2]) + ' ' + (p.short || '')));
      if (again) L(`${where}: the linking line repeats the full wording of row ${again.row}. Say what the last step leaves open and why this one follows`); }
    // The rows a step rests on, so the app can join a step to the cards and questions that rest on the same rows.
    o.rows = [...new Set([...(s.pts || []), ...(s.more || [])].map(p => p && p.row).concat((s.table || {}).claims || [], (s.flow || {}).claims || []))].filter(r => Number.isInteger(r) && claims[r - 2]).sort((x, y) => x - y);
    // An optional tag with the heading students expect, so steps can be found and filtered by it. The story's own heading stays.
    if (s.section !== undefined) { if (!SECTIONS.includes(s.section)) E(`${where}: "section" must be one of ${SECTIONS.join(', ')}, or left out`); else o.section = s.section; }
    // Optional "Read more" links: only to a source in content/rights.json (any use, link-only included), never a revision site
    if (s.read_more !== undefined) { const rm = Array.isArray(s.read_more) ? s.read_more : [];
      if (!rm.length || rm.length > 3 || rm.some(x => !x || !x.t || !/^https:\/\//.test(x.url || ''))) E(`${where}: "read_more" needs 1 to 3 links, each with "t" and an https "url"`);
      else { const bad = rm.filter(x => !sourceFor({ url: x.url })); if (bad.length) E(`${where}: read more link ${bad[0].url} is not a source in content/rights.json`); else o.read_more = rm.map(x => ({ t: x.t, url: x.url })); } }
    if (o.table && ukx(s.table.claims)) o.table.uk = 0; if (o.flow && ukx(s.flow.claims)) o.flow.uk = 0;
    // a linking line is marked when it mostly repeats an unchecked row of the two steps it joins
    if (o.bridge && [...new Set([k ? st.steps[k - 1] : {}, s].flatMap(x => [...(x.pts || []), ...(x.more || [])].map(p => p && p.row)))].some(r => UKX.has(r) && claims[r - 2] && repeatsRow(o.bridge, sentence(claims[r - 2]), 0.6))) o.bridge_uk = 0;
    return o; });
  if (!visuals) L('no table or diagram. If the plan (question 7) names one, build it');
  if (Array.isArray(st.moves)) for (const m of st.moves) { const k = (m && m.step) - 1, y = st.steps[k], what = `move "${m && m.move}"`, M = y && HELD_VIS.get(y)?.has(['tell apart', 'threshold ladder'].includes(m && m.move) ? 'table' : 'flow') ? L : E;
    if (!m || !MOVES.includes(m.move)) { E(`${what} is not on the menu: ${MOVES.join(', ')}`); continue; }
    if (!Number.isInteger(m.step) || !y) { E(`${what}: "step" must be the number of a step in this story (from 1)`); continue; }
    if (m.move === 'tell apart' && !(y.table && y.table.rule)) M(`${what} (step ${m.step}): a tell-apart step needs a table that ends with a "rule", the one feature that separates them`);
    if (m.move === 'threshold ladder' && !y.table) M(`${what} (step ${m.step}): a threshold ladder needs a table`);
    if (m.move === 'schema' && !(y.flow && (y.flow.steps || []).some(x => x.ask && !x.t))) M(`${what} (step ${m.step}): a schema needs a flow with at least one question that splits the causes`);
    if (m.move === 'sequence' && !y.flow && (y.pts || []).length < 3) M(`${what} (step ${m.step}): a sequence needs a flow or at least 3 points in order`); }
  const ideaPool = (st.idea_rows || []).map(r => claim(r, 'the big idea')).filter(Boolean), allN = nums([...used].map(r => sentence(claims[r - 2]) + ' ' + claims[r - 2].source_quote).join(' '));
  if (ideaPool.length) { const n = nums(ideaPool.map(c => sentence(c) + ' ' + c.source_quote).join(' ')); for (const x of nums(st.idea || '')) if (!n.has(x)) E(`the big idea has the number ${x}, which is in none of its idea_rows`); }
  // a step's lead-in can't carry a figure either unless a row the story still uses has it (a held row's figure would slip in)
  for (const [k, y] of (st.steps || []).entries()) for (const x of nums(y.bridge || '')) if (!allN.has(x)) E(`step ${k + 1}'s lead-in has the number ${x}, which is in no claim the story uses`);
  for (const [i, r] of (st.remember || []).entries()) for (const x of nums(r)) if (!allN.has(x)) E(`"remember" line ${i + 1} has the number ${x}, which is in no claim the story uses`);
  // Guess first, explain later (story.js): one question before reading and one to explain a week later. Their
  // answer, why line and checklist are Mess's own wording, so they are read like any other summary.
  if (st.predict && (st.predict.rows || []).some(r => (st.idea_rows || []).includes(r))) L('the big idea rests on the same row as the guess-first answer, and it shows right under the question: check it does not give the answer away');
  if (st.explain && !st.predict) L('"explain" without "predict": the app only makes the week-later card when a story has a guess-first question');
  if (st.predict) { const p = st.predict, ok = p.q && Array.isArray(p.opts) && p.opts.length >= 2 && p.opts.length <= 4 && Number.isInteger(p.a) && p.opts[p.a] && Number.isInteger(p.step) && steps[p.step] && Array.isArray(p.rows) && p.rows.length;
    if (!ok) E('"predict" needs "q", 2 to 4 "opts", "a" (the right option\'s index), "step" (where the story answers it) and "rows"');
    else { cellCheck([p.opts[p.a], p.why || ''], p.rows, 'the guess-first answer'); item('the guess-first question and its right answer', `${p.q} Answer: ${p.opts[p.a]}. ${p.why || ''}`.trim(), p.rows); story_extra.predict = { q: p.q, opts: p.opts, a: p.a, step: p.step, ...(p.why ? { why: p.why } : {}), rows: p.rows, ...(ukx(p.rows) ? { uk: 0 } : {}) }; } }
  // One card, one question: "explain2" is a second explain card, for a story with two things worth explaining. It is only
  // written out when none of its rows waits for a UK check, so the app never has to hold it back.
  for (const key of ['explain', 'explain2']) if (st[key]) { const e = st[key], n = key === 'explain2' ? 'second ' : ''; if (!e.q || !Array.isArray(e.check) || e.check.length < 2 || e.check.length > 4 || !Array.isArray(e.rows) || !e.rows.length) E(`"${key}" needs "q", 2 to 4 "check" lines and "rows"`);
    else { cellCheck(e.check, e.rows, `the ${n}explain checklist`); item(`the ${n}explain-later question and the points a good answer covers`, `${e.q} A good answer covers: ${e.check.join('; ')}.`, e.rows);
      if (e.step !== undefined && !(Number.isInteger(e.step) && steps[e.step])) E(`"${key}": "step" must be the step that teaches it, counting from 0`);
      if (e.full) { cellCheck([e.full], e.rows, `the ${n}explain card's whole answer`); item(`the whole answer shown after the ${n}explain-later question`, e.full, e.rows); }
      const extra = { ...(e.full ? { full: e.full } : {}), ...(Number.isInteger(e.step) ? { step: e.step } : {}) };
      if (twoAsks(e.q)) L(`the ${n}explain question asks two things: make it two cards, or ask one`);
      if (key === 'explain2') { if (!st.explain) L('"explain2" without "explain": it is left out until the first card is ready'); else if (!ukx(e.rows)) story_extra.explain2 = { q: e.q, check: e.check, rows: e.rows, ...extra }; }
      else story_extra.explain = { q: e.q, check: e.check, rows: e.rows, ...extra, ...(ukx(e.rows) ? { uk: 0 } : {}) }; } }
  const mainRows = st.steps.flatMap(s => (s.pts || []).map(p => p.row)).filter(r => claims[r - 2]);
  if (st.idea) item('the big idea of the whole story', st.idea, st.idea_rows || []);
  (st.remember || []).forEach((r, i) => item('one of the closing lines to remember', r, (st.remember_rows || [])[i] || mainRows));
  // Who has read the summaries. A line counts only if it is about the wording as it stands now.
  const readers = existsSync(dir) ? readdirSync(dir).filter(f => /^storycheck\.[a-z0-9-]+\.csv$/.test(f)) : [], verdicts = [];
  for (const f of readers) { const name = f.split('.')[1], rs = objs(join(dir, f)).filter(r => !notRead(r)), by = new Map(rs.map(r => [r.text, r.verdict])); if (name === st.writer) { E(`${f}: the writer of a story can't be its checker`); continue; }
    const dis = items.filter(x => by.has(x.summary) && by.get(x.summary) !== 'confirmed') /* a blank or unknown verdict is not a confirmation */, unread = items.filter(x => !by.has(x.summary)); verdicts.push({ name, dis: dis.length, unread: unread.length });
    for (const x of dis) L(`${name} disputes this ${x.kind}: "${x.summary.slice(0, 90)}" (${(rs.find(r => r.text === x.summary) || {}).notes || ''})`); if (unread.length) L(`${name} has not read ${unread.length} of the ${items.length} summaries as they stand now`); }
  const clean = verdicts.filter(v => !v.dis && !v.unread).map(v => v.name);
  if (!readers.length) L(`no second model has read the ${items.length} summaries (short versions, tables, diagrams, linking lines). Run: node tools/ai-factcheck.mjs ${dir} --story --provider gemini`);
  const status = (open
    ? `Written by AI from ${st.from}. Every point comes from a statement that at least two independent AI models checked against its source's own words; short versions, tables and diagrams are Mess's own summaries of those statements. It has not been checked against a clinical guideline. ${st.covers} ${st.not_covered}`
    : `Written by AI from ${st.from}. Every point comes from a claim that at least two independent AI models checked against the guideline text; short versions, tables and diagrams are Mess's own summaries of those claims. ${st.covers} ${st.not_covered}`).replace(/\s+/g, ' ').trim();
  // The closing lines and the big idea: marked by the rows they name, or, where a closing line names none, when it mostly repeats an unchecked row the story uses.
  const ukUsed = [...new Set([...used, ...(st.idea_rows || []), ...(st.remember_rows || []).flat(), ...st.steps.flatMap(s => [...(s.pts || []), ...(s.more || [])].flatMap(p => (p && p.why_rows) || []))].map(Number))].filter(r => UKX.has(r) && claims[r - 2]), says = (text, share) => ukUsed.some(r => repeatsRow(String(text || '').replace(/\s*\[[^\]]*\]\s*$/, ''), sentence(claims[r - 2]), share)), remember = (st.remember || []).map((t, i) => { const rs = (st.remember_rows || [])[i] || []; return ukx(rs) || says(t, rs.length ? 0.75 : 0.6) || (!rs.length && ukUsed.length) ? { t, uk: 0 } : t; }); // a closing line that names no rows, in a story with a waiting row, can't be shown to rest on checked rows: it waits too
  // Anything else that mostly repeats an unchecked row is marked too, whatever rows it names: when unsure, hide (Sofia's card, 29 Dec 2026).
  for (const o of steps) { if (o.table && o.table.uk !== 0 && [o.table.rule, ...o.table.rows.flat()].some(x => says(x))) o.table.uk = 0;
    if (o.flow && o.flow.uk !== 0 && o.flow.steps.flatMap(x => x.t ? [x.t] : [x.ask, ...x.paths.flatMap(p => [p.if, p.then])]).some(x => says(x))) o.flow.uk = 0;
    for (const x of [...(o.pts || []), ...(o.more || [])]) if (x && typeof x === 'object' && x.learn && x.learn.uk !== 0 && (says(x.learn.why) || says(x.learn.hook))) x.learn = { ...x.learn, uk: 0 }; }
  if (story_extra.explain2 && [...story_extra.explain2.check, story_extra.explain2.full].some(y => y && says(y))) delete story_extra.explain2;
  for (const k of ['predict', 'explain']) { const x = story_extra[k]; if (x && x.uk !== 0 && (k === 'predict' ? [x.opts[x.a], x.why] : [...x.check, x.full]).some(y => y && says(y))) x.uk = 0; }
  const story = { shape: st.shape, status, idea: st.idea, ...(ukx(st.idea_rows) || says(st.idea) ? { idea_uk: 0 } : {}), steps, remember, ...story_extra };
  // An unchecked row's words must not show openly anywhere else in the same story: the big idea, a closing or linking line, a table, a flow,
  // the guess-first answer, the explain list, or another point's reason or hook. (A point's own text is tied to its own row, so it is marked exactly.)
  { const openText = [story.idea_uk === 0 ? '' : story.idea, ...remember.filter(x => typeof x === 'string'), ...steps.flatMap(o => [o.bridge_uk === 0 ? '' : o.bridge, ...[...(o.pts || []), ...(o.more || [])].filter(x => x && typeof x === 'object').flatMap(x => [x.uk === 0 ? '' : x.why, x.learn && x.learn.uk !== 0 ? x.learn.why : '', x.learn && x.learn.uk !== 0 ? x.learn.hook : '']), ...(o.table && o.table.uk !== 0 ? [o.table.rule, ...o.table.rows.map(r => r.join(' '))] : []), ...(o.flow && o.flow.uk !== 0 ? o.flow.steps.map(x => x.t || [x.ask, ...x.paths.flatMap(p => [p.if, p.then])].join(' ')) : [])]),
      ...(story.predict && story.predict.uk !== 0 ? [[story.predict.opts[story.predict.a], story.predict.why].join(' ')] : []), ...(story.explain && story.explain.uk !== 0 ? [...story.explain.check, story.explain.full] : []), ...(story.explain2 ? [...story.explain2.check, story.explain2.full] : [])].filter(Boolean);
    for (const r of ukUsed) { const full = sentence(claims[r - 2]), hit = openText.find(t => repeatsRow(String(t).replace(/\s*\[[^\]]*\]\s*$/, ''), full)); if (hit) E(`row ${r} is not checked against UK practice, but its words show openly elsewhere in the story: "${String(hit).slice(0, 80)}". Name the row there (remember_rows, idea_rows, rows, claims) or reword the line`); } }
  if (open) {
    // Every source a point rests on, with the credit its licence asks for (CC BY and the Open Government Licence both do).
    const rowsUsed = new Set([...used, ...(st.idea_rows || []), ...(st.remember_rows || []).flat()].map(Number));
    // Where a reader accepted a match for a figure in a row this story uses (numbers.csv "found" and an "accepted" verdict
    // for the same row, figure and sentence in numbers-review.csv), the source that matched is credited with a link even if
    // no point names it: a second source (Wikipedia, SimpleMed) by name, as its owner asks. An automatic match no reader
    // accepted credits nothing.
    const accepted = existsSync(join(dir, 'numbers-review.csv')) ? new Set(objs(join(dir, 'numbers-review.csv')).filter(v => v.verdict === 'accepted').map(v => `${v.row}|${v.figure}|${v.where}`)) : new Set();
    const seconds = existsSync(join(dir, 'numbers.csv')) ? objs(join(dir, 'numbers.csv')).filter(n => rowsUsed.has(Number(n.row))).flatMap(n => String(n.found || '').split('; ').map(x => /^(.+) \(([a-z0-9-]+) (b\d+\.s\d+)\)$/.exec(x)).filter(m => m && accepted.has(`${n.row}|${m[1]}|${m[2]} ${m[3]}`)).map(m => m[2])) : [];
    const own = new Set([...rowsUsed].map(r => (claims[r - 2] || {}).source_id).filter(Boolean));
    const ids = [...new Set([...own, ...seconds.filter(id => { const j = srcFile(id), r = j && byId(j.register); return !!r && (mayWrite(r) || maySecond(r)); })])];
    const secondIds = new Set(seconds);
    story.sources = ids.map(id => [id, srcFile(id)]).filter(([, j]) => j).map(([id, j]) => { const reg = byId(j.register), name = secondIds.has(id) && reg && maySecond(reg) && reg.name ? `${reg.name}: ` : '';
      const credit = own.has(id) ? j.credit : String(j.credit).replace(/\s*Reworded by Mess\.?\s*$/, '') + ' Used to check a figure.';
      return { t: name + (j.kind === 'article' ? credit : `${j.title}, ${new URL(j.url).hostname} (updated ${j.updated}). ${credit}`), url: j.doi ? `https://doi.org/${j.doi}` : j.url }; });
    if (!Array.isArray(st.gaps)) E('"gaps" must list what no open source covered (an empty list if nothing is missing), so the page is honest about it');
    else { story.gaps = st.gaps.map((g, i) => { if (!g || !g.t) { E(`gap ${i + 1} has no "t"`); return null; } if (g.url && !/^https:\/\//.test(g.url)) E(`gap ${i + 1}: the link must start https://`); return g.url ? { t: g.t, url: g.url } : { t: g.t }; }).filter(Boolean); }
    const must = mustKnow(dir); if (must.length) story.must = must; // shown at the top of the story: a safety gap must not hide at the end
  }
  const left = claims.map((_, i) => i + 2).filter(r => cons.get(r) === 'agreed' && !used.has(r));
  return { dir, topic: st.topic, story, errs, looks, items, writer: st.writer, clean, occupied: verdicts.filter(v => v.dis > 0 || !v.unread).map(v => v.name) /* a seat is held by a reader who read the whole story as it stands, or disputes any of it; an old partial confirmation does not hold it */, stats: `${used.size} of ${claims.length} claims used, ${steps.length} steps, ${visuals} table(s) or diagram(s), ${wrongs} often got wrong, ${aids} memory aid(s), ${items.length} summaries${clean.length ? ` all confirmed by ${clean.join(' and ')}` : ''}${left.length ? `; agreed but not used: rows ${left.join(', ')}` : ''}` };
}

// One entry in stories.js, in the house style: a point a line, single quotes.
const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r/g, '\\r').replace(/\n/g, '\\n').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + "'";
const at = (a) => a && a.length ? `, at: [${a.map(x => `{ n: ${q(x.n)}, row: ${x.row} }`).join(', ')}]` : '';
const lq = (l) => `{ k: ${q(l.k)}${l.why ? `, why: ${q(l.why)}` : ''}${l.hook ? `, hook: ${q(l.hook)}` : ''}${at(l.at)}${l.trick ? `, trick: { text: ${q(l.trick.text)}, words: [${l.trick.words.map(q).join(', ')}] }` : ''}${l.uk === 0 ? ', uk: 0' : ''} }`;
const pt = (p) => typeof p === 'string' ? q(p) : `{ t: ${q(p.t)}${p.full ? `, full: ${q(p.full)}` : ''}${p.why ? `, why: ${q(p.why)}` : ''}${p.learn ? `, learn: ${lq(p.learn)}` : ''}${p.r ? `, r: ${p.r}` : ''}${p.uk === 0 ? ', uk: 0' : p.uk === 'open' ? ', uk: "open"' : ''} }`;
// Two asks in one explain question ("why X, and what do you do?"): the COPD card Sofia said felt "like 2 flashcards worth".
export const twoAsks = (q) => /\S.*(, |\? |\band )(what|why|when|who|which|should)\b|(\band |\? )how\b/i.test(String(q || ''));
const exX = (e) => `${e.full ? `, full: ${q(e.full)}` : ''}${Number.isInteger(e.step) ? `, step: ${e.step}` : ''}`;
const tb = (t) => `{ cap: ${q(t.cap)}, head: [${t.head.map(q).join(', ')}], rows: [\n          ${t.rows.map(r => '[' + r.map(q).join(', ') + ']').join(',\n          ')}], src: ${q(t.src)}${t.rule ? `, rule: ${q(t.rule)}` : ''}${t.uk === 0 ? ', uk: 0' : ''} }`;
const fl = (f) => `{ cap: ${q(f.cap)}, steps: [\n          ${f.steps.map(x => x.t ? `{ t: ${q(x.t)} }` : `{ ask: ${q(x.ask)}, paths: [${x.paths.map(p => `{ if: ${q(p.if)}${p.then ? `, then: ${q(p.then)}` : ''} }`).join(', ')}] }`).join(',\n          ')}], src: ${q(f.src)}${f.uk === 0 ? ', uk: 0' : ''} }`;
export const entry = (topic, s) => `  // built:${topic}:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)\n  ${q(topic)}: {\n    shape: ${q(s.shape)},\n    status: ${q(s.status)},\n    idea: ${q(s.idea)},${s.idea_uk === 0 ? '\n    idea_uk: 0,' : ''}\n    steps: [\n` +
  s.steps.map(st => `      { h: ${q(st.h)},${st.section ? ` section: ${q(st.section)},` : ''}${st.rows && st.rows.length ? ` rows: [${st.rows.join(', ')}],` : ''}${st.bridge ? ` bridge: ${q(st.bridge)},` : ''}${st.bridge_uk === 0 ? ' bridge_uk: 0,' : ''} pts: [\n        ${st.pts.map(pt).join(',\n        ')}]${st.more ? `,\n        more: [\n        ${st.more.map(pt).join(',\n        ')}]` : ''}${st.table ? `,\n        table: ${tb(st.table)}` : ''}${st.flow ? `,\n        flow: ${fl(st.flow)}` : ''}${st.read_more ? `,\n        read_more: [${st.read_more.map(x => `{ t: ${q(x.t)}, url: ${q(x.url)} }`).join(', ')}]` : ''} }`).join(',\n') +
  `\n    ],\n    remember: [\n      ${s.remember.map(r => typeof r === 'string' ? q(r) : `{ t: ${q(r.t)}, uk: 0 }`).join(',\n      ')}\n    ]` +
  (s.predict ? `,\n    predict: { q: ${q(s.predict.q)}, opts: [${s.predict.opts.map(q).join(', ')}], a: ${s.predict.a}, step: ${s.predict.step}${s.predict.why ? `, why: ${q(s.predict.why)}` : ''}${s.predict.rows ? `, rows: [${s.predict.rows.join(', ')}]` : ''}${s.predict.uk === 0 ? ', uk: 0' : ''} }` : '') +
  (s.explain ? `,\n    explain: { q: ${q(s.explain.q)}, check: [${s.explain.check.map(q).join(', ')}]${s.explain.rows ? `, rows: [${s.explain.rows.join(', ')}]` : ''}${exX(s.explain)}${s.explain.uk === 0 ? ', uk: 0' : ''} }` : '') +
  (s.explain2 ? `,\n    explain2: { q: ${q(s.explain2.q)}, check: [${s.explain2.check.map(q).join(', ')}], rows: [${s.explain2.rows.join(', ')}]${exX(s.explain2)} }` : '') +
  (s.sources ? `,\n    sources: [\n      ${s.sources.map(x => `{ t: ${q(x.t)}, url: ${q(x.url)} }`).join(',\n      ')}\n    ]` : '') +
  (s.must ? `,\n    must: [${s.must.map(q).join(', ')}]` : '') +
  (s.gaps ? `,\n    gaps: [\n      ${s.gaps.map(x => `{ t: ${q(x.t)}${x.url ? `, url: ${q(x.url)}` : ''} }`).join(',\n      ')}\n    ]` : '') +
  `\n  },\n  // built:${topic}:end\n`;

const args = process.argv.slice(2), check = args.includes('--check'), root = args.find(a => !a.startsWith('--'));
if (!root) { console.log('Usage: node tools/build-story.mjs content/<area>/<condition> [--check]'); process.exit(2); }
const out = (args.includes('--out') ? args[args.indexOf('--out') + 1] : '') || 'app/assets/stories.js';
const find = (d) => existsSync(join(d, 'story.json')) ? [d] : readdirSync(d).filter(x => statSync(join(d, x)).isDirectory() && x !== 'sources').flatMap(x => find(join(d, x)));
let js = existsSync(out) ? readFileSync(out, 'utf8') : 'const STORIES = {\n};\n', bad = 0, stale = 0;
const itemsOut = args.includes('--items') ? args[args.indexOf('--items') + 1] : '';
for (const dir of find(root)) { const r = build(dir);
  if (r.frozen) { console.log(`– ${dir}: frozen source, kept as it stood in app/assets/frozen.js; not rebuilt`); continue; }
  if (itemsOut && r.items) writeFileSync(itemsOut, JSON.stringify({ writer: r.writer, items: r.items }));
  for (const m of r.looks) console.log(`  look: ${m}`);
  const inApp = r.topic ? js.includes(`  // built:${r.topic}:start`) : false;
  // A story not in the app yet is work in progress: --check reports what it still needs (often rows waiting for their
  // second checker) without failing. It can only reach the app by building cleanly.
  if (r.errs.length && check && !inApp) { console.log(`… ${dir}: not in the app yet, ${r.errs.length} to fix before it can be`); for (const m of r.errs.slice(0, 8)) console.log(`  fix: ${m}`); continue; }
  if (r.errs.length) { bad++; console.log(`✗ ${dir}: ${r.errs.length} to fix`); for (const m of r.errs) console.log(`  fix: ${m}`); continue; }
  // Two readers, as for every claim: a story goes in only once two checker families from the pool (tools/checkers.mjs; Sofia,
  // 15 Dec 2026), none of them its writer, have each confirmed every summary as it stands, and no pool family that has read
  // the story as it stands disputes a line. Other readers' files (a by-hand gpt read) are extra eyes, never one of the two.
  const wr = [r.writer].filter(Boolean), seats = seat(r.clean, wr), against = blocked(r.occupied.filter(n => !r.clean.includes(n)), wr), ready = !!seats && !against.length;
  const missing = ready ? [] : against.length ? against : emptySeats(r.clean, wr);
  // --ship (used by the tests): a story already in the app must have both for its text as it stands.
  if (args.includes('--ship') && inApp && !ready) { bad++; console.log(`✗ ${dir}: ${missing.join(' and ')} ha${missing.length > 1 ? 've' : 's'} not confirmed every summary as it stands, so it can't ship. Run the story check (Brief 3)`); continue; }
  if (!ready && !args.includes('--draft')) { console.log(`… ${dir}: builds, but ${missing.join(' and ')} ha${missing.length > 1 ? 've' : 's'} not confirmed every summary as it stands, so ${inApp ? 'the entry already in the app stays as it is' : 'it stays out of the app'} (${r.stats}). Run the story check (Brief 3)`); continue; }
  // A topic goes live complete (Sofia, 7 Dec): an open-source story not yet in the app waits until it also has agreed
  // questions and agreed cards (tools/build-items.mjs then adds them in the same build), so a story never shows alone.
  if (!inApp && !args.includes('--draft') && existsSync(join(dir, 'statements.csv'))) {
    const agreed = (tool) => { const o = spawnSync(process.execPath, [join(TOOLS, tool), dir, '--agreed-json'], { encoding: 'utf8' }); try { return JSON.parse(o.stdout).length; } catch { return 0; } };
    const nq = existsSync(join(dir, 'questions.json')) ? agreed('check-questions.mjs') : 0, nc = nq && existsSync(join(dir, 'cards.json')) ? agreed('check-cards.mjs') : 0;
    if (!nq || !nc) { console.log(`… ${dir}: story passes both readers, but it waits for ${!nq ? 'agreed questions' : 'agreed cards'} so the topic goes live complete (${r.stats})`); continue; }
  }
  // The third read (tools/takeaway.mjs): what would a student take away? New topics wait for it, and once a topic has had
  // one, its new wording waits too. The topics live on 23 Dec 2026 were read the same way by hand, and what that found
  // unsafe is in content/open/audit-holds.csv.
  const ta = existsSync(join(dir, 'statements.csv')) && !args.includes('--draft') && (!inApp || readdirSync(dir).some(f => /^takeaway\..+\.csv$/.test(f))) ? takeawayState(dir) : null;
  if (ta && (ta.unread.length || ta.unsafe.length)) { console.log(`… ${dir}: story passes both readers, but it waits for the student read: ${ta.unread.length} line(s) not read as they stand, ${ta.unsafe.length} unsafe still open (${r.stats}). Run: node tools/takeaway.mjs ${dir} --packet <file>`); continue; }
  const e = entry(r.topic, r.story), a = js.indexOf(`  // built:${r.topic}:start`), endMark = `  // built:${r.topic}:end\n`, b = js.indexOf(endMark);
  const next = a >= 0 && b > a ? js.slice(0, a) + e + js.slice(b + endMark.length) : js.replace('const STORIES = {\n', 'const STORIES = {\n' + e);
  if (a < 0 && new RegExp(`^  ${q(r.topic).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}: \\{`, 'm').test(js)) { bad++; console.log(`✗ ${dir}: ${out} already has a hand-written ${r.topic} story. Remove it first, so there is one source`); continue; }
  if (next !== js) { stale++; js = next; }
  console.log(`✓ ${dir}: ${r.stats}${next === js && !check ? '' : ''}`); }
if (check) { if (stale) console.log(`✗ ${out} is out of date for ${stale} stor${stale === 1 ? 'y' : 'ies'}; run node tools/build-story.mjs content`); process.exit(bad || stale ? 1 : 0); }
if (!bad && stale) { writeFileSync(out, js); console.log(`Wrote ${out}`); }
process.exit(bad ? 1 : 0);
