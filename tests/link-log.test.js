// content/open/link-log.csv and link-targets-missing.md (tools/link-log.mjs) must match the agreed rows in evidence.js:
// rebuild them in a temp folder and compare, so the log is re-run whenever a topic's rows are agreed.
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const root = process.cwd(), temp = mkdtempSync(join(tmpdir(), 'mess-links-'));
try {
  execFileSync(process.execPath, ['tools/link-log.mjs', temp], { cwd: root, stdio: 'ignore' });
  for (const f of ['link-log.csv', 'link-targets-missing.md'])
    if (readFileSync(join(root, 'content', 'open', f), 'utf8') !== readFileSync(join(temp, f), 'utf8')) throw new Error(`content/open/${f} is out of date; run node tools/link-log.mjs`);
  const lines = readFileSync(join(root, 'content', 'open', 'link-log.csv'), 'utf8').trim().split('\n');
  if (lines.length < 2) throw new Error('the link log is empty');
  console.log(`Link log is current: ${lines.length - 1} links`);
} finally { rmSync(temp, { recursive: true, force: true }); }
