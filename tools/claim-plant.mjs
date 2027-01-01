// The planted wrong claim for one batch of a claims read (rule N, 29 and 30 Dec 2026: "a read with no planted fault doesn't count").
// Every batch gets one, however small: 143 lines were once agreed on batches of one row that carried none. In order:
//   1. a claim whose number is in its own quote, with that number changed. A number the quote doesn't hold (an invented patient's age)
//      is never the one changed: a reader has nothing to catch it with, and Qwen let 28 such plants through (30 Dec)
//   2. a claim from the batch set against another line's quote, which can't support it: from the batch or the rest of the folder.
//      The line picked shares the fewest words with the claim, so a neighbour that says nearly the same thing isn't used
// Returns { claim, guideline_quote } or null, and the caller refuses to read a batch that gets null.
const NUM = /(?<![A-Za-z0-9.])\d+(?:\.\d+)?(?![\d])/g;
const nums = (s) => String(s).match(NUM) || [];
const words = (s) => new Set(String(s).toLowerCase().match(/[a-z]{4,}/g) || []);
const same = (a, b) => String(a).replace(/\s+/g, ' ').trim().toLowerCase() === String(b).replace(/\s+/g, ' ').trim().toLowerCase();
// how much of the claim another quote already says: 0 none, 1 every word
export const overlap = (claim, quote) => { const c = words(claim), k = words(quote); return c.size ? [...c].filter(w => k.has(w)).length / c.size : 1; };
export const MOST = 0.3; // above this the other quote may well support the claim, so it is not a fault

// "less than 25%" made "less than 82%" would still follow from its quote, so a number after such words is left alone
const CEILING = /(?:less than|fewer than|lower than|under|below|up to|within|at most|no more than|not more than|maximum(?: of)?|[<≤])\s*$/i;
// the claim with a number its own quote holds changed, or ''
export function wrongNumber(claim, quote) {
  const t = String(claim), inQuote = new Set(nums(quote));
  for (const m of t.matchAll(NUM)) {
    const to = String(Math.round(parseFloat(m[0]) * 3 + 7)); if (!inQuote.has(m[0]) || inQuote.has(to) || CEILING.test(t.slice(0, m.index))) continue;
    return t.slice(0, m.index) + to + t.slice(m.index + m[0].length);
  }
  return '';
}

export function claimPlant(part, folder = part) {
  for (const p of part) { const claim = wrongNumber(p.claim, p.guideline_quote); if (claim) return { claim, guideline_quote: p.guideline_quote }; }
  let best = null;
  for (const a of part) for (const b of [...part, ...folder]) {
    if (same(a.guideline_quote, b.guideline_quote) || same(a.claim, b.claim)) continue;
    const o = overlap(a.claim, b.guideline_quote); if (o <= MOST && (!best || o < best.o)) best = { o, claim: a.claim, guideline_quote: b.guideline_quote };
  }
  return best && { claim: best.claim, guideline_quote: best.guideline_quote };
}
