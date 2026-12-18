// Mess games: the ward, On call's room (knowledge: on-call-brief.md "Round 4 changes", rooms-and-story.md).
// A pixel picture of the shift in oncall.js: one bed for each patient, the desk, the trolley, your pet.
// Tapping a bed walks the pet over and opens it; every bed is ALSO the labelled button under the picture,
// which opens the same thing at once. Nothing here knows any medicine: it draws ui.oc and nothing else.
// The room starts a bit shabby and gets one thing fixed for each shift worked (restore.js, room "ward").
const WW = 352, WH = 208, WARD_BEDX = [20, 102, 184, 266], WARD_FLOOR = 126;
const WARD_SPOT = { blind: [176, 34], clock: [318, 30], board: [42, 34], curtain: [338, 96], chair: [338, 176], flowers: [21, 162] };
let WARD = null; // the picture on the page now: { cv, c, C, pet, petx, walk, spark }

const wardBedAt = (x, y) => { const i = WARD_BEDX.findIndex(bx => x >= bx - 4 && x <= bx + 70 && y >= 62 && y <= 170); return i; };

function wardRoom(c, C, o) {
  const F = restoreState('ward', o.fix), night = !!o.night, beds = (o.beds || []).filter(b => !b.call), n = beds.length; // a phone call is not a bed
  c.fillStyle = C.wall; c.fillRect(0, 0, WW, WARD_FLOOR); c.fillStyle = C.wall2; for (let i = 0; i < WW; i += 22) c.fillRect(i, 0, 1, WARD_FLOOR);
  c.fillStyle = C.counter; c.fillRect(0, WARD_FLOOR, WW, WH - WARD_FLOOR); c.fillStyle = C.top; c.fillRect(0, WARD_FLOOR, WW, 3);
  c.fillStyle = C.shelf; for (let x = 0; x < WW; x += 44) c.fillRect(x, WARD_FLOOR + 3, 1, WH);                              // floor tiles
  // the window: night sky and a moon on a Night shift; the blind hangs crooked until it is fixed
  c.fillStyle = C.shelf; c.fillRect(112, 12, 128, 44); c.fillStyle = night ? '#0B1030' : C.pale; c.fillRect(115, 15, 122, 38);
  if (night) { c.fillStyle = '#F4EBC3'; c.fillRect(214, 32, 8, 8); c.fillStyle = '#0B1030'; c.fillRect(217, 31, 6, 6); c.fillStyle = '#C9CEEA'; [[128, 22], [150, 40], [176, 26], [196, 44]].forEach(([x, y]) => c.fillRect(x, y, 1, 1)); }
  else { c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(124, 15, 10, 38); c.fillRect(140, 15, 4, 38); }
  c.fillStyle = C.shelf; c.fillRect(175, 15, 2, 38);
  if (F.has('blind')) { c.fillStyle = C.top; c.fillRect(115, 15, 122, 9); c.fillStyle = C.shelf; c.fillRect(115, 18, 122, 1); c.fillRect(115, 22, 122, 1); }
  else { c.save(); c.translate(115, 15); c.rotate(.09); c.fillStyle = C.top; c.fillRect(0, 0, 124, 16); c.fillStyle = C.shelf; for (let y = 3; y < 16; y += 4) c.fillRect(0, y, 124, 1); c.restore(); }
  // the whiteboard: blank until fixed, then one line a bed
  c.fillStyle = C.shelf; c.fillRect(14, 14, 58, 40); c.fillStyle = '#F7F8FB'; c.fillRect(17, 17, 52, 34);
  if (F.has('board')) { for (let i = 0; i < 4; i++) { c.fillStyle = C.ink; c.fillRect(21, 22 + i * 7, 4, 3); c.fillStyle = i < n ? C.wall : '#C9CFDB'; c.fillRect(28, 23 + i * 7, i < n ? 22 + (i * 7) % 12 : 10, 1); if (beds[i] && beds[i].state === 'done') { c.fillStyle = C.ok; c.fillRect(60, 22 + i * 7, 4, 3); } } }
  else { c.fillStyle = '#DDE1EA'; c.fillRect(22, 24, 30, 1); c.fillRect(30, 38, 20, 1); }
  // the clock: stopped and crooked until fixed
  c.fillStyle = C.shelf; c.fillRect(308, 20, 20, 20); c.fillStyle = '#F7F8FB'; c.fillRect(310, 22, 16, 16); c.fillStyle = C.ink;
  if (F.has('clock')) { c.fillRect(317, 25, 2, 6); c.fillRect(318, 29, 5, 2); } else { c.fillRect(317, 29, 2, 6); c.fillRect(313, 31, 5, 2); c.fillStyle = C.pink; c.fillRect(322, 23, 2, 2); }
  // the beds, head to the wall
  for (let s = 0; s < 4; s++) {
    const x = WARD_BEDX[s], i = s, b = beds[i], here = b && b.state !== 'done';
    c.fillStyle = C.shelf; c.fillRect(x, 66, 66, 4);                                                                           // the curtain rail
    c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x + 4, 162, 60, 4);
    c.fillStyle = C.top; c.fillRect(x + 6, 84, 54, 18); c.fillStyle = C.shelf; c.fillRect(x + 6, 84, 54, 3);                    // headboard
    c.fillStyle = C.ink; c.fillRect(x + 6, 100, 54, 62); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, 102, 50, 58);               // frame and sheet
    c.fillStyle = '#EEF1F7'; c.fillRect(x + 18, 105, 30, 12);                                                                 // pillow
    const col = !here ? (night ? '#3A4275' : '#E6ECF5') : b.state === 'away' ? '#B9E3D6' : '#8EC5FF';
    c.fillStyle = col; c.fillRect(x + 8, here ? 124 : 120, 50, here ? 36 : 40); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x + 8, here ? 124 : 120, 50, 3);
    if (here) { c.fillStyle = OC_TONES[i % OC_TONES.length]; c.fillRect(x + 27, 107, 12, 12); c.fillRect(x + 29, 119, 8, 5); c.fillStyle = C.ink; c.fillRect(x + 27, 106, 12, 3); }
    if (b) {
      c.fillStyle = C.paper; c.fillRect(x + 24, 72, 18, 11); c.fillStyle = C.ink; c.font = '700 9px ui-monospace,Menlo,monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), x + 33, 78);
      if (b.state === 'back') { c.fillStyle = C.gold; c.fillRect(x + 48, 70, 10, 9); c.fillRect(x + 50, 68, 6, 2); c.fillStyle = C.ink; c.fillRect(x + 52, 79, 2, 2); } // the bell
      if (b.state === 'away') { c.fillStyle = C.pale; c.font = '700 8px ui-monospace,Menlo,monospace'; c.fillText('z', x + 50, 104); c.fillText('z', x + 55, 98); }
      if (b.state === 'done') { c.fillStyle = C.ok; c.fillRect(x + 48, 72, 9, 9); c.fillStyle = '#FFFFFF'; c.fillRect(x + 50, 76, 2, 3); c.fillRect(x + 52, 77, 3, 2); c.fillRect(x + 54, 74, 2, 3); }
    }
  }
  // the curtain by the last bed: torn until fixed
  c.fillStyle = C.pale; c.fillRect(334, 70, 14, F.has('curtain') ? 92 : 50); c.fillStyle = C.top; for (let x = 337; x < 348; x += 4) c.fillRect(x, 70, 1, F.has('curtain') ? 92 : 50);
  if (!F.has('curtain')) { c.fillStyle = C.pale; c.fillRect(334, 120, 5, 14); c.fillRect(343, 120, 5, 8); }
  // the desk with its phone, and the trolley
  c.fillStyle = C.top; c.fillRect(6, 174, 70, 5); c.fillStyle = C.shelf; c.fillRect(8, 179, 66, 27); c.fillStyle = C.wall2; c.fillRect(12, 183, 26, 9); c.fillRect(42, 183, 28, 9);
  c.fillStyle = C.ink; c.fillRect(56, 168, 14, 6); c.fillStyle = C.pink; c.fillRect(66, 170, 2, 2);
  if (o.ring) { c.fillStyle = C.gold; c.fillRect(52, 163, 2, 4); c.fillRect(49, 160, 2, 3); c.fillRect(72, 163, 2, 4); c.fillRect(75, 160, 2, 3); c.fillRect(62, 160, 2, 5); } // the phone is ringing
  if (F.has('flowers')) { c.fillStyle = C.ok; c.fillRect(16, 158, 2, 10); c.fillRect(20, 156, 2, 12); c.fillRect(24, 159, 2, 9); c.fillStyle = C.pink; c.fillRect(14, 155, 5, 4); c.fillStyle = C.gold; c.fillRect(19, 152, 5, 4); c.fillStyle = C.soft; c.fillRect(23, 156, 5, 4); c.fillStyle = C.pale; c.fillRect(15, 167, 12, 7); }
  c.fillStyle = C.pale; c.fillRect(268, 178, 34, 4); c.fillRect(270, 190, 30, 3); c.fillStyle = C.shelf; c.fillRect(268, 178, 2, 24); c.fillRect(300, 178, 2, 24); c.fillStyle = C.ink; c.fillRect(268, 202, 4, 4); c.fillRect(298, 202, 4, 4);
  c.fillStyle = C.paper; c.fillRect(274, 172, 7, 6); c.fillStyle = C.ok; c.fillRect(284, 171, 5, 7); c.fillStyle = C.gold; c.fillRect(292, 173, 6, 5);
  if (F.has('chair')) { c.fillStyle = C.top; c.fillRect(328, 164, 18, 4); c.fillRect(328, 150, 4, 14); c.fillStyle = C.shelf; c.fillRect(328, 168, 3, 14); c.fillRect(343, 168, 3, 14); c.fillStyle = C.gold; c.fillRect(332, 160, 14, 4); }
  if (night) { c.fillStyle = 'rgba(8,10,40,.34)'; c.fillRect(0, 0, WW, WH); c.fillStyle = 'rgba(255,242,160,.5)'; c.fillRect(60, 166, 6, 2); } // lights low, the phone's light still on
  if (o.spark) { const [sx, sy] = WARD_SPOT[o.spark.id] || [176, 100], t = o.spark.t; c.fillStyle = C.soft; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 8 + t * 24, z = Math.max(1, 4 - t * 3); c.fillRect(Math.round(sx + Math.cos(a) * r - z / 2), Math.round(sy + Math.sin(a) * r - z / 2), z, z); } }
  if (o.pet && o.pet.complete && o.pet.naturalWidth) { const px = Math.round(o.petx), up = Math.round(o.bob || 0); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(px - 15, 203, 30, 3); c.drawImage(o.pet, px - 20, 205 - 45 + up, 40, 45); }
}

