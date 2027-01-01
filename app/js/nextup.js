// Mess · nextup.js · "What comes next": one shared rule for the order of practice items (flashcards, questions).
// Sofia, 14 Dec: an order that fits the student, reusable everywhere. Research: knowledge/claude/next-up-teardown.md.
// The rule, in order of weight:
//   1. Need first. Each item gets a need from 0 to 1 from the student's own record (a card FSRS thinks has most likely
//      slipped; a question missed last time), times an exam weight (1 for everything until Mess has a checked list of
//      how often things come up: nothing is guessed here).
//   2. Never the same topic twice running while anything else is left (interleaving: mixing helps most between things
//      that are easy to mix up; Brunmair and Richter 2019).
//   3. Look-alikes side by side: if a topic linked to the one just seen is near the top, it comes next.
// It only ever changes the ORDER. What is due, and when, stays with FSRS; nothing is dropped or hidden.
// Pure and repeatable: same items and record in, same order out. Returns [{ item, why, with }], why being
// '' or 'missed' | 'slipping' | 'new' | 'pair' (with = the topic it pairs with), so a screen can show the reason
// ('new' is not shown: a fresh deck would say it on every card).
const NEXT_WINDOW = 60, NEXT_PAIR_LOOK = 6, NEXT_PAIR_KEEP = .75;
function nextUp(list, o) {
  o = o || {}; const need = o.need || (() => .5), topic = o.topic || (() => ''), rel = o.rel || (() => false), weight = o.weight || (() => 1);
  const rows = list.map((item, i) => { const v = need(item), n = v && typeof v === 'object' ? v : { n: v }, x = Number(n.n); return { item, i, s: Math.max(0, Math.min(1, isFinite(x) ? x : .5)) * Math.max(0, Number(weight(item)) || 0), why: n.why || '', t: topic(item) || '' }; }).sort((a, b) => b.s - a.s || a.i - b.i);
  const head = rows.slice(0, NEXT_WINDOW), tail = rows.slice(NEXT_WINDOW), out = []; let last = o.last || '';
  while (head.length) {
    let k = head.findIndex(r => !last || !r.t || r.t !== last); if (k < 0) k = 0;
    let pair = false; if (last) { const j = head.slice(0, NEXT_PAIR_LOOK).findIndex(r => r.t && r.t !== last && rel(last, r.t) && r.s >= head[k].s * NEXT_PAIR_KEEP); if (j >= 0) { k = j; pair = true; } }
    const r = head.splice(k, 1)[0]; out.push({ item: r.item, why: pair ? 'pair' : r.why, with: pair ? last : '' }); last = r.t;
    if (tail.length) head.push(tail.shift());
  }
  return out;
}
// Two topics are look-alikes when either lists the other as related (TOPICS: rel).
function nextRel(a, b) { if (typeof TOPICS === 'undefined' || !a || !b) return false; const A = TOPICS.get(a), B = TOPICS.get(b); return !!((A && (A.rel || []).includes(b)) || (B && (B.rel || []).includes(a))); }
// The small "why this one" label. Nothing for an ordinary item.
function nextWhy(w) { const t = !w || !w.why ? '' : w.why === 'missed' ? 'Missed last time' : w.why === 'guess' ? 'A guess last time' : w.why === 'slipping' ? 'Most likely to have slipped' : w.why === 'pair' && w.with ? 'Pairs with ' + w.with : ''; return t ? `<span class="whyc" title="Why this one is next">${esc(t)}</span>` : ''; }
