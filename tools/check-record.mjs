// Saves every AI check in full, in a private repository (Sofia, 23 Dec 2026).
//
// Off unless the environment has CHECK_RECORDS=on: then every checking tool runs exactly as it did before this file existed.
// When on:
//   - every request to a checker is written down, whatever came back: item, model, route, prompt, attempt, length limit, tokens,
//     stop reason, the raw answer and the verdict (pass, fail, incomplete or none);
//   - a sub-check left blank makes the item "incomplete": never a pass, never a fail, and never written over a full verdict;
//   - an answer cut off at the length limit counts for nothing ("none"), and the tool asks again in smaller batches;
//   - logs show counts, item ids and verdicts only, because the checks run in a public repository.
// The record is written to CHECK_RECORDS_DIR, a folder outside the repository, and `save` sends it to the private repository.
//
//   node tools/check-record.mjs test           is the private save working? (exit 1: don't run the check)
//   node tools/check-record.mjs save <name>    send what has been recorded, then empty the folder (exit 1: don't use the verdicts)
// Both read CHECK_RECORDS_REPO (owner/name) and CHECK_RECORDS_TOKEN (contents read and write on that one repository).
import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve, sep, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const E = process.env, ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const ON = /^\s*on\s*$/i.test(E.CHECK_RECORDS || '');
const sha = (s) => createHash('sha256').update(s).digest('hex');
const FILE = () => join(E.CHECK_RECORDS_DIR, 'record.jsonl');
const NR = 'not reported';

// What may be printed. Anything a checker or its provider wrote stays out of the public log.
export const say = (s) => ON ? '(in the private record)' : s;

// Node prints the text it failed to read when a crash is a JSON error, and that text may be a checker's. On, a crash prints its own message only.
if (ON) process.on('uncaughtException', (e) => { console.error(e?.constructor === Error ? `Error: ${e.message}` : `Error: ${e?.name || 'unknown'} (details kept out of the public log)`); process.exit(1); });

// ---- Verdicts ----
// A sub-check answer as "yes", "no", "n.a." or '' (blank, or not a proper answer). A "no" with a reason after it is still a "no";
// a "yes, but ..." is not a yes. `na` false: this kind of check has no "n.a.".
export const tidy = (v, na = true) => { const t = String(v ?? '').trim().toLowerCase(); return /^no\b/.test(t) ? 'no' : /^yes\.?$/.test(t) ? 'yes' : na && /^n\.?\s?\/?a\.?$/.test(t) ? 'n.a.' : ''; };
// spec: { checks: [names], pass: the word that passes, na: whether "n.a." is allowed }
export function verdictOf(a, spec) {
  if (!a || typeof a !== 'object') return 'none';
  const v = spec.checks.map(c => tidy(a[c], spec.na !== false)), word = String(a.verdict ?? '').trim().toLowerCase();
  if (v.includes('no')) return 'fail';
  if (v.includes('') || !word) return 'incomplete';
  return word === spec.pass ? 'pass' : 'fail';
}
// The answer with its sub-checks tidied, so nothing but yes, no, n.a. or a blank reaches a file, and with short notes
export const clean = (a, spec) => ({ ...a, ...Object.fromEntries(spec.checks.map(c => [c, tidy(a[c], spec.na !== false)])), notes: String(a.notes ?? '').slice(0, 600) });
// A saved line that is a full reading: every sub-check answered, or a "no" among them. Only such a line outlives a later incomplete one.
export const isFull = (r, spec) => { const v = spec.checks.map(c => tidy(r?.[c], spec.na !== false)); return !!r?.verdict && !unread(r) && (v.includes('no') || !v.includes('')); };
// "incomplete" and "none" mean the checker has not read the item yet. Every tool that reads verdicts skips such lines with this.
export const unread = (r) => /^(incomplete|none)$/i.test(String(r?.verdict ?? '').trim());

