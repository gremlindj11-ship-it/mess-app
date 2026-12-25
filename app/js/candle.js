// Mess · candle.js · The focus candle's room: a night study drawn in code, lit by the candle itself.
// Loaded by petfocus.js (pfLoad) the first time a candle is shown, never up front. Pictures only: the timer is petfocus.js.
// One light has one job: the candle warms whatever faces it and throws the buddy's shadow on the wall; the window is cold and
// dim (Sofia, 23 Dec 2026: "candle needs work looks bad"; the standard is the Royal Mess ward room). Every pixel keeps its own colour and what kind of surface it is, and the light is worked out over the top.
const CS_W = 144, CS_H = 96;
const candleScene = (() => {
  const W = CS_W, H = CS_H, BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], CX = 100, FOOT = 75;
  const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  // surfaces: 0 wall, 1 desk top, 2 desk front, 3 thing on the desk, 4 the view outside (not lit), 5 glows by itself
  let base = null, petC = null;
  const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  function buf() { return { c: new Uint8ClampedArray(W * H * 3), k: new Uint8Array(W * H), t: new Uint8Array(W * H) }; }
  const P = (b, x, y, w, h, col, k) => { const [r, g, bl] = typeof col === 'string' ? hex(col) : col; for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { const n = j * W + i; b.c[n * 3] = r; b.c[n * 3 + 1] = g; b.c[n * 3 + 2] = bl; if (k !== undefined) b.k[n] = k; } };
  function room() {
    const b = buf(), R = rnd(77);
    // the wall: plaster above, painted boards below
    P(b, 0, 0, W, H, '#8a7392', 0); for (let i = 0; i < 90; i++) P(b, R() * W | 0, R() * 50 | 0, 1 + R() * 3 | 0, 1, R() < .5 ? '#816a8a' : '#927b99');
    P(b, 0, 52, W, 20, '#54757c'); P(b, 0, 50, W, 1, '#a9808a'); P(b, 0, 51, W, 1, '#5e4358'); for (let x = 5; x < W; x += 11) { P(b, x, 52, 1, 20, '#3f5a66'); P(b, x + 1, 52, 1, 20, '#658a8f'); }
    // the window: arched, stone round it, a town asleep outside
    const wx = 8, ww = 34, wy = 5, wb = 57, mid = wx + ww / 2;
    for (let y = wy - 3; y < wb; y++) for (let x = wx - 3; x < wx + ww + 3; x++) { const ar = ww / 2, inA = (g) => y >= wy + ar ? x >= wx - g && x < wx + ww + g : Math.hypot(x + .5 - mid, y + .5 - wy - ar) < ar + g; if (inA(3) && !inA(1)) P(b, x, y, 1, 1, ((y / 5 | 0) + (x < mid ? 0 : 1)) % 2 ? '#a596b4' : '#9486a6', 0); else if (inA(1)) P(b, x, y, 1, 1, inA(0) ? [22 + y * .55, 24 + y * .5, 62 + y * .75] : '#6d6189', inA(0) ? 4 : 0); }
    const sky = (x, y) => b.k[y * W + x] === 4, dot = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (sky(i, j)) P(b, i, j, 1, 1, c, 4); };
    [[13, 17], [20, 11], [36, 20], [16, 27], [38, 30], [23, 24]].forEach(([x, y], i) => dot(x, y, 1, 1, i % 2 ? '#7f86c4' : '#c9cdf0'));
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (Math.hypot(x, y) < 4.4 && Math.hypot(x + 2.4, y + 1.4) > 3.9) dot(32 + x, 15 + y, 1, 1, '#fff0cf');
    [[8, 41, 7], [15, 36, 6], [21, 43, 8], [29, 34, 5], [34, 39, 8]].forEach(([x, y, w], n) => { dot(x, y, w, 20, n % 2 ? '#191a3c' : '#14142f'); dot(x, y, w, 1, '#2f3160'); for (let j = y + 3; j < 56; j += 3) for (let i = x + 1; i < x + w - 1; i += 2) if (R() < .3) dot(i, j, 1, 1, R() < .8 ? '#ffc25e' : '#ff9a52'); });
    P(b, mid - 1, wy, 2, wb - wy, '#6d6189', 0); [22, 39].forEach(y => P(b, wx, y, ww, 1, '#6d6189', 0)); P(b, wx - 5, wb, ww + 10, 3, '#b3a4be', 0); P(b, wx - 5, wb + 3, ww + 10, 1, '#5b4a6b', 0);
    // a cork board with a term's worth of good intentions
    P(b, 58, 8, 32, 24, '#6b4234', 0); P(b, 59, 9, 30, 22, '#b98455'); for (let i = 0; i < 40; i++) P(b, 59 + R() * 30 | 0, 9 + R() * 22 | 0, 1, 1, R() < .5 ? '#a87446' : '#c79566');
    const note = (x, y, w, h, c, l) => { P(b, x + 1, y + 1, w, h, '#8a5c3c'); P(b, x, y, w, h, c); for (let j = y + 3; j < y + h - 1; j += 2) P(b, x + 1, j, w - 2 - (j % 3), 1, l); P(b, x + (w >> 1), y, 1, 1, '#d8434f'); };
    note(61, 11, 9, 9, '#f3e6c8', '#b3a27e'); note(72, 11, 7, 10, '#f4b7b9', '#c57c86'); note(81, 12, 6, 7, '#cfe3d0', '#8fae9a'); note(63, 22, 11, 7, '#dfe3f2', '#a3abc9'); note(77, 23, 9, 6, '#f6d98d', '#c9a352');
    // two shelves of books, a trailing plant, a small jar
    const COL = ['#b5484e', '#3f7d86', '#d79a4e', '#5b5f9e', '#e4d3b1', '#7d4a6e', '#4f8a62', '#c96a4a'], shelf = (y, from, to, gap) => { let x = from; while (x < to) { const w = 2 + (R() * 3 | 0), h = 9 + (R() * 6 | 0); if (x + w > to) break; if (gap && x > gap[0] && x < gap[1]) { x = gap[1]; continue; } const c = COL[R() * COL.length | 0]; P(b, x, y - h, w, h, c, 0); P(b, x + w - 1, y - h, 1, h, hex(c).map(v => v * .62)); if (w > 2) { P(b, x, y - h + 2, w - 1, 1, '#f0dcae'); P(b, x, y - 3, w - 1, 1, '#f0dcae'); } x += w; } P(b, from - 3, y, to - from + 6, 2, '#9a6245', 0); P(b, from - 3, y + 2, to - from + 6, 1, '#4d2d33', 0); };
    shelf(23, 110, 140, [128, 137]); shelf(43, 110, 140, [110, 118]);
    P(b, 129, 17, 7, 6, '#c9694c', 0); P(b, 128, 16, 9, 1, '#e08a63'); P(b, 134, 17, 2, 6, '#96452f'); [[127, 13], [130, 10], [133, 12], [136, 14], [129, 14], [134, 9], [138, 17], [138, 21], [139, 25], [137, 28], [126, 17], [125, 21]].forEach(([x, y], i) => { P(b, x, y, 3, 2, i % 2 ? '#5fa06a' : '#417f59', 0); P(b, x + 1, y, 1, 1, '#93c98b'); });
    P(b, 111, 36, 6, 7, '#9cc3c4', 0); P(b, 111, 35, 6, 1, '#d6a65c'); P(b, 112, 39, 4, 4, '#d8a24a'); P(b, 112, 37, 1, 5, '#dff2ef');
    return b;
  }
  function desk(b) {
    const R = rnd(31);
    for (let y = 70; y < 84; y++) P(b, 0, y, W, 1, y === 70 ? '#e0a56e' : (y % 4 === 1 ? '#b87647' : '#c58350'), 1); for (let i = 0; i < 70; i++) P(b, R() * W | 0, 71 + R() * 12 | 0, 3 + R() * 10 | 0, 1, R() < .5 ? '#b27041' : '#cf8f5b', 1);
    P(b, 0, 84, W, 1, '#e9b37c', 2); P(b, 0, 85, W, 11, '#8a5038', 2); P(b, 0, 85, W, 1, '#5d3130', 2); [[8, 40], [54, 38], [98, 38]].forEach(([x, w]) => { P(b, x, 88, w, 8, '#9a5c3f', 2); P(b, x, 88, w, 1, '#b5744f', 2); P(b, x, 88, 1, 8, '#5d3130', 2); P(b, x + w - 1, 88, 1, 8, '#5d3130', 2); P(b, x + (w >> 1) - 3, 91, 6, 2, '#e0b25c', 2); P(b, x + (w >> 1) - 3, 93, 6, 1, '#6e3f2c', 2); });
    // the open book, drawn as it lies: far edge shorter than the near one
    for (let j = 0; j < 9; j++) { const l = 47 - (j * .7 | 0), r = 82 + (j * .7 | 0), y = 71 + j; P(b, l - 1, y + 1, r - l + 2, 1, '#5b3a52', 3); P(b, l, y, r - l, 1, '#efe2c6', 3); if (j > 0 && j < 8 && j % 2) { P(b, l + 3, y, 11 - (j % 3), 1, '#a9977f', 3); P(b, 68, y, 11 - ((j + 1) % 3), 1, '#a9977f', 3); } } P(b, 64, 71, 1, 9, '#b8a487', 3); P(b, 65, 71, 1, 9, '#d3c2a3', 3); P(b, 70, 74, 6, 1, '#f1a7a7', 3); P(b, 63, 78, 2, 5, '#c9434f', 3);
    // mug, and a pile of books waiting their turn
    P(b, 25, 70, 9, 9, '#4f8790', 3); P(b, 25, 70, 9, 1, '#a8d0cc', 3); P(b, 26, 71, 7, 1, '#4a2b2a', 3); P(b, 32, 72, 2, 7, '#7fb7b6', 3); P(b, 22, 72, 3, 1, '#4f8790', 3); P(b, 22, 73, 1, 3, '#4f8790', 3); P(b, 22, 76, 3, 1, '#4f8790', 3); P(b, 27, 74, 3, 3, '#f0dcae', 3);
    [[117, 76, 24, 4, '#8f3d4d'], [119, 72, 21, 4, '#40737d'], [118, 69, 20, 3, '#cf924a']].forEach(([x, y, w, h, c]) => { P(b, x, y, w, h, c, 3); P(b, x, y, w, 1, hex(c).map(v => Math.min(255, v * 1.3)), 3); P(b, x, y + 1, 2, h - 2, '#f2e4c4', 3); P(b, x + 6, y + 1, 1, h - 2, '#f0dcae', 3); }); P(b, 122, 67, 13, 2, '#e8c24f', 3); P(b, 135, 67, 2, 2, '#e89aa0', 3); P(b, 120, 67, 2, 2, '#f0d6ae', 3);
  }
  // paint(context of a CS_W x CS_H canvas, o)
  // o: { h: candle height in pixels (2 to 27), lit, t: a step count for the flicker, still, pet: image or canvas, smoke: 0 to 1 }
  function paint(x, o) {
    if (!base) base = room(); const b = { c: base.c.slice(), k: base.k.slice() }, still = o.still, t = still ? 0 : o.t || 0, h = Math.max(2, Math.round(o.h)), top = FOOT - h, fy = top - 5;
    // rain in the window
    if (!still) for (let i = 0; i < 16; i++) { const rx = 8 + (i * 13 + 5) % 34, ry = 4 + (i * 29 + t * (3 + i % 2)) % 52; for (let j = 0; j < 3; j++) { const n = (ry + j) * W + rx; if (b.k[n] === 4) { b.c[n * 3] = 92; b.c[n * 3 + 1] = 104; b.c[n * 3 + 2] = 168; } } }
    // the buddy, behind the desk; its outline is kept for the shadow
    const PX = 43, PY = 31; let pd = null;
    if (o.pet) { petC = petC || Object.assign(document.createElement('canvas'), { width: 42, height: 47 }); const g = petC.getContext('2d', { willReadFrequently: true }); g.clearRect(0, 0, 42, 47); g.drawImage(o.pet, 0, 0, 42, 47); pd = g.getImageData(0, 0, 42, 47).data; const bob = still ? 0 : (t >> 3) % 2;
      for (let j = 0; j < 47; j++) for (let i = 0; i < 42; i++) { const n = (j * 42 + i) * 4; if (pd[n + 3] > 128) P(b, PX + i, PY + j + bob, 1, 1, [pd[n], pd[n + 1], pd[n + 2]], 6); } }
    desk(b);
    // the candle: a brass dish, wax that has run and set, the flame
    const wax = Math.round((27 - h) / 27 * 5); P(b, CX - 9, FOOT + 2, 19, 2, '#c18a3c', 3); P(b, CX - 8, FOOT + 1, 17, 1, '#f1cd77', 3); P(b, CX - 7, FOOT + 4, 15, 1, '#7c4d2b', 3); P(b, CX - 12, FOOT, 3, 1, '#d9a550', 3); P(b, CX - 13, FOOT + 1, 1, 2, '#a8742f', 3); P(b, CX - 12, FOOT + 3, 3, 1, '#8a5a2a', 3);
    P(b, CX - 4 - (wax >> 1), FOOT, 9 + wax, 1, '#f5e3c0', 3); P(b, CX - 3 - (wax >> 2), FOOT - 1, 7 + (wax >> 1), 1, '#fbeed2', 3);
    P(b, CX - 3, top, 7, h, '#f3dfba', 3); P(b, CX - 3, top, 2, h, '#d8bd96', 3); P(b, CX + 2, top, 2, h, '#fbeed2', 3); P(b, CX - 2, top, 5, 1, '#fff5dd', 3); P(b, CX - 1, top + 1, 3, 1, '#e7c78f', 3);
    if (h > 5) { P(b, CX - 4, top + 1, 1, Math.min(h - 2, 7), '#ead3aa', 3); P(b, CX - 4, top + Math.min(h - 1, 8), 1, 1, '#fff5dd', 3); P(b, CX + 4, top + 1, 1, Math.min(h - 3, 4), '#fff5dd', 3); } if (h > 14) P(b, CX, top + 2, 1, 6, '#fffaf0', 3);
    P(b, CX, top - 2, 1, 2, o.lit ? '#ff9b4a' : '#3b2b3b', o.lit ? 5 : 3);
    const sway = still ? 0 : [0, 0, 1, 0, 0, -1, 0, 0][t % 8], tall = still ? 0 : [0, 1, 0, 0, 1, 0, -1, 0][(t * 3) % 8];
    if (o.lit) { const F = ['..o..', '..o..', '.oyo.', '.oyo.', 'oyyyo', 'oywyo', 'oywwo', '.ywy.', '.bwb.']; F.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; const up = j < 3 ? sway : 0; P(b, CX - 2 + i + up, top - 10 - (j < 4 ? tall : 0) + j, 1, 1, { o: '#ff8a3a', y: '#ffd05a', w: '#fff8dc', b: '#6d8cf0' }[c], 5); })); if (tall > 0) P(b, CX - 1, top - 7, 3, 1, '#ffd05a', 5); }
    // light
    const out = x.createImageData(W, H), d = out.data, fl = o.lit ? (still ? 1 : 1 + [0, .035, -.02, .02, -.045, .03, 0, -.03][t % 8]) : 0, petAt = (px, py) => { const i = Math.round(px - PX), j = Math.round(py - PY); return pd && i >= 0 && j >= 0 && i < 42 && j < 47 && pd[(j * 42 + i) * 4 + 3] > 128; };
    for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) {
      const n = y * W + i, k = b.k[n], q = (BAY[(y & 3) * 4 + (i & 3)] + .5) / 16; let r = b.c[n * 3], g = b.c[n * 3 + 1], bl = b.c[n * 3 + 2];
      if (k < 4 || k === 6) {
        const dx = i - CX, dy = y - fy, dist = Math.hypot(dx, k === 1 ? dy * 1.9 - 34 : dy); let w = 0;
        if (o.lit) {
          w = k === 0 ? 1.25 / (1 + (dist / 34) ** 2) : k === 1 ? 1.5 / (1 + (dist / 30) ** 2) : k === 2 ? .34 / (1 + (dx / 46) ** 2) : 1.45 / (1 + (dist / 38) ** 2);
          if (k === 0) { const s = .7; if (petAt(CX + dx * s, fy + dy * s) ) w *= .3; if (y > fy + 6 && i > 110 && y > 61 - (i - 110) * .3) w *= .55; }
          if (k === 6) { const e = petAt(i + 2, y - 1) && petAt(i + 4, y); w *= e ? .92 : 1.45; w *= .72 + .5 * Math.max(0, Math.min(1, (i - PX) / 42)); }
          if (k === 1) { { const e = (dx / 15) ** 2 + ((y - 79.5) / 2.6) ** 2; if (e < 1) w *= .5 + .4 * e; } if (i > 116 && y > 79 && y < 82) w *= .55; if (i < 26 && i > 8 && y < 80) w *= .55; }
          w *= fl;
        }
        w = Math.floor(w * 11 + q) / 11;
        let mo = k === 0 ? (Math.abs(i - 25) < 26 && y > 58 ? .1 : 0) : 0; if (k === 1) { const a = i - 8 - (y - 70) * 1.1; if (a > 0 && a < 34 && Math.abs(a - 17) > 1) mo = .34; } if (k === 6) mo = i < PX + 15 ? .2 : 0; if (k === 3 && i < 45) mo = .18; if (o.lit) mo *= .55; mo = Math.floor(mo * 8 + q) / 8;
        const amb = o.lit ? .3 : .42, ar = amb * .86, ag = amb * .8, ab = amb * 1.32;
        r = r * (ar + w * 1.02 + mo * .5) + w * 12; g = g * (ag + w * .74 + mo * .75) + w * 3; bl = bl * (ab + w * .4 + mo * 1.5);
      } else if (k === 4 && o.lit) { r *= .92; g *= .92; bl *= .96; }
      if (o.lit && k !== 5) { const gd = Math.hypot(i - CX, (y - fy) * .9), a = gd < 13 ? Math.floor((1 - gd / 13) * .5 * 5 + q) / 5 * .5 : 0; r += (255 - r) * a; g += (205 - g) * a; bl += (120 - bl) * a; }
      const m = n * 4; d[m] = r; d[m + 1] = g; d[m + 2] = bl; d[m + 3] = 255;
    }
    // steam off the mug, dust in the light, smoke when it has gone out
    const ad = (px, py, c, a) => { px |= 0; py |= 0; if (px < 0 || py < 0 || px >= W || py >= H) return; const m = (py * W + px) * 4; d[m] += (c[0] - d[m]) * a; d[m + 1] += (c[1] - d[m + 1]) * a; d[m + 2] += (c[2] - d[m + 2]) * a; };
    for (let i = 0; i < 9; i++) ad(29 + Math.round(Math.sin((t + i * 3) / 5) * 1.6), 68 - i * 2 + (t >> 1) % 2, [210, 205, 230], .34 - i * .034);
    if (o.lit && !still) for (let i = 0; i < 9; i++) ad(CX - 34 + (i * 23 + t * (i % 2 ? .25 : .15)) % 60, 60 - (i * 17 + t * .35) % 48, [255, 214, 140], .4);
    if (o.smoke) for (let i = 0; i < 18; i++) ad(CX + Math.round(Math.sin((t + i * 2) / 4) * (i / 6)), top - 4 - i * 1.6, [205, 200, 225], (.5 - i * .026) * o.smoke);
    x.putImageData(out, 0, 0);
  }
  return paint;
})();
