// Mess · petfocus.js · The focus timer: a candle on the buddy's study desk (pets brief 11e/11g, teardown 8.14, 8.15 and 8.22).
// - Off unless the student lights it. Lengths 15, 25, 45 or 60 minutes, or Open (counts up). The research in the teardown does
//   not support pushing one length, so the student chooses.
// - The candle is the timer: the length sets its height and it burns down as time passes. No numbers unless "Show the numbers
//   too" is on; a tap on the picture says the time left for a few seconds.
// - "If I leave Mess": Pause (the default) or Keep going. Away, the buddy sleeps; back, it says so. Nothing dies, nothing is lost.
// - At the end it says so and offers an optional five-minute break. "Blow it out" stops it at any time.
// - Only the three settings are saved (db.pet.focus). The running timer lives in memory and ends with the page.
// - The scene is drawn small and copied up at a whole-number scale. Holding still: no flicker, no page turns.
// Test hooks: MESS_FOCUS_SPEED (how many timer seconds pass per real second), PF (the state), pfAway(true|false), pfTick().
const PF_LENS = [15, 25, 45, 60, 0], PF_FULL = { 15: 8, 25: 12, 45: 16, 60: 18, 0: 18 }, PF_W = 76, PF_H = 56;
let PF = null, pfT = 0, pfImgs = {}, pfBubT = 0, pfFl = 0, pfPage = 0;
const pfSet = () => { const f = (db.pet && db.pet.focus) || {}; return { len: PF_LENS.includes(f.len) ? f.len : 25, leave: f.leave === 'keep' ? 'keep' : 'pause', nums: f.nums === true }; };
const pfSave = (o) => { db.pet = Object.assign({}, db.pet, { focus: Object.assign(pfSet(), o) }); save(); };
const pfFmt = (sec) => { sec = Math.max(0, Math.round(sec)); return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); };
const pfLenName = (l) => l ? l + ' min' : 'Open';
const pfFrac = () => !PF ? 1 : PF.up ? 1 - (PF.sec % 3600) / 3600 : Math.max(0, PF.sec / PF.total);
const pfText = () => !PF ? 'Not lit. Pick a length, then light it.' : PF.up ? pfFmt(PF.sec) + ' so far' : pfFmt(PF.sec) + ' left' + (PF.away && PF.leave === 'pause' ? ' (paused)' : '');
function pfStart(len, brk) {
  if (!petOn()) return; const s = pfSet();
  PF = { len, brk: !!brk, up: len === 0, sec: len * 60, total: len * 60 || 3600, leave: s.leave, away: false, last: Date.now() };
  ui.pfSay = brk ? 'Stretch, drink something, look out of a window.' : 'Candle is lit. I will be quiet.'; ui.pfBreak = false; ui.pfDone = 0;
  clearInterval(pfT); pfT = setInterval(pfTick, 500); pfPaint();
}
function pfEnd(say, offerBreak) { PF = null; clearInterval(pfT); pfT = 0; ui.pfSay = say; ui.pfBreak = !!offerBreak; ui.pfMissed = document.hidden && !document.getElementById('pfbox'); /* it ended while they were away: say it again when they are back */ if (!document.getElementById('pfbox')) toast(say); pfPaint(); }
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
function pfFloat(t) { ui.note = t; let f = document.getElementById('ftoast'); if (!f) { f = document.createElement('div'); f.id = 'ftoast'; f.setAttribute('role', 'status'); document.body.appendChild(f); } f.textContent = t; f.classList.remove('undo'); ui.undoFn = null; f.classList.add('show'); clearTimeout(ui.ftT); ui.ftT = setTimeout(() => f.classList.remove('show'), 6000); }
function pfAway(gone) {
  if (!PF) { if (!gone && ui.pfMissed) { ui.pfMissed = false; if (!document.getElementById('pfbox')) pfFloat(ui.pfSay); } return; } const now = Date.now();
  if (gone) { pfTick(); if (!PF) return; /* it burnt down in that tick */ PF.away = true; PF.awayAt = now; }
  else if (PF.away) { const was = (now - PF.awayAt) / 1000; PF.away = false; if (PF.leave === 'pause') PF.last = now; ui.pfSay = 'Welcome back.' + (PF.leave === 'pause' ? ' I kept the candle still while you were away (' + pfFmt(was) + ').' : ' The candle kept burning.'); pfPaint(); }
}
document.addEventListener('visibilitychange', () => pfAway(document.hidden));
function pfDraw() {
  const c = document.getElementById('pfcanvas'); if (!c || !petOn()) return; const still = petStill(), s = Math.max(2, Math.min(4, Math.floor(c.parentElement.clientWidth / PF_W))), dpr = Math.max(1, Math.round(devicePixelRatio || 1));
  if (c.width !== PF_W * s * dpr) { c.width = PF_W * s * dpr; c.height = PF_H * s * dpr; } c.style.width = PF_W * s + 'px'; c.style.height = PF_H * s + 'px';
  const off = pfImgs.off || (pfImgs.off = Object.assign(document.createElement('canvas'), { width: PF_W, height: PF_H })), x = off.getContext('2d'); x.clearRect(0, 0, PF_W, PF_H);
  const set = pfSet(), lit = !!PF && !(PF.away && PF.leave === 'pause'), full = PF_FULL[PF ? PF.len : set.len] || 6 /* the five-minute break: a stub of a candle */, h = Math.max(2, Math.round(full * pfFrac())), ct = 40 - h, fl = still ? 0 : pfFl, done = ui.pfDone > Date.now();
  if (lit) { x.fillStyle = '#FFF6DD'; for (let j = 0; j < PF_H; j++) for (let i = 0; i < PF_W; i++) { const d = Math.hypot(i - 64, j - (ct - 4)); if (d < 24 - fl && (d < 15 || (i + j) % 2 === 0)) x.fillRect(i, j, 1, 1); } }
  const mood = PF && PF.away ? 'sleep' : done ? 'cheer' : 'idle', key = db.pet.kind + mood + petAccSafe(); let im = pfImgs[key]; if (!im) { im = pfImgs[key] = new Image(); im.onload = pfDraw; im.src = petArt(db.pet.kind, mood, petAccSafe()); }
  if (im.complete && im.naturalWidth) x.drawImage(im, 6, 0);
  x.fillStyle = '#C98F5C'; x.fillRect(0, 42, PF_W, 3); x.fillStyle = '#A9713F'; x.fillRect(0, 45, PF_W, 2); x.fillRect(4, 47, 3, 9); x.fillRect(PF_W - 7, 47, 3, 9);
  if (lit && !still && pfFl) pfPage ^= 1;
  x.fillStyle = '#7A4A2A'; x.fillRect(28, 40, 26, 2); x.fillStyle = '#FFFFFF'; x.fillRect(29, 36, 11, 5); x.fillRect(42, 36, 11, 5); x.fillStyle = '#8C5A36'; x.fillRect(40, 35, 2, 6);
  x.fillStyle = '#C7CEDB'; for (let r = 0; r < 2; r++) { x.fillRect(31, 37 + r * 2, 7, 1); x.fillRect(44, 37 + r * 2, pfPage ? 5 : 7, 1); }
  x.fillStyle = '#E9DCC6'; x.fillRect(60, 40, 9, 2); x.fillStyle = '#FFF1D6'; x.fillRect(62, ct, 5, h); x.fillStyle = '#EADBBF'; x.fillRect(66, ct + 1, 1, h - 1);
  x.fillStyle = '#3A3F52'; x.fillRect(64, ct - 2, 1, 2);
  if (lit) { x.fillStyle = '#FF8A3D'; x.fillRect(63, ct - 7 + fl, 3, 5 - fl); x.fillStyle = '#FFC93C'; x.fillRect(64, ct - 6 + fl, 1, 3 - fl); x.fillRect(63, ct - 4, 3, 1); }
  c.dataset.candle = h; c.dataset.lit = lit ? '1' : '';
  const o = c.getContext('2d'); o.imageSmoothingEnabled = false; o.clearRect(0, 0, c.width, c.height); o.drawImage(off, 0, 0, PF_W, PF_H, 0, 0, c.width, c.height);
}
const petAccSafe = () => typeof petAcc === 'function' ? petAcc() : '';
function pfHTML() {
  const s = pfSet(), on = !!PF, chip = (a, v, label, cur) => `<button class="btn sm" data-a="${a}" data-v="${v}" aria-pressed="${cur}"${on ? ' aria-disabled="true"' : ''}>${label}</button>`;
  return `<div class="mbox pfbox"><div class="ihead"><h2 id="pfhd">Focus timer</h2><button class="ib" data-a="pfclose" aria-label="Close">×</button></div>
  <div class="pfwrap"><canvas id="pfcanvas" role="img" aria-label="${esc(petName())} at a desk with a candle. The candle is the timer."></canvas></div>
  <p class="s m pfline" id="pfsay" role="status">${esc(ui.pfSay || 'The candle is the timer. It burns down as the time passes.')}</p>
  <div class="row pfrow"><button class="btn sm" data-a="pfpeek">${on && PF.up ? 'How long so far?' : 'How long is left?'}</button><span class="s" id="pfbub" role="status" hidden></span></div>
  ${s.nums ? `<p class="pfnum" id="pfnum">${on ? pfText() : pfFmt(s.len * 60)}</p>` : ''}
  <h3 class="lh" id="pflenh">Length</h3><div class="row pfchips" role="group" aria-labelledby="pflenh">${PF_LENS.map(l => chip('pflen', l, pfLenName(l), (on ? PF.len : s.len) === l)).join('')}</div>
  <h3 class="lh" id="pfleaveh">If I leave Mess</h3><div class="row pfchips" role="group" aria-labelledby="pfleaveh">${chip('pfleave', 'pause', 'Pause', s.leave === 'pause')}${chip('pfleave', 'keep', 'Keep going', s.leave === 'keep')}</div>
  <label class="s pfnums"><input type="checkbox" data-pfnums ${s.nums ? 'checked' : ''}> Show the numbers too</label>
  <div class="row" style="margin-top:12px;gap:8px">${on ? '<button class="btn" data-a="pfstop">Blow it out</button>' : `<button class="btn pri" data-a="pfgo">Light the candle</button>${ui.pfBreak ? '<button class="btn" data-a="pfbreak">5 minute break</button>' : ''}`}</div>
  <p class="s m" style="margin:10px 0 0">Closing this leaves the candle as it is. Nothing is kept but these settings.</p></div>`;
}
function pfPaint(focusSel) {
  const m = document.getElementById('pfbox'); if (!m) return; const a = document.activeElement, sel = focusSel || (a && m.contains(a) && a.dataset && a.dataset.a ? `[data-a="${a.dataset.a}"]${a.dataset.v !== undefined ? `[data-v="${a.dataset.v}"]` : ''}` : a && a.matches && a.matches('[data-pfnums]') ? '[data-pfnums]' : '');
  m.innerHTML = pfHTML(); pfDraw(); const f = sel && m.querySelector(sel) || (focusSel ? m.querySelector('[data-a="pfgo"], [data-a="pfstop"]') : null); if (f) try { f.focus({ preventScroll: true }); } catch (e) { }
}
function pfOpen() {
  if (!petOn() || document.getElementById('pfbox')) return; ui.askOpen = false; render();
  const m = document.createElement('div'); m.id = 'pfbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'pfhd'); document.body.appendChild(m);
  m.addEventListener('change', (e) => { if (e.target.matches('[data-pfnums]')) { pfSave({ nums: e.target.checked }); pfPaint('[data-pfnums]'); } });
  pfPaint('[data-a="pfgo"], [data-a="pfstop"]'); if (PF && !pfT) pfT = setInterval(pfTick, 500);
}
function pfClose() { const m = document.getElementById('pfbox'); if (!m) return; m.remove(); const b = document.querySelector('.ask'); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } }
document.addEventListener('keydown', (e) => {
  const m = document.getElementById('pfbox'); if (!m) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); pfClose(); return; }
  if (e.key === 'Tab') { const f = [...m.querySelectorAll('button, input')], i = f.indexOf(document.activeElement), n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === f.length - 1 || i < 0 ? 0 : i + 1); e.preventDefault(); f[n].focus(); }
}, true);
Object.assign(act, {
  petfocus: () => pfOpen(), pfclose: () => pfClose(),
  pflen: (v) => { if (PF) { ui.pfSay = 'Blow it out first to change the length.'; return pfPaint(); } const l = +v; if (!PF_LENS.includes(l)) return; pfSave({ len: l }); ui.pfBreak = false; ui.pfSay = l ? 'A ' + l + ' minute candle.' : 'An open candle. It counts up until you blow it out.'; pfPaint(); },
  pfleave: (v) => { if (PF) { ui.pfSay = 'Blow it out first to change that.'; return pfPaint(); } pfSave({ leave: v === 'keep' ? 'keep' : 'pause' }); ui.pfSay = v === 'keep' ? 'If you leave, the candle keeps burning.' : 'If you leave, the candle waits for you.'; pfPaint(); },
  pfgo: () => { pfStart(pfSet().len, false); pfPaint('[data-a="pfstop"]'); },
  pfbreak: () => { pfStart(5, true); pfPaint('[data-a="pfstop"]'); },
  pfstop: () => { if (!PF) return; pfEnd('Blown out. Every minute counts.', false); pfPaint('[data-a="pfgo"]'); },
  pfpeek: () => { const b = document.getElementById('pfbub'); if (!b) return; b.hidden = false; b.textContent = pfText(); pfBubT = Date.now() + 3000; if (!PF) setTimeout(() => { const q = document.getElementById('pfbub'); if (q && pfBubT <= Date.now()) q.hidden = true; }, 3100); }
});
