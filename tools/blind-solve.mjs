#!/usr/bin/env node
// Blind solver for single best answer questions (Sofia, 15 Dec 2026; knowledge/claude/free-ai-models.md section 7, item 5).
//
// A free model from a family other than the writer answers each 5-option SBA without being told the key, twice:
//   1. cover the options: stem and task only, in its own words (a good item can be answered before the options are seen);
//   2. with the options, in the order students see them: its pick, how sure it is, and any other option it would defend.
// It is a difficulty and fairness check, never a checker: it never makes an item agreed and never blocks one.
// Flags, for the writer to look at:
//   - picked a distractor: the key may be wrong, or a distractor may be defensible;
//   - defends another option: two options may both be right;
//   - covered answer misses the key: the item may not pass the cover-the-options rule.
// Output: content/open/<topic>/solve.<family>.csv, one line per SBA (id, stamp, covered answer, pick, sure, also, flags).
//
// Usage: node tools/blind-solve.mjs content/open/<topic> [more topics] --provider cloudflare|zai [--only sba]
//   cloudflare: CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN, model @cf/zai-org/glm-4.7-flash (cheapest on the neuron budget)
//   zai: ZAI_API_KEY, model glm-4.7-flash on Z.ai's free tier
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { createHash } from 'node:crypto';
import { ON, say, needPlace, recordOther, readAll, stopOf, tokensOf } from './check-record.mjs'; // saves every request in full when CHECK_RECORDS is on
needPlace();

const args = process.argv.slice(2), opt = (k) => args.includes(k) ? args[args.indexOf(k) + 1] : '';
const dirs = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const PROV = opt('--provider') || 'cloudflare', ONLY = opt('--only') || 'sba';
const P = {
  cloudflare: { api: `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1`, key: process.env.CLOUDFLARE_API_TOKEN, model: '@cf/zai-org/glm-4.7-flash', family: 'glm' },
  zai: { api: 'https://api.z.ai/api/paas/v4', key: process.env.ZAI_API_KEY, model: 'glm-4.7-flash', family: 'glm' },
}[PROV];
if (!P || !dirs.length) { console.log('Usage: node tools/blind-solve.mjs content/open/<topic> [...] --provider cloudflare|zai'); process.exit(2); }
if (!P.key) { console.log(`${PROV}: no key in the environment`); process.exit(2); }
// Neuron cap for Cloudflare (GLM-4.7-flash: 5,500 in / 36,400 out per million tokens): a run stops before 1,500 neurons.
const RATE = [0.0055, 0.0364]; let neurons = 0; const CAP = 1500;

const sha = (s) => createHash('sha256').update(s).digest('hex');
// Options shuffled by a hash of the id, so the key is not always first (the solver never sees roles or rows).
const order = (q) => { const rest = q.options.map((o, i) => [sha(q.id + '|' + o.t), i]).filter(x => x[1] !== 0).sort((a, b) => a[0] < b[0] ? -1 : 1).map(x => x[1]);
  const at = parseInt(sha(q.id).slice(0, 8), 16) % q.options.length; rest.splice(at, 0, 0); return rest; };
const stampOf = (q) => sha(JSON.stringify([q.checker_text || q.stem, q.task, q.options.map(o => o.t)])).slice(0, 12);

async function ask(prompt, about) {
  let raw = '', http = 'not reported', j = null, stop = null;
  // never a checker, so its saved verdict is always "none"
  const log = () => { if (ON) recordOther({ kind: 'solve', ...about, attempt: 1, provider: PROV, route: process.env.PROVIDER || PROV, model_asked: P.model, model_answered: j?.model || 'not reported', prompt: sha(prompt).slice(0, 16), length_limit: 1200, tokens: tokensOf(j), usage: j?.usage || 'not reported', stop: stop || stopOf(j), http, verdict: 'none', planted: false, sent: prompt, raw }); };
  try {
  const r = await fetch(P.api + '/chat/completions', { method: 'POST', signal: AbortSignal.timeout(180000), headers: { authorization: 'Bearer ' + P.key, 'content-type': 'application/json' },
    body: JSON.stringify({ model: P.model, temperature: 0, max_tokens: 1200, messages: [{ role: 'user', content: prompt }] }) });
  http = r.status; const body = () => ON ? readAll(r, t => { raw = t; }) : r.text();
  if (!r.ok) throw new Error(`${PROV} HTTP ${r.status}: ${say((await body()).slice(0, 300))}`);
  j = ON ? JSON.parse(await body()) : await r.json(); const u = j.usage || {};
  if (PROV === 'cloudflare') { neurons += (u.prompt_tokens || 0) * RATE[0] + (u.completion_tokens || 0) * RATE[1]; }
  if (ON && !/finished|not reported/.test(stopOf(j).plain)) throw new Error(`the answer did not finish (${stopOf(j).plain})`);
  const text = (j.choices?.[0]?.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '');
  const m = text.match(/\{[\s\S]*\}/); if (!m) throw new Error('no JSON in the answer: ' + say(text.slice(0, 200)));
  try { return JSON.parse(m[0]); } catch (e) { throw ON ? new Error('the answer was not readable JSON') : e; }
  } catch (e) { if (!j) stop = { raw: e.name === 'TimeoutError' ? 'timed out' : 'error', plain: e.name === 'TimeoutError' ? 'timed out' : 'error' }; if (ON && e instanceof SyntaxError) throw new Error('the reply could not be read'); throw e; }
  finally { log(); }
}