// ---- What the provider reported ----
const plain = (w) => { const t = String(w ?? '').toLowerCase(); return !t ? NR : /^(stop|end_turn|stop_sequence|complete|eos)$/.test(t) ? 'finished' : /length|max_tokens/.test(t) ? 'hit limit' : /filter|safety|recitation|refus|block|prohibited|spii/.test(t) ? 'blocked' : 'error'; };
export function stopOf(j) {
  const w = j?.choices?.[0]?.finish_reason ?? j?.candidates?.[0]?.finishReason ?? j?.promptFeedback?.blockReason ?? j?.stop_reason ?? null;
  return { raw: w ?? NR, plain: j?.promptFeedback?.blockReason && !j?.candidates?.length ? 'blocked' : plain(w) };
}
const num = (x) => typeof x === 'number' ? x : NR;
export function tokensOf(j) {
  const g = j?.usageMetadata, u = j?.usage;
  if (g) return { input: num(g.promptTokenCount), answer: num(g.candidatesTokenCount), reasoning: num(g.thoughtsTokenCount) };
  if (!u) return { input: NR, answer: NR, reasoning: NR };
  const out = u.completion_tokens ?? u.output_tokens, th = u.completion_tokens_details?.reasoning_tokens ?? u.output_tokens_details?.reasoning_tokens ?? u.output_tokens_details?.thinking_tokens;
  // where the provider gives one total, "answer" is that total, and it may hold hidden reasoning
  return { input: num(u.prompt_tokens ?? u.input_tokens), answer: typeof th === 'number' && typeof out === 'number' ? out - th : num(out), reasoning: num(th), ...(typeof th === 'number' ? {} : { answer_may_include_reasoning: true }) };
}
// The whole body as text. A body that stops arriving still hands over the part that came, through got().
export async function readAll(r, got = () => {}) {
  if (!r.body?.getReader) { const t = await r.text(); got(t); return t; }
  const rd = r.body.getReader(), d = new TextDecoder(); let t = '';
  for (;;) { const { done, value } = await rd.read(); if (done) break; t += d.decode(value, { stream: true }); got(t); }
  t += d.decode(); got(t); return t;
}

// ---- The record ----
let commit; const codeNow = () => commit ??= (() => { try { return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return E.GITHUB_SHA || NR; } })();
const runNow = () => E.GITHUB_RUN_ID ? { id: E.GITHUB_RUN_ID, attempt: E.GITHUB_RUN_ATTEMPT, link: `${E.GITHUB_SERVER_URL || 'https://github.com'}/${E.GITHUB_REPOSITORY}/actions/runs/${E.GITHUB_RUN_ID}` } : 'not in Actions';
// Stops a tool before it asks anything if there is nowhere private to write.
export function needPlace() {
  if (!ON) return;
  const d = E.CHECK_RECORDS_DIR ? resolve(E.CHECK_RECORDS_DIR) : '';
  if (!d || d === ROOT || d.startsWith(ROOT + sep)) { console.log('✗ CHECK_RECORDS is on, but CHECK_RECORDS_DIR is not a folder outside the repository. Nothing was asked.'); process.exit(1); }
  mkdirSync(d, { recursive: true }); appendFileSync(FILE(), '');
}
// about: { topic, kind, provider, spec, template (the prompt without its items), id(item) → { row or id, stamp, planted } }
// `items` are the objects sent to the model; key(item) is what its answer is matched by.
export function recorder({ topic, kind, provider, spec, template, key, id }) {
  if (!ON) return null;
  needPlace();
  const tries = new Map(), last = new Map(), run = runNow(), tool = sha(readFileSync(process.argv[1], 'utf8')).slice(0, 16);
  let n = 0; const session = sha([Date.now(), process.pid, topic, kind].join('|')).slice(0, 10);
  // the worst answer given for an item, if it was answered twice: a "no" is never lost behind a later "yes"
  const ORDER = ['fail', 'incomplete', 'pass'];
  const pick = (items, answers) => new Map(items.map(x => { const mine = (answers || []).filter(a => a && typeof a === 'object' && String(a[key]) === String(x[key])).map(a => ({ a, v: verdictOf(a, spec) })).sort((p, q) => ORDER.indexOf(p.v) - ORDER.indexOf(q.v)); return [x, mine[0] || { a: null, v: 'none' }]; }));
  return {
    pick,
    // before a request goes out; done() writes it down once, whatever happened to it
    open({ model, text, limit, items }) {
      const rid = `${session}-${++n}`, began = new Date().toISOString(); let written = false;
      const prints = items.map(x => sha(JSON.stringify({ ...x, row: undefined, id: undefined }))), at = prints.map(p => { tries.set(p, (tries.get(p) || 0) + 1); return tries.get(p); });
      const parents = [...new Set(prints.map(p => last.get(p)).filter(Boolean))]; prints.forEach(p => last.set(p, rid));
      return { done({ http, raw = '', error = '', json = null, answers = null, stop } = {}) {
        if (written) return; written = true;
        const st = stop ? { raw: stop, plain: stop } : json ? stopOf(json) : { raw: NR, plain: error ? 'error' : NR }, usable = !/hit limit|blocked|timed out|error/.test(st.plain) && Array.isArray(answers), got = pick(items, usable ? answers : null);
        const req = { type: 'request', id: rid, after: parents, topic, kind, time: began, ended: new Date().toISOString(), run, code: { commit: codeNow(), tool }, provider, route: E.PROVIDER || provider, ...(E.MODEL_FILE_SHA256 ? { model_file_sha256: E.MODEL_FILE_SHA256 } : {}),
          model_asked: model, model_answered: json?.model || json?.modelVersion || NR, prompt: sha(template).slice(0, 16), length_limit: limit ?? 'not set', tokens: tokensOf(json), usage: json?.usageMetadata || json?.usage || NR, stop: st, http: http ?? NR, ...(error ? { error: String(error) } : {}), sent: text, raw };
        const lines = items.map((x, i) => { const { a, v } = got.get(x); return { type: 'item', request: rid, topic, kind, ...id(x), wording: prints[i].slice(0, 16), attempt: at[i], verdict: v, model_verdict: a ? String(a.verdict ?? '') : 'none', ...(a ? { checks: Object.fromEntries(spec.checks.map(c => [c, a[c] ?? ''])) } : {}) }; });
        appendFileSync(FILE(), [req, ...lines].map(l => JSON.stringify(l)).join('\n') + '\n');
      } };
    } };
}
// Answers pasted in by hand (ChatGPT, Codex): one request, with nothing known about tokens or why it stopped.
export function recordByHand(about, { name, text, raw, items, answers }) {
  const rec = recorder({ ...about, provider: `by hand: ${name}` }); if (rec) rec.open({ model: name, text, limit: NR, items }).done({ raw, answers });
  if (rec) console.log('These answers are on record here only: run node tools/check-record.mjs save <name> before using the verdicts');
}
// A script or a model that is not a checker (the pre-filter, the reranker, the blind solver): what it was sent, and what came back
export function recordOther(line) { if (!ON) return; needPlace(); appendFileSync(FILE(), JSON.stringify({ type: 'other', time: new Date().toISOString(), run: runNow(), code: { commit: codeNow() }, ...line }) + '\n'); }

