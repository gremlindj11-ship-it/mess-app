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
  const sv = {}; vm.runInNewContext(readFileSync(join(root, 'app', 'assets', 'stories.js'), 'utf8') + '\nthis.out = STORIES;', sv); const served = sv.out;
  let n = 0;
  for (const [topic, t] of Object.entries(ctx.out)) {
    const folder = require('node:fs').readdirSync(join(root, 'content', 'open')).find(f => { try { return JSON.parse(readFileSync(join(root, 'content', 'open', f, 'story.json'), 'utf8')).topic === topic; } catch { return false; } });
    const steps = new Set(JSON.parse(readFileSync(join(root, 'content', 'open', folder, 'story.json'), 'utf8')).steps.map(s => s.h)), shown = served[topic].steps, titles = new Set(shown.map(s => s.h));
    for (const x of [...t.questions, ...t.cards]) { if (titles.has(x.story_step)) continue;
      if (!steps.has(x.story_step)) throw new Error(`${topic}: ${x.id} story_step is not a step title`);
      // The live story has no step of that name. Fine only if none of its steps uses the item's rows either.
      const mine = x.rows || x.options.find(o => o.role === 'key').rows || [], home = shown.find(s => (s.rows || []).some(r => mine.includes(r)));
      if (home) throw new Error(`${topic}: ${x.id} sits under "${x.story_step}", which the live story lacks, though "${home.h}" uses its rows`); }
    if (t.order !== 'students') throw new Error(`${topic}: order must be "students"`);
    for (const q of t.questions) { n++;
      if (q.kind === 'calculation') throw new Error(`${topic}: calculation question ${q.id} is not shown yet`);
      if (q.options.filter(o => o.role === 'key').length !== 1) throw new Error(`${topic}: ${q.id} needs exactly one key`); }
    for (const c of t.cards) { n++; if (!c.front || !c.back || !c.rows || !c.rows.length) throw new Error(`${topic}: card ${c.id} has no front, back or rows`); }
    if (/source_quote/.test(JSON.stringify(t))) throw new Error(`${topic}: items must not carry source quotes`);
  }
  // A story heading renamed without its cards takes every one of them off the site with no error (24 Dec 2026: 22 items in deep vein
  // thrombosis and urinary tract infection). So in a live topic every card and question must name a heading the story has.
  const { readdirSync, existsSync } = require('node:fs'), live = {}; vm.runInNewContext(readFileSync(join(root, 'app', 'assets', 'stories.js'), 'utf8') + '\nthis.out = STORIES;', live);
  for (const f of readdirSync(join(root, 'content', 'open'))) { const at = (x) => join(root, 'content', 'open', f, x); if (!existsSync(at('story.json'))) continue;
    const story = JSON.parse(readFileSync(at('story.json'), 'utf8')); if (!live.out[story.topic]) continue;
    const heads = new Set((story.steps || []).map(x => x.h));
    for (const [file, key] of [['cards.json', 'cards'], ['questions.json', 'questions']]) { if (!existsSync(at(file))) continue; const j = JSON.parse(readFileSync(at(file), 'utf8'));
      for (const x of Array.isArray(j) ? j : j[key] || []) if (!heads.has(x.story_step)) throw new Error(`${f}/${file}: ${x.id} sits under "${x.story_step}", which its live story has no step called. Rename it to match, or it silently leaves the site`); } }
  console.log(`Items are current: ${n} agreed items`);
} finally { rmSync(temp, { recursive: true, force: true }); }
