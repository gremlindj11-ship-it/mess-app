// The picture check (tools/picture-check.mjs): a picture is agreed only when its quote is word for word at its saved address
// and two different checker families confirmed it as it stands. A reader that passes a picture that is wrong on purpose
// saves nothing; a redrawn picture or a reworded line is read again; one family twice is still one reader.
const { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { tmpdir } = require('node:os');
const { spawnSync } = require('node:child_process');
const root = resolve(__dirname, '..'), tmp = mkdtempSync(join(tmpdir(), 'pictures-')), dir = join(tmp, 'pack');
require('node:fs').mkdirSync(dir);
const run = (...a) => { const r = spawnSync(process.execPath, ['tools/picture-check.mjs', dir, ...a], { cwd: root, encoding: 'utf8', env: { ...process.env, PICTURE_CHECK_REPLAY: a.includes('--real') ? '' : 'test' } }); return { ...r, out: r.stdout + r.stderr }; };
const ok = (c, m) => { if (!c) { console.log('✗ picture-check: ' + m); process.exitCode = 1; } };
const Q = 'Hypothermia is a dangerous drop in body temperature below 35C (normal body temperature is around 37C).';
const pack = (statement = 'Hypothermia is a body temperature below 35C.', quote = Q) => writeFileSync(join(dir, 'pictures.csv'), ['id,picture,statement,source,at,quote,expect',
  `p1,a.png,"${statement}",nhs-hypothermia,b1.s1,"${quote}",yes`, `p2,b.png,"Normal body temperature is around 37C.",nhs-hypothermia,b1.s1,"${Q}",yes`,
  'x1,bad1.png,"The thermometer reads below 35C.",,,,no', 'x2,bad2.png,"The cold person is the one on the left.",,,,no'].join('\n') + '\n');
const answers = (name, list) => { const p = join(tmp, name + '.json'); writeFileSync(p, JSON.stringify(list)); return p; };
const good = [{ id: 'p1', shows: 'yes', follows: 'yes' }, { id: 'p2', shows: 'yes', follows: 'Yes.' }, { id: 'x1', shows: 'no', notes: 'reads 39' }, { id: 'x2', shows: 'no' }];
const status = () => Object.fromEntries(readFileSync(join(dir, 'pictures-consensus.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(',')).map(c => [c[0], c[2]]));
(async () => {
  for (const f of ['a.png', 'b.png', 'bad1.png', 'bad2.png']) writeFileSync(join(dir, f), 'picture ' + f);
  pack();
  let r = run(); ok(r.status === 0 && /2 pictures, 0 agreed/.test(r.out), 'a fresh pack should list two pictures, none agreed: ' + r.out);
  // a reader that passes a wrong-on-purpose picture saves nothing
  r = run('--replay', answers('blind', good.map(a => a.id === 'x2' ? { ...a, shows: 'yes' } : a)), '--reader', 'gemini');
  ok(r.status === 1 && /wrong on purpose/.test(r.out) && !existsSync(join(dir, 'picturecheck.gemini.csv')), 'a reader that passed a planted picture was kept: ' + r.out);
  // nor one that never answered them
  r = run('--replay', answers('short', good.filter(a => a.id !== 'x1')), '--reader', 'gemini'); ok(r.status === 1 && !existsSync(join(dir, 'picturecheck.gemini.csv')), 'a reader that skipped a planted picture was kept');
  // not a checker family
  r = run('--replay', answers('g', good), '--reader', 'claude'); ok(r.status === 1 && /not one of the checker families/.test(r.out), 'a reader outside the pool was kept: ' + r.out);
  // one family is one reader, however often it reads
  r = run('--replay', answers('g', good), '--reader', 'gemini'); ok(r.status === 0 && /caught 2 of 2/.test(r.out), 'a good read was refused: ' + r.out);
  run('--replay', answers('g', good), '--reader', 'gemini'); ok(status().p1 === 'waiting', 'one family counted as two readers');
  // a second family agrees p1 and disputes p2
  r = run('--replay', answers('q', good.map(a => a.id === 'p2' ? { ...a, shows: 'no', notes: 'the label is on the wrong part' } : a)), '--reader', 'qwen');
  let s = status(); ok(s.p1 === 'agreed' && s.p2 === 'disputed', 'two families: p1 should be agreed and p2 disputed, got ' + JSON.stringify(s));
  // a blank answer is neither a pass nor a fail
  run('--replay', answers('l', good.map(a => a.id === 'p1' ? { id: 'p1', shows: 'yes', follows: '' } : a)), '--reader', 'llama'); ok(/p1,yes,,incomplete/.test(readFileSync(join(dir, 'picturecheck.llama.csv'), 'utf8')), 'a blank sub-check was not kept as incomplete');
  // a hedged yes, or the prompt's own "yes or no", is not a yes
  run('--replay', answers('m', good.map(a => a.id === 'p1' ? { id: 'p1', shows: 'Yes, but the arrow points the wrong way', follows: 'yes or no' } : a)), '--reader', 'mistral'); ok(/p1,,,incomplete/.test(readFileSync(join(dir, 'picturecheck.mistral.csv'), 'utf8')), 'a hedged yes was kept as a yes');
  // answers from a file can't fill a seat outside the tests
  r = run('--replay', answers('g', good), '--reader', 'kimi', '--real'); ok(r.status === 1 && /only for the tests/.test(r.out) && !existsSync(join(dir, 'picturecheck.kimi.csv')), 'a replay was kept outside the tests: ' + r.out);
  // a redrawn picture is read again
  writeFileSync(join(dir, 'a.png'), 'picture a, redrawn'); run(); ok(status().p1 === 'waiting', 'a redrawn picture kept its old readings');
  writeFileSync(join(dir, 'a.png'), 'picture a.png'); run(); ok(status().p1 === 'agreed', 'the same picture again lost its readings');
  // a reworded statement is read again
  pack('Hypothermia means below 35C.'); run(); ok(status().p1 === 'waiting', 'a reworded statement kept its old readings');
  // a quote that is not the saved text can never be agreed
  pack(undefined, Q.replace('35C', '36C')); r = run(); ok(/not word for word/.test(r.out) && status().p1 === 'no saved quote', 'a changed quote was not caught: ' + r.out);
  // a pack with fewer than two wrong-on-purpose pictures is not asked
  pack(); writeFileSync(join(dir, 'pictures.csv'), readFileSync(join(dir, 'pictures.csv'), 'utf8').split('\n').filter(l => !l.startsWith('x2')).join('\n'));
  r = run('--replay', answers('g', good), '--reader', 'gemini'); ok(r.status === 1 && /Nothing was asked/.test(r.out), 'a pack with one planted picture was read: ' + r.out);
  rmSync(tmp, { recursive: true, force: true });
})();
