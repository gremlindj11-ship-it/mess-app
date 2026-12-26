// Mess · petgame.js · Beat runner: a small game offered on a long wait (pets brief 11b, teardown 8.13 and 8.14).
// - Offered, never started: after about eight seconds of a wait the loading buddy (pets.js petWait) shows "Play while you wait".
//   Pressing it opens the game; the run itself begins only on the student's first tap or Space.
// - The buddy runs along an ECG trace on grid paper and hops the tall spikes. Only the tall spike (the QRS) counts as a bump.
// - Nothing is saved: no score kept, nothing in db, nothing in storage. The count on screen is gone when the game closes.
// - It stops when the student leaves: Close, Escape, Back, another tab. When the wait is over it says so and offers the way back.
// - Drawn on a small offscreen canvas and copied up at a whole-number scale times the device pixels, smoothing off, so it stays
//   crisp. No canvas text: the count is pixel digits. Holding still: still offered (the student starts it), per the brief.
// - Fetched by petGameLoad (pets.js) once the first screen is up.
// Test hooks: PG (the state), pgStep(ms) advances one frame, MESS_PET_WAIT scales the offer time with the tumble.
const PG_W = 150, PG_H = 96, PG_BASE = 86, PG_X = 6;
const PG_DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001010010010', '111101111101111', '111101111001111'];
let PG = null;
const petGameMs = () => petWaitMs() * 1.6;
// Height of the trace above the baseline at d pixels from the tall spike: a small bump, the spike with its dips, a wider bump.
function pgEcg(d) {
  if (d >= -17 && d <= -11) return [1, 1, 2, 2, 2, 1, 1][d + 17];
  if (d === -3) return -1; if (d === -2) return 4; if (d === -1) return 10; if (d === 0) return 14; if (d === 1) return 7;
  if (d === 2) return -4; if (d === 3) return -2;
  if (d >= 9 && d <= 20) return [1, 1, 2, 2, 3, 3, 3, 3, 2, 2, 1, 1][d - 9];
  return 0;
}
const pgTrace = (w) => { for (const c of PG.beats) { const d = w - Math.round(c); if (d >= -17 && d <= 20) return pgEcg(d); } return 0; };
function pgNew() { Object.assign(PG, { y: 0, v: 0, beats: [], n: 0, over: false, run: false, speed: 0.05, world: 0 }); }
function pgJump() { if (!PG) return; if (PG.over) { pgNew(); PG.run = true; pgLoop(); pgSay(); return; } if (!PG.run) { PG.run = true; pgLoop(); pgSay(); return; } if (PG.y === 0) PG.v = 0.3; }
// One frame of ms milliseconds. The buddy's body is the middle of its picture; anything taller than the small bumps under it is a bump.
function pgStep(ms) {
  if (!PG || !PG.run || PG.over) return;
  const dt = Math.min(40, ms); PG.v -= 0.0011 * dt; PG.y = Math.max(0, PG.y + PG.v * dt); if (PG.y === 0) PG.v = 0;
  PG.speed = Math.min(0.12, PG.speed + dt * 0.0000018); PG.world += PG.speed * dt;
  const last = PG.beats.length ? PG.beats[PG.beats.length - 1] : PG.world + PG_W - 40;
  if (!PG.beats.length || last < PG.world + PG_W + 20) PG.beats.push(last + 100 + Math.floor(Math.random() * 50)); // at top speed a hop covers about 65 pixels, so there is always room to land and hop again
  while (PG.beats.length && PG.beats[0] < PG.world - 30) { PG.beats.shift(); PG.n++; }
  const w0 = Math.floor(PG.world); for (let i = PG_X + 12; i <= PG_X + 30; i++) if (pgTrace(w0 + i) > PG.y + 3) { PG.over = true; PG.run = false; break; }
}
function pgDraw() {
  const c = document.getElementById('pgcanvas'); if (!PG || !c) return;
  const dpr = Math.max(1, Math.round(devicePixelRatio || 1)), s = Math.max(1, Math.min(3, Math.floor((c.parentElement.clientWidth) / PG_W)));
  if (c.width !== PG_W * s * dpr) { c.width = PG_W * s * dpr; c.height = PG_H * s * dpr; } c.style.width = PG_W * s + 'px'; c.style.height = PG_H * s + 'px';
  const x = PG.off.getContext('2d'), off = Math.floor(PG.world) % 20, w0 = Math.floor(PG.world); x.clearRect(0, 0, PG_W, PG_H);
  x.fillStyle = '#FFF6F6'; x.fillRect(0, 0, PG_W, PG_H);
  x.fillStyle = '#FDE6E6'; for (let i = -off % 4; i < PG_W; i += 4) x.fillRect(i, 0, 1, PG_H); for (let j = 0; j < PG_H; j += 4) x.fillRect(0, j, PG_W, 1);
  x.fillStyle = '#F6C2C2'; for (let i = -off; i < PG_W; i += 20) x.fillRect(i, 0, 1, PG_H); for (let j = 0; j < PG_H; j += 20) x.fillRect(0, j, PG_W, 1);
  x.fillStyle = '#1B2340'; let prev = null;
  for (let i = 0; i < PG_W; i++) { const y = PG_BASE - pgTrace(w0 + i); if (prev === null) prev = y; const a = Math.min(prev, y), b = Math.max(prev, y); x.fillRect(i, a, 1, b - a + 1); prev = y; }
  const im = PG.over ? PG.img.sleep : PG.y > 0 ? PG.img.cheer : PG.img.idle; if (im && im.complete && im.naturalWidth) x.drawImage(im, PG_X, Math.round(PG_BASE - PG.foot - PG.y));
  const sx = PG_W - 30; x.fillStyle = '#FF7FA3'; [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]].forEach(([a, b]) => x.fillRect(sx + a, 4 + b, 1, 1));
  x.fillStyle = '#1B2340'; String(PG.n).split('').forEach((ch, k) => { const m = PG_DIG[+ch]; for (let q = 0; q < 15; q++) if (m[q] === '1') x.fillRect(sx + 8 + k * 4 + (q % 3), 3 + Math.floor(q / 3), 1, 1); });
  const o = c.getContext('2d'); o.imageSmoothingEnabled = false; o.clearRect(0, 0, c.width, c.height); o.drawImage(PG.off, 0, 0, PG_W, PG_H, 0, 0, c.width, c.height);
}
function pgLoop() {
  if (!PG || PG.raf) return; let last = performance.now();
  const f = (t) => { if (!PG) return; PG.raf = 0; pgStep(t - last); last = t; pgDraw(); if (PG.over) pgSay(); if (PG.run) PG.raf = requestAnimationFrame(f); };
  PG.raf = requestAnimationFrame(f);
}
function pgSay() { const h = document.getElementById('pghelp'); if (!h || !PG) return; h.textContent = PG.over ? 'Bumped a beat. Tap to go again.' : PG.run ? 'Tap the game or press Space to hop the tall spikes.' : 'Tap the game or press Space to start.'; }
// The wait this game was opened from is over (finished, stopped, or it needs an answer): say so once, and offer the way back. The game carries on until the student stops.
function pgReady() { const r = document.getElementById('pgready'); if (!PG || !r || PG.ready) return; PG.ready = true; r.innerHTML = `<span>The wait is over. Over to you.</span><button class="btn sm pri" data-a="petgameclose">Back to it</button>`; r.hidden = false; }
function petGameClose() {
  if (!PG) return; if (PG.raf) cancelAnimationFrame(PG.raf); clearInterval(PG.watch); const from = PG.from; PG = null; const m = document.getElementById('pgbox'); if (m) m.remove();
  const b = document.querySelector('.petwait[data-petwait="' + from + '"] [data-a="petgame"]') || document.querySelector('#lecbox [data-a="lecclose"]') || document.querySelector('#packbox button, #packbox [href]') || (ui.askOpen && document.getElementById('askin')) || askEl(); // the wait may have ended while playing: go back to what it was for
  if (b) try { b.focus({ preventScroll: true }); } catch (e) { }
}
function petGameOpen(from) {
  if (PG || !petOn()) return;
  const img = {}; ['idle', 'cheer', 'sleep'].forEach(m => { const i = new Image(); i.onload = () => pgDraw(); i.src = petArt(db.pet.kind, m, petAcc()); img[m] = i; });
  const off = document.createElement('canvas'); off.width = PG_W; off.height = PG_H;
  PG = { from: from || '', waited: !!(from && PET_WAITS[from]), img, off, foot: 45, raf: 0, ready: false }; pgNew();
  const m = document.createElement('div'); m.id = 'pgbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'pghd');
  m.innerHTML = `<div class="mbox pgbox"><div class="ihead"><h2 id="pghd">Beat runner</h2><button class="ib" data-a="petgameclose" aria-label="Close the game">×</button></div><div class="pgwrap"><canvas id="pgcanvas" tabindex="0" role="img" aria-label="Beat runner: your buddy running along a heartbeat trace"></canvas></div><p class="s m" id="pghelp" role="status"></p><p class="s m">Nothing is saved, not even the score.</p><div class="row pgready" id="pgready" role="status" hidden></div><div class="row"><button class="btn sm" data-a="petgameclose">Stop playing</button></div></div>`;
  document.body.appendChild(m); pgSay(); pgDraw();
  const c = document.getElementById('pgcanvas'); c.addEventListener('pointerdown', (e) => { e.preventDefault(); pgJump(); }); try { c.focus({ preventScroll: true }); } catch (e) { }
  PG.watch = setInterval(() => { if (PG && PG.waited && !PET_WAITS[PG.from]) pgReady(); }, 300); // opened from the Toolbox, nothing was being waited for
}
document.addEventListener('keydown', (e) => {
  if (!PG) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); petGameClose(); return; }
  if ((e.code === 'Space' || e.code === 'ArrowUp') && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); pgJump(); }
  if (e.key === 'Tab') { const f = [...document.querySelectorAll('#pgbox button, #pgbox canvas')], i = f.indexOf(document.activeElement), n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === f.length - 1 || i < 0 ? 0 : i + 1); e.preventDefault(); f[n].focus(); }
}, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) petGameClose(); });
addEventListener('popstate', petGameClose); addEventListener('pagehide', petGameClose);
Object.assign(act, { petgameclose: () => petGameClose() });
if (typeof addEventListener === 'function') addEventListener('resize', () => { if (PG) pgDraw(); }); // the box changed size (a turned phone, a narrowed window): fit the picture again, without starting a run
