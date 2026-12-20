// tools/drug-endings.mjs: endings only as patterns across agreed class rows; off with none agreed; no spurious endings.
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const root = process.cwd(), temp = mkdtempSync(join(tmpdir(), 'mess-endings-'));
(async () => {
  try {
    execFileSync(process.execPath, ['tools/drug-endings.mjs', temp], { cwd: root, stdio: 'ignore' });
    if (readFileSync(join(root, 'content/open/drug-endings.json'), 'utf8') !== readFileSync(join(temp, 'drug-endings.json'), 'utf8')) throw new Error('content/open/drug-endings.json is out of date; run node tools/drug-endings.mjs');
    const { endings } = await import('file://' + join(root, 'tools', 'drug-endings.mjs'));
    const r = (subject, object, row) => ({ subject, object, row });
    const rows = [r('Enalapril', 'the ACE inhibitor class.', 2), r('Lisinopril', 'the ACE inhibitor class.', 3), r('Ramipril', 'the angiotensin-converting enzyme (ACE) inhibitor class.', 4),
      r('Losartan', 'the angiotensin receptor blocker (ARB) class.', 5), r('Valsartan', 'the angiotensin receptor blocker (ARB) class.', 6),
      r('Furosemide', 'the diuretic class, sometimes called water tablets.', 7), r('Indapamide', 'the diuretic class.', 8),
      r('Codeine', 'the opioid class of strong painkillers.', 9), r('Morphine', 'the opioid class of painkillers.', 10),
      r('Cetirizine', 'the antihistamine class.', 11), r('Fexofenadine', 'the antihistamine class.', 12)];
    const got = endings(rows).map(e => `${e.ending}:${e.drugs.map(d => d.row).join('+')}`);
    const want = ['-pril:2+3+4', '-sartan:5+6'];
    if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`endings gave ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`);
    if (endings(rows.slice(0, 1)).length) throw new Error('one drug made an ending');
    if (endings([...rows, r('Captopril', 'the antihypertensive class.', 13)]).some(e => e.ending === '-pril')) throw new Error('an ending shared with another class was kept');
    console.log('Drug endings: patterns only, from agreed rows; off until rows are agreed');
  } finally { rmSync(temp, { recursive: true, force: true }); }
})().catch(e => { console.error(e.message); process.exit(1); });
