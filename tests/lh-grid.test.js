// The laptop Home's grid (app/js/home/lhgrid.js), without a browser. Whatever is moved, sized, added or taken off: nothing overlaps, nothing
// leaves the 6 by 5 screen, every box keeps a size it can be drawn at, no box is lost, and the one the student moved is where they put it.
// A saved layout comes back the same, and a damaged one is refused whole.
const G = require('../app/js/home/lhgrid.js'), errs = [], E = (m) => { if (errs.length < 20) errs.push(m); };
let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n); }, keys = Object.keys(G.LH_BOX);
const bad = (l) => { for (const i of l) { const L = G.lhLim(i.k); if (!G.lhIn(i)) return i.k + ' is off the screen'; if (!G.lhHas(L, i.w, i.h)) return i.k + ' has a size it can’t be'; if (l.some(o => o !== i && (o.k === i.k || G.lhHit(o, i)))) return i.k + ' shares its place'; } return ''; };
for (const k of keys) { const [n, first, all] = G.LH_BOX[k], L = G.lhLim(k); if (!n || !G.lhHas(L, L.w, L.h) || !/^([1-6]x[1-5] )*[1-6]x[1-5]$/.test(all) || new Set(all.split(' ')).size !== L.z.length || first !== L.w + 'x' + L.h) E(k + ': its own sizes do not make sense'); }
for (const [n, t] of Object.entries(G.LH_PRE)) { const l = G.lhRead(t); if (!l) E('the ready-made layout ' + n + ' is refused'); else { if (G.lhHoles(l)) E(n + ' has a gap'); if (G.lhWrite(l) !== t) E(n + ' did not come back the same'); } }
let moves = 0, refused = 0, full = 0;
for (let run = 0; run < 60; run++) {
  let l = G.lhRead(Object.values(G.LH_PRE)[run % 4]);
  for (let s = 0; s < 60; s++) {
    const what = rnd(10), was = JSON.stringify(l), i = l[rnd(l.length)]; let r, want = null, keep = l.map(x => x.k);
    if (what < 2 || !i) { const k = keys[rnd(keys.length)]; if (l.some(x => x.k === k)) continue; r = G.lhAdd(l, k); keep = [...keep, k]; if (!r) full++; }
    else if (what < 3 && l.length > 1) { keep = keep.filter(k => k !== i.k); r = G.lhFill(l.filter(x => x !== i), G.lhLim); }
    else if (what < 7) { want = { ...i, x: rnd(7 - i.w), y: rnd(6 - i.h) }; r = G.lhPlace(l, want); }
    else { const L = G.lhLim(i.k), [w, h] = L.z[rnd(L.z.length)]; want = { ...i, w, h, x: Math.min(i.x, 6 - w), y: Math.min(i.y, 5 - h) }; r = G.lhPlace(l, want); }
    if (JSON.stringify(l) !== was) E('the layout it was given was changed in place');
    if (!r) { refused++; continue; } moves++;
    const b = bad(r); if (b) { E(b + ', after ' + JSON.stringify(want) + ' on ' + G.lhWrite(l)); break; }
    if (r.map(x => x.k).sort().join() !== keep.sort().join()) E('a box was lost or doubled: ' + G.lhWrite(l) + ' became ' + G.lhWrite(r));
    if (want) { const g = r.find(x => x.k === want.k); if (['x', 'y', 'w', 'h'].some(p => g[p] !== want[p])) E('the box the student moved is not where they put it'); }
    if (G.lhWrite(G.lhRead(G.lhWrite(r)) || []) !== G.lhWrite(r)) E('saved and read back it is not the same');
    l = r;
  }
}
if (moves < 1500 || !refused) E(`only ${moves} changes and ${refused} refusals were tried, so this proves little`);
for (const t of ['', null, 5, {}, 'next', 'next,0,0,4', 'next,0,0,4,3 next,0,3,4,2', 'next,0,0,4,3 day,3,0,2,5', 'next,4,0,4,3', 'next,0,0,1,1', 'toString,0,0,2,2', '__proto__,0,0,2,2', 'nope,0,0,2,2', '<img>,0,0,2,2', 'next,-1,0,4,3', 'next,0,0,4,3 ', 'x'.repeat(900)]) if (G.lhRead(t) !== null) E('a damaged layout was taken: ' + JSON.stringify(t));
{ const l = G.lhRead(G.LH_PRE.day), r = G.lhPlace(l, { k: 'next', x: 0, y: 0, w: 5, h: 3 }), g = r && G.lhGave(l, r, 'next'); if (r && !g.length && r.length === l.length) E('something gave way, and nothing says so'); if (G.lhAdd(l, 'next')) E('the same box was added twice'); }
// Asked for a size it is not good at, a box takes its nearest one; a saved layout with such a size is refused.
{ const L = G.lhLim('exam'), z = G.lhNear(L, 4, 1); if (z.join() !== '2,1') E('an exam box asked for 4 by 1 became ' + z); const r = G.lhPlace(G.lhRead(G.LH_PRE.exams), { k: 'exam', x: 0, y: 0, w: 4, h: 1 }), e = r && r.find(i => i.k === 'exam'); if (!e || !G.lhHas(L, e.w, e.h)) E('a box was put at a size it is not good at'); if (G.lhRead('exam,0,0,4,1')) E('a layout with a size that box can’t have was taken'); }
if (errs.length) { console.error('lh-grid FAILED:\n- ' + errs.join('\n- ')); process.exit(1); }
console.log(`lh-grid passed (${moves} changes, ${refused} refused, ${full} with no room for a new box)`);
