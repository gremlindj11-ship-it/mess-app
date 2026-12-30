// Mess · home/lhgrid.js · The laptop Home's grid: 6 columns by 5 rows, one screen, never a scroll.
// No page code in here, so tests/lh-grid.test.js can run it alone. Loaded only when a computer opens Home.
// A layout is a list of { k, x, y, w, h }. Moving a box or making it bigger makes its neighbours give way, in this order: they take the
// biggest strip left beside it, they move to a gap nearby, they shrink a step at a time, everything is packed again. If none of that
// works the change is refused (null), and the page says so.
const LH_C = 6, LH_R = 5;
// What each box may be: name, first size, and every size it is good at, looked at one by one (25 Dec, "only have the ones available for each
// thing that actually work"). A size that is not here can't be asked for, dragged to, or reached when boxes make room or stretch.
// A key that is not here is not a box.
const LH_BOX = {
  next: ['Right now', '4x3', '2x1 3x1 4x1 5x1 6x1 2x2 3x2 4x2 5x2 6x2 2x3 3x3 4x3 5x3 2x4 4x4 4x5'],
  carry: ['Carry on', '4x2', '2x1 3x1 4x1 5x1 6x1 2x2 3x2 4x2 5x2 6x2 2x3 3x3 4x3 5x3'],
  day: ['Your day', '2x5', '2x1 4x1 5x1 6x1 2x2 3x2 4x2 5x2 6x2 2x3 3x3 4x3 5x3 6x3 2x4 3x4 4x4 2x5 3x5 4x5'],
  stats: ['How it’s going', '4x2', '2x1 4x1 5x1 2x2 3x2 4x2 5x2 6x2 2x3'],
  todo: ['To do', '2x2', '2x1 3x1 4x1 2x2 3x2 4x2 2x3 3x3 2x4 2x5'],
  cards: ['Flashcards', '2x2', '1x1 2x1 3x1 4x1 2x2 3x2 4x2 2x3 3x3'],
  weak: ['Practise your lowest', '2x3', '2x1 3x1 2x2 3x2 4x2 2x3 3x3'],
  wrong: ['Try again', '2x2', '2x1 3x1 2x2 3x2 4x2 2x3 3x3'],
  exam: ['Exam countdown', '2x1', '1x1 2x1 2x2'],
  case: ['Placement', '2x3', '2x1 3x1 4x1 2x2 3x2 4x2 2x3'],
  station: ['OSCE station', '2x2', '2x1 3x1 2x2'],
  week: ['Week ahead', '4x2', '2x1 3x1 4x1 5x1 6x1 2x2 3x2 4x2 5x2 6x2 2x3'],
  rem: ['Memory aid', '2x1', '2x1 3x1'],
  desk: ['Focus', '2x2', '1x1 2x1 2x2 3x2 2x3 3x3 3x4 4x4'],
  short: ['Shortcuts', '2x1', '2x1 3x1 4x1 5x1 6x1 2x2 3x2'],
  games: ['Games', '3x2', '2x2 3x2 4x2'],
  note: ['Jot', '2x2', '2x1 3x1 4x1 2x2 3x2 4x2 2x3 3x3 2x4'],
  sum: ['Prescribing sum', '2x2', '2x1 4x1 2x2 3x2 4x2'],
  paper: ['Timed paper', '2x2', '2x1 3x1 2x2'],
  areas: ['Your areas', '2x3', '2x1 2x2 3x2 4x2 2x3 3x3'],
  signs: ['Sign-offs', '2x2', '2x1 4x1 2x2 3x2 2x3'],
  streak: ['Days you studied', '2x1', '2x1 3x1'],
  calc: ['Calculators', '2x2', '2x1 3x1 4x1 2x2 3x2 4x2 2x3 3x3 4x3 2x4'],
  mail: ['Email', '2x1', '2x1 3x1']
};
const LH_PRE = {
  day: 'next,0,0,4,3 stats,0,3,4,2 day,4,0,2,5', exams: 'exam,0,0,2,1 streak,2,0,2,1 next,0,1,4,2 stats,0,3,4,2 day,4,0,2,5',
  placement: 'next,0,0,4,2 case,0,2,2,3 station,2,2,2,2 short,2,4,2,1 day,4,0,2,5', revise: 'cards,0,0,2,3 weak,2,0,2,3 wrong,0,3,2,2 rem,2,3,2,1 streak,2,4,2,1 day,4,0,2,5',
  rx: 'sum,0,0,4,2 calc,0,2,2,3 paper,2,2,2,2 exam,2,4,2,1 day,4,0,2,5'
};
// A box's sizes as [w, h], smallest first, with its first size and the least and most it can be each way.
const LH_LIMS = {};
function lhLim(k) {
  if (LH_LIMS[k]) return LH_LIMS[k]; const [, first, all] = LH_BOX[k], z = all.split(' ').map(t => t.split('x').map(Number)).sort((a, b) => a[0] * a[1] - b[0] * b[1]), W = z.map(a => a[0]), H = z.map(a => a[1]), [w, h] = first.split('x').map(Number);
  return LH_LIMS[k] = { w, h, z, minW: Math.min(...W), minH: Math.min(...H), maxW: Math.max(...W), maxH: Math.max(...H) };
}
const lhHas = (L, w, h) => L.z.some(z => z[0] === w && z[1] === h);
// The size of its own nearest to the one asked for. `from` is what it was: a box pulled bigger or smaller goes that way, not back.
function lhNear(L, w, h, from) {
  let best = null, least = Infinity; for (const [a, b] of L.z) { let s = Math.abs(a - w) + Math.abs(b - h) + Math.abs(a * b - w * h) * .01; if (from && a === from.w && b === from.h && (w !== a || h !== b)) s += 1.5; if (s < least) { least = s; best = [a, b]; } } return best;
}
const lhHit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const lhIn = (i) => i.x >= 0 && i.y >= 0 && i.x + i.w <= LH_C && i.y + i.h <= LH_R;
const lhArea = (i) => i.w * i.h, lhCopy = (l) => l.map(i => ({ ...i }));
const lhFree = (i, l) => lhIn(i) && !l.some(o => o.k !== i.k && lhHit(i, o));

