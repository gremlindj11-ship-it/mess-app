// Groq on a paid account (Sofia, 8 Dec 2026): the free tier's minute-long pause between batches goes when Groq reports a big
// tokens-a-minute limit, and stays when it reports a small one or none. Nothing is saved: the fake agrees every planted card.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-groq-paid.mjs')).href;
const run = (tpm, more = {}) => { const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'],
  { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_TPM: tpm || '', ...more }, timeout: 60000 }); const out = r.stdout + r.stderr; return { out, pauses: (out.match(/^PAUSED/gm) || []).length }; };
const errs = [];
let r = run('300000');
if (r.pauses) errs.push('a paid limit (300,000 tokens a minute) still paused between batches ' + r.pauses + ' times\n' + r.out.slice(-500));
if (!/no pause between batches/.test(r.out)) errs.push('the run did not say it dropped the pause\n' + r.out.slice(-500));
r = run('6000');
if (!r.pauses) errs.push('a free limit (6,000 tokens a minute) did not pause between batches\n' + r.out.slice(-500));
r = run('');
if (!r.pauses) errs.push('an answer without the limit header did not pause between batches\n' + r.out.slice(-500));
// Groq's 400 json_validate_failed is a broken answer, not a refusal: the same batch is asked again and the run goes on
r = run('300000', { FAKE_JSON400: '1' });
if (!/could not make valid JSON \(try 1 of 3\), asking again/.test(r.out) || !/planted wrong cards/.test(r.out)) errs.push('a broken-JSON 400 stopped the run instead of asking again\n' + r.out.slice(-500));
if (errs.length) { console.log(errs.join('\n\n')); process.exit(1); }
console.log('✓ Groq pauses between batches on the free tier only');
