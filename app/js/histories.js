// Mess · histories.js · Partner mode's full histories: one person takes the history, the other holds the phone and answers from
// complete patient notes, then asks the examiner's questions at 6 minutes. Runs inside partner.js's overlay (its clock, close and record).
// Format agreed by Sofia 23 Dec 2026 ("Much better"); spec and drafts: project folder build-app/osce-scripts/v2/.
// Content is NOT here. Stations come from assets/histories.js (`const HISTORIES`, written by the content tools). A station shows only if it is
// marked checked AND every line that teaches something names the checked row it came from (hxOk), so a draft can't slip through.
// Loaded when Partner mode's list first opens (hxLoad in partner.js).
// Station: { id, title, n, checked: true, who: { name, age, job, dob }, door, first, hold, asks, dx, present, act: [line],
//   hx: [[heading, [[id, asked, answer, why?, row?]]]], ddx: [[name, for, against, row]], qs: [[question, [[point, row]]]] }
const HX_TASK = 'Take a focused history. At 6 minutes the examiner will stop you and ask for your findings, your differentials and what you would do next. You do not need to examine the patient.';
const HX_TALK = ['Introduced themselves and checked who you are', 'Started with an open question and let you finish', 'Asked one thing at a time, without medical words', 'Responded when you said what worried you', 'Summarised it back to you'];
const HX_MIN = 8, HX_READ = 90;
// 'topic-name 12', several split by ';', or 'not clinical' for a line that is only about talking to the patient.
const hxRow = (r) => r === 'not clinical' || typeof r === 'string' && /^[a-z0-9-]+ \d+(; ?[a-z0-9-]+ \d+)*$/.test(r);
const hxOk = (s) => { try { return s.checked === true && !!(s.id && s.title && s.who.name && s.door && s.first && s.dx && s.present) && s.hx.length > 0 && s.hx.every(h => h[1].every(r => r[0] && r[1] && r[2] && (!r[3] || hxRow(r[4])))) && s.ddx.length > 0 && s.ddx.every(d => hxRow(d[3])) && s.qs.every(q => q[1].every(p => hxRow(p[1]))); } catch (e) { return false; } };
const hxAll = () => typeof HISTORIES !== 'undefined' && Array.isArray(HISTORIES) ? HISTORIES.filter(hxOk) : [];
const hxName = (s) => s.title + (s.n ? ', patient ' + s.n : '');
const hxRows = (s) => s.hx.flatMap(h => h[1]);
const hxKeys = (s) => hxRows(s).filter(r => r[3]);

// The list, above the student's own mark sheets.
function hxTiles() {
  const l = hxAll(); if (!l.length) return '';
  return `<section class="pvmine" aria-label="Full histories"><h2 style="margin:0 0 4px;font-size:18px">Full histories</h2><p class="s m" style="margin:0 0 6px">Your friend answers from the patient's notes, then asks the examiner's questions.</p><div class="hxlist">${l.map(s => { const r = pvRecord(s.id); return `<button class="hxgo" data-a="hxgo" data-v="${esc(s.id)}"><span><b>${esc(hxName(s))}</b><span class="s m">${esc(s.who.name)}, ${esc(s.who.age)}${r ? ` · last time you asked ${r.last.got} of ${r.last.total}` : ''}</span></span><span aria-hidden="true">›</span></button>`; }).join('')}</div></section>`;
}
act.hxgo = (v) => { const s = hxAll().find(x => x.id === v); if (s) pvOpen('door', { st: { ...s, label: hxName(s), marks: [], sections: [] }, mins: HX_MIN, readSecs: HX_READ, tab: 'p', on: {}, show: {}, hx: true }); };

const hxTick = (id, on, big, small) => `<button class="hxt" data-p="hxtick" data-v="${esc(id)}" aria-pressed="${!!on}"><span class="hxb" aria-hidden="true">✓</span><span>${small ? `<small>${esc(small)}</small>` : ''}${esc(big)}</span></button>`;
const hxAct = (s) => (s.act || []).length ? `<details class="teachd"><summary>Want to act it? (optional)</summary><ul class="pvlist">${s.act.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : '';
const hxFirst = (s) => `<div class="hxsay"><small>Say this first</small>${esc(s.first)}</div>${s.hold ? `<p class="hxhold">${esc(s.hold)}</p>` : ''}`;
// The first question is always the summary: the diagnosis, then each other possibility.
const hxQs = (s) => [['Summarise your findings, and tell me what you think is going on.', [[s.dx], ...s.ddx.slice(1).map(d => [d[0] + ' as another possibility'])]], ...s.qs];
const HXV = {
  door: (P, st, x) => `<div class="pvin"><div class="pvtop" id="pvtop"><div><div class="mono s">READING TIME</div><b class="pvclock" id="pvclock" role="timer"></b></div>${x}<span class="pvbar" id="pvbar"><i></i></span></div>
