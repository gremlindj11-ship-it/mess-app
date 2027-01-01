// Mess · adapt.js · Mess arranges itself around what the student opens most. Sofia, 29 Dec 2026: "that kind of intelligent and adaptive
// thinking ... If people are using things more often than others", and on the card "letter b but have option on settings for everywhere":
// Practise, the Toolbox and Find anything do it from the start; Home, Learn and Placement only once switched on in Make it yours.
// The rules (knowledge/claude/adapt.md): the four places and three symbols never move. Nothing changes until something has been opened five
// times (three for tools and searches), and only the last three weeks count. A change lands when Mess is next opened, never under a finger. What
// moved carries one small mark: it says why, puts it back for good, or keeps it. Nothing clinical is ever chosen by use.
// All kept on this device in db.adapt (adNow says what), apart from the weekly counts in uses.js; nothing here is ever sent.
// Fetched after ways.js, before the pages that use it (phonehome.js). Styles: adapt.css. Tests: tests/adapt.test.js.
const AD_DAYS = 21, AD_USE = 5, AD_FEW = 3, AD_OPT = ['home', 'learn', 'place'], AD_LAB = { prac: 'Practise', tools: 'Toolbox', find: 'Find anything', home: 'Home', learn: 'Learn', place: 'Placement' };
const AD_SVG = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`, AD_UP = AD_SVG('<path d="M12 18V8M7.500 12.500 12 8l4.500 4.500M6 4.500h12"/>'), AD_PIN = AD_SVG('<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>');
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/adapt.css'; document.head.append(l); }
const adDay = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const AD_ID = /^(way|topic|calc|link|do):.{1,90}$/, AD_CH = /^(order|tool|find|main|usual|lately|place|tuck|tuck:.{1,30})$/, adIsDay = (x) => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x);
// What is saved, with anything odd left out (it may come from an old or altered backup).
//   off all of it off · on the opt-in places · no the others switched off · since first day counted · n { id: { day: times } } · last topics, newest first
//   back changes put back for good · keep changes kept, as they were · hid { way: day it was tucked away } · was the last arrangement, so two close counts don't swap every day
function adNow() {
  const o = db.adapt && typeof db.adapt === 'object' && !Array.isArray(db.adapt) ? db.adapt : {}, obj = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, ids = (x) => Array.isArray(x) ? x.filter(i => typeof i === 'string' && AD_ID.test(i)).slice(0, 12) : [], old = adDay(AD_DAYS - 1), today = adDay();
  const r = { off: o.off === true, on: {}, no: {}, since: adIsDay(o.since) && o.since <= today ? o.since : today, n: {}, last: Array.isArray(o.last) ? o.last.filter(t => typeof t === 'string' && t.length < 90).slice(0, 8) : [], back: {}, keep: {}, hid: {}, was: {} };
  for (const k in AD_LAB) { if (obj(o.on)[k] === true) r.on[k] = true; if (obj(o.no)[k] === true) r.no[k] = true; }
  for (const [id, days] of Object.entries(obj(o.n))) { if (!AD_ID.test(id)) continue; const d = {}; for (const [k, v] of Object.entries(obj(days))) if (adIsDay(k) && k >= old && k <= today && Number.isInteger(v) && v > 0) d[k] = Math.min(v, 99); if (Object.keys(d).length) r.n[id] = d; }
  for (const k of Object.keys(obj(o.back))) if (AD_CH.test(k)) r.back[k] = true;
  for (const [k, v] of Object.entries(obj(o.keep))) if (AD_CH.test(k) && !r.back[k]) r.keep[k] = v === true ? true : ids(v);
  for (const [k, v] of Object.entries(obj(o.hid))) if (adIsDay(v) && k.length < 30) r.hid[k] = v;
  for (const k of ['order', 'tool', 'find', 'usual']) r.was[k] = ids(obj(o.was)[k]);
  return r;
}
const adOn = (a, page) => !a.off && !a.no[page] && (!AD_OPT.includes(page) || !!a.on[page]);
const adSum = (a, id) => Object.values(a.n[id] || {}).reduce((x, y) => x + y, 0);
const adTimes = (n) => n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times';
// ---------- one thing that can be opened: its name, what it is, and what opens it. Null when it has gone, or its page is off.
function adItem(id) {
  const i = id.indexOf(':'), k = id.slice(0, i), v = id.slice(i + 1), pg = db.pages;
  if (k === 'way') { const w = pg.Practice !== false && typeof WAYS === 'object' && wayAll().find(w => w[0] === v); return w && wayOn(v) ? { t: w[1], s: 'Practise', a: v === 'Games' ? 'go' : 'goto', v: v === 'Games' ? v : 'Practice/' + v } : null; }
  if (k === 'topic') return TOPICS.has(v) ? { t: v, s: TOPICS.get(v).area || 'Topic', a: 'topicopen', v } : null;
  if (k === 'calc') { const c = pg.Tools !== false && CALCS.find(c => c.id === v); return c ? { t: c.name, s: 'Calculator', a: 'winopen', v } : null; }
  if (k === 'link') { const l = pg.Links !== false && LINKS.find(l => l.name === v); return l ? { t: l.name, s: 'Link', url: l.url } : null; }
  if (v === 'lec') return { t: 'Bring your work in', s: 'Notes, slides, flashcards', a: 'lecopen', v: '' };
  if (v === 'candle') return petOn() ? { t: 'Focus candle', s: 'Timer', a: 'petfocus', v: '' } : null;
  if (v === 'note') return pg.Placement !== false ? { t: 'Quick note', s: 'A blank page for the ward', a: 'go', v: 'Note' } : null;
  return null;
}
const adBtn = (id, cls, small) => { const x = adItem(id), out = x && x.url ? ' <span aria-hidden="true">↗</span>' : ''; if (!x) return ''; const inn = small ? `<b>${esc(x.t)}${out}</b><span class="s m">${esc(x.s)}</span>` : esc(x.t) + out; return x.url ? `<a class="${cls}" href="${esc(x.url)}" target="_blank" rel="noopener" data-open="${esc(x.t)}">${inn}</a>` : `<button class="${cls}" data-a="${x.a}" data-v="${esc(x.v)}">${inn}</button>`; };
// The most opened, at least min times. The order it had stays until something is ahead by two, so close counts don't swap places every day.
function adTop(a, ids, min, k, was) {
  const l = ids.filter(i => adSum(a, i) >= min && adItem(i)).sort((x, y) => adSum(a, y) - adSum(a, x)), old = was.filter(i => l.includes(i)), r = [...old, ...l.filter(i => !old.includes(i))];
  for (let i = 1; i < r.length; i++) for (let j = i; j > 0 && adSum(a, r[j]) >= adSum(a, r[j - 1]) + 2; j--) [r[j], r[j - 1]] = [r[j - 1], r[j]];
  return r.slice(0, k);
}
// ---------- what it all comes to. Worked out when Mess opens and on a new day, then left alone.
let AD = null, AD_DB = null; // the arrangement on screen, and the save it was worked out from
const adName = (id) => (adItem(id) || {}).t || '', adNames = (l) => l.map(adName).filter(Boolean).join(', '), adWay = (k) => (WAYS.find(w => w[0] === k) || [])[1] || k;
function adMake() {
  const a = adNow(), ch = {}, r = { day: adDay(), ch, order: [], tuck: [], tool: [], find: [], main: '', usual: [], lately: [], place: false }, live = (page, id) => adOn(a, page) && !a.back[id], ids = Object.keys(a.n), sum = (i) => adSum(a, i), times = (i) => `You opened ${adName(i)} ${adTimes(sum(i))} in the last 3 weeks.`;
  const list = (id, page, all, min, k) => { if (!live(page, id)) return []; const kept = a.keep[id]; return Array.isArray(kept) && kept.length ? kept.filter(adItem).slice(0, k) : adTop(a, all, min, k, a.was[id] || []); };
  const ways = ids.filter(i => i.startsWith('way:')), tools = ids.filter(i => /^(calc|link|do):/.test(i) && i !== 'do:note'), mostly = (l) => `Opened most in the last 3 weeks: ${l.map(i => `${adName(i)}, ${adTimes(sum(i))}`).join('; ')}.`;
  // Practise: the ways used most come first, and one not opened for three weeks waits under More ways
  { const l = list('order', 'prac', ways, AD_USE, 7).map(i => i.slice(4)), at = WAYS.map(w => w[0]).filter(wayOn); if (l.length && [...l, ...at.filter(k => !l.includes(k))].join() !== at.join()) { r.order = l; ch.order = { page: 'prac', say: `${adWay(l[0])} comes first on Practise`, short: adWay(l[0]) + ' first', why: 'The ways are in the order you use them. ' + (sum('way:' + l[0]) ? times('way:' + l[0]) : 'You asked for it to stay.') }; }
    const hid = {}; if (adOn(a, 'prac') && a.since <= adDay(AD_DAYS) && (ways.reduce((n, i) => n + sum(i), 0) >= AD_USE)) { const on = wayAll().map(w => w[0]).filter(wayOn); let left = on.length;
      for (const k of on) { const n = sum('way:' + k); if (a.back['tuck:' + k] || left <= 2) continue; if (a.hid[k] ? n < AD_FEW || a.keep.tuck : !n) { left--; hid[k] = a.hid[k] || adDay(); r.tuck.push(k); } } }
    if (r.tuck.length) { const t = r.tuck.map(adWay), one = t.length === 1, say = one ? t[0] : t.length > 3 ? `${t[0]}, ${t[1]} and ${t.length - 2} more` : t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1]; ch.tuck = { page: 'prac', say: `${say} ${one ? 'is' : 'are'} under More ways`, short: (one ? t[0] : t.length) + ' tucked away', why: `You hadn’t opened ${one ? 'it' : 'them'} for 3 weeks, so ${one ? 'it' : 'they'} moved out of the way. Still one tap away, and open one three times and it comes back by itself.`, fresh: Object.values(hid).some(d => d > adDay(7)) }; }
    a.hid = hid; }
  const put = (id, page, l, say, short, why) => { if (l.length) ch[id] = { page, say, short, why }; return l; }, pins = (i) => i.startsWith('link:') && db.pins[i.slice(5)];
  r.tool = put('tool', 'tools', list('tool', 'tools', tools.filter(i => !pins(i)), AD_FEW, 3), 'Your usual tools are on top', '', ''); if (r.tool.length) Object.assign(ch.tool, { say: 'Your usual: ' + adNames(r.tool), short: adNames(r.tool) + ' on top', why: mostly(r.tool) + ' They are copies: the lists underneath never change order.' });
  r.find = put('find', 'find', list('find', 'find', ids, AD_FEW, 4), 'Find anything opens on what you open most', 'opens on what you open most', ''); if (r.find.length) ch.find.why = mostly(r.find) + ' Typing still finds everything.';
  // Home, only when asked: where they usually start is the first card (a phone), and the rest sit in a row of copies
  { const all = [...ways, ...tools, ...(a.n['do:note'] ? ['do:note'] : [])], top = list('main', 'home', all, AD_USE, 1)[0] || '', ph = isPhone(); if (top && ph) { r.main = top; ch.main = { page: 'home', say: `${adName(top)} is the first thing on Home`, short: adName(top) + ' first', why: sum(top) ? times(top) : 'You asked for it to stay.' }; }
    r.usual = put('usual', 'home', list('usual', 'home', all.filter(i => i !== r.main), AD_USE, ph ? 2 : 4), '', '', ''); if (r.usual.length) Object.assign(ch.usual, { say: 'Your usual: ' + adNames(r.usual), short: 'your usual ' + (r.usual.length === 1 ? 'one' : r.usual.length) + ' in a row', why: mostly(r.usual) + ' They are copies: each is still in its own place too.' }); }
  if (live('learn', 'lately')) { const half = db.resume && db.resume.n; r.lately = a.last.filter(t => t !== half && TOPICS.has(t) && (a.n['topic:' + t] || a.keep.lately)).slice(0, isPhone() ? 2 : 4); if (r.lately.length) ch.lately = { page: 'learn', say: 'Yours lately: ' + r.lately.join(', '), short: 'the topics you opened last on top', why: 'The topics you opened last. The full list underneath stays as it was.' }; }
  if (live('place', 'place')) { const old = adDay(AD_DAYS - 1), n = db.cases.filter(c => c && c.kind && typeof c.on === 'string' && c.on >= old).length; if (n >= AD_USE || a.keep.place) { r.place = true; ch.place = { page: 'place', say: 'Placement opens on a blank note', short: 'opens on a blank note', why: n ? `You logged ${adTimes(n)} in the last 3 weeks, so the note comes first. Your logs are one tap away.` : 'You asked for it to stay.' }; } }
  a.was = { order: r.order.map(k => 'way:' + k), tool: r.tool, find: r.find, usual: r.usual };
  if (!SAMPLE && (db.adapt || ids.length)) db.adapt = a; AD = r; AD_DB = db; return r;
}
const adS = () => AD && AD_DB === db ? AD : adMake();
// ---------- counting: one for each time a thing is opened, only its name and the day
function adCount(id) {
  if (SAMPLE || !AD_ID.test(id)) return; const a = adNow(), d = adDay(), x = a.n[id] = a.n[id] || {}; x[d] = Math.min(99, (x[d] || 0) + 1); if (!db.adapt) a.since = d;
  if (id.startsWith('topic:')) { const t = id.slice(6); a.last = [t, ...a.last.filter(y => y !== t)].slice(0, 8); }
  const ids = Object.keys(a.n); if (ids.length > 80) { const at = (i) => Object.keys(a.n[i]).sort().pop(); ids.sort((p, q) => at(p) < at(q) ? -1 : 1).slice(0, ids.length - 80).forEach(i => delete a.n[i]); } // a long list of topics opened once is no use to anyone
  db.adapt = a; save();
}
// Where the student is now. A way counts when it was picked, not when a computer shows one because Practise was opened.
const adAt = () => ui.page === 'Topics' ? ui.topic && TOPICS.has(ui.topic) ? 'topic:' + ui.topic : '' : ui.page === 'Games' ? 'way:Games' : ui.page === 'Note' ? 'do:note' : ui.page === 'Practice' && !ui.prHome && !ui.ways ? 'way:' + (/^(On call|Pharmacy|Bedside)$/.test(ui.mode) ? 'Games' : ui.mode) : '';
let AD_AT = adAt(), AD_PG = ui.page;
{ const draw = render; render = function () {
  if (AD && AD.day !== adDay() && ui.page !== AD_PG) adMake(); AD_PG = ui.page; // a new day, and not while they are looking at the page
  const at = adAt(); if (at !== AD_AT) { AD_AT = at; if (at && !ui.adOwn) adCount(at); } const r = draw.apply(this, arguments); if (isPhone()) adPaint(); /* a computer's list is laid out after this (lqLay, home/lpprac.js) */ return r;
}; }
{ const w = act.winopen; act.winopen = (v) => { if (CALCS.some(c => c.id === v)) adCount('calc:' + v); return w(v); }; const l = act.lecopen; act.lecopen = (v) => { adCount('do:lec'); return l(v); }; const f = act.petfocus; act.petfocus = (v) => { adCount('do:candle'); return f(v); }; }
document.addEventListener('click', (e) => { const o = e.target.closest && e.target.closest('[data-open]'); if (o && LINKS.some(l => l.name === o.dataset.open)) adCount('link:' + o.dataset.open); }, true);
// ---------- the mark, and what it says (a sheet in toolbox.js)
const adMk = (id) => { const s = adS(), k = s.ch[id] && !!adNow().keep[id]; return s.ch[id] ? `<button class="admk" data-a="adwhy" data-v="${esc(id)}" aria-label="${k ? 'Kept here by you' : 'Mess moved this'}. Why?" title="${k ? 'Kept here by you' : 'Mess moved this'}. Why?">${k ? AD_PIN : AD_UP}</button>` : ''; };
function adWhy() {
  const c = adS().ch[ui.adw], k = !!adNow().keep[ui.adw]; if (!c) return '<p>It has been put back.</p>';
  return `<p class="adsay">${esc(c.say)}</p><p>${esc(c.why)}</p><div class="adgo"><button class="btn pri" data-a="adback" data-v="${esc(ui.adw)}">Put it back</button><button class="btn" data-a="adkeep" data-v="${esc(ui.adw)}" aria-pressed="${k}">${k ? 'Kept here. Let it move again' : 'Always keep it here'}</button></div><p><button class="tlink" data-a="toolbox" data-v="yours">See everything Mess has arranged</button></p>`;
}
const adSw = (a, v, on, t, s) => `<button class="wayrow adsw" role="switch" aria-checked="${on}" data-a="${a}" data-v="${v}"><span><b>${t}</b><small>${esc(s)}</small></span><i class="waysw" aria-hidden="true"></i></button>`, adCap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const AD_OFFER = { home: 'Off. Would start with what you usually open', learn: 'Off. Would put the topics you opened last on top', place: 'Off. Would open on the full-screen quick note, if you log often' }, AD_WAIT = { home: 'Nothing yet', learn: 'No topics opened yet', place: 'Waits until you have logged five times in 3 weeks' };
// The part of Make it yours.
function adYours() {
  const a = adNow(), s = adS(), by = (p) => Object.values(s.ch).filter(c => c.page === p).map(c => c.short), any = Object.keys(s.ch).length, pg = { prac: 'Practice', learn: 'Topics', place: 'Placement' }, l = Object.keys(AD_LAB).filter(p => !pg[p] || db.pages[pg[p]] !== false);
  return `<h3>What Mess arranges</h3><div class="waylist">${adSw('adall', '', !a.off, 'Let Mess arrange things for you', a.off ? 'Off. Everything stays where it started' : 'What you use most moves within reach. It only counts on this device')}${a.off || !ui.adWhere ? '' : l.map(p => adSw('adplace', p, adOn(a, p), AD_LAB[p], adOn(a, p) ? by(p).length ? adCap(by(p).join(', ')) : AD_WAIT[p] || 'Nothing yet' : AD_OFFER[p] || 'Off. Left as it was')).join('')}</div>${a.off ? '' : `<button class="tlink adwh" data-a="adwhere" aria-expanded="${!!ui.adWhere}">${ui.adWhere ? 'Show less' : 'Choose where'}</button>`}
