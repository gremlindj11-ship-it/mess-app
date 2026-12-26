// Every story, question set, card set and fact list in the app must sit under a name Topics lists. Under any other name
// nobody can reach it: on 22 Dec 2026 the finished "Type 2 diabetes" story showed as "being written", because the topic
// is listed as "Diabetes type 2". An alias is not enough: the app looks stories up by the listed name.
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const load = (f, name) => { const c = {}; vm.runInNewContext(readFileSync(join('app', 'assets', f), 'utf8') + `;this.out = ${name}`, c); return c.out; };
const names = new Set(load('topics.js', 'TOPIC_RAW').split('\n').filter(l => l.includes('|')).map(l => l.split('|')[0].trim()));
// "Drug classes" is not a topic on purpose: those facts only feed the drug-name endings (tools/drug-endings.mjs).
const notTopics = new Set(['Drug classes']);
// The names that are not listed, for one file's keys. Kept apart so the check itself can be tried on a wrong name.
const strays = (o) => Object.keys(o).filter(k => !names.has(k) && !notTopics.has(k));

const bad = [];
if (names.size < 100) bad.push(`only ${names.size} topic names read from topics.js: the check is not reading the list`);
if (strays({ 'Type 2 diabetes': 1, 'Diabetes type 2': 1 }).join() !== 'Type 2 diabetes') bad.push('the check does not catch an alias used as a key');
for (const [f, name] of [['stories.js', 'STORIES'], ['items.js', 'ITEMS'], ['evidence.js', 'EVIDENCE']]) {
  if (!existsSync(join('app', 'assets', f))) continue;
  const o = load(f, name); if (!Object.keys(o).length) bad.push(`${f} has no topics`);
  for (const k of strays(o)) bad.push(`${f} has "${k}", which is not a topic name in topics.js, so no student can open it`);
}
if (bad.length) { console.error('✗ ' + bad.join('\n✗ ')); process.exit(1); }
console.log(`Every story, item and fact list sits under one of the ${names.size} listed topic names`);
