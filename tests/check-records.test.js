// Every AI check is saved in full in a private repository when CHECK_RECORDS is on (tools/check-record.mjs; Sofia, 23 Dec 2026):
// the verdict table, a cut-off answer in each provider's own format, a blank sub-check never passing or blocking, a full verdict never
// written over, no raw answer in a log or a committed file, and no verdict used when the private save is down. Off: nothing changes.
const { spawn, execFileSync } = require('node:child_process');
const { mkdtempSync, cpSync, rmSync, readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, chmodSync } = require('node:fs');
const { tmpdir } = require('node:os'), path = require('node:path'), http = require('node:http'), zlib = require('node:zlib'), crypto = require('node:crypto'), assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const MARK = 'RAW-ANSWER-MARKER-7f3a', TOPIC = 'heart-failure', T = mkdtempSync(path.join(tmpdir(), 'mess-rec-')), fake = pathToFileURL(path.resolve('tests/fake-checker.mjs')).href;
let made = 0;
const topic = () => { const d = path.join(T, 't' + ++made, TOPIC); cpSync(path.join('content/open', TOPIC), d, { recursive: true }); for (const f of readdirSync(d)) if (/^(factcheck|qcheck|ccheck|storycheck)\./.test(f)) rmSync(path.join(d, f)); return d; };
const run = (cmd, env = {}, opts = {}) => new Promise((ok) => { const base = { ...process.env }; for (const k of Object.keys(base)) if (/^(CHECK_REC|GITHUB_|GEMINI|GROQ|FAKE)/.test(k)) delete base[k];
  const p = spawn(cmd[0], cmd.slice(1), { ...opts, env: { ...base, ...env } }); let out = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d); p.on('close', code => ok({ code, out })); });
const KEYS = { GEMINI_API_KEY: 'test', GEMINI_MODEL: 'gemini-test', GROQ_API_KEY: 'test', MISTRAL_API_KEY: 'test', CLOUDFLARE_API_TOKEN: 'test', CLOUDFLARE_ACCOUNT_ID: 'test', ANTHROPIC_API_KEY: 'test', FAKE_MARK: MARK };
const ask = async (d, args, { on = true, steps = [], ...env } = {}) => { const rec = path.join(T, 'rec' + ++made); const r = await run([process.execPath, '--import', fake, 'tools/ai-factcheck.mjs', d, ...args], { ...KEYS, ...(on ? { CHECK_RECORDS: 'on', CHECK_RECORDS_DIR: rec } : {}), FAKE_STEPS: JSON.stringify(steps), ...env });
  const f = path.join(rec, 'record.jsonl'), lines = existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
  return { ...r, lines, reqs: lines.filter(l => l.type === 'request'), items: lines.filter(l => l.type === 'item'), rec }; };

