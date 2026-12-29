// A checker's verdict never counts for rows it wrote: the folder's main writer for every row, and a "Rows rewritten by"
// line for its rows (found on #257 by CodeRabbit Verify: a planted Claude verdict made a Claude-written row agreed).
const { spawnSync } = require('node:child_process');
const { mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync } = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const src = 'content/open/acute-coronary-syndrome', tmp = path.join(mkdtempSync(path.join(os.tmpdir(), 'mess-cons-')), 'acute-coronary-syndrome');
cpSync(src, tmp, { recursive: true });
// only Qwen plus the planted verdicts, so whatever Gemini says later can't change what this test sees
rmSync(path.join(tmp, 'factcheck.gemini.csv'), { force: true });
// planted verdicts (and a second, adjacent attribution line, which must not merge into Claude's): Claude confirms row 26 (Claude wrote rows 24-43) and row 3 (GPT wrote it); a GPT verdict on row 3 must not count either
const qwen = readFileSync(path.join(tmp, 'factcheck.qwen.csv'), 'utf8').split('\n'), head = qwen[0], pick = (n) => qwen.find(l => l.startsWith(`${n},`) || l.startsWith(`"${n}",`));
if (!pick(26) || !pick(3)) throw new Error('fixture: qwen has no rows 3 and 26');
writeFileSync(path.join(tmp, 'factcheck.claude.csv'), [head, pick(26), pick(3)].join('\n') + '\n');
writeFileSync(path.join(tmp, 'extraction-record.md'), readFileSync(path.join(tmp, 'extraction-record.md'), 'utf8').replace(/(Rows rewritten by Claude[^\n]*)/, '$1\nRows rewritten by Gemini: 2-5'));
writeFileSync(path.join(tmp, 'factcheck.gpt.csv'), [head, pick(3)].join('\n') + '\n');
writeFileSync(path.join(tmp, 'factcheck.gemini.csv'), [head, pick(3)].join('\n') + '\n');
const r = spawnSync(process.execPath, ['tools/consensus.mjs', tmp], { encoding: 'utf8' }), out = r.stdout + r.stderr;
const row = (n) => readFileSync(path.join(tmp, 'consensus.csv'), 'utf8').split('\n').find(l => l.startsWith(`${n},`)) || '';
if (/claude/.test(row(26))) throw new Error('a Claude verdict counted on a row Claude wrote:\n' + row(26) + '\n' + out);
if (/gemini/.test(row(3))) throw new Error('Gemini rewrote row 3 (its own attribution line), so its verdict should not count:\n' + row(3));
if (/gpt/.test(row(3))) throw new Error('a GPT verdict counted in a folder GPT wrote:\n' + row(3));
if (/claude/.test(row(3)) === false) throw new Error('Claude did not write row 3, so its verdict should count there:\n' + row(3));
if (!/row 26: claude wrote it/.test(out)) throw new Error('the set-aside verdict was not reported:\n' + out);
// every model on the "Writer:" line is a writer: with "Writer: Mistral and Claude", Claude's verdict counts nowhere, not even on row 3
writeFileSync(path.join(tmp, 'extraction-record.md'), readFileSync(path.join(tmp, 'extraction-record.md'), 'utf8').replace(/^[ \t]*\**writers?\b[^\n]*/im, 'Writer: Mistral and Claude, 7 Dec 2026.'));
const r2 = spawnSync(process.execPath, ['tools/consensus.mjs', tmp], { encoding: 'utf8' });
if (/claude/.test(row(3))) throw new Error('"Writer: Mistral and Claude" did not set Claude aside as a writer:\n' + row(3) + '\n' + r2.stdout);
// every "Writer:" line counts ("Writer: Qwen" then "Writer: Claude"), and ChatGPT is GPT
const setWriter = (line) => writeFileSync(path.join(tmp, 'extraction-record.md'), readFileSync(path.join(tmp, 'extraction-record.md'), 'utf8').replace(/^[ \t]*\**writers?\b[^\n]*/im, line));
setWriter('Writer: Qwen, 7 Dec 2026.\nWriter: Claude, 7 Dec 2026.'); spawnSync(process.execPath, ['tools/consensus.mjs', tmp], { encoding: 'utf8' });
if (/claude/.test(row(3))) throw new Error('a second "Writer:" line (Claude) was not read:\n' + row(3));
setWriter('Writer: ChatGPT, 7 Dec 2026.'); writeFileSync(path.join(tmp, 'extraction-record.md'), readFileSync(path.join(tmp, 'extraction-record.md'), 'utf8').replace(/^Writer: Claude[^\n]*\n?/m, ''));
spawnSync(process.execPath, ['tools/consensus.mjs', tmp], { encoding: 'utf8' });
if (/gpt/.test(row(3))) throw new Error('"Writer: ChatGPT" did not set GPT aside:\n' + row(3));
console.log('consensus writer rule passed: writers never count on their own rows');
