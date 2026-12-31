// "UK practice not checked yet" (Sofia, 29 Dec 2026, card "Hide behind a warning"). Sofia compared 20 live treatment
// lines with UK practice and most did not match: they came from American, European or older papers. Until a line has a UK
// source or her own "yes, still current", the site shows it only behind a tap, and holds back every question and card
// that rests on it. Nothing is deleted: taking the mark off brings the line back.
//
// A fact row is "UK not checked" when all of these hold:
//   - its jurisdiction is not "UK" (tools/check-open.mjs takes that from the saved source: an NHS, GOV.UK, legislation or
//     MHRA page, or a "UK guidance recommends" line, is UK; a paper is whatever it says it is about, else "unknown");
//   - its step is one of HIDE_STEPS (what to do, to whom, and what to watch for), or content/open/uk-not-checked.csv names it (the content rules
//     thread's list of lines about treatment, timing or a first choice that sit under another step). A fact is named by
//     folder, source_id and source_at, never its row number;
//   - content/open/still-current.csv has no answer beginning "yes" for it. A row is "UK" only as check-open wrote it;
//     "GB" (a paper about people in Britain) is not UK practice.
//   A question or card can be named too, by its id: a line "<folder>,item,<id>" (its answer or a wrong option turns on
//   UK practice though none of its rows is listed).
//   A line with a reason in the list's "keep_open" column is never marked as a story line: it is a story's only emergency
//   wording, and hiding "this is an emergency" is riskier than showing it. ukHeldItems still holds its questions and cards.
// The builders write "uk": 0 where such a row shows: build-story.mjs (points, tables, flows, linking lines, the big idea,
// closing lines, guess-first and explain), build-items.mjs (questions and cards) and build-evidence.mjs (statements).
// No mark means nothing changes. The app side is app/js/uk.js.
import { readFileSync, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { objs } from './rights.mjs';

export const HIDE_STEPS = new Set(['management', 'cautions', 'monitoring', 'indications', 'interactions', 'prevention']);
const OPEN = new URL('../content/open/', import.meta.url);
const read = (f) => existsSync(new URL(f, OPEN)) ? objs(readFileSync(new URL(f, OPEN), 'utf8')) : [];
let LISTED, ANSWERS;
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
const key = (folder, r) => [folder, r.source_id, r.source_at].join('\u001f');
export const isYes = (a) => /^\s*yes\b/i.test(a || '');
// The row numbers (as in statements.csv: first row is 2) of a topic folder's rows that are not checked against UK practice.
export function ukUnchecked(dir, rows, lists = {}) {
  const folder = basename(resolve(String(dir))), listed = lists.listed || (LISTED ||= read('uk-not-checked.csv')), answers = lists.answers || (ANSWERS ||= read('still-current.csv'));
  const named = new Set(listed.filter(x => x.folder === folder && !(x.keep_open || '').trim()).map(x => key(folder, x))), keep = new Set(listed.filter(x => x.folder === folder && (x.keep_open || '').trim()).map(x => key(folder, x))), yes = answers.filter(x => x.folder === folder && isYes(x.answer));
  // Sofia's yes is for one line: where several statements share a quote address, the answer's own "line" says which.
  const line = (r) => norm([r.subject, r.relation, r.object].join(' ')), answered = (r) => yes.some(a => key(folder, a) === key(folder, r) && (!norm(a.line) || line(r).startsWith(norm(a.line).slice(0, 60)) || rows.filter(x => key(folder, x) === key(folder, r)).length === 1));
  return new Set(rows.map((r, i) => r.jurisdiction !== undefined && ((r.jurisdiction !== 'UK' && HIDE_STEPS.has(r.step)) || named.has(key(folder, r))) && !answered(r) && !keep.has(key(folder, r)) ? i + 2 : 0).filter(Boolean));
}
// Does this text mostly repeat that sentence? Words of four letters or more, endings trimmed; most of the text's words must be in the sentence.
const words = (t) => [...new Set((String(t || '').toLowerCase().match(/[a-z]{4,}/g) || []).map(w => w.replace(/(ies|es|s|ed|ing)$/, '')))];
export const repeatsRow = (text, sentence, share = 0.75) => { const w = words(text), s = new Set(words(sentence)); return w.length > 3 && w.filter(x => s.has(x)).length >= w.length * share; };
// The ids of a topic folder's questions and cards that the list names one by one.
export const ukItems = (dir, lists = {}) => { const folder = basename(resolve(String(dir))); return new Set((lists.listed || (LISTED ||= read('uk-not-checked.csv'))).filter(x => x.folder === folder && x.source_id === 'item').map(x => x.source_at)); };
// Rows kept open as story lines whose questions and cards are still held back (see keep_open above).
export const ukKeptOpen = (dir, rows, lists = {}) => { const folder = basename(resolve(String(dir))), keep = new Set((lists.listed || (LISTED ||= read('uk-not-checked.csv'))).filter(x => x.folder === folder && (x.keep_open || '').trim()).map(x => key(folder, x))); return new Set(rows.map((r, i) => keep.has(key(folder, r)) ? i + 2 : 0).filter(Boolean)); };
