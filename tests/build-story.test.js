// The story builder: a story may only use agreed claims, a short version may not change a claim's strength or
// bring in a number, a wrong idea must come from the claim, and the built stories in the app must be up to date.
// No browser and no network.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync, mkdirSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const root = join(__dirname, '..'), tmp = mkdtempSync(join(tmpdir(), 'mess-story-')), dir = join(tmp, 'area', 'cond'), out = join(tmp, 'stories.js');
mkdirSync(dir, { recursive: true });
const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const HEAD = ['topic', 'subject', 'relation', 'object', 'misconception', 'why_it_matters', 'mechanism_why', 'source', 'source_quote'];
const CLAIMS = [
  ['Test', 'People with the condition and a score of 2 or above', 'should be offered', 'drug A, taking bleeding risk into account, with drugs B, C and D as options when used in line with the relevant guidance and local policy on prescribing and review', '', '', '', 'GOV.UK NG1 1.1.1', 'Offer drug A to people with a score of 2 or above.'],
  ['Test', 'Drug E', 'should not be offered', 'solely for prevention', 'Drug E is an option solely for prevention.', '', '', 'GOV.UK NG1 1.1.2', 'Do not offer drug E solely for prevention.'],
  ['Test', 'For people with a score of 1, drug A', 'can be considered', '', '', '', '', 'GOV.UK NG1 1.1.3', 'Consider drug A for people with a score of 1.'],
  ['Test', 'An unchecked claim', 'should be', 'left out', '', '', '', 'GOV.UK NG1 1.1.4', 'Leave it out.']];
writeFileSync(join(dir, 'claims.csv'), HEAD.map(q).join(',') + '\n' + CLAIMS.map(r => r.map(q).join(',')).join('\n') + '\n');
writeFileSync(join(dir, 'consensus.csv'), 'row,status\n2,agreed\n3,agreed\n4,agreed\n5,unresolved\n');
writeFileSync(join(dir, 'story-plan.md'), [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `${i}. **Question ${i}.** An answer.`).join('\n') + '\n');
const good = () => ({ writer: 'claude', topic: 'Test topic', shape: 'presentation', from: 'GOV.UK NG1', covers: 'It covers treatment.', not_covered: 'It does not cover causes.', idea: 'Treatment depends on the score.', idea_rows: [2],
  steps: [{ h: 'Who is treated', pts: [{ row: 2, short: 'A score of 2 or above: drug A should be offered' }], table: { cap: 'By score', head: ['Score', 'Drug A'], rows: [['1', 'Can be considered'], ['2 or above', 'Should be offered']], claims: [2, 4] } },
    { h: 'Often got wrong', bridge: 'One idea to drop', pts: [{ row: 3, kind: 'wrong' }] },
    { h: 'Lower scores', bridge: 'Below the threshold', pts: [{ row: 4 }], flow: { cap: 'Which score?', claims: [2, 4], steps: [{ t: 'Work out the score' }, { ask: 'What is it?', paths: [{ if: '1', then: 'Drug A can be considered' }, { if: '2 or above', then: 'Drug A should be offered' }] }] } }],
  remember: ['A score of 2 or above: offer drug A.', 'Drug E is not for prevention alone.'], moves: [{ move: 'threshold ladder', step: 1 }, { move: 'schema', step: 3 }] });
