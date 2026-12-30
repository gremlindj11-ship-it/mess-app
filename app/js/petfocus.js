// Mess · petfocus.js · The focus timer: a candle on the buddy's study desk (pets brief 11e/11g, teardown 8.14, 8.15 and 8.22).
// - Off unless the student lights it. Lengths 15, 25, 45 or 60 minutes, or Open (counts up). The research in the teardown does
//   not support pushing one length, so the student chooses.
// - The candle is the timer: the length sets its height and it burns down as time passes. No numbers unless "Show the numbers
//   too" is on; a tap on the picture says the time left for a few seconds.
// - "If I leave Mess": Pause (the default) or Keep going. Away, the buddy sleeps; back, it says so. Nothing dies, nothing is lost.
// - At the end it says so and offers an optional five-minute break. "Blow it out" stops it at any time.
// - While it is lit the corner buddy sits at its desk on every page (pfCorner); the end is said in a floating note.
// - The three settings are saved (db.pet.focus), and the wax log (minutes per day, for More's wax pile). The running timer lives in memory and ends with the page.
// - The scene is drawn small and copied up at a whole-number scale. Holding still: no flicker, no page turns.
// Test hooks: MESS_FOCUS_SPEED (how many timer seconds pass per real second), PF (the state), pfAway(true|false), pfTick().
const PF_LENS = [15, 25, 45, 60, 0], PF_FULL = { 15: 8, 25: 12, 45: 16, 60: 18, 0: 18 }, PF_W = 76, PF_H = 56;
let PF = null, pfT = 0, pfImgs = {}, pfBubT = 0, pfFl = 0, pfPage = 0;
const pfSet = () => { const f = (db.pet && db.pet.focus) || {}; return { len: PF_LENS.includes(f.len) ? f.len : 25, leave: f.leave === 'keep' ? 'keep' : 'pause', nums: f.nums === true }; };
const pfSet0 = () => (db.pet && db.pet.focus) || {};
const pfSave = (o) => { db.pet = Object.assign({}, db.pet, { focus: Object.assign(pfSet(), { log: pfSet0().log || {} }, o) }); save(); };
const pfFmt = (sec) => { sec = Math.max(0, Math.round(sec)); return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); };
const pfLenName = (l) => l ? l + ' min' : 'Open';
const pfFrac = () => !PF ? 1 : PF.up ? 1 - (PF.sec % 3600) / 3600 : Math.max(0, PF.sec / PF.total);
const pfText = () => !PF ? 'Not lit. Pick a length, then light it.' : PF.up ? pfFmt(PF.sec) + ' so far' : pfFmt(PF.sec) + ' left' + (PF.away && PF.leave === 'pause' ? ' (paused)' : '');
function pfStart(len, brk) {
  if (!petOn()) return; const s = pfSet();
  PF = { len, brk: !!brk, up: len === 0, sec: len * 60, total: len * 60 || 3600, leave: s.leave, away: false, last: Date.now() };
  ui.pfSay = brk ? 'Stretch, drink something, look out of a window.' : 'Candle is lit. I will be quiet.'; ui.pfBreak = false; ui.pfDone = 0;
  clearInterval(pfT); pfT = setInterval(pfTick, 500); pfPaint(); pfCorner();
}
function pfEnd(say, offerBreak) { pfWax(PF); pfOut = Date.now(); pfOutH = Math.max(2, Math.round((PF_TALL[PF.len] || 8) * pfFrac())); PF = null; clearInterval(pfT); pfT = 0; ui.pfSay = say; ui.pfBreak = !!offerBreak; ui.pfMissed = document.hidden && !document.getElementById('pfbox'); /* it ended while they were away: say it again when they are back */ if (!document.getElementById('pfbox')) pfFloat(say); /* a floating note: the page's own note can be scrolled out of sight */ pfPaint(); pfCorner(); }
// Both settings work while it is lit (Sofia, 23 Dec 2026: tapping "Keep going" did nothing, because More lights the candle before
// the box opens and every choice in it was locked). A new length keeps the time already done. One you have already passed is
// not taken: the candle would go out on the spot.
function pfRelen(l) {
  if (PF.brk) return 'That is for the next candle. This one is your break.';
  const done = PF.up ? PF.sec : PF.total - PF.sec, was = PF.len; if (l === was) return 'It is already that long.';
  if (l && done >= l * 60) { pfSave({ len: was }); return 'You have already done more than ' + l + ' minutes.'; }
  PF.len = l; PF.up = l === 0; PF.total = l * 60 || 3600; PF.sec = l ? PF.total - done : done;
  return l ? 'Now a ' + l + ' minute candle. What you have done still counts.' : 'Now an open candle. It counts up until you blow it out.';
}
// The wax pile in the Toolbox (tools.js): minutes, candles and the longest candle per day, for the last two weeks. Breaks don't count.
function pfWax(f) { if (!f || f.brk) return; const m = Math.round((f.up ? f.sec : f.len * 60 - Math.max(0, f.sec)) / 60); if (m < 1) return; const log = Object.assign({}, pfSet0().log), k = todayKey(), d = log[k] || [0, 0, 0]; log[k] = [d[0] + m, d[1] + 1, Math.max(d[2], m)]; const keep = Object.keys(log).sort().slice(-14); pfSave({ log: Object.fromEntries(keep.map(x => [x, log[x]])) }); }
function pfTick() {
  if (!PF) return; const now = Date.now(), dt = (now - PF.last) / 1000 * (Number(window.MESS_FOCUS_SPEED) || 1); PF.last = now; pfFl ^= 1;
  if (!(PF.away && PF.leave === 'pause')) {
    if (PF.up) PF.sec += dt; else { PF.sec -= dt; if (PF.sec <= 0) { const b = PF.brk, l = PF.len; ui.pfDone = Date.now() + 2500; return pfEnd(b ? 'Break is over. Ready when you are.' : 'The candle has burnt down. ' + l + ' minutes done. A short break, if you want one.', !b); } }
  }
  pfDraw(); const n = document.getElementById('pfnum'); if (n) n.textContent = pfText();
  const bub = document.getElementById('pfbub'); if (bub && !bub.hidden) { if (pfBubT < Date.now()) bub.hidden = true; else bub.textContent = pfText(); }
}
// Leaving and coming back (another tab, another app, the screen off).
// A floating note, always: toast() writes into the page's own note when there is one, and that can be scrolled out of sight.
function pfFloat(t) { ui.note = t; let f = document.getElementById('ftoast'); if (!f) { f = document.createElement('div'); f.id = 'ftoast'; f.setAttribute('role', 'status'); document.body.appendChild(f); } f.textContent = t; f.classList.remove('undo'); ui.undoFn = null; f.classList.add('show'); clearTimeout(ui.ftT); ui.ftT = setTimeout(() => f.classList.remove('show'), toastMs(t)); }
function pfAway(gone) {
  if (!PF) { if (!gone && ui.pfMissed) { ui.pfMissed = false; if (!document.getElementById('pfbox')) pfFloat(ui.pfSay); } return; } const now = Date.now();
  if (gone) { pfTick(); if (!PF) return; /* it burnt down in that tick */ PF.away = true; PF.awayAt = now; }
  else if (PF.away) { const was = (now - PF.awayAt) / 1000; PF.away = false; if (PF.leave === 'pause') PF.last = now; ui.pfSay = 'Welcome back.' + (PF.leave === 'pause' ? ' I kept the candle still while you were away (' + pfFmt(was) + ').' : ' The candle kept burning.'); pfPaint(); }
}
document.addEventListener('visibilitychange', () => pfAway(document.hidden));
// The scene, drawn small. glow: the soft light round the flame (left out in the corner, where it would sit on top of the page).
function pfScene(x, glow) { // the small desk in the corner; the timer's own picture is candle.js
  x.clearRect(0, 0, PF_W, PF_H); const still = petStill();
  const set = pfSet(), lit = !!PF && !(PF.away && PF.leave === 'pause'), full = PF_FULL[PF ? PF.len : set.len] || 6 /* the five-minute break: a stub of a candle */, h = Math.max(2, Math.round(full * pfFrac())), ct = 40 - h, fl = still ? 0 : pfFl, done = ui.pfDone > Date.now();
  if (lit && glow) { x.fillStyle = '#FFF6DD'; for (let j = 0; j < PF_H; j++) for (let i = 0; i < PF_W; i++) { const d = Math.hypot(i - 64, j - (ct - 4)); if (d < 24 - fl && (d < 15 || (i + j) % 2 === 0)) x.fillRect(i, j, 1, 1); } }
  const mood = PF && PF.away ? 'sleep' : done ? 'cheer' : 'idle', key = db.pet.kind + mood + petAccSafe(); let im = pfImgs[key]; if (!im) { im = pfImgs[key] = new Image(); im.onload = pfDraw; im.src = petArt(db.pet.kind, mood, petAccSafe()); }
  if (im.complete && im.naturalWidth) x.drawImage(im, 6, 0);
  x.fillStyle = '#C98F5C'; x.fillRect(0, 42, PF_W, 3); x.fillStyle = '#A9713F'; x.fillRect(0, 45, PF_W, 2); x.fillRect(4, 47, 3, 9); x.fillRect(PF_W - 7, 47, 3, 9);
  x.fillStyle = '#7A4A2A'; x.fillRect(28, 40, 26, 2); x.fillStyle = '#FFFFFF'; x.fillRect(29, 36, 11, 5); x.fillRect(42, 36, 11, 5); x.fillStyle = '#8C5A36'; x.fillRect(40, 35, 2, 6);
  x.fillStyle = '#C7CEDB'; for (let r = 0; r < 2; r++) { x.fillRect(31, 37 + r * 2, 7, 1); x.fillRect(44, 37 + r * 2, pfPage ? 5 : 7, 1); }
  x.fillStyle = '#E9DCC6'; x.fillRect(60, 40, 9, 2); x.fillStyle = '#FFF1D6'; x.fillRect(62, ct, 5, h); x.fillStyle = '#EADBBF'; x.fillRect(66, ct + 1, 1, h - 1);
  x.fillStyle = '#3A3F52'; x.fillRect(64, ct - 2, 1, 2);
  if (lit) { x.fillStyle = '#FF8A3D'; x.fillRect(63, ct - 7 + fl, 3, 5 - fl); x.fillStyle = '#FFC93C'; x.fillRect(64, ct - 6 + fl, 1, 3 - fl); x.fillRect(63, ct - 4, 3, 1); }
  return { h, lit };
}
// The room behind the timer (candle.js), drawn five times a second while its box is open and the page is in view.
const PF_TALL = { 15: 11, 25: 16, 45: 22, 60: 27, 0: 27 };
let pfLoading = null, pfRoomT = 0, pfStep = 0, pfOut = 0;
function pfLoad() { return pfLoading = pfLoading || loadScript('js/candle.js', () => typeof candleScene === 'function').then(() => { pfRoom(); pfMore(); }).catch(() => { pfLoading = null; }); }
const pfPet = (mood) => { const key = db.pet.kind + mood + petAccSafe(); let im = pfImgs[key]; if (!im) { im = pfImgs[key] = new Image(); im.onload = pfDraw; im.src = petArt(db.pet.kind, mood, petAccSafe()); } return im.complete && im.naturalWidth ? im : null; };
function pfRoom() {
  const c = document.getElementById('pfcanvas'); if (!c || !petOn()) return; const lit = !!PF && !(PF.away && PF.leave === 'pause'), h = Math.max(2, Math.round((PF_TALL[PF ? PF.len : pfSet().len] || 8) * pfFrac()));
  c.dataset.candle = h; c.dataset.lit = lit ? '1' : ''; if (typeof candleScene !== 'function') return;
  const off = pfImgs.room || (pfImgs.room = Object.assign(document.createElement('canvas'), { width: CS_W, height: CS_H })), done = ui.pfDone > Date.now(), smoke = PF || petStill() ? 0 : Math.max(0, 1 - (Date.now() - pfOut) / 4000);
  candleScene(off.getContext('2d'), { h: !PF && smoke ? pfOutH : h, lit, still: petStill(), t: pfStep, smoke, pet: pfPet(PF && PF.away ? 'sleep' : done ? 'cheer' : 'idle') });
  const w = Math.max(CS_W, Math.ceil(c.clientWidth * (devicePixelRatio || 1) / CS_W) * CS_W); if (c.width !== w) { c.width = w; c.height = w / CS_W * CS_H; } const o = c.getContext('2d'); o.imageSmoothingEnabled = false; o.drawImage(off, 0, 0, c.width, c.height); /* whole-number scale; the browser only ever shrinks it a little */
}
function pfRoomTick() { if (!document.getElementById('pfcanvas')) { clearInterval(pfRoomT); pfRoomT = 0; return; } if (document.hidden || petStill()) return; pfStep++; pfRoom(); }
let pfOutH = 0;
// The little picture in the Toolbox: the same candle, cut out of the same room.
function pfMore() {
  const c = document.getElementById('pfmore'); if (!c || typeof candleScene !== 'function') return; const off = Object.assign(document.createElement('canvas'), { width: CS_W, height: CS_H });
  candleScene(off.getContext('2d'), { h: 24, lit: true, still: true, t: 0, pet: null }); c.width = 192; c.height = 232; const o = c.getContext('2d'); o.imageSmoothingEnabled = false; o.drawImage(off, 76, 30, 48, 58, 0, 0, 192, 232);
}
function pfDraw() {
  if (!petOn()) return; pfRoom(); const mini = document.querySelector('.ask.askdesk canvas.pfmini'); if (!mini) return;
  const off = pfImgs.off || (pfImgs.off = Object.assign(document.createElement('canvas'), { width: PF_W, height: PF_H })), x = off.getContext('2d'), dpr = Math.max(1, Math.round(devicePixelRatio || 1));
  if (PF && !(PF.away && PF.leave === 'pause') && !petStill() && pfFl) pfPage ^= 1;
  const put = (cv, w, glow) => { if (cv.width !== w) { cv.width = w; cv.height = w / PF_W * PF_H; } const st = pfScene(x, glow), o = cv.getContext('2d'); o.imageSmoothingEnabled = false; o.clearRect(0, 0, cv.width, cv.height); o.drawImage(off, 0, 0, PF_W, PF_H, 0, 0, cv.width, cv.height); cv.dataset.candle = st.h; cv.dataset.lit = st.lit ? '1' : ''; };
  put(mini, PF_W * 2 * dpr, false);
}
// ---------- the corner while the candle is lit (Sofia, 9 Dec 2026): the buddy moves to its desk and studies with the student
// on every page, so the candle can be seen burning down, and going out, without the timer being open.
const pfDesk = () => !!PF && petOn() && !ui.petAway;
const pfDeskLabel = () => petName() + ' is studying with you, the candle is lit. Open the chat; Timer is at the top';
const pfMini = () => '<canvas class="pfmini" aria-hidden="true"></canvas>';
// Swap only the corner button's picture, like petCorner(): lighting or ending never redraws the page under the student.
// One buddy at a time (Sofia, 30 Dec 2026: "why have two pets now"): while the candle's own picture is open, or the corner buddy is at its desk, the one in
// the page's header steps out, and the corner one waits behind the open picture.
const pfAlone = () => { const c = document.body.classList; c.toggle('pflit', pfDesk() && !ui.tour); c.toggle('pfopen', !!document.getElementById('pfbox')); };
function pfCorner() {
  pfAlone();
  const b = document.querySelector('.ask.askpet'); if (!b || ui.askOpen || b.classList.contains('askthis')) return; const desk = pfDesk();
  if (desk) ui.petTucked = false; b.classList.toggle('askdesk', desk); if (desk) b.classList.remove('tucked');
  const tuck = !desk && (ui.petTucked || ui.petAway);
  b.innerHTML = desk ? pfMini() : petImg(db.pet.kind, tuck ? 'sleep' : ui.pfDone > Date.now() ? 'cheer' : 'idle', 1, '');
  const lab = desk ? pfDeskLabel() : petAskLabel(tuck); b.setAttribute('aria-label', lab); b.title = lab;
  if (desk) pfDraw(); else if (ui.pfDone > Date.now()) setTimeout(pfCorner, ui.pfDone - Date.now() + 80);
  if (typeof askDodge === 'function') askDodge();
}
const petAccSafe = () => typeof petAcc === 'function' ? petAcc() : '';
function pfHTML() {
  const s = pfSet(), on = !!PF, cur = on && !PF.brk ? PF.len : s.len, chip = (a, v, label, now) => `<button data-a="${a}" data-v="${v}" aria-pressed="${now}">${label}</button>`;
  return `<div class="mbox pfbox"><h2 id="pfhd" class="twvh">Focus timer</h2><canvas id="pfcanvas" role="img" aria-label="${esc(petName())} at a desk by a window at night, with a candle. The candle is the timer."></canvas><button class="ib pfx" style="border-radius:50%;background:#1b1838b3;color:#fff" data-a="pfclose" aria-label="Close">×</button><div class="pfbody">
  <div class="pftop"><p class="pfline" id="pfsay" role="status">${esc(ui.pfSay || 'It burns down as you work.')}</p><button class="tlink s" data-a="pfpeek">${on && PF.up ? 'How long so far?' : 'How long is left?'}</button></div><p class="s" id="pfbub" role="status" hidden></p>
  ${s.nums ? `<p class="pfnum" id="pfnum">${on ? pfText() : pfFmt(s.len * 60)}</p>` : ''}
  <h3 class="s m" id="pflenh">Minutes</h3><div class="pfseg" role="group" aria-labelledby="pflenh">${PF_LENS.map(l => chip('pflen', l, l ? l + '<span class="twvh"> min</span>' : 'Open', cur === l)).join('')}</div>
  <h3 class="s m" id="pfleaveh">If I leave Mess</h3><div class="pfseg" role="group" aria-labelledby="pfleaveh">${chip('pfleave', 'pause', 'Pause', s.leave === 'pause')}${chip('pfleave', 'keep', 'Keep going', s.leave === 'keep')}</div>
  <label class="s pfnums"><input type="checkbox" data-pfnums ${s.nums ? 'checked' : ''}> Show the numbers too</label>
  <div class="pfgo">${on ? '<button class="btn" data-a="pfstop">Blow it out</button>' : `<button class="btn pri" data-a="pfgo">Light the candle</button>${ui.pfBreak ? '<button class="btn" data-a="pfbreak">5 minute break</button>' : ''}`}</div></div></div>`;
}
function pfPaint(focusSel) {
  const m = document.getElementById('pfbox'); if (!m) return; const a = document.activeElement, sel = focusSel || (a && m.contains(a) && a.dataset && a.dataset.a ? `[data-a="${a.dataset.a}"]${a.dataset.v !== undefined ? `[data-v="${a.dataset.v}"]` : ''}` : a && a.matches && a.matches('[data-pfnums]') ? '[data-pfnums]' : '');
  m.innerHTML = pfHTML(); pfDraw(); const f = sel && m.querySelector(sel) || (focusSel ? m.querySelector('[data-a="pfgo"], [data-a="pfstop"]') : null); if (f) try { f.focus({ preventScroll: true }); } catch (e) { }
}
function pfOpen() {
  if (!petOn() || document.getElementById('pfbox')) return; ui.askOpen = false; render();
  const m = document.createElement('div'); m.id = 'pfbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'pfhd'); document.body.appendChild(m); pfAlone();
  m.addEventListener('change', (e) => { if (e.target.matches('[data-pfnums]')) { pfSave({ nums: e.target.checked }); pfPaint('[data-pfnums]'); } });
  pfPaint('[data-a="pfgo"], [data-a="pfstop"]'); pfLoad(); if (!pfRoomT) pfRoomT = setInterval(pfRoomTick, 200); if (PF && !pfT) pfT = setInterval(pfTick, 500);
}
function pfClose() { const m = document.getElementById('pfbox'); if (!m) return; m.remove(); pfAlone(); const b = askEl(); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } }
document.addEventListener('keydown', (e) => {
  const m = document.getElementById('pfbox'); if (!m) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); pfClose(); return; }
  if (e.key === 'Tab') { const f = [...m.querySelectorAll('button, input')], i = f.indexOf(document.activeElement), n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === f.length - 1 || i < 0 ? 0 : i + 1); e.preventDefault(); f[n].focus(); }
}, true);
Object.assign(act, {
  petfocus: () => pfOpen(), pfclose: () => pfClose(),
  pflen: (v) => { const l = +v; if (!PF_LENS.includes(l)) return; pfSave({ len: l }); ui.pfBreak = false; if (PF) { ui.pfSay = pfRelen(l); return pfPaint(); } ui.pfSay = l ? 'A ' + l + ' minute candle.' : 'An open candle. It counts up until you blow it out.'; pfPaint(); },
  pfleave: (v) => { pfSave({ leave: v === 'keep' ? 'keep' : 'pause' }); if (PF) PF.leave = v === 'keep' ? 'keep' : 'pause'; ui.pfSay = v === 'keep' ? 'If you leave, the candle keeps burning.' : 'If you leave, the candle waits for you.'; pfPaint(); },
  pfgo: () => { pfStart(pfSet().len, false); pfPaint('[data-a="pfstop"]'); },
  pfbreak: () => { pfStart(5, true); pfPaint('[data-a="pfstop"]'); },
  pfstop: () => { if (!PF) return; pfEnd('Blown out. Every minute counts.', false); pfPaint('[data-a="pfgo"]'); },
  pfpeek: () => { const b = document.getElementById('pfbub'); if (!b) return; b.hidden = false; b.textContent = pfText(); pfBubT = Date.now() + 3000; if (!PF) setTimeout(() => { const q = document.getElementById('pfbub'); if (q && pfBubT <= Date.now()) q.hidden = true; }, 3100); }
});

// After each redraw the corner button is new: paint the desk into it. Called from boot.js's render chain, which is the
// one that survives (boot.js rebuilds render from renderBase, so a wrapper made here would be dropped).
function pfAfterRender() { pfAlone(); if (PF) pfDraw(); if (document.getElementById('pfmore')) pfLoad().then(pfMore); }
