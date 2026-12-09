// Groq on a paid account (Sofia, 8 Dec 2026): the free tier's minute-long pause between batches goes when Groq reports a big
// tokens-a-minute limit, and stays when it reports a small one or none. Nothing is saved: the fake agrees every planted card.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-groq-paid.mjs')).href;
const run = (tpm, more = {}) => { const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'],
  { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_TPM: tpm || '', ...more }, timeout: 60000 }); const out = r.stdout + r.stderr; return { out, status: r.status, signal: r.signal, error: r.error, pauses: (out.match(/^PAUSED/gm) || []).length }; };
// every run must end on its own (no timeout, no crash); the fake agrees the planted cards, so a finished run exits 1 with nothing saved
const ended = (r, what) => { if (r.error || r.signal) errs.push(what + ': the run did not finish (' + (r.error ? r.error.message : r.signal) + ')\n' + r.out.slice(-500)); else if (r.status !== 1 || !/planted wrong cards/.test(r.out)) errs.push(what + ': wanted exit 1 after the planted-card check, got ' + r.status + '\n' + r.out.slice(-500)); };
const errs = [];
let r = run('300000'); ended(r, 'paid limit');
if (r.pauses) errs.push('a paid limit (300,000 tokens a minute) still paused between batches ' + r.pauses + ' times\n' + r.out.slice(-500));
if (!/no pause between batches/.test(r.out)) errs.push('the run did not say it dropped the pause\n' + r.out.slice(-500));
r = run('6000'); ended(r, 'free limit');
if (!r.pauses) errs.push('a free limit (6,000 tokens a minute) did not pause between batches\n' + r.out.slice(-500));
r = run(''); ended(r, 'no limit header');
if (!r.pauses) errs.push('an answer without the limit header did not pause between batches\n' + r.out.slice(-500));
// Groq's 400 json_validate_failed is a broken answer, not a refusal: the same batch is asked again and the run goes on
r = run('300000', { FAKE_JSON400: '1' }); ended(r, 'one broken-JSON answer');
if (!/could not make valid JSON \(try 1 of 3\), asking again/.test(r.out) || !/planted wrong cards/.test(r.out)) errs.push('a broken-JSON 400 stopped the run instead of asking again\n' + r.out.slice(-500));
// three broken-JSON answers in a row: the model is given up (handed to the next one, here none), never asked a fourth time
r = run('300000', { FAKE_JSON400: 'always' });
if (r.error || r.signal) errs.push('three broken-JSON answers: the run did not finish\n' + r.out.slice(-500));
else if (r.status === 0 || (r.out.match(/^JSON400/gm) || []).length !== 3 || !/could not make valid JSON in 3 tries/.test(r.out)) errs.push('three broken-JSON answers did not give the model up after the third\n' + r.out.slice(-500));
if (errs.length) { console.log(errs.join('\n\n')); process.exit(1); }
console.log('✓ Groq pauses between batches on the free tier only');
