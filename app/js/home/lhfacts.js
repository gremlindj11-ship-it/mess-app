// Mess · home/lhfacts.js · What "Right now" knows, read from the student's own data (lhnow.js picks from it, lhline.js reads their words).
// Every fact is left out when it isn't there, so nothing is ever offered that would open an empty page.
const lhNowMins = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const lhWrongQs = () => missedQs(); // the latest answer was wrong (steps.js)
const lhIso = (back = 0) => { const k = lhPlus(new Date(), -back); return k.slice(0, 4) + '-' + k.slice(4, 6) + '-' + k.slice(6); }; // as a log keeps its day (logs.js is fetched later, so it can't be asked)
const lhReadOpts = () => ({ now: new Date(), topics: topicsIn, cases: db.cases, asks: (n) => fixQs(n).length > 0 });
const lhIsoIn = (k) => Math.round((new Date(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6), 12) - new Date(new Date().setHours(12, 0, 0, 0))) / 864e5); // days from today
function lhFacts() {
  const key = todayKey(), iso = lhIso(), list = carryList(), live = list.find(x => x.a === 'sessgo' || x.a === 'examback'), read = list.find(x => x.a === 'pickup'), m = read && /step (\d+) of (\d+)/.exec(read.sub), low = lowest(), opts = lhReadOpts();
  const events = db.day.map((d, i) => normDay(d, i)).filter(d => d.date === key && Number.isFinite(d.start) && Number.isFinite(d.end) && d.end > d.start).map(d => ({ s: d.start, e: d.end, t: String(d.label || 'Busy'), i: d.i }));
  const tasks = db.tasks.map((t, i) => ({ i, t: String(t.t || t.text || ''), done: t.done, due: /^\d{8}$/.test(t.due || '') ? lhIsoIn(t.due) : undefined, day: /^\d{8}$/.test(t.day || '') ? lhIsoIn(t.day) : 0 })).filter(t => t.t && !t.done && !(t.day > 0));
  const wants = lookTodo().filter(x => x.on >= lhIso(14))[0], wantsIn = wants && db.cases.find(c => c.id === wants.id); // newest first, and only from the last two weeks
  return {
    now: lhNowMins(), events, tasks, cards: (db.cards || []).filter(cardIsDue).length, cardSet: cardSet(), missed: lhWrongQs().length, back: missedBack().length, backSay: missedSay(missedBack()), backName: missedName(missedBack()), missName: missedName(lhWrongQs()), first: firstStory(), go: (t) => lhGo(t, opts), logged: db.cases.some(c => c.on === iso),
    fresh: !(db.history || []).length && !db.resume, live: live ? { a: live.a, v: live.v, t: live.t, sub: live.sub } : null, story: read ? { n: read.t, step: m ? +m[1] : 1, of: m ? +m[2] : 0 } : null,
    weak: low && low[1] < SCORE_FINE && qHave(low[0]) ? { n: low[0], pct: Math.round(low[1]) } : null, seen: typeof seenNow === 'function' ? seenNow() : null, look: wants ? { t: wants.q.slice(0, 90), from: wantsIn.title, id: wants.id + '\u0001' + wants.q, eve: !!lookEve() && lookEve().q === wants.q } : null
  };
}
Object.assign(act, {
  // the ones answered wrong last time, asked again: the same as any set in Practise
  lhmissed: () => missedStart(lhWrongQs())
});
