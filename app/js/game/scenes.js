// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Mess · game/scenes.js · The scene player: short cutscenes for the games and the storyline. Loaded only when a game opens.
// Rules (mess-game-builder skill): 15 seconds at most, always skippable (Skip, Escape), never straight before a question,
// no sound unless the student turned sounds on. A tap finishes the line being typed, the next tap moves on. A line never
// leaves by itself (Sofia, 14 Dec: the lines went before she could read them): the scene waits, with a "Tap" cue.
// 15 seconds is the budget at reading speed (SCN_HOLD a line), checked by the tests. With "reduce motion" lines appear whole.
// A scene: { name, beats: [{ who, face, say, fx }], paint(c, vars, now), fx(name, vars, feel), sfx }.
//   who   the speaker's name            face  an image address (a pet's art, or pixArt() below)
//   say   the line                      fx    a move for the stage when the line starts (the scene's own fx() runs it)

// Pixel art from rows of letters and a palette: the same idea as the pets' sprites, so everything stays in one style.
function pixArt(rows, pal, scale) {
  const s = scale || 1, cv = document.createElement('canvas'); cv.width = rows[0].length * s; cv.height = rows.length * s; const c = cv.getContext('2d');
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) { c.fillStyle = pal[ch]; c.fillRect(x * s, y * s, s, s); } }));
  return cv.toDataURL();
}

const SCN_MAX = 15000, SCN_CPS = 50, SCN_HOLD = 1500;
let SCN = null;
function scenePlay(sc, done) {
  if (SCN) sceneEnd();
  const still = (typeof petStill === 'function' && petStill()) || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.createElement('div'); box.id = 'scn'; box.className = 'scn'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', sc.name);
  box.innerHTML = `<div class="scnin"><canvas class="scnstage" aria-hidden="true"></canvas><div class="scnbox"><img class="scnface" alt="" draggable="false"><div class="scntxt"><b class="scnwho"></b><p class="scnsay" aria-hidden="true"></p><p class="gsr" aria-live="polite" id="scnlive"></p></div><span class="scnmore" aria-hidden="true">Tap</span></div><button class="scnskip" id="scnskip" aria-label="Skip the scene"><svg viewBox="0 0 20 14" width="22" height="16" aria-hidden="true"><path d="M1 1l8 6-8 6zM10 1l8 6-8 6z" fill="currentColor"/></svg></button></div>`;
  document.body.appendChild(box);
  const cv = box.querySelector('canvas'), c = cv.getContext('2d'), W = 390, H = 190, S = SCN = { sc, done, box, i: -1, typed: 0, held: 0, t: 0, last: 0, vars: {}, feel: new Feel({ reduce: still }), still, back: document.activeElement };
  const size = () => { const w = cv.getBoundingClientRect().width || 390, d = Math.min(3, devicePixelRatio || 1); S.k = w / W * d; cv.width = Math.round(w * d); cv.height = Math.round(w * H / W * d); };
  size(); S.size = size; addEventListener('resize', size);
  S.next = () => {
    S.i++; const b = sc.beats[S.i]; if (!b) return sceneEnd(true);
    S.typed = still ? b.say.length : 0; S.held = 0;
    box.querySelector('.scnwho').textContent = b.who; box.querySelector('.scnface').src = b.face; box.querySelector('#scnlive').textContent = b.who + ': ' + b.say;
    if (b.fx && sc.fx) sc.fx(b.fx, S.vars, S.feel);
  };
  S.tap = () => { const b = sc.beats[S.i]; if (b && S.typed < b.say.length) S.typed = b.say.length; else S.next(); };
  S.key = (e) => {
    if (e.key === 'Escape') sceneEnd(); else if (e.key === 'Enter' || e.key === ' ') { if (document.activeElement && document.activeElement.id === 'scnskip' && e.key === 'Enter') sceneEnd(); else S.tap(); } else if (e.key !== 'Tab') return;
    e.preventDefault(); e.stopPropagation(); // Tab stays on Skip: it is the only control
  };
  box.addEventListener('click', (e) => { if (e.target.closest('#scnskip')) sceneEnd(); else S.tap(); });
  document.addEventListener('keydown', S.key, true);
  S.frame = (now) => {
    if (SCN !== S) return; const dt = S.last ? Math.min(50, now - S.last) : 16; S.last = now; S.t += dt; S.feel.step(dt);
    const b = sc.beats[S.i];
    if (b) {
      const was = Math.floor(S.typed); if (S.typed < b.say.length) S.typed = Math.min(b.say.length, S.typed + dt * SCN_CPS / 1000);
      if (Math.floor(S.typed) !== was && sc.sfx && Math.floor(S.typed) % 3 === 0) sc.sfx.tone(b.pitch || 330, 30, 'square', .025);
      const say = box.querySelector('.scnsay'), txt = b.say.slice(0, Math.floor(S.typed)); if (say.textContent !== txt) say.textContent = txt;
      const more = box.querySelector('.scnmore'), end = S.i === sc.beats.length - 1 ? sc.last || 'Tap' : 'Tap'; more.classList.toggle('on', S.typed >= b.say.length); if (more.textContent !== end) more.textContent = end;
    }
    if (SCN !== S) return;
    c.setTransform(S.k, 0, 0, S.k, 0, 0); c.imageSmoothingEnabled = false; if (sc.paint) sc.paint(c, S.vars, now, S.feel);
    S.raf = requestAnimationFrame(S.frame);
  };
  if (sc.start) sc.start(S.vars, S.feel);
  S.next(); S.raf = requestAnimationFrame(S.frame); box.querySelector('#scnskip').focus();
}
function sceneEnd(whole) { // whole: tapped through to the end, not skipped
  const S = SCN; if (!S) return; SCN = null; if (typeof PH_SFX !== 'undefined' && PH_SFX) PH_SFX.rest(); cancelAnimationFrame(S.raf); document.removeEventListener('keydown', S.key, true); removeEventListener('resize', S.size); S.box.remove();
  if (S.back && S.back.isConnected && S.back.focus) S.back.focus();
  if (S.done) S.done(whole === true);
}
