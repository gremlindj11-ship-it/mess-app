// Mess · note.js · The quick note page: one big box, open and ready, for a few words on the ward. Sofia, 26 Dec 2026: "easy widget or way of
// quick note taking on placement", and of the two ways drawn, "a is better": Mess opens straight on a blank note on placement days.
// Research and the uni iPad rules: knowledge/claude/quick-note.md. Loaded with logs.js, whose box, draft, mic, sorting and Save it uses, so a
// saved note is a normal log and there is no second store. placement.js decides when it opens (noteDay). Tests: tests/quick-note.test.js.
const NOTE_DAYS = [[1, 'Mon'], [2, 'Tue'], [3, 'Wed'], [4, 'Thu'], [5, 'Fri'], [6, 'Sat'], [0, 'Sun']];
const NOTE_STARTS = ['Saw', 'Did', 'Look up'];
// What looks like it names a patient, less anything the student has said doesn't (LOGD.fine).
const noteFlag = () => { let t = LOGD.t; for (const x of Array.isArray(LOGD.fine) ? LOGD.fine : []) if (typeof x === 'string' && x) t = t.split(x).join(' '); for (const [re, what] of FLAGS) { const m = t.match(re); if (m) return { it: m[0], what }; } return null; };
const noteTime = (c) => { const m = /^c(\d{13})$/.exec(c.id), d = m && new Date(+m[1]); return d && isoOf(d) === dayBack(0) ? d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : ''; };
const noteToday = () => db.cases.filter(c => c && c.kind && c.on === dayBack(0));
// The words of a log in one piece. The title is the first line again unless the rest left it out.
const noteSaid = (c) => { const flat = (x) => x.replace(/\s+/g, ' ').replace(/[.…]$/, ''), rest = secsOf(c).map(([k]) => c[k]).filter(Boolean).join('\n'), t = String(c.title || ''); return !rest || flat(t).includes(flat(rest)) ? t : rest.replace(/\s+/g, ' ').includes(t.replace(/…$/, '')) ? rest : t + (/[.!?…]$/.test(t) ? ' ' : '. ') + rest; };
const noteAll = () => noteToday().reverse().map(c => [noteTime(c), noteSaid(c)].filter(Boolean).join('  ')).join('\n');
const noteWarn = () => { const f = noteFlag(); return f ? `<p>${f.what} Take it out to save.</p><button class="tlink" data-a="notefine">It isn’t</button>` : ''; };
function notePage() {
  LSUG.l = []; // no suggested words here, so Tab must not put one in
  const l = noteToday(), ic = (p) => `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  return `<main class="qn" id="qn"><header class="qntop"><h1>Quick note</h1><button class="lmic ${MIC ? 'on' : ''}" data-a="logmic" aria-label="${MIC ? 'Stop listening' : 'Say it'}" aria-pressed="${!!MIC}">${ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>')}</button><button class="lmic" data-a="go" data-v="Today" aria-label="Home" title="Home">${ic('<path d="M4 11.5 12 4l8 7.500V20h-5.500v-5.500h-5V20H4z"/>')}</button><button class="btn pri lsave" data-a="notesave" ${LOGD.t.trim() ? '' : 'hidden'}>Save</button></header>
  <p id="logsay" class="s m qnsay" role="status">${esc(MIC_SAY)}</p><textarea id="logt" data-logt aria-label="Your note" placeholder="What did you see? No names or dates of birth." autocapitalize="sentences">${esc(LOGD.t)}</textarea>
  <div class="qnwarn" id="qnwarn" role="alert">${noteWarn()}</div><div class="qnstart" role="group" aria-label="Start a line with">${NOTE_STARTS.map(s => `<button data-a="notestart" data-v="${s}">${s}</button>`).join('')}</div>
  ${l.length ? `<section class="qnlist" aria-label="Today’s notes"><div class="lsaved"><b>${l.length} ${l.length === 1 ? 'note' : 'notes'} today</b><button class="tlink" data-a="notecopy">Copy all</button></div>${l.map(c => `<button class="qnrow" data-a="noteopen" data-v="${esc(c.id)}"><time>${noteTime(c)}</time><span>${esc(noteSaid(c))}</span></button>`).join('')}</section>` : ''}</main>`;
}
// Called whenever the words change (logPaint in logs.js).
function notePaint() { const w = document.getElementById('qnwarn'); if (!w) return; const h = noteWarn(); if (w.innerHTML !== h) w.innerHTML = h; const b = document.querySelector('.qn .lsave'); if (b) b.setAttribute('aria-disabled', !!h); }
// The page is as tall as what the keyboard leaves, so Save and the box are never behind it.
if (window.visualViewport) { const v = () => { const q = document.getElementById('qn'); if (!q) return; const w = window.visualViewport; q.style.height = w.height + 'px'; q.style.top = w.offsetTop + 'px'; q.classList.toggle('typing', innerHeight - w.height > 150); }; visualViewport.addEventListener('resize', v); visualViewport.addEventListener('scroll', v); }
Object.assign(act, {
  noteopen: (v) => { const t = document.activeElement; if (t && t.blur) t.blur(); act.caseopen(v); }, // or Placement's own box would keep the keyboard up
  notesave: () => {
    if (noteFlag()) { const b = document.querySelector('#qnwarn button'); if (b) b.focus({ preventScroll: true }); return; }
    if (!LOGD.t.trim()) return; act.logsave(); ui.logDone = null; const undo = ui.logUndo; undoToast('Saved', () => { const more = LOGD.t; undo(); ui.logUndo = null; if (more.trim()) { LOGD.t += '\n' + more; logKeep(); } const b = document.getElementById('logt'); if (b) b.value = LOGD.t; }); const t = document.getElementById('logt'); if (t) t.focus({ preventScroll: true });
  },
  notefine: () => { const f = noteFlag(); if (!f) return; LOGD.fine = [...(Array.isArray(LOGD.fine) ? LOGD.fine : []), f.it]; logKeep(); notePaint(); const t = document.getElementById('logt'); if (t) t.focus({ preventScroll: true }); },
  notestart: (v) => { const t = document.getElementById('logt'); if (!t || !NOTE_STARTS.includes(v)) return; micDrop(); t.focus({ preventScroll: true }); t.setSelectionRange(t.value.length, t.value.length); logType((t.value.trim() && !/\n\s*$/.test(t.value) ? '\n' : '') + v + ' ', 0); },
  notecopy: async () => { toast(await copyText(noteAll()) ? 'Copied. Paste it into your logbook or a document.' : 'Couldn’t copy here.'); },
  // ---- when Mess opens on it (Placement's menu)
  noteset: () => { ui.noteSet = !ui.noteSet; render(); const b = document.querySelector('.qnset button'); if (b) b.focus({ preventScroll: true }); },
  noteday: (v) => { const n = +v, l = noteDays(); if (!NOTE_DAYS.some(d => d[0] === n)) return; db.noteDays = l.includes(n) ? l.filter(x => x !== n) : [...l, n]; db.noteAsked = true; save(); render(); const b = document.querySelector(`.qnset [data-v="${n}"]`); if (b) b.focus({ preventScroll: true }); },
  noteyes: () => { db.noteDays = [1, 2, 3, 4, 5]; db.noteAsked = true; ui.noteSet = true; save(); render(); const b = document.querySelector('.qnset button'); if (b) b.focus({ preventScroll: true }); },
  noteno: () => { db.noteAsked = true; save(); render(); }
});
const noteSays = () => { const l = noteDays(); return l.length ? NOTE_DAYS.filter(d => l.includes(d[0])).map(d => d[1]).join(', ') : 'Off'; };
const noteSet = () => ui.noteSet ? `<div class="qnset"><div class="qnhead"><b>Open Mess on a blank note</b><button class="tlink" data-a="noteset">Done</button></div><p class="s m">Pick your placement days. Home is one tap from the note.</p><div class="qndays" role="group" aria-label="Placement days">${NOTE_DAYS.map(([n, w]) => `<button class="seg ${noteDays().includes(n) ? 'on' : ''}" data-a="noteday" data-v="${n}" aria-pressed="${noteDays().includes(n)}">${w}</button>`).join('')}</div></div>` : '';
// Offered once, after a third log, under what was just saved.
const noteOffer = () => db.noteAsked || noteDays().length || db.cases.filter(c => c && c.kind).length < 3 ? '' : `<div class="qnoffer"><p>On placement days, Mess can open straight on a blank note.</p><button class="btn sm" data-a="noteyes">Turn it on</button><button class="tlink" data-a="noteno">No thanks</button></div>`;
