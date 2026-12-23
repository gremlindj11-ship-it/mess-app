// Mess · partner.js · Partner mode: practise a station on a real person while Mess is the examiner's clipboard.
// Why (knowledge/claude/osce-game-teardown.md): an OSCE is a performed skill and screen practice alone did not transfer
// in the one trial found, so the centre of the Skills room is practising on a person. The student hands the phone to a
// partner. The phone then: shows the candidate instructions for the reading time, runs the station clock (warning with
// two minutes left), gives the partner the patient script and a mark sheet to tick AS it happens, asks for one thing
// done well and one to change, and keeps the result so the lines missed most often show up next time.
// Stations: every station Mess already has, and the student's own mark sheets (their uni's checklist, typed or pasted,
// one line a mark; kept on this device in db.partner.sheets and never sent anywhere). Nothing clinical is written here.
// State: db.partner = { sheets: [{ id, title, brief, marks: [text] }], runs: [{ id, label, d, got, total, missed, secs, well, change }] }.
// Test hook: window.MESS_PARTNER_NOW (a function giving the time) lets a test move the clock.
const PV_READ = 60, PV_WARN = 120, PV_MINS = [5, 8, 10];
let PV = null;
const pvNow = () => (typeof window.MESS_PARTNER_NOW === 'function' ? window.MESS_PARTNER_NOW() : Date.now());
const pvData = () => { if (!db.partner || typeof db.partner !== 'object') db.partner = {}; const d = db.partner; if (!Array.isArray(d.sheets)) d.sheets = []; if (!Array.isArray(d.runs)) d.runs = []; return d; };
const pvClock = (s) => Math.floor(Math.max(0, s) / 60) + ':' + String(Math.max(0, s) % 60).padStart(2, '0');
// A Mess station or one of the student's own sheets, as one shape the run can use.
const pvFromStation = (st) => ({ id: st.id, label: st.label || st.focus || st.who, who: st.who || '', brief: st.task || '', open: st.open || '', sections: Array.isArray(st.sections) ? st.sections : [], marks: (st.marks || []).map(m => String(Array.isArray(m) ? m[0] : m)), teach: st.teach || null, unchecked: !!st.unchecked });
const pvFromSheet = (s) => ({ id: s.id, label: s.title, who: s.title, brief: s.brief || '', open: '', sections: [], marks: s.marks.slice(), teach: null, mine: true });
// What the record says about a station: the last result, and the lines missed in at least two of the last five runs.
function pvRecord(id) {
  const runs = pvData().runs.filter(r => r.id === id).slice(0, 5); if (!runs.length) return null;
  const n = {}; runs.forEach(r => (r.missed || []).forEach(m => { n[m] = (n[m] || 0) + 1; }));
  return { last: runs[0], runs: runs.length, often: Object.keys(n).filter(m => n[m] >= 2).sort((a, b) => n[b] - n[a]).slice(0, 3), lastMissed: runs[0].missed || [] };
}
// On the candidate instructions, before a station is started with a friend.
function partnerLast(id) {
  const r = pvRecord(id); if (!r) return '';
  return `<p class="s pvlast" id="pvlast"><b>Last time:</b> ${r.last.got} of ${r.last.total}${r.often.length ? `. <b>Often missed:</b> ${r.often.map(esc).join('; ')}` : r.lastMissed.length ? `. <b>Missed:</b> ${r.lastMissed.slice(0, 3).map(esc).join('; ')}` : ''}.</p>`;
}
// Full histories (js/histories.js, .css) and their checked stations (assets/histories.js) load when this list first opens. Nothing shows if there are none.
let HX_LOAD = null; const hxOn = () => typeof hxTiles === 'function' && typeof HISTORIES !== 'undefined';
function hxLoad() { if (hxOn() || HX_LOAD) return; if (!document.querySelector('link[href="js/histories.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/histories.css'; document.head.append(l); }
  HX_LOAD = loadScript('assets/histories.js', () => typeof HISTORIES !== 'undefined').then(() => loadScript('js/histories.js', hxOn)).then(() => { if (hxAll().length && ui.page === 'Practice' && !PV) render(); }).catch(() => { setTimeout(() => { HX_LOAD = null; }, 60000); }); }
// On the station list, with a friend: the student's own mark sheets, and the way to add one.
function partnerTiles() {
  const d = pvData(); hxLoad();
  return `${hxOn() ? hxTiles() : ''}<section class="pvmine" aria-label="Your own mark sheets"><div class="row" style="justify-content:space-between;align-items:center;margin:0 0 8px"><h2 style="margin:0;font-size:18px">Your own mark sheets</h2><button class="btn" data-a="pvnew">+ Add a mark sheet</button></div>${d.sheets.length ? `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">${d.sheets.map(s => { const r = pvRecord(s.id); return `<div class="pvtile"><button class="pvgo" data-a="pvsheet" data-v="${esc(s.id)}"><b>${esc(s.title)}</b><span class="s m">${s.marks.length} mark${s.marks.length === 1 ? '' : 's'}${r ? ` · last ${r.last.got} of ${r.last.total}` : ''}</span></button><button class="ib" data-a="pvedit" data-v="${esc(s.id)}" aria-label="Change ${esc(s.title)}"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 14l1-4 8-8 3 3-8 8z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg></button></div>`; }).join('')}</div>` : '<p class="s m" style="margin:0">Type or paste your own uni\'s checklist, one line a mark. It stays on this device, and your partner ticks it while you do the station.</p>'}</section>`;
}

function pvOpen(step, more) {
  if (PV) pvClose(true);
  const box = document.createElement('div'); box.id = 'pov'; box.className = 'pov'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Partner mode');
  document.body.appendChild(box); document.body.classList.add('povopen');
  PV = Object.assign({ box, step, back: document.activeElement, mins: 8, read: true, ticks: {}, tab: 'marks', notes: '', well: '', change: '', warned: false }, more || {});
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b && !b.disabled) pvPress(b.dataset.p, b.dataset.v); });
  box.addEventListener('input', (e) => { const k = e.target.dataset && e.target.dataset.pf; if (k) PV[k] = e.target.value; });
  PV.key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); pvPress('x'); } else if (e.key === 'Tab') { const f = [...box.querySelectorAll('button:not([disabled]),input,textarea,select,[tabindex="0"]')].filter(x => x.offsetParent !== null); if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1 || i < 0) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } };
  document.addEventListener('keydown', PV.key, true);
  if (PV.hx) { PV.t0 = pvNow(); PV.timer = setInterval(pvTick, 250); }
  pvPaint();
}
function pvClose(quiet) {
  const P = PV; if (!P) return; PV = null; clearInterval(P.timer); if (P.lock && P.lock.release) P.lock.release().catch(() => {});
  document.removeEventListener('keydown', P.key, true); P.box.remove(); document.body.classList.remove('povopen');
  if (!quiet) { render(); if (P.back && P.back.isConnected && P.back.focus) P.back.focus(); }
}
const pvLeft = () => { const P = PV; if (P.step === 'read' || P.step === 'door') return (P.readSecs || PV_READ) - Math.floor((pvNow() - P.t0) / 1000); return P.mins * 60 - Math.floor((pvNow() - P.t0) / 1000); };
function pvTick() {
  const P = PV; if (!P || !['read', 'live', 'door'].includes(P.step)) return; const left = pvLeft(), c = P.box.querySelector('#pvclock'), bar = P.box.querySelector('#pvbar');
  if (P.step === 'read' && left <= 0) return pvPress('go');
  if (c) c.textContent = left <= 0 ? (P.step === 'door' ? 'Go in' : 'Time') : pvClock(left); if (bar) bar.style.setProperty('--left', Math.max(0, left / (P.step === 'live' ? P.mins * 60 : P.readSecs || PV_READ)));
  if (P.step === 'live') {
    const warn = left <= PV_WARN && left > 0, over = left <= 0, top = P.box.querySelector('#pvtop'), say = P.box.querySelector('#pvsay');
    if (top) { top.classList.toggle('warn', warn); top.classList.toggle('over', over); }
    const msg = P.hx && (warn || over) && P.tab !== 'x' ? 'Stop them here and go to the examiner’s questions.' : over ? 'Time. Finish your ticks, then end the station.' : warn ? '2 minutes left' : ''; if (say && say.textContent !== msg) say.textContent = msg;
    if (warn && !P.warned) { P.warned = true; if (navigator.vibrate) navigator.vibrate(200); }
    if (over && !P.ended) { P.ended = true; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
  }
}
function pvPaint() {
  const P = PV; if (!P) return; const st = P.st, x = `<button class="pvx" data-p="x" aria-label="Close partner mode"><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2.2" fill="none"/></svg></button>`;
  let h = '';
  if (P.hx) h = HXV[P.step](P, st, x);
  else if (P.step === 'sheet') {
    const f = P.form;
    h = `<div class="pvin"><div class="pvhead"><h1>${f.id ? 'Change your mark sheet' : 'Your own mark sheet'}</h1>${x}</div><p class="s m">Your uni's checklist for a station. It stays on this device.</p>
<label class="pvlab" for="pvt">Station name</label><input class="f" id="pvt" data-pf="ftitle" maxlength="80" value="${esc(P.ftitle)}" placeholder="Respiratory examination">
<label class="pvlab" for="pvb">What the candidate reads <span class="m">(optional)</span></label><textarea class="f" id="pvb" data-pf="fbrief" rows="3" maxlength="1200" placeholder="The instructions outside the door">${esc(P.fbrief)}</textarea>
<label class="pvlab" for="pvm">Mark sheet, one line a mark</label><textarea class="f" id="pvm" data-pf="fmarks" rows="9" maxlength="6000" placeholder="Paste or type the checklist. Each line becomes one tick.">${esc(P.fmarks)}</textarea>
<p class="s pverr" id="pverr" role="alert">${esc(P.err || '')}</p>
<div class="row" style="gap:8px"><button class="btn pri" data-p="save">Save</button>${f.id ? '<button class="btn" data-p="del">Delete this sheet</button>' : ''}</div></div>`;
  } else if (P.step === 'hand') {
    h = `<div class="pvin"><div class="pvhead"><div class="mono s m">PARTNER MODE</div>${x}</div><h1>${esc(st.label)}</h1>
<ol class="pvsteps"><li><b>Hand this phone to your partner.</b> From here on it is theirs.</li><li><b>You do the station out loud, on them.</b> ${st.sections.length ? 'They play the patient from the script.' : 'They watch and tick.'}</li><li><b>They tick the mark sheet as you go.</b> ${st.marks.length} mark${st.marks.length === 1 ? '' : 's'}, and the clock runs itself.</li></ol>
<div class="pvopts"><div class="row" role="group" aria-label="Station length" style="gap:6px">${PV_MINS.map(m => `<button class="seg ${P.mins === m ? 'on' : ''}" data-p="mins" data-v="${m}" aria-pressed="${P.mins === m}">${m} min</button>`).join('')}</div><button class="seg ${P.read ? 'on' : ''}" data-p="read" aria-pressed="${P.read}">1 min reading time</button></div>
<button class="btn pri big" data-p="begin">I'm the partner. Start</button></div>`;
  } else if (P.step === 'read') {
    h = `<div class="pvin"><div class="pvtop" id="pvtop"><div><div class="mono s">READING TIME</div><b class="pvclock" id="pvclock" role="timer"></b></div>${x}<span class="pvbar" id="pvbar"><i></i></span></div>
<p class="s m">Partner: hold this up for them to read.</p><div class="card pvcard"><div class="mono s m">CANDIDATE INSTRUCTIONS · ${P.mins} MINUTES</div><div class="pvwho">${esc(st.who)}</div>${st.brief ? `<p>${esc(st.brief)}</p>` : ''}</div>
<button class="btn pri big" data-p="go">Start the station now</button></div>`;
  } else if (P.step === 'live') {
    const got = st.marks.filter((m, i) => P.ticks[i]).length, script = st.sections.length > 0;
    h = `<div class="pvin"><div class="pvtop" id="pvtop"><div><div class="mono s">${esc(st.label)}</div><b class="pvclock" id="pvclock" role="timer"></b></div>${x}<span class="pvbar" id="pvbar"><i></i></span><p class="pvsay" id="pvsay" role="status"></p></div>
${script ? `<div class="row pvtabs" role="tablist"><button class="seg ${P.tab === 'marks' ? 'on' : ''}" role="tab" aria-selected="${P.tab === 'marks'}" data-p="tab" data-v="marks">Mark sheet <span id="pvgot">${got}</span>/${st.marks.length}</button><button class="seg ${P.tab === 'script' ? 'on' : ''}" role="tab" aria-selected="${P.tab === 'script'}" data-p="tab" data-v="script">Patient script</button></div>` : `<div class="mono s m">MARK SHEET · <span id="pvgot">${got}</span>/${st.marks.length}</div>`}
${P.tab === 'script' && script ? `<div class="card pvcard">${st.open ? `<p style="margin:0 0 10px;font-size:17px"><b style="font-weight:600">Start by saying:</b> "${esc(st.open)}"</p>` : ''}<p class="s m" style="margin:0 0 6px">Only say what you're asked.</p>${st.sections.map(([hd, l]) => `<div class="scriptsec"><h3>${esc(hd)}</h3><ul>${[].concat(l || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>`
    : `<div class="pvmarks">${st.marks.map((m, i) => `<button class="pvmark ${P.ticks[i] ? 'done' : ''}" data-p="tick" data-v="${i}" aria-pressed="${!!P.ticks[i]}"><span class="dot"></span><span>${esc(m)}</span></button>`).join('')}</div>
<label class="pvlab" for="pvn">Notes for the feedback</label><textarea class="f" id="pvn" data-pf="notes" rows="2" maxlength="600" placeholder="Anything you want to tell them after">${esc(P.notes)}</textarea>`}
<button class="btn pri big" data-p="end">End the station</button></div>`;
  } else if (P.step === 'wrap') {
    h = `<div class="pvin"><div class="pvhead"><div class="mono s m">BEFORE YOU HAND IT BACK</div>${x}</div><h1>Two lines of feedback</h1>
<label class="pvlab" for="pvw">One thing they did well</label><input class="f" id="pvw" data-pf="well" maxlength="200" value="${esc(P.well)}">
<label class="pvlab" for="pvc">One thing to change next time</label><input class="f" id="pvc" data-pf="change" maxlength="200" value="${esc(P.change)}">
<button class="btn pri big" data-p="result">Show the result</button><button class="btn" data-p="backlive">Back to the mark sheet</button></div>`;
  } else if (P.step === 'result') {
    const r = P.res, rec = pvRecord(st.id), again = rec && rec.runs > 1 ? r.missed.filter(m => (pvData().runs.filter(q => q.id === st.id)[1] || { missed: [] }).missed.includes(m)) : [];
    h = `<div class="pvin"><div class="pvhead"><div class="mono s m">${esc(st.label)} · HAND IT BACK</div>${x}</div><h1 id="pvscore">${r.got} / ${r.total}</h1>
<p class="s m">Ticked by your partner. ${pvClock(r.secs)} of ${P.mins}:00 used.</p>
${r.missed.length ? `<h2 class="pvh2">Not ticked</h2><ul class="pvlist miss">${r.missed.map(m => `<li>${esc(m)}${again.includes(m) ? ' <span class="whyc">Missed last time too</span>' : ''}</li>`).join('')}</ul>` : '<p class="pvall">Every line ticked.</p>'}
${r.well || r.change || r.notes ? `<h2 class="pvh2">From your partner</h2><div class="card pvcard">${r.well ? `<p><b>Did well:</b> ${esc(r.well)}</p>` : ''}${r.change ? `<p><b>To change:</b> ${esc(r.change)}</p>` : ''}${r.notes ? `<p><b>Notes:</b> ${esc(r.notes)}</p>` : ''}</div>` : ''}
${r.got ? `<details class="teachd"><summary>Ticked (${r.got})</summary><ul class="pvlist">${st.marks.filter((m, i) => P.ticks[i]).map(m => `<li>${esc(m)}</li>`).join('')}</ul></details>` : ''}
${st.teach && typeof teachBlock === 'function' ? `<details class="teachd"><summary>Teaching</summary><div>${teachBlock(st)}</div></details>` : ''}
<div class="row" style="gap:8px;margin-top:16px"><button class="btn pri" data-p="again">Do it again</button><button class="btn" data-p="x">Done</button></div></div>`;
  }
  P.box.innerHTML = h; pvTick();
  const f = P.box.querySelector(P.step === 'sheet' ? '#pvt' : 'h1, .pvclock'); if (P.step === 'sheet' && !P.err) f.focus(); else { const b = P.box.querySelector('.btn.pri'); if (b && P.step !== 'live') b.focus({ preventScroll: true }); }
  P.box.scrollTop = P.step === 'live' ? P.box.scrollTop : 0;
}
function pvPress(k, v) {
  const P = PV; if (!P) return; const d = pvData(), st = P.st;
  if (P.hx && hxPress(k, v, P)) return;
  if (k === 'x') { if (['read', 'live', 'wrap', 'check'].includes(P.step) && !P.sure) { P.sure = true; const b = P.box.querySelector('.pvx'); b.classList.add('sure'); b.setAttribute('aria-label', 'Press again to leave: this run will not be kept'); b.insertAdjacentHTML('beforebegin', '<span class="pvsure" role="status">Press again to leave. This run will not be kept.</span>'); return; } return pvClose(); }
  if (k === 'mins') { P.mins = +v; return pvPaint(); }
  if (k === 'read') { P.read = !P.read; return pvPaint(); }
  if (k === 'begin') { if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request('screen').then(l => { if (PV === P) P.lock = l; else l.release(); }, () => {}); P.timer = setInterval(pvTick, 250); if (P.read) { P.step = 'read'; P.t0 = pvNow(); return pvPaint(); } k = 'go'; }
  if (k === 'go') { P.step = 'live'; P.t0 = pvNow(); P.sure = false; return pvPaint(); }
  if (k === 'tab') { P.tab = v; return pvPaint(); }
  if (k === 'tick') { P.ticks[v] = !P.ticks[v]; const b = P.box.querySelector(`[data-p="tick"][data-v="${v}"]`); b.classList.toggle('done', P.ticks[v]); b.setAttribute('aria-pressed', P.ticks[v]); P.box.querySelector('#pvgot').textContent = st.marks.filter((m, i) => P.ticks[i]).length; return; }
  if (k === 'end') { P.secs = Math.min(P.mins * 60, Math.max(0, Math.floor((pvNow() - P.t0) / 1000))); P.step = 'wrap'; P.sure = false; return pvPaint(); }
  if (k === 'backlive') { P.step = 'live'; P.tab = 'marks'; return pvPaint(); }
  if (k === 'result') {
    const missed = st.marks.filter((m, i) => !P.ticks[i]), res = { id: st.id, label: st.label, d: new Date().toISOString().slice(0, 10), got: st.marks.length - missed.length, total: st.marks.length, missed, secs: P.secs, well: P.well.trim().slice(0, 200), change: P.change.trim().slice(0, 200), notes: P.notes.trim().slice(0, 600) };
    d.runs.unshift(res); d.runs = d.runs.slice(0, 60); save(); clearInterval(P.timer); if (P.lock && P.lock.release) P.lock.release().catch(() => {}); P.res = res; P.step = 'result'; return pvPaint();
  }
  if (k === 'again') { const s = P.st, mins = P.mins, read = P.read; pvClose(true); return pvOpen('hand', { st: s, mins, read }); }
  if (k === 'save') {
    const title = (P.ftitle || '').trim().slice(0, 80), marks = [...new Set((P.fmarks || '').split('\n').map(l => l.replace(/^\s*(?:[-*•☐□]|\[\s?\]|\d+[.)])\s*/, '').trim().slice(0, 240)).filter(Boolean))].slice(0, 80);
    if (!title) { P.err = 'Give the station a name.'; return pvPaint(); } if (!marks.length) { P.err = 'Add at least one line to the mark sheet.'; return pvPaint(); }
    const s = { id: P.form.id || 'ps' + Date.now().toString(36), title, brief: (P.fbrief || '').trim().slice(0, 1200), marks }, i = d.sheets.findIndex(q => q.id === s.id); if (i >= 0) d.sheets[i] = s; else d.sheets.unshift(s); save(); return pvClose();
  }
  if (k === 'del') { if (!P.delSure) { P.delSure = true; const b = P.box.querySelector('[data-p="del"]'); b.textContent = 'Press again to delete it'; return; } d.sheets = d.sheets.filter(q => q.id !== P.form.id); save(); return pvClose(); }
}
// Start a run. st: a Mess station (from the OSCE list) or one of the student's sheets.
function partnerStart(st) { pvOpen('hand', { st: st.marks && typeof st.title === 'string' ? pvFromSheet(st) : pvFromStation(st) }); }
function pvForm(s) { pvOpen('sheet', { form: s || {}, ftitle: s ? s.title : '', fbrief: s ? s.brief : '', fmarks: s ? s.marks.join('\n') : '' }); }
Object.assign(act, {
  pvnew: () => pvForm(null),
  pvedit: (v) => { const s = pvData().sheets.find(q => q.id === v); if (s) pvForm(s); },
  pvsheet: (v) => { const s = pvData().sheets.find(q => q.id === v); if (s) partnerStart(s); }
});
