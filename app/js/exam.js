// Mess · exam.js · Exam mode: a timed paper of Mess's own checked five-option questions, with nothing marked until the end.
// Sources for the shape: knowledge/claude/pastest-teardown.md (exam conditions, timer, pace, where the time went).
// The pace is the real AKT's: two papers of 100 questions, two hours each, so 72 seconds a question
// (medschools.ac.uk, AKT frequently asked questions, read 22 Dec 2026).
// Rules: nothing says right or wrong before the end; the clock only runs while the paper is on screen; answers can be changed;
// a closed tab loses nothing (db.exam); an unanswered question counts as a miss in the score but is never logged as one you got wrong.
// Loaded when Exam mode opens (examLoad in practice.js), so it costs nothing on any other page.

const EX_PACE = 72000, EX_SIZES = [10, 20, 40], EX_OPTS = 5;
const EX_CLOCKS = [['exam', 'Exam pace', 1], ['extra', '25% extra time', 1.25], ['none', 'No clock', 0]];
const exPool = () => itemQs().filter(Q => Q.kind === 'SBA' && Q.opts.length === EX_OPTS);
const exSet = () => { ui.exSet = ui.exSet || { n: 10, area: 'All', clock: 'exam' }; return ui.exSet; };
const exAreas = (all) => { const c = {}; all.forEach(Q => { c[Q.topic || 'Other'] = (c[Q.topic || 'Other'] || 0) + 1; }); return Object.keys(c).filter(a => c[a] >= EX_SIZES[0]).sort().map(a => [a, c[a]]); };
const exClock = (ms) => { const s = Math.max(0, Math.round(ms / 1000)), m = s / 60 | 0; return m + ':' + String(s % 60).padStart(2, '0'); };
const exWords = (ms) => { const s = Math.max(1, Math.round(ms / 1000)), m = s / 60 | 0, r = s % 60; return m ? m + ' min' + (r ? ' ' + r + ' s' : '') : r + ' s'; };
const exCount = (e) => Object.keys(e.pick).length;
// The paper, with its questions looked up fresh. One that has since been rewritten or taken down drops out, and nothing shifts.
function exPaper(e) { const by = new Map(itemQs().map(Q => [Q.id, Q])); return e.ids.map((id, i) => ({ i, Q: by.get(id), pick: e.pick[id], ms: e.ms[id] || 0, flag: !!e.flag[id], id })).filter(x => x.Q && (x.pick === undefined || x.Q.opts[x.pick] !== undefined)); }
// Which questions: the finals-style ones before the Warm-up ones, then least met first, no topic twice until every topic has had a turn, shuffled otherwise.
function exDraw(area, n) {
  const all = exPool().filter(Q => area === 'All' || (Q.topic || 'Other') === area).map(Q => ({ Q, seen: (itemRec(Q.item.n, Q.item.id) || []).length, r: Math.random(), w: Q.warm ? 1 : 0 })).sort((a, b) => a.w - b.w || a.seen - b.seen || a.r - b.r);
  const turn = {}; all.forEach(x => { x.t = turn[x.Q.tp] = (turn[x.Q.tp] || 0) + 1; });
  const got = all.sort((a, b) => a.w - b.w || a.t - b.t || a.seen - b.seen || a.r - b.r).slice(0, n); for (let i = got.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [got[i], got[j]] = [got[j], got[i]]; } return got.map(x => x.Q.id);
}