const q = (s) => '"' + String(s ?? '').replace(/"/g, '""').replace(/\n/g, ' ') + '"';
const short = (s) => ON ? String(s ?? '').slice(0, 300) : s === undefined ? s : String(s);
let flagged = 0, total = 0;
for (const dir of dirs) {
  const f = join(dir, 'questions.json'); if (!existsSync(f)) continue;
  const data = JSON.parse(readFileSync(f, 'utf8')), QS = (data.questions || data).filter(x => x.options && x.options.length >= 4 && (!ONLY || x.id.includes(ONLY)));
  const out = join(dir, `solve.${P.family}.csv`), prev = existsSync(out) ? readFileSync(out, 'utf8').split('\n').slice(1).filter(Boolean) : [];
  const done = new Set(prev.map(l => l.split(',').slice(0, 2).join(',')));
  const lines = [...prev];
  for (const item of QS) {
    const st = stampOf(item); if (done.has(`${q(item.id)},${q(st)}`)) continue;
    if (PROV === 'cloudflare' && neurons > CAP) { console.log(`stopping: about ${Math.round(neurons)} neurons used, cap ${CAP}`); break; }
    const ord = order(item), letters = 'ABCDE', opts = ord.map((i, k) => `${letters[k]}. ${item.options[i].t}`).join('\n'), keyLetter = letters[ord.indexOf(0)];
    try {
      const a = await ask(`You are a final-year UK medical student sitting a single best answer exam. Answer from your own knowledge.\n\n${item.checker_text || item.stem}\n\n${item.task}\n\nNo options are shown yet. Give the single best answer in at most 8 words. Reply only with JSON: {"answer": "..."}`, { topic: basename(dir), id: item.id, stamp: st, step: "options covered" });
      const b = await ask(`You are a final-year UK medical student sitting a single best answer exam. Answer from your own knowledge.\n\n${item.checker_text || item.stem}\n\n${item.task}\n\n${opts}\n\nReply only with JSON: {"pick": "<letter>", "sure": "high|medium|low", "also_defensible": "<letter or empty>", "why": "<one sentence>"}`, { topic: basename(dir), id: item.id, stamp: st, step: "with the options" });
      const pick = String(b.pick || '').trim().toUpperCase().slice(0, 1), also = String(b.also_defensible || '').trim().toUpperCase().slice(0, 1);
      const keyWords = new Set(item.options[0].t.toLowerCase().match(/[a-z]{4,}/g) || []), covered = short(a.answer || ''), hit = (covered.toLowerCase().match(/[a-z]{4,}/g) || []).some(w => keyWords.has(w));
      const flags = [pick !== keyLetter ? `picked ${pick}, a distractor (${item.options[ord['ABCDE'.indexOf(pick)]]?.t || '?'})` : '', also && also !== pick ? `defends ${also} too` : '', !hit ? 'covered answer misses the key' : ''].filter(Boolean);
      if (flags.length) flagged++; total++;
      lines.push([q(item.id), q(st), q(covered), q(pick === keyLetter ? 'key' : pick), q(short(b.sure)), q(also), q(flags.join('; ')), q(short(b.why))].join(','));
      console.log(ON ? `${flags.length ? '⚑' : '✓'} ${item.id}` : `${flags.length ? '⚑' : '✓'} ${item.id}: ${pick === keyLetter ? 'key' : 'picked ' + pick} (${b.sure})${flags.length ? ' — ' + flags.join('; ') : ''}`);
    } catch (e) { console.log(`… ${item.id}: ${e.message}`); }
  }
  writeFileSync(out, 'id,stamp,covered_answer,pick,sure,also_defensible,flags,why\n' + lines.join('\n') + '\n');
}
console.log(`blind solver (${P.family}): ${total} solved, ${flagged} flagged${PROV === 'cloudflare' ? `, about ${Math.round(neurons)} neurons` : ''}`);
