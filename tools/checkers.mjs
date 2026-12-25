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
  return seatDirs.has(String(dir).replace(/[\\/]+$/, '').split(/[\\/]/).pop());
}

// Sofia, 24 Dec 2026, after the spot check (274 facts): the self-run Qwen may count, "except missing numbers". It tends to pass a fact that
// leaves out a figure its quote gives ("at least 3 weeks", "above 25 a minute"), so on such a fact its yes counts for nothing and the
// approved Qwen has to read it. Number words count as figures on both sides ("four to six weeks" is 4 and 6).
const WORDS = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, twice: 2, double: 2, doubled: 2, twofold: 2, threefold: 3, fourfold: 4, fivefold: 5, tenfold: 10, fortnight: 14 };
const ORDINAL = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 };
const DOSE = '(?:mg|mcg|micrograms?|milligrams?|g|grams?|ml|millilitres?|litres?|units?|iu|kcal|mmol|doses?|tablets?|capsules?|puffs?|patients|people|cases)', TIME = '(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?|decades?)';
// Not figures a student could miss, so taken out first: the grade of a recommendation (1C), table, figure and section numbers, years, names
// with a digit in them (COX-1, D2, IgG1, FGF23, SpO2, 1,25-dihydroxyvitamin D) and the 1.73 m2 of an eGFR. A number before a unit always stays.
const NAMES = [/\b(tables?|figures?|figs?\.?|part|box|section)\s*\d+[a-z]?(\s*(,|and|–|-|to)\s*\d+[a-z]?\b)*/gi, new RegExp(`^\\s*\\d+(\\.\\d+)+\\.?(?=\\s+[A-Z])(?!\\s+${DOSE}\\b)`, 'i'), /\b[1-3]\s?[A-D](?=\s*[).,;]|$)/g, /\(\s*[A-D]\d\s*\)/g, new RegExp(`\\b(19|20)\\d\\d\\b(?!\\s*${DOSE}\\b)`, 'gi'),
  /\b1,\s?25(?=\s*[- ]?\(?(OH|D\b|dihydroxy|vit|VD))/gi, /\/?\s*1\.73\s*m\s*[2²]?/gi, /\bm\s+2\b/g, /\b\d+-HT\s?\d?[A-Z]?\b/g, new RegExp(`\\b(O|SpO|PaO|PaCO|CO|D|H|T|B|IL|HT|IgG|IgA|CHA|DS|COX|FGF|FEV|α|β|alpha|beta|serotonin|SGLT|PCO|VASc)-?\\d+[A-Z]?\\b(?!\\s*${DOSE}\\b)(\\s*[-–]?\\s*VASc)?`, 'g'),
  new RegExp(`\\b(?:(?:Sp|Pa|PaC|C|PC)?O|(?:vitamin|dopamine) D|vitamin [BK]) [1-3]\\b(?!\\s*${DOSE}\\b)`, 'g'), /(?<=\d[A-Z], )\d[A-Z]\b/g];
// How often and how much, in words: "once a day", "daily" and "/day" are one thing; "an hour", "one hour" and "the first hour" are 1.
const OFTEN = { day: 'daily', week: 'weekly', month: 'monthly', year: 'yearly' };
function figures(t) { let s = String(t || ''); for (const re of NAMES) s = s.replace(re, ' ');
  s = s.toLowerCase().replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d)·(?=\d)/g, '$1.').replace(/\b(daily|every ?day|day-to-day) (life|lives|living|activit\w+|routine|function\w*|tasks?)\b/g, ' ').replace(/\bhalf-?\s?li(fe|ves)\b/g, ' ');
  const out = new Set(); const take = (re, f) => { s = s.replace(re, (...m) => { const v = f(...m); if (v !== null) { out.add(String(v)); return ' '; } return m[0]; }); };
  take(/\b(?:daily|every ?day|each day|per day|once a day|nightly|every night)\b|\/\s?day\b/g, () => 'daily'); take(/\b(?:every|each|per|once an?) (week|month|year)\b|\/\s?(week|month|year)\b/g, (m, a, b) => OFTEN[a || b]); take(/\b(weekly|monthly|yearly|annually)\b/g, (m, a) => a === 'annually' ? 'yearly' : a);
  s = s.replace(new RegExp(`\\b(twice|times|${DOSE}) an? (day|week|month|year)\\b`, 'g'), (m, a, b) => { out.add(OFTEN[b]); return a; });
  take(/\bhalf an? (hour|day|year)\b|\bhalf-hour\b/g, () => 'half');
  s = s.replace(new RegExp(`\\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)(?=(?: (?:or|to|and) \\w+)? (?:${TIME}|doses?|trimester)\\b)`, 'g'), (m) => { out.add(String(ORDINAL[m])); return ' '; });
  take(new RegExp(`\\b(?:an?|one)[ -](?:single )?(?:${TIME}|doses?|tablets?|capsules?|third|quarter|half|in)\\b`, 'g'), (m) => /third/.test(m) ? 'third' : /quarter/.test(m) ? 'quarter' : /half/.test(m) ? 'half' : /^an? in$/.test(m) ? null : 1);
  take(/\b(half|halves|halved)\b/g, () => 'half'); take(/\bthirds?\b(?= of| \(|-)|(?<=two[ -])thirds\b/g, () => 'third'); take(/\bquarters?\b(?= of)|(?<=three[ -])quarters\b/g, () => 'quarter');
  for (const n of s.match(/\d+(?:\.\d+)?/g) || []) out.add(n); for (const w of s.match(/[a-z]+/g) || []) if (Object.hasOwn(WORDS, w)) out.add(String(WORDS[w])); return out; }
export function missingFigures(claim) {
  const said = figures(['subject', 'relation', 'object', 'population', 'exceptions', 'numbers'].map(k => claim[k] || '').join(' '));
  return [...figures(claim.source_quote)].filter(n => !said.has(n));
}
// The family a reader's file belongs to: the self-run Qwen is Qwen, so the two are never a pair, and neither counts for a row Qwen wrote.
export const familyOf = (name) => String(name).toLowerCase().replace(/^local-/, '');
// Does the self-run reader's verdict count on this row? One rule for consensus.mjs and build-evidence.mjs. `readByOwn`: the approved
// checker of the same family has a full verdict on the row as it stands, which then is the one that counts.
export function localCounts(dir, claim, verdict, readByOwn) {
  if (!localSeat(dir) || readByOwn) return { counts: false };
  return verdict === 'confirmed' && missingFigures(claim).length ? { counts: false, short: true } : { counts: true };
}
