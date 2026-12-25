// Dispute lessons (content pipeline v3, improvement 1): what the checkers keep catching, so the writer reads it before each batch
// and writes it right the first time. Mines every dispute ever saved in content/open/*/{factcheck,storycheck,qcheck,ccheck}.*.csv
// (from git history, so fixed ones still teach), groups them by the check that failed, and writes content/open/dispute-lessons.md:
// the rules learned by hand at the top, then each failing check with its count and recent examples of the checker's own note.
//   node tools/dispute-lessons.mjs            write content/open/dispute-lessons.md (needs the repo's git history)
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const COLS = {
  factcheck: ['row', 'verdict', 'population', 'trigger', 'action', 'strength', 'numbers', 'alternatives', 'exceptions', 'safety', 'notes', 'stamp'],
  storycheck: ['row', 'verdict', 'strength', 'numbers', 'nothing_added', 'not_misleading', 'notes', 'text'],
  qcheck: ['id', 'stamp', 'verdict', 'blind_answer', 'key_right', 'wrong_options_wrong', 'one_best_answer', 'no_flaws', 'right_level', 'feedback_right', 'blind', 'notes', 'quotes'],
  ccheck: ['id', 'stamp', 'verdict', 'blind_answer', 'answer_right', 'one_answer', 'stands_alone', 'one_idea', 'worth_knowing', 'blind', 'notes', 'quotes'],
};
const WHAT = { factcheck: 'Statements (claim against its quote)', storycheck: 'Stories (Mess\'s own wording against its rows)', qcheck: 'Practice questions', ccheck: 'Flashcards' };
const MEANS = {
  population: 'the people or condition is not named, or differs from the quote', trigger: 'the condition for acting differs', action: 'the thing to do differs', strength: 'a should/may/must or "usually/often" changed strength',
  numbers: 'a number, unit or threshold differs or is attached to the wrong thing', alternatives: 'a list was nested, merged or cut', exceptions: 'an exception in the quote was dropped', safety: 'a safety point was lost',
  nothing_added: 'the line adds a cause, order, label or fact its rows do not state', not_misleading: 'what was left out would change what a student does',
  blind_answer: 'the front or stem does not lead to the keyed answer on its own', key_right: 'the keyed answer is not what the quotes say', wrong_options_wrong: 'a "wrong" option is also right', one_best_answer: 'more than one option is defensible',
  no_flaws: 'an item-writing flaw (cue, absolute words, longest answer)', right_level: 'wrong level for a final-year student', feedback_right: 'the feedback says more or less than the quotes', answer_right: 'the back says more, less or other than the quotes',
  one_answer: 'more than one answer fits the front', stands_alone: 'the front does not name the condition or situation', one_idea: 'a list or several facts on one card', worth_knowing: 'trivia',
};
// Lessons learned by hand from earlier rounds (project notes, 7-11 Dec 2026): the patterns behind the counts below.
const BY_HAND = [
  'Write big ideas and remember lines as near-quotes of their rows. A linking line (bridge) says what the last step leaves open and why this one follows, not a fact again; its readers see the points of both steps. Readers dispute any added cause ("trapped bile causes..."), order ("tests look for X first"), label ("the classic sign") or hedge change ("may include" or "most common" turned into "often" or "usually").',
  'Keep figures word-exact: "5%", not "about 5%"; "12 hours", "48 hours" as the quote says; keep every qualifier and list every item the quote lists; keep "or" and "and" as the quote has them.',
  'Name the population in every statement and card front: the condition or group, as the quote names it (add the source heading with bN.h+ when the sentence itself does not).',
  'Cards: one fact per card, the condition named on the front, no list cards, no yes/no fronts.',
  'A table must rest on unheld rows only (a table on a held row is dropped silently), and "tell apart" needs a rule line.',
  'Short versions keep the claim\'s strength words (should, not, may) and every number; over 190 characters a claim needs a short.',
];
const csv1 = (line) => { const out = []; let f = '', q = false; for (let i = 0; i < line.length; i++) { const c = line[i]; if (q) { if (c === '"' && line[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
// One dispute from one added CSV line: which checks said no, and the note
export function parse(kind, line, file = '') {
  const cols = COLS[kind], v = csv1(line); if (v.length < cols.length - 1) return null;
  const o = Object.fromEntries(cols.map((c, i) => [c, (v[i] || '').trim()])), verdict = o.verdict.toLowerCase();
  if (!/^(disputed|failed)$/.test(verdict)) return null;
  const failed = cols.filter(c => MEANS[c] && /^no/i.test(o[c]));
  return { kind, failed: failed.length ? failed : ['other'], notes: o.notes, file };
}
export function mine() {
  const log = execFileSync('git', ['log', '-p', '--no-color', '--format=@@commit %cs', '--', 'content/open/*/factcheck.*.csv', 'content/open/*/storycheck.*.csv', 'content/open/*/qcheck.*.csv', 'content/open/*/ccheck.*.csv'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 30 });
  const out = [], seen = new Set(); let file = '', kind = '', date = '';
  for (const l of log.split('\n')) {
    if (l.startsWith('@@commit ')) { date = l.slice(9); continue; }
    const m = /^\+\+\+ b\/content\/open\/([^/]+)\/(factcheck|storycheck|qcheck|ccheck)\.([a-z0-9-]+)\.csv$/.exec(l); if (m) { file = `${m[1]} (${m[3]})`; kind = m[2]; continue; }
    if (!kind || !l.startsWith('+') || l.startsWith('+++')) continue;
    const d = parse(kind, l.slice(1), file); if (!d || !d.notes) continue; const k = kind + '|' + d.notes; if (seen.has(k)) continue; seen.add(k); out.push({ ...d, date });
  }
  return out;
}
export function render(ds) {
  const L = ['# Dispute lessons', '', `What the checkers keep catching. Read before writing a batch. Made by \`node tools/dispute-lessons.mjs\` from ${ds.length} saved disputes; the examples are the checkers' own notes, newest first.`, '', '## Rules learned so far', '', ...BY_HAND.map(b => '- ' + b), ''];
  for (const kind of Object.keys(COLS)) {
    const mine = ds.filter(d => d.kind === kind); if (!mine.length) continue; L.push(`## ${WHAT[kind]}: ${mine.length} disputes`, '');
    const by = {}; for (const d of mine) for (const f of d.failed) (by[f] ||= []).push(d);
    for (const [f, list] of Object.entries(by).sort((a, b) => b[1].length - a[1].length)) {
      L.push(`### ${f} (${list.length}): ${MEANS[f] || 'no single check named'}`, '');
      for (const d of [...list].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)) L.push(`- ${d.file}, ${d.date}: ${d.notes.replace(/\s+/g, ' ').slice(0, 260)}`);
      L.push('');
    }
  }
  return L.join('\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ds = mine(), f = join(ROOT, 'content', 'open', 'dispute-lessons.md'); writeFileSync(f, render(ds));
  console.log(`✓ ${f}: ${ds.length} disputes (${Object.keys(COLS).map(k => k + ' ' + ds.filter(d => d.kind === k).length).join(', ')})`);
}
