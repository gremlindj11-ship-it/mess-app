// Mess · looks.js · Look-ups: what a ward note said to look up, answered one at a time in the evening, shown on its topic, and asked back as an
// ordinary flashcard three days later. Sofia, 26 Dec 2026: "how can we think about notes more.. HUGE part". The plan and its evidence:
// knowledge/claude/notes-plan.md and notes-come-back-brief.md. lookUps, lookTodo (links.js) and lookAny (placement.js) load this the first
// time a log has one. Stored on the log: looked [{ was, q, a, topic, step, on }] and lookSkip [was]. The note is the truth and the card
// (card.from) a copy. Only the question and the answer ever leave the note, nothing here goes to an AI, and Mess never guesses which step
// of a story answers a question: the student opens the one they want. Tests: tests/notes-back.test.js.
const LK_DAYS = 3, LK_SHOW = 5, LK_DRAFT = 'medos.lookdraft';
// Taking a name out is often not enough, so an age or a sex is asked about too. "It's fine" passes it.
const LK_AGE = [/\b\d{1,3}[ -]?(?:yo|y\/o|years?[ -]olds?)\b/i, /\b\d{2,3} ?[MF]\b/, /\b[MF] ?\d{2}\b/, /\b\d{2}[mf]\b/, /\b(?:a|an|the|this|that|my|our|his|her|elderly|old|older|young) (?:man|woman|lady|gentleman|boy|girl)\b/i];
let LKD = null;
const lookCase = (id) => db.cases.find(c => c.id === id), lookGot = (id, was) => { const c = lookCase(id); return c && Array.isArray(c.looked) && c.looked.find(e => e && e.was === was) || null; };
const lookKeep = () => { try { if (LKD && !LKD.old && (LKD.a.trim() || LKD.q !== LKD.was)) localStorage.setItem(LK_DRAFT, JSON.stringify(LKD)); else localStorage.removeItem(LK_DRAFT); } catch (e) { } };
const lookGuess = (id, was) => [...new Set([...topicsIn(was), ...caseTags(lookCase(id) || {})])].filter(n => TOPICS.has(n)).slice(0, 4);
// Which question the page is on: the one asked for, or the newest still waiting. What was typed and not kept is still there after a reload.
function lookFind() {
  const todo = lookTodo(), w = ui.look, e = w && lookGot(w.id, w.was), hit = w && (e || todo.find(x => x.id === w.id && x.q === w.was)) ? w : todo[0] && { id: todo[0].id, was: todo[0].q };
  if (!hit) { LKD = null; return todo; }
  if (LKD && LKD.id === hit.id && LKD.was === hit.was && LKD.old === (hit === w && !!e)) return todo;
  if (hit === w && e) { LKD = { id: hit.id, was: hit.was, q: e.q, a: e.a, topic: TOPICS.has(e.topic) ? e.topic : '', step: e.step, fine: [], old: true }; return todo; }
  LKD = { id: hit.id, was: hit.was, q: hit.was, a: '', topic: lookGuess(hit.id, hit.was)[0] || '', step: '', fine: [], old: false };
  try { const d = JSON.parse(localStorage.getItem(LK_DRAFT) || 'null'); if (d && d.id === hit.id && d.was === hit.was && typeof d.q === 'string' && typeof d.a === 'string') Object.assign(LKD, { q: d.q, a: d.a, topic: TOPICS.has(d.topic) ? d.topic : '', step: typeof d.step === 'string' ? d.step : '', fine: Array.isArray(d.fine) ? d.fine : [] }); } catch (x) { }
  return todo;
}
const lookFlag = () => { const t = LKD.q + '\n' + LKD.a, f = flagIn(t, LKD.fine); if (f) return { ...f, no: 'It isn’t' }; if (!LKD.tried) return null; let s = t; LKD.fine.forEach(x => { s = s.split(x).join(' '); }); for (const re of LK_AGE) { const m = s.match(re); if (m) return { it: m[0], what: 'Make it about the condition, not the patient.', no: 'It’s fine' }; } return null; };
const lookWarn = () => { const f = lookFlag(); return f ? `<p>${f.what}</p><button class="tlink" data-a="lookfine">${f.no}</button>` : ''; };
const lookSteps = (n) => n && topicReady(n) ? sideSteps(n) : []; // only a live story: a draft is never used here
const lookLine = (x) => `<button class="lookrow" data-a="lookpick" data-v="${esc(x.id + '\u0001' + x.q)}"><span>${esc(x.q)}</span><small>${esc(lookDay(x.on))}</small></button>`;
function lookTopicRow() {
  const n = LKD.topic;
  if (!ui.lookPick && n) return `<p class="lkgoes"><span class="m">Goes with</span> <b>${esc(n)}</b> <button class="tlink" data-a="looktopics">Change</button></p>`;
  if (!ui.lookPick) return '<p class="lkgoes"><button class="tlink" data-a="looktopics">Pick a topic</button></p>';
  const q = (ui.lookQ || '').trim(), l = q ? findAll(q).topics.slice(0, 6).map(h => h.t.name) : lookGuess(LKD.id, LKD.was);
  return `<div class="lookbox"><label class="l" for="lkt">Goes with</label><input class="f" id="lkt" data-looktopic autocomplete="off" placeholder="Search topics" value="${esc(ui.lookQ || '')}"><div id="lktl">${lookPicks(l, q)}</div></div>`;
}
const lookPicks = (l, q) => l.map(n => `<button class="lookrow" data-a="looktopic" data-v="${esc(n)}"><span>${esc(n)}</span></button>`).join('') + (q && !l.length ? '<p class="s m">Nothing by that name.</p>' : '') + '<button class="tlink" data-a="looktopic" data-v="">No topic</button>';
function lookFolds() {
  const n = LKD.topic, st = lookSteps(n); if (!n) return ''; if (!st.length) return `<p><button class="tlink" data-a="hfindgo" data-v="${esc(n)}">Open ${esc(n)}</button></p>`;
  const seen = new Set();
  return `<div class="lkfolds" role="group" aria-label="${esc(n)}, step by step">${st.map((s, k) => { const on = s.h === LKD.step; return `<div class="lkfold${on ? ' on' : ''}"><button data-a="lookfold" data-v="${k}" aria-expanded="${on}"><span>${esc(s.h)}</span><i aria-hidden="true"></i></button>${on ? `<ul class="nlist">${s.pts.filter(ptT).map(p => `<li>${storyText(ptT(p), n, seen)}</li>`).join('')}</ul>` : ''}</div>`; }).join('')}</div>`;
}
function lookPage() {
  if (isPhone()) PH_ON = 1;
  const todo = lookFind(), crumb = pCrumb([{ t: 'Placement', a: 'go', v: 'Placement' }, { t: 'To look up' }]);
  if (!LKD) return `<section class="lkp">${crumb}<h1 id="lkh" tabindex="-1">All done</h1><p class="m">Nothing left to look up.</p><p><button class="btn" data-a="go" data-v="Placement">Back to Placement</button></p></section>`;
  const c = lookCase(LKD.id), rest = todo.filter(x => !(x.id === LKD.id && x.q === LKD.was)), near = rest.slice(0, LK_SHOW - 1), older = rest.slice(LK_SHOW - 1), st = lookSteps(LKD.topic).some(s => s.h === LKD.step);
  return `<section class="lkp">${crumb}<h1 id="lkh" tabindex="-1">${LKD.old ? 'Your answer' : 'To look up'}</h1>
  <textarea id="lkq" class="lkq" data-look="q" rows="1" maxlength="300" aria-label="Your question">${esc(LKD.q)}</textarea>
  <p class="s"><button class="tlink" data-a="caseopen" data-v="${esc(LKD.id)}">From your note${lookDay(c.on) ? ', ' + lookDay(c.on) : ''}</button></p>
  <div class="lktwo"><div>${lookTopicRow()}${lookFolds()}</div><div>
  <label class="l" for="lka">Your answer</label><textarea id="lka" class="f" data-look="a" rows="4" maxlength="2000" placeholder="In your own words">${esc(LKD.a)}</textarea>
  <div class="qnwarn lkwarn" id="lkwarn" role="alert">${lookWarn()}</div>
  <p class="s m" id="lkwhere">${st ? `Sits under “${esc(LKD.step)}”` : ''}</p>
  <div class="row lkgo"><button class="btn pri" data-a="lookkeep">${LKD.old ? 'Save' : 'Keep'}</button>${LKD.old ? '<button class="tlink" data-a="lookback">Cancel</button>' : '<button class="tlink" data-a="lookleave">Leave it</button>'}</div>
  ${rest.length && !LKD.old ? `<div class="lkrest"><h2>Also waiting</h2>${near.map(lookLine).join('')}${older.length ? `<details class="dd ddinline"${ui.lookOld ? ' open' : ''} data-lookold><summary class="tlink">${older.length} older ▾</summary>${older.map(lookLine).join('')}<button class="tlink" data-a="lookall">Leave them all</button></details>` : ''}</div>` : ''}</div></div></section>`;
}
// ---- the one place an answer is written: the note, and the card that copies it. An edit never touches when the card is next due.
function lookWrite(d) {
  const c = lookCase(d.id); if (!c) return ''; const was = d.was, q = d.q.trim().slice(0, 300), a = d.a.trim().slice(0, 2000), old = lookGot(d.id, was), card = (db.cards || []).find(k => k.from && k.from.id === d.id && k.from.was === was);
  const e = { was, q, a, topic: d.topic, step: lookSteps(d.topic).some(s => s.h === d.step) ? d.step : old && old.topic === d.topic ? old.step : '', on: old ? old.on : lookToday() };
  c.looked = old ? c.looked.map(x => x === old ? e : x) : [...(Array.isArray(c.looked) ? c.looked : []), e];
  if (card) { if (!a) db.cards = db.cards.filter(k => k !== card); else Object.assign(card, { f: q, b: a, topic: e.topic }); return ''; }
  if (!a || old && old.a) return ''; // no answer, nothing to ask back; and a card the student deleted stays deleted
  if (!addCard(q, a, 'Your note', e.topic)) return 'dup';
  const k = db.cards[db.cards.length - 1]; k.from = { id: d.id, was }; k.due = Date.now() + LK_DAYS * 864e5; return 'card';
}
const lookToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// Puts back exactly what was there: what these logs had, and their cards.
function lookSnap(ids) {
  const cs = ids.map(id => { const c = lookCase(id); return c && [id, c.looked, c.lookSkip]; }).filter(Boolean), mine = (k) => k.from && ids.includes(k.from.id), cards = (db.cards || []).filter(mine).map(k => ({ ...k })), d = LKD && { ...LKD }, at = ui.look;
  return () => { cs.forEach(([id, l, s]) => { const c = lookCase(id); if (!c) return; if (l) c.looked = l; else delete c.looked; if (s) c.lookSkip = s; else delete c.lookSkip; }); db.cards = [...(db.cards || []).filter(k => !mine(k)), ...cards]; LKD = d; ui.look = d ? { ...at, id: d.id, was: d.was } : at; if (LKD) LKD.tried = false; };
}
const lookNext = () => { LKD = null; ui.look = null; ui.lookPick = false; ui.lookQ = ''; lookKeep(); save(); render(); window.scrollTo(0, 0); const h = document.getElementById('lkh'); if (h) h.focus({ preventScroll: true }); };
const lookWarnPaint = () => { const w = document.getElementById('lkwarn'), h = lookWarn(); if (w && w.innerHTML !== h) w.innerHTML = h; return !!h; };
// A redraw never moves what was just tapped.
const lookStill = (sel, fn) => { const a = document.querySelector(sel), y = a && a.getBoundingClientRect().top; fn(); render(); const b = document.querySelector(sel); if (b) { if (y !== null) window.scrollBy(0, b.getBoundingClientRect().top - y); b.focus({ preventScroll: true }); } };
Object.assign(act, {
  lookpick: (v) => { const [id, was] = v.split('\u0001'); ui.look = { id, was }; ui.lookPick = false; ui.lookQ = ''; render(); window.scrollTo(0, 0); const h = document.getElementById('lkh'); if (h) h.focus({ preventScroll: true }); },
  looktopics: () => { ui.lookPick = true; ui.lookQ = ''; render(); const t = document.getElementById('lkt'); if (t) t.focus({ preventScroll: true }); },
  looktopic: (v) => { if (!LKD) return; if (LKD.topic !== v) { LKD.topic = TOPICS.has(v) ? v : ''; LKD.step = ''; } ui.lookPick = false; ui.lookQ = ''; lookKeep(); render(); const b = document.querySelector('[data-a="looktopics"]'); if (b) b.focus({ preventScroll: true }); },
  lookfold: (v) => { const s = LKD && lookSteps(LKD.topic)[+v]; if (s) lookStill(`[data-a="lookfold"][data-v="${+v}"]`, () => { LKD.step = LKD.step === s.h ? '' : s.h; lookKeep(); }); },
  lookfine: () => { const f = LKD && lookFlag(); if (!f) return; LKD.fine.push(f.it); lookKeep(); lookWarnPaint(); const b = document.querySelector('[data-a="lookkeep"]'); if (b) b.focus({ preventScroll: true }); },
  lookkeep: () => {
    if (!LKD) return; if (!LKD.q.trim()) return needText('lkq', 'Type the question first'); LKD.tried = true;
    if (lookWarnPaint()) { const q = document.getElementById('lkq'), w = document.getElementById('lkwarn'); if (q) q.focus({ preventScroll: true }); if (w) w.scrollIntoView({ block: 'nearest' }); return; }
    const back = lookSnap([LKD.id]), d = LKD, how = lookWrite(d), day = new Date(Date.now() + LK_DAYS * 864e5).toLocaleDateString('en-GB', { weekday: 'long' });
    if (d.old) act.lookback(); else lookNext();
    undoToast(d.old ? 'Saved.' : how === 'card' ? `Kept. It comes back on ${day}.` : how === 'dup' ? 'Kept. You already have a card on this.' : 'Kept, with no flashcard.', () => { back(); ui.page = 'Look'; });
  },
  lookleave: () => { if (!LKD) return; const back = lookSnap([LKD.id]), c = lookCase(LKD.id); c.lookSkip = [...(Array.isArray(c.lookSkip) ? c.lookSkip : []), LKD.was]; lookNext(); undoToast('Left. It’s still in your note.', () => { back(); ui.page = 'Look'; }); },
  lookall: () => { const l = lookTodo(), back = lookSnap([...new Set(l.map(x => x.id))]); l.forEach(x => { const c = lookCase(x.id); c.lookSkip = [...(Array.isArray(c.lookSkip) ? c.lookSkip : []), x.q]; }); lookNext(); undoToast(`Left all ${l.length}. They’re still in your notes.`, () => { back(); ui.page = 'Look'; }); },
  lookback: () => { const at = ui.look && ui.look.back, id = LKD && LKD.id; LKD = null; ui.look = null; ui.lookPick = false; save(); if (at && TOPICS.has(at)) { go('Topics'); act.topicopen(at); } else if (id) act.caseopen(id); else go('Placement'); }
});
document.addEventListener('input', (e) => {
  const d = e.target.dataset || {};
  if (d.look && LKD) { LKD[d.look] = e.target.value; lookKeep(); lookWarnPaint(); }
  if ('looktopic' in d) { ui.lookQ = e.target.value; const q = ui.lookQ.trim(), l = document.getElementById('lktl'); if (l) l.innerHTML = lookPicks(q ? findAll(q).topics.slice(0, 6).map(h => h.t.name) : lookGuess(LKD.id, LKD.was), q); }
});
document.addEventListener('toggle', (e) => { if (e.target.dataset && 'lookold' in e.target.dataset) ui.lookOld = e.target.open; }, true);
// ---- on a topic, always marked as theirs: under the step they had open, or after the story when there is none (or that step has been renamed)
const lookMine = (n) => db.cases.flatMap(c => (Array.isArray(c.looked) ? c.looked : []).filter(e => e && e.topic === n).map(e => ({ ...e, id: c.id })));
const lookCard = (e) => `<button class="lkmine" data-a="lookopen" data-v="${esc(e.id + '\u0001' + e.was)}"><b>${esc(e.q)}</b>${e.a ? `<span>${esc(e.a)}</span>` : ''}<small>You${lookDay(e.on) ? ', ' + lookDay(e.on) : ''}</small></button>`;
const lookAt = (n, h) => lookMine(n).filter(e => e.step === h).map(lookCard).join('');
function lookEnd(n) {
  const shown = typeof storyOn === 'function' && storyHas(n) && storyOn(n) ? sideSteps(n).map(s => s.h) : [], l = lookMine(n).filter(e => !e.step || !shown.includes(e.step)), todo = lookTodo().filter(x => lookGuess(x.id, x.q)[0] === n);
  return (l.length ? `<div><h3>You looked up</h3>${l.map(lookCard).join('')}</div>` : '') + (todo.length ? `<div><h3>You wanted to look this up</h3>${todo.slice(0, 3).map(x => `<button class="lp" data-a="lookopen" data-v="${esc(x.id + '\u0001' + x.q)}">${esc(x.q)}</button>`).join('')}</div>` : '');
}
// ---- on the log it came from
const lookNote = (c) => { const l = Array.isArray(c.looked) ? c.looked : []; return l.length ? `<div class="lknote"><h3>You looked up</h3>${l.map(e => lookCard({ ...e, id: c.id })).join('')}</div>` : ''; };