// What the picture shows, in words (the canvas's label).
function wardWords(O) {
  if (!O || !O.beds) return 'The ward before a shift: four made beds, the desk and the trolley.';
  return `The ward${O.size === 'night' ? ' at night' : ''}: ` + O.beds.map((b, i) => b.call ? `the phone, Ward 7, ${OC_STATE[b.state].toLowerCase()}` : `bed ${i + 1}, ${b.name || 'a patient'}, ${OC_STATE[b.state].toLowerCase()}`).join('; ') + '.' + (O.ring ? ' The phone on the desk is ringing.' : '') + ' Each bed is also a button under the picture.';
}

// Fills the canvas that oncall.js put on the page (#wardcv). Safe to call after every redraw.
function wardShow() {
  const cv = document.getElementById('wardcv'); if (!cv) { WARD = null; return; }
  const O = ui.oc && ui.oc.stage !== 'start' ? ui.oc : null, g = ocGame(), n = g.ward.shifts, C = gCols(), d = Math.min(3, devicePixelRatio || 1), w = cv.getBoundingClientRect().width || WW;
  cv.width = Math.round(w * d); cv.height = Math.round(w * WH / WW * d); cv.setAttribute('aria-label', wardWords(O));
  const c = cv.getContext('2d'), pet = phPetImg(), still = phStill(), keep = WARD && WARD.O === O && O ? WARD.petx : 100;
  const W = WARD = { cv, O, petx: keep, spark: null, walk: null };
  const draw = () => { if (!cv.isConnected) return; c.setTransform(cv.width / WW, 0, 0, cv.width / WW, 0, 0); c.imageSmoothingEnabled = false; wardRoom(c, C, { beds: O ? O.beds : [], night: O ? O.size === 'night' : ocPrefs().size === 'night', fix: n, pet, petx: W.petx, spark: W.spark, ring: !!(O && O.ring) }); };
  W.draw = draw; if (pet) pet.onload = draw; draw();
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
