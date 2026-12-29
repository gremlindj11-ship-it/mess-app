// Mess · seen.js · From placement to tonight (29 Dec 2026): a log used to be filed and nothing followed.
// After Save, one tap ("5 minutes on Asthma tonight") says yes, that is what it was about. Home then has it that evening: one step of the
// story, the first they haven't got to, then three questions on it. A week later, one more question. Then it is finished.
// Mess never decides by itself what a log was about: no tap, nothing happens. Only topics with a finished story and questions are offered.
// The same goes for results brought in from another question bank (How it’s going): the lowest one offers up to two of its conditions.
// Kept: db.seen = { topic: { on: the day it is for, w: 1 once the first part is done, s: 1 if it came from scores } }. Only the topic's name and a day: no words from the log.
// Loaded just after Mess opens (boot.js). Used by logDone (logs.js), carryList (today.js) and lhFacts (home/lhfacts.js), which cope without it.
const SEEN_ASK = 3, SEEN_KEEP = 3, SEEN_BACK = 7; // questions the first evening · days it waits on Home · days until it comes back
const seenDay = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const seenCan = (n) => TOPICS.has(n) && !TOPICS.get(n).mine && topicReady(n) && typeof storyGet === 'function' && storySteps(storyGet(n)).length > 0 && qsFor(n).filter(q => q.item).length > 0;
// What is saved, without anything odd (it may come from an old or altered backup) and without what has waited too long.
function seenAll() {
  const o = db.seen && typeof db.seen === 'object' && !Array.isArray(db.seen) ? db.seen : {}, out = [];
  for (const n of Object.keys(o)) { const x = o[n]; if (!x || typeof x !== 'object' || !/^\d{4}-\d\d-\d\d$/.test(x.on) || !seenCan(n)) continue; if (x.on < seenDay(-SEEN_KEEP * (x.w ? 2 : 1))) continue; out.push({ n, on: x.on, w: x.w ? 1 : 0, s: x.s ? 1 : 0 }); }
  return out;
}
const seenRow = (x) => ({ on: x.on, ...(x.w ? { w: 1 } : {}), ...(x.s ? { s: 1 } : {}) });
const seenPut = (n, v) => { const keep = {}; for (const x of seenAll()) keep[x.n] = seenRow(x); if (v) keep[n] = v; else delete keep[n]; db.seen = keep; save(); };
const seenDue = () => seenAll().filter(x => x.on <= seenDay()).sort((a, b) => a.w - b.w || (a.on < b.on ? 1 : a.on > b.on ? -1 : 0)); // tonight's before last week's, newest first
// The step to read: the first after the furthest they have got, or the last one again when it is all read. The questions: the step's own
// first, then ones never answered, then ones got wrong. A week on: one, and one they got wrong if there is one.
function seenStep(n) { const l = storySteps(storyGet(n)).length, at = db.storyAt && typeof db.storyAt === 'object' && Number.isInteger(db.storyAt[n]) ? db.storyAt[n] + 1 : 0, read = db.storyRead && typeof db.storyRead === 'object' && db.storyRead[n]; return read ? 0 : Math.max(0, Math.min(at, l - 1)); }
function seenQs(n, w, k) {
  const l = qsFor(n).filter(q => q.item), on = new Set(w || k === undefined ? [] : stepItems(n, k).qs.map(x => x.id)), rank = (q) => { const z = itemLast(n, q.item.id); return w ? (z ? z.ok ? 2 : 0 : 1) : (on.has(q.item.id) ? 0 : 4) + (!z ? 0 : z.ok ? 2 : 1); };
  return l.map((q, i) => [q, rank(q), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).slice(0, w ? 1 : SEEN_ASK).map(x => x[0]);
}
const seenSay = (x) => { const k = seenQs(x.n, x.w).length; return x.w ? `You ${x.s ? 'did' : 'saw'} this last week. One question` : `From ${x.s ? 'your results' : 'placement'}. One step, then ${k} question${k === 1 ? '' : 's'}`; };
// Straight after Save: one row for each thing the log names, two at most. Never a guess made for them. A topic Mess can't ask about yet offers
// what they do have: their own cards on it, or else one line to look up, which Home asks for that evening (lookUps, links.js).
const seenDone = (say, n, a) => `<div class="lsaved seenon"><span>✓ ${say}</span><button class="tlink" data-a="${a}" data-v="${esc(n)}">Take it off</button></div>`, seenAsk = (a, n, say, go) => `<button class="lnext" data-a="${a}" data-v="${esc(n)}">${say}<span aria-hidden="true">${go || '+'}</span></button>`;
function seenOffer(tags) {
  const can = tags.filter(seenCan), c = db.cases.find(x => x.id === ui.logDone), on = new Map(seenAll().map(x => [x.n, x]));
  const rest = tags.filter(n => TOPICS.has(n) && TOPICS.get(n).kind === 'c' && !can.includes(n)), mine = rest.map(n => [n, cardsFor(n).length]).filter(x => x[1]);
  const out = can.map(n => { const x = on.get(n); return x && !x.w && x.on === seenDay() ? seenDone(`${esc(n)} is on Home for tonight`, n, 'seenoff') : seenAsk('seenadd', n, `5 minutes on ${esc(n)} tonight`); });
  for (const [n, k] of mine) out.push(seenAsk('topiccards', n, `Your ${k === 1 ? 'card' : k + ' cards'} on ${esc(n)}`, '›'));
  const none = rest.find(n => !mine.some(x => x[0] === n)); if (none && c && (c.s_look === none || !lookUps(c).length)) out.push(c.s_look === none ? seenDone(`${esc(none)} is on Home to look up`, none, 'seenlook') : seenAsk('seenlook', none, `Look up ${esc(none)} tonight`));
  return out.slice(0, 2).join('');
}
// Results from elsewhere: the lowest under SCORE_FINE. A line that names a condition offers that one; a line that names only an area offers the
// two in it they have done least on, then worst on. A day's work at most, so never more than two.
{ const base = parseScores; parseScores = function (t) { const r = base(t); if (ui.page === 'Gaps') { const l = String(t).split(/[,;\n]+/).slice(0, 200).map(s => [s, base(s).found]); ui.scoreIn = r.found.map(f => ({ raw: (l.find(([, x]) => x.some(y => y.area === f.area && y.v === f.v)) || [f.raw])[0], area: f.area, v: f.v })); } return r; }; }
function seenScores() {
  const f = (ui.scoreIn || []).filter(x => x.v < SCORE_FINE).sort((a, b) => a.v - b.v)[0]; if (!f || !ui.addOpen) return '';
  const named = topicsIn(f.raw).filter(n => seenCan(n) && areaOf(n) === f.area), went = (n) => { const l = qsFor(n).filter(q => q.item).map(q => itemLast(n, q.item.id)).filter(Boolean); return l.length ? 1 + l.filter(z => z.ok).length / l.length : 0; };
  const l = (named.length ? named : [...TOPICS.keys()].filter(n => TOPICS.get(n).kind === 'c' && areaOf(n) === f.area && seenCan(n)).map((n, i) => [n, went(n), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0])).slice(0, 2); if (!l.length) return '';
  return seenPick(l, `${esc(f.area)}, ${Math.round(f.v)}%.`);
}
// One question from another bank, logged as wrong ("Log one question"): the topics it names, two at most.
{ const base = act.qlog; act.qlog = function (v) { const e = document.getElementById('qlog'), t = e ? e.value.trim() : ''; /* read, not val(): that empties the box */ ui.seenMiss = v === '0' && t ? topicsIn(t).filter(seenCan).slice(0, 2) : null; return base.apply(this, arguments); }; }
for (const k of ['addres', 'addpick']) { const f = act[k]; act[k] = (v) => { ui.scoreIn = ui.seenMiss = null; return f(v); }; } // opening or changing the panel starts afresh
const seenMissed = () => ui.addOpen && Array.isArray(ui.seenMiss) && ui.seenMiss.length ? seenPick(ui.seenMiss, 'Logged.') : '';
function seenPick(l, say) {
  const on = new Map(seenAll().map(x => [x.n, x]));
  return `<div class="seensc" style="margin-top:14px"><p class="s" style="margin:0 0 8px"><b>${say}</b> Five minutes on it tonight?</p><div class="row" style="gap:8px">${l.map(n => { const x = on.get(n), yes = !!x && !x.w && x.on === seenDay(); return `<button class="btn sm" data-a="seenscore" data-v="${esc(n)}" aria-pressed="${yes}">${yes ? '✓ ' : '+ '}${esc(n)}</button>`; }).join('')}</div>${l.some(n => { const x = on.get(n); return x && !x.w && x.on === seenDay(); }) ? '<p class="s m" role="status" style="margin:8px 0 0">On Home for tonight.</p>' : ''}</div>`;
}
// For Home (carryList): first in the evening, last before it.
const seenCarry = () => seenDue().slice(0, 1).map(x => ({ a: 'seengo', v: x.n, t: x.n, sub: seenSay(x), frac: -1, ic: 'case' })), seenEve = () => new Date().getHours() >= 17 || new Date().getHours() < 4;
const seenNow = () => { const x = seenDue()[0]; return x ? { n: x.n, s: seenSay(x), w: x.w, sc: x.s, today: x.on === seenDay() } : null; }; // for "Right now" on a computer
// The step on the page, with the questions waiting at the end of it. Put in after each redraw, so nothing else has to know.
function seenBar() {
  const s = ui.seen, old = document.getElementById('seenbar'); if (!s || ui.page !== 'Topics' || ui.topic !== s.n) { if (s && ui.page !== 'Topics' && !(ui.q && ui.q.seen)) ui.seen = null; if (old) old.remove(); return; }
  const st = document.querySelector('.story #sstep' + s.k); if (!st || old && st.contains(old)) return; if (old) old.remove(); const k = seenQs(s.n, 0, s.k).length;
  const d = document.createElement('div'); d.id = 'seenbar'; d.style.cssText = 'margin:18px 0 6px'; d.innerHTML = `<button class="btn pri" data-a="seenask">Now ${k === 1 ? 'one question' : k + ' questions'} on ${esc(s.n)}</button>`; st.append(d);
}
{ const base = render; render = function () {
  const q = ui.q; if (q && q.seen && ui.page === 'Practice' && (q.stage === 'done' || q.stage === 'session' && q.i >= pool().length - 1 && q.pick !== null)) { const { n, w } = q.seen; q.seen = null; ui.seen = null; const x = seenAll().find(y => y.n === n); seenPut(n, w ? null : { on: seenDay(SEEN_BACK), w: 1, ...(x && x.s ? { s: 1 } : {}) }); }
  const r = base.apply(this, arguments); try { seenBar(); } catch (e) { } return r;
}; }
const seenStart = (n, w, k) => { const l = seenQs(n, w, k); if (!l.length) return; missedStart(l); ui.q.seen = { n, w }; };
Object.assign(act, {
  seenadd: (n) => { if (!seenCan(n)) return; const was = seenAll().find(x => x.n === n), undo = ui.logUndo; seenPut(n, { on: seenDay() });
    if (typeof undo === 'function') ui.logUndo = () => { undo(); seenPut(n, was ? seenRow(was) : null); }; // undoing the log undoes this too
    render(); const b = document.querySelector('.seenon button'); if (b) b.focus({ preventScroll: true }); },
  seenscore: (n) => { if (!seenCan(n)) return; const x = seenAll().find(y => y.n === n); if (x && !x.w && x.on === seenDay()) seenPut(n, null); else seenPut(n, { on: seenDay(), s: 1 }); render(); const b = [...document.querySelectorAll('.seensc button')].find(y => y.dataset.v === n); if (b) b.focus({ preventScroll: true }); },
  seenlook: (n) => { const c = db.cases.find(x => x.id === ui.logDone); if (!c || !TOPICS.has(n)) return; if (c.s_look === n) delete c.s_look; else if (!lookUps(c).length) c.s_look = n; save(); render(); const b = [...document.querySelectorAll('.ldone [data-a="seenlook"]')].find(y => y.dataset.v === n); if (b) b.focus({ preventScroll: true }); },
  seenoff: (n) => { seenPut(n, null); render(); },
  seengo: (n) => { const x = seenDue().find(y => y.n === n); if (!x) return render(); if (x.w) return seenStart(n, 1); if (db.topicView === 'ref') { db.topicView = 'story'; save(); } const k = seenStep(n); ui.seen = { n, k }; act.topicopen(n); act.storyjump(k); },
  seenask: () => { const s = ui.seen; if (s) seenStart(s.n, 0, s.k); }
});
