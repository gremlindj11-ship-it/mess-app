// Every checker run ends with one "tokens:" line: requests, input, output and thinking tokens as the provider reported them (orders.md BUILD 8a).
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-gemini.mjs')).href;
const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--batch', '12'],
  { encoding: 'utf8', env: { ...process.env, GEMINI_API_KEY: 'test', GEMINI_MODEL: 'gemini-test' }, timeout: 120000 });
const out = r.stdout + r.stderr;
const m = out.match(/tokens: gemini requests (\d+) \(rate-limited 0\), input (\d+), output (\d+), thinking (\d+); models gemini-test/);
if (!m) throw new Error('no tokens line at the end of a checker run:\n' + out.slice(-800));
const [req, inp, outp, th] = m.slice(1).map(Number);
if (!(req >= 1 && inp === 1000 * req && outp === 20 * req && th === 300 * req)) throw new Error(`token totals don't add up: ${m[0]}`);
console.log('token log passed: ' + m[0]);
