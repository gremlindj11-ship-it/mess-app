// Gemini Flash-Lite in Gemini's seat (Sofia, 7 Dec 2026): it has its own daily quota, so it comes after Pro and Flash; a used-up
// daily quota hands over to it at once (no waiting out three tries); a pinned GEMINI_MODEL hands over to it too; --model lite asks it first.
// Image models stay out. Nothing is saved here: the fake confirms every planted card, so the run is refused, as it should be.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-gemini-lite.mjs')).href;
const run = (env, ...more) => { const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', 'content/open/heart-failure', '--cards', ...more],
  { encoding: 'utf8', env: { ...process.env, GEMINI_API_KEY: 'test', GEMINI_MODEL: '', ...env }, timeout: 60000 }); const out = r.stdout + r.stderr; return { out, asked: [...out.matchAll(/^ASKED (\S+)/gm)].map(m => m[1]) }; };
const errs = [];
let r = run({});
if (r.asked.slice(0, 3).join() !== 'gemini-3.8-pro,gemini-3.8-flash,gemini-3.5-flash-lite') errs.push('the tool did not go Pro, Flash, then Flash-Lite, one ask each: ' + r.asked.join() + '\n' + r.out.slice(-600));
if (r.asked.some(m => /image/.test(m))) errs.push('an image model was asked');
r = run({ GEMINI_MODEL: 'gemini-3.8-flash' });
if (r.asked.slice(0, 2).join() !== 'gemini-3.8-flash,gemini-3.5-flash-lite') errs.push('a pinned model did not hand over to Flash-Lite once its daily quota was out: ' + r.asked.join());
r = run({}, '--model', 'lite');
if (r.asked[0] !== 'gemini-3.5-flash-lite') errs.push('--model lite did not ask Flash-Lite first: ' + r.asked.join());
r = run({}, '--model', 'gemini-3.8-flash');
if (r.asked.join() !== 'gemini-3.8-flash,gemini-3.8-flash,gemini-3.8-flash') errs.push('an exact --model was not kept as the only model (three tries, no handover): ' + r.asked.join());
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('Flash-Lite passed: last in line, takes over at once when the daily quota is out, pin and --model lite work');
