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
