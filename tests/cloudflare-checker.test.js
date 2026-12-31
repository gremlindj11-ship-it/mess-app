// The Cloudflare Workers AI stand-in (Llama 3.3 70B): it goes to the account's OpenAI-compatible address with the token
// and a run stops itself at its neuron cap so the free daily allowance is never passed (Mess spends nothing).
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-cloudflare.mjs')).href;
const env = { ...process.env, CLOUDFLARE_API_TOKEN: 'token-test', CLOUDFLARE_ACCOUNT_ID: 'acct-test' };
const run = (cap, ...more) => { const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--provider', 'cloudflare', '--batch', '12', ...more],
  { encoding: 'utf8', env: { ...env, CF_NEURON_CAP: String(cap) }, timeout: 120000 }); const out = r.stdout + r.stderr;
  if (r.error || r.signal) throw new Error('the run did not finish: ' + (r.error?.message || r.signal) + '\n' + out.slice(-800)); return out; };
// a roomy cap: every item is answered and marked (the fake agrees with everything, so the planted wrong cards are caught by the
// marking and nothing is saved), and the model is reported
const big = run(100000);
if (/fake-cloudflare:/.test(big)) throw new Error(big.match(/fake-cloudflare:[^\n]*/)[0]);
if (!/agreed \d+ of \d+ planted wrong cards/.test(big)) throw new Error('the run did not get its answers:\n' + big.slice(-800));
if (!/llama-3\.3-70b-instruct-fp8-fast/.test(big)) throw new Error('the tokens line does not name the model:\n' + big.slice(-800));
// a small cap: each request reserves its worst case first (over 400 neurons), so the run stops before sending anything
const small = run(100);
if (!/over its cap of 100 .*stopping so nothing is billed/.test(small)) throw new Error('the neuron cap did not stop the run:\n' + small.slice(-800));
if (/agreed \d+ of \d+ planted wrong cards/.test(small)) throw new Error('the run went on past its neuron cap:\n' + small.slice(-800));
// another model is refused: the cap's prices are this model's
const other = run(100000, '--model', '@cf/meta/llama-4-scout-17b-16e-instruct');
if (!/only @cf\/meta\/llama-3\.3-70b-instruct-fp8-fast or @cf\/qwen\/qwen3\.8-27b or @cf\/moonshotai\/kimi-k2\.5 or @cf\/zai-org\/glm-4\.7-flash are allowed/.test(other)) throw new Error('another Cloudflare model was not refused:\n' + other.slice(-800));
// Qwen 3.8 27B on Cloudflare (12 Dec 2026, while Groq is blocked) fills the qwen seat: its answers are marked as qwen's, and its
// higher prices make each request reserve more, so a cap that lets one Llama request through stops the Qwen run first
const qw = run(100000, '--model', '@cf/qwen/qwen3.8-27b');
if (!/agreed \d+ of \d+ planted wrong cards/.test(qw)) throw new Error('the Qwen run did not get its answers:\n' + qw.slice(-800));
if (!/qwen3\.8-27b/.test(qw)) throw new Error('the tokens line does not name the Qwen model:\n' + qw.slice(-800));
const qsmall = run(1300, '--model', '@cf/qwen/qwen3.8-27b');
if (!/over its cap of 1300 .*stopping so nothing is billed/.test(qsmall)) throw new Error('the Qwen run did not reserve at its own (higher) prices:\n' + qsmall.slice(-800));
console.log('Cloudflare: right address, token and model; stops before its neuron cap; Llama 3.3 or Qwen 3.8 only, each at its own prices');
