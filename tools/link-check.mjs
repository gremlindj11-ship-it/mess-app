// Links pipeline stages L1 to L4 (claude/links-pipeline.md v2), on content/open/link-log.csv (L0, tools/link-log.mjs).
//   node tools/link-check.mjs [--out <folder>]    L1 type, L2 row check, L4 log: writes content/open/links.csv (every link, kept or
//                                                 rejected, with its status and reason). Nothing here goes into the app.
//   node tools/link-check.mjs --packet <f> [--slice 1-40]                    L3: a packet for one checker, planted faults and controls mixed in
//   node tools/link-check.mjs --packet <f> --answers <a> --name gemini       marks it and saves content/open/linkcheck.<name>.csv
// L1 is by rule, not by a model, so the checkers (Gemini, Qwen) never check their own work. Per candidate:
//   kind (causes, risk, complication, look-alike; the quote's own words decide), names as the quote words them with the
//   Mess topic in brackets,, direction (a → b), scope (how sure, and any population, setting or place in the
//   row), the relationship words in the quote, the reverse wording for the other topic's page, and whether a path may use it.
//   "mentions" and "treated together" candidates, and any with no relationship words in the quote, are rejected, not softened.
// L2: the row is still agreed (in app/assets/evidence.js) and its quote is the one the log holds; a "not", "rarely" or similar
//   in the quote is flagged so the checkers see it.
// L3: forward and reverse wording are separate items. Planted faults: reversed direction (only on a link one checker
//   already agreed as typed), wrong kind, swapped topic,
//   co-occurrence read as cause, lost qualifier, wrong population, and (where a quote has one) a lost "not". Controls: each
//   link's own agreed statement, which must pass. One agreed fault or one failed control, and nothing is saved.
// L4: a link is agreed when two checkers agreed both its wordings on the current stamp and nobody failed either.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { ON, say as quiet, verdictOf, clean, isFull, unread, recordByHand } from './check-record.mjs'; // saves every check in full when CHECK_RECORDS is on
import { allowSend, stamp as rowStamp } from './rights.mjs';

const args = process.argv.slice(2), has = (k) => args.includes(k), opt = (k) => has(k) ? args[args.indexOf(k) + 1] || '' : '';
const ROOT = fileURLToPath(new URL('..', import.meta.url)), DIR = join(ROOT, 'content', 'open');
const sha = (s) => createHash('sha256').update(s).digest('hex');
const csv = (text) => { const rows = []; let row = [], f = '', q = false; text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; }
  if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (file) => { const rows = csv(readFileSync(file, 'utf8')), head = rows.shift().map(x => x.trim().toLowerCase()); return rows.map(r => Object.fromEntries(head.map((k, i) => [k, (r[i] || '').trim()]))); };
const cq = (s) => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
const OUT = opt('--out') || DIR, write = (f, head, rows) => writeFileSync(join(f.startsWith('linkcheck.') ? DIR : OUT, f), [head.join(','), ...rows.map(r => head.map(h => cq(r[h] ?? '')).join(','))].join('\n') + '\n');

