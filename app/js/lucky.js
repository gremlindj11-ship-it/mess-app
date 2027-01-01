// Mess · lucky.js · Two small things for after a question (Sofia, 31 Dec 2026, by card: "Lucky guess and key points").
// Teardown and what others do: knowledge/claude/rivals/brief-lucky-guess-key-points.md. Tests: tests/lucky.test.js.

// ---------- Lucky guess
// Right, but guessed: one press and the question comes back like a missed one, another press takes it off. The answer stays right, in the score, in
// db.history and in db.itemLog; the last entry there only gains g: 1. itemSure is "right, and knew it", and is what decides whether a question comes back.
const itemSure = (l) => !!(l && l.ok && !l.g);
const luckyKey = (v) => { const i = String(v).indexOf('|'); return i < 0 ? null : [v.slice(0, i), v.slice(i + 1)]; };
const luckyBtn = (n, id, small) => { const l = itemLast(n, id); return l && l.ok ? `<button class="btn${small ? ' sm' : ''} lucky" data-a="lucky" data-v="${esc(itemKey(n, id))}" aria-pressed="${!!l.g}">${l.g ? 'Coming back ✓' : 'I guessed'}</button>` : ''; };
// In Practise a missed step has a plan to return in 3 and 7 days (buildup.js). A guess gets the same, and undoing it puts back what was there.
function luckyPlan(n, id, on) {
  const x = typeof itemsOf === 'function' && itemsOf(n).qs.find(q => q.id === id), k = x ? stepOf(n, x.step) : -1; if (k < 0 || typeof buPlans !== 'function') return; const P = buPlans(), key = n + '|' + k, p = P[key];
  if (on) P[key] = { d: buToday(), r: 0, id, g: 1, ...(p ? { was: { d: p.d, r: p.r || 0, id: p.id } } : {}) }; else if (p && p.g && p.id === id) { if (p.was) P[key] = p.was; else delete P[key]; }
}
act.lucky = (v) => { const at = luckyKey(v), l = at && itemLast(...at); if (!l || !l.ok) return; const on = !l.g; if (on) l.g = 1; else delete l.g; if (ui.page === 'Practice') luckyPlan(...at, on); save(); render(); sayNow(on ? 'Marked as a guess. It comes back. Your score stays the same.' : 'No longer marked as a guess.'); };
// "You missed them last time" must stay true when some were guessed.
const missedAll = (l) => l.length > 0 && l.every(q => itemLast(q.item.n, q.item.id).g), missedSay = (l) => { const g = l.filter(q => itemLast(q.item.n, q.item.id).g).length, it = l.length === 1 ? 'it' : 'them'; return !g ? `You missed ${it} last time` : g === l.length ? `You guessed ${it} last time` : 'You missed or guessed them last time'; };
const missedName = (l) => missedAll(l) ? 'Try your guesses again' : 'Try the ones you missed';

// ---------- Key points
// One page: the one-line point of each question they have done, by topic. Read live from the question (its `idea`), never stored, so one that is reworded
// changes here and one that is held back (uk.js) goes. Which they did is db.itemLog.
function kpAll() {
  const by = new Map(); for (const q of itemQs()) { const l = q.item && itemLast(q.item.n, q.item.id), t = String(q.why || '').trim(); if (!l || !t) continue; if (!by.has(q.item.n)) by.set(q.item.n, []); by.get(q.item.n).push({ n: q.item.n, id: q.item.id, k: stepOf(q.item.n, q.item.step), t, d: String(l.d || ''), s: !l.ok ? 'Missed' : l.g ? 'Guessed' : '' }); }
  return [...by].map(([n, l]) => ({ n, l: l.sort((a, b) => !!b.s - !!a.s || b.d.localeCompare(a.d)), d: l.reduce((m, x) => x.d > m ? x.d : m, ''), bad: l.filter(x => x.s).length })).sort((a, b) => b.d.localeCompare(a.d) || b.bad - a.bad || a.n.localeCompare(b.n));
}
const KP_FEW = 8, kpAny = () => Object.keys(itemLog()).length > 0;
const kpLink = () => kpAny() ? '<button class="tlink" data-a="go" data-v="Points">Key points</button>' : '';
function keyPoints() {
  const all = kpAll(), bad = all.some(t => t.bad), only = ui.kpOnly && bad, l = only ? all.map(t => ({ ...t, l: t.l.filter(x => x.s) })).filter(t => t.l.length) : all, few = ui.kpAll ? l : l.slice(0, KP_FEW);
  const seg = bad ? `<div class="seg2" role="radiogroup" aria-label="Which points">${[['', 'All'], ['1', 'Missed and guessed']].map(([v, t]) => `<button role="radio" aria-checked="${!!v === !!only}" class="seg${!!v === !!only ? ' on' : ''}" data-a="kponly" data-v="${v}">${t}</button>`).join('')}</div>` : '';
  const row = (x) => `<li><button data-a="kpgo" data-v="${esc(x.n + '|' + x.k)}"><span>${esc(x.t)}</span>${x.s ? `<em>${x.s}</em>` : ''}</button></li>`;
  return `<section class="kp"><button class="m s kpback" data-a="go" data-v="Practice">← Practise</button><h1>Key points</h1>${all.length ? `<p class="m">One line from each question you’ve done.</p>${seg}<div class="kpts">${few.map(t => `<div class="kpt"><h2>${esc(t.n)}</h2><ul>${t.l.map(row).join('')}</ul></div>`).join('')}</div>${l.length > KP_FEW ? `<button class="tlink" data-a="kpall">${ui.kpAll ? 'Show fewer' : `Show all ${l.length} topics`}</button>` : ''}<p class="s m">${STEP_CHECKED}</p>` : `<p class="m">Answer a question and its one-line point lands here, ready for the night before.</p><button class="btn pri" data-a="qgo2" data-v="All">Do some questions</button>`}</section>`;
}
Object.assign(act, {
  kponly: (v) => { ui.kpOnly = !!v; render(); }, kpall: () => { ui.kpAll = !ui.kpAll; render(); },
  kpgo: (v) => { const i = v.lastIndexOf('|'), n = v.slice(0, i), k = +v.slice(i + 1); if (k < 0) return act.topicopen(n); ui.stepAt = { n, k }; act.stepgo(); }
});
