// A checker call that hangs (no headers, or headers then a stalled body) is cut off and tried again (6 Dec: one stuck call held a run 30 minutes); a 429 logs its whole
// text, so the limit Google names (requests or tokens) shows; and the workflow's links line passes the model pin.
const { spawnSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-gemini-slow.mjs')).href;
const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--batch', '12'],
  { encoding: 'utf8', env: { ...process.env, GEMINI_API_KEY: 'test', GEMINI_MODEL: 'gemini-test', MESS_ASK_MS: '300' }, timeout: 120000 });
const out = r.stdout + r.stderr;
if (r.error || r.signal) throw new Error('the checker run did not finish: ' + (r.error?.message || r.signal) + '\n' + out.slice(-800));
if (!/gave no answer in 0\.3 s \(try 1 of 3\)/.test(out)) throw new Error('a hung call was not cut off:\n' + out.slice(-800));
if (!/no answer in time 2/.test(out)) throw new Error('a call that stalled after its headers was not cut off, or the tokens line does not count both:\n' + out.slice(-800));
// the run carried on to the end after the hang, the 429 and the stalled body: every item came back and was marked (the fake
// agrees with everything, so the planted-fault check refuses it, which is the marking working; nothing is saved)
if (!/agreed (\d+) of \1 planted wrong cards/.test(out)) throw new Error('the run did not get its answers after the retries:\n' + out.slice(-800));
if (!/GenerateRequestsPerDayPerProjectPerModel/.test(out)) throw new Error('the 429 text was cut before the limit it names:\n' + out.slice(-800));
if (!/limits hit: .*quotaMetric/i.test(out)) throw new Error('the limit named in the 429 is not on the tokens line:\n' + out.slice(-800));
// a batch that never answers stops the run after its 3 tries, instead of being split into smaller batches that each wait too
const h = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--batch', '12'],
  { encoding: 'utf8', env: { ...process.env, GEMINI_API_KEY: 'test', GEMINI_MODEL: 'gemini-test', MESS_ASK_MS: '200', FAKE_ALWAYS_HANG: '1' }, timeout: 60000 });
const hout = h.stdout + h.stderr;
if (h.signal || !/gave no answer in time, 3 tries/.test(hout) || /splitting/.test(hout) || h.status === 0) throw new Error('a batch that never answers was split or retried past 3 tries:\n' + hout.slice(-800));
// an error status whose text stalls counts as a timeout: three 503s like that stop the run (no split); three 429s still hand over to the next model
const stall = (status) => { const x = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', '--batch', '12'],
  { encoding: 'utf8', env: { ...process.env, GEMINI_API_KEY: 'test', GEMINI_MODEL: 'gemini-test', MESS_ASK_MS: '200', FAKE_STALL_STATUS: status }, timeout: 60000 }); return { ...x, out: x.stdout + x.stderr }; };
const s5 = stall('503');
if (s5.signal || !/its text never arrived/.test(s5.out) || !/gave no answer in time, 3 tries/.test(s5.out) || /splitting/.test(s5.out) || /rate-limited [1-9]/.test(s5.out) || s5.status === 0) throw new Error('stalled 503 texts were not counted as timeouts:\n' + s5.out.slice(-800));
const s4 = stall('429');
if (s4.signal || !/its text never arrived/.test(s4.out) || !/rate limit or quota reached/.test(s4.out) || /HTTP 429 for gemini-test: $/m.test(s4.out)) throw new Error('stalled 429 texts did not hand over to the next model, or logged an empty 429:\n' + s4.out.slice(-800));
const wf = readFileSync('.github/workflows/gemini-factcheck.yml', 'utf8').split('\n').filter(l => /node tools\/ai-factcheck\.mjs/.test(l));
const bad = wf.filter(l => !/--model "\$M"/.test(l) && !/set -- "\$@" --model "\$M"/.test(l));
if (wf.length < 5 || bad.length) throw new Error('a workflow line does not pass the model pin:\n' + bad.join('\n'));
console.log(`ask timeout passed: hung call cut off and retried, 429 text kept, model pin on all ${wf.length} kinds`);
