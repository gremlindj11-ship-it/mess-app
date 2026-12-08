// A story whose summaries have no number or strength word to turn round still gets planted faults (8 Dec 2026: nine stories,
// sarcoidosis among them, were refused with "no planted wrong summary could be made"). The plant is a real summary set against
// another item's claims, sharing none of them. The fake reader disputes only the plant, so the read is saved.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, cpSync, rmSync, existsSync, readFileSync } = require('node:fs');
const path = require('node:path'), os = require('node:os');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-groq-story.mjs')).href;
const tmp = mkdtempSync(path.join(os.tmpdir(), 'mess-swap-')), dir = path.join(tmp, 'sarcoidosis'), plants = path.join(tmp, 'plants.txt');
cpSync('content/open/sarcoidosis', dir, { recursive: true }); rmSync(path.join(dir, 'storycheck.qwen.csv'), { force: true });
const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', dir, '--story', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'],
  { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_PLANTS: plants }, timeout: 60000 });
const out = r.stdout + r.stderr, errs = [];
if (r.status !== 0 || !existsSync(path.join(dir, 'storycheck.qwen.csv'))) errs.push('the read was not saved:\n' + out.slice(-600));
const sent = existsSync(plants) ? readFileSync(plants, 'utf8').trim().split('\n').flatMap(l => JSON.parse(l)) : [];
if (!sent.length) errs.push('no planted summary was sent');
const items = JSON.parse(spawnSync(process.execPath, ['tools/build-story.mjs', dir, '--check', '--items', path.join(tmp, 'items.json')], { encoding: 'utf8' }).status !== null && readFileSync(path.join(tmp, 'items.json'), 'utf8')).items;
for (const p of sent) { const own = items.find(x => x.summary === p.summary);
  if (!own) errs.push('a plant was not a real summary: ' + p.summary.slice(0, 80));
  else if (own.claims.some(c => p.claims.some(d => JSON.stringify(c) === JSON.stringify(d)))) errs.push('a plant kept one of its own claims, so they could support it: ' + p.summary.slice(0, 80)); }
rmSync(tmp, { recursive: true, force: true });
if (errs.length) { console.log(errs.join('\n\n')); process.exit(1); }
console.log(`✓ a story with nothing to turn round still gets ${sent.length} planted faults (a summary set against another item's claims)`);