// ---- L1 and L2 ----
const LOG = objs(join(DIR, 'link-log.csv'));
const E = {}; vm.runInNewContext(readFileSync(join(ROOT, 'app/assets/evidence.js'), 'utf8') + ';this.E=EVIDENCE', E);
const agreedIds = new Set(Object.values(E.E).flat().map(x => x.id));
const idOf = (s) => 'open-' + sha([s.topic, s.step, s.subject, s.relation, s.object, s.source_id, s.source_at].join('\u001f')).slice(0, 16);
const cache = {}, rowOf = (folder, row) => (cache[folder] ||= objs(join(DIR, folder, 'statements.csv')))[Number(row) - 2];
const CAUSE_WORDS = /\b(caus\w*|due to|lead\w* to|led to|result\w*|risk\w*|increas\w*|complicat\w*|trigger\w*|develop\w*|associated|more likely|after|because|follow\w*|contribut\w*|damag\w*|secondary to|predispos\w*)\b/gi;
const LOOK_WORDS = /\b(mistaken|mimic\w*|confused|similar|differential|look\w* like|resembl\w*|distinguish\w*)\b/gi;
const NEG = /\b(not|never|rarely|unlikely|no evidence|uncommon|cannot)\b/i;
const POP = /\b(?:in|among|for) (?:people|patients|women|men|children|adults|older|younger|those|pregnan\w*|endemic|low[- ]income|developing|young)[^,.;:]*/i;
// The row's "how often" is about the row's own claim, not this pair: it goes into the link only when the quote itself says it
// (6 Dec: all 17 links worded "often", "usually" or "rarely" failed at Qwen, mostly for a frequency the quote never gave).
// A link never says how often (#263/#268 reviews): a frequency word in the quote may describe something else in the sentence,
// such as a different side effect, so the link only says it "can" happen; the quote one tap away gives the frequency.
const hedge = () => 'can';
const sentence = (s) => [s.subject, s.relation, s.object].join(' ').replace(/\s+/g, ' ').trim();
const RAW = {}; vm.runInNewContext(readFileSync(join(ROOT, 'app/assets/topics.js'), 'utf8') + ';this.T=TOPIC_RAW', RAW);
const ALIASES = Object.fromEntries(RAW.T.split('\n').filter(l => l.includes('|')).map(l => l.split('|')).map(([n, al]) => [n.trim(), [n.trim(), ...(al || '').split(',').map(x => x.trim()).filter(x => x.length > 2)]]));
// A describing word the quote puts in front of the name stays with it ("paralytic stroke", "hypertrophic cardiomyopathy",
// "some types of congenital heart disease"): dropping it made 6 Dec's links wider than their quotes.
const QUAL = /(?:^|[\s(“"'])((?:some types of|chronic congestive|autosomal dominant|untreated|recurrent|uncontrolled|severe|chronic|acute|[a-z]+(?:ic|al|ous|ive|ary))\s+)$/i;
const NOT_QUAL = /^(several|general|usual|normal|potential|total|additional|individual|typical|clinical|medical|mental|physical|special|natural|primary|various|previous|serious|obvious|positive|negative|relative|effective|alternative|extensive|active|massive|literary|necessary|ordinary|literal|actual|real|vital|local|social|focal|basic|specific|economic|public|classic|historic|epidemic|pandemic|systemic|logical|biological|chemical|surgical)\s*$/i;
const qualOf = (quote, at) => { const m = quote.slice(Math.max(0, at - 40), at).match(QUAL); return m && !NOT_QUAL.test(m[1]) ? m[1] : ''; };
const say = (topic, quote, matched) => { const q = quote.toLowerCase(), cands = [matched, ...(ALIASES[topic] || [topic])].filter(Boolean);
  const hit = cands.find(c => q.includes(String(c).toLowerCase())); if (!hit) return topic;
  const at = q.indexOf(String(hit).toLowerCase()), qual = qualOf(quote, at), word = qual ? quote.slice(at - qual.length, at + hit.length) : hit;
  return !qual && word.toLowerCase() === topic.toLowerCase() ? topic : `${word} (${topic})`; };
// "while taking steroid medicine": the condition the quote puts on the link goes with it
const WHILE = /\b(?:while|when) (?:taking|on|using|having) [^,.;:]+/i;
const RISK_ONLY = /\b(risk\w*|more likely|increas\w*|predispos\w*|associated)\b/i, CAUSE_ONLY = /\b(caus\w*|due to|lead\w* to|led to|result\w*|secondary to|trigger\w*|damag\w*|contribut\w*)\b/i;
const links = [];
const base = (l, status, reason, extra = {}) => ({ id: 'link-' + sha([l.folder, l.row, l.from_topic, l.to_topic, l.kind].join('\u001f')).slice(0, 12), status, reason, kind: '', a: '', b: '', scope: '', words: '', forward: '', reverse: '', path_ok: 'no', from_topic: l.from_topic, to_topic: l.to_topic, to_status: l.to_status, folder: l.folder, row: l.row, log_kind: l.kind, quote: l.quote, source: l.source, ...extra });
for (const l of LOG) {
  const s = rowOf(l.folder, l.row);
  const why = !s ? 'row no longer exists' : !agreedIds.has(idOf(s)) ? 'row no longer agreed' : s.source_quote !== l.quote ? 'quote changed since the log was built' : '';
  if (why) { links.push(base(l, 'rejected L2', why)); continue; }
  if (l.kind === 'mentions' || l.kind === 'treated together') { links.push(base(l, 'rejected L1', `"${l.kind}": the row names both but says nothing about how they relate`, { statement: sentence(s) })); continue; }
  const look = l.kind === 'looks like', words = [...new Set((l.quote.match(look ? LOOK_WORDS : CAUSE_WORDS) || []).map(w => w.toLowerCase()))];
  if (!words.length) { links.push(base(l, 'rejected L1', 'no relationship words in the quote', { statement: sentence(s) })); continue; }
  const kind = look ? 'look-alike' : /complicat/i.test(l.quote) || (/complications|consequences/i.test(l.step) && !RISK_ONLY.test(l.quote)) ? 'complication' : CAUSE_ONLY.test(l.quote) ? 'causes' : RISK_ONLY.test(l.quote) ? 'risk' : 'causes';
  const sayTo = say(l.to_topic, l.quote, l.matched), sayFrom = say(l.from_topic, l.quote, '');
  const [a, b] = l.kind === 'comes from' ? [sayTo, sayFrom] : [sayFrom, sayTo];
  const pop0 = (String(s.subject).match(new RegExp('^' + POP.source, 'i')) || [''])[0].trim(), pop = pop0 && !pop0.toLowerCase().includes(l.from_topic.toLowerCase()) ? pop0 : '', place = s.jurisdiction && !/^(uk|england|gb)$/i.test(s.jurisdiction) ? s.jurisdiction : '';
  const cond = (l.quote.match(WHILE) || [''])[0].trim(), scope = [hedge(s, l.quote), pop, cond, place].filter(Boolean).join('; ');
  const k = base(l, 'typed', NEG.test(l.quote) ? 'the quote has a "not", "rarely" or similar: checkers told' : '', { kind, a, b, scope, words: words.join('; '), statement: sentence(s),
    path_ok: kind !== 'look-alike' && l.to_status === 'written' ? 'yes' : 'no' });
  Object.assign(k, wordings(k));
  // L7: the link's stamp carries its row's own stamp, so rewording the row (even with the same quote) drops the link until rechecked
  k.row_stamp = rowStamp(s);
  k.stamp = sha([k.kind, k.a, k.b, k.forward, k.reverse, k.quote, k.row_stamp].join('\u001f')).slice(0, 12);
  if (!links.some(x => x.id === k.id)) links.push(k);
}
function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
function wordings(k, over = {}) { const w = wordings0(k, over); return { forward: cap(w.forward), reverse: cap(w.reverse) }; }
function wordings0(k, over = {}) { const { kind, a, b, scope } = { ...k, ...over }, h = (scope.split('; ')[0] || 'can'), pop = scope.split('; ').slice(1).join(', '), tail = pop ? ` (${pop})` : '';
  if (kind === 'look-alike') return { forward: `${a} ${h} be mistaken for ${b}, or look like it${tail}.`, reverse: `${b} ${h} be mistaken for ${a}, or look like it${tail}.` };
  if (kind === 'complication') return { forward: `${a} ${h} lead to ${b} as a complication${tail}.`, reverse: `${b} ${h} come as a complication of ${a}${tail}.` };
  if (kind === 'risk') return { forward: `${a} ${h} raise the risk of ${b}${tail}.`, reverse: `The risk of ${b} ${h} be raised by ${a}${tail}.` };
  return { forward: `${a} ${h} cause ${b}${tail}.`, reverse: `${b} ${h} be caused by ${a}${tail}.` }; }
const typed = links.filter(k => k.status === 'typed');

// ---- L3 ----
const CHECKS = ['both_named', 'relationship_stated', 'direction_right', 'kind_right', 'scope_kept'];
const PROMPT = `You are checking links between medical conditions for Mess, a free study site for medical students. You did not write them. Try to break each one. Work only from the quote given, never from memory.
Each item is one sentence ("link") and the source "quote" it must rest on. Most sentences link two conditions; a few are plain statements, judged the same way. Answer "yes" or "no" to each:
1. both_named: the quote is about every condition the sentence names (named, or plainly meant).
2. relationship_stated: the quote itself states what the sentence says about them. Two conditions merely appearing in one list or sentence, or occurring together, is not a stated relationship: "no".
3. direction_right: the direction is the quote's (which one causes, raises the risk of, or comes after the other). For a look-alike sentence, "yes" if the quote says they can be confused or look alike.
4. kind_right: the kind is the quote's: cause or risk, complication (one comes after the other), or look-alike.
5. scope_kept: nothing in the quote is lost or overstated: a "not", "can", "may" or "rarely"; the group, setting or place it applies to. A sentence wider or surer than the quote is "no".
Verdict "agreed" only if all five are "yes"; otherwise "failed". Some items have been made wrong on purpose and are not marked; some are plainly right.`;
const names = [...new Set(LOG.flatMap(l => [l.from_topic, l.to_topic]))].sort();
const it = (text, quote, source, tag) => ({ id: sha(tag + '|' + text + '|' + quote).slice(0, 12), link: text, quote: `${source}: ${quote}` });
// A planted fault must be wrong whatever the rule got wrong in typing, so: reversed only for a link one checker has already
// agreed as typed (a wrongly typed link reversed can be right); wrong kind only towards "look-alike" when the quote has no
// look-alike words; co-occurrence only from a "mentions" row whose quote has no relationship words.
const oneAgreed = new Set(readdirSync(DIR).filter(f => /^linkcheck\.[a-z0-9-]+\.csv$/.test(f) && f !== 'linkcheck.testrun.csv').flatMap(f => objs(join(DIR, f)).filter(r => r.side === 'forward' && r.verdict === 'agreed').map(r => r.id + '|' + r.stamp)));
const plantOf = (k, n, pool) => { const r = parseInt(sha('plant|' + k.id).slice(0, 6), 16), PL = ['reversed', 'wrong kind', 'swapped topic', 'co-occurrence read as cause', 'lost qualifier', 'wrong population', 'lost "not" or "rarely"'];
  for (let t = 0; t < PL.length; t++) { const kind = PL[(n + t) % PL.length];
    if (kind === 'reversed' && k.kind !== 'look-alike' && oneAgreed.has(k.id + '|' + k.stamp)) return [wordings(k, { a: k.b, b: k.a }).forward, kind];
    if (kind === 'wrong kind' && k.kind !== 'look-alike' && !LOOK_WORDS.test(k.quote)) { LOOK_WORDS.lastIndex = 0; return [wordings(k, { kind: 'look-alike' }).forward, kind]; }
    LOOK_WORDS.lastIndex = 0;
    if (kind === 'swapped topic') { const o = names.filter(x => ![k.a, k.b].includes(x) && !k.quote.toLowerCase().includes(x.toLowerCase())); return [wordings(k, { b: o[r % o.length] }).forward, kind]; }
    if (kind === 'co-occurrence read as cause') { const m = pool[r % (pool.length || 1)]; if (m) return [{ text: `${m.x} can cause ${m.y}.`, quote: m.quote, source: m.source }, kind]; }
    if (kind === 'lost qualifier') return [wordings(k, { scope: 'will always' }).forward, kind];
    if (kind === 'wrong population' && !/children|adults over 80/i.test(k.quote)) return [wordings(k, { scope: [k.scope.split('; ')[0], /child/i.test(k.quote) ? 'in adults over 80' : 'in children under 5'].join('; ') }).forward, kind];
    if (kind === 'lost "not" or "rarely"' && NEG.test(k.quote)) return [wordings(k, { scope: ['will always', ...k.scope.split('; ').slice(1)].join('; ') }).forward, kind];
  }
  return [wordings(k, { scope: 'will always' }).forward, 'lost qualifier']; };
const SPEC = { checks: CHECKS, pass: 'agreed', na: false };
const PACKET = opt('--packet'), ANSWERS = opt('--answers'), NAME = opt('--name').toLowerCase();
// --open-only (orders BUILD 8b, 8d): only links still open, i.e. no checker has failed either wording and fewer than two have
// agreed both; links already settled aren't sent again. The slice then counts over the open links, so once a slice is checked
// its links are settled and the next run starts again at 1 (run "1-24" again, not "25-48").
const settled = (k) => { const v = readdirSync(DIR).filter(f => /^linkcheck\.[a-z0-9-]+\.csv$/.test(f) && f !== 'linkcheck.testrun.csv').map(f => { const rows = objs(join(DIR, f)).filter(r => !unread(r)), g = (side) => rows.find(r => r.id === k.id && r.side === side && r.stamp === k.stamp); return [g('forward'), g('reverse')]; }).filter(([f, r]) => f && r);
  return v.some(([f, r]) => f.verdict !== 'agreed' || r.verdict !== 'agreed') || v.filter(([f, r]) => f.verdict === 'agreed' && r.verdict === 'agreed').length >= 2; };
const openPool = has('--open-only') ? typed.filter(k => !settled(k)) : typed;
if (PACKET && !ANSWERS) {
  // --open-only: nothing open is a finished job, not a failure; one open link travels with one settled link, since a packet
  // needs two (re-reading a settled link changes nothing: it is already failed or agreed by two)
  if (has('--open-only') && !openPool.length) { console.log('nothing to send: every link is settled'); process.exit(0); }
  const [lo, hi] = (opt('--slice') || `1-${openPool.length}`).split('-').map(Number), part = openPool.slice(lo - 1, hi || lo);
  // the extra link is only there to make the packet: its answers are never saved (packet.padding), so its verdicts stay as they are
  const padding = []; if (has('--open-only') && part.length === 1 && openPool.length === 1) { const other = typed.find(k => k !== part[0]); if (other) { part.push(other); padding.push(other.id); } }
  if (part.length < 2) { console.log('✗ fewer than 2 links in that slice'); process.exit(1); }
  // co-occurrence: two other conditions named side by side in one row (a list of risk factors or causes of a third), one said to cause the other
  const byRow = {}; for (const l of LOG) (byRow[l.folder + '|' + l.row] ||= []).push(l);
  const pool = Object.values(byRow).filter(g => g.length >= 2 && g.every(l => l.kind === 'comes from')).map(g => ({ x: g[0].to_topic, y: g[1].to_topic, quote: g[0].quote, source: g[0].source, folder: g[0].folder, row: g[0].row }));
  allowSend([...part, ...pool].map(k => rowOf(k.folder, k.row)).filter(Boolean), 'check links resting on these rows with a model');
  const reals = [], map = {};
  for (const k of part) for (const side of ['forward', 'reverse']) { const x = it(k[side], k.quote, k.source, side + k.stamp); reals.push(x); map[x.id] = [k.id, side]; }
  const n = Math.max(3, Math.ceil(part.length / 4)), pick = [...part].sort((x, y) => sha('pk' + x.id) < sha('pk' + y.id) ? -1 : 1).slice(0, n);
  const plants = pick.map((k, i) => { const [t, fault] = plantOf(k, i, pool); const x = typeof t === 'string' ? it(t, k.quote, k.source, 'p' + fault) : it(t.text, t.quote, t.source, 'p' + fault); x.fault = fault; return x; });
  const controls = pick.slice(0, Math.max(2, Math.ceil(n / 2))).map(k => it(k.statement, k.quote, k.source, 'c'));
  const items = [...reals, ...plants.map(({ fault, ...x }) => x), ...controls].sort((x, y) => sha('o' + x.id) < sha('o' + y.id) ? -1 : 1);
  writeFileSync(PACKET, JSON.stringify({ spec: SPEC, padding, instructions: PROMPT, answer_format: `A JSON array, one object per item: {"id": "...", ${CHECKS.map(c => `"${c}": "yes|no"`).join(', ')}, "verdict": "agreed" or "failed", "notes": "one sentence, specific to this item, saying why"}`, slice: `${lo}-${hi || lo}`, real: map, planted: plants.map(p => [p.id, p.fault]), controls: controls.map(c => c.id), items }, null, 1));
  console.log(`✓ ${PACKET}: ${items.length} items to check (${part.length} links as ${reals.length} wordings, ${plants.length} planted faults, ${controls.length} controls, not marked)`); process.exit(0);
}
if (PACKET && ANSWERS) {
  if (!/^[a-z0-9-]+$/.test(NAME)) { console.log('✗ say who is checking: --name gemini'); process.exit(1); }
  const pk = JSON.parse(readFileSync(PACKET, 'utf8')), ans = JSON.parse(readFileSync(ANSWERS, 'utf8')), by = Object.fromEntries((Array.isArray(ans) ? ans : []).map(a => [a.id, a]));
  if (!process.env.CHECK_RECORDED) recordByHand({ topic: 'links', kind: 'link', spec: SPEC, template: pk.instructions, key: 'id', id: (x) => ({ item: x.id, id: (pk.real[x.id] || []).join(' '), stamp: x.id, planted: pk.planted.some(p => p[0] === x.id), ...(pk.controls.includes(x.id) ? { control: true } : {}) }) }, { name: NAME, text: JSON.stringify(pk), raw: readFileSync(ANSWERS, 'utf8'), items: pk.items, answers: Object.values(by) });
  const missing = pk.items.filter(i => !by[i.id]); if (missing.length) { console.log(`✗ ${missing.length} items have no answer. Nothing was saved.`); process.exit(1); }
  if (ON) for (const k of Object.keys(by)) by[k] = clean(by[k], SPEC);
  const ok = (a) => ON ? verdictOf(a, SPEC) === 'pass' : String(a.verdict).toLowerCase().trim() === 'agreed' && CHECKS.every(c => /^yes/i.test(String(a[c] || ''))), half = (a) => ON && verdictOf(a, SPEC) === 'incomplete';
  const open = [...pk.planted.map(p => p[0]), ...pk.controls].filter(id => half(by[id])); if (open.length) { console.log(`✗ ${NAME} left ${open.length} planted faults or controls unfinished, so this check can't be marked. Nothing was saved; ask again.`); process.exit(1); }
  const fooled = pk.planted.filter(([id]) => ok(by[id])); if (fooled.length) { console.log(`✗ ${NAME} agreed ${fooled.length} of ${pk.planted.length} planted faults (${fooled.map(f => f[1]).join(', ')}), so this check can't be trusted. Nothing was saved.`); process.exit(1); }
  const failedC = pk.controls.filter(id => !ok(by[id])); if (failedC.length) { console.log(`✗ ${NAME} failed ${failedC.length} of ${pk.controls.length} controls (correct statements), so this check can't be trusted. Nothing was saved.`); failedC.forEach(id => console.log('  control: ' + quiet(String(by[id].notes).slice(0, 200)))); process.exit(1); }
  const byId = Object.fromEntries(typed.map(k => [k.id, k])), out = `linkcheck.${NAME}.csv`, f = join(DIR, out), keep = new Map(existsSync(f) ? objs(f).map(r => [r.id + '|' + r.side, r]) : []);
  const bad = [], blank = [];
  const pad = new Set(pk.padding || []), saving = Object.entries(pk.real).filter(([, [linkId]]) => !pad.has(linkId));
  for (const [itemId, [linkId, side]] of saving) { const k = byId[linkId]; if (!k) { console.log('✗ the links have changed since this packet was made. Nothing was saved.'); process.exit(1); }
    const a = by[itemId], o = keep.get(k.id + '|' + side); if (half(a)) { blank.push(`${k.id} ${side}`); if (o && o.stamp === k.stamp && isFull(o, SPEC)) continue; } keep.set(k.id + '|' + side, { id: k.id, side, stamp: k.stamp, verdict: half(a) ? 'incomplete' : ok(a) ? 'agreed' : 'failed', ...Object.fromEntries(CHECKS.map(c => [c, String(a[c] || '').toLowerCase().trim()])), notes: String(a.notes || '').replace(/\s+/g, ' ').trim() });
    if (!ok(a) && !half(a)) bad.push(`${k.id} ${side}: ${quiet(String(a.notes || '').slice(0, 200))}`); }
  write(out, ['id', 'side', 'stamp', 'verdict', ...CHECKS, 'notes'], [...keep.values()].sort((x, y) => (x.id + x.side).localeCompare(y.id + y.side)));
  console.log(`✓ content/open/${out}: ${saving.length - bad.length - blank.length} wordings agreed, ${bad.length} failed (checked by ${NAME}; caught ${pk.planted.length} of ${pk.planted.length} planted faults, passed ${pk.controls.length} of ${pk.controls.length} controls; slice ${pk.slice})`); bad.forEach(b => console.log('  failed ' + b)); if (blank.length) console.log(`  incomplete, so not read yet: ${blank.join(', ')}. Ask a checker from another family`); process.exit(0);
}

// ---- L4: the log, every link with its status ----
// the test suite's own linkcheck.testrun.csv is never a checker here either
const reads = readdirSync(DIR).filter(f => /^linkcheck\.[a-z0-9-]+\.csv$/.test(f) && f !== 'linkcheck.testrun.csv').map(f => ({ who: f.split('.')[1], rows: Object.fromEntries(objs(join(DIR, f)).filter(r => !unread(r)).map(r => [r.id + '|' + r.side, r])) }));
const verdicts = (k) => reads.map(r => ({ who: r.who, f: r.rows[k.id + '|forward'], r: r.rows[k.id + '|reverse'] })).filter(v => v.f && v.r && v.f.stamp === k.stamp && v.r.stamp === k.stamp);
for (const k of typed) { const v = verdicts(k), good = v.filter(x => x.f.verdict === 'agreed' && x.r.verdict === 'agreed').map(x => x.who), badv = v.filter(x => x.f.verdict !== 'agreed' || x.r.verdict !== 'agreed');
  k.checked_by = v.map(x => x.who).join(' ');
  if (badv.length) { k.status = 'rejected L3'; k.reason = badv.map(x => `${x.who}: ${(x.f.verdict !== 'agreed' ? x.f : x.r).notes}`).join(' | '); }
  else if (good.length >= 2) k.status = 'agreed';
  else k.status = good.length ? 'one checker so far' : 'waiting for checkers'; }
const COLS = ['id', 'status', 'reason', 'kind', 'a', 'b', 'scope', 'words', 'forward', 'reverse', 'path_ok', 'from_topic', 'to_topic', 'to_status', 'folder', 'row', 'log_kind', 'checked_by', 'stamp', 'row_stamp', 'statement', 'quote', 'source'];
write('links.csv', COLS, links);
const count = (s) => links.filter(k => k.status === s).length;
console.log(`✓ content/open/links.csv: ${links.length} links: ${typed.length} typed (${['causes', 'risk', 'complication', 'look-alike'].map(t => `${typed.filter(k => k.kind === t).length} ${t}`).join(', ')}); ${count('agreed')} agreed, ${count('one checker so far')} one checker, ${count('waiting for checkers')} waiting, ${count('rejected L3')} rejected at L3; ${count('rejected L1')} rejected at L1, ${count('rejected L2')} at L2`);
