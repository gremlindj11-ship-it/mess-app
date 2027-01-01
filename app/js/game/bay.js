// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Mess · game/bay.js · The Bedside room: one hospital bay, by night or by day, drawn in code, lit by the lamp over the bed.
// The lamp warms what faces it; the monitor adds a little cold green (red when the patient is worse); the window is moonlight.
const BAY_W = 192, BAY_H = 112;
const bayScene = (() => {
  const W = BAY_W, H = BAY_H, DI = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], LX = 78, LY = 29, MX = 165, MY = 42, FL = 80;
  const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)], mul = (c, m) => hex(c).map(v => Math.min(255, v * m));
  const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  // surfaces: 0 wall, 1 floor, 2 things, 3 things standing in front of the light, 4 the view outside, 5 glows by itself
  let base = null, baseDay = null;
  const P = (b, x, y, w, h, col, k) => { x = Math.round(x); y = Math.round(y); const [r, g, bl] = typeof col === 'string' ? hex(col) : col; for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { const n = j * W + i; b.c[n * 3] = r; b.c[n * 3 + 1] = g; b.c[n * 3 + 2] = bl; if (k !== undefined) b.k[n] = k; } };
  function room(day) {
    const b = { c: new Uint8ClampedArray(W * H * 3), k: new Uint8Array(W * H) }, R = rnd(41);
    // wall: plaster, a wooden bump rail, painted panels, skirting
    P(b, 0, 0, W, FL, '#8d8296', 0); for (let i = 0; i < 130; i++) P(b, R() * W, R() * 52, 1 + R() * 3, 1, R() < .5 ? '#847a8e' : '#968b9f');
    P(b, 0, 56, W, 22, '#527a7c'); for (let x = 9; x < W; x += 19) { P(b, x, 58, 1, 20, '#416467'); P(b, x + 1, 58, 1, 20, '#5f898a'); } P(b, 0, 53, W, 4, '#a8795a'); P(b, 0, 53, W, 1, '#c99a74'); P(b, 0, 57, W, 1, '#3d4d58'); P(b, 0, 77, W, 3, '#39505a'); P(b, 0, 77, W, 1, '#648288');
    // floor: big lino squares going away from us
    P(b, 0, FL, W, H - FL, '#7f7f8c', 1); for (let y = FL; y < H; y++) for (let x = 0; x < W; x++) { const z = (y - FL + 7), u = Math.floor((x - 96) / z * 1.1 + 60), v = Math.floor(90 / z); if ((u + v) % 2) P(b, x, y, 1, 1, '#8c8b97', 1); } for (let i = 0; i < 60; i++) P(b, R() * W, FL + 2 + R() * 30, 2 + R() * 6, 1, R() < .5 ? '#777785' : '#9493a0', 1);
    // window: night, a town asleep, half-drawn blind
    const wx = 105, wy = 9, ww = 30, wh = 38; P(b, wx - 3, wy - 3, ww + 6, wh + 6, '#b9afc0', 0); P(b, wx - 3, wy - 3, ww + 6, 1, '#d6ccda'); P(b, wx - 1, wy - 1, ww + 2, wh + 2, '#5f5871');
    for (let y = wy; y < wy + wh; y++) P(b, wx, y, ww, 1, day ? [150 + y * 1.6, 172 + y * 1.1, 200 + y * .5] : [20 + y * .6, 24 + y * .55, 60 + y * .85], 4); if (!day) [[108, 27], [114, 23], [119, 29], [130, 24], [126, 31]].forEach(([x, y], i) => P(b, x, y, 1, 1, i % 2 ? '#7f86c4' : '#cfd3f2', 4));
    [[105, 36, 6], [111, 32, 5], [116, 38, 7], [123, 34, 5], [128, 37, 7]].forEach(([x, y, w], n) => { P(b, x, y, w, wy + wh - y, day ? (n % 2 ? '#8a97b0' : '#7c89a6') : n % 2 ? '#1a1b3d' : '#14152f', 4); P(b, x, y, w, 1, day ? '#aeb9cb' : '#30335f', 4); for (let j = y + 3; j < 46; j += 3) for (let i = x + 1; i < x + w - 1; i += 2) if (R() < .32) P(b, i, j, 1, 1, day ? '#66748f' : R() < .8 ? '#ffc25e' : '#ff9a52', 4); });
    for (let y = wy; y < 21; y += 2) { P(b, wx, y, ww, 1, '#cfc6cf', 0); P(b, wx, y + 1, ww, 1, '#857b90', 0); } P(b, wx, 21, ww, 2, '#e2d9df', 0); P(b, wx + 26, 23, 1, 9, '#cfc6cf', 0); P(b, wx + 14, 23, 2, 24, '#5f5871', 0); P(b, wx - 5, 48, ww + 10, 2, '#cfc3cd', 0); P(b, wx - 5, 50, ww + 10, 1, '#5c526a', 0);
    // on the sill: cards from people who couldn't visit, a plant that could use some water
    P(b, 108, 42, 5, 6, '#f1e6cc', 2); P(b, 109, 44, 3, 2, '#d8606a', 2); P(b, 114, 43, 4, 5, '#cfe0ea', 2); P(b, 115, 45, 2, 1, '#5b86a8', 2); P(b, 125, 43, 6, 5, '#c0664a', 2); P(b, 125, 43, 6, 1, '#de8a66', 2); [[123, 40], [126, 37], [129, 39], [131, 41], [127, 34], [122, 42]].forEach(([x, y], i) => { P(b, x, y, 3, 2, i % 2 ? '#5d9466' : '#3f7655', 2); });
    // the rail of sockets and gas behind the bed, and the lamp on its arm
    P(b, 42, 38, 56, 8, '#c9c6d2', 0); P(b, 42, 38, 56, 1, '#e8e4ec'); P(b, 42, 45, 56, 1, '#7a7588'); P(b, 42, 46, 56, 1, '#665e76'); [[47, '#e9e6ee'], [54, '#e9e6ee']].forEach(([x, c]) => { P(b, x, 40, 5, 4, c, 0); P(b, x + 1, 41, 1, 1, '#4b465a'); P(b, x + 3, 41, 1, 1, '#4b465a'); }); P(b, 88, 40, 4, 4, '#f4f4f6', 0); P(b, 89, 41, 2, 2, '#5a6a86'); P(b, 93, 40, 3, 4, '#3f5f80', 0); P(b, 94, 41, 1, 2, '#d8e2ef');
    P(b, 90, 30, 2, 8, '#55506a', 0); for (let i = 0; i < 10; i++) P(b, 81 + i, 24 + i * .7, 1, 2, '#6b6580', 0); P(b, 90, 29, 3, 3, '#8b859e', 0);
    P(b, 74, 22, 9, 2, '#a4483f', 2); P(b, 73, 24, 11, 2, '#c05a4b', 2); P(b, 72, 26, 13, 2, '#8c3a37', 2); P(b, 76, 21, 5, 1, '#c86a58', 2); P(b, 74, 28, 9, 1, '#fff3cf', 5); P(b, 75, 29, 7, 1, '#ffdf96', 5);
    // name board over the bed, wiped and rewritten
    P(b, 53, 11, 18, 13, '#6d6480', 0); P(b, 54, 12, 16, 11, '#e9e7ea', 0); P(b, 56, 14, 8, 1, '#4e66a0'); P(b, 56, 16, 12, 1, '#8d93ad'); P(b, 56, 18, 10, 1, '#8d93ad'); P(b, 56, 20, 5, 1, '#c25a62'); P(b, 66, 19, 2, 2, '#e8b84c');
    return b;
  }
  function bed(b, o) {
    const br = o.br;
    // drip stand, behind the bed head
    P(b, 48, 22, 1, 64, '#a9adc0', 2); P(b, 45, 22, 7, 1, '#c8ccdc', 2); P(b, 45, 22, 1, 2, '#c8ccdc', 2); P(b, 44, 24, 5, 9, '#cfe2ec', 2); P(b, 45, 27, 3, 5, '#8fc3dc', 2); P(b, 44, 24, 1, 9, '#eef7fb', 2); P(b, 46, 33, 1, 4, '#e2eef4', 2);  P(b, 43, 86, 11, 1, '#5e6078', 2); P(b, 44, 87, 2, 1, '#2f3044', 2); P(b, 51, 87, 2, 1, '#2f3044', 2);
    // frame, wheels, legs
    P(b, 58, 82, 84, 3, '#6f7288', 2); P(b, 58, 82, 84, 1, '#a3a6ba', 2); [[64, 85], [130, 85]].forEach(([x, y]) => { P(b, x, y, 3, 5, '#5a5d74', 2); P(b, x - 1, y + 5, 5, 4, '#2d2e44', 2); P(b, x, y + 6, 2, 2, '#8a8da4', 2); }); for (let i = 0; i < 26; i++) P(b, 84 + i, 84 + (i >> 2), 2, 1, '#5a5d74', 2);
    P(b, 54, 50, 4, 35, '#9b6a4c', 2); P(b, 54, 50, 1, 35, '#c08a64', 2); P(b, 54, 49, 4, 1, '#d6a47c', 2); P(b, 140, 62, 4, 23, '#9b6a4c', 2); P(b, 140, 62, 1, 23, '#c08a64', 2); P(b, 140, 61, 4, 1, '#d6a47c', 2);
    // mattress, with the head end raised
    P(b, 58, 76, 82, 6, '#5f86a6', 2); P(b, 58, 76, 82, 1, '#8fb2cb', 2); for (let i = 0; i < 24; i++) P(b, 58 + i, 59 + i * .72, 1, 78 - (59 + i * .72), '#6e93b1', 2); for (let i = 0; i < 24; i++) P(b, 58 + i, 58 + i * .72, 1, 2, '#d8dfe8', 2);
    // pillow
    for (let i = 0; i < 17; i++) { const e = i < 2 || i > 14 ? 2 : 0; P(b, 57 + i, 50 + i * .55 + e, 1, 12 - e * 2, '#efe9e4', 2); P(b, 57 + i, 60 + i * .55 - e, 1, 2, '#c5bcc4', 2); } P(b, 60, 56, 1, 4, '#d5ccd0', 2); P(b, 71, 55, 1, 4, '#d5ccd0', 2);
    // the patient: face turned to the lamp, a hospital gown, one arm out on the blanket
    const HEAD = ['...hhhhh....', '..hhHHHhhh..', '.hhHHhhhhfs.', '.hhhhhhffff.', 'hhhhhffffeff', 'hhhhfcfffffF', '.hhhffffffff', '.shhffffffm.', '..sffffffff.', '...sfffffs..', '....ssnn....'];
    const sk = [['#d9a183', '#e6b293', '#a8705e', '#c48c72'], ['#95614a', '#a97055', '#6a4138', '#7d4f3f'], ['#66402f', '#79503c', '#452a27', '#54342c']][o.skin || 0], [hd, hl] = { grey: ['#6d6672', '#a39ba5'], brown: ['#4a3034', '#74493f'], fair: ['#a87a4a', '#d4a868'], black: ['#262130', '#463c50'] }[o.hair] || ['#4a3034', '#74493f'], C = { h: hd, H: hl, f: sk[0], F: sk[1], s: sk[2], c: sk[3], e: sk[2], m: '#96504e', n: sk[3] }; HEAD.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') P(b, 64 + i, 47 + j, 1, 1, C[c], 2); }));
    if (o.long) [[63, 51, 3, 9], [62, 54, 3, 8], [65, 56, 3, 5], [66, 49, 2, 7]].forEach(([x, y, w, h], i) => { P(b, x, y, w, h, hd, 2); P(b, x + 1, y + 1, 1, h - 3, hl, 2); });
    for (let i = 0; i < 20; i++) { const y = 57 + i * .55 - (i > 3 && i < 12 ? 1 : 0) - (br && i > 5 && i < 16 ? 1 : 0); P(b, 70 + i, y, 1, 78 - y, '#8fb7bd', 2); P(b, 70 + i, y, 1, 1, '#c2dcdd', 2); if (i % 5 === 2) P(b, 70 + i, y + 3, 1, 1, '#5d8a96', 2); if (i % 5 === 4) P(b, 70 + i, y + 6, 1, 1, '#5d8a96', 2); }
    // blanket: the shape of knees and feet, folds, a turned-down sheet
    const top = (i) => 66.5 - (br && i < 12 ? .8 : 0) - 5.5 * Math.exp(-(((i - 24) / 9) ** 2)) + 3.2 * Math.min(1, i / 44) - 4.2 * Math.exp(-(((i - 45) / 3.4) ** 2)) + (i > 48 ? (i - 48) * 1.2 : 0);
    for (let i = 0; i < 55; i++) { const y = Math.round(top(i)), x = 85 + i; P(b, x, y, 1, 81 - y, '#b9584f', 2); P(b, x, y, 1, 1, '#e08a72', 2); P(b, x, y + 1, 1, 1, '#cc6d5e', 2); P(b, x, 74, 1, 1, '#e9c58a', 2); P(b, x, 76, 1, 1, '#8c3d45', 2); P(b, x, 80, 1, 1, '#7d333f', 2); if ((i * 7 + 3) % 11 < 1) P(b, x, y + 4, 1, 77 - y - 4 > 0 ? 6 : 1, '#9c464a', 2); }
    for (let i = 0; i < 7; i++) { const y = Math.round(top(i)) - 1; P(b, 82 + i, y, 1, 82 - y, i % 3 ? '#ece6e2' : '#d3cacf', 2); P(b, 82 + i, y, 1, 1, '#fffaf0', 2); }
    for (let i = 0, py = 37; i <= 47; i++) { const u = i / 47, yy = Math.round(37 + 27 * Math.sin(Math.min(1, u * 1.35) * 1.571) + (u > .74 ? -3 * (u - .74) / .26 : 0)); if (i < 8 || i > 27) P(b, 46 + i, Math.min(py, yy), 1, Math.abs(yy - py) + 1, '#d4e4ec', 2); py = yy; }
    P(b, 80, 63, 7, 3, '#8fb7bd', 2); P(b, 80, 63, 7, 1, '#c2dcdd', 2); P(b, 87, 63, 10, 2, sk[0], 2); P(b, 87, 65, 10, 1, sk[2], 2); P(b, 96, 63, 4, 2, sk[1], 2); P(b, 96, 65, 4, 1, sk[3], 2); P(b, 92, 63, 1, 3, '#f4efe6', 2); P(b, 97, 62, 1, 1, '#d0d6e6', 2);
    // side rail, down
    P(b, 98, 78, 34, 1, '#c8ccdc', 2); [100, 110, 120, 130].forEach(x => P(b, x, 78, 1, 5, '#a9adc0', 2)); P(b, 98, 82, 34, 1, '#8387a0', 2);
  }
  function front(b) {
    // the monitor on its stand
    P(b, 164, 55, 2, 34, '#5c5f78', 2); P(b, 164, 55, 1, 34, '#8a8da6', 2); P(b, 157, 89, 16, 2, '#4a4c64', 2); P(b, 157, 91, 2, 1, '#22233a', 2); P(b, 171, 91, 2, 1, '#22233a', 2);
    P(b, 147, 29, 36, 27, '#3b3e58', 2); P(b, 147, 29, 36, 1, '#7c80a0', 2); P(b, 147, 29, 1, 27, '#5d6182', 2); P(b, 149, 31, 32, 20, '#0a1424', 5); P(b, 150, 53, 3, 1, '#7f86a4', 2); P(b, 155, 53, 3, 1, '#7f86a4', 2); P(b, 177, 53, 3, 1, '#d8a24a', 2);
    // locker: water jug, a glass, the ward phone
    P(b, 146, 74, 28, 24, '#a87450', 2); P(b, 144, 72, 32, 3, '#d9a878', 2); P(b, 144, 75, 32, 1, '#6e4537', 2); P(b, 149, 78, 22, 7, '#b98360', 2); P(b, 149, 78, 22, 1, '#d9a878', 2); P(b, 157, 81, 6, 1, '#efe2c6', 2); P(b, 149, 87, 22, 9, '#b98360', 2); P(b, 149, 87, 22, 1, '#d9a878', 2); P(b, 168, 90, 1, 3, '#efe2c6', 2); P(b, 146, 98, 28, 1, '#4d3034', 2); P(b, 147, 99, 3, 2, '#3a2730', 2); P(b, 170, 99, 3, 2, '#3a2730', 2);
    P(b, 148, 63, 7, 9, '#a9cfdc', 2); P(b, 148, 66, 7, 6, '#79b0c8', 2); P(b, 148, 62, 7, 1, '#e8b84c', 2); P(b, 149, 64, 1, 7, '#e8f6fa', 2); P(b, 155, 65, 1, 4, '#c6e0e8', 2); P(b, 158, 67, 4, 5, '#bcd9e3', 2); P(b, 158, 69, 4, 3, '#8abdd2', 2); P(b, 165, 69, 9, 3, '#a8404c', 2); P(b, 164, 71, 11, 1, '#7d2f3d', 2); P(b, 163, 66, 13, 2, '#d0596a', 2); P(b, 163, 68, 3, 1, '#a8404c', 2); P(b, 173, 68, 3, 1, '#a8404c', 2); P(b, 168, 69, 3, 2, '#f1e3cf', 2);
  }
  function curtain(b) { // pulled back, nearer to us than everything else
    P(b, 0, 3, 46, 2, '#d3cfdb', 3); P(b, 0, 5, 46, 1, '#5c556c', 3); const E = 34;
    for (let x = 0; x < E; x++) { const f = Math.sin(x * .86) * .5 + Math.sin(x * .31 + 1) * .3, bot = 97 + Math.round(Math.sin(x * .86) * 1.5), pinch = 0; for (let y = 6; y < bot; y++) { const s = 1 + f * .34 * Math.min(1, .55 + y / 90), st = (y + (Math.sin(x * .86) * 1.2 | 0)) % 22; let c = st < 2 ? [226, 196, 150] : st < 3 ? [150, 92, 110] : [203, 122, 132]; P(b, x + pinch, y, 1, 1, c.map(v => Math.min(255, v * s * (x > E - 3 ? 1.12 : 1))), 3); } if (x % 7 === 3) P(b, x, 4, 1, 3, '#f0ecf2', 3); }
    [38, 41, 44].forEach(x => P(b, x, 4, 1, 3, '#f0ecf2', 3));
  }
  // paint(context of a BAY_W x BAY_H canvas, { t: a step count, still, worse, day, hair: 'grey' | 'brown' | 'fair' | 'black', long, skin: 0 to 2 })
  function paint(x, o) {
    const day = !!o.day; if (day && !baseDay) baseDay = room(true); if (!day && !base) base = room(); const B0 = day ? baseDay : base, still = o.still, t = still ? 0 : o.t || 0, b = { c: B0.c.slice(), k: B0.k.slice() }, wave = o.worse ? '#ff7c92' : '#54f0a0';
    if (!still) for (let i = 0; i < 14; i++) { const rx = 105 + (i * 13 + 5) % 30, ry = 23 + (i * 29 + t * (2 + i % 2)) % 24; for (let j = 0; j < 2; j++) { const n = (ry + j) * W + rx; if (b.k[n] === 4) { b.c[n * 3] = day ? 214 : 92; b.c[n * 3 + 1] = day ? 224 : 104; b.c[n * 3 + 2] = day ? 236 : 168; } } }
    bed(b, { hair: o.hair, long: o.long, skin: o.skin, br: !still && (t % (o.worse ? 12 : 22)) < (o.worse ? 6 : 10) }); front(b);
    const sp = o.worse ? 9 : 15; for (let i = 0; i < 30; i++) { const q = (i + 60 - t % 30) % 30, ph = i % sp, y = ph === 5 ? 36 : ph === 6 ? 33 : ph === 7 ? 41 : ph === 8 ? 37 : 38, fade = still ? 1 : 1 - ((t - i + 3000) % 30) / 42; const py = [0, 0, 0, 0, 0, 38, 36, 33, 41][ph] || y; P(b, 150 + i, Math.min(y, py), 1, Math.abs(y - py) + 1, hex(wave).map(v => v * fade), 5); const y2 = 45 + Math.round(Math.sin(i * .7) * 1.4); P(b, 150 + i, y2, 1, 1, hex('#6cc7ff').map(v => v * fade * .9), 5); } P(b, 176, 32, 3, 2, wave, 5); P(b, 177, 47, 2, 2, '#6cc7ff', 5);
    curtain(b);
    const out = x.createImageData(W, H), d = out.data, gl = o.worse ? [1.25, .3, .42] : [.3, 1.1, .72], pulse = still ? 1 : 1 + ((t % sp) === 6 ? .16 : 0);
    for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) {
      const n = y * W + i, k = b.k[n], q = (DI[(y & 3) * 4 + (i & 3)] + .5) / 16; let r = b.c[n * 3], g = b.c[n * 3 + 1], bl = b.c[n * 3 + 2];
      if (k < 4) {
        const dx = i - LX, dy = y - LY, dist = Math.hypot(dx, k === 1 ? (y - 90) * 2.2 + 44 : dy);
        // the shade throws the lamp's light down in a cone; a little leaks up the wall
        const cone = dy > 0 ? Math.max(0, 1 - Math.max(0, Math.abs(dx) - 7 - dy * 1.15) / (6 + dy * .35)) : Math.max(0, 1 - Math.hypot(dx * .8, dy * 1.6) / 16) * .5;
        let w = k === 3 ? .5 * Math.max(0, (i - 8) / 34) * Math.max(0, 1 - Math.abs(y - 58) / 52) : (k === 1 ? 1.15 : k === 2 ? 1.5 : 1.22) / (1 + (dist / 40) ** 2) * cone;
        if (k === 1) { { const e = Math.max(0, Math.min(1, (i - 48) / 12, (152 - i) / 12, (100 - y) / 11)); w *= 1 - .85 * e; } }
        if (k === 0 && y > 47 && i > 52 && i < 146 && y > 50) w *= .8;
        if (day) w *= .72; w = Math.floor(w * 12 + q) / 12;
        let m = Math.max(0, 1 - Math.hypot(i - MX, (y - MY) * (k === 1 ? .55 : 1)) / 46) * (k === 3 ? 0 : .5) * pulse; m = Math.floor(m * 9 + q) / 9;
        let mo = 0; if (k === 1) { const a = i - 112 + (y - FL) * 1.5; if (a > 0 && a < 34 && Math.abs(a - 17) > 1 ) mo = .3 * Math.max(0, Math.min(1, (y - 86) / 8)); } if (day) { mo *= 1.5; if (k !== 1 && k !== 3) mo += .2 * Math.max(0, 1 - Math.hypot(i - 120, (y - 34) * .9) / 74); } mo = Math.floor(mo * 8 + q) / 8;
        const amb = (k === 3 ? .4 : .37) + (day ? .2 : 0), cool = day ? 1.12 : 1.36, vg = 1 - .25 * Math.max(0, Math.hypot((i - 96) / 96, (y - 56) / 60) - .7);
        const ar = amb * (day ? .94 : .82) * vg, ag = amb * (day ? .97 : .86) * vg, ab = amb * cool * vg;
        r = r * (ar + w + mo * .5 + m * gl[0]) + w * 10; g = g * (ag + w * .78 + mo * .7 + m * gl[1]) + w * 3; bl = bl * (ab + w * .46 + mo * 1.3 + m * gl[2]);
      }
      if (k !== 5 && k !== 3) { const gd = Math.hypot(i - LX, (y - LY - 1) * 1.1), a = gd < 11 && y > 26 ? Math.floor((1 - gd / 11) * 4 + q) / 4 * .42 : 0; r += (255 - r) * a; g += (214 - g) * a; bl += (140 - bl) * a; }
      const m4 = n * 4; d[m4] = r; d[m4 + 1] = g; d[m4 + 2] = bl; d[m4 + 3] = 255;
    }
    if (!still) for (let i = 0; i < 8; i++) { const px = Math.round(LX - 20 + (i * 17 + t * .2) % 42), py = Math.round(34 + (i * 13 + t * (i % 2 ? .12 : .08)) % 22), m = (py * W + px) * 4; d[m] += (255 - d[m]) * .3; d[m + 1] += (220 - d[m + 1]) * .3; d[m + 2] += (150 - d[m + 2]) * .3; }
    x.putImageData(out, 0, 0);
  }
  return paint;
})();
