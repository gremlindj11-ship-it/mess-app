// Runs an independent fact check of a claims file with an AI model, and writes factcheck.<model>.csv (Brief 2 columns).
// Providers: gemini (Google, GEMINI_API_KEY), groq (open models such as Qwen, GROQ_API_KEY), mistral (Mistral AI, MISTRAL_API_KEY; may stand in for gemini or qwen when its free quota is out), cloudflare (Workers AI, Llama 3.3 70B, CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID; saved as llama; may stand in for qwen). A stand-in only fills an empty seat, never as a third checker, and its runs carry the same planted faults: see tools/checkers.mjs (Sofia, 7 Dec 2026) and claude (Anthropic, ANTHROPIC_API_KEY). Add --provider groq, mistral, cloudflare or claude.
// The model sees only each claim sentence and its script-verified quote. It never sees another checker's file.
// Run: GEMINI_API_KEY=... node tools/ai-factcheck.mjs content/<area>/<condition> [--rows 67-107] [--model name]
// Add --story to check a story's own wording instead (short versions, tables, diagrams, linking lines) against the claims each rests on: writes storycheck.<model>.csv.
// Rows not listed keep their existing lines. The key is read from the environment only; never put it in a file.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { allowSend, stamp, rowsFile } from './rights.mjs';
import { join, basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { claimPlant, wrongNumber } from './claim-plant.mjs';
import { ON, say, needPlace, recorder, recordByHand, readAll, stopOf, verdictOf, clean, isFull } from './check-record.mjs'; // saves every check in full when CHECK_RECORDS is on; off, nothing here changes
const args = process.argv.slice(2), opt = (k) => args.includes(k) ? args[args.indexOf(k) + 1] : '', dir = args[0], PROV = opt('--provider') || 'gemini', GROQ = PROV === 'groq', MISTRAL = PROV === 'mistral', CF = PROV === 'cloudflare', AZ = PROV === 'azure', NV = PROV === 'nvidia', ZAI = PROV === 'zai', SN = PROV === 'sambanova', CO = PROV === 'cohere', LOCAL = PROV === 'local', OAI = GROQ || MISTRAL || CF || AZ || NV || ZAI || SN || CO || LOCAL, CLAUDE = PROV === 'claude', KEY = LOCAL ? 'none' : AZ ? (process.env.AZURE_AI_ENDPOINT && process.env.AZURE_AI_KEY) : NV ? process.env.NVIDIA_API_KEY : ZAI ? process.env.ZAI_API_KEY : SN ? process.env.SAMBANOVA_API_KEY : CO ? process.env.COHERE_API_KEY : GROQ ? process.env.GROQ_API_KEY : MISTRAL ? process.env.MISTRAL_API_KEY : CF ? (process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN) : CLAUDE ? process.env.ANTHROPIC_API_KEY : process.env.GEMINI_API_KEY;
// Add --changed to a by-hand story read to cover only the summaries that reader has not already confirmed as they stand.
// By-hand story read, for a model with no key here (ChatGPT or Codex on a subscription): --story --packet <file> writes the items to read, with planted faults mixed in; --story --answers <file> --packet <file> --name gpt marks the answers.
const PACKET = opt('--packet'), ANSWERS = opt('--answers'), HAND = !!PACKET;
if (!dir || (!KEY && !HAND)) { console.log('Usage: GEMINI_API_KEY=... node tools/ai-factcheck.mjs content/<area>/<condition> [--rows 2-66] [--provider groq, with GROQ_API_KEY | --provider cloudflare, with CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID | --provider mistral, with MISTRAL_API_KEY | --provider azure, with AZURE_AI_KEY and AZURE_AI_ENDPOINT (a model sold directly by Azure, e.g. DeepSeek; --model is the deployment name) | --provider claude, with ANTHROPIC_API_KEY] [--batch 24] [--model lite for Gemini Flash-Lite]'); process.exit(2); }
// Azure (Sofia's student credit, 8 Dec 2026) is an extra reader only: its files never take a seat's name (a Llama or Mistral
// deployment saves as azure-llama or azure-mistral, never llama or mistral; DeepSeek as azure-deepseek, apart from Groq's deepseek), so it can hold a row but never fill a seat.
// Azure: AZURE_AI_ENDPOINT is the deployment's Target URI, whole (…/chat/completions?api-version=…) or its base.
const AZURL = AZ ? (/\/chat\/completions/.test(process.env.AZURE_AI_ENDPOINT) ? process.env.AZURE_AI_ENDPOINT : process.env.AZURE_AI_ENDPOINT.replace(/\/+$/, '') + '/chat/completions' + (/\/openai\/v1$/.test(process.env.AZURE_AI_ENDPOINT.replace(/\/+$/, '')) ? '' : '?api-version=2024-05-01-preview')) : '';
// A base without its api-version gets the Foundry models one (2024-05-01-preview); the newer …/openai/v1 base takes none.
// An open model run on the check's own machine with llama.cpp's server (22 Dec 2026, on trial): no key, no daily limit, nothing leaves the
// machine. Its files are saved as local-<family>, which no seat accepts (tools/checkers.mjs), so a trial can never make anything agreed.
const API = LOCAL ? 'http://127.0.0.1:8080/v1' : AZ ? AZURL.replace(/\/chat\/completions.*$/, '') : NV ? 'https://integrate.api.nvidia.com/v1' : ZAI ? 'https://api.z.ai/api/paas/v4' : SN ? 'https://api.sambanova.ai/v1' : CO ? 'https://api.cohere.ai/compatibility/v1' : GROQ ? 'https://api.groq.com/openai/v1' : MISTRAL ? 'https://api.mistral.ai/v1' : CF ? `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1` : CLAUDE ? 'https://api.anthropic.com/v1' : 'https://generativelanguage.googleapis.com/v1beta', H = AZ ? { 'api-key': process.env.AZURE_AI_KEY, 'content-type': 'application/json' } : OAI ? { authorization: 'Bearer ' + (CF ? process.env.CLOUDFLARE_API_TOKEN : KEY), 'content-type': 'application/json' } : CLAUDE ? { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' } : { 'x-goog-api-key': KEY, 'content-type': 'application/json' };
const STORY = args.includes('--story');
const COLS = STORY ? ['row', 'verdict', 'strength', 'numbers', 'nothing_added', 'not_misleading', 'notes'] : ['row', 'verdict', 'population', 'trigger', 'action', 'strength', 'numbers', 'alternatives', 'exceptions', 'safety', 'notes'], CHECKS = COLS.slice(2, -1);
const WORD = { pass: 'confirmed', fail: 'disputed', incomplete: 'incomplete' }, SPEC = { checks: CHECKS, pass: 'confirmed' };
if (ON && (!HAND || ANSWERS)) needPlace();
const csv = (t) => { const rows = []; let row = [], f = '', q = false; t = t.replace(/^﻿/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => x.trim())); };
const objs = (p) => { const [h, ...rs] = csv(readFileSync(p, 'utf8')); return rs.map(r => Object.fromEntries(h.map((k, i) => [k.trim().toLowerCase(), (r[i] || '').trim()]))); };
const q = (s) => '"' + String(s ?? '').replace(/"/g, '""') + '"';
export const PROMPT = `You are an independent fact checker for medical revision notes. Each item has: row, claim, guideline_quote. The guideline_quote is the exact text of the guideline and is correct. Check the CLAIM against its own guideline_quote only. Do not use your own medical knowledge to fill gaps.

Wording convention (equal strength, not a mismatch): guideline commands such as "Offer", "Give", "Measure", "Refer" = "should"; "Do not" = "should not"; "Consider" = "can be considered"; "must" is right only where the quote itself says "must". Table rows are definitions.

For EVERY item, judging the claim sentence alone, answer "yes", "no" or "n.a." for each of: population (same people: age, diagnosis status, setting), trigger (same condition for acting), action (same thing to do), strength, numbers (every number, unit and threshold), alternatives (every "or" branch in the quote is kept), exceptions (every "unless" or "if" is kept), safety (warning, follow-up and escalation steps are kept).
Check both directions: the claim must say NO MORE than the quote and NO LESS.
Stand-alone test: a student reads the claim by itself, with no heading and no other row. The claim must name who or which condition it applies to, and the quote must contain those words too. If the claim leaves that out (for example "people" with no diagnosis, or a prescribing rule with no condition), or names a group the quote does not, population is "no".
Lists: if the quote lists separate items and the claim nests them under one of them, or under an example, alternatives is "no".
verdict: "confirmed" only if all eight are yes or n.a.; otherwise "disputed".
notes: one specific sentence per item saying what you checked or exactly what is wrong. Never reuse a note.
Be strict. Finding problems is the point.

Return only a JSON array, one object per item, with keys: row, verdict, population, trigger, action, strength, numbers, alternatives, exceptions, safety, notes.`;
export const STORY_PROMPT = `You are an independent checker for medical revision notes. Each item has: row, kind, summary, claims. Each claim is a statement already checked against the guideline, with its guideline_quote. Treat the claims as correct. The summary is Mess's own shorter wording, shown to students in place of the claims. Judge the SUMMARY against its own claims only. Do not use your own medical knowledge to fill gaps.

Wording convention: "should", "should be offered" and a plain instruction are the same strength. "Should not" and "do not" are the same. "Can be considered" is weaker than "should". "Should be considered" is stronger than "can be considered".

For EVERY item answer "yes", "no" or "n.a." for each of:
- strength: every recommendation in the summary has the same strength as in its claims. Nothing is made stronger or weaker. A summary with no recommendation in it (a patient's words, a finding, a result) is "n.a.".
- numbers: every number, threshold and unit in the summary is in its claims and attached to the same thing.
- nothing_added: the summary states no fact, group, cause or instruction that its claims do not state. Linking lines and the big idea may frame and connect, but any fact inside them must be in the claims.
- not_misleading: a summary is allowed to leave detail out. Answer "no" only if what is left out would change what a student does: a missing exception, a missing condition for acting, a missing "do not", or a group wrongly widened. A summary that says there is more ("with exceptions", "unless") is not misleading.
For a table or diagram, check every cell and every path.
For an explain-later question (its kind says so), the points must explain the answer to a student who only has the card. Answer "no" to not_misleading if a step between cause and result is missing, a point answers something the question did not ask, a point only names the thing instead of giving the reason, or a term a final-year student may not know is left unexplained. Say which in the note.
verdict: "confirmed" only if all four are yes or n.a.; otherwise "disputed".
notes: one specific sentence per item saying what you checked or exactly what is wrong. Never reuse a note.
Be strict. Finding problems is the point.

Fill every key with "yes", "no" or "n.a."; never leave one empty (an empty answer counts as a dispute).

Return only a JSON array, one object per item, with keys: row, verdict, strength, numbers, nothing_added, not_misleading, notes.`;
// Candidate models, newest first. Google retires models, so ask() moves on to the next when one is refused.
async function models() {
  if (CLAUDE) return [opt('--model') || process.env.CLAUDE_MODEL || 'claude-sonnet-5-5'];
  // Cloudflare runs one model only: its neuron prices below are for this model, so any other --model is refused (#264 review)
  if (CF) { const m = opt('--model') || CF_LLAMA; if (!CF_RATES[m]) throw new Error(`cloudflare: only ${Object.keys(CF_RATES).join(' or ')} are allowed (their prices set the spending cap)`); return [m]; }
  // Gemini Flash-Lite (Sofia, 7 Dec 2026): it has its own free daily quota (about 500 requests, against Flash's 20), so it is the
  // gemini checker once Flash's quota is out: it comes last in the list, and a pinned GEMINI_MODEL hands over to it on a final 429.
  // Its runs carry the same planted fault in every batch, so a Flash-Lite that confirms one saves nothing. --model lite asks for it directly.
  const LITE = /-flash-lite(-preview|-latest)?$/;
  const geminiList = async () => { const r = await fetch(API + '/models?pageSize=200', { headers: H, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error('could not list models: HTTP ' + r.status);
    return ((await r.json()).models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', '')).filter(n => /^gemini-[\d.]+-(pro|flash|flash-lite)(-preview|-latest)?$/.test(n)); };
  const ver = n => parseFloat(n.split('-')[1]) || 0, rank = n => ver(n) * 10 + (/-pro/.test(n) ? 1 : 0) - (/preview/.test(n) ? .5 : 0) - (LITE.test(n) ? 1000 : 0);
  if (!OAI && !CLAUDE && opt('--model') === 'lite') { const l = (await geminiList()).filter(n => LITE.test(n)).sort((a, b) => rank(b) - rank(a)); if (!l.length) throw new Error('no Gemini Flash-Lite model found. Use --model with its exact name.'); return l; }
  if (opt('--model')) return [opt('--model')];
  if (!OAI && !CLAUDE && process.env.GEMINI_MODEL) { const pin = process.env.GEMINI_MODEL; PIN_QUOTA_ONLY = true; let l = []; try { l = (await geminiList()).filter(n => LITE.test(n) && n !== pin).sort((a, b) => rank(b) - rank(a)); } catch (e) { /* the pin alone, as before */ } return [pin, ...l]; }
  // NVIDIA's free API (build.nvidia.com; Sofia, 15 Dec 2026): Nemotron 3 Ultra on trial as a checker from a third family (NVIDIA).
  // Its files are saved as nemotron, which no seat accepts yet (tools/checkers.mjs), so a trial run can never make anything agreed.
  if (NV) { const r = await fetch(API + '/models', { headers: H, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error('could not list models: HTTP ' + r.status); const ids = ((await r.json()).data || []).map(m => m.id);
    const out = ids.filter(i => /nemotron/i.test(i) && /ultra/i.test(i)); console.log('nvidia models with nemotron:', ids.filter(i => /nemotron/i.test(i)).join(', ')); if (!out.length) throw new Error('no Nemotron Ultra model found on NVIDIA. Use --model with its exact id.'); return out; }
  // Z.ai direct (Sofia, 15 Dec 2026): GLM-4.7-Flash is free there, which saves Cloudflare neurons. Saved as glm, its own seat family.
  if (ZAI) return ['glm-4.7-flash'];
  // Audit readers (Sofia, 15 Dec 2026; free-ai-models.md section 7, item 3): DeepSeek on SambaNova (20 requests a day per model)
  // and Cohere Command A (trial key, 1,000 calls a month). Run with --audit: they write audit.<name>.csv, which no gate reads.
  if (SN) return [opt('--model') || 'DeepSeek-V3.2', 'DeepSeek-V3.1'];
  if (CO) return [opt('--model') || 'command-a-03-2025'];
  if (AZ) return ['deepseek']; // the deployment name Sofia gives it
  if (MISTRAL) return ['mistral-medium-latest', 'mistral-large-latest', 'mistral-small-latest']; // free tier: 1 request a second, tokens by the month
  if (GROQ) { const r = await fetch(API + '/models', { headers: H }); if (!r.ok) throw new Error('could not list models: HTTP ' + r.status); const ids = ((await r.json()).data || []).map(m => m.id);
    // Prefer big open models from makers other than OpenAI and Google, so this check is independent of GPT and Gemini.
    const pref = [/llama.*(70b|90b|405b)/i, /qwen/i, /kimi|moonshot/i, /deepseek/i, /llama/i]; const out = []; for (const re of pref) for (const id of ids.filter(i => re.test(i) && !/guard|whisper|tts|vision-preview/i.test(i)).sort().reverse()) if (!out.includes(id)) out.push(id);
    if (!out.length) throw new Error('no suitable Groq model found among: ' + ids.join(', ') + '. Use --model.'); return out; }
  const names = await geminiList();
  if (!names.length) throw new Error('no Gemini model found. Set the GEMINI_MODEL variable.'); return names.sort((a, b) => rank(b) - rank(a));
}
// Token log (orders.md BUILD 8a): every request is counted, with what the provider reports it used, and printed as one line when the run ends.
const ASK_MS = Number(process.env.MESS_ASK_MS) || 180000;
let PIN_QUOTA_ONLY = false; // a pinned GEMINI_MODEL hands over to Flash-Lite only when its quota is out, never when it is refused (400, 403, 404)
let DAY_OUT = null; // Groq's daily allowance is out and no model is left: nothing more is asked, and the run ends with code 75 so the workflow starts no further topic
process.on('exit', () => { if (DAY_OUT) process.exitCode = 75; });
// no wait may end later than CHECK_WAIT_MIN after the job began (CHECK_JOB_START, in seconds): one limit for every topic in it, so the job's own time limit never cuts a topic off unsaved
let PACED = false, LAST_ASK = 0;
const WAIT_TILL = process.env.CHECK_WAIT_MIN ? 1000 * (Number(process.env.CHECK_JOB_START) || Date.now() / 1000) + 60000 * Number(process.env.CHECK_WAIT_MIN) : 0;
const refill = (s) => { const m = s.match(/again in (?:(\d+)h)?(?:(\d+)m)?([\d.]+)s/i); return m ? Math.ceil(3600 * (m[1] || 0) + 60 * (m[2] || 0) + Number(m[3])) + 10 : 0; };
let spareModels = 0; // models still left to hand over to; a used-up daily quota only hands over at once when there is one
const USE = { req: 0, timedOut: 0, limited: 0, in: 0, out: 0, think: 0, models: new Set(), why: new Set() };
process.on('exit', () => { if (USE.req) console.log(`tokens: ${PROV} requests ${USE.req} (rate-limited ${USE.limited}), input ${USE.in}, output ${USE.out}, thinking ${USE.think}; models ${[...USE.models].join(',')}${USE.timedOut ? '; no answer in time ' + USE.timedOut : ''}${USE.why.size ? '; limits hit: ' + [...USE.why].join(' | ') : ''}`); });
// Workers AI's free allowance is 10,000 neurons a day (UTC); past it a Workers Paid account is billed, and Mess spends nothing.
// So a run stops itself at CF_NEURON_CAP (default 4,000, about two runs a day), counted from the tokens Cloudflare reports
// at the Llama 3.3 70B fp8-fast rates: 26,668 neurons per million input tokens, 204,805 per million output (pricing page, 6 Dec 2026).
const CF_CAP = Number(process.env.CF_NEURON_CAP) || 4000; let cfNeurons = 0;
// Neurons per token for each allowed Workers AI model. Qwen 3.8 27B (the model Groq served as the Qwen seat; added 12 Dec 2026 while
// Groq is blocked): $0.45 and $3.20 per million input and output tokens on its model page, at $0.011 per 1,000 neurons.
const CF_LLAMA = '@cf/meta/llama-3.3-70b-instruct-fp8-fast', CF_QWEN = '@cf/qwen/qwen3.8-27b', CF_KIMI = '@cf/moonshotai/kimi-k2.5', CF_GLM = '@cf/zai-org/glm-4.7-flash';
// Neurons per token, from Cloudflare's Workers AI pricing page (checked 15 Dec 2026)
const CF_RATES = { [CF_LLAMA]: [0.026668, 0.204805], [CF_QWEN]: [0.040909, 0.290909], [CF_KIMI]: [0.054545, 0.272727], [CF_GLM]: [0.0055, 0.0364] };
const CF_MODEL = CF ? (opt('--model') || CF_LLAMA) : '', CF_OUT = /qwen|kimi|glm/i.test(CF_MODEL) ? 4000 : 2000, [CF_IN_RATE, CF_OUT_RATE] = CF_RATES[CF_MODEL] || CF_RATES[CF_LLAMA];
// each request reserves its worst case before it is sent (input at one token per UTF-8 byte, which no tokenizer exceeds, plus 64 for
// the chat framing, plus every output token allowed), so the
// cap is never passed by the request that crosses it; a request that fails keeps its reservation, in case Cloudflare billed it
const cfReserve = (text) => { const est = (Buffer.byteLength(text, 'utf8') + 64) * CF_IN_RATE + CF_OUT * CF_OUT_RATE;
  if (cfNeurons + est > CF_CAP) { const e = new Error(`cloudflare: the next request could take this run to about ${Math.round(cfNeurons + est)} neurons, over its cap of ${CF_CAP} (free allowance 10,000 a day); stopping so nothing is billed`); e.noSplit = true; throw e; }
  cfNeurons += est; return est; };
function addUse(j, model, reserved = 0) {
  USE.models.add(model);
  if (CF) { const o = j.usage || {}; cfNeurons -= reserved; cfNeurons += (o.prompt_tokens || 0) * CF_IN_RATE + (o.completion_tokens || 0) * CF_OUT_RATE;
    if (cfNeurons > CF_CAP) { const e = new Error(`cloudflare: this run used about ${Math.round(cfNeurons)} neurons, over its cap of ${CF_CAP} (free allowance 10,000 a day); stopping so nothing is billed`); e.noSplit = true; throw e; } }
  const g = j.usageMetadata, o = j.usage;
  if (g) { USE.in += g.promptTokenCount || 0; USE.out += g.candidatesTokenCount || 0; USE.think += g.thoughtsTokenCount || 0; }
  else if (o) { USE.in += o.prompt_tokens || o.input_tokens || 0; const th = o.completion_tokens_details?.reasoning_tokens || 0; USE.out += Math.max(0, (o.completion_tokens || o.output_tokens || 0) - th); USE.think += th; }
}
// GEMINI_THINKING=low|high (orders BUILD 8f): a test setting only; it is kept only if every planted fault is still caught
const THINK = /^(minimal|low|medium|high)$/.test(process.env.GEMINI_THINKING || '') ? process.env.GEMINI_THINKING : '';
let GROQ_PAUSE = 61000;
let REC = null; // the recorder for this run's kind of check (tools/check-record.mjs); null unless CHECK_RECORDS is on
// An answer cut off at the length limit counts for nothing. It is asked again in smaller batches, never as the same question.
// `lone`: when a single item is still cut off (or blocked), that item alone stays unread; the rest of the topic goes on.
const cutOff = () => Object.assign(new Error('the answer was cut off at the length limit'), { lone: true });
async function ask(model, items, prompt) {
  const text = (prompt || (STORY ? STORY_PROMPT : PROMPT)) + (OAI ? '\nWrap the array in an object: {"items": [...]}.' : '') + '\n\nItems:\n' + JSON.stringify(items);
  const url = AZ ? AZURL : OAI ? API + '/chat/completions' : CLAUDE ? API + '/messages' : `${API}/models/${model}:generateContent`;
  const body = OAI ? { model, temperature: 0, max_tokens: LOCAL ? 4000 : MISTRAL || AZ || NV || ZAI ? 16000 : SN || CO ? 8000 : CF ? CF_OUT : 950, ...(CF || AZ || NV || ZAI || SN || CO ? {} : { response_format: { type: 'json_object' } }), ...(NV || LOCAL ? { chat_template_kwargs: { enable_thinking: false } } : {}), messages: [{ role: 'user', content: text }] } : CLAUDE ? { model, max_tokens: 16000, messages: [{ role: 'user', content: text }] } : { contents: [{ role: 'user', parts: [{ text }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0, ...(THINK ? { thinkingConfig: { thinkingLevel: THINK } } : {}) } };
  if (DAY_OUT) throw DAY_OUT;
  let limited = 0, timedOut = 0;
  for (let t = 0; t < 3; t++) {
    // a call that hangs is cut off after 3 minutes and tried again (6 Dec: one stuck call held a run for 30 minutes); 3 minutes,
    // not less, because a big Gemini batch with thinking on can take over a minute and a half to answer
    const reserved = CF ? cfReserve(text) : 0;
    const log = REC && REC.open({ model, text, limit: body.max_tokens, items }), seen = {};
    // once Groq has said the day is out, ask no faster than its requests come back (one in 14.4 min) or its tokens do (one in 0.43 s), so none is spent on a refusal
    if (PACED && LAST_ASK) { const gap = LAST_ASK + Math.max(865e3, (text.length / 4 + 950) * 432) - Date.now(); if (gap > 0 && Date.now() + gap <= WAIT_TILL) await new Promise(s => setTimeout(s, gap)); }
    LAST_ASK = Date.now();
    USE.req++; let r; const stop = new AbortController(), timer = setTimeout(() => stop.abort(), ASK_MS);
    // the 3-minute limit runs until the whole answer is read, not just its headers (a body can stall too)
    try {
      r = await fetch(url, { method: 'POST', headers: H, body: JSON.stringify(body), signal: stop.signal }); seen.http = r.status;
      // an error whose text never arrives (the timer cut it off) counts as no answer in time, not as a rate limit; a final 429 still hands over to the next model
      if (r.status === 429 || r.status >= 500) { const whole = (await (REC ? readAll(r, t => { seen.raw = t; }) : r.text()).catch(() => seen.raw || '')).replace(/\s+/g, ' '), why = whole.slice(0, 3000); clearTimeout(timer); const stalled = stop.signal.aborted; log?.done({ ...seen, stop: stalled ? 'timed out' : 'error' });
        if (stalled) { USE.timedOut++; timedOut++; console.log(`${PROV} gave no answer in ${ASK_MS / 1000} s (try ${t + 1} of 3; HTTP ${r.status}, its text never arrived)`); } else { limited++; USE.limited++; if (r.status === 429) console.log(`${PROV} HTTP 429 for ${model}: ${say(why)}`); } const qm = why.match(/quota[_ ]?(?:metric|id)[^,;]{0,80}|PerDay|PerMinute|tokens per (?:day|minute)|requests per (?:day|minute)/i); if (qm) USE.why.add(ON ? (/day/i.test(qm[0]) ? 'per day' : /minute/i.test(qm[0]) ? 'per minute' : 'quota') : qm[0].slice(0, 80));
        // a used-up daily quota won't come back in a minute: hand over to the next model (Flash-Lite after Flash) at once
        // Groq counts refused requests too, so it stops at the first one (31 Dec 2026: 60 of 103 requests were refusals)
        const day = /PerDay/i.test(whole) || (GROQ && /(?:requests|tokens) per day/i.test(whole));
        // Groq's daily tokens drip back all day (200,000 a day, about 139 a minute), and so do its requests (100 a day, refused ones
        // counted too: 31 Dec 2026), and the refusal names the wait. GLM's free door is
        // often just overloaded (code 1305). With CHECK_WAIT_MIN set, the run sits that out and asks again, until that many minutes
        // after the job began, so one run can work through the day.
        const wait = stalled || r.status !== 429 ? 0 : GROQ && day && !spareModels ? refill(whole) : ZAI && /"code"\s*:\s*"?1305\b|overloaded/i.test(whole) ? 150 : 0;
        if (wait && Date.now() + wait * 1000 <= WAIT_TILL) { console.log(`${PROV} is ${GROQ ? "out of the day's tokens" : 'overloaded'}; waiting ${Math.ceil(wait / 60)} min`); await new Promise(s => setTimeout(s, wait * 1000)); if (GROQ && GROQ_PAUSE) PACED = true; t--; limited--; continue; }
        if (r.status === 429 && !stalled && day && (spareModels > 0 || GROQ)) { const e = new Error(PROV + ' daily quota used up for ' + model + ': ' + say(why.slice(0, 300))); e.nextModel = true; e.quota = true; if (GROQ && !spareModels) DAY_OUT = e; throw e; }
        if (t === 2 && (limited === 3 || r.status === 429)) { const e = new Error(PROV + ' rate limit or quota reached for ' + model + ' (HTTP ' + r.status + '): ' + say(why)); e.nextModel = true; e.quota = r.status === 429; throw e; } await new Promise(s => setTimeout(s, 25000 * (t + 1))); continue; }
      // Groq answers 400 json_validate_failed when the model's JSON came out broken (8 Dec: ACS and stroke card reads): ask again, as for any unusable answer
      if (r.status === 400 && GROQ) { const t400 = await text_(r, seen); if (REC && /json_validate_failed/.test(t400) && /max(imum)? completion tokens/i.test(t400)) { log.done({ ...seen, stop: 'hit limit' }); throw cutOff(); } if (/json_validate_failed/.test(t400)) { if (t < 2) { console.log(`${PROV} could not make valid JSON (try ${t + 1} of 3), asking again`); continue; } const e = new Error(PROV + ' could not make valid JSON in 3 tries with ' + model); e.nextModel = true; throw e; } const e = new Error(PROV + ' said HTTP 400: ' + say(t400.slice(0, 200))); e.nextModel = true; throw e; }
      if (r.status === 404 || r.status === 403 || r.status === 400) { const e = new Error(PROV + ' said HTTP ' + r.status + ': ' + say((await text_(r, seen)).slice(0, 200))); e.nextModel = true; throw e; }
      if (!r.ok) throw new Error(PROV + ' said HTTP ' + r.status + ': ' + say((await text_(r, seen)).slice(0, 200)));
      // Groq's free tier allows about 1,000 output tokens a minute, so batches wait a minute between them. A paid (Developer) account
      // reports a much bigger tokens-a-minute limit in x-ratelimit-limit-tokens: then the wait goes (Sofia's pay-as-you-go, 8 Dec 2026).
      if (GROQ && GROQ_PAUSE) { const tpm = Number(r.headers?.get?.('x-ratelimit-limit-tokens')); if (tpm > 10000) { GROQ_PAUSE = 0; console.log(`groq allows ${tpm} tokens a minute (paid), so no pause between batches`); } }
      const j = REC ? parsed(await text_(r, seen)) : await r.json(); seen.json = j; addUse(j, model, reserved); const txt = OAI ? ((c => Array.isArray(c) ? c.filter(p => p.type === 'text').map(p => p.text || '').join('') : (c || ''))(j.choices?.[0]?.message?.content)) : CLAUDE ? (j.content || []).filter(p => p.type === 'text').map(p => p.text || '').join('').trim() : (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
      // the provider says it stopped early (length limit, blocked, error): nothing is rescued from what did arrive
      if (REC) { const how = stopOf(j).plain; if (how === 'hit limit') throw cutOff(); if (/blocked|error/.test(how)) throw Object.assign(new Error(`${PROV} did not finish its answer (${how})`), { lone: how === 'blocked' }); }
      try { const t2 = txt.replace(/<think>[\s\S]*?<\/think>/g, '').trim(), t3 = AZ && !/^[[{]/.test(t2) ? t2.slice(Math.min(...['{', '['].map(c => t2.indexOf(c)).filter(i => i >= 0))) : t2; const a = JSON.parse(t3.replace(/^```json\s*|\s*```$/g, '')); const arr = Array.isArray(a) ? a : a.items; if (Array.isArray(arr)) { if (!REC) return arr; log.done({ ...seen, answers: arr }); return [...REC.pick(items, arr).values()].filter(x => x.a).map(x => x.a); } } catch (e) { if (e.code) throw e; /* a file that can't be written (e.code) stops the run; anything else: try again */ }
    } catch (e) { if (stop.signal.aborted && !e.nextModel) log?.done({ ...seen, json: null, stop: 'timed out' }); else seen.error = e.name; if (e.nextModel || e.noSplit || !stop.signal.aborted) throw e; USE.timedOut++; timedOut++; console.log(`${PROV} gave no answer in ${ASK_MS / 1000} s (try ${t + 1} of 3)`); continue; }
    finally { clearTimeout(timer); log?.done(seen); }
  }
  // every try timed out: a smaller batch would only time out again, three minutes a try, so the run stops here instead
  if (timedOut === 3) { const e = new Error(`${PROV} gave no answer in time, 3 tries`); e.noSplit = true; throw e; }
  throw new Error('no usable answer after 5 tries');
}
// A second try at a blank sub-check that gets no answer (quota, time) leaves the item incomplete; a planted fault let through still ends the run
const leave = (e) => { if (e.plant || e.code) throw e; console.log('no answer to the second try, so those stay incomplete'); return []; };
// Bodies are kept as they arrive, so the record holds even half an answer
async function text_(r, seen) { return REC ? readAll(r, t => { seen.raw = t; }) : r.text(); }
function parsed(t) { try { return JSON.parse(t); } catch { throw new Error('the provider\'s reply could not be read'); } }
const groqWait = async () => { if (ON && GROQ && GROQ_PAUSE) await new Promise(s => setTimeout(s, GROQ_PAUSE)); };
// Question mode: the packet and the marking both come from check-questions.mjs, so the planted wrong questions, the writer refusal and the stamp rules are the same as a by-hand check.
// Card mode is the same, with tools/check-cards.mjs and the folder's cards.json.
if (args.includes('--questions') || args.includes('--cards') || args.includes('--links') || args.includes('--seconds')) {
  const CARDS = args.includes('--cards'), LINKS = args.includes('--links'), SECONDS = args.includes('--seconds'), SLICE = LINKS && opt('--slice') ? ['--slice', opt('--slice')] : [];
  if (STORY || (CARDS && args.includes('--questions'))) { console.log('✗ --questions, --cards and --story cannot be combined'); process.exit(1); }
  const cq = fileURLToPath(new URL(SECONDS ? './check-seconds.mjs' : LINKS ? './link-check.mjs' : CARDS ? './check-cards.mjs' : './check-questions.mjs', import.meta.url)), pkF = join(tmpdir(), `mess-q-packet-${process.pid}.json`), anF = join(tmpdir(), `mess-q-answers-${process.pid}.json`);
  const nameFor = (m) => LOCAL ? readerName(m) : CLAUDE ? 'claude' : NV ? 'nemotron' : AZ ? (/deepseek/i.test(m) ? 'azure-deepseek' : /mistral/i.test(m) ? 'azure-mistral' : /llama/i.test(m) ? 'azure-llama' : /phi/i.test(m) ? 'azure-phi' : 'azure') : MISTRAL ? 'mistral' : ZAI ? 'glm' : SN ? 'deepseek' : CO ? 'cohere' : CF ? (/qwen/i.test(m) ? 'qwen' : /kimi/i.test(m) ? 'kimi' : /glm/i.test(m) ? 'glm' : 'llama') : GROQ ? (/llama/i.test(m) ? 'llama' : /qwen/i.test(m) ? 'qwen' : /kimi|moonshot/i.test(m) ? 'kimi' : /deepseek/i.test(m) ? 'deepseek' : /gpt-oss/i.test(m) ? 'gptoss' : 'groq') : 'gemini';
  const list = await models(); let model = list.shift(); spareModels = list.length; GROQ_PAUSE = 61000; /* a new model shows its own limit before the pause goes */ const answered = new Set();
  // --changed (orders.md BUILD 8b): send only what this checker hasn't already agreed as it stands
  const SKIP = !args.includes('--changed') || SECONDS ? [] : LINKS ? ['--open-only'] : ['--changed-by', nameFor(model), ...(CARDS ? [] : ['--ready-only'])];
  try { const o = execFileSync(process.execPath, [cq, dir, '--packet', pkF, ...SLICE, ...SKIP], { encoding: 'utf8' }).trim(); console.log(o); if (/nothing to send/.test(o)) process.exit(0); }
  catch (e) { console.log((e.stdout || e.message).trim()); process.exit(1); }
  const pk = JSON.parse(readFileSync(pkF, 'utf8')), qPrompt = pk.instructions + '\n\n' + pk.answer_format + '\nAnswer for every item, using its exact "id".';
  // --real-map: which packet item is which question, card or pair; whatever is not in it was planted (link packets carry this themselves)
  let qSpec = null, mapF = {};
  if (ON) { mapF = LINKS ? { spec: pk.spec, real: Object.fromEntries(Object.entries(pk.real).map(([id, [link, side]]) => [id, [`${link} ${side}`, id]])) } : JSON.parse(execFileSync(process.execPath, [cq, dir, '--real-map'], { encoding: 'utf8' })); qSpec = mapF.spec;
    REC = recorder({ topic: basename(dir), kind: SECONDS ? 'seconds' : LINKS ? 'link' : CARDS ? 'card' : 'question', provider: PROV, spec: qSpec, template: qPrompt, key: 'id', id: (x) => ({ item: x.id, id: mapF.real[x.id]?.[0] || '', stamp: mapF.real[x.id]?.[1] || '', planted: LINKS ? pk.planted.some(p => p[0] === x.id) : !mapF.real[x.id], ...(LINKS && pk.controls.includes(x.id) ? { control: true } : {}) }) }); }
  const lone = new Set(), all = [], B = GROQ ? (LINKS || CARDS ? 4 : 2) : Math.min(8, Math.max(2, Number(opt('--batch')) || 4));
  for (let i = 0; i < pk.items.length; i += B) {
    if (GROQ && i > 0 && GROQ_PAUSE) await new Promise(s => setTimeout(s, GROQ_PAUSE));
    if (MISTRAL && i > 0) await new Promise(s => setTimeout(s, 1500));
    const part = pk.items.slice(i, i + B); let ans;
    const askSplit = async (items) => { try { return await ask(model, items, qPrompt); } catch (e) { if (e.lone && items.length < 2) { lone.add(items[0].id); return []; } if (e.nextModel || e.noSplit || items.length < 2) throw e; const h = Math.ceil(items.length / 2); console.log(`no usable answer for ${items.length} items, splitting`); const a = await askSplit(items.slice(0, h)); await groqWait(); return [...a, ...await askSplit(items.slice(h))]; } };
    for (;;) { try { ans = await askSplit(part); break; } catch (e) { if (!e.nextModel || !list.length || (PIN_QUOTA_ONLY && !e.quota)) throw e; console.log(`${model} refused (${e.message.slice(0, 60)}…), trying ${list[0]}`); model = list.shift(); spareModels = list.length; GROQ_PAUSE = 61000; /* a new model shows its own limit before the pause goes */ PIN_QUOTA_ONLY = false; /* the quota-only rule is for the pin; Flash-Lite models may hand over as before */ } }
    if (i === 0) console.log(`Checking ${pk.items.length} ${SECONDS ? 'second-source' : LINKS ? 'link' : CARDS ? 'card' : 'question'} items of ${dir} with ${model}`);
    // every checker whose answers are kept is noted, so a run that mixed checkers can't save them under one name
    for (const a of ans) if (a && a.id && part.some(x => x.id === a.id) && !all.some(x => x.id === a.id)) { all.push(a); answered.add(nameFor(model)); }
    let miss = part.filter(x => !all.some(a => a.id === x.id));
    for (let t = 0; miss.length && t < 2; t++) { console.log(`no answer for ${miss.length} item(s), asking again`); const more = await askSplit(miss); for (const a of more) if (a && a.id && miss.some(x => x.id === a.id) && !all.some(x => x.id === a.id)) { all.push(a); answered.add(nameFor(model)); } miss = part.filter(x => !all.some(a => a.id === x.id)); if (miss.length && miss.every(x => lone.has(x.id))) break; }
    // a blank sub-check: asked once more, and a planted item twice, since an unfinished answer to one doesn't show it was caught
    if (ON) for (let t = 0; t < 2; t++) { const blank = part.filter(x => (t === 0 || !mapF.real[x.id]) && verdictOf(all.find(a => a.id === x.id), qSpec) === 'incomplete'); if (!blank.length) break;
      console.log(`${blank.length} item(s) came back incomplete, asking again`); await groqWait(); for (const a of await askSplit(blank).catch(leave)) { const k = all.findIndex(b => b.id === a.id); if (k >= 0 && verdictOf(a, qSpec) !== 'incomplete') all[k] = a; } }
    // an item that never fits the length limit goes to the marking as a blank: a real one is saved as incomplete, a planted one refuses the read
    if (ON) { for (const x of miss.filter(x => lone.has(x.id))) all.push({ id: x.id }); miss = miss.filter(x => !lone.has(x.id)); }
    if (miss.length) throw new Error('no answer for items ' + miss.map(m => m.id).join(', '));
    await new Promise(s => setTimeout(s, 4000));
  }
  const name = nameFor(model);
  // answers are saved under one checker's name, so a run where more than one checker's answers were kept saves nothing
  // (a model that failed before giving any answer doesn't count)
  if (answered.size > 1 || (answered.size && !answered.has(name))) { console.log(`✗ ${[...answered].join(' and ')} answered parts of this run. Nothing was saved; run again with --model set to one checker.`); process.exit(1); }
  if (SKIP[0] === '--changed-by' && SKIP[1] !== name) { console.log(`✗ the packet left out what ${SKIP[1]} had agreed, but ${name} answered. Nothing was saved; run again, or with --model set to the first checker.`); process.exit(1); }
  writeFileSync(anF, JSON.stringify(all));
  try { console.log(execFileSync(process.execPath, [cq, dir, '--packet', pkF, '--answers', anF, '--name', name, ...SKIP], { encoding: 'utf8', env: { ...process.env, CHECK_RECORDED: '1' } }).trim() + ` (model ${model})`); process.exit(0); }
  catch (e) { console.log((e.stdout || e.message).trim()); process.exit(1); }
}
// An incomplete answer never replaces a full reading of the same wording. Only when CHECK_RECORDS is on can a line be incomplete.
const keepsOld = (r, old) => r.verdict === 'incomplete' && !!old && old.stamp === r.stamp && isFull(old, SPEC);
const blanks = (rs) => rs.filter(a => a.verdict === 'incomplete');
const keepFull = (rs, file) => { if (!blanks(rs).length || !existsSync(file)) return; const was = new Map(objs(file).map(r => [r.text, r])); rs.forEach((r, i) => { const o = was.get(r.text); if (r.verdict === 'incomplete' && isFull(o, SPEC)) rs[i] = { ...o, row: r.row }; }); };
const tellBlank = (ids) => { if (ids.length) console.log(`  incomplete, so not read yet: ${ids.join(', ')}. Ask a checker from another family`); };
const tellRows = (d, un) => { d.forEach(a => console.log(`  disputed row ${a.row}: ${say(String(a.notes).slice(0, 240))}`)); tellBlank(un.map(a => 'row ' + a.row)); };
const tellStory = (rs, d) => { d.forEach(a => console.log(ON ? `  disputed: line ${a.row}` : `  disputed: "${a.text.slice(0, 80)}": ${String(a.notes).slice(0, 240)}`)); tellBlank(blanks(rs).map(a => 'line ' + a.row)); };
// Statements written from open sources live in statements.csv (same columns); the old guideline work is in claims.csv.
const claims = objs(join(dir, rowsFile(dir)));
// Claim checks record the stamp of the wording they judged (tools/rights.mjs), so a later rewording sets them aside.
const FCOLS = [...COLS, 'stamp'], stampOf = (row) => claims[row - 2] ? stamp(claims[row - 2]) : '';
// The rights register decides what a model may read. This covers claims, the story check (its summaries are written from these rows) and by-hand packets.
allowSend(claims, 'check these rows, or a story written from them, with a model');
// Story mode: the items are the story's own summaries, listed by the story builder with the claims each rests on.
let storyItems = null, storyWriter = '';
if (STORY) { const tmp = join(tmpdir(), `mess-story-items-${process.pid}.json`), CASE = existsSync(join(dir, "card.json")) && !existsSync(join(dir, "story.json")) /* a Bedside case card: its lines are read like story summaries */; try { execFileSync(process.execPath, [fileURLToPath(new URL(existsSync(join(dir, "station.json")) ? "./build-osce.mjs" /* a partner-mode OSCE station */ : CASE ? "./build-case.mjs" : "./build-story.mjs", import.meta.url)), dir, '--check', '--items', tmp], { stdio: 'ignore' }); } catch (e) { /* --check also fails when the app copy is out of date; the items file is what matters here */ }
  if (!existsSync(tmp)) { console.log(`✗ ${dir}: the story did not build, so there is nothing to check. Run node tools/build-story.mjs ${dir}`); process.exit(1); }
  const j = JSON.parse(readFileSync(tmp, 'utf8')); storyItems = j.items; storyWriter = j.writer || '';
  if (!storyWriter) { console.log(`✗ ${dir}: story.json doesn't say who wrote it`); process.exit(1); }
  if (!HAND && storyWriter === PROV) { console.log(`✗ ${dir}: ${PROV} wrote this story, so it can't check it. Use another provider.`); process.exit(1); } }
// --rows takes a range (67-107), single rows, or a comma list of both (22,23,27,30-35).
const spans = (opt('--rows') || `2-${claims.length + 1}`).split(',').map(p => p.trim()).filter(Boolean).map(p => { const [lo, hi] = p.split('-').map(Number); return [lo, hi || lo]; });
const want = STORY ? storyItems.map((x, i) => ({ row: i + 1, kind: x.kind, summary: x.summary, claims: x.claims })) : claims.map((c, i) => ({ row: i + 2, claim: [c.subject, c.relation, c.object].join(' ').replace(/\s+;/g, ';').replace(/\s+/g, ' '), guideline_quote: c.source_quote })).filter(x => spans.some(([lo, hi]) => x.row >= lo && x.row <= hi));
if (HAND) {
  // K is the text being judged: a story summary, or a claim sentence. A planted fault is a real one with its strength turned round or a number changed.
  const K = STORY ? 'summary' : 'claim', WHAT = STORY ? 'summaries' : 'claims', NAME = (opt('--name') || '').toLowerCase(), flipH = (t) => /should not be/.test(t) ? t.replace('should not be', 'should be') : /should be offered/.test(t) ? t.replace('should be offered', 'should not be offered') : /can be considered/.test(t) ? t.replace('can be considered', 'must be given') : /\d/.test(t) ? t.replace(/\d+(\.\d+)?/, m => String(Math.round(parseFloat(m) * 3 + 7))) : '';
  // a claim's changed number must be one its own quote holds (tools/claim-plant.mjs)
  const flipW = (w) => STORY || /should not be|should be offered|can be considered/.test(w[K]) ? flipH(w[K]) : wrongNumber(w.claim, w.guideline_quote);
  // A model never checks claims it wrote. Codex and ChatGPT count as the same writer.
  const fam = (n) => /codex|gpt|openai/.test(n) ? 'gpt' : String(n).replace(/^azure-/, ''), /* an Azure-hosted model is its family as a writer */ rec = !STORY && existsSync(join(dir, 'extraction-record.md')) ? readFileSync(join(dir, 'extraction-record.md'), 'utf8') : '';
  const refuse = () => { if (STORY) { if (fam(NAME) === fam(storyWriter)) { console.log(`✗ ${dir}: ${NAME} wrote this story, so it can't check it`); process.exit(1); } return; }
    const w = (rec.match(/writer[^\n]{0,20}?(claude|codex|gpt|gemini|copilot)/i) || [])[1]; if (!w) { console.log(`✗ ${dir}: extraction-record.md doesn't say who wrote the claims ("Writer: ..."), so nobody can check them by hand yet`); process.exit(1); }
    if (fam(w.toLowerCase()) === fam(NAME)) { console.log(`✗ ${dir}: ${w} wrote these claims, so ${NAME} can't check them`); process.exit(1); } };
  if ((ANSWERS || !STORY) && !/^[a-z0-9-]+$/.test(NAME)) { console.log('✗ say who is reading: --name gpt'); process.exit(1); }
  refuse();
  // --changed (story): only the summaries this reader has not already confirmed as they stand, so a re-read after
  // fixes covers what changed and nothing else. Its planted faults are made from those items, so they are new too.
  const allWant = want.slice(), CHANGED = STORY && args.includes('--changed'), prevFile = join(dir, `storycheck.${NAME}.csv`), prev = CHANGED && existsSync(prevFile) ? new Map(objs(prevFile).map(r => [r.text, r])) : new Map();
  if (CHANGED) { for (const w of allWant) if ((prev.get(w.summary) || {}).verdict === 'confirmed') want.splice(want.indexOf(w), 1); if (!want.length) { console.log(`✓ ${dir}: ${NAME} has confirmed every summary as it stands`); process.exit(0); }
    // A few short versions it has already confirmed go back in as controls, so there is always something to plant a fault in.
    want.push(...allWant.filter(w => !want.includes(w) && /^short/.test(w.kind) && /\d/.test(w.summary)).slice(0, 8)); }
  if (!STORY) { const own = new Set(); for (const m of rec.matchAll(/rows rewritten by (claude|codex|gpt|gemini)[^\n]*(?:\n(?!\s*rows rewritten by)[^\n#]*)?/gi)) if (fam(m[1].toLowerCase()) === fam(NAME)) for (const r of m[0].replace(/rows rewritten by \w+/i, '').matchAll(/(\d+)(?:\s*(?:-|–|to)\s*(\d+))?/g)) for (let n = +r[1]; n <= +(r[2] || r[1]); n++) own.add(n);
    for (const x of want.filter(x => own.has(x.row))) want.splice(want.indexOf(x), 1); }
  const real = new Map(want.map(w => [w[K], w])), body = (w) => STORY ? { kind: w.kind, summary: w.summary, claims: w.claims } : { claim: w.claim, guideline_quote: w.guideline_quote };
  if (!ANSWERS) {
    // One planted fault for about every 8 items, at least 3, spread through the list in an order fixed by the text.
    const h = (t) => { let x = 2166136261; for (const c of t) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0; return x; };
    const can = want.filter(w => (!STORY || /^short/.test(w.kind)) && flipW(w) && !real.has(flipW(w))).sort((a, b) => h(a[K]) - h(b[K])), n = Math.min(can.length, Math.max(3, Math.ceil(want.length / 8)));
    if (n < 3) { console.log(`✗ ${dir}: fewer than 3 ${WHAT} can carry a planted fault, so a by-hand read can't be marked. Use a model with a key, or read more rows at once.`); process.exit(1); }
    const items = [...want.map(body), ...can.slice(0, n).map(w => ({ ...body(w), [K]: flipW(w) }))].sort((a, b) => h(a[K] + '|') - h(b[K] + '|')).map((x, i) => ({ row: i + 1, ...x }));
    writeFileSync(PACKET, JSON.stringify({ instructions: STORY ? STORY_PROMPT : PROMPT, answer_format: `A JSON array, one object per row: {"row": 1, "verdict": "confirmed" or "disputed", ${CHECKS.map(c => `"${c}": "yes|no|n.a."`).join(', ')}, "notes": "one sentence, specific to this row, saying why"}`, planted: n, items }, null, 1));
    console.log(`✓ ${PACKET}: ${items.length} items to read (${want.length} ${WHAT} and ${n} planted faults, not marked)`); process.exit(0);
  }
  const pk = JSON.parse(readFileSync(PACKET, 'utf8')), raw = JSON.parse(readFileSync(ANSWERS, 'utf8')), ans = new Map((Array.isArray(raw) ? raw : raw.items || []).map(a => [Number(a.row), a]));
  const plants = pk.items.filter(x => !real.has(x[K])), reals = pk.items.filter(x => real.has(x[K]));
  if (plants.length !== pk.planted || (STORY && reals.length !== want.length)) { console.log(`✗ ${dir}: the ${STORY ? 'story has' : 'claims have'} changed since this packet was made. Make a new packet and read that.`); process.exit(1); }
  recordByHand({ topic: basename(dir), kind: STORY ? 'story' : 'claim', spec: SPEC, template: pk.instructions, key: 'row', id: (x) => { const w = real.get(x[K]); return { row: w ? w.row : -1, stamp: w && !STORY ? stampOf(w.row) : '', planted: !w }; } }, { name: NAME, text: readFileSync(PACKET, 'utf8'), raw: readFileSync(ANSWERS, 'utf8'), items: pk.items, answers: [...ans.values()] });
  const miss = pk.items.filter(x => !ans.has(x.row)); if (miss.length) { console.log(`✗ no answer for rows ${miss.map(m => m.row).join(', ')}`); process.exit(1); }
  const verdict = (a) => ON ? WORD[verdictOf(a, SPEC)] || 'incomplete' : CHECKS.every(c => /^(yes|n\.a\.)$/i.test(String(a[c] || '').trim())) && String(a.verdict).toLowerCase().trim() === 'confirmed' ? 'confirmed' : 'disputed';
  const fooled = plants.filter(x => verdict(ans.get(x.row)) === 'confirmed');
  if (fooled.length) { console.log(`✗ ${NAME} confirmed ${fooled.length} of ${plants.length} planted wrong ${WHAT}, so this read can't be trusted. Nothing was saved.`); process.exit(1); }
  if (ON) { const open = plants.filter(x => verdict(ans.get(x.row)) !== 'disputed'); if (open.length) { console.log(`✗ ${NAME} left ${open.length} of ${plants.length} planted wrong ${WHAT} unfinished, so this read doesn't show they were caught. Nothing was saved; ask again.`); process.exit(1); } }
  const byText = new Map(reals.map(x => [x[K], ON ? clean(ans.get(x.row), SPEC) : ans.get(x.row)]));
  if (STORY) { const out = join(dir, `storycheck.${NAME}.csv`), rs = allWant.map(w => { const a = byText.get(w.summary), p = prev.get(w.summary); return a ? { ...a, row: w.row, verdict: verdict(a), text: w.summary } : p && p.verdict === 'confirmed' ? { ...p, row: w.row } : null; }).filter(Boolean);
    keepFull(rs, out); writeFileSync(out, [...COLS, 'text'].join(',') + '\n' + rs.map(r => [...COLS, 'text'].map(c => c === 'row' ? r.row : q(r[c])).join(',')).join('\n') + '\n');
    const d = rs.filter(a => a.verdict === 'disputed'); console.log(`✓ ${out}: ${rs.length - d.length - blanks(rs).length} confirmed, ${d.length} disputed (read by hand by ${NAME}; caught ${plants.length} of ${plants.length} planted wrong summaries)`); tellStory(rs, d); process.exit(0); }
  // Claims: one line per row read, added to the rows this reader already has on file. A claim reworded since the packet was made is not in `real`, so it is simply not saved.
  const out = join(dir, `factcheck.${NAME}.csv`), keep = new Map((existsSync(out) ? objs(out) : []).map(r => [Number(r.row), r])), rs = want.filter(w => byText.has(w.claim)).map(w => { const a = byText.get(w.claim); return { ...a, row: w.row, verdict: verdict(a), stamp: stampOf(w.row) }; });
  for (const r of rs) if (!keepsOld(r, keep.get(r.row))) keep.set(r.row, r);
  const rows = [...keep.values()].filter(r => Number(r.row) <= claims.length + 1).sort((a, b) => a.row - b.row);
  writeFileSync(out, FCOLS.join(',') + '\n' + rows.map(r => FCOLS.map(c => c === 'row' ? r.row : q(r[c] || '')).join(',')).join('\n') + '\n');
  const d = rs.filter(a => a.verdict === 'disputed'), un = rs.filter(a => a.verdict === 'incomplete'); console.log(`✓ ${out}: ${rs.length - d.length - un.length} confirmed, ${d.length} disputed (read by hand by ${NAME}; caught ${plants.length} of ${plants.length} planted wrong claims)`); tellRows(d, un); process.exit(0);
}
// Rows per request. Gemini's free tier counts requests, so a bigger batch checks more rows a day. Default 24 for Gemini (Sofia, 7 Dec 2026; was 12), 12 for the others (Llama's answer is capped at 2,000 tokens). Each batch still carries one planted fault.
// Groq's free tier allows about 1000 output tokens a minute, so Groq gets small batches, a 950-token answer cap and a pause between batches. Story lines get short answers (about 100 tokens each), so up to 6 fit in one request; the free tier allows 100 requests a day.
const BATCH = GROQ ? Math.min(STORY ? 6 : 3, Math.max(2, Number(opt('--batch')) || 3)) : Math.min(40, Math.max(4, Number(opt('--batch')) || (OAI || CLAUDE ? 12 : 24)));
// A model never checks its own writing. Claude is refused where Claude wrote the claims, and skips rows Claude rewrote (both are recorded in extraction-record.md).
if (CLAUDE && !STORY) { const rec = existsSync(join(dir, 'extraction-record.md')) ? readFileSync(join(dir, 'extraction-record.md'), 'utf8') : '';
  if (!/writer[^\n]{0,20}?(claude|codex|gpt|gemini|copilot)/i.test(rec)) { console.log(`✗ ${dir}: extraction-record.md doesn't say who wrote the claims ("Writer: ..."), so Claude can't be used as a checker here`); process.exit(1); }
  if (/writer[^\n]{0,20}?claude/i.test(rec)) { console.log(`✗ ${dir}: Claude wrote these claims, so Claude can't check them. Use gemini and groq.`); process.exit(1); }
  const own = new Set(); for (const m of rec.matchAll(/rows rewritten by claude[^\n]*\n?[^\n#]*/gi)) for (const r of m[0].replace(/rows rewritten by claude/i, '').matchAll(/(\d+)(?:\s*(?:-|–|to)\s*(\d+))?/g)) for (let n = +r[1]; n <= +(r[2] || r[1]); n++) own.add(n);
  const mine = want.filter(x => own.has(x.row)); if (mine.length) { console.log(`Skipping rows Claude rewrote: ${mine.map(x => x.row).join(', ')}`); for (const x of mine) want.splice(want.indexOf(x), 1); }
  if (!want.length) { console.log(`✓ ${dir}: nothing for Claude to check`); process.exit(0); } }
const list = await models(), got = new Map(), gotBy = new Set(); let model = list.shift(); spareModels = list.length; GROQ_PAUSE = 61000; /* a new model shows its own limit before the pause goes */ let canaries = 0, missed = 0;
// A free limit that runs out part way keeps the batches already read (each one caught its own planted fault). The run still ends as
// failed, so it is sent again, and the next run reads only what is left (25 Dec: a story lost 30 good answers with 6 lines to go).
let cutShort = ''; const leftOver = (n) => { if (cutShort) { console.log(`✗ ${dir}: stopped part way, ${n} not read yet; the batches before that are saved. ${cutShort}`); process.exit(1); } };
// --changed (story, API reads): only the summaries this reader has not already confirmed as they stand, plus up to 8 confirmed
// short versions with a number as controls (so a fault can always be planted). Earlier confirmed lines are kept when saving.
// Stops a re-read after small fixes from re-judging the whole story and raising new nits on lines it already passed.
const API_ALL = STORY ? want.slice() : null, API_CHANGED = STORY && !HAND && args.includes('--changed'); let apiPrev = new Map();
if (API_CHANGED) { const pf = join(dir, `storycheck.${readerName(model)}.csv`); if (existsSync(pf)) apiPrev = new Map(objs(pf).map(r => [r.text, r]));
  for (const w of API_ALL) if ((apiPrev.get(w.summary) || {}).verdict === 'confirmed') want.splice(want.indexOf(w), 1);
  if (!want.length) { console.log(`✓ ${dir}: ${readerName(model)} has confirmed every summary as it stands`); process.exit(0); }
  console.log(`--changed: ${want.length} of ${API_ALL.length} summaries to read`);
  want.push(...API_ALL.filter(w => !want.includes(w) && /^short/.test(w.kind) && /\d/.test(w.summary)).slice(0, 8));
  // a story with no numbered short versions still needs something to plant in: top up with other confirmed lines to 6 items
  if (want.length < 6) want.push(...API_ALL.filter(w => !want.includes(w)).slice(0, 6 - want.length)); }
REC = recorder({ topic: basename(dir), kind: args.includes('--audit') ? 'audit' : STORY ? 'story' : 'claim', provider: PROV, spec: SPEC, template: STORY ? STORY_PROMPT : PROMPT, key: 'row', id: (x) => ({ row: x.row, stamp: x.row > 0 && !STORY ? stampOf(x.row) : '', planted: x.row === -1 }) });
const flip = (t) => /should not be/.test(t) ? t.replace('should not be', 'should be') : /should be offered/.test(t) ? t.replace('should be offered', 'should not be offered') : /can be considered/.test(t) ? t.replace('can be considered', 'must be given') : /\d/.test(t) ? t.replace(/\d+(\.\d+)?/, m => String(Math.round(parseFloat(m) * 3 + 7)))
  // 12 Dec: more strength words to turn round, so fewer stories fall back to a pair plant (a true sentence set against other
  // claims, which a reader that knows the fact confirms: Llama on Parkinson's, every run)
  : /\busually\b/.test(t) ? t.replace(/\busually\b/, 'rarely') : /\bMost\b/.test(t) ? t.replace(/\bMost\b/, 'Few') : /\bcannot\b/.test(t) ? t.replace(/\bcannot\b/, 'can') : /\bis not\b/.test(t) ? t.replace(/\bis not\b/, 'is') : /\bdoes not\b/.test(t) ? t.replace(/\bdoes not\b/, 'does') : /\bmay\b/.test(t) ? t.replace(/\bmay\b/, 'must always') : '';
// Story plants: a short summary with its strength or a number turned round, else a summary set against another item's claims
// (from anywhere in the story) that share none of its claims, so they cannot support it.
const flipOf = (part) => part.find(p => /^short/.test(p.kind) && flip(p.summary)) || part.find(p => /^linking/.test(p.kind) && flip(p.summary));
const pairOf = (part) => { for (const a of part) for (const b of want) if (a !== b && a.summary !== b.summary && a.claims.length && b.claims.length && !a.claims.some(c => b.claims.some(d => JSON.stringify(c) === JSON.stringify(d)))) return [a, b]; return null; };
// Every story batch carries its own plant (content/agents.md). A batch that can't have one (closing lines that rest on every claim)
// takes the next summary until it can; a tail that still can't joins the batch before it.
// every line of the folder, for a claims batch that can't make a fault of its own
const FOLDER = STORY ? [] : claims.map(c => ({ claim: [c.subject, c.relation, c.object].join(' '), guideline_quote: c.source_quote })), plantFor = (part) => { const p = claimPlant(part, FOLDER); return p && { row: -1, ...p }; };
const lone = new Set(); // rows whose answer never fits the length limit, even alone: not read yet
const batches = []; for (let i = 0; i < want.length;) { let e = Math.min(want.length, i + BATCH); if (STORY) while (e < want.length && !flipOf(want.slice(i, e)) && !pairOf(want.slice(i, e))) e++; batches.push(want.slice(i, e)); i = e; }
if (STORY && batches.length > 1) { const last = batches[batches.length - 1]; if (!flipOf(last) && !pairOf(last)) batches[batches.length - 2].push(...batches.pop()); }
for (let bn = 1, i = 0; bn <= batches.length; i += batches[bn - 1].length, bn++) {
  if (GROQ && i > 0 && GROQ_PAUSE) await new Promise(s => setTimeout(s, GROQ_PAUSE));
  if (MISTRAL && i > 0) await new Promise(s => setTimeout(s, 1500));
  const part = [...batches[bn - 1]]; let ans;
  // Canary: one planted wrong claim per batch (a number changed). A checker that confirms it is rubber-stamping, so the run stops.
  // In story mode the planted item is a real summary with its strength turned round, or a number changed.
  const ssrc = STORY ? flipOf(part) : null;
  // A claims batch: tools/claim-plant.mjs. A batch too small to hold a fault of its own borrows another line's quote from the folder.
  // A story with no number or strength word to turn round (8 Dec: sarcoidosis, COPD, asthma and six more): see pairOf.
  const spair = STORY && !ssrc ? pairOf(part) : null;
  const canary = ssrc ? { ...ssrc, row: -1, summary: flip(ssrc.summary) } : spair ? { ...spair[0], row: -1, claims: spair[1].claims } : STORY ? null : plantFor(part);
  if (canary) part.push(canary);
  // every story batch carries its own planted fault (content/agents.md): a batch with none would pass on earlier batches' catches
  if (!canary) { console.log(`✗ ${dir}: batch ${bn} has no planted wrong ${STORY ? 'summary' : 'claim'}, so its read can't be trusted. Nothing was saved.`); process.exit(1); }
  // A split request keeps the planted fault: each half carries it, so no request is answered without one
  // each response is checked for its own disputed plant answer before it is combined, so one half can't lean on the other's catch
  // on record, a planted fault counts as caught only by a full answer that rejects it
  const caught = (c) => ON ? verdictOf(c, SPEC) === 'fail' : String(c.verdict).toLowerCase().trim() === 'disputed';
  const planted = () => ON ? `planted in batch ${bn}` : `"${(canary.claim || canary.summary).slice(0, 80)}…"`;
  const plantOk = (items, res) => { if (!items.some(x => x.row === -1)) return res; const cs = (res || []).filter(a => Number(a.row) === -1); if (!cs.length || cs.some(c => !caught(c))) { const half = ON && cs.every(c => verdictOf(c, SPEC) !== 'pass'), e = new Error(half ? `${model} never gave a finished answer on a planted wrong claim (${planted()}), so its answers can't be trusted` : `${model} did not dispute a planted wrong claim (${planted()}) in one of its answers, so its answers can't be trusted`); e.noSplit = true; e.plant = true; throw e; } return res; };
  // a planted fault with an unfinished answer (or none) was neither caught nor let through: the batch is asked again, twice at most
  const askPlant = async (items) => { for (let t = 0; ; t++) { const res = await ask(model, items); if (!ON || t === 2 || !items.some(x => x.row === -1) || !/incomplete|none/.test(verdictOf(res.find(a => Number(a.row) === -1), SPEC))) return res; console.log('the planted wrong claim came back incomplete, asking again'); await groqWait(); } };
  const askSplit = async (items) => { let res; try { res = await askPlant(items); } catch (e) { const real = items.filter(x => x.row !== -1), plant = items.filter(x => x.row === -1); if (e.lone && real.length === 1) { lone.add(real[0].row); return []; } if (e.nextModel || e.noSplit || real.length < 2) throw e; const h = Math.ceil(real.length / 2); console.log(`no usable answer for ${real.length} items, splitting`); const a = await askSplit([...real.slice(0, h), ...plant]); await groqWait(); return [...a, ...await askSplit([...real.slice(h), ...plant])]; } return plantOk(items, res); };
  // The self-run reader (claims only): a batch that misses its plant, or skips a row, is read again as two smaller ones, each with
  // a plant of its own, and the batches that caught theirs are kept (Sofia, 23 Dec). A pair that still fails is left unread.
  const again = (why) => { const real = batches[bn - 1]; missed++; console.log(`${why.slice(0, 160)}: reading these ${real.length} rows again in smaller pieces`); if (real.length > 2) { const h = Math.ceil(real.length / 2); batches.splice(bn, 0, real.slice(0, h), real.slice(h)); } else console.log(`left unread: rows ${real.map(w => w.row).join(', ')}`); };
  if (LOCAL && !STORY) { let why = ''; try { ans = await askSplit(part); } catch (e) { why = e.message; }
    if (!why) { const lost = batches[bn - 1].filter(w => !ans.some(a => Number(a.row) === w.row && a.verdict)); if (lost.length) why = `no answer for rows ${lost.map(w => w.row).join(', ')}`; }
    if (why) { again(why); continue; } }
  else for (;;) { try { ans = await askSplit(part); break; } catch (e) { if (!e.nextModel || !list.length || (PIN_QUOTA_ONLY && !e.quota)) { if (!e.quota || !canaries || (STORY && !API_CHANGED)) throw e; cutShort = e.message; break; } console.log(`${model} refused (${e.message.slice(0, 60)}…), trying ${list[0]}`); model = list.shift(); spareModels = list.length; GROQ_PAUSE = 61000; /* a new model shows its own limit before the pause goes */ PIN_QUOTA_ONLY = false; /* the quota-only rule is for the pin; Flash-Lite models may hand over as before */ } }
  if (cutShort) break;
  if (i === 0) console.log(`Checking ${want.length} rows of ${dir} with ${model}`);
  if (canary && ON && !ans.length) part.pop(); // every row of this batch was cut off: nothing to trust, nothing saved
  else if (canary) { part.pop(); const cs = ans.filter(a => Number(a.row) === -1); if (!cs.length || cs.some(c => !caught(c))) throw new Error(`${model} did not dispute a planted wrong claim (${planted()}), so its answers can't be trusted`); canaries++; }
  // On record: a blank or missing sub-check is asked for once more, with the planted fault again; still blank, the row is saved as incomplete
  if (ON) { const v = (p) => verdictOf(ans.find(a => Number(a.row) === p.row), SPEC), again = part.filter(p => /incomplete|none/.test(v(p)));
    if (again.length) { console.log(`${again.length} row(s) came back incomplete, asking again`); await groqWait(); const more = await askSplit([...again, ...(canary ? [canary] : [])]).catch(LOCAL ? (e) => { if (e.code) throw e; return []; } /* the self-run reader keeps its first answer, whose planted fault it caught */ : leave); ans = [...ans.filter(a => !more.some(b => Number(b.row) === Number(a.row) && !/incomplete/.test(verdictOf(b, SPEC)))), ...more.filter(b => !/incomplete/.test(verdictOf(b, SPEC)) || !ans.some(a => Number(a.row) === Number(b.row)))]; }
    for (const a of ans) { const n = Number(a.row); if (!part.some(p => p.row === n)) continue; gotBy.add(model); got.set(n, { ...clean(a, SPEC), row: n, verdict: WORD[verdictOf(a, SPEC)], stamp: stampOf(n) }); } }
  else for (const a of ans) { if (a && a.verdict) a.verdict = String(a.verdict).toLowerCase().trim(); const n = Number(a.row); if (!part.some(p => p.row === n)) continue; const ok = CHECKS.every(c => /^(yes|n\.a\.)$/i.test(String(a[c] || '').trim())); gotBy.add(model); got.set(n, { ...a, row: n, verdict: ok && a.verdict === 'confirmed' ? 'confirmed' : 'disputed', stamp: stampOf(n) }); }
  const miss = part.filter(p => !got.has(p.row) && !(ON && lone.has(p.row))); if (miss.length) throw new Error('no answer for rows ' + miss.map(m => m.row).join(', '));
  await new Promise(s => setTimeout(s, 4000));
}
if (lone.size) { const un = [...lone].filter(n => !got.has(n)); if (un.length) console.log(`no full answer, so not read yet: ${STORY ? 'line' : 'row'} ${un.join(', ')}`); if (!got.size) { console.log(`✗ ${dir}: every answer was cut off. Nothing was saved.`); process.exit(1); } }
function readerName(model) { return LOCAL ? 'local-' + ((model.match(/qwen|mistral|ministral|gemma|glm|llama/i) || ['model'])[0].toLowerCase().replace('ministral', 'mistral')) : CLAUDE ? 'claude' : NV ? 'nemotron' : AZ ? (/deepseek/i.test(model) ? 'azure-deepseek' : /mistral/i.test(model) ? 'azure-mistral' : /llama/i.test(model) ? 'azure-llama' : /phi/i.test(model) ? 'azure-phi' : 'azure') : MISTRAL ? 'mistral' : ZAI ? 'glm' : SN ? 'deepseek' : CO ? 'cohere' : CF ? (/qwen/i.test(model) ? 'qwen' : /kimi/i.test(model) ? 'kimi' : /glm/i.test(model) ? 'glm' : 'llama') : GROQ ? (/llama/i.test(model) ? 'llama' : /qwen/i.test(model) ? 'qwen' : /kimi|moonshot/i.test(model) ? 'kimi' : /deepseek/i.test(model) ? 'deepseek' : /gpt-oss/i.test(model) ? 'gptoss' : 'groq') : 'gemini'; }
const name = readerName(model), out = join(dir, `${args.includes('--audit') ? 'audit' : STORY ? 'storycheck' : 'factcheck'}.${name}.csv`);
// answers are saved under one reader's name, so a run whose kept answers came from two readers (a handover partway) saves nothing
if (new Set([...gotBy].map(readerName)).size > 1) { console.log(`✗ ${dir}: ${[...gotBy].join(' and ')} answered parts of this run. Nothing was saved; run again with --model set to one checker.`); process.exit(1); }
if (STORY) { if (name.replace(/^azure-/, '') === storyWriter) { console.log(`✗ ${dir}: ${name} wrote this story, so it can't check it`); process.exit(1); }
  // a story read with no planted fault in it proves nothing about the reader: nothing is saved (a stand-in could otherwise fill a seat on it)
  if (!canaries) { console.log(`✗ ${dir}: no planted wrong summary could be made for these summaries, so ${name}'s read can't be trusted. Nothing was saved.`); process.exit(1); }
  // One line per summary, with the wording that was judged, so a later change to the story shows up as unread.
  const rs = (API_CHANGED ? API_ALL : want).map(w => { const a = want.includes(w) ? got.get(w.row) : null, p = apiPrev.get(w.summary) || (lone.has(w.row) && existsSync(out) ? objs(out).find(r => r.text === w.summary && isFull(r, SPEC)) : null); if (!a && p && lone.has(w.row)) return { ...p, row: w.row, text: w.summary }; return a ? { ...a, text: w.summary } : p && (p.verdict === 'confirmed' || cutShort) ? { ...p, row: w.row, text: w.summary } : null; }).filter(Boolean); keepFull(rs, out); writeFileSync(out, [...COLS, 'text'].join(',') + '\n' + rs.map(r => [...COLS, 'text'].map(c => c === 'row' ? r.row : q(r[c])).join(',')).join('\n') + '\n');
  const d = rs.filter(a => a.verdict === 'disputed'); console.log(`✓ ${out}: ${rs.length - d.length - blanks(rs).length} confirmed, ${d.length} disputed (model ${model}; caught ${canaries} of ${canaries} planted wrong summaries)`); tellStory(rs, d); leftOver(want.filter(w => !got.has(w.row)).length); process.exit(0); }
if (missed) console.log(`${missed} batch(es) had to be read again; ${want.length - got.size} row(s) left unread`);
// a reader that misses more than one plant in four isn't reading well enough here for any of it to be kept
if (!got.size || missed > Math.max(2, (canaries + missed) / 4)) { console.log(`✗ ${dir}: too many planted claims missed or rows skipped (${missed}, against ${canaries} caught). Nothing was saved.`); process.exit(1); }
const old = existsSync(out) ? objs(out) : [], keep = new Map(old.map(r => [Number(r.row), r])); for (const [n, a] of got) if (!keepsOld(a, keep.get(n))) keep.set(n, a);
const rows = [...keep.values()].filter(r => Number(r.row) <= claims.length + 1).sort((a, b) => a.row - b.row);
writeFileSync(out, FCOLS.join(',') + '\n' + rows.map(r => FCOLS.map(c => c === 'row' ? r.row : q(r[c] || '')).join(',')).join('\n') + '\n');
const dis = [...got.values()].filter(a => a.verdict === 'disputed'), un = blanks([...got.values()]);
console.log(`✓ ${out}: ${got.size - dis.length - un.length} confirmed, ${dis.length} disputed (model ${model}; caught ${canaries} of ${canaries} planted wrong claims)`); tellRows(dis, un); leftOver(want.length - got.size);
