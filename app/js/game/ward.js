// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Mess games: the ward, On call's room (knowledge: on-call-brief.md "Round 4 changes", rooms-and-story.md).
// A pixel picture of the shift in oncall.js: one bed for each patient, the desk, the trolley, your pet.
// Tapping a bed walks the pet over and opens it; every bed is ALSO the labelled button under the picture,
// which opens the same thing at once. Nothing here knows any medicine: it draws ui.oc and nothing else.
// The room itself is painted in wardpaint.js; this file puts the pet in it and listens for taps.
// The room starts a bit shabby and gets one thing fixed for each shift worked (restore.js, room "ward").
const WW = 352, WH = 208, WARD_BEDX = [20, 102, 184, 266];
const WARD_SPOT = { blind: [176, 30], clock: [299, 29], board: [53, 28], curtain: [342, 96], chair: [334, 176], flowers: [37, 152] };
let WARD = null; // the picture on the page now: { cv, c, C, pet, petx, walk, spark }

const wardBedAt = (x, y) => { const i = WARD_BEDX.findIndex(bx => x >= bx - 4 && x <= bx + 70 && y >= 62 && y <= 170); return i; };

let WARD_BG = null; // the last painted room, kept until something in it changes, so a walking pet never repaints it
function wardRoom(c, C, o) {
  const F = restoreState('ward', o.fix), beds = (o.beds || []).filter(b => !b.call).map((b, i) => ({ state: b.state, seed: i })), key = JSON.stringify([beds, !!o.night, !!o.ring, F.n]); // a phone call is not a bed
  if (!WARD_BG || WARD_BG.key !== key) { const cv = document.createElement('canvas'); cv.width = WP_W; cv.height = WP_H; wardPaint(cv.getContext('2d'), { beds, night: o.night, ring: o.ring, has: (id) => F.has(id) }); WARD_BG = { cv, key }; }
  c.drawImage(WARD_BG.cv, 0, 0, WW, WH);
  if (o.spark) { const [sx, sy] = WARD_SPOT[o.spark.id] || [176, 100], t = o.spark.t; c.fillStyle = C.soft; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 8 + t * 24, z = Math.max(1, 4 - t * 3); c.fillRect(Math.round(sx + Math.cos(a) * r - z / 2), Math.round(sy + Math.sin(a) * r - z / 2), z, z); } }
  if (o.pet && o.pet.complete && o.pet.naturalWidth) { const px = Math.round(o.petx), up = Math.round(o.bob || 0); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(px - 13, 203, 26, 2); c.fillRect(px - 10, 202, 20, 4); c.drawImage(o.pet, px - 20, 208 - 45 + up, 40, 45); }
}

// What the picture shows, in words (the canvas's label).
function wardWords(O) {
  if (!O || !O.beds) return 'The ward before a shift: four made beds, the desk and the trolley.';
  return `The ward${O.size === 'night' ? ' at night' : ''}: ` + O.beds.map((b, i) => b.call ? `the phone, Ward 7, ${OC_STATE[b.state].toLowerCase()}` : `bed ${i + 1}, ${b.name || 'a patient'}, ${OC_STATE[b.state].toLowerCase()}`).join('; ') + '.' + (O.ring ? ' The phone on the desk is ringing.' : '') + ' Each bed is also a button under the picture.';
}

// Each bed's button carries its own corner of the painted room: the pillow under its lamp, or the phone on the desk.
function wardTiles(O) {
  document.querySelectorAll('canvas[data-ocbed]').forEach(t => { const i = +t.dataset.ocbed, b = O && O.beds[i], x = t.getContext('2d'); if (!b || !WARD_BG) return; const s = O.beds.slice(0, i).filter(q => !q.call).length, [l, u] = b.call ? [22, 92] : [Math.round((WARD_BEDX[s] + 33) * WP_W / WW) - 20, 49]; x.imageSmoothingEnabled = false; x.drawImage(WARD_BG.cv, l, u, 40, 24, 0, 0, 40, 24); });
}

// Fills the canvas that oncall.js put on the page (#wardcv). Safe to call after every redraw.
function wardShow() {
  const cv = document.getElementById('wardcv'); if (!cv) { WARD = null; return; }
  const O = ui.oc && ui.oc.stage !== 'start' ? ui.oc : null, g = ocGame(), n = g.ward.shifts, C = gCols(), d = Math.min(3, devicePixelRatio || 1), w = cv.getBoundingClientRect().width || WW;
  cv.width = Math.round(w * d); cv.height = Math.round(w * WH / WW * d); cv.setAttribute('aria-label', wardWords(O));
  const c = cv.getContext('2d'), pet = phPetImg(), still = phStill(), keep = WARD && WARD.O === O && O ? WARD.petx : 100;
  const W = WARD = { cv, O, petx: keep, spark: null, walk: null };
  const draw = () => { if (!cv.isConnected) return; c.setTransform(cv.width / WW, 0, 0, cv.width / WW, 0, 0); c.imageSmoothingEnabled = false; wardRoom(c, C, { beds: O ? O.beds : [], night: O ? O.size === 'night' : ocPrefs().size === 'night', fix: n, pet, petx: W.petx, spark: W.spark, ring: !!(O && O.ring) }); };
  W.draw = draw; if (pet) pet.onload = draw; draw(); wardTiles(O);
  // a newly fixed thing gets one small sparkle the first time the ward is seen with it
  const FX = restoreState('ward', n);
  if (FX.n > (g.seen.wardfix || 0)) {
    const was = g.seen.wardfix || 0; g.seen.wardfix = FX.n; save();
    if (FX.n - was === 1 && !still) { const t0 = performance.now(), id = FX.last.id, tick = (now) => { const t = (now - t0) / 900; if (t >= 1 || !cv.isConnected || WARD !== W) { W.spark = null; draw(); return; } W.spark = { id, t }; draw(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
  }
  const bedOf = (e) => { if (!O) return -1; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * WW / r.width, y = (e.clientY - r.top) * WH / r.height, s = wardBedAt(x, y); if (O.ring && x >= 40 && x <= 84 && y >= 152 && y <= 186) return -2; return O.beds.findIndex((b, k) => k === s && !b.call && ocReady(b)); };
  cv.onpointermove = (e) => { cv.style.cursor = bedOf(e) !== -1 ? 'pointer' : ''; };
  cv.onclick = (e) => {
    const i = bedOf(e); if (i === -1 || W.walk) return;
    const open = () => i === -2 ? act.ocanswer() : act.ocbed(i), to = i === -2 ? 92 : WARD_BEDX[i] + 33, from = W.petx;
    if (still || !pet || Math.abs(to - from) < 4) { W.petx = to; return open(); }
    const ms = Math.min(420, 160 + Math.abs(to - from) * 1.6), t0 = performance.now(); W.walk = true;
    const step = (now) => { if (!cv.isConnected || WARD !== W) return; const t = Math.min(1, (now - t0) / ms), e2 = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; W.petx = from + (to - from) * e2; W.bob = -Math.abs(Math.sin(t * Math.PI * 4)) * 2; draw(); if (t < 1) return requestAnimationFrame(step); W.walk = null; W.petx = to; open(); };
    requestAnimationFrame(step);
  };
}
