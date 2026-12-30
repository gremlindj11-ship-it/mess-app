// Mess · tabs.js · Mess open twice on one device (two tabs, or a tab and the installed app): neither wipes what the other saved.
// Until 30 Dec 2026 save() wrote this tab's whole copy over whatever was there, so the last tab to save won and the other's cards, logs and notes went.
// Now a tab remembers the save it last read or wrote (TAB). If the stored one is different, another tab has saved: what changed there since TAB is brought
// into db first, then this tab writes. Things with an id are matched by it. Changed in one tab: that change. Deleted in one and left alone in the other: gone.
// Deleted in one and changed in the other: kept. The same words changed in both: both are kept, as two things. db is changed in place, because the page
// showing may be holding on to parts of it. A tab nobody is typing in also catches up by itself when it is looked at.
// Two tabs can also save in the same instant, before either has heard of the other. So each save carries a number and the few before it (tabn, only in what is stored, never in db), and a tab keeps
// the last few saves it read or wrote (TAB.had): the newest one they share is what both started from, and what this tab wrote since is not taken for old news.
const TAB = { k: '', t: '', a: [], had: new Map() };
const tabLine = (t) => Array.isArray(t && t.tabn) ? t.tabn.filter(x => typeof x === 'string').slice(0, 12) : [];
const tabSeen = (t, a) => { delete db.tabn; if (KEY !== TAB.k) TAB.had.clear(); TAB.k = KEY; TAB.t = t || ''; if (!a) try { a = t ? tabLine(JSON.parse(t)) : []; } catch (e) { a = []; } TAB.a = a.slice(); if (a[0]) { TAB.had.delete(a[0]); TAB.had.set(a[0], TAB.t); if (TAB.had.size > 5) TAB.had.delete(TAB.had.keys().next().value); } };
const tabNew = () => [Date.now().toString(36) + Math.random().toString(36).slice(2, 7), ...TAB.a].slice(0, 12);
const tabObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x), tabSame = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
const TAB_WHOLE = /^(doc|resume|obs|cur)$/, TAB_JOIN = /^(stepNotes|noteDrafts|instructions)$/; // one thing, taken whole from one side · free text with no id, where both versions go one after the other
const tabWords = (x) => typeof x === 'string' && /\S\s+\S/.test(x);
const tabClash = (b, m, t) => tabWords(m) && tabWords(t) && m !== t && m !== b && t !== b && !m.includes(t) && !t.includes(m);
const tabKey = (x) => Array.isArray(x) ? (typeof x[0] === 'string' ? 'a' + x[0] : null) : !tabObj(x) ? null : typeof x.id === 'string' || typeof x.id === 'number' ? 'i' + x.id : typeof x.t === 'string' ? 't' + x.t : null;
const tabMap = (l) => { const M = new Map(); for (const x of l) { const k = tabKey(x); if (k === null || M.has(k)) return null; M.set(k, x); } return M; };
// b: as both tabs last had it, m: here, t: there. Returns what it should be now.
function tabMix(b, m, t, k = '', top = '') {
  if (tabSame(t, b) || tabSame(m, t)) return m;
  if (!TAB_WHOLE.test(k)) {
    if (tabObj(m) && tabObj(t)) {
      const B = tabObj(b) ? b : {}, theirs = typeof m.t === 'string' && typeof t.t === 'string' && m.t !== t.t && t.t.includes(m.t) || tabSame(m, b);
      for (const x of new Set([...Object.keys(m), ...Object.keys(t)])) { const inM = Object.hasOwn(m, x), inT = Object.hasOwn(t, x), inB = Object.hasOwn(B, x), was = inB ? B[x] : undefined;
        if (inM && inT) m[x] = x === 'doc' && theirs ? t[x] : tabMix(was, m[x], t[x], x, top || x);
        else if (inT ? !inB || !tabSame(t[x], was) : inB && tabSame(m[x], was)) { if (inT) m[x] = t[x]; else delete m[x]; } }
      return m;
    }
    if (Array.isArray(m) && Array.isArray(t)) return tabList(Array.isArray(b) ? b : [], m, t, top);
  }
  if (tabSame(m, b)) return t; if (typeof m === 'string' && typeof t === 'string') { if (m ? t.includes(m) : tabWords(t)) return t; if (TAB_JOIN.test(top || k) && tabClash(b, m, t)) return m + '\n\n' + t; }
  return m;
}
function tabList(b, m, t, top) {
  const num = (l) => l.every(x => typeof x === 'number'), put = (l) => { m.length = 0; for (const x of l) m.push(x); return m; };
  if (m.length && num(m) && num(t)) return put(tabSame(m, b) ? t : m.length === t.length ? m.map((x, i) => x === b[i] ? t[i] : t[i] === b[i] ? x : Math.max(x, t[i])) : m);
  const M = tabMap(m), T = tabMap(t), B = tabMap(b);
  if (M && T && B) {
    const one = (k) => { const x = M.get(k), y = T.get(k), w = B.get(k);
      if (x === undefined) return w !== undefined && tabSame(y, w) ? [] : [y]; if (y === undefined) return w !== undefined && tabSame(x, w) ? [] : [x];
      if (!tabObj(x) || !tabObj(y)) return [tabSame(x, w) ? y : x];
      if (k[0] === 'i' && w && Object.keys(x).some(f => tabClash(w[f], x[f], y[f]))) { const both = { ...y, id: y.id + 'b' + Math.random().toString(36).slice(2, 7) }; return [x, both]; }
      return [tabMix(w || {}, x, y, '', top)]; };
    const [P, Q] = tabSame([...M.keys()], [...B.keys()]) ? [T, M] : [M, T], first = [...Q.keys()].findIndex(k => P.has(k)), front = [], end = [];
    [...Q.keys()].forEach((k, i) => { if (!P.has(k)) (i < first ? front : end).push(k); });
    return put([...front, ...P.keys(), ...end].flatMap(one));
  }
  // No names to go by: count each one. What went there goes here, what came there comes here. The very same thing added in both counts once: both tabs may have
  // put it there by themselves as they opened.
  const tally = (l) => { const C = new Map(); l.forEach(x => { const k = JSON.stringify(x); C.set(k, (C.get(k) || 0) + 1); }); return C; }, cb = tally(b), ct = tally(t), cm = tally(m), drop = new Map(), add = new Map();
  cb.forEach((n, k) => { if ((ct.get(k) || 0) < n) drop.set(k, n - (ct.get(k) || 0)); });
  ct.forEach((n, k) => { const d = Math.min(n - (cb.get(k) || 0), n - (cm.get(k) || 0)); if (d > 0) add.set(k, d); });
  const out = m.filter(x => { const k = JSON.stringify(x), n = drop.get(k); if (n) drop.set(k, n - 1); return !n; }), shared = t.findIndex(x => cb.has(JSON.stringify(x))), front = [], end = [];
  t.forEach((x, i) => { const k = JSON.stringify(x), n = add.get(k); if (n) { add.set(k, n - 1); (i < shared ? front : end).push(x); } });
  return put([...front, ...out, ...end]);
}
// Bring in what another tab saved. True when something came.
function tabPull() {
  if (KEY !== TAB.k) return false; const now = localStorage.getItem(KEY); if (!now || now === TAB.t) return false;
  let b, t, a; try { t = JSON.parse(now); a = tabLine(t); const was = TAB.had.get(a.find(x => TAB.had.has(x))) || TAB.t; b = was ? JSON.parse(was) : FRESH(); delete t.tabn; delete b.tabn; } catch (e) { return false; } if (!tabObj(t) || !tabObj(b)) return false;
  tabMix(b, db, allWays(upToDate(t))); if (TAB.a[0] && a[0] && !a.includes(TAB.a[0])) { TAB.owe = true; setTimeout(() => { if (TAB.owe) save(); }, 0); } // it never saw what this tab saved last, so the two together still have to be written
  tabSeen(now, a); syncMyTopics(db.myTopics); return true;
}
// Everything that writes the student's work goes through here. Throws when there is no room.
function tabWrite() { try { tabPull(); } catch (e) { } const a = tabNew(), t = JSON.stringify({ ...db, tabn: a }); localStorage.setItem(KEY, t); TAB.owe = false; tabSeen(t, a); }
const tabKeep = (write) => { tabPull(); db.tabn = tabNew(); try { write(); } finally { delete db.tabn; } tabSeen(localStorage.getItem(KEY)); }; // the same, round something that writes for itself (tdKeep, diagrams.js)
// Not while something is half typed or a box or game is open: then it waits, and the next save sorts it out.
const tabBusy = () => { const a = document.activeElement; return !!(a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) || !!document.querySelector('[aria-modal=true],.overlay,#gov,#exam') || [...document.querySelectorAll('#app textarea,#app input:not([type=checkbox]):not([type=radio]):not([type=file])')].some(e => e.value !== e.defaultValue); };
let tabT; const tabSoon = (ms) => { clearTimeout(tabT); tabT = setTimeout(() => { if (document.hidden) return; let now = ''; try { now = localStorage.getItem(KEY); } catch (e) { return; } if (!now || now === TAB.t || KEY !== TAB.k) return; if (tabBusy()) return tabSoon(3000); try { if (tabPull()) { theme(); render(); } } catch (e) { oops(e, 'another tab'); } }, ms); };
addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) tabSoon(300); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) tabSoon(50); }); addEventListener('pageshow', (e) => { if (e.persisted) tabSoon(50); });