// Saved as one short text ("next,0,0,4,3 day,4,0,2,5"). A backup can hold anything, so it is read strictly: a name that is no box, a size
// a box can't have, two in one place or off the grid, and the whole text is refused (null). The caller falls back to LH_PRE.day.
const lhWrite = (l) => l.map(i => [i.k, i.x, i.y, i.w, i.h].join()).join(' ');
function lhRead(text) {
  if (typeof text !== 'string' || !text || text.length > 600) return null;
  const out = [];
  for (const part of text.split(' ')) {
    const m = /^([a-z]{1,10}),(\d),(\d),(\d),(\d)$/.exec(part); if (!m || !Object.prototype.hasOwnProperty.call(LH_BOX, m[1]) || out.some(o => o.k === m[1])) return null;
    const i = { k: m[1], x: +m[2], y: +m[3], w: +m[4], h: +m[5] }, L = lhLim(i.k);
    if (!lhHas(L, i.w, i.h) || !lhFree(i, out)) return null;
    out.push(i);
  }
  return out;
}

// What is left of `o` beside `m`: the four strips around it.
const lhStrips = (o, m) => !lhHit(o, m) ? [o] : [{ ...o, w: m.x - o.x }, { ...o, x: m.x + m.w, w: o.x + o.w - m.x - m.w }, { ...o, h: m.y - o.y }, { ...o, y: m.y + m.h, h: o.y + o.h - m.y - m.h }].filter(s => s.w > 0 && s.h > 0);
// The biggest size box `o` may take inside the space `s`, as near as it can be to where it was.
function lhClip(s, L, o) {
  const t = L.z.filter(z => z[0] <= s.w && z[1] <= s.h).pop(); if (!t) return null; const [w, h] = t;
  return { k: o.k, w, h, x: Math.max(s.x, Math.min(s.x + s.w - w, o.x)), y: Math.max(s.y, Math.min(s.y + s.h - h, o.y)) };
}
// The free place and size for `o` that is nearest to how it was, never bigger than it was.
function lhSpot(o, L, l) {
  let best = null, least = Infinity;
  for (const [w, h] of L.z) if (w <= o.w && h <= o.h || w * h === L.z[0][0] * L.z[0][1]) for (let x = 0; x + w <= LH_C; x++) for (let y = 0; y + h <= LH_R; y++) {
    const i = { k: o.k, x, y, w, h }, s = (lhArea(o) - w * h) * 3 + Math.abs(x - o.x) + Math.abs(y - o.y); if (s < least && lhFree(i, l)) { least = s; best = i; }
  }
  return best;
}
// Everything again at its smallest, for when there is no easier way. Three orders are tried.
function lhPack(l, m, lim) {
  const size = (i) => lim(i.k).z[0][0] * lim(i.k).z[0][1];
  for (const by of [(a, b) => size(b) - size(a), (a, b) => a.y - b.y || a.x - b.x, (a, b) => lim(b.k).minW - lim(a.k).minW || lim(b.k).minH - lim(a.k).minH]) {
    const out = m ? [{ ...m }] : []; let ok = true;
    for (const o of l.filter(o => !m || o.k !== m.k).sort(by)) { const L = lim(o.k), s = lhSpot({ ...o, w: L.z[0][0], h: L.z[0][1] }, L, out); if (!s) { ok = false; break; } out.push(s); }
    if (ok) return out;
  }
  return null;
}
// Boxes grow over empty cells, each to a size of its own, the one that gains most first. `keep` is the box the student just sized: it stays as they left it.
function lhFill(list, lim, keep) {
  const l = lhCopy(list);
  for (let n = 0; n < LH_C * LH_R; n++) {
    let best = null;
    for (const i of l) {
      if (i.k === keep) continue; const L = lim(i.k);
      for (const [w, h] of L.z) if (w >= i.w && h >= i.h && w * h > lhArea(i)) for (let x = i.x + i.w - w; x <= i.x; x++) for (let y = i.y + i.h - h; y <= i.y; y++) { const g = { ...i, x, y, w, h }, n = lhArea(g) - lhArea(i); if ((!best || n > best[2]) && lhFree(g, l)) best = [i, g, n]; }
    }
    if (!best) break; Object.assign(best[0], best[1]);
  }
  return l;
}
// Put `m` where it was asked for, and give back the whole layout, or null when nothing can make room.
function lhPlace(base, want, o = {}) {
  const lim = o.lim || lhLim, near = lhNear(lim(want.k), want.w, want.h), m = { k: want.k, w: near[0], h: near[1] };
  m.x = Math.max(0, Math.min(LH_C - m.w, want.x)); m.y = Math.max(0, Math.min(LH_R - m.h, want.y));
  const from = base.find(i => i.k === m.k), rest = lhCopy(base).filter(i => i.k !== m.k), swap = from && from.w === m.w && from.h === m.h, out = [m, ...rest.filter(i => !lhHit(i, m))], lost = [];
  for (const i of rest.filter(i => lhHit(i, m)).sort((a, b) => lhArea(b) - lhArea(a))) {
    const room = [...lhStrips(i, m), ...(swap ? lhStrips(from, m) : [])].map(s => lhClip(s, lim(i.k), i)).filter(s => s && lhFree(s, out)).sort((a, b) => lhArea(b) - lhArea(a))[0]; // a box that only moved leaves its old place free
    if (room) out.push(room); else lost.push(i);
  }
  const settle = (l) => { const t = lhCopy(l); return lost.every(i => { const s = lhSpot(i, lim(i.k), t); if (s) t.push(s); return s; }) ? t : null; };
  let res = settle(out);
  if (!res) { // shrink the biggest neighbour a step at a time until everyone fits
    const l = lhCopy(out.filter(i => i.k !== m.k));
    for (let n = 0; n < 60 && !res; n++) { const less = (i) => lim(i.k).z.filter(z => z[0] <= i.w && z[1] <= i.h && z[0] * z[1] < lhArea(i)), b = l.filter(i => less(i).length).sort((a, b) => lhArea(b) - lhArea(a))[0]; if (!b) break; [b.w, b.h] = less(b).pop(); res = settle([m, ...l]); }
    if (!res) res = lhPack(rest, m, lim);
  }
  return res && (o.fill === false ? res : lhFill(res, lim, m.k));
}
// A new box goes where it disturbs least. Returns the layout, or null when there is no room at all.
function lhAdd(l, k, o = {}) {
  const lim = o.lim || lhLim, L = lim(k); if (l.some(i => i.k === k)) return null; let best = null, least = Infinity;
  for (const [w, h] of L.z) if (w <= L.w && h <= L.h) for (let x = 0; x + w <= LH_C; x++) for (let y = 0; y + h <= LH_R; y++) {
    const r = lhPlace(l, { k, x, y, w, h }, { lim, fill: false }); if (!r) continue;
    let s = (L.w * L.h - w * h) * 1.2; for (const a of l) { const b = r.find(z => z.k === a.k); s += (lhArea(a) - lhArea(b)) * 1.5 + (a.x !== b.x || a.y !== b.y ? .8 : 0); }
    if (s < least) { least = s; best = r; }
  }
  return best;
}
const lhHoles = (l) => LH_C * LH_R - l.reduce((n, i) => n + lhArea(i), 0);
// Who gave way, for the line under the grid: "Made room: Your day is smaller".
const lhGave = (a, b, k) => a.filter(i => i.k !== k).filter(i => { const n = b.find(z => z.k === i.k); return n && lhArea(n) < lhArea(i); }).map(i => LH_BOX[i.k][0]);
if (typeof module !== 'undefined') module.exports = { LH_C, LH_R, LH_BOX, LH_PRE, lhLim, lhHas, lhNear, lhHit, lhIn, lhWrite, lhRead, lhPack, lhFill, lhPlace, lhAdd, lhHoles, lhGave };