// ---------- before
function exStart() {
  const all = exPool(), s = exSet(), areas = exAreas(all); if (s.area !== 'All' && !areas.some(([a]) => a === s.area)) s.area = 'All';
  const have = s.area === 'All' ? all.length : areas.find(([a]) => a === s.area)[1], sizes = EX_SIZES.filter(n => n <= have); if (!sizes.length) return '<h1>Exam mode</h1><p class="m">There aren’t enough exam questions here yet.</p>'; if (!sizes.includes(s.n)) s.n = sizes[sizes.length - 1];
  const k = EX_CLOCKS.find(c => c[0] === s.clock)[2], live = examLive(), last = Array.isArray(db.exams) && db.exams[0], seg = (a, v, l, on) => `<button role="radio" aria-checked="${on}" class="seg${on ? ' on' : ''}" data-a="${a}" data-v="${esc(v)}">${esc(l)}</button>`;
  const mins = Math.round(s.n * EX_PACE * k / 60000);
  return `<h1>Sit a paper</h1><p class="exlead m">Nothing is marked until you finish.</p>
${live ? `<div class="card exlive"><div><b>You’re part-way through one</b><span class="m s">${exCount(live)} of ${live.ids.length} answered. The clock stopped when you left.</span></div><div class="row"><button class="btn pri" data-a="examback">Carry on</button><button class="btn" data-a="exdrop">Throw it away</button></div></div>` : ''}
<div class="exset"><h2 id="exh1">Questions</h2><div class="seg2" role="radiogroup" aria-labelledby="exh1">${sizes.map(n => seg('exn', String(n), String(n), n === s.n)).join('')}</div>
<h2 id="exh2">Clock</h2><div class="seg2" role="radiogroup" aria-labelledby="exh2">${EX_CLOCKS.map(([v, l]) => seg('exclock', v, l, v === s.clock)).join('')}</div>
<h2><label for="exarea">Subject</label></h2><select class="f" id="exarea" data-exarea><option value="All">Everything (${all.length} questions)</option>${areas.map(([a, c]) => `<option value="${esc(a)}"${a === s.area ? ' selected' : ''}>${esc(a)} (${c})</option>`).join('')}</select></div>
<button class="btn ${live ? '' : 'pri '}big" data-a="exgo">${live ? 'Start a new one' : 'Start'}${k ? ' · ' + mins + ' minutes' : ''}</button>
<p class="s m exnote">${k ? 'Exam pace is 72 seconds a question, the same as the real AKT. ' : ''}The clock stops if you leave the paper.${last ? ` Last time: ${last.ok} of ${last.n}.` : ''}${examWhole(db.exam) && db.exam.done ? ' <button class="tlink" data-a="exlast">Go over it again</button>' : ''}</p>`;
}

// ---------- during: the paper covers the whole screen
const exPaceOf = (e, n) => e.limit ? Math.min(n, Math.floor(e.used / (e.limit / n))) : 0;
function exBar(e, P) {
  const n = P.length, done = exCount(e), due = exPaceOf(e, n), gap = due - done, left = e.limit - e.used;
  const say = !e.limit ? done + ' answered' : left <= 0 ? 'Over time' : gap > 1 ? gap + ' behind pace' : gap < -1 ? -gap + ' ahead' : 'On pace';
  return { say, cls: e.limit && (left <= 0 || gap > 1) ? 'late' : '', done: done / n * 100, due: due / n * 100, clock: e.limit ? (left < 0 ? '+' + exClock(-left) : exClock(left)) : exClock(e.used) };
}
function exSheet(e, P) { // two sheets: the question list (also the last check before handing in), and time's up
  if (!ui.exSheet) return ''; const left = P.filter(x => x.pick === undefined).length, flags = P.filter(x => x.flag).length;
  const grid = `<div class="exgrid">${P.map((x, j) => `<button class="${x.pick === undefined ? '' : 'got'}${x.flag ? ' flagged' : ''}${j === e.i ? ' now' : ''}" data-a="exat" data-v="${j}" aria-label="Question ${j + 1}, ${x.pick === undefined ? 'not answered' : 'answered'}${x.flag ? ', flagged' : ''}">${j + 1}</button>`).join('')}</div>`;
  if (ui.exSheet === 'time') return `<div class="exsheet" role="dialog" aria-modal="true" aria-labelledby="exshh"><div class="mbox"><h2 id="exshh" tabindex="-1">Time’s up</h2><p>${left ? left + ' not answered.' : 'You answered them all.'} You can hand it in as it is, or carry on and see how far over you go.</p><div class="row"><button class="btn pri" data-a="exdone">Hand it in</button><button class="btn" data-a="exmore">Carry on</button></div></div></div>`;
  return `<div class="exsheet" role="dialog" aria-modal="true" aria-labelledby="exshh"><div class="mbox"><div class="ihead"><h2 id="exshh" tabindex="-1">${left ? left + ' not answered' : 'All answered'}${flags ? ', ' + flags + ' flagged' : ''}</h2><button class="btn sm" data-a="exshut" aria-label="Close" title="Close">×</button></div>${grid}<div class="row"><button class="btn pri" data-a="exdone">Hand it in</button><button class="btn" data-a="exshut">Back to the paper</button></div></div></div>`;
}
const EX_FLAG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-3 4 3 4H5"/></svg>';
function exLive(e) {
  const P = exPaper(e); if (!P.length) return ''; e.i = Math.max(0, Math.min(P.length - 1, e.i | 0)); const x = P[e.i], Q = x.Q, b = exBar(e, P), end = e.i === P.length - 1;
  return `<div class="exin"${ui.exSheet ? ' inert' : ''}><header class="extop"><button class="btn sm" data-a="exleave">Leave</button><button class="tlink exnum" data-a="exlist" aria-haspopup="dialog">${e.i + 1} of ${P.length} ▾</button><span class="extools">${rdTools()}<span class="exclock mono" id="exclock" role="timer" aria-live="off">${b.clock}</span></span></header>
<div class="expace ${b.cls}" id="expace"><div class="extrack" aria-hidden="true"><i id="exfill" style="width:${b.done}%"></i>${e.limit ? `<b id="exdue" style="left:${b.due}%"></b>` : ''}</div><span id="exsay" class="s">${b.say}</span></div>
<section class="exq" data-rd="x${esc(Q.id)}"><h1 id="exstem" tabindex="-1" data-rdl="">${esc(Q.more ? Q.more.stem : Q.stem)}</h1>${Q.more ? qxHTML(Q.more) + (Q.more.task ? `<p class="qtask" data-rdl="">${esc(Q.more.task)}</p>` : '') : ''}<div role="radiogroup" aria-label="Answers">${Q.opts.map((o, i) => `<button class="opt exopt${x.pick === i ? ' picked' : ''}" role="radio" aria-checked="${x.pick === i}" data-a="expick" data-v="${i}" data-rdl="${'ABCDE'[i]}."><span aria-hidden="true" class="rdignore">${'ABCDE'[i]}</span>${esc(o)}</button>`).join('')}</div></section>
<footer class="exfoot"><button class="btn" data-a="exstep" data-v="-1"${e.i ? '' : ' disabled'}>Back</button><button class="btn exflag${x.flag ? ' on' : ''}" data-a="exflag" aria-pressed="${x.flag}" aria-label="Flag to come back to" title="Flag to come back to">${EX_FLAG}</button><button class="btn pri" data-a="${end ? 'exlist' : 'exstep'}" data-v="1">${end ? 'Finish' : 'Next'}</button></footer></div>${exSheet(e, P)}`;
}

