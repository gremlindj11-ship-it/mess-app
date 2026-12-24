import { readFileSync, existsSync } from 'node:fs';

// Who may be one of the two checkers a claim, story, question or card needs.
//
// Sofia, 15 Dec 2026 (knowledge/claude/free-ai-models.md section 7): any two independent model families from the pool below,
// neither of them the writer, each catching the planted faults in its own run. Gemini stays in the pool but is no longer required,
// so a check no longer waits on one family's quota. (Before 15 Dec: two fixed seats, gemini and qwen, with stand-ins.)
// One family fills one seat only, whatever model or route it came from (Qwen on Groq, Cloudflare or NVIDIA is still qwen).
// Readers outside the pool (nemotron and other NVIDIA trials, deepseek, cohere, claude, gpt) can hold an item by disagreeing
// where a tool says so, but never fill a seat.
// A dispute from any pool family that has read the current wording blocks the item: the tools check that beside seat().
export const POOL = ['gemini', 'qwen', 'kimi', 'glm', 'llama', 'mistral'];
export const COUNTING = POOL;
export const SEATABLE = POOL;

const clean = (readers, writers) => new Set([...readers].map(r => String(r).toLowerCase()).filter(r => POOL.includes(r) && !writers.includes(r)));

// seat(readers, writers): two readers from different pool families, e.g. { gemini: 'gemini', kimi: 'kimi' }, in pool order;
// null when fewer than two pool families (other than the writers) are among the readers.
export function seat(readers, writers = []) {
  const have = POOL.filter(f => clean(readers, writers).has(f));
  return have.length >= 2 ? { [have[0]]: have[0], [have[1]]: have[1] } : null;
}

// What is missing, for messages ("no check by ..."): empty when two families have read it.
export function emptySeats(readers, writers = []) {
  const n = clean(readers, writers).size;
  return n >= 2 ? [] : n === 1 ? ['a second checker family'] : ['two checker families'];
}

// How the gate reads in a message.
export const seatName = () => `two of ${POOL.join(', ')}`;

// blocked(failed, writers): pool readers that disputed the current wording, so the item is not agreed whoever else passed it.
export const blocked = (failed, writers = []) => [...clean(failed, writers)];

// The self-run Qwen (Qwen3.6-35B-A3B on GitHub's free runners, .github/workflows/local-check.yml). Sofia, 23 Dec 2026: it may be the second
// checker for that week's backlog only, after a spot check by the approved Qwen, and what goes live on it is read again once live
// (tools/recheck-live.mjs). tools/local-seat.json names the folders. Everywhere else its file is ignored.
const SEAT_FILE = new URL('./local-seat.json', import.meta.url);
let seatDirs = null;
export function localSeat(dir) {
  if (!seatDirs) seatDirs = new Set(existsSync(SEAT_FILE) ? JSON.parse(readFileSync(SEAT_FILE, 'utf8')).folders : []);
  return seatDirs.has(String(dir).replace(/\/+$/, '').split('/').pop());
}

// Sofia, 24 Dec 2026, after the spot check (274 facts): the self-run Qwen may count, "except missing numbers". It tends to pass a fact that
// leaves out a figure its quote gives ("at least 3 weeks", "above 25 a minute"), so on such a fact its yes counts for nothing and the
// approved Qwen has to read it. Number words count as figures on both sides ("four to six weeks" is 4 and 6).
const WORDS = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, twice: 2, twofold: 2, threefold: 3, fourfold: 4, fivefold: 5, tenfold: 10 };
// Not figures a student could miss, so taken out first: the grade of a recommendation (1C), table, figure and section numbers, years, names
// with a digit in them (COX-1, D2, IgG1, FGF23, SpO2, 1,25-dihydroxyvitamin D) and the 1.73 m2 of an eGFR. "One" counts only before a unit.
const NAMES = [/\b(tables?|figures?|figs?\.?|part|box|section)\s*\d+[a-z]?(\s*(,|and|–|-|to)\s*\d+[a-z]?\b)*/gi, /^\s*\d+(\.\d+)+\.?(?=\s+[A-Z])/, /\b[1-3]\s?[A-D](?=\s*[).,;]|$)/g, /\(\s*[A-D]\d\s*\)/g, /\b(19|20)\d\d\b(?!\s*(mg|ml|g|patients|people|cases|units)\b)/gi,
  /\b1,\s?25(?=\s*[- ]?\(?(OH|D\b|dihydroxy|vit|VD))/gi, /\/?\s*1\.73\s*m\s*[2²]?/gi, /\bm\s+2\b/g, /\b\d+-HT\s?\d?[A-Z]?\b/g, /\b(O|SpO|PaO|PaCO|CO|D|H|T|B|IL|HT|IgG|IgA|CHA|DS|COX|FGF|FEV|α|β|alpha|beta|serotonin|dopamine D|SGLT|PCO|VASc)[- ]?\d+[A-Z]?\b(\s*[-–]?\s*VASc)?/g, /(?<=\d[A-Z], )\d[A-Z]\b/g];
const UNIT = /\bone(?=[ -](hour|day|week|month|year|third|half|quarter|dose|in)\b)/g;
const figures = (t) => { let s = String(t || ''); for (const re of NAMES) s = s.replace(re, ' ');
  s = s.toLowerCase().replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d)·(?=\d)/g, '$1.');
  return new Set([...(s.match(/\d+(?:\.\d+)?/g) || []), ...(s.match(UNIT) || []).map(() => '1'), ...(s.match(/[a-z]+/g) || []).filter(w => Object.hasOwn(WORDS, w)).map(w => String(WORDS[w]))]); };
export function missingFigures(claim) {
  const said = figures(['subject', 'relation', 'object', 'population', 'exceptions', 'numbers'].map(k => claim[k] || '').join(' '));
  return [...figures(claim.source_quote)].filter(n => !said.has(n));
}
