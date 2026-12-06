// The Cloudflare Workers AI stand-in (Llama 3.3 70B): it goes to the account's OpenAI-compatible address with the token
// and a run stops itself at its neuron cap so the free daily allowance is never passed (Mess spends nothing).
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-cloudflare.mjs')).href;
const env = { ...process.env, CLOUDFLARE_API_TOKEN: 'token-test', CLOUDFLARE_ACCOUNT_ID: 'acct-test' };
const run = (cap) => { const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--provider', 'cloudflare', '--batch', '12'],
  { encoding: 'utf8', env: { ...env, CF_NEURON_CAP: String(cap) }, timeout: 120000 }); const out = r.stdout + r.stderr;
  if (r.error || r.signal) throw new Error('the run did not finish: ' + (r.error?.message || r.signal) + '\n' + out.slice(-800)); return out; };
// a roomy cap: every item is answered and marked (the fake agrees with everything, so the planted wrong cards are caught by the
// marking and nothing is saved), and the model is reported
const big = run(100000);
if (/fake-cloudflare:/.test(big)) throw new Error(big.match(/fake-cloudflare:[^\n]*/)[0]);
if (!/agreed \d+ of \d+ planted wrong cards/.test(big)) throw new Error('the run did not get its answers:\n' + big.slice(-800));
if (!/llama-3\.3-70b-instruct-fp8-fast/.test(big)) throw new Error('the tokens line does not name the model:\n' + big.slice(-800));
// a small cap: the run stops after the first request (about 232 neurons) and says why
const small = run(100);
if (!/over its cap of 100 .*stopping so nothing is billed/.test(small)) throw new Error('the neuron cap did not stop the run:\n' + small.slice(-800));
if (/agreed \d+ of \d+ planted wrong cards/.test(small)) throw new Error('the run went on past its neuron cap:\n' + small.slice(-800));
console.log('Cloudflare stand-in: right address, token and model; stops at its neuron cap');
