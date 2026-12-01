// app/assets/items.js is built by tools/build-items.mjs from the agreed questions and cards: it must be current, every
// question must be in students' order with exactly one key, and every item's story_step must be a step of its topic's story.
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const vm = require('node:vm');

const root = process.cwd(), temp = mkdtempSync(join(tmpdir(), 'mess-items-')), copy = join(temp, 'items.js');
try {
  execFileSync(process.execPath, ['tools/build-items.mjs', 'content/open', copy], { cwd: root, stdio: 'ignore' });
  const actual = readFileSync(join(root, 'app', 'assets', 'items.js'), 'utf8');
  if (actual !== readFileSync(copy, 'utf8')) throw new Error('app/assets/items.js is out of date; run node tools/build-items.mjs');
  const ctx = {}; vm.runInNewContext(actual + '\nthis.out = ITEMS;', ctx);
  let n = 0;
  for (const [topic, t] of Object.entries(ctx.out)) {
    const folder = require('node:fs').readdirSync(join(root, 'content', 'open')).find(f => { try { return JSON.parse(readFileSync(join(root, 'content', 'open', f, 'story.json'), 'utf8')).topic === topic; } catch { return false; } });
    const steps = new Set(JSON.parse(readFileSync(join(root, 'content', 'open', folder, 'story.json'), 'utf8')).steps.map(s => s.h));
    for (const x of [...t.questions, ...t.cards]) if (!steps.has(x.story_step)) throw new Error(`${topic}: ${x.id} story_step is not a step title`);
    if (t.order !== 'students') throw new Error(`${topic}: order must be "students"`);
    for (const q of t.questions) { n++;
      if (q.kind === 'calculation') throw new Error(`${topic}: calculation question ${q.id} is not shown yet`);
      if (q.options.filter(o => o.role === 'key').length !== 1) throw new Error(`${topic}: ${q.id} needs exactly one key`); }
    for (const c of t.cards) { n++; if (!c.front || !c.back || !c.rows || !c.rows.length) throw new Error(`${topic}: card ${c.id} has no front, back or rows`); }
    if (/source_quote/.test(JSON.stringify(t))) throw new Error(`${topic}: items must not carry source quotes`);
  }
  console.log(`Items are current: ${n} agreed items`);
} finally { rmSync(temp, { recursive: true, force: true }); }