<h1>${esc(st.title)}</h1><p class="s m">For the person taking the history.</p><div class="card pvcard"><p>${esc(st.door)}</p><p>${HX_TASK}</p></div><button class="btn pri big" data-p="hxnotes">Hand the phone over</button></div>`,
  notes: (P, st, x) => `<div class="pvin"><div class="pvhead"><div class="mono s m">FOR THE PATIENT. DON'T SHOW THEM</div>${x}</div><h1>${esc(st.who.name)}</h1><p>${[st.who.age, st.who.job].filter(Boolean).map(esc).join(', ')}.${st.who.dob ? ` Date of birth ${esc(st.who.dob)}.` : ''}</p>${hxFirst(st)}
<ul class="pvlist"><li>Answer only what they ask. The answers are written so you can read them out.</li><li>Tap an answer once you've given it.</li><li>If it isn't in your notes, say no or that you're not sure.</li>${st.asks ? `<li>Near the end, ask: “${esc(st.asks)}”</li>` : ''}</ul>${hxAct(st)}<button class="btn pri big" data-p="hxstart">Start the ${HX_MIN} minutes</button></div>`,
  live: (P, st, x) => { const ex = P.tab === 'x';
    return `<div class="pvin"><div class="pvtop" id="pvtop"><div><div class="mono s">${esc(st.who.name)}, ${esc(st.who.age)}</div><b class="pvclock" id="pvclock" role="timer"></b></div>${ex ? '' : `<select class="f hxjump" data-hxjump aria-label="Go to a part of the history"><option value="" hidden>Go to</option>${st.hx.map((h, i) => `<option value="${i}">${esc(h[0])}</option>`).join('')}</select>`}${x}<span class="pvbar" id="pvbar"><i></i></span><p class="pvsay" id="pvsay" role="status"></p>
<div class="hxtabs" role="tablist"><button role="tab" aria-selected="${!ex}" data-p="tab" data-v="p">Patient</button><button role="tab" aria-selected="${ex}" data-p="tab" data-v="x">Examiner</button></div></div>
${ex ? `<p>You're the examiner now. Ask each question, then open the answer and tap each point they made.</p>${hxQs(st).map((q, i) => `<section class="hxsec"><h2 class="pvh2">${i + 1}. ${esc(q[0])}</h2>${P.show[i] ? q[1].map((p, j) => hxTick(`q${i}_${j}`, P.on[`q${i}_${j}`], p[0])).join('') : `<button class="btn" data-p="hxshow" data-v="${i}">Show the answer</button>`}</section>`).join('')}`
    : `${hxFirst(st)}${st.hx.map((h, i) => `<section class="hxsec" id="hx${i}"><h2 class="pvh2">${esc(h[0])}</h2>${h[1].map(r => hxTick(r[0], P.on[r[0]], r[2], r[1])).join('')}</section>`).join('')}${st.asks ? `<div class="hxsay"><small>Near the end, ask them</small>${esc(st.asks)}</div>` : ''}${hxAct(st)}`}
<button class="btn pri big" data-p="${ex ? 'hxcheck' : 'tab'}" data-v="x">${ex ? 'End the station' : "Go to the examiner's questions"}</button></div>`; },
  check: (P, st, x) => `<div class="pvin"><div class="pvhead"><div class="mono s m">BEFORE YOU HAND IT BACK</div>${x}</div><h1>How did they come across?</h1><div>${HX_TALK.map((t, i) => hxTick('t' + i, P.on['t' + i], t)).join('')}</div>
<label class="pvlab" for="pvc">One thing to change next time</label><input class="f" id="pvc" data-pf="change" maxlength="200" value="${esc(P.change)}"><button class="btn pri big" data-p="hxresult">Show the result</button><button class="btn" data-p="hxback">Back to the station</button></div>`,
  result: (P, st, x) => { const miss = hxRows(st).filter(r => !P.on[r[0]]), key = miss.filter(r => r[3]), rest = miss.filter(r => !r[3]), talk = HX_TALK.filter((t, i) => !P.on['t' + i]), said = hxQs(st).flatMap((q, i) => q[1].map((p, j) => [q[0], p[0], P.on[`q${i}_${j}`]])), other = hxAll().find(s => s.title === st.title && s.id !== st.id);
    return `<div class="pvin"><div class="pvhead"><div class="mono s m">${esc(st.label)} · HAND IT BACK</div>${x}</div><h1>${esc(st.dx)}</h1><p class="s m" id="pvscore">You asked ${P.res.got} of the ${P.res.total} questions in the notes. ${pvClock(P.secs)} of ${HX_MIN}:00 used.</p>