// ---------- after
function exResult(e) {
  const P = exPaper(e), n = P.length, ok = P.filter(x => x.pick === x.Q.a).length, blank = P.filter(x => x.pick === undefined).length, par = e.limit ? e.limit / e.ids.length : EX_PACE, most = Math.max(par, ...P.map(x => x.ms)) || 1;
  const state = (x) => x.pick === undefined ? 'blank' : x.pick === x.Q.a ? 'right' : 'wrong', miss = P.filter(x => state(x) !== 'right').sort((a, b) => (state(a) === 'blank') - (state(b) === 'blank') || b.ms - a.ms), rights = P.filter(x => state(x) === 'right');
  const tag = (x) => state(x) === 'blank' ? 'Left blank' : x.ms > par ? 'Slow and wrong' : state(x) === 'wrong' ? 'Wrong' : '';
  const row = (x) => { const Q = x.Q, k = stepOf(Q.item.n, Q.item.step), t = TOPICS.get(Q.item.n), wrong = state(x) === 'wrong';
    return `<details class="exrow ${state(x)}" id="exr${x.i}"><summary><span class="exrn mono">${x.i + 1}</span><span class="exrt"><b>${esc(t && t.name || Q.item.n)}</b><span class="s m">${[tag(x), x.ms ? exWords(x.ms) : ''].filter(Boolean).join(' · ')}</span></span></summary><div class="exrb"><p>${esc(Q.more ? Q.more.stem : Q.stem)}</p>${Q.more ? qxHTML(Q.more, true) + (Q.more.task ? `<p><b>${esc(Q.more.task)}</b></p>` : '') : ''}${wrong ? `<p class="exyou"><b>You put</b> ${esc(Q.opts[x.pick])}</p>` : ''}<p class="exkey"><b>Answer</b> ${esc(Q.opts[Q.a])}</p>${qxWords(Q.more)}${Q.why ? `<p>${whyOk(-1, Q.why)}${esc(Q.why)}</p>` : ''}${wrong && Q.optWhy && Q.optWhy[x.pick] ? `<p class="s"><b>Why not yours:</b> ${esc(Q.optWhy[x.pick])}</p>` : ''}<div class="row">${k >= 0 ? `<button class="btn sm" data-a="exread" data-v="${x.i}" aria-haspopup="dialog">Read the step</button>` : ''}<button class="btn sm" data-a="excard" data-v="${x.i}">${(db.cards || []).some(c => c.f === qxText(Q)) ? 'In your flashcards ✓' : 'Make a flashcard'}</button>${x.pick === Q.a ? luckyBtn(Q.item.n, Q.item.id, true) : ''}${qnBtn(Q)}${typeof sugBtn === 'function' ? sugBtn(Q.item.n, 'q.' + Q.item.id, 'question') : ''}</div>${qnShow(Q)}</div></details>`; };
  const over = e.limit && e.used > e.limit ? `, ${exWords(e.used - e.limit)} over` : '', slow = miss.filter(x => state(x) === 'wrong' && x.ms > par).length;
  const by = {}; P.forEach(x => { const a = x.Q.topic || 'Other'; by[a] = by[a] || [0, 0]; by[a][1]++; if (state(x) === 'right') by[a][0]++; });
  return `<h1 id="exres" tabindex="-1">You got ${ok} of ${n}.</h1><p class="m exlead">In ${exWords(e.used)}${over}${blank ? `, with ${blank} left blank` : ''}.${n < e.ids.length ? ' A question has changed since you sat this, so it’s left out.' : ''}</p>
<section><h2>Where the time went</h2><div class="exbars">${P.map(x => `<button class="${state(x)}" data-a="exopen" data-v="${x.i}" aria-label="Question ${x.i + 1}, ${state(x)}${x.ms ? ', ' + exWords(x.ms) : ''}"><i style="height:${Math.max(4, Math.round(x.ms / most * 100))}%"></i></button>`).join('')}${e.limit ? `<span class="expar" style="bottom:${par / most * 100}%"></span>` : ''}</div><p class="s m exkeyl"><span><i class="right"></i>Right</span><span><i class="wrong"></i>Wrong</span><span><i class="blank"></i>Left blank</span>${e.limit ? `<span><i class="line"></i>${exWords(par)} each</span>` : ''}</p>${slow ? `<p>${slow === 1 ? 'One was' : slow + ' were'} slow and still wrong. ${slow === 1 ? 'It comes' : 'They come'} first below.</p>` : ''}</section>
${miss.length ? `<section><h2>Go over these</h2>${miss.some(x => state(x) === 'wrong') ? '<p class="s m">The ones you got wrong come back in Practise in 3 days.</p>' : ''}${miss.map(row).join('')}</section>` : '<p>Nothing to go over. Every one was right.</p>'}
${Object.keys(by).length > 1 ? `<section><h2>By subject</h2><ul class="exby">${Object.keys(by).sort((a, b) => by[a][0] / by[a][1] - by[b][0] / by[b][1] || a.localeCompare(b)).map(a => `<li><span>${esc(a)}</span><span class="mono">${by[a][0]} of ${by[a][1]}</span></li>`).join('')}</ul></section>` : ''}
${rights.length ? `<details class="dd ddinline"><summary class="tlink">The ${rights.length} you got right ▾</summary>${rights.map(row).join('')}</details>` : ''}
<div class="row exend"><button class="btn pri big" data-a="exnew">Sit another</button><button class="btn big" data-a="go" data-v="Gaps">See my stats</button></div>`;
}