${!a.off && !ui.adWhere ? '' : `<p class="adnote">${!a.off && !any ? 'Mess waits until you have used something a few times. ' : ''}Changes show the next time you open Mess. Nothing is sent anywhere.</p>${Object.keys(a.n).length || Object.keys(a.back).length ? '<p><button class="tlink" data-a="adforget">Forget what it has learned</button></p>' : ''}`}${db.pages.Placement === false ? '' : `<h3>Writing on placement</h3><div class="waylist">${adSw('sugset', '', db.logSug === true, 'Suggest words while I write', db.logSug === true ? 'A row under the box offers the next word' : 'Off. The box stays plain')}${adSw('seenauto', '', db.seenAuto !== false, 'My notes pick tonight’s 5 minutes', db.seenAuto !== false ? 'Home has a topic from today’s notes that evening' : 'Off. Only when you ask for it')}</div>`}`;
}
const adSet = (f) => { const a = adNow(); f(a); db.adapt = a; adMake(); save(); render(); }, adUndo = (say) => { const was = JSON.stringify(db.adapt || null); return () => undoToast(say, () => { db.adapt = JSON.parse(was); adMake(); }); };
Object.assign(act, {
  sugset: () => { db.logSug = db.logSug !== true; save(); render(); const b = document.querySelector('[data-a="sugset"]'); if (b) b.focus({ preventScroll: true }); },
  adwhere: () => { ui.adWhere = !ui.adWhere; render(); const b = document.querySelector('.adwh'); if (b) b.focus({ preventScroll: true }); },
  adwhy: (v) => { ui.adw = v; if (typeof TB === 'object') TB.why[2] = v === 'tool' ? 'home' : ''; act.toolbox('why'); },
  adback: (v) => { if (!AD_CH.test(v)) return; const say = adUndo('Put back. Mess won’t move it again.'); ui.tbx = v === 'tool' ? 'home' : null; const hid = adS().tuck; adSet(a => { if (v === 'tuck') hid.forEach(k => { a.back['tuck:' + k] = true; }); else a.back[v] = true; delete a.keep[v]; }); say(); },
  adkeep: (v) => { const s = adS(); if (!s.ch[v]) return; adSet(a => { if (a.keep[v]) delete a.keep[v]; else a.keep[v] = v === 'order' ? s.order.map(k => 'way:' + k) : v === 'main' ? [s.main] : ['tool', 'find', 'usual'].includes(v) ? s[v] : true; }); },
  adall: () => adSet(a => { a.off = !a.off; }),
  adplace: (p) => { if (!AD_LAB[p]) return; adSet(a => { const on = !adOn(a, p); if (AD_OPT.includes(p)) { if (on) a.on[p] = true; else delete a.on[p]; } else if (on) delete a.no[p]; else a.no[p] = true; if (on) for (const k of Object.keys(a.back)) if ({ order: 'prac', tool: 'tools', find: 'find', main: 'home', usual: 'home', lately: 'learn', place: 'place' }[k.startsWith('tuck:') ? 'order' : k] === p) delete a.back[k]; }); }, // switched on again, it may arrange again
  adforget: () => { const say = adUndo('Forgotten. Everything is back where it started.'); adSet(a => { a.n = {}; a.last = []; a.back = {}; a.keep = {}; a.hid = {}; a.since = adDay(); }); say(); },
  adlogs: () => { ui.adOwn = true; ui.adNote = false; go('Placement'); ui.adOwn = false; }
});
// ---------- Practise
const adHid = (k) => adS().tuck.includes(k), adWays = (l) => { const o = adS().order, at = (w) => { const i = o.indexOf(w[0]); return i < 0 ? 99 : i; }; return l.filter(w => !adHid(w[0]) || (!isPhone() && ui.page === 'Practice' && !ui.prHome && ui.mode === w[0])).map((w, i) => [w, i]).sort((x, y) => at(x[0]) - at(y[0]) || x[1] - y[1]).map(x => x[0]); }; // the one a computer has open stays in its list
const adLead = () => { const k = adS().order[0]; return k && k !== 'Questions' && wayOn(k) ? k : ''; };
const adTucked = () => { const c = adS().ch.tuck; return c && c.fresh ? `<div class="adtuck">${adMk('tuck')}<span>${esc(c.say)}. Not opened for 3 weeks.</span><button class="tlink" data-a="adback" data-v="tuck">Put back</button></div>` : ''; }; // said for a week, then only under More ways and in Make it yours
{ const set = act.wayset; act.wayset = (v) => { if (wayOn(v) && adHid(v)) { adSet(a => { a.back['tuck:' + v] = true; }); return wayFocus(v); } const r = set(v); if (wayOn(v)) { const a = adNow(); a.back['tuck:' + v] = true; db.adapt = a; save(); } return r; }; } // one they switched on themselves is never tucked away
// On a computer Practise opens on the way they use most, until they pick another.
{ const g = act.go; let picked = false; act.go = (v) => { if (v === 'Practice' && !isPhone() && !picked && AD_AT.slice(0, 4) !== 'way:') { const k = adS().order[0]; if (k && k !== 'Games' && wayOn(k) && !(ui.q.stage === 'session' || ui.o.stage === 'live')) ui.mode = k; picked = true; } if (v === 'Placement' && adS().place && ui.page !== 'Placement') { ui.adNote = true; ui.adOwn = true; go('Note'); ui.adOwn = false; return; } ui.adNote = false; return g(v); }; }
// ---------- Find anything: before a word is typed, what they open most
const adFind = () => { const l = adS().find; return l.length ? `<div class="adhd"><b>You often open</b>${adMk('find')}</div>${l.map(i => adBtn(i, 'hfindhit', true)).join('')}` : ''; };
{ const out = hfindOut; hfindOut = function (v) { return !String(v || '').trim() && ui.adFind ? adFind() : out(v); }; }
document.addEventListener('focusin', (e) => { const t = e.target, o = document.getElementById('hfindout'); if (!o) return; if (t.id === 'hfind') { if (!t.value.trim() && !ui.adFind) { ui.adFind = true; o.innerHTML = hfindOut(''); } } else if (ui.adFind && !ui.hfindQ && !t.closest('.topfind')) findShut(); });
// ---------- Toolbox, Home, Learn and the note
const adRow = (id, l) => l.length ? `<section class="adusual" aria-label="${id === 'lately' ? 'Yours lately' : 'Your usual'}"><div class="adhd"><b>${id === 'lately' ? 'Yours lately' : 'Your usual'}</b>${adMk(id)}</div><div class="adchips">${l.map(i => adBtn(i, 'adchip')).join('')}</div></section>` : '';
const adTools = () => adRow('tool', adS().tool), adHome = () => adRow('usual', adS().usual), adLately = () => adRow('lately', adS().lately.map(t => 'topic:' + t));
// The first card on a phone's Home. A set, a station or a paper left part-way still comes first, and so does a new student's first story.
const adMain = () => { const id = adS().main, x = id && adItem(id); if (!x || x.url || dayOne() || ui.q.stage === 'session' || ui.o.stage === 'live' || (typeof examLive === 'function' && examLive())) return ''; return `<section class="phmain phgo1 mcard" aria-label="Where you usually start"><div><span><b>${esc(x.t)}</b><small>Where you usually start</small></span></div>${adMk('main')}${phPlay(x.a, x.v, 'Open ' + x.t)}</section>`; };
const adNoteTop = () => ui.adNote ? `<div class="adtuck adlogs"><button class="btn sm" data-a="adlogs">Your logs</button>${adMk('place')}</div>` : '';
// A mark beside each way that moved up, on a computer's list and a phone's: the row is a button, so the mark sits next to it.
function adPaint() {
  if (ui.page !== 'Practice') return; const o = adS().order; if (!o.length) return; const at = WAYS.map(w => w[0]).filter(wayOn), up = o.filter((k, i) => i < at.indexOf(k));
  for (const k of up.length ? up : o.slice(0, 1)) { const b = document.querySelector(`#app .lp-prac .lpi[data-v="${k}"], #app .phl .phr[data-v="${k === 'Games' ? k : 'Practice/' + k}"]`); if (!b || b.parentElement.querySelector(':scope>.admk') && !b.matches('.lpi')) continue; if (b.matches('.lpi')) { const w = document.createElement('div'); w.className = 'adline'; b.replaceWith(w); w.append(b); w.insertAdjacentHTML('beforeend', adMk('order')); } else { b.parentElement.classList.add('adline'); b.insertAdjacentHTML('afterend', adMk('order')); } }
}
