// Mess-made flashcards (tools/check-cards.mjs): the flaw check catches the common faults, a card rests only on agreed
// rows, a packet carries planted wrong cards, the writer can't check its own cards, a checker that passes a planted
// card is thrown out, two outside checkers make a card agreed, and rewording a card loses its verdicts.
// No browser and no network.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os'); const { join } = require('node:path');
const d = mkdtempSync(join(tmpdir(), 'mess-c-')), bad = [];
const run = (...a) => { const r = spawnSync(process.execPath, ['tools/check-cards.mjs', d, ...a], { encoding: 'utf8' }); return { out: r.stdout + r.stderr, code: r.status }; };
const base = () => ({ topic: 'T', writer: 'gpt', cards: [
  { id: 'c-one', kind: 'recall', front: 'In condition T, what confirms a raised clinic reading?', back: 'Home or ambulatory readings.', rows: [2] },
  { id: 'c-two', kind: 'recall', front: 'In condition T, from what home reading is it present?', back: '135/85 or higher.', rows: [3] },
  { id: 'c-three', kind: 'why', front: 'In condition T, why is one reading not enough?', back: 'Readings vary a lot within a person.', rows: [4] },
  { id: 'c-four', kind: 'trap', front: 'In condition T, what does a high clinic but normal home reading suggest?', back: 'White coat hypertension.', rows: [2] }] });
