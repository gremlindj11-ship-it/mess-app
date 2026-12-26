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
// every batch carries a plant, the last one too (Groq batches are 3 summaries, so a story of 3n+1 ends with a one-summary batch)
const batches = existsSync(plants) ? readFileSync(plants, 'utf8').trim().split('\n').length : 0, plantedBatches = existsSync(plants) ? readFileSync(plants, 'utf8').trim().split('\n').filter(l => JSON.parse(l).length === 1).length : 0;
if (!batches || plantedBatches !== batches) errs.push(`only ${plantedBatches} of ${batches} batches carried a planted summary`);
const items = JSON.parse(spawnSync(process.execPath, ['tools/build-story.mjs', dir, '--check', '--items', path.join(tmp, 'items.json')], { encoding: 'utf8' }).status !== null && readFileSync(path.join(tmp, 'items.json'), 'utf8')).items;
for (const p of sent) { const own = items.find(x => x.summary === p.summary);
  // since 12 Dec a strength word ("usually", "may") is turned round where one exists: then the plant is a real summary, changed,
  // on its own claims (which no longer support it)
  if (!own) { if (!items.some(x => x.summary !== p.summary && JSON.stringify(x.claims) === JSON.stringify(p.claims))) errs.push('a plant was neither a real summary nor a turned-round one: ' + p.summary.slice(0, 80)); }
  else if (own.claims.some(c => p.claims.some(d => JSON.stringify(c) === JSON.stringify(d)))) errs.push('a plant kept one of its own claims, so they could support it: ' + p.summary.slice(0, 80)); }
// A handover partway (Llama answers a batch, then breaks, then Qwen goes on) must save nothing: the answers are two readers'
{ rmSync(path.join(dir, 'storycheck.qwen.csv'), { force: true }); rmSync(path.join(dir, 'storycheck.llama.csv'), { force: true });
  const h = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', dir, '--story', '--provider', 'groq'],
    { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_HANDOVER: '1' }, timeout: 60000 }), ho = h.stdout + h.stderr;
  if (!/trying qwen/.test(ho)) errs.push('the handover test did not hand over to Qwen:\n' + ho.slice(-600));
  else if (h.status === 0 || existsSync(path.join(dir, 'storycheck.qwen.csv')) || existsSync(path.join(dir, 'storycheck.llama.csv')) || !/answered parts of this run/.test(ho)) errs.push('a read mixing Llama and Qwen answers was saved under one name:\n' + ho.slice(-600)); }
// only an explicit "disputed" catches a plant: a vaguer verdict on it saves nothing
{ rmSync(path.join(dir, 'storycheck.qwen.csv'), { force: true });
  const v = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', dir, '--story', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'],
    { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_CANARY_VERDICT: 'unclear' }, timeout: 60000 });
  if (v.error || v.signal || v.status !== 1 || existsSync(path.join(dir, 'storycheck.qwen.csv')) || !/did not dispute a planted wrong claim/.test(v.stdout + v.stderr)) errs.push('a plant answered "unclear" counted as caught:\n' + (v.stdout + v.stderr).slice(-400)); }
// AAA ends on a one-summary batch, and HF's last two closing lines rest on every claim: each batch must still carry a plant
for (const t of ['abdominal-aortic-aneurysm', 'heart-failure']) { const d = path.join(tmp, t), pl = path.join(tmp, t + '.plants');
  cpSync('content/open/' + t, d, { recursive: true }); rmSync(path.join(d, 'storycheck.qwen.csv'), { force: true });
  const w = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', d, '--story', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'], { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_PLANTS: pl }, timeout: 60000 });
  const ls = existsSync(pl) ? readFileSync(pl, 'utf8').trim().split('\n') : [];
  if (w.status !== 0 || !ls.length || ls.some(l => JSON.parse(l).length !== 1)) errs.push(`${t}: ${ls.filter(l => JSON.parse(l).length === 1).length} of ${ls.length} batches carried a plant (exit ${w.status})\n` + (w.stdout + w.stderr).slice(-300)); }
// a request split after an unusable answer keeps the plant in each half
{ const d = path.join(tmp, 'split'), pl = path.join(tmp, 'split.plants'); cpSync('content/open/abdominal-aortic-aneurysm', d, { recursive: true }); rmSync(path.join(d, 'storycheck.qwen.csv'), { force: true });
  const w = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', d, '--story', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'], { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_PLANTS: pl, FAKE_SPLIT: '1' }, timeout: 120000 });
  const ls = existsSync(pl) ? readFileSync(pl, 'utf8').trim().split('\n') : [];
  if (w.status !== 0 || !/splitting/.test(w.stdout + w.stderr) || !ls.length || ls.some(l => JSON.parse(l).length !== 1)) errs.push(`split requests: ${ls.filter(l => JSON.parse(l).length === 1).length} of ${ls.length} carried a plant (exit ${w.status})\n` + (w.stdout + w.stderr).slice(-300)); }
// one half of a split leaves out its plant answer: the other half's catch can't cover it, so nothing is saved
{ const d = path.join(tmp, 'split-drop'); cpSync('content/open/abdominal-aortic-aneurysm', d, { recursive: true }); rmSync(path.join(d, 'storycheck.qwen.csv'), { force: true });
  const w = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', d, '--story', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'], { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test', FAKE_SPLIT: '1', FAKE_SPLIT_DROP: '1' }, timeout: 120000 });
  if (w.status === 0 || existsSync(path.join(d, 'storycheck.qwen.csv')) || !/in one of its answers/.test(w.stdout + w.stderr)) errs.push(`split half with no plant answer was not refused (exit ${w.status})\n` + (w.stdout + w.stderr).slice(-300)); }
// --changed (12 Dec): a re-read sends only the lines this reader hasn't confirmed, plus confirmed controls so a fault can be
// planted, and keeps the earlier confirmed lines when saving
{ const d = path.join(tmp, 'changed'); cpSync('content/open/sarcoidosis', d, { recursive: true }); const f = path.join(d, 'storycheck.qwen.csv'); rmSync(f, { force: true });
  const go = () => spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', d, '--story', '--changed', '--provider', 'groq', '--model', 'qwen/qwen3.8-27b'], { encoding: 'utf8', env: { ...process.env, GROQ_API_KEY: 'test' }, timeout: 60000 });
  let g = go(); const full = existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').length : 0;
  if (g.status !== 0 || !full) errs.push('a first --changed read (nothing confirmed yet) was not saved:\n' + (g.stdout + g.stderr).slice(-400));
  g = go(); if (g.status !== 0 || !/has confirmed every summary as it stands/.test(g.stdout)) errs.push('a --changed re-read of an unchanged story sent something:\n' + (g.stdout + g.stderr).slice(-400));
  const lines = readFileSync(f, 'utf8').trim().split('\n'); require('node:fs').writeFileSync(f, [lines[0], ...lines.slice(2)].join('\n') + '\n');   // one line now unread
  g = go(); const after = existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').length : 0;
  if (g.status !== 0 || !/--changed: 1 of \d+ summaries to read/.test(g.stdout) || after !== full) errs.push(`a --changed re-read of one line did not read just it and keep the rest (${after} of ${full} lines saved):\n` + (g.stdout + g.stderr).slice(-400)); }
rmSync(tmp, { recursive: true, force: true });
if (errs.length) { console.log(errs.join('\n\n')); process.exit(1); }
console.log(`✓ a story with nothing to turn round still gets ${sent.length} planted faults (a summary set against another item's claims)`);