(async () => {
  const R = await import(pathToFileURL(path.resolve('tools/check-record.mjs')).href), { objs } = await import(pathToFileURL(path.resolve('tools/rights.mjs')).href), { POOL } = await import(pathToFileURL(path.resolve('tools/checkers.mjs')).href);
  const csv = (d, f) => objs(readFileSync(path.join(d, f), 'utf8'));

  // ---- the verdict table ----
  const S = { checks: ['a', 'b'], pass: 'confirmed' }, v = (a) => R.verdictOf(a, S);
  assert.equal(v({ a: 'yes', b: 'n.a.', verdict: 'Confirmed ' }), 'pass');
  assert.equal(v({ a: 'no', b: '', verdict: 'confirmed' }), 'fail', 'a "no" is a fail even if another is blank');
  assert.equal(v({ a: 'No: the dose changed', b: 'yes', verdict: 'confirmed' }), 'fail');
  assert.equal(v({ a: 'yes', b: 'yes', verdict: 'disputed' }), 'fail');
  for (const b of ['', undefined, null, 'maybe', 'yes, but not in children', 'not sure']) for (const verdict of ['confirmed', 'disputed']) assert.equal(v({ a: 'yes', b, verdict }), 'incomplete', `"${b}" with ${verdict}`);
  assert.equal(v({ a: 'yes', b: 'yes' }), 'incomplete', 'no verdict given'); assert.equal(v(null), 'none'); assert.equal(v('text'), 'none');
  assert.equal(R.verdictOf({ a: 'yes', b: 'n.a.', verdict: 'confirmed' }, { ...S, na: false }), 'incomplete');
  for (const [j, raw, plain] of [[{ choices: [{ finish_reason: 'length' }] }, 'length', 'hit limit'], [{ choices: [{ finish_reason: 'stop' }] }, 'stop', 'finished'], [{ candidates: [{ finishReason: 'MAX_TOKENS' }] }, 'MAX_TOKENS', 'hit limit'], [{ candidates: [{ finishReason: 'SAFETY' }] }, 'SAFETY', 'blocked'], [{ promptFeedback: { blockReason: 'OTHER' } }, 'OTHER', 'blocked'], [{ stop_reason: 'max_tokens' }, 'max_tokens', 'hit limit'], [{ stop_reason: 'refusal' }, 'refusal', 'blocked'], [{}, 'not reported', 'not reported']]) assert.deepEqual(R.stopOf(j), { raw, plain });
  assert.equal(R.tokensOf({ usage: { prompt_tokens: 5, completion_tokens: 9 } }).reasoning, 'not reported');
  assert.equal(R.tokensOf({}).input, 'not reported');

  // ---- facts: what is saved, and what a blank does ----
  const d = topic(), blank3 = { 3: { numbers: '' }, 4: { numbers: '', population: 'no: ' + MARK }, 5: { verdict: 'disputed' }, 6: { safety: 'yes but ' + MARK } };
  let r = await ask(d, ['--rows', '2-9'], { steps: [{ set: blank3 }, { set: { 3: { numbers: '' } } }] });
  assert.equal(r.code, 0, r.out); let f = csv(d, 'factcheck.gemini.csv'), at = (n) => f.find(x => x.row === String(n)).verdict;
  assert.deepEqual([2, 3, 4, 5, 6].map(at), ['confirmed', 'incomplete', 'disputed', 'disputed', 'confirmed']);
  assert.ok(!r.out.includes(MARK) && !r.out.includes('note for'), 'the log holds what a checker wrote:\n' + r.out);
  assert.ok(!readFileSync(path.join(d, 'factcheck.gemini.csv'), 'utf8').includes(MARK), 'a raw answer reached the verdict file');
  assert.match(r.out, /5 confirmed, 2 disputed|6 confirmed, 2 disputed/); assert.match(r.out, /incomplete, so not read yet: row 3\b/);
  assert.equal(r.reqs.length, 2); const [q1, q2] = r.reqs; assert.deepEqual(q2.after, [q1.id]);
  assert.ok(q1.raw.includes(MARK) && q1.sent.includes('Items:')); assert.deepEqual(q1.tokens, { input: 100, answer: 20, reasoning: 30 });
  assert.deepEqual([q1.length_limit, q1.stop.raw, q1.stop.plain, q1.model_asked, q1.model_answered, q1.provider, q1.http], ['not set', 'STOP', 'finished', 'gemini-test', 'gemini-answered', 'gemini', 200]);
  const it = (n, a) => r.items.find(x => x.row === n && x.attempt === a);
  assert.deepEqual([it(2, 1).verdict, it(3, 1).verdict, it(3, 2).verdict, it(4, 1).verdict, it(6, 1).verdict, it(6, 2).verdict], ['pass', 'incomplete', 'incomplete', 'fail', 'incomplete', 'pass']);
  assert.equal(it(3, 1).model_verdict, 'confirmed'); assert.ok(it(2, 1).stamp && it(2, 1).wording && !it(2, 1).planted); assert.ok(it(-1, 1).planted && it(-1, 1).verdict === 'fail');

  // a later incomplete answer never replaces a full one of the same wording; both stay on record
  r = await ask(d, ['--rows', '2-9'], { steps: [{ set: { 2: { numbers: '' }, 4: { numbers: '' } } }, { set: { 2: { numbers: '' }, 4: { numbers: '' } } }] });
  f = csv(d, 'factcheck.gemini.csv'); assert.deepEqual([2, 3, 4].map(at), ['confirmed', 'confirmed', 'disputed']); assert.ok(r.items.some(x => x.row === 2 && x.verdict === 'incomplete'));

  // ---- a blank never passes a gate, and never blocks one ----
  const g = topic(); await ask(g, ['--rows', '2-9'], { steps: [{ set: blank3 }, { set: blank3 }] }); await ask(g, ['--rows', '2-9', '--provider', 'mistral']);
  const status = () => { execFileSync(process.execPath, ['tools/consensus.mjs', g]); return Object.fromEntries(csv(g, 'consensus.csv').map(x => [x.row, x])); };
  let c = status(); assert.equal(c[3].status, 'unresolved'); assert.equal(c[3].checked_by, 'mistral'); assert.equal(c[2].checked_by, 'gemini mistral');
  assert.ok(!/verdict must be/.test((await run([process.execPath, 'tools/check-factcheck.mjs', path.join(g, 'factcheck.gemini.csv')])).out), 'check-factcheck refuses an incomplete line');
  await ask(g, ['--rows', '3', '--provider', 'cloudflare']).then(() => ask(g, ['--rows', '2-9', '--provider', 'cloudflare'])); c = status(); assert.equal(c[3].checked_by, 'llama mistral'); assert.notEqual(c[3].status, 'unresolved');
  for (const w of ['incomplete', 'none', ' Incomplete ']) assert.ok(R.unread({ verdict: w })); for (const w of ['confirmed', 'disputed', 'agreed', 'failed', 'accepted', 'rejected', '']) assert.ok(!R.unread({ verdict: w }));
  // every tool that reads verdict files skips such lines
  for (const t of ['consensus', 'build-evidence', 'build-story', 'build-case', 'build-drafts', 'pipeline-status', 'trace', 'fix-queue', 'case-study', 'check-questions', 'check-cards', 'check-seconds', 'link-check']) { const file = `tools/${t}.mjs`; if (existsSync(file)) assert.match(readFileSync(file, 'utf8'), /unread/, `${t} doesn't skip an incomplete verdict`); }

  // ---- cut off at the length limit, in each provider's format ----
  for (const [prov, step, limit, word] of [['gemini', 'cut', 'not set', 'MAX_TOKENS'], ['mistral', 'cut', 16000, 'length'], ['cloudflare', 'cut', 2000, 'length']]) {
    const x = topic(), z = await ask(x, ['--rows', '2-4', '--provider', prov, '--batch', '4'], { steps: [{ [step]: true }] }), k = 0;
    assert.equal(z.code, 0, prov + z.out); assert.equal(z.reqs[k].stop.raw, word); assert.equal(z.reqs[k].length_limit, limit);
    assert.ok(z.items.filter(i => i.request === z.reqs[k].id).every(i => i.verdict === 'none' && i.model_verdict === 'none'), prov + ': something was rescued from a cut-off answer');
    const next = z.items.filter(i => i.request === z.reqs[k + 1].id); assert.ok(next.length < z.items.filter(i => i.request === z.reqs[k].id).length, 'the same question was asked again'); assert.ok(next.some(i => i.planted), 'a smaller batch lost its planted fault'); assert.deepEqual(z.reqs[k + 1].after, [z.reqs[k].id]); assert.ok(next.every(i => i.attempt === 2)); }
  for (const step of ['cut', 'cut400']) { const x = topic(), z = await ask(x, ['--rows', '2-4', '--provider', 'groq'], { steps: [{ [step]: true }] }); assert.equal(z.code, 0, z.out); assert.equal(z.reqs[0].stop.plain, 'hit limit'); assert.ok(z.items.filter(i => i.request === z.reqs[0].id).every(i => i.verdict === 'none')); assert.ok(z.reqs[1].sent.length < z.reqs[0].sent.length); assert.ok(!z.out.includes(MARK), z.out); }
  { const x = topic(); writeFileSync(path.join(x, 'extraction-record.md'), 'Writer: gemini\n'); const z = await ask(x, ['--rows', '2-6', '--provider', 'claude'], { steps: [{ cut: true }] }); assert.equal(z.code, 0, z.out); assert.equal(z.reqs[0].stop.raw, 'max_tokens'); assert.equal(z.reqs[1].tokens.reasoning, 'not reported'); assert.ok(z.reqs[1].tokens.answer_may_include_reasoning); }

  // a row that is cut off even alone stays unread; the rest of the topic is still saved
  { const x = topic(), z = await ask(x, ['--rows', '2-4', '--batch', '4'], { steps: [{ cut: true }, { cut: true }, { cut: true }, { cut: true }, {}, { cut: true }, { cut: true }, {}] }); assert.equal(z.code, 0, z.out); assert.ok(csv(x, 'factcheck.gemini.csv').length === 2 && /not read yet: row/.test(z.out), z.out);
    const y = topic(), w = await ask(y, ['--rows', '2-4', '--batch', '4'], { steps: Array(40).fill({ cut: true }) }); assert.equal(w.code, 1); assert.ok(!existsSync(path.join(y, 'factcheck.gemini.csv')) && /every answer was cut off/.test(w.out)); }
  // the self-run checker: same record, its file's checksum on each request, and a cut-off or unfinished batch is read again in smaller pieces
  { const x = topic(), z = await ask(x, ['--rows', '2-9', '--provider', 'local', '--model', 'qwen3.6', '--batch', '4'], { MODEL_FILE_SHA256: 'abc', steps: [{ set: { 3: { numbers: '' } } }, { set: { 3: { numbers: '' } } }, { cut: true }] }), f = csv(x, 'factcheck.local-qwen.csv'); assert.equal(z.code, 0, z.out); assert.equal(f.find(r => r.row === '3').verdict, 'incomplete'); assert.equal(f.length, 8); assert.ok(z.reqs.every(q => q.model_file_sha256 === 'abc' && q.length_limit === 4000)); assert.ok(z.reqs.some(q => q.stop.plain === 'hit limit')); assert.ok(!z.out.includes(MARK), z.out); }
  // a crash on text that isn't JSON doesn't print that text
  { const z = await ask(topic(), ['--rows', '2-4', '--provider', 'groq'], { FAKE_LIST: MARK + ' account text' }); assert.notEqual(z.code, 0); assert.ok(!z.out.includes(MARK), z.out); }
  assert.equal(R.withoutKeys(JSON.stringify({ raw: 'x\ngs' + 'k_abcdefghijklmnopqrst\nsk' + '-ant-abcdefghijklmnopqr and risk-stratification-in-older-adults' }), {}).removed, 2);

  // a planted fault with an unfinished answer isn't caught: asked again, and if it never finishes nothing is saved
  { const x = topic(), z = await ask(x, ['--rows', '2-5'], { steps: [{ set: { plant: { population: '', safety: '' } } }] }); assert.equal(z.code, 0, z.out); assert.equal(z.reqs.length, 2); assert.equal(z.items[z.items.findIndex(i => i.planted)].verdict, 'incomplete');
    const y = topic(), half = { set: { plant: { safety: '' } } }, w = await ask(y, ['--rows', '2-5'], { steps: [half, half, half, half] }); assert.notEqual(w.code, 0); assert.ok(!existsSync(path.join(y, 'factcheck.gemini.csv'))); assert.equal(w.reqs.length, 3);
    const u = topic(), pass = await ask(u, ['--rows', '2-5'], { steps: [{ set: { plant: { safety: 'yes', verdict: 'confirmed' } } }] }); assert.match(pass.out, /did not dispute a planted wrong claim/); assert.ok(!existsSync(path.join(u, 'factcheck.gemini.csv'))); }

  // errors and half-arrived answers are on record too, and their text isn't in the log
  { const x = topic(), z = await ask(x, ['--rows', '2-5'], { steps: [{ status: 429 }, { stall: true }], MESS_ASK_MS: '400' }); assert.equal(z.code, 0, z.out); assert.deepEqual(z.reqs.map(q => q.stop.plain), ['error', 'timed out', 'finished']); assert.ok(z.reqs[0].raw.includes(MARK) && z.reqs[1].raw.length > 50); assert.ok(!z.out.includes(MARK), z.out); assert.equal(z.items.filter(i => i.row === 2).at(-1).attempt, 3); }

  // ---- questions, cards and stories ----
  for (const kind of ['questions', 'cards']) { const x = topic(), file = kind === 'cards' ? 'ccheck' : 'qcheck', map = JSON.parse(execFileSync(process.execPath, [`tools/check-${kind}.mjs`, x, '--real-map'], { encoding: 'utf8' })), ids = Object.keys(map.real), real = { FAKE_REAL: JSON.stringify(ids) };
    const chk = map.spec.checks[1], bl = Array(12).fill({ set: { [ids[0]]: { [chk]: MARK } } }), n = map.real[ids[0]][0], line = () => csv(x, `${file}.gemini.csv`).find(l => l.id === n);
    let z = await ask(x, ['--' + kind], { steps: bl, ...real }); assert.equal(z.code, 0, z.out); assert.equal(line().verdict, 'incomplete'); assert.ok(!z.out.includes(MARK) && !readFileSync(path.join(x, `${file}.gemini.csv`), 'utf8').includes(MARK)); assert.ok(z.items.some(i => i.planted && i.verdict === 'fail') && z.items.some(i => i.id === n && i.stamp && i.verdict === 'incomplete' && i.attempt === 2));
    assert.match(execFileSync(process.execPath, [`tools/check-${kind}.mjs`, x], { encoding: 'utf8' }), new RegExp(`not yet agreed: ${n} \\(no checker`));
    z = await ask(x, ['--' + kind, '--provider', 'mistral'], real); z = await ask(x, ['--' + kind, '--provider', 'cloudflare'], real); assert.equal(z.code, 0, z.out);
    assert.match(execFileSync(process.execPath, [`tools/check-${kind}.mjs`, x], { encoding: 'utf8' }), new RegExp(` agreed: ${n} \\(passed by`), 'an incomplete answer blocked an item two families passed');
    z = await ask(x, ['--' + kind], real); assert.equal(line().verdict, 'agreed'); { const p = path.join(x, `${file}.gemini.csv`); writeFileSync(p, readFileSync(p, 'utf8').replace(/,[0-9a-f]{12}$/gm, ',')); } // as lines saved before the quotes were stamped
    z = await ask(x, ['--' + kind], { steps: bl, ...real }); assert.equal(line().verdict, 'agreed', 'an incomplete answer replaced a full pass'); }
  { const x = topic(), z = await ask(x, ['--story', '--batch', '40'], { steps: [{ set: { 1: { strength: '' } } }, { set: { 1: { strength: '' } } }] }); assert.equal(z.code, 0, z.out); assert.equal(csv(x, 'storycheck.gemini.csv')[0].verdict, 'incomplete'); assert.ok(!z.out.includes(MARK) && z.items.every(i => i.kind === 'story'));
    const y = await ask(x, ['--story', '--batch', '40']); assert.equal(csv(x, 'storycheck.gemini.csv')[0].verdict, 'confirmed'); await ask(x, ['--story', '--batch', '40'], { steps: Array(3).fill({ set: { 1: { strength: '' } } }) }); assert.equal(csv(x, 'storycheck.gemini.csv')[0].verdict, 'confirmed'); }
  // second sources, links and the blind solver
  { const s = path.join(T, 'sec', 'hypertension'); cpSync('content/open/hypertension', s, { recursive: true }); for (const y of readdirSync(s)) if (/^numbers-review/.test(y)) rmSync(path.join(s, y)); const map = JSON.parse(execFileSync(process.execPath, ['tools/check-seconds.mjs', s, '--real-map'], { encoding: 'utf8' })), ids = Object.keys(map.real), real = { FAKE_REAL: JSON.stringify(ids) }, st = Array(20).fill({ set: { [ids[0]]: { [map.spec.checks[0]]: '' } } });
    const z = await ask(s, ['--seconds', '--batch', '8'], { steps: st, ...real }); assert.equal(z.code, 0, z.out); assert.ok(!z.out.includes(MARK)); const row = csv(s, 'numbers-review.gemini.csv').find(l => [l.row, l.figure, l.where].join('|') === map.real[ids[0]][0]); assert.equal(row.verdict, 'incomplete'); assert.ok(!existsSync(path.join(s, 'numbers-review.csv')) || !csv(s, 'numbers-review.csv').some(l => [l.row, l.figure, l.where].join('|') === map.real[ids[0]][0]), 'an incomplete judgement decided a figure'); }
  { const pk = path.join(T, 'lk.json'), an = path.join(T, 'lan.json'), rec = path.join(T, 'links'); await run([process.execPath, 'tools/link-check.mjs', '--packet', pk, '--slice', '1-6']); const j = JSON.parse(readFileSync(pk, 'utf8')); const [half] = Object.keys(j.real);
    writeFileSync(an, JSON.stringify(j.items.slice(1).map(i => ({ id: i.id, ...Object.fromEntries(j.spec.checks.map(k => [k, i.id === half ? '' : 'yes'])), ...(j.planted.some(p => p[0] === i.id) ? { kind_right: 'no' } : {}), verdict: 'agreed' })))); // one answer missing: recorded, not saved
    const z = await run([process.execPath, 'tools/link-check.mjs', '--packet', pk, '--answers', an, '--name', 'testrun'], { CHECK_RECORDS: 'on', CHECK_RECORDS_DIR: rec }); assert.match(z.out, /have no answer. Nothing was saved/); const l = readFileSync(path.join(rec, 'record.jsonl'), 'utf8').trim().split('\n').map(s => JSON.parse(s)).filter(o => o.type === 'item');
    assert.equal(l.filter(i => i.planted).length, j.planted.length); assert.equal(l.filter(i => i.control).length, j.controls.length); assert.ok(l.filter(i => i.planted).every(i => /fail|none/.test(i.verdict))); }
  { const x = topic(), rec = path.join(T, 'solve'), z = await run([process.execPath, '--import', fake, 'tools/blind-solve.mjs', x, '--only', 'hf', '--provider', 'cloudflare'], { ...KEYS, CHECK_RECORDS: 'on', CHECK_RECORDS_DIR: rec, FAKE_STEPS: '[{"cut":true}]' }); assert.equal(z.code, 0, z.out); assert.ok(!z.out.includes(MARK)); const l = readFileSync(path.join(rec, 'record.jsonl'), 'utf8').trim().split('\n').map(s => JSON.parse(s)); assert.ok(l.length > 1 && l.every(o => o.verdict === 'none' && o.raw.includes(MARK) && o.id && o.stamp)); assert.equal(l[0].stop.plain, 'hit limit'); assert.match(z.out, /did not finish/); }
  // answers pasted in by hand are saved too
  { const x = topic(), pk = path.join(T, 'pk.json'), an = path.join(T, 'an.json'), rec = path.join(T, 'hand'), env = { CHECK_RECORDS: 'on', CHECK_RECORDS_DIR: rec }, map = JSON.parse(execFileSync(process.execPath, ['tools/check-cards.mjs', x, '--real-map'], { encoding: 'utf8' }));
    await run([process.execPath, 'tools/check-cards.mjs', x, '--packet', pk]); writeFileSync(an, JSON.stringify(JSON.parse(readFileSync(pk, 'utf8')).items.map(i => ({ id: i.id, ...Object.fromEntries(map.spec.checks.map((k, j) => [k, map.real[i.id] || j ? 'yes' : 'no'])), verdict: map.real[i.id] ? 'agreed' : 'failed', notes: 'n' }))));
    const z = await run([process.execPath, 'tools/check-cards.mjs', x, '--packet', pk, '--answers', an, '--name', 'gemini'], env); assert.equal(z.code, 0, z.out); const l = readFileSync(path.join(rec, 'record.jsonl'), 'utf8').trim().split('\n').map(s => JSON.parse(s)); assert.equal(l[0].provider, 'by hand: gemini'); assert.equal(l[0].tokens.input, 'not reported'); assert.equal(l[0].stop.plain, 'not reported'); assert.ok(l.slice(1).every(i => i.verdict === (i.planted ? 'fail' : 'pass'))); }

  // ---- off: as before ----
  { const x = topic(), z = await ask(x, ['--rows', '2-9'], { on: false, steps: [{ set: blank3 }] }); assert.equal(z.code, 0, z.out); f = csv(x, 'factcheck.gemini.csv'); assert.deepEqual([2, 3, 4, 5, 6].map(at), ['confirmed', 'disputed', 'disputed', 'disputed', 'disputed']); assert.equal(z.lines.length, 0); assert.match(z.out, /disputed row 3: note for 3/);
    const off = await run([process.execPath, 'tools/check-record.mjs', 'test']); assert.deepEqual([off.code, off.out], [0, '']);
    // on, with nowhere private to write: nothing is asked
    const log = path.join(T, 'asked'); for (const dir of ['', 'content/open/records']) { const y = await run([process.execPath, '--import', fake, 'tools/ai-factcheck.mjs', x, '--rows', '2-9'], { ...KEYS, CHECK_RECORDS: 'on', CHECK_RECORDS_DIR: dir, FAKE_LOG: log }); assert.equal(y.code, 1); assert.ok(!existsSync(log)); } }

  // ---- the private repository (a stand-in) ----
  const repo = { files: new Map(), private: true, down: false, lose: false, puts: 0, failAfter: Infinity, ends: '' }, sha = (b) => crypto.createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
  const srv = http.createServer((q, s) => { let b = ''; q.on('data', x => b += x); q.on('end', () => { const say = (n, o) => { s.writeHead(n, { 'content-type': 'application/json', ...(repo.ends ? { 'github-authentication-token-expiration': repo.ends } : {}) }); s.end(JSON.stringify(o)); };
    if (repo.down) return say(503, {}); if (q.headers.authorization !== 'Bearer record-key-000') return say(401, {}); const p = q.url.replace('/repos/o/mess-check-records', '').replace('/contents/', '');
    if (!p) return say(200, { private: repo.private }); if (q.method === 'GET') return repo.files.has(p) ? say(200, { sha: sha(repo.files.get(p)) }) : say(404, {});
    if (++repo.puts > repo.failAfter) return say(503, {}); if (repo.files.has(p)) return say(422, {}); const buf = Buffer.from(JSON.parse(b).content, 'base64'); repo.files.set(p, buf); if (repo.lose) { repo.lose = false; return say(502, {}); } say(201, { content: { sha: sha(buf) } }); }); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const API = `http://127.0.0.1:${srv.address().port}`, PRIV = { CHECK_RECORDS: 'on', CHECK_RECORDS_DIR: path.join(T, 'send'), CHECK_RECORDS_REPO: 'o/mess-check-records', CHECK_RECORDS_TOKEN: 'record-key-000', CHECK_RECORDS_API: API, CHECK_RECORDS_WAIT_MS: '1' };
  const tool = (what, env = {}) => run([process.execPath, 'tools/check-record.mjs', ...what], { ...PRIV, ...env });
  r = await tool(['test']); assert.equal(r.code, 0, r.out); assert.equal(repo.files.size, 1);
  repo.private = false; r = await tool(['test']); assert.equal(r.code, 1); assert.match(r.out, /not a private repository/); repo.private = true;
  for (const env of [{ CHECK_RECORDS_TOKEN: '' }, { CHECK_RECORDS_TOKEN: 'wrong' }]) { r = await tool(['test'], env); assert.equal(r.code, 1); } repo.down = true; r = await tool(['test']); assert.equal(r.code, 1); repo.down = false;
  repo.ends = new Date(Date.now() + 5 * 864e5).toISOString().replace('T', ' ').slice(0, 19) + ' UTC'; r = await tool(['test']); assert.match(r.out, /::warning::.*stops working on/); repo.ends = new Date(Date.now() + 60 * 864e5).toISOString().replace('T', ' ').slice(0, 19) + ' UTC'; r = await tool(['test']); assert.ok(!/warning/.test(r.out));
  mkdirSync(PRIV.CHECK_RECORDS_DIR, { recursive: true }); const file = path.join(PRIV.CHECK_RECORDS_DIR, 'record.jsonl'), put = () => writeFileSync(file, JSON.stringify({ type: 'request', raw: 'bad key gs' + 'k_abcdefghijklmnopqrstuvwx and super-secret-value-1 ' + MARK }) + '\n' + JSON.stringify({ type: 'item', verdict: 'incomplete' }) + '\n');
  put(); repo.lose = true; const before = repo.files.size; r = await tool(['save', 'heart failure/claims'], { SOME_API_KEY: 'super-secret-value-1' }); assert.equal(r.code, 0, r.out); assert.equal(repo.files.size, before + 1, 'a lost answer saved the record twice'); assert.ok(!r.out.includes(MARK)); assert.match(r.out, /1 requests, 1 item answers \(0 pass, 0 fail, 1 incomplete/);
  const [name, bytes] = [...repo.files].at(-1), kept = zlib.gunzipSync(bytes).toString(); assert.match(name, /^records\/\d{4}-\d\d-\d\d\/heart-failure-claims\/.+\.jsonl\.gz$/); assert.ok(kept.includes(MARK) && !/gsk_|super-secret/.test(kept) && kept.includes('[key removed]')); assert.ok(!existsSync(file));
  put(); repo.down = true; r = await tool(['save', 'x']); assert.equal(r.code, 1); assert.ok(existsSync(file)); repo.down = false; rmSync(file);

  // ---- the workflow itself, against a stand-in repository: nothing private in its log or its commits; no save, no verdicts ----
  const yml = readFileSync('.github/workflows/gemini-factcheck.yml', 'utf8'), script = yml.split('        run: |\n')[1].split('\n      - name:')[0].split('\n').map(l => l.slice(10)).join('\n');
  for (const w of ['gemini-factcheck.yml', 'audit.yml']) { const y = readFileSync('.github/workflows/' + w, 'utf8'); assert.match(y, /CHECK_RECORDS_TOKEN: \$\{\{ vars\.CHECK_RECORDS == 'on' && secrets\.CHECK_RECORDS_TOKEN/); assert.match(y, /RECORD_KEY="\$CHECK_RECORDS_TOKEN"; unset CHECK_RECORDS_TOKEN/); assert.ok(!/path:.*check-records/.test(y)); }
  const wf = async (env, what = 'cards claims') => { const W = mkdtempSync(path.join(T, 'wf-')), git = (...a) => execFileSync('git', a, { cwd: path.join(W, 'w'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    mkdirSync(path.join(W, 'w/content/open'), { recursive: true }); cpSync('tools', path.join(W, 'w/tools'), { recursive: true }); for (const x of readdirSync('content')) if (/\.(json|md|txt)$/.test(x)) cpSync('content/' + x, path.join(W, 'w/content', x)); cpSync(topic(), path.join(W, 'w/content/open', TOPIC), { recursive: true }); if (existsSync('package.json')) cpSync('package.json', path.join(W, 'w/package.json'));
    execFileSync('git', ['init', '-q', '--bare', path.join(W, 'o.git')]); git('init', '-q', '-b', 'check/x'); git('config', 'user.name', 't'); git('config', 'user.email', 't@t'); git('add', '-A'); git('commit', '-qm', 'start'); git('remote', 'add', 'origin', path.join(W, 'o.git')); git('push', '-qu', 'origin', 'check/x');
    mkdirSync(path.join(W, 'bin')); writeFileSync(path.join(W, 'bin/sleep'), '#!/bin/sh\n'); chmodSync(path.join(W, 'bin/sleep'), 0o755);
    const map = JSON.parse(execFileSync(process.execPath, ['tools/check-cards.mjs', path.join(W, 'w/content/open', TOPIC), '--real-map'], { encoding: 'utf8' }));
    const z = await run(['bash', '-e', '-c', script], { ...KEYS, NODE_OPTIONS: '--import ' + fake, PATH: path.join(W, 'bin') + ':' + process.env.PATH, FAKE_REAL: JSON.stringify(Object.keys(map.real)), CONDITION: 'content/open/' + TOPIC, WHAT: what, ROWS: '2-9', PROVIDER: 'gemini', BATCH: '24', MODEL: '', CLOUDFLARE_API_TOKEN: '', ...env }, { cwd: path.join(W, 'w') });
    return { ...z, commits: Number(git('rev-list', '--count', 'origin/check/x')) - 1, diff: git('log', '-p', 'origin/check/x', '-2').slice(0, 1 << 20), status: git('status', '--short') }; };
  const ON = { ...PRIV, CHECK_RECORDS_DIR: path.join(T, 'wfrec') }; let n0 = repo.files.size, z = await wf({ ...ON, FAKE_STEPS: JSON.stringify([{ set: blank3 }, { status: 429 }]) });
  assert.equal(z.code, 0, z.out); assert.equal(z.commits, 2, z.out); assert.equal(repo.files.size, n0 + 3, 'one start file and one record for each topic run'); assert.ok(!z.out.includes(MARK) && !z.out.includes('record-key-000') && !z.out.includes('note for'), z.out); assert.ok(!z.diff.includes(MARK), 'a raw answer was committed');
  assert.ok(zlib.gunzipSync([...repo.files.values()].at(-1)).toString().includes(MARK));
  // folder@kinds:rows reads only those kinds of that folder, whatever the run asks for
  { const y = await wf({ ...ON, CONDITION: 'content/open/' + TOPIC + '@claims:2-3' }, 'story cards'); assert.equal(y.code, 0, y.out); assert.match(y.out, new RegExp('::group::content/open/' + TOPIC + ' claims')); assert.ok(!/::group::\S+ (?:story|cards)/.test(y.out), y.out); }
  { const y = await wf({ ...ON, CONDITION: 'content/open/' + TOPIC + '@:2-3' }, 'story'); assert.notEqual(y.code, 0, 'a folder with no kinds named passed: ' + y.out); assert.match(y.out, /no kinds named/); }
  // Groq's daily limit: one refusal ends the run (it counts against the allowance), and no further topic is started (31 Dec 2026)
  { const log = path.join(T, 'day.log'), day = { status: 429, msg: 'Rate limit reached for model on tokens per day (TPD): Limit 200000 ' }; z = await wf({ ...ON, PROVIDER: 'groq-free', GROQ_FREE_KEY: 'test', FAKE_LOG: log, FAKE_STEPS: JSON.stringify(Array(20).fill(day)) });
    assert.notEqual(z.code, 0); assert.equal(readFileSync(log, 'utf8').trim().split('\n').length, 1, 'more than one request after the daily limit:\n' + z.out); assert.match(z.out, /Daily limit reached at .* cards/); assert.equal(z.commits, 0);
    // with CHECK_WAIT_MIN it sits out a refill the refusal names, asks again and carries on; a longer wait than that still ends the run
    for (const [says, runsOn] of [['1.5s', true], ['12m3.5s', false]]) { rmSync(log); z = await wf({ ...ON, PROVIDER: 'groq-free', GROQ_FREE_KEY: 'test', CHECK_WAIT_MIN: '1', FAKE_LOG: log, FAKE_STEPS: JSON.stringify([{ ...day, msg: day.msg + 'Please try again in ' + says + '. ' }]) });
      assert.equal(/Daily limit reached/.test(z.out), !runsOn, z.out); assert.equal(readFileSync(log, 'utf8').trim().split('\n').length > 1, runsOn, z.out); assert.equal(/out of the day's tokens; waiting 1 min/.test(z.out), runsOn, z.out); }
    rmSync(log); z = await wf({ ...ON, PROVIDER: 'groq-free', GROQ_FREE_KEY: 'test', FAKE_LOG: log, FAKE_STEPS: JSON.stringify([{ status: 429, msg: 'Rate limit reached: tokens per minute ' }]) });
    assert.ok(!/Daily limit reached/.test(z.out) && readFileSync(log, 'utf8').trim().split('\n').length > 2, 'a per-minute limit stopped the run:\n' + z.out); }
  // the private save goes down after the first topic: its verdicts are used, the next ones are thrown away, and the run stops
  repo.puts = 0; repo.failAfter = 2; z = await wf(ON, 'cards questions claims'); assert.notEqual(z.code, 0); assert.equal(z.commits, 1, z.out); assert.equal(z.status, ''); assert.match(z.out, /These verdicts are not used/); assert.ok(!/claims/.test(z.out.split('not used')[1].split('Failed:')[0]));
  // down from the start: nothing is asked
  repo.failAfter = 0; z = await wf(ON); assert.notEqual(z.code, 0); assert.equal(z.commits, 0); assert.ok(!/Checking/.test(z.out)); repo.failAfter = Infinity;
  // off, with no key: as before
  n0 = repo.files.size; z = await wf({}); assert.equal(z.code, 0, z.out); assert.equal(z.commits, 2); assert.equal(repo.files.size, n0); assert.ok(!/record/.test(z.out), z.out);
  srv.close(); rmSync(T, { recursive: true, force: true }); console.log('check records passed: verdict table, cut-offs, blanks, privacy, private save, workflow');
})().catch(e => { rmSync(T, { recursive: true, force: true }); console.error(e); process.exit(1); });
