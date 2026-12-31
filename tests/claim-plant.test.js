// Every claims batch carries a planted wrong claim, or is not read at all (rule N; 143 lines were once agreed on batches with none).
// The planted number must be one the quote holds. No network, no key: tests/fake-claims.mjs stands in for Gemini.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync, existsSync, readFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const bad = [], ok = (v, m) => { if (!v) bad.push(m); };
(async () => {
  const { claimPlant, overlap } = await import('../tools/claim-plant.mjs');
  const c = (claim, guideline_quote) => ({ claim, guideline_quote });
  let p = claimPlant([c('A 40-year-old needs 300 mg of aspirin.', 'Give aspirin 300 mg.')]);
  ok(p && /40-year-old/.test(p.claim) && /907 mg/.test(p.claim), 'the number changed must be the one in the quote, not the made-up patient\'s age: ' + JSON.stringify(p));
  const iron = c('Iron deficiency causes tiredness.', 'Tiredness is caused by iron deficiency.'), gout = c('Gout causes sudden severe joint pain.', 'Gout is sudden severe pain in a joint.');
  p = claimPlant([iron], [iron, gout]); ok(p && p.claim === iron.claim && p.guideline_quote === gout.guideline_quote, 'a batch of one line with no figure borrows another line\'s quote from the folder');
  const twin = c('Iron deficiency anaemia causes tiredness.', 'Iron deficiency causes tiredness and pallor.');
  p = claimPlant([iron], [iron, twin, gout]); ok(p && p.guideline_quote === gout.guideline_quote, 'a neighbour that says the same thing was used as the fault');
  ok(claimPlant([iron], [iron, twin]) === null, 'a quote that supports the claim is no fault at all');
  ok(claimPlant([iron, c('Iron deficiency makes people tired.', iron.guideline_quote)]) === null, 'lines that share one quote can\'t make a fault between them');
  p = claimPlant([c('Keep it less than 25%.', 'It should be less than 25%.')], [gout]); ok(p && p.guideline_quote === gout.guideline_quote, 'raising the number after "less than" leaves a claim that is still true: ' + JSON.stringify(p));
  const near = c('Prolapse may come with bradycardia.', 'Prolapse goes with a slow heart rate after the waters break.'), trace = c('A normal trace suddenly shows bradycardia after prolapse of the cord.', 'A trace was seen.');
  p = claimPlant([trace, near], [trace, near, gout]); ok(p && p.guideline_quote === gout.guideline_quote, 'a line in the batch was used though the folder has one further away: ' + JSON.stringify(p));
  ok(claimPlant([iron]) === null, 'one line alone, with no figure, has nothing to plant');
  ok(overlap('joint pain', 'pain in a joint') === 1 && overlap('joint pain', 'iron tablets') === 0, 'the overlap measure is wrong');

  // the tool itself: a folder of three lines read one row at a time, then a folder where no fault can be made
  const fake = pathToFileURL(resolve('tests/fake-claims.mjs')).href, dir = mkdtempSync(join(tmpdir(), 'mess-claim-plant-')), out = join(dir, 'factcheck.gemini.csv');
  const write = (rows) => { rmSync(out, { force: true }); writeFileSync(join(dir, 'claims.csv'), '"subject","relation","object","source_quote"\n' + rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n') + '\n'); };
  const run = (env = {}, ...a) => { const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', dir, '--model', 'gemini-3.8-flash', ...a], { encoding: 'utf8', timeout: 60000, env: { ...process.env, GEMINI_API_KEY: 'test', CHECK_RECORDS: '', ...env } }); return { ...r, all: r.stdout + r.stderr, sent: [...r.stderr.matchAll(/^SENT (\d+) PLANTED (\d+)$/gm)].map(m => [+m[1], +m[2]]) }; };
  try {
    const rows = [['Iron deficiency', 'causes', 'tiredness.', iron.guideline_quote], ['Gout', 'causes', 'sudden severe joint pain.', gout.guideline_quote], ['Asthma', 'causes', 'wheeze at night.', 'Wheeze at night is common in asthma.']];
    write(rows); let r = run({}, '--rows', '3');
    ok(r.status === 0 && r.sent.length === 1 && r.sent[0][1] === 1 && existsSync(out), 'one row read alone was sent with no planted claim, or was not saved: ' + r.all.slice(-500));
    ok(existsSync(out) && readFileSync(out, 'utf8').trim().split('\n').length === 2, 'the planted claim was saved as a row');
    write(rows); r = run({ FAKE_YES: '1' }, '--rows', '3'); ok(r.status !== 0 && !existsSync(out), 'a reader that confirmed the planted claim was saved: ' + r.all.slice(-300));
    // five rows in batches of four: the leftover row has its own planted claim
    write([...rows, ['Stroke', 'causes', 'facial weakness.', 'Facial weakness is a sign of stroke.'], ['Eczema', 'causes', 'itchy patches.', 'Itchy patches are seen in eczema.']]); r = run({}, '--batch', '4');
    ok(r.status === 0 && r.sent.length === 2 && r.sent.every(s => s[1] === 1), 'the leftover batch had no planted claim: ' + JSON.stringify(r.sent) + r.all.slice(-300));
    write([rows[0], ['Iron deficiency', 'makes people', 'tired.', iron.guideline_quote]]); r = run();
    ok(r.status === 1 && /no planted wrong claim/.test(r.all) && !r.sent.length && !existsSync(out), 'a batch with nothing to plant was sent or saved: ' + r.all.slice(-300));
  } finally { rmSync(dir, { recursive: true, force: true }); }
  if (bad.length) { console.log('✗ planted claims:\n  ' + bad.join('\n  ')); process.exit(1); }
  console.log('✓ every claims batch carries a planted wrong claim its quote can show up, or is not read');
})();