const run = (story, extra = []) => { writeFileSync(join(dir, 'story.json'), JSON.stringify(story)); return spawnSync(process.execPath, ['tools/build-story.mjs', dir, '--out', out, ...extra], { cwd: root, encoding: 'utf8' }); };
const expectFail = (name, change, needle) => { const s = good(); change(s); const r = run(s, ['--check']); if (r.status !== 1 || !r.stdout.includes(needle)) throw new Error(`${name}: expected a failure mentioning "${needle}", got ${r.status}: ${r.stdout}${r.stderr}`); };
try {
  let r = run(good(), ['--draft']); if (r.status !== 0) throw new Error('a good story did not build: ' + r.stdout + r.stderr);
  const js = require('node:fs').readFileSync(out, 'utf8'), S = new Function(js + '; return STORIES')()['Test topic'];
  if (!S || S.steps.length !== 3 || !S.steps[0].pts[0].full || !/\[GOV.UK NG1 1\.1\.1\]$/.test(S.steps[0].pts[0].t)) throw new Error('built story is the wrong shape: ' + js.slice(0, 400));
  if (!/^Often thought: drug E is an option solely for prevention\. In fact, drug E should not be offered solely for prevention \[GOV.UK NG1 1\.1\.2\]$/.test(S.steps[1].pts[0])) throw new Error('"often got wrong" was not built from the claim: ' + S.steps[1].pts[0]);
  if (S.steps[0].table.src !== 'GOV.UK NG1 1.1.1, 1.1.3' || !S.steps[2].flow || !/independent AI models/.test(S.status)) throw new Error('table source, diagram or status missing');
  r = run(good(), ['--check']); if (r.status !== 0) throw new Error('--check failed on an up-to-date story: ' + r.stdout);
  expectFail('row not agreed', s => { s.steps[2].pts.push({ row: 5 }); }, 'row 5 is not agreed');
  expectFail('strength changed', s => { s.steps[0].pts[0].short = 'A score of 2 or above: drug A can be considered'; }, 'says "can be considered" but the claim does not');
  expectFail('number brought in', s => { s.steps[0].pts[0].short = 'A score of 3 or above: drug A should be offered'; }, 'has the number 3');
  expectFail('long point with no short version', s => { delete s.steps[0].pts[0].short; }, 'needs a "short" version');
  expectFail('invented wrong idea', s => { s.steps[1].pts[0] = { row: 4, kind: 'wrong' }; }, 'never invents a wrong idea');
  expectFail('table cell stronger than its claims', s => { s.steps[0].table.rows[0][1] = 'Should not be offered'; }, 'says "should not" but none of its claims does');
  // Understand / link / memorise (12 Dec 2026): understand needs agreed why_rows, link needs an agreed hook, a reason or hook
  // from another row becomes a summary the readers check, and a story with "learn": true tags every main point
  expectFail('learn tag off the list', s => { s.steps[2].pts[0].learn = 'guess'; }, 'must be understand, link or memorise');
  expectFail('understand with no reason rows', s => { s.steps[2].pts[0].learn = 'understand'; }, 'needs why_rows');
  expectFail('understand on an unagreed reason', s => { Object.assign(s.steps[2].pts[0], { learn: 'understand', why_rows: [5] }); }, 'row 5 is not agreed');
  expectFail('link with no hook', s => { s.steps[2].pts[0].learn = 'link'; }, 'needs a hook');
  expectFail('link onto itself', s => { Object.assign(s.steps[2].pts[0], { learn: 'link', hook: '#4' }); }, "can't hook onto itself");
  expectFail('hook on a memorise point', s => { Object.assign(s.steps[2].pts[0], { learn: 'memorise', hook: '#2' }); }, 'hook only goes with "link"');
  expectFail('ladder story with an untagged point', s => { s.learn = true; }, '"learn" must be understand, link or memorise');
  { const s = good(); s.learn = true; Object.assign(s.steps[0].pts[0], { learn: 'memorise' }); Object.assign(s.steps[2].pts[0], { learn: 'understand', why_rows: [2] });
    const rl = run(s, ['--draft']); if (rl.status !== 0) throw new Error('a fully tagged story did not build: ' + rl.stdout);
    const L = new Function(require('node:fs').readFileSync(out, 'utf8') + '; return STORIES')()['Test topic'].steps;
    if (L[0].pts[0].learn?.k !== 'm' || L[2].pts[0].learn?.k !== 'u' || !/score of 2 or above/.test(L[2].pts[0].learn.why || '') || typeof L[1].pts[0] !== 'object') throw new Error('the learn tags did not reach the built story as served text: ' + JSON.stringify(L));
    // "Show me where" (15 Dec): every point in a learn story carries its row, and a reason names the topic and row it comes from
    if (L[0].pts[0].r !== 2 || L[1].pts[0].r !== 3 || L[2].pts[0].r !== 4 || JSON.stringify(L[2].pts[0].learn.at) !== '[{"n":"Test topic","row":2}]') throw new Error('rows or reason targets missing: ' + JSON.stringify(L));
    // A trick shows on its memorise point only once two checker families agreed it as it stands, and its words are in the point
    const trick = { id: 't-a', type: 'scene', trick: 'Two lanes for drug A.', fact: 'A score of 2 or above: drug A should be offered.', rows: [2], map: [['two lanes', 'row 2: score of 2']], words: ['drug A should be offered'] };
    writeFileSync(join(dir, 'tricks.json'), JSON.stringify({ topic: 'Test topic', writer: 'claude', tricks: [trick] }));
    const stampT = require('node:crypto').createHash('sha256').update(JSON.stringify([trick.trick, trick.fact, trick.rows])).digest('hex').slice(0, 12);
    const tc = (who, v, st = stampT) => writeFileSync(join(dir, `trickcheck.${who}.csv`), `id,stamp,verdict\nt-a,${st},${v}\n`);
    const trickOf = () => { const rt = run(s, ['--draft']); if (rt.status !== 0) throw new Error('trick story did not build: ' + rt.stdout); return new Function(require('node:fs').readFileSync(out, 'utf8') + '; return STORIES')()['Test topic'].steps[0].pts[0].learn.trick; };
    tc('gemini', 'agreed'); if (trickOf()) throw new Error('a trick showed with only one checker family');
    tc('qwen', 'agreed', 'oldstamp00000'); if (trickOf()) throw new Error('a trick showed on a check of an older wording');
    tc('qwen', 'agreed'); const T = trickOf(); if (!T || T.text !== trick.trick || T.words[0] !== 'drug A should be offered') throw new Error('an agreed trick did not reach the point: ' + JSON.stringify(T));
    tc('llama', 'disputed'); if (trickOf()) throw new Error('a trick showed although a pool family disputes it');
    rmSync(join(dir, 'trickcheck.llama.csv')); trick.words = ['not in the point']; writeFileSync(join(dir, 'tricks.json'), JSON.stringify({ topic: 'Test topic', writer: 'claude', tricks: [trick] }));
    { const rt = run(s, ['--check']); if (rt.status !== 1 || !rt.stdout.includes('"words" not in the point')) throw new Error('trick words not in the point were let through: ' + rt.stdout); }
    for (const f of ['tricks.json', 'trickcheck.gemini.csv', 'trickcheck.qwen.csv']) rmSync(join(dir, f));
    run(good(), ['--draft']); }
  // One question runs through the story (22 Dec 2026): a linking line that only repeats a point is pointed out, its readers see
  // the points of the step before and the rows of its table or flow as well, and an answer sitting in the big idea or an explain card with no question is flagged
  { const itemsFile = join(tmp, 'items.json'), rb = (change) => { const s = good(); change(s); return run(s, ['--draft', '--items', itemsFile]).stdout; };
    if (rb(() => {}).includes('only repeats')) throw new Error('a good linking line was called a repeat');
    if (!rb(s => { s.steps[2].bridge = 'For people with a score of 1, drug A can be considered.'; }).includes('the linking line only repeats row 4')) throw new Error('a linking line that repeats a point was not pointed out');
    { const left = JSON.parse(require('node:fs').readFileSync(itemsFile, 'utf8')).items.filter(x => /linking line/.test(x.kind)), made = new Function(require('node:fs').readFileSync(out, 'utf8') + '; return STORIES')()['Test topic'].steps;
      if (left.length !== 1 || made[2].bridge || !made[1].bridge) throw new Error('a linking line that repeats a point reached the page or the readers, or a good one did not'); }
    { const { repeats } = require('../tools/repeats.mjs'); // a line is only dropped when nothing in it could turn the meaning
      if (!repeats('Symptoms usually come and go.', 'Asthma symptoms usually come and go and vary in how bad they are') || repeats('Beta blockers are not used in acute asthma.', 'Beta blockers are used in acute asthma') || repeats('Treatment is needed within 24 hours in children.', 'Treatment is needed within hours in children') || repeats('Many people recover fully, but not all.', 'Many people recover fully within weeks')) throw new Error('the repeat rule drops a line that says something else'); }
    if (/no "bridge"/.test(rb(s => { delete s.steps[2].bridge; }))) throw new Error('a step could not leave its linking line out');
    rb(() => {});
    const link = JSON.parse(require('node:fs').readFileSync(itemsFile, 'utf8')).items.filter(x => /linking line/.test(x.kind))[1];
    if (link.claims.length !== 3 || !link.claims.some(c => /solely for prevention/.test(c.claim))) throw new Error('the readers of a linking line do not see the step before: ' + JSON.stringify(link));
    const predict = { q: 'Who should be offered drug A?', opts: ['A score of 2 or above', 'A score of 1'], a: 0, step: 0, rows: [2] }, explain = { q: 'Why?', check: ['A score of 2 or above', 'Bleeding risk'], rows: [2] };
    if (!rb(s => { s.predict = predict; }).includes('does not give the answer away')) throw new Error('a big idea on the same row as the guess-first answer was not pointed out');
    if (!rb(s => { s.explain = explain; }).includes('"explain" without "predict"')) throw new Error('an explain card that can never be made was not pointed out');
    run(good(), ['--draft']); }
  // Teaching moves (question 9): named moves must be on the menu, point at a step, and have the shape they need; a tell-apart
  // table ends with its rule, which is read like any summary; read-more links go only to sources in the rights register
  expectFail('no moves', s => { delete s.moves; }, 'story.json needs "moves"');
  expectFail('move off the menu', s => { s.moves.push({ move: 'mnemonic rap', step: 1 }); }, 'is not on the menu');
  expectFail('tell apart without a rule', s => { s.moves.push({ move: 'tell apart', step: 1 }); }, 'needs a table that ends with a "rule"');
  expectFail('rule stronger than its claims', s => { s.moves.push({ move: 'tell apart', step: 1 }); s.steps[0].table.rule = 'Drug A should not be offered below 2.'; }, 'says "should not" but none of its claims does');
  expectFail('rule on two lines', s => { s.moves.push({ move: 'tell apart', step: 1 }); s.steps[0].table.rule = 'The score decides.\nUse the higher band.'; }, 'must be one line');
  expectFail('schema whose only question is hidden behind a box', s => { s.steps[2].flow.steps[1].t = 'A box'; }, 'a schema needs a flow with at least one question');
  expectFail('hold marker written into story.json', s => { delete s.steps[2].flow; s.steps[2].heldVisual = true; }, 'a schema needs a flow with at least one question');
  // a held row that drops step 2 renumbers step 3 to 2, and its move follows it (#265 review)
  { writeFileSync(join(dir, 'numbers.csv'), 'row,result\n3,held\n'); const s4 = good(); s4.steps.push({ h: 'Once more', bridge: 'Again', pts: [{ row: 4 }] }); const rh = run(s4, ['--draft']); rmSync(join(dir, 'numbers.csv'));
    if (rh.status !== 0) throw new Error('a move did not follow its step when a held row dropped an earlier step: ' + rh.status + rh.stdout + rh.stderr); run(good(), ['--draft']); }
  expectFail('read more to an unknown site', s => { s.steps[0].read_more = [{ t: 'Somewhere', url: 'https://revision.example.com/x' }]; }, 'is not a source in content/rights.json');
  { const s = good(); s.moves.push({ move: 'tell apart', step: 1 }); s.steps[0].table.rule = 'The score decides: drug A should be offered from 2.'; s.steps[0].read_more = [{ t: 'NHS', url: 'https://www.nhs.uk/conditions/high-blood-pressure/' }];
    const rr = run(s, ['--draft']); if (rr.status !== 0) throw new Error('a story with a tell-apart rule and a read-more link did not build: ' + rr.stdout);
    const T = new Function(require('node:fs').readFileSync(out, 'utf8') + '; return STORIES')()['Test topic'].steps[0];
    if (T.table.rule !== s.steps[0].table.rule || !T.read_more || T.read_more[0].url !== s.steps[0].read_more[0].url) throw new Error('the rule or the read-more link did not reach the built story'); run(good(), ['--draft']); }
  { const keep = require('node:fs').readFileSync(out, 'utf8'); rmSync(out); writeFileSync(join(dir, 'story-plan.md'), [1, 2, 3, 4, 5, 6, 7, 8].map(i => `${i}. **Question ${i}.** An answer.`).join('\n') + '\n');
    const r9 = run(good(), ['--check']); if (!/fix: story-plan.md has no answer to question 9/.test(r9.stdout)) throw new Error('a story not yet in the app was let off question 9: ' + r9.stdout);
    writeFileSync(out, keep); }
  expectFail('no plan', s => { writeFileSync(join(dir, 'story-plan.md'), '1. **Only one.** Answer.\n'); }, 'no answer to question 2');
  // A second model's reading of the summaries: the writer can't be the reader, a dispute is reported, and a reworded summary counts as unread.
  const SC = 'row,verdict,strength,numbers,nothing_added,not_misleading,notes,text\n';
  writeFileSync(join(dir, 'story-plan.md'), [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `${i}. **Question ${i}.** An answer.`).join('\n') + '\n');
  writeFileSync(join(dir, 'storycheck.claude.csv'), SC); r = run(good(), ['--check']); if (r.status !== 1 || !r.stdout.includes("the writer of a story can't be its checker")) throw new Error('the writer was allowed to check its own story: ' + r.stdout);
  rmSync(join(dir, 'storycheck.claude.csv'));
  writeFileSync(join(dir, 'storycheck.gemini.csv'), SC + '1,"disputed","no","yes","yes","yes","Stronger than the claim.","A score of 2 or above: drug A should be offered"\n'); r = run(good(), ['--check']);
  if (!r.stdout.includes('gemini disputes this short version of one claim') || !r.stdout.includes('gemini has not read')) throw new Error('a dispute or an unread summary was not reported: ' + r.stdout);
  // A row with a blank verdict is not a confirmation: it counts against the reader, never for it.
  writeFileSync(join(dir, 'storycheck.gemini.csv'), SC + '1,"","no","yes","yes","yes","","A score of 2 or above: drug A should be offered"\n'); r = run(good(), ['--check']);
  if (!r.stdout.includes('gemini disputes this short version of one claim')) throw new Error('a blank verdict was not counted against the reader: ' + r.stdout);
  rmSync(join(dir, 'storycheck.gemini.csv'));
  // The pool (tools/checkers.mjs; Sofia, 15 Dec 2026): any two checker families confirm it, and a dispute from a pool family that read it blocks it.
  { const itemsF = join(tmp, 'items.json'); run(good(), ['--check', '--items', itemsF]);
    const all = JSON.parse(require('node:fs').readFileSync(itemsF, 'utf8')).items, csv = SC + all.map((x, i) => `${i + 1},"confirmed","yes","yes","yes","yes","",${JSON.stringify(x.summary)}`).join('\n') + '\n';
    const readers = (ms) => { for (const m of ['gemini', 'qwen', 'llama', 'mistral']) rmSync(join(dir, `storycheck.${m}.csv`), { force: true }); for (const m of ms) writeFileSync(join(dir, `storycheck.${m}.csv`), csv); return run(good(), ['--check']).stdout; };
    let o = readers(['gemini', 'llama']); if (/has not confirmed every summary/.test(o)) throw new Error('gemini with llama standing in for qwen was not enough: ' + o);
    o = readers(['mistral', 'qwen']); if (/has not confirmed every summary/.test(o)) throw new Error('mistral standing in for gemini with qwen was not enough: ' + o);
    o = readers(['llama', 'qwen']); if (/has not confirmed every summary/.test(o)) throw new Error('two pool families (llama and qwen) were not enough: ' + o);
    o = readers(['gemini']); if (!/a second checker family has not confirmed every summary/.test(o)) throw new Error('one reader was enough: ' + o);
    // a reader that disputes keeps its seat: mistral can't take gemini's place when gemini read the story and disputed it
    readers(['qwen', 'mistral']); writeFileSync(join(dir, 'storycheck.gemini.csv'), csv.replace('"confirmed"', '"disputed"')); o = run(good(), ['--check']).stdout;
    if (!/gemini has not confirmed every summary/.test(o)) throw new Error('mistral replaced a gemini that disputed the story: ' + o);
    // an old partial confirmation (the story changed since gemini read it) does not hold the seat: mistral, who read all of it, may fill it
    if (all.length < 2) throw new Error('the test story needs at least two summaries');
    readers(['qwen', 'mistral']); writeFileSync(join(dir, 'storycheck.gemini.csv'), csv.split('\n').slice(0, 2).join('\n') + '\n'); o = run(good(), ['--check']).stdout;
    if (/has not confirmed every summary/.test(o)) throw new Error('an old partial gemini read kept mistral out of its seat: ' + o);
    readers([]); }
  // Story mode of the checker refuses the story's writer before any request is sent.
  r = spawnSync(process.execPath, ['tools/ai-factcheck.mjs', dir, '--story', '--provider', 'claude'], { cwd: root, encoding: 'utf8', env: { ...process.env, ANTHROPIC_API_KEY: 'test-not-a-key' } });
  if (r.status !== 1 || !r.stdout.includes("claude wrote this story, so it can't check it")) throw new Error('Claude was allowed to check a story Claude wrote: ' + r.stdout + r.stderr);
  // The real stories in the app match their sources.
  r = run(good(), ['--check', '--ship']); if (r.status !== 1 || !r.stdout.includes("so it can't ship")) throw new Error('a story no second model has read was allowed to ship: ' + r.stdout);
  r = spawnSync(process.execPath, ['tools/build-story.mjs', 'content', '--check', '--ship'], { cwd: root, encoding: 'utf8' });
  if (r.status !== 0) throw new Error('app/assets/stories.js is out of date, a story.json has a fault, or a story has summaries no second model has confirmed; run node tools/build-story.mjs content\n' + r.stdout);
  console.log('Story builder passed');
} finally { rmSync(tmp, { recursive: true, force: true }); }