// ---- Keys ----
// The record is JSON text, where a line break is written \n: a key straight after one has an "n" in front, so a plain \b would miss it.
const at = String.raw`(?<=^|[^\w\\]|\\[nrtbf])`, key = (s) => new RegExp(at + s, 'g');
const KEYS = [/AIza[\w-]{30,}/g, key(String.raw`AQ\.[\w-]{20,}`), /gsk_\w{16,}/g, key(String.raw`sk-[\w-]{16,}`), /gh[pousr]_\w{20,}/g, /github_pat_\w{20,}/g, /nvapi-[\w-]{16,}/g, /Bearer\s+[\w.~+/-]{16,}=*/gi, /-----BEGIN [A-Z ]*PRIVATE KEY-----/g];
export function withoutKeys(t, env = E) {
  let n = 0; const cut = () => { n++; return '[key removed]'; };
  for (const [k, v] of Object.entries(env)) if (/KEY|TOKEN|SECRET|ENDPOINT|ACCOUNT_ID/i.test(k) && String(v).length >= 12) t = t.split(v).reduce((a, b) => { cut(); return a + '[key removed]' + b; });
  for (const re of KEYS) t = t.replace(re, cut);
  return { text: t, removed: n };
}

// ---- The private repository ----
const API = E.CHECK_RECORDS_API || 'https://api.github.com', WAIT = Number(E.CHECK_RECORDS_WAIT_MS ?? 3000);
const call = (path, init = {}) => fetch(`${API}/repos/${E.CHECK_RECORDS_REPO}${path}`, { ...init, headers: { authorization: 'Bearer ' + E.CHECK_RECORDS_TOKEN, accept: 'application/vnd.github+json', 'content-type': 'application/json' }, signal: AbortSignal.timeout(60000) });
const blobSha = (b) => createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
// Writes a new file and checks that what arrived is what was sent. Other runs may be saving at the same moment, so it tries five times.
async function put(path, bytes) {
  let why = '';
  for (let t = 0; t < 5; t++) {
    if (t) await new Promise(s => setTimeout(s, WAIT * 2 ** (t - 1) * (1 + Math.random())));
    try {
      const r = await call('/contents/' + path, { method: 'PUT', body: JSON.stringify({ message: 'Check record: ' + path, content: bytes.toString('base64') }) });
      if (r.ok && (await r.json()).content?.sha === blobSha(bytes)) return '';
      why = `HTTP ${r.status}`;
      // an earlier try may have arrived although its answer didn't
      const g = await call('/contents/' + path); if (g.ok && (await g.json()).sha === blobSha(bytes)) return '';
      if (r.status === 401 || r.status === 403 || r.status === 404) break;
    } catch (e) { why = e.name === 'TimeoutError' ? 'no answer in 60 s' : 'no connection'; }
  }
  return why || 'the file that arrived is not the file that was sent';
}
const setUp = () => !E.CHECK_RECORDS_TOKEN ? 'the secret CHECK_RECORDS_TOKEN is missing' : !/^[\w.-]+\/[\w.-]+$/.test(E.CHECK_RECORDS_REPO || '') ? 'CHECK_RECORDS_REPO is not owner/name' : '';
const day = () => new Date().toISOString().slice(0, 10), runName = () => `${E.GITHUB_RUN_ID || 'local'}-${E.GITHUB_RUN_ATTEMPT || 1}-${E.CHECK_RECORDS_JOB || E.GITHUB_JOB || 'x'}-${sha(String(Date.now()) + process.pid).slice(0, 6)}`.replace(/[^\w.-]/g, '-');

