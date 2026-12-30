// Writes app/assets/items.js: Mess-made questions and cards that two checkers who didn't write them have agreed, by topic.
//   node tools/build-items.mjs [content/open] [app/assets/items.js] [app/assets/stories.js]
// For each content/open/<topic> with a questions.json or cards.json:
// - questions come from tools/check-questions.mjs --agreed-json: agreed only, calculations left out, options in the order
//   students see (order()), so the topic gets order: "students";
// - cards come from tools/check-cards.mjs --agreed-json: agreed only;
// - a topic goes live complete: nothing is written for a topic whose story is not in app/assets/stories.js (its story
//   gate decides), so a question never shows ahead of the story and its source credits;
// - a question whose own flaw check fails is left out (all of a topic's are, if the problem is with the set); an item whose story_step is not a step title in story.json is left out;
// - the story students see can lag behind story.json (a rewrite waits for its checkers), so its steps can have other titles. An item
//   whose step isn't in the live story moves to the live step that uses most of the rows it rests on. None does: it keeps its title;
//   a question then shows in Practice only, a card nowhere, and both are named in the output (24 Dec 2026: 16 live items had lost their step this way).
// The topic name is the one in story.json (as in app/assets/stories.js). Read by app/js/steps.js.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { ukUnchecked, ukItems, ukKeptOpen } from './uk-check.mjs';
import { objs } from './rights.mjs';

const base = process.argv[2] || 'content/open', out = process.argv[3] || 'app/assets/items.js';
const run = (tool, dir) => JSON.parse(execFileSync(process.execPath, [tool, dir, '--agreed-json'], { encoding: 'utf8' }) || '[]');
const storiesFile = process.argv[4] || 'app/assets/stories.js';
const SERVED = existsSync(storiesFile) ? new Function(readFileSync(storiesFile, 'utf8') + '\n;return STORIES;')() : {}, LIVE = new Set(Object.keys(SERVED));
const rowsOf = (x) => x.rows || (x.options || []).filter(o => o.role === 'key').flatMap(o => o.rows || []);
// The item as the live story needs it: same step if that step is live, else the live step sharing most rows (the first, on a tie).
const place = (name, t, x) => {
  const steps = SERVED[name].steps || []; if (!steps.length || steps.some(s => s.h === x.story_step)) return x;
  const mine = new Set(rowsOf(x)); let best = null, top = 0;
  for (const s of steps) { const n = (s.rows || []).filter(r => mine.has(r)).length; if (n > top) { top = n; best = s.h; } }
  if (!best) { homeless.push(`${t}: ${x.id}`); return x; }
  return { ...x, story_step: best };
};
const ITEMS = {}, notes = [], waiting = [], homeless = [];
for (const t of readdirSync(base).sort()) {
  const dir = join(base, t), hasQ = existsSync(join(dir, 'questions.json')), hasC = existsSync(join(dir, 'cards.json'));
  if (!hasQ && !hasC || !existsSync(join(dir, 'story.json'))) continue;
  const story = JSON.parse(readFileSync(join(dir, 'story.json'), 'utf8')), steps = new Set((story.steps || []).map(s => s.h)), name = story.topic;
  if (!name) { console.log(`✗ ${dir}/story.json has no topic`); process.exit(1); }
  if (!LIVE.has(name)) { waiting.push(name); continue; }
  if (ITEMS[name]) { console.log(`✗ two folders give the topic "${name}"`); process.exit(1); }
  // A question with results or an ECG to read waits until the app can show them (tools/check-questions.mjs, "data" and "image").
  const keep = (x) => { if (x.data || x.image || x.checker_text) { notes.push(`${t}: ${x.id} left out, the app can't show its results or picture yet`); return false; } if (steps.has(x.story_step)) return true; notes.push(`${t}: ${x.id} left out, its story_step "${x.story_step}" is not a step title`); return false; };
  // "UK practice not checked yet" (tools/uk-check.mjs): an item resting on such a row, by its own rows or any option's, carries "uk": 0 and the app holds it back.
  const srows = existsSync(join(dir, 'statements.csv')) ? objs(readFileSync(join(dir, 'statements.csv'), 'utf8')) : [], ukx = new Set([...ukUnchecked(dir, srows), ...ukKeptOpen(dir, srows)]);
  const uki = ukItems(dir);
  const uk = (x) => [...(x.rows || []), ...(x.options || []).flatMap(o => o.rows || [])].some(r => ukx.has(Number(r))) || uki.has(x.id) ? { ...x, uk: 0 } : x;
  const questions = hasQ ? run('tools/check-questions.mjs', dir).filter(keep).map(x => uk(place(name, t, x))) : [], cards = hasC ? run('tools/check-cards.mjs', dir).filter(keep).map(x => uk(place(name, t, x))) : [];
  if (questions.length || cards.length) ITEMS[name] = { order: 'students', questions, cards };
}
const head = `/* Mess-made cards and questions, agreed items only, by topic: { "<topic>": { order: "students", questions: [...], cards: [...] } },
   each item as in content/open/<topic>/questions.json and cards.json, except that each question's options are in the order students
   see (tools/check-questions.mjs order()), not the stored key-first order. order: "students" says so; without it the app shows no questions.
   Written by tools/build-items.mjs, never by hand: an item is here only when two checkers who didn't write it agreed its current wording
   (tools/check-questions.mjs, tools/check-cards.mjs). Calculation questions are left out. Read by app/js/steps.js. */
`;
writeFileSync(out, head + 'const ITEMS = ' + JSON.stringify(ITEMS, null, 1) + ';\n');
notes.forEach(n => console.log('  ' + n));
if (homeless.length) console.log(`  no step of the live story uses their rows, so questions show in Practice only and cards nowhere: ${homeless.join(', ')}`);
if (waiting.length) console.log(`  waiting for their story to go live: ${waiting.join(', ')}`);
console.log(`✓ ${out}: ${Object.entries(ITEMS).map(([k, v]) => `${k} ${v.questions.length} questions, ${v.cards.length} cards`).join('; ') || 'no agreed items yet'}`);
