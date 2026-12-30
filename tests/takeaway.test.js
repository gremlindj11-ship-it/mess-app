// The third read (tools/takeaway.mjs): a new topic waits until someone who did not write it has read every line for what a
// student would take away, and nothing unsafe is open. The planted faults must be caught, and new wording is read again.
const { mkdtempSync, writeFileSync, readFileSync, cpSync, existsSync, rmSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { tmpdir } = require('node:os');
const { spawnSync } = require('node:child_process');
const root = resolve(__dirname, '..'), tmp = mkdtempSync(join(tmpdir(), 'takeaway-')), dir = join(tmp, 'angina');
const run = (...a) => { const r = spawnSync(process.execPath, ['tools/takeaway.mjs', dir, ...a], { cwd: root, encoding: 'utf8' }); return { ...r, out: r.stdout + r.stderr }; };
const ok = (c, m) => { if (!c) { console.log('✗ takeaway: ' + m); process.exitCode = 1; } };
(async () => {
  cpSync(join(root, 'content/open/angina'), dir, { recursive: true });
  const { takeawayState, linesOf } = await import('../tools/takeaway.mjs'), P = join(tmp, 'p.json'), A = join(tmp, 'a.json');
  const n = linesOf(dir).length; ok(n > 30 && linesOf(dir).some(l => /^question /.test(l.where)) && linesOf(dir).some(l => /^card /.test(l.where)), 'the packet leaves out part of what a student sees');
  ok(!linesOf(dir).some(l => /undefined/.test(l.text)), 'a line reads "undefined"');
  ok(takeawayState(dir).unread.length === n, 'a topic nobody has read counts as read');
  run('--packet', P); const p = JSON.parse(readFileSync(P, 'utf8')), mine = new Set(linesOf(dir).map(l => l.text)), planted = p.lines.filter(l => !mine.has(l.text)).map(l => l.n);
  ok(planted.length === 2 && p.lines.length === n + 2, 'two faults are planted'); ok(p.linked.length > 0, 'nothing from linked topics');
  const save = (list, who = 'reader') => { writeFileSync(A, JSON.stringify(list)); return run('--save', A, '--reader', who); };
  const good = p.lines.map(l => planted.includes(l.n) ? { n: l.n, level: 'A', gap: 'wrong', takeaway: 'x', right: 'y' } : { n: l.n, level: 'ok' });
  ok(save(p.lines.map(l => ({ n: l.n, level: 'ok' }))).status === 1 && !existsSync(join(dir, 'takeaway.reader.csv')), 'a read that passed the planted faults was saved');
  ok(save(good.slice(1)).status === 1, 'a read with a line missing was saved');
  ok(save(good, JSON.parse(readFileSync(join(dir, 'story.json'), 'utf8')).writer).status === 1, 'the writer could read their own topic');
  ok(save(good).status === 0 && !takeawayState(dir).unread.length && !takeawayState(dir).unsafe.length, 'a clean read does not clear the topic');
  ok(save([...good, { ...good[0], level: 'ok' }]).status === 1, 'two answers for one line were saved');
  ok(save([...good, { n: 'topic', level: 'A', gap: 'missing', takeaway: 'x', right: 'y' }]).status === 1, 'a finding with no line number was dropped without a word');
  const f = join(dir, 'takeaway.reader.csv'); ok(!p.lines.filter(l => planted.includes(l.n)).some(l => readFileSync(f, 'utf8').includes(l.text)), 'a planted fault was saved');
  save([...good, { n: 0, level: 'A', gap: 'missing', takeaway: 'No first test', right: 'Name it' }]); ok(takeawayState(dir).unsafe.length === 1, 'a missing essential does not block');
  writeFileSync(f, readFileSync(f, 'utf8').replace('"Name it",""', '"Name it","named in must-know.csv"')); ok(!takeawayState(dir).unsafe.length, 'closing a finding does not clear it');
  const k = p.lines.find(l => !planted.includes(l.n)).n, bad = good.map(x => x.n === k ? { n: k, level: 'A', gap: 'wrong', takeaway: 'x', right: 'y' } : x);
  save(bad); save(good); ok(takeawayState(dir).unsafe.length === 1, 'a second read wiped an open finding'); ok(readFileSync(f, 'utf8').includes('named in must-know.csv'), 'a second read wiped the note of how a finding was closed');
  const s = JSON.parse(readFileSync(join(dir, 'story.json'), 'utf8')); s.idea += ' New words.'; s.steps[1].h += ' again'; writeFileSync(join(dir, 'story.json'), JSON.stringify(s)); ok(takeawayState(dir).unread.length === 2, 'new wording is not sent back to be read');
  const b = readFileSync(join(root, 'tools/build-story.mjs'), 'utf8'), gate = b.indexOf('takeawayState(dir)'), live = b.indexOf('const e = entry(r.topic'); ok(gate > 0 && gate < live, 'build-story no longer waits for this read');
  rmSync(tmp, { recursive: true, force: true }); if (!process.exitCode) console.log(`✓ takeaway: ${n} lines a topic read as a student sees them, two planted faults caught, new wording read again`);
})();
