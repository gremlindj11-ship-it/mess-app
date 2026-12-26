// Mess · home/lhfacts.js · What "Right now" knows, read from the student's own data (lhnow.js picks from it, lhline.js reads their words).
// Every fact is left out when it isn't there, so nothing is ever offered that would open an empty page.
const lhNowMins = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const lhWrongQs = () => allQs().filter(q => { const l = q.item && itemLast(q.item.n, q.item.id); return !!l && !l.ok; }); // the latest answer was wrong
const lhIso = (back = 0) => { const k = lhPlus(new Date(), -back); return k.slice(0, 4) + '-' + k.slice(4, 6) + '-' + k.slice(6); }; // as a log keeps its day (logs.js is fetched later, so it can't be asked)
const lhReadOpts = () => ({ now: new Date(), topics: topicsIn, cases: db.cases, asks: (n) => fixQs(n).length > 0 });
const lhIsoIn = (k) => Math.round((new Date(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6), 12) - new Date(new Date().setHours(12, 0, 0, 0))) / 864e5); // days from today
function lhFacts() {
  const key = todayKey(), iso = lhIso(), list = carryList(), live = list.find(x => x.a === 'sessgo' || x.a === 'examback'), read = list.find(x => x.a === 'pickup'), m = read && /step (\d+) of (\d+)/.exec(read.sub), low = lowest(), opts = lhReadOpts();
  const events = db.day.map((d, i) => normDay(d, i)).filter(d => d.date === key && Number.isFinite(d.start) && Number.isFinite(d.end) && d.end > d.start).map(d => ({ s: d.start, e: d.end, t: String(d.label || 'Busy'), i: d.i }));
  const tasks = db.tasks.map((t, i) => ({ i, t: String(t.t || t.text || ''), done: t.done, due: /^\d{8}$/.test(t.due || '') ? lhIsoIn(t.due) : undefined, day: /^\d{8}$/.test(t.day || '') ? lhIsoIn(t.day) : 0 })).filter(t => t.t && !t.done && !(t.day > 0));
  const wants = db.cases.slice().reverse().find(c => typeof c.s_look === 'string' && c.s_look.trim() && /^\d{4}-\d\d-\d\d$/.test(c.on || '') && c.on >= lhIso(14)); // newest first, and only from the last two weeks
  return {
    now: lhNowMins(), events, tasks, cards: (db.cards || []).filter(c => (c.due || 0) <= Date.now()).length, missed: lhWrongQs().length, go: (t) => lhGo(t, opts), logged: db.cases.some(c => c.on === iso),
    fresh: !(db.history || []).length && !db.resume, live: live ? { a: live.a, v: live.v, t: live.t, sub: live.sub } : null, story: read ? { n: read.t, step: m ? +m[1] : 1, of: m ? +m[2] : 0 } : null,
    weak: low && qHave(low[0]) ? { n: low[0], pct: Math.round(low[1]) } : null, look: wants ? { t: wants.s_look.trim().split(/\n|(?<=[.?])\s/)[0].slice(0, 90), from: wants.title, id: wants.id } : null
  };
}
Object.assign(act, {
  // the ones answered wrong last time, asked again: the same as any set in Practice
  lhmissed: () => { const l = lhWrongQs(); if (!l.length) return; Object.assign(ui.q, { only: l, extra: [], topic: 'All', kind: 'All', i: 0, pick: null, score: 0, stage: 'session' }); ui.mode = 'Questions'; go('Practice'); }
});