<h2 class="pvh2">${key.length ? 'Missed, and it mattered here' : 'You asked every question that mattered'}</h2>${key.length ? `<ul class="hxmiss">${key.map(r => `<li><details><summary><b>${esc(r[1])}</b><span class="m">${esc(r[3])}</span></summary><span class="hxsaid">“${esc(r[2])}”</span></details></li>`).join('')}</ul>` : ''}
${rest.length ? `<details class="teachd"><summary>Also not asked (${rest.length})</summary><ul class="hxmiss">${rest.map(r => `<li><b>${esc(r[1])}</b><span>“${esc(r[2])}”</span></li>`).join('')}</ul></details>` : ''}
<h2 class="pvh2">How to present this patient</h2><div class="card pvcard"><p>${esc(st.present)}</p></div>
<h2 class="pvh2">What else it could be</h2>${st.ddx.map((d, i) => `<details class="teachd" ${i ? '' : 'open'}><summary>${esc(d[0])}</summary><p><b>For:</b> ${esc(d[1])}.</p><p><b>Against:</b> ${esc(d[2])}.</p></details>`).join('')}
<h2 class="pvh2">The examiner's questions</h2>${hxQs(st).slice(1).map((q, i) => `<details class="teachd"><summary>${esc(q[0])}</summary><ul class="pvlist">${q[1].map((p, j) => `<li>${esc(p[0])}${P.on[`q${i + 1}_${j}`] ? ' <span class="m">(you said this)</span>' : ''}</li>`).join('')}</ul></details>`).join('')}
${P.change || talk.length ? `<h2 class="pvh2">From your partner</h2><div class="card pvcard">${P.change ? `<p><b>To change:</b> ${esc(P.change)}</p>` : ''}${talk.length ? `<p><b>Not seen this time:</b></p><ul class="pvlist">${talk.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>` : ''}
${other ? `<button class="btn pri big" data-p="hxother" data-v="${esc(other.id)}">Same symptom, another patient</button>` : ''}<div class="row" style="gap:8px"><button class="btn" data-p="hxother" data-v="${esc(st.id)}">Do it again</button><button class="btn" data-p="x">Done</button></div></div>`; }
};
// Presses inside a history. true = handled here; anything else (close, tab) falls through to partner.js.
function hxPress(k, v, P) {
  const st = P.st;
  if (k === 'hxnotes') { P.step = 'notes'; pvPaint(); return true; }
  if (k === 'hxstart') { if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request('screen').then(l => { if (PV === P) P.lock = l; else l.release(); }, () => {}); P.step = 'live'; P.t0 = pvNow(); P.sure = false; pvPaint(); return true; }
  if (k === 'hxtick') { P.on[v] = !P.on[v]; const b = P.box.querySelector(`[data-p="hxtick"][data-v="${CSS.escape(v)}"]`); if (b) b.setAttribute('aria-pressed', P.on[v]); return true; }
  if (k === 'hxshow') { P.show[v] = true; pvPaint(); return true; }
  if (k === 'tab') { P.tab = v; pvPaint(); P.box.scrollTop = 0; return true; }
  if (k === 'hxcheck') { P.secs = Math.min(HX_MIN * 60, Math.max(0, Math.floor((pvNow() - P.t0) / 1000))); P.step = 'check'; P.sure = false; pvPaint(); return true; }
  if (k === 'hxback') { P.step = 'live'; pvPaint(); return true; }
  if (k === 'hxresult') {
    const rows = hxRows(st), got = rows.filter(r => P.on[r[0]]).length, d = pvData();
    P.res = { id: st.id, label: st.label, d: new Date().toISOString().slice(0, 10), got, total: rows.length, missed: hxKeys(st).filter(r => !P.on[r[0]]).map(r => r[1]), secs: P.secs, well: '', change: P.change.trim().slice(0, 200), notes: '' };
    d.runs.unshift(P.res); d.runs = d.runs.slice(0, 60); save(); clearInterval(P.timer); if (P.lock && P.lock.release) P.lock.release().catch(() => {}); P.step = 'result'; pvPaint(); return true;
  }
  if (k === 'hxother') { pvClose(true); act.hxgo(v); return true; }
  return false;
}
document.addEventListener('change', (e) => { if (!PV || !e.target.dataset || !('hxjump' in e.target.dataset)) return; const el = PV.box.querySelector('#hx' + e.target.value), top = PV.box.querySelector('.pvtop'); if (el) PV.box.scrollTop += el.getBoundingClientRect().top - top.offsetHeight - 8; e.target.value = ''; /* so the same part can be picked again after scrolling away */ });
