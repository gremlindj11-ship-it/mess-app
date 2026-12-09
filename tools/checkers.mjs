// Who may be one of the two checkers a claim or a story needs (Sofia, 7 Dec 2026).
//
// Two seats, one per counting checker: gemini and qwen. Each seat is filled by its own checker when it has read the row, else
// by a stand-in for that seat: Mistral for either seat, Llama for Qwen's seat only (Groq's free Qwen runs out at 200k tokens a day).
// A stand-in only ever fills an empty seat, so it is never a third checker, and one reader never fills both seats.
// The writer can't fill a seat. Every reader still has to catch the planted faults in its run, exactly like gemini and qwen.
// Gemini's seat is the gemini file whatever Gemini model wrote it (Flash, Pro, or Flash-Lite once Flash's free quota is out).
export const COUNTING = ['gemini', 'qwen'];
export const STAND_INS = { gemini: ['mistral'], qwen: ['llama', 'mistral'] };
export const SEATABLE = [...new Set([...COUNTING, ...Object.values(STAND_INS).flat()])];

// The readers that can fill each seat, own checker first.
const candidates = (seat) => [seat, ...(STAND_INS[seat] || [])];

// seat(readers, writers): the readers who fill the two seats, e.g. { gemini: 'gemini', qwen: 'llama' }, own checkers first;
// null when the readers can't fill both. readers and writers are lists of names.
export function seat(readers, writers = []) {
  const have = new Set([...readers].map(r => String(r).toLowerCase()).filter(r => !writers.includes(r)));
  const out = {};
  const fill = (i, used) => {
    if (i === COUNTING.length) return true;
    const s = COUNTING[i];
    for (const c of candidates(s)) if (have.has(c) && !used.has(c)) { out[s] = c; used.add(c); if (fill(i + 1, used)) return true; used.delete(c); delete out[s]; }
    return false;
  };
  return fill(0, new Set()) ? out : null;
}

// The seats no reader can fill, for messages ("no check by qwen").
export function emptySeats(readers, writers = []) {
  const have = new Set([...readers].map(r => String(r).toLowerCase()).filter(r => !writers.includes(r)));
  return COUNTING.filter(s => !candidates(s).some(c => have.has(c)));
}

// How a seat reads in a message: "qwen (or llama or mistral standing in)".
export const seatName = (s) => STAND_INS[s] && STAND_INS[s].length ? `${s} (or ${STAND_INS[s].join(' or ')} standing in)` : s;
