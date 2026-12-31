// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Mess games: "Restore the hospital", the thread that joins the rooms (knowledge: rooms-and-story.md).
// Each room starts a bit shabby. Every FINISHED round in a room fixes its next thing, in order.
// Finishing is the only input: never a score, never right answers, and nothing is ever un-fixed.
// A room keeps no extra state for this: it passes its own count of finished rounds.
const RESTORE = {
  pharm: { name: 'The Pharmacy', list: [
    { id: 'shutter', name: 'the shutter' }, { id: 'light', name: 'the strip light' }, { id: 'shelves', name: 'the empty shelves' },
    { id: 'leak', name: 'the leak' }, { id: 'sign', name: 'the sign' }, { id: 'plant', name: 'a plant for the counter' }] },
  ward: { name: 'The ward', list: [
    { id: 'blind', name: 'the broken blind' }, { id: 'clock', name: 'the stopped clock' }, { id: 'board', name: 'the blank whiteboard' },
    { id: 'curtain', name: 'the torn curtain' }, { id: 'chair', name: 'a chair for visitors' }, { id: 'flowers', name: 'flowers for the desk' }] }
};
function restoreState(room, rounds) {
  const L = (RESTORE[room] || { list: [] }).list, n = Math.max(0, Math.min(L.length, Math.floor(Number(rounds)) || 0));
  return { n, total: L.length, has: (id) => { const i = L.findIndex(x => x.id === id); return i >= 0 && i < n; }, last: n ? L[n - 1] : null, next: L[n] || null, all: L.length > 0 && n === L.length };
}
// The small strip under a room's picture: one pip for each thing, filled once fixed, the next one outlined.
function restoreStrip(room, rounds) {
  const R = RESTORE[room], S = restoreState(room, rounds); if (!R || !S.total) return '';
  const text = S.all ? `${R.name} is back to its best.` : `${S.n} of ${S.total} fixed. Next: ${S.next.name}.`;
  return `<p class="gfixes" id="gfixes"><span class="gpips" aria-hidden="true">${R.list.map((x, i) => `<i class="${i < S.n ? 'on' : i === S.n ? 'next' : ''}"></i>`).join('')}</span><span>${text}</span></p>`;
}