// ---------- drawing and the clock
const exFull = () => document.getElementById('examfull');
const exOpen = () => !!(examLive() && ui.exOpen && ui.page === 'Practice' && ui.mode === 'Exam');
let EX_KEEP = { key: '', open: new Set(), y: 0 };
const exFold = (d, i) => d.id || 'fold' + i;
document.addEventListener('toggle', (e) => { const d = e.target, box = document.getElementById('exam'); if (!EX_KEEP.key || !box || !box.contains(d) || d.tagName !== 'DETAILS') return; const k = exFold(d, [...box.querySelectorAll('details')].indexOf(d)); if (d.open) EX_KEEP.open.add(k); else EX_KEEP.open.delete(k); }, true);
addEventListener('scroll', () => { if (EX_KEEP.key && document.querySelector('#exam .exrow')) EX_KEEP.y = scrollY; }, { passive: true });
function exSync() { // called after every redraw of the app
  const e = db.exam, box = document.getElementById('exam'), on = exOpen();
  const marked = !!box && examWhole(e) && !!e.done && !!ui.exOpen, key = marked ? String(e.at || e.done) + e.ids.join() : '', same = marked && EX_KEEP.key === key && EX_KEEP.open.size > 0; // the marked paper again, after "I guessed" or a note: what was open stays open, and the page stays where it was
  if (box) box.innerHTML = marked ? exResult(e) : exStart();
  if (same) { box.querySelectorAll('details').forEach((d, i) => { if (EX_KEEP.open.has(exFold(d, i))) d.open = true; }); if (scrollY !== EX_KEEP.y) scrollTo(0, EX_KEEP.y); } else EX_KEEP = { key, open: new Set(), y: 0 };
  exBeat(on); let f = exFull(); if (!on) { if (f) { f.remove(); document.body.classList.remove('exlock'); } return; }
  if (!f) { f = document.createElement('div'); f.id = 'examfull'; f.className = 'exam'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.setAttribute('aria-label', 'Exam paper'); document.body.appendChild(f); document.body.classList.add('exlock'); EX_AT = performance.now(); }
  const top = f.dataset.i === String(e.i) ? f.scrollTop : 0; f.innerHTML = exLive(e); f.dataset.i = e.i; f.scrollTop = top;
}
const exFocus = (id) => { const h = document.getElementById(id); if (h) h.focus({ preventScroll: true }); };
let EX_AT = performance.now(), EX_SAVED = 0;
function exTick() {
  const t = performance.now(), dt = Math.min(1500, t - EX_AT); EX_AT = t; if (!exOpen() || document.hidden || ui.exSheet === 'time') return;
  const e = db.exam, P = exPaper(e), x = P[e.i]; if (!x) return; const was = e.used; e.used += dt; if (ui.exSheet !== 'list') e.ms[x.id] = (e.ms[x.id] || 0) + dt;
  const b = exBar(e, P), c = document.getElementById('exclock'), s = document.getElementById('exsay'), p = document.getElementById('expace'), d = document.getElementById('exdue');
  if (c && c.textContent !== b.clock) c.textContent = b.clock; if (s && s.textContent !== b.say) s.textContent = b.say; if (p) p.className = 'expace ' + b.cls; if (d) d.style.left = b.due + '%';
  if (e.limit && was < e.limit && e.used >= e.limit && !e.over) { e.over = true; ui.exSheet = 'time'; save(); exSync(); exFocus('exshh'); return; }
  if (t - EX_SAVED > 5000) { EX_SAVED = t; save(); }
}
let EX_T = 0; // ticks only while the paper is on screen
function exBeat(on) { if (on && !EX_T) { EX_AT = performance.now(); EX_T = setInterval(exTick, 500); } else if (!on && EX_T) { clearInterval(EX_T); EX_T = 0; } }
addEventListener('pagehide', () => { if (exOpen()) save(); });
document.addEventListener('change', (ev) => { if (ev.target && ev.target.id === 'exarea') { exSet().area = ev.target.value; render(); } });
document.addEventListener('keydown', (ev) => {
  if (!exOpen() || document.getElementById('stepbox')) return; const f = exFull(), k = ev.key; if (!f) return;
  if (k === 'Tab') { const a = [...f.querySelectorAll('button:not([disabled])')].filter(b => !b.closest('[inert]')); if (!a.length) return; const i = a.indexOf(document.activeElement); if (i < 0 || (ev.shiftKey ? i === 0 : i === a.length - 1)) { ev.preventDefault(); a[ev.shiftKey ? a.length - 1 : 0].focus(); } return; }
  if (k === 'Escape') { ev.preventDefault(); if (ui.exSheet === 'time') return; if (ui.exSheet) act.exshut(); else act.exleave(); return; }
  if (ui.exSheet || ev.ctrlKey || ev.metaKey || ev.altKey) return; const i = 'abcde'.indexOf(k.toLowerCase()), j = '12345'.indexOf(k);
  if (k.length === 1 && (i >= 0 || j >= 0)) { ev.preventDefault(); act.expick(String(i >= 0 ? i : j)); } else if (k === 'ArrowRight') act.exstep('1'); else if (k === 'ArrowLeft') act.exstep('-1'); else if (k.toLowerCase() === 'f') act.exflag();
});
const exAt = (v) => exPaper(db.exam).find(x => x.i === +v);
Object.assign(act, {
  exn: (v) => { exSet().n = +v; render(); }, exclock: (v) => { exSet().clock = v; render(); },
  exgo: () => { const s = exSet(), ids = exDraw(s.area, s.n), k = EX_CLOCKS.find(c => c[0] === s.clock)[2]; if (!ids.length) return; const old = examLive(); db.exam = { ids, pick: {}, flag: {}, ms: {}, i: 0, used: 0, limit: Math.round(ids.length * EX_PACE * k), d: new Date().toISOString().slice(0, 10) }; ui.exOpen = true; ui.exSheet = ''; save(); render(); exFocus('exstem'); if (old) undoToast('Your half-done paper was swapped for this one.', () => { db.exam = old; ui.exOpen = false; }); },
  exlast: () => { if (!examWhole(db.exam) || !db.exam.done) return; ui.exOpen = true; render(); exFocus('exres'); },
  exdrop: () => { const old = db.exam; db.exam = null; save(); render(); undoToast('Paper thrown away.', () => { db.exam = old; }); },
  exnew: () => { ui.exOpen = false; render(); window.scrollTo(0, 0); },
  expick: (v) => { const e = examLive(); if (!e) return; const x = exPaper(e)[e.i]; if (!x || x.Q.opts[+v] === undefined) return; if (x.pick === +v) delete e.pick[x.id]; else e.pick[x.id] = +v; save(); exSync(); const b = exFull() && exFull().querySelector(`[data-a=expick][data-v="${+v}"]`); if (b) b.focus({ preventScroll: true }); },
  exflag: () => { const e = examLive(), x = e && exPaper(e)[e.i]; if (!x) return; if (x.flag) delete e.flag[x.id]; else e.flag[x.id] = 1; save(); exSync(); const b = exFull() && exFull().querySelector('.exflag'); if (b) b.focus({ preventScroll: true }); },
  exstep: (v) => { const e = examLive(); if (!e) return; const n = exPaper(e).length, to = e.i + (+v); if (to < 0 || to >= n) return; e.i = to; save(); exSync(); exFocus('exstem'); },
  exat: (v) => { const e = examLive(); if (!e) return; e.i = +v; ui.exSheet = ''; save(); exSync(); exFocus('exstem'); },
  exlist: () => { ui.exSheet = 'list'; exSync(); exFocus('exshh'); }, exshut: () => { ui.exSheet = ''; exSync(); exFocus('exstem'); }, exmore: () => { ui.exSheet = ''; exSync(); exFocus('exstem'); },
  exleave: () => { ui.exOpen = false; ui.exSheet = ''; save(); render(); const b = document.querySelector('.exlive .pri'); if (b) b.focus(); },
  exdone: () => { const e = examLive(); if (!e) return; const P = exPaper(e); e.done = true; ui.exSheet = '';
    for (const x of P) { if (x.pick === undefined) continue; const ok = x.pick === x.Q.a; itemLogged(x.Q.item.n, x.Q.item.id, ok); db.history.push({ d: new Date().toISOString().slice(0, 10), ok, topic: x.Q.topic || '', ts: qTags(x.Q) }); if (!ok) missAdd(x.Q); const only = ui.q.bu; ui.q.bu = null; if (typeof buAnswered === 'function') buAnswered(x.Q, ok); ui.q.bu = only; }
    db.missed = db.missed.slice(0, 20); db.exams = [{ d: e.d, n: P.length, ok: P.filter(x => x.pick === x.Q.a).length, ms: Math.round(e.used), limit: e.limit }, ...(Array.isArray(db.exams) ? db.exams : [])].slice(0, 10); if (typeof petDid === 'function') petDid('set'); save(); render(); window.scrollTo(0, 0); exFocus('exres'); },
  exopen: (v) => { const r = document.getElementById('exr' + v); if (!r) return; const d = r.parentElement.closest('details'); if (d) d.open = true; r.open = true; r.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); r.querySelector('summary').focus({ preventScroll: true }); },
  exread: (v) => { const x = exAt(v), k = x ? stepOf(x.Q.item.n, x.Q.item.step) : -1; if (k < 0) return; ui.stepFrom = document.activeElement; ui.stepAt = { n: x.Q.item.n, k }; stepPaint(); },
  excard: (v) => { const x = exAt(v), b = document.activeElement; if (!x) return; addCard(qxText(x.Q), x.Q.opts[x.Q.a] + '. ' + (x.Q.why || ''), x.Q.topic || 'Questions', x.Q.tp || ''); if (b && b.dataset && b.dataset.a === 'excard') b.textContent = 'In your flashcards ✓'; }
});
