// The picture check: a drawing is a claim too. A picture that puts the slow part of a circuit in the wrong place, or lights
// the wrong chamber, teaches something false even when every word beside it has passed. So each teaching picture is set
// beside the statement it makes and an exact quote from a saved open source, and two checkers from different families that
// can see images each answer two things: does the picture show what the statement says, and does the statement follow from
// the quote. Each pack also holds pictures that are wrong on purpose; a checker that passes one is not looking, and nothing
// from its run is kept. A picture read by one checker, or by none, stays "Not checked yet".
//
//   node tools/picture-check.mjs content/open/pictures/<pack>                      what stands, and what is still open
//   node tools/picture-check.mjs content/open/pictures/<pack> --provider gemini    ask one checker (gemini, groq, cloudflare)
//   node tools/picture-check.mjs content/open/pictures/<pack> --replay a.json --reader qwen   answers from a file (tests)
//
// pictures.csv, a row a picture: id, picture (a .png or .jpg in the pack), statement, source (an id in content/open-sources),
// at (the quote's address there, as in statements.src.txt), quote, expect. expect is "yes" for a picture meant to be right and
// "no" for one that is wrong on purpose (its statement is a true one that the picture breaks). At least two "no" rows a pack.
// Writes picturecheck.<family>.csv (id, shows, follows, verdict, notes, stamp) and pictures-consensus.csv. A row is agreed when
// its quote is word for word at its address and two pool families (tools/checkers.mjs) confirmed it as it stands: the stamp
// covers the picture's bytes, the statement and the quote, so a redrawn picture or a reworded line is read again.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, dirname, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { POOL, familyOf } from './checkers.mjs';
import { ON, say, recorder } from './check-record.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..'), sha = (s) => createHash('sha256').update(s).digest('hex');
const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^\uFEFF/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (p) => { if (!existsSync(p)) return []; const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const cell = (v) => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
const write = (p, head, rows) => writeFileSync(p, [head.join(','), ...rows.map(r => head.map(k => cell(r[k] ?? '')).join(','))].join('\n') + '\n');
const flat = (s) => String(s).replace(/\s+/g, ' ').trim();

// The text at an address in a saved source: b3 (a block), b3.s2 (a sentence), b3.s1-s2, b3.h (the block's own heading), joined by +
export function textAt(source, at, root = ROOT) {
  const p = join(root, 'content/open-sources', source + '.json'); if (!source || !at || !existsSync(p)) return null;
  const d = JSON.parse(readFileSync(p, 'utf8')), blocks = Object.values(d).find(v => Array.isArray(v) && v[0] && typeof v[0] === 'object' && 'at' in v[0]) || [];
  const out = [];
  for (const part of at.split('+')) { const [b, s] = part.trim().split('.'), bl = blocks.find(x => x.at === b); if (!bl) return null;
    if (!s) out.push(bl.s.join(' ')); else if (s === 'h') out.push(String(bl.path || '').split(' > ').pop());
    else { const m = s.match(/^s(\d+)(?:-s(\d+))?$/); if (!m) return null; const a = +m[1], z = +(m[2] || m[1]); if (a < 1 || z > bl.s.length || z < a) return null; out.push(bl.s.slice(a - 1, z).join(' ')); } }
  return flat(out.join(' '));
}
export const stampOf = (dir, r) => existsSync(join(dir, r.picture)) ? sha([sha(readFileSync(join(dir, r.picture))), flat(r.statement), flat(r.quote)].join('\u001f')).slice(0, 12) : '';
// What is wrong with the pack itself, before any checker is asked
export function problems(dir, root = ROOT) {
  const rows = objs(join(dir, 'pictures.csv')), out = [], ids = new Set();
  if (!rows.length) return ['pictures.csv is missing or empty'];
  for (const r of rows) {
    if (!r.id || ids.has(r.id)) out.push(`row "${r.id}": every row needs its own id`); ids.add(r.id);
    if (!/^(yes|no)$/.test(r.expect)) out.push(`${r.id}: expect must be yes or no`);
    if (!/\.(png|jpe?g)$/i.test(r.picture) || !existsSync(join(dir, r.picture))) out.push(`${r.id}: no picture file "${r.picture}"`);
    if (!/^[A-Za-z0-9_-]+$/.test(r.id)) out.push(`${r.id}: an id may hold only letters, digits, - and _`);
    if (!r.statement) out.push(`${r.id}: no statement`);
    if (r.expect === 'yes') { const t = textAt(r.source, r.at, root); if (t === null) out.push(`${r.id}: no saved source at ${r.source || '(none)'} ${r.at || ''}`); else if (t !== flat(r.quote)) out.push(`${r.id}: the quote is not word for word the text at ${r.source} ${r.at}`); }
  }
  if (rows.filter(r => r.expect === 'no').length < 2) out.push('a pack needs at least two pictures that are wrong on purpose (expect = no)');
  return out;
}
// as tools/check-record.mjs reads a sub-check: a "no" with a reason is still a no, but "yes, but ..." or "yes or no" is not a yes
const tidy = (v) => { const t = String(v ?? '').trim().toLowerCase(); return /^no\b/.test(t) ? 'no' : /^yes\.?$/.test(t) ? 'yes' : ''; };
export const verdict = (a) => { const s = tidy(a?.shows), f = tidy(a?.follows); return s === 'no' || f === 'no' ? 'disputed' : s === 'yes' && f === 'yes' ? 'confirmed' : 'incomplete'; };
// One reader's answers become its file, unless it passed a picture that is wrong on purpose: then nothing is kept
export function judge(dir, answers) {
  const rows = objs(join(dir, 'pictures.csv')), by = new Map(answers.filter(a => a && typeof a === 'object').map(a => [String(a.id), a]));
  const missed = rows.filter(r => r.expect === 'no' && by.has(r.id) && tidy(by.get(r.id).shows) !== 'no').map(r => r.id);
  const unasked = rows.filter(r => r.expect === 'no' && !by.has(r.id)).map(r => r.id);
  if (missed.length) return { ok: false, why: `passed ${missed.length} picture(s) that are wrong on purpose (${missed.join(', ')}), so its answers can't be trusted` };
  if (unasked.length) return { ok: false, why: `gave no answer on the wrong-on-purpose picture(s) ${unasked.join(', ')}, so nothing shows it was looking` };
  return { ok: true, caught: rows.filter(r => r.expect === 'no').length, rows: rows.filter(r => r.expect === 'yes' && by.has(r.id)).map(r => { const a = by.get(r.id); return { id: r.id, shows: tidy(a.shows), follows: tidy(a.follows), verdict: verdict(a), notes: String(a.notes ?? '').replace(/\s+/g, ' ').slice(0, 400), stamp: stampOf(dir, r) }; }) };
}
// Keep earlier readings of rows this run did not reach; a new reading of a row replaces its old one
export function save(dir, family, got) {
  const p = join(dir, `picturecheck.${family}.csv`), now = new Set(got.map(r => r.id)), old = objs(p).filter(r => !now.has(r.id));
  write(p, ['id', 'shows', 'follows', 'verdict', 'notes', 'stamp'], [...old, ...got].sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true })));
}
export function consensus(dir, root = ROOT) {
  const rows = objs(join(dir, 'pictures.csv')).filter(r => r.expect === 'yes'), msgs = problems(dir, root), bad = new Set(rows.filter(r => msgs.some(m => m.startsWith(r.id + ': '))).map(r => r.id));
  const reads = POOL.map(f => [f, new Map(objs(join(dir, `picturecheck.${f}.csv`)).map(r => [r.id, r]))]);
  return rows.map(r => { const st = stampOf(dir, r), cur = reads.map(([f, m]) => [f, m.get(r.id)]).filter(([, x]) => x && x.stamp === st);
    const yes = cur.filter(([, x]) => x.verdict === 'confirmed').map(([f]) => f), no = cur.filter(([, x]) => x.verdict === 'disputed').map(([f]) => f);
    return { id: r.id, picture: r.picture, status: bad.has(r.id) ? 'no saved quote' : no.length ? 'disputed' : yes.length >= 2 ? 'agreed' : 'waiting', confirmed_by: yes.join(' '), disputed_by: no.join(' '), stamp: st }; });
}