async function test() {
  let bad = setUp(); if (bad) return bad;
  let r; try { r = await call(''); } catch { return 'no connection to the private repository'; }
  if (!r.ok) return `the private repository can't be opened (HTTP ${r.status})`;
  if ((await r.json()).private !== true) return 'CHECK_RECORDS_REPO is not a private repository';
  const ends = Date.parse(String(r.headers.get('github-authentication-token-expiration') || '').replace(' UTC', 'Z').replace(' ', 'T'));
  if (ends && ends - Date.now() < 14 * 864e5) console.log(`::warning::The key for saving check records (secret CHECK_RECORDS_TOKEN) stops working on ${new Date(ends).toISOString().slice(0, 10)}. Make a new one before then, or checks will stop.`);
  bad = await put(`runs/${day()}/${runName()}.json`, Buffer.from(JSON.stringify({ started: new Date().toISOString(), run: runNow(), commit: codeNow(), branch: E.GITHUB_REF_NAME || NR, asked: { condition: E.CONDITION, what: E.WHAT, rows: E.ROWS, provider: E.PROVIDER, model: E.MODEL } }, null, 1) + '\n'));
  return bad && `a test file could not be saved (${bad})`;
}
async function save(name) {
  if (!existsSync(FILE())) return ''; const all = readFileSync(FILE(), 'utf8'); if (!all.trim()) return '';
  let bad = setUp(); if (bad) return bad;
  const { text, removed } = withoutKeys(all); if (removed) console.log(`::warning::${removed} key(s) found and taken out of the record before saving`);
  // read back whole before it goes: a broken line would make the record useless later
  const ls = text.trim().split('\n').map(l => JSON.parse(l)), items = ls.filter(l => l.type === 'item'), path = `records/${day()}/${String(name || 'check').replace(/[^\w.-]+/g, '-')}/${runName()}.jsonl.gz`;
  bad = await put(path, gzipSync(Buffer.from(text, 'utf8'))); if (bad) return bad;
  rmSync(FILE()); const n = (v) => items.filter(l => l.verdict === v).length;
  console.log(`✓ record saved: ${ls.length - items.length} requests, ${items.length} item answers (${n('pass')} pass, ${n('fail')} fail, ${n('incomplete')} incomplete, ${n('none')} none)`);
  return '';
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const what = process.argv[2]; if (!/^(test|save)$/.test(what || '')) { console.log('Usage: node tools/check-record.mjs test | save <name>'); process.exit(2); }
  if (!ON) process.exit(0); // off: nothing to do, and nothing to say
  needPlace(); let bad; try { bad = what === 'test' ? await test() : await save(process.argv[3]); } catch { bad = 'the record could not be read back'; }
  if (bad) { console.log(`✗ private save not working: ${bad}. ${what === 'test' ? 'The check was not run.' : 'These verdicts are not used.'}`); process.exit(1); }
  if (what === 'test') console.log('✓ the private save is working');
}
