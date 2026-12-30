// Consensus: a claim is agreed only when every checker confirms it and its readers fill both checker seats (tools/checkers.mjs).
// An extra reader (deepseek) can block a row but never stands in for gemini or qwen.
const { execFileSync } = require('node:child_process');
const { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os'); const { join } = require('node:path');
const d = mkdtempSync(join(tmpdir(), 'mess-cons-'));
try {
  const H = 'row,verdict,population,trigger,action,strength,numbers,alternatives,exceptions,safety,notes\n', ok = ',confirmed,yes,yes,yes,yes,yes,n.a.,n.a.,yes,fine\n';
  writeFileSync(join(d, 'claims.csv'), 'topic,subject\nA,one\nA,two\nA,three\nA,four\nA,five\nA,six\nA,seven\n');
  writeFileSync(join(d, 'factcheck.gemini.csv'), H + '2' + ok + '3' + ok + '4' + ok + '5' + ok + '6' + ok + '7' + ok + '8' + ok);
  writeFileSync(join(d, 'factcheck.qwen.csv'), H + '2' + ok + '3,disputed,yes,yes,yes,yes,yes,no,yes,yes,drops the second branch\n' + '4,confirmed,no,yes,yes,yes,yes,yes,yes,yes,scope missing\n' + '7' + ok + '8' + ok);
  // deepseek alone with gemini (row 6) is not two seats; with both seats it can still block (row 8)
  writeFileSync(join(d, 'factcheck.deepseek.csv'), H + '6' + ok + '7' + ok + '8,disputed,yes,yes,no,yes,yes,yes,yes,yes,wrong action\n');
  const o = execFileSync(process.execPath, ['tools/consensus.mjs', d], { encoding: 'utf8' }), c = readFileSync(join(d, 'consensus.csv'), 'utf8').split('\n');
  const st = (n) => c.find(l => l.startsWith(n + ',')).split(',')[1], bad = [];
  if (st(2) !== 'agreed') bad.push('both confirm → agreed');
  if (st(3) !== 'unresolved') bad.push('one disputes → unresolved');
  if (st(4) !== 'unresolved') bad.push('confirmed with a failed check → unresolved');
  if (st(5) !== 'unresolved') bad.push('only one checker → unresolved');
  if (st(6) !== 'unresolved') bad.push('gemini and deepseek only → unresolved (deepseek fills no seat)');
  if (st(7) !== 'agreed') bad.push('gemini and qwen confirm, deepseek too → agreed');
  if (st(8) !== 'unresolved') bad.push('gemini and qwen confirm but deepseek disputes → unresolved');
  if (!/no check by a second checker family/.test(o)) bad.push('the missing second checker is not named');
  if (!/2 agreed/.test(o) || !/5 unresolved/.test(o)) bad.push('summary counts');
  if (bad.length) { console.log('Error: ' + bad.join('; ')); process.exitCode = 1; } else console.log('Consensus works: agreed only when every checker confirms');
  // a Mistral-written row: Mistral on Azure is still Mistral, so its dispute is set aside like any writer's verdict
  { const e = mkdtempSync(join(tmpdir(), 'mess-cons-')); writeFileSync(join(e, 'claims.csv'), 'topic,subject\nA,one\n'); writeFileSync(join(e, 'extraction-record.md'), 'Writer: Mistral\n');
    writeFileSync(join(e, 'factcheck.gemini.csv'), H + '2' + ok); writeFileSync(join(e, 'factcheck.qwen.csv'), H + '2' + ok); writeFileSync(join(e, 'factcheck.azure-mistral.csv'), H + '2,disputed,yes,yes,no,yes,yes,yes,yes,yes,x\n');
    const o2 = execFileSync(process.execPath, ['tools/consensus.mjs', e], { encoding: 'utf8' });
    if (!/azure-mistral wrote it/.test(o2) || !/1 agreed/.test(o2)) { console.log('Error: an Azure-hosted writer\'s verdict was not set aside: ' + o2); process.exitCode = 1; }
    rmSync(e, { recursive: true, force: true }); }
  // the self-run Qwen: counts as Qwen only in a folder tools/local-seat.json names, and Qwen's own reading of a row replaces it
  { const { readFileSync: rd } = require('node:fs'), name = JSON.parse(rd('tools/local-seat.json', 'utf8')).folders[0], base = mkdtempSync(join(tmpdir(), 'mess-cons-')), { mkdirSync } = require('node:fs');
    for (const [dir, want] of [[name, 'agreed agreed unresolved unresolved'], ['no-such-topic', 'unresolved agreed unresolved unresolved']]) { const e = join(base, dir); mkdirSync(e);
      writeFileSync(join(e, 'claims.csv'), 'topic,subject\nA,one\nA,two\nA,three\nA,four\n'); writeFileSync(join(e, 'factcheck.gemini.csv'), H + '2' + ok + '3' + ok + '4' + ok + '5' + ok);
      writeFileSync(join(e, 'factcheck.qwen.csv'), H + '3' + ok + '4,disputed,yes,yes,no,yes,yes,yes,yes,yes,x\n');
      writeFileSync(join(e, 'factcheck.local-qwen.csv'), H + '2' + ok + '3,disputed,yes,yes,no,yes,yes,yes,yes,yes,x\n' + '4' + ok + (dir === name ? '5,disputed,yes,yes,no,yes,yes,yes,yes,yes,x\n' : '5' + ok));
      execFileSync(process.execPath, ['tools/consensus.mjs', e], { encoding: 'utf8' }); const got = readFileSync(join(e, 'consensus.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(',')[1]).join(' ');
      if (got !== want) { console.log(`Error: self-run Qwen in ${dir}: ${got}, not ${want}`); process.exitCode = 1; } }
    // a figure in the quote that the fact leaves out: its yes counts for nothing, the approved Qwen's does (Sofia, 24 Dec 2026)
    { const e = join(base, name + '-x', name); mkdirSync(e, { recursive: true });
      writeFileSync(join(e, 'claims.csv'), 'topic,subject,object,source_quote\n' + ['A,x,give it for weeks,Give it for at least 3 weeks.', 'A,x,give it for 3 weeks,Give it for at least three weeks.', 'A,x,give it,Give it.', 'A,x,give it for weeks,Give it for four to six weeks.', 'A,x,"1000 people","1,000 people."'].join('\n') + '\n');
      writeFileSync(join(e, 'factcheck.gemini.csv'), H + [2, 3, 4, 5, 6].map(n => n + ok).join('')); writeFileSync(join(e, 'factcheck.local-qwen.csv'), H + [2, 3, 4, 5, 6].map(n => n + ok).join('')); writeFileSync(join(e, 'factcheck.qwen.csv'), H + '5' + ok);
      const o = execFileSync(process.execPath, ['tools/consensus.mjs', e], { encoding: 'utf8' }), got = readFileSync(join(e, 'consensus.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(',')[1]).join(' ');
      if (got !== 'unresolved agreed agreed agreed agreed' || !/rows 2$/m.test(o)) { console.log(`Error: self-run Qwen and missing figures: ${got}\n${o}`); process.exitCode = 1; } }
    // a row Qwen wrote, or rewrote, gets no vote from the self-run Qwen either
    { const e = join(base, name + '-w', name); mkdirSync(e, { recursive: true }); writeFileSync(join(e, 'claims.csv'), 'topic,subject\nA,one\nA,two\n'); for (const f of ['gemini', 'local-qwen']) writeFileSync(join(e, `factcheck.${f}.csv`), H + '2' + ok + '3' + ok);
      for (const [rec, want] of [['Writer: Qwen\n', 'unresolved unresolved'], ['Writer: Claude\nRows rewritten by qwen: 2\n', 'unresolved agreed']]) { writeFileSync(join(e, 'extraction-record.md'), rec); execFileSync(process.execPath, ['tools/consensus.mjs', e], { encoding: 'utf8' });
        const got = readFileSync(join(e, 'consensus.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(',')[1]).join(' '); if (got !== want) { console.log(`Error: self-run Qwen on rows Qwen wrote (${rec.trim()}): ${got}, not ${want}`); process.exitCode = 1; } } }
    // a Windows path names the same folder: on Windows the seat was never recognised, and 333 statements would have dropped out (24 Dec 2026)
    { const seat = (d) => execFileSync(process.execPath, ['--input-type=module', '-e', "import { localSeat } from './tools/checkers.mjs'; console.log(localSeat(process.argv[1]))", d], { encoding: 'utf8' }).trim();
      for (const d of ['content/open/' + name, 'content/open/' + name + '/', 'C:\\mess\\content\\open\\' + name, 'C:\\mess\\content\\open\\' + name + '\\']) if (seat(d) !== 'true') { console.log('Error: local seat not recognised: ' + d); process.exitCode = 1; }
      if (seat('C:\\mess\\' + name + '\\other') !== 'false') { console.log('Error: local seat given to another folder'); process.exitCode = 1; } }
    { const m = (c) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', "import { missingFigures } from './tools/checkers.mjs'; console.log(JSON.stringify(missingFigures(JSON.parse(process.argv[1]))))", JSON.stringify(c)], { encoding: 'utf8' }));
      for (const [object, source_quote, want] of [['give antibiotics', 'We recommend antibiotics (strong recommendation, 1C) (Table 2).', ''], ['blocks D2', 'It blocks dopamine D2 and 5-HT2A receptors, introduced in 1990.', ''], ['repeat the scan', 'Repeat the scan after one week.', '1'],
        ['a low eGFR', 'eGFR below 30 mL/min/1.73 m 2 .', '30'], ['give it for weeks', 'Give it for 6–8 weeks (1B)', '6,8'], ['clear', 'This is one of the causes.', ''], ['a raised rate', 'more than 25 breaths per minute', '25'], ['give it', 'Give 2 g once.', '2'],
        ['take it', 'Take one 5 mg tablet once a day.', 'daily,5'], ['take it daily', 'Take it once a day.', ''], ['take it', 'Infuse it over at least an hour.', '1'], ['weeks after', 'In the second or third week.', '2,3'], ['give antibiotics', 'Give them within the first hour.', '1'],
        ['transfuse', 'Transfusions about once a month.', 'monthly'], ['rest', 'Rest for half an hour.', 'half'], ['rest', 'Rest for a fortnight.', '14'], ['take it', 'Take vitamin D 800 units.', '800'], ['take it', 'Give 2000 micrograms.', '2000'], ['check SpO2', 'Check SpO 2 and vitamin D 3 .', ''], ['daily life', 'It affects daily life; its half-life varies.', ''], ['the vaccine', 'Hepatitis B 3 doses', '3']])
        if (m({ object, source_quote }).join() !== want) { console.log(`Error: missing figures in "${source_quote}": ${m({ object, source_quote })}, not ${want}`); process.exitCode = 1; } }
    rmSync(base, { recursive: true, force: true }); }
} finally { rmSync(d, { recursive: true, force: true }); }