export const PROMPT = `You are an independent checker of teaching pictures for medical students. You are given ONE picture, a statement that the picture is meant to show, and sometimes a guideline_quote from a published source. Look at the picture itself: positions, arrows, labels, which part is highlighted. Do not assume the picture is right because the statement is.
Answer two things.
"shows": yes only if the picture clearly shows what the statement says and nothing in the picture contradicts the statement (a wrong position, a wrong direction, a label on the wrong part, the wrong part highlighted). Otherwise no.
"follows": yes only if the statement follows from the guideline_quote without adding to it. If no guideline_quote is given, answer n.a.
Reply with JSON only: {"id": "<the id>", "sees": "<one sentence: what the picture shows, in your own words>", "shows": "yes or no", "follows": "yes, no or n.a.", "notes": "<one short sentence, the reason for any no>"}`;

const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
async function askOne(prov, model, key, row, dir, log) {
  const img = readFileSync(join(dir, row.picture)), mime = MIME[extname(row.picture).toLowerCase()], b64 = img.toString('base64');
  const item = { id: row.id, statement: row.statement, ...(row.expect === 'yes' && row.quote ? { guideline_quote: row.quote } : {}) }, text = PROMPT + '\n\nItem:\n' + JSON.stringify(item);
  const gem = prov === 'gemini', url = gem ? `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent` : prov === 'groq' ? 'https://api.groq.com/openai/v1/chat/completions' : `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1/chat/completions`;
  const body = gem ? { contents: [{ parts: [{ text }, { inline_data: { mime_type: mime, data: b64 } }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } }
    : { model, temperature: 0, max_tokens: 700, ...(prov === 'groq' ? { response_format: { type: 'json_object' } } : {}), messages: [{ role: 'user', content: [{ type: 'text', text }, { type: 'image_url', image_url: { url: `data:${mime};base64,${b64}` } }] }] };
  const rec = log && log.open({ model, text: text + `\n[picture ${row.picture}, sha256 ${sha(img)}]`, limit: 700, items: [item] }), seen = {};
  try {
    for (let t = 0; t < 3; t++) {
      const r = await fetch(url, { method: 'POST', headers: gem ? { 'content-type': 'application/json', 'x-goog-api-key': key } : { 'content-type': 'application/json', authorization: 'Bearer ' + key }, body: JSON.stringify(body), signal: AbortSignal.timeout(180000) }); seen.http = r.status;
      const raw = await r.text(); seen.raw = raw;
      if (r.status === 429 || r.status >= 500) { if (t === 2 || /per ?day|daily/i.test(raw)) { const e = new Error(`${prov} rate limit or quota reached (HTTP ${r.status}): ${say(flat(raw).slice(0, 200))}`); e.quota = true; throw e; } await new Promise(s => setTimeout(s, 20000 * (t + 1))); continue; }
      if (!r.ok) throw new Error(`${prov} said HTTP ${r.status}: ${say(flat(raw).slice(0, 200))}`);
      let j; try { j = JSON.parse(raw); } catch { throw new Error(`${prov} sent a reply that is not JSON (HTTP ${r.status})`); } seen.json = j; const txt = gem ? (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('') : ((c) => Array.isArray(c) ? c.map(p => p.text || '').join('') : c || '')(j.choices?.[0]?.message?.content);
      let a; try { a = JSON.parse(txt.replace(/<think>[\s\S]*?<\/think>/g, '').trim().replace(/^```json\s*|\s*```$/g, '')); } catch { if (t < 2) continue; { const blank = { id: row.id, shows: '', follows: '', notes: 'no usable answer', verdict: 'incomplete' }; seen.answers = [blank]; return blank; }; }
      a = Array.isArray(a) ? a[0] : a && a.items ? a.items[0] : a; if (!a || typeof a !== 'object') { if (t < 2) continue; { const blank = { id: row.id, shows: '', follows: '', notes: 'no usable answer', verdict: 'incomplete' }; seen.answers = [blank]; return blank; }; }
      a.id = row.id; a.verdict = verdict(a); seen.answers = [a]; return a;
    }
  } catch (e) { seen.error = e.name; throw e; } finally { rec?.done(seen); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2), opt = (k) => args.includes(k) ? args[args.indexOf(k) + 1] : '', dir = args.find(a => !a.startsWith('--') && a !== opt('--provider') && a !== opt('--model') && a !== opt('--replay') && a !== opt('--reader'));
  if (!dir) { console.log('Usage: node tools/picture-check.mjs content/open/pictures/<pack> [--provider gemini|groq|cloudflare] [--model <id>]'); process.exit(2); }
  const wrong = problems(dir), rows = objs(join(dir, 'pictures.csv'));
  const finish = () => { const c = consensus(dir); write(join(dir, 'pictures-consensus.csv'), ['id', 'picture', 'status', 'confirmed_by', 'disputed_by', 'stamp'], c);
    const n = (s) => c.filter(r => r.status === s).length; console.log(`${n('agreed') === c.length && c.length ? '✓' : '…'} ${dir}: ${c.length} pictures, ${n('agreed')} agreed by two checkers, ${n('disputed')} disputed, ${n('waiting')} waiting, ${n('no saved quote')} with no saved quote`);
    for (const r of c.filter(r => r.status !== 'agreed')) console.log(`  ${r.id} (${r.picture}): ${r.status}${r.confirmed_by ? ', confirmed by ' + r.confirmed_by : ''}${r.disputed_by ? ', disputed by ' + r.disputed_by : ''}`); };
  const prov = opt('--provider'), replay = opt('--replay');
  if (!prov && !replay) { for (const m of wrong) console.log('  ✗ ' + m); finish(); process.exit(0); }
  // a row with no picture, statement or id can't be asked at all; a missing saved quote only stops that row being agreed
  const fatal = wrong.filter(m => !/no saved source|not word for word/.test(m)); if (fatal.length) { for (const m of fatal) console.log('  ✗ ' + m); console.log('Nothing was asked.'); process.exit(1); }
  let answers = [], family;
  // --replay is for the tests only: it takes answers from a file, so it must never fill a reader's seat in real use
  if (replay && process.env.PICTURE_CHECK_REPLAY !== 'test') { console.log('✗ --replay is only for the tests.'); process.exit(1); }
  if (replay) { family = familyOf(opt('--reader')); answers = JSON.parse(readFileSync(replay, 'utf8')); }
  else {
    const model = opt('--model') || (prov === 'gemini' ? process.env.GEMINI_MODEL || 'gemini-3.6-flash' : prov === 'groq' ? 'qwen/qwen3.8-27b' : '@cf/meta/llama-4-scout-17b-16e-instruct');
    family = (model.match(/gemini|qwen|llama|mistral|glm|kimi/i) || [''])[0].toLowerCase();
    if (!POOL.includes(family)) { console.log(`✗ "${model}" is not from one of the checker families (${POOL.join(', ')}). Nothing was asked.`); process.exit(1); }
    const key = prov === 'gemini' ? process.env.GEMINI_API_KEY : prov === 'groq' ? process.env.GROQ_API_KEY : process.env.CLOUDFLARE_API_TOKEN;
    if (!key) { console.log(`✗ no key for ${prov} in the environment. Nothing was asked.`); process.exit(1); }
    const log = recorder({ topic: dir.split('/').filter(Boolean).pop(), kind: 'pictures', provider: prov, spec: { checks: ['shows', 'follows'], pass: 'confirmed' }, template: PROMPT, key: 'id', id: (x) => { const r = rows.find(y => y.id === x.id); return { id: x.id, stamp: stampOf(dir, r), planted: r.expect === 'no' }; } });
    // only what this family has not already read as it stands, plus every wrong-on-purpose picture each time
    // The wrong-on-purpose pictures go first, so a run cut short by a daily limit still keeps what it read after them. An incomplete reading is asked again.
    const have = new Map(objs(join(dir, `picturecheck.${family}.csv`)).filter(r => r.verdict !== 'incomplete').map(r => [r.id, r.stamp])), todo = [...rows.filter(r => r.expect === 'no'), ...rows.filter(r => r.expect !== 'no' && have.get(r.id) !== stampOf(dir, r))];
    if (todo.every(r => r.expect === 'no')) { console.log(`${family} has already read every picture as it stands`); finish(); process.exit(0); }
    try { for (const r of todo) { answers.push(await askOne(prov, model, key, r, dir, log)); if (prov === 'groq') await new Promise(s => setTimeout(s, 4000)); } }
    catch (e) { console.log('✗ ' + (e?.constructor === Error ? e.message : `${e?.name || 'error'} (details kept out of the public log)`) + (answers.length ? `. ${answers.length} of ${todo.length} were answered before that` : '')); if (!rows.filter(r => r.expect === 'no').every(r => answers.some(a => a.id === r.id))) { console.log('The wrong-on-purpose pictures were not all answered, so nothing is kept.'); process.exit(1); } }
  }
  if (!POOL.includes(family)) { console.log(`✗ "${family}" is not one of the checker families (${POOL.join(', ')}). Nothing is kept.`); process.exit(1); }
  const res = judge(dir, answers);
  if (!res.ok) { console.log(`✗ ${family} ${res.why}. Nothing is kept.`); process.exit(1); }
  save(dir, family, res.rows);
  console.log(`✓ ${dir}/picturecheck.${family}.csv: ${res.rows.filter(r => r.verdict === 'confirmed').length} confirmed, ${res.rows.filter(r => r.verdict === 'disputed').length} disputed, ${res.rows.filter(r => r.verdict === 'incomplete').length} incomplete (caught ${res.caught} of ${res.caught} wrong-on-purpose pictures)`);
  for (const r of res.rows.filter(r => r.verdict !== 'confirmed')) console.log(`  ${r.id}: ${r.verdict}${ON ? '' : ' — ' + r.notes}`);
  finish();
}
