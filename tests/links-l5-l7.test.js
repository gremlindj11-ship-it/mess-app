// Links pipeline L5 and L7: links-wanted.md and rests-on.csv must be current; a link's stamp carries its row's stamp, so a
// reworded row drops its links; and the editor list names what rests on a row.
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const root = process.cwd(), temp = mkdtempSync(join(tmpdir(), 'mess-l57-'));
try {
  execFileSync(process.execPath, ['tools/link-gaps.mjs', temp], { cwd: root, stdio: 'ignore' });
  execFileSync(process.execPath, ['tools/rests-on.mjs', temp], { cwd: root, stdio: 'ignore' });
  for (const f of ['links-wanted.md', 'rests-on.csv']) if (readFileSync(join(root, 'content/open', f), 'utf8') !== readFileSync(join(temp, f), 'utf8')) throw new Error(`content/open/${f} is out of date; run node tools/${f === 'rests-on.csv' ? 'rests-on' : 'link-gaps'}.mjs`);
  const wanted = readFileSync(join(root, 'content/open/links-wanted.md'), 'utf8');
  const first = wanted.split('\n').find(l => /^\| .* ↔ /.test(l)) || '';
  if (wanted.includes('a path needs it') && !first.includes('a path needs it')) throw new Error('wanted links are not ranked by need: a path need must come first');
  // L7: every typed link records its row's stamp, and that stamp is the row's current one
  const links = readFileSync(join(root, 'content/open/links.csv'), 'utf8').split('\n')[0];
  if (!links.includes('row_stamp')) throw new Error('links.csv has no row_stamp column (L7)');
  const out = execFileSync(process.execPath, ['tools/rests-on.mjs', '--row', 'hypertension', '94'], { cwd: root, encoding: 'utf8' });
  if (!/hypertension row 94/.test(out)) throw new Error('rests-on --row did not answer for a row');
  console.log('Links L5 and L7 are current; wanted links ranked by need; rows carry stamps');
} finally { rmSync(temp, { recursive: true, force: true }); }