const save = (f) => writeFileSync(join(d, 'cards.json'), JSON.stringify(f));
const expect = (name, change, re) => { const f = base(); change(f.cards[0], f); save(f); const r = run(); if (r.code === 0 || !re.test(r.out)) bad.push(name + ': ' + r.out.slice(0, 160)); };
try {
  writeFileSync(join(d, 'statements.csv'), 'topic,subject,relation,object,numbers,source,source_quote\nT,A raised reading,should be confirmed by,home or ambulatory readings,,GOV.UK 1,Confirm it at home.\nT,It,is present at,135/85 or higher at home,,GOV.UK 1,135/85 or higher at home.\nT,Readings,vary,a lot,,GOV.UK 1,Blood pressure varies.\nT,Old row,was,reworded,,GOV.UK 1,Something.\n');
  writeFileSync(join(d, 'consensus.csv'), 'row,status\n2,agreed\n3,agreed\n4,agreed\n5,unresolved\n');
  save(base()); let r = run(); if (r.code !== 0 || !/4 card\(s\) pass/.test(r.out) || !/not yet agreed: c-one/.test(r.out)) bad.push('good cards pass and wait for checkers: ' + r.out);
  expect('a card on a row that is not agreed', (c) => { c.rows = [5]; }, /not agreed/);
  expect('a card with no row', (c) => { c.rows = []; }, /no statement row/);
  expect('a number its rows lack', (c) => { c.back = 'Within 7 days at home.'; }, /number 7/);
  expect('a yes/no answer', (c) => { c.back = 'Yes, at home.'; }, /yes\/no/);
  expect('a front that is not a question', (c) => { c.front = 'Confirming a raised reading.'; }, /ending in "\?"/);
  expect('two questions in one front', (c) => { c.front = 'What confirms it? And when?'; }, /more than one question/);
  expect('a long answer', (c) => { c.back = Array(35).fill('word').join(' ') + '.'; }, /over 30 words/);
  expect('a body Mess may not use', (c) => { c.back = 'What NICE says.'; }, /may not use/);
  expect('no writer', (c, f) => { f.writer = ''; }, /who wrote it/);
  expect('a kind outside the list', (c) => { c.kind = 'fact'; }, /kind must be one of/);
  save({ topic: 'T', writer: 'gpt', cards: [] }); if (run('--ship').code === 0) bad.push('an empty card list shipped');
  writeFileSync(join(d, 'cards.json'), '{ not json'); r = run(); if (r.code === 0 || !/not valid JSON/.test(r.out)) bad.push('bad JSON did not get a plain message: ' + r.out.slice(0, 120));
  save({ topic: 'T', writer: 'gpt', cards: [null] }); r = run(); if (r.code === 0 || !/each with a text/.test(r.out)) bad.push('a broken card did not get a plain message: ' + r.out.slice(0, 120));
  // The by-hand check: a packet with planted wrong cards (a front with another card's back).
  save(base()); const pk = join(d, 'packet.json'), an = join(d, 'answers.json');
  r = run('--packet', pk); const P = JSON.parse(readFileSync(pk, 'utf8'));
  if (r.code !== 0 || P.items.length !== 6 || !/planted/.test(r.out)) bad.push('the packet has 4 cards and 2 planted wrong ones: ' + r.out);
  const reals = base().cards.map(c => c.back), planted = P.items.filter(i => !base().cards.some(c => c.front === i.front && c.back === i.back));
  if (planted.length !== 2 || planted.some(p => !reals.includes(p.back))) bad.push('planted cards should pair a real front with another card\'s back');
  const yes = { blind_answer: 'yes', answer_right: 'yes', one_answer: 'yes', stands_alone: 'yes', one_idea: 'yes', worth_knowing: 'yes', verdict: 'agreed', notes: 'fine', your_blind_answer: 'x' };
  writeFileSync(an, JSON.stringify(P.items.map(i => ({ id: i.id, ...yes }))));
  if (run('--packet', pk, '--answers', an, '--name', 'gpt').code === 0) bad.push('the writer checked its own cards');
  if (run('--packet', pk, '--answers', an, '--name', 'gptoss').code === 0) bad.push('the writer\'s family checked its own cards under another name');
  r = run('--packet', pk, '--answers', an, '--name', 'qwen'); if (r.code === 0 || !/planted wrong cards/.test(r.out)) bad.push('a checker that passed planted cards was kept');
  const careful = P.items.map(i => planted.includes(i) ? { id: i.id, ...yes, answer_right: 'no', verdict: 'failed' } : { id: i.id, ...yes });
  writeFileSync(an, JSON.stringify(careful));
  r = run('--packet', pk, '--answers', an, '--name', 'deepseek'); if (r.code !== 0) bad.push('deepseek could not record a careful check: ' + r.out);
  run('--packet', pk, '--answers', an, '--name', 'gemini'); r = run(); if (/agreed: c-one \(passed by/.test(r.out) && !/not yet agreed: c-one/.test(r.out)) bad.push('an extra reader (deepseek) filled a seat: ' + r.out);
  for (const who of ['qwen', 'gemini']) { r = run('--packet', pk, '--answers', an, '--name', who); if (r.code !== 0) bad.push(who + ' could not record a careful check: ' + r.out); }
  r = run(); if (!/agreed: c-one \(passed by [a-z, ]*\)/.test(r.out) || /not yet agreed: c-one/.test(r.out)) bad.push('two outside checkers did not make a card agreed: ' + r.out);
  if (run('--ship').code !== 0) bad.push('--ship refused cards that are all agreed');
  // One card with a fault of its own (a new card waiting for its fact) leaves only itself out; a fault of the whole set leaves all out.
  { const e = base(); e.cards.push({ id: 'c-five', kind: 'recall', front: 'In condition T, what is still unread?', back: 'A fact no checker agreed.', rows: [5] }); save(e);
    const ids = JSON.parse(spawnSync(process.execPath, ['tools/check-cards.mjs', d, '--agreed-json'], { encoding: 'utf8' }).stdout).map(c => c.id).join(' ');
    if (ids !== 'c-one c-two c-three c-four') bad.push('one faulty card should leave the four agreed cards in: ' + ids);
    const pw = join(d, 'pw.json'); r = run('--packet', pw); const its = r.code ? [] : JSON.parse(readFileSync(pw, 'utf8')).items;
    if (r.code !== 0 || its.length !== 6 || !/left out, not ready to be read: c-five/.test(r.out) || its.some(i => /still unread/.test(i.front))) bad.push('a card waiting for a fact stops its topic, or is sent: ' + r.out);
    e.cards[4].rows = [999]; save(e); r = run('--real-map'); if (r.code !== 0 || /c-five/.test(r.out) || !/c-one/.test(r.out)) bad.push('a waiting card with a missing row stops the private record: ' + r.out.slice(0, 160)); e.cards[4].rows = [5];
    e.writer = ''; save(e); if (run('--packet', pw).code === 0) bad.push('a set with no writer was sent'); if (spawnSync(process.execPath, ['tools/check-cards.mjs', d, '--agreed-json'], { encoding: 'utf8' }).stdout !== '[]') bad.push('cards with no writer were given out');
    save(base()); }
  // Whoever reworded the cards (edited_by) is an author too: its reads don't count and it can't check them.
  { const e = base(); e.edited_by = 'qwen'; save(e);
    r = run(); if (/agreed: c-one/.test(r.out.replace(/not yet agreed: c-one/g, '')) || run('--ship').code === 0) bad.push('a read by the cards\' editor counted: ' + r.out.slice(0, 160));
    r = run('--packet', pk, '--answers', an, '--name', 'qwen'); if (r.code === 0 || !/reworded/.test(r.out)) bad.push('the cards\' editor checked them: ' + r.out.slice(0, 160));
    save(base()); }
  const f = base(); f.cards[0].back = 'Home or ambulatory blood pressure readings.'; save(f);
  r = run(); if (!/not yet agreed: c-one/.test(r.out) || run('--ship').code === 0) bad.push('a reworded card kept its verdicts');
  r = run('--packet', pk, '--answers', an, '--name', 'qwen'); if (r.code === 0) bad.push('an out-of-date packet was accepted');
  if (bad.length) { console.log('Error: ' + bad.join('; ')); process.exitCode = 1; } else console.log('Cards: flaws caught, rows agreed, planted cards caught, agreed only by two outside checkers');
} finally { rmSync(d, { recursive: true, force: true }); }
// Card mode in the API checker: it can't be combined with question or story mode.
{ const env2 = { ...process.env, GEMINI_API_KEY: 'x' }; const r = spawnSync(process.execPath, ['tools/ai-factcheck.mjs', 'content/open/hypertension', '--cards', '--questions'], { encoding: 'utf8', env: env2 });
  if (r.status !== 1 || !r.stdout.includes('cannot be combined')) { console.log('Error: --cards with --questions was allowed: ' + r.stdout + r.stderr); process.exitCode = 1; } else console.log('card mode guard passed'); }
