// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Mess · game/wardpaint.js · The On call ward, painted in code the way the Bedside bay is (bay.js): plaster, a wooden rail, painted
// panels, lino. The light tells you who needs you: the lamp over a bed is on while that patient is waiting, a call light glows when
// they want another look, and it is off with the curtain part drawn once they are settled. Nothing here knows any medicine.
// Bed centres match WARD_BEDX in ward.js, at 220 across instead of 352.
const WP_W = 220, WP_H = 130;
const wardPaint = (() => {
  const W = WP_W, H = WP_H, FL = 78, BX = [33, 84, 136, 187], DI = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)], rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  // surfaces: 0 wall, 1 floor, 2 things, 3 things nearer than the lamps, 4 the view outside, 5 glows by itself
  const P = (b, x, y, w, h, col, k) => { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); const [r, g, bl] = typeof col === 'string' ? hex(col) : col; for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { const n = j * W + i; b.c[n * 3] = r; b.c[n * 3 + 1] = g; b.c[n * 3 + 2] = bl; if (k !== undefined) b.k[n] = k; } };
  const NUM = ['010110010010111', '110001010100111', '110001010001110', '101101111001001']; // 1 to 4, three across and five down
  const HAIR = [['#262130', '#463c50'], ['#6d6672', '#a39ba5'], ['#4a3034', '#74493f'], ['#a87a4a', '#d4a868'], ['#3a2a30', '#5e4440']], SKIN = [['#d9a183', '#e9b999', '#a8705e'], ['#95614a', '#ad755a', '#6a4138'], ['#66402f', '#7d533e', '#452a27'], ['#c98d6c', '#dfa886', '#925d4b']];
  const BLANKET = [['#b9584f', '#dd8671', '#8c3d45', '#e9c58a'], ['#4f7f86', '#86b3b3', '#35596a', '#e2d3a4'], ['#7d6391', '#ab8fb8', '#57426f', '#e8bfa0'], ['#a8783f', '#d5a764', '#7a5133', '#f0dcae']];
  function room(b, o) {
    const R = rnd(41), F = o.has, night = o.night;
    P(b, 0, 0, W, FL, '#8d8296', 0); for (let i = 0; i < 190; i++) P(b, R() * W, R() * 46, 1 + R() * 3, 1, R() < .5 ? '#847a8e' : '#968b9f');
    P(b, 0, 52, W, 24, '#527a7c'); for (let x = 7; x < W; x += 17) { P(b, x, 54, 1, 20, '#416467'); P(b, x + 1, 54, 1, 20, '#5f898a'); }
    P(b, 0, 49, W, 4, '#a8795a'); P(b, 0, 49, W, 1, '#c99a74'); P(b, 0, 53, W, 1, '#3d4d58'); P(b, 0, 75, W, 3, '#39505a'); P(b, 0, 75, W, 1, '#648288');
    // lino squares, going away from us
    P(b, 0, FL, W, H - FL, '#7f7f8c', 1); for (let y = FL; y < H; y++) for (let x = 0; x < W; x++) { const z = y - FL + 14, u = Math.floor((x - 110) / z * 1.7 + 60), v = Math.floor(170 / z); if ((u + v) % 2) P(b, x, y, 1, 1, '#8c8b97', 1); } for (let i = 0; i < 90; i++) P(b, R() * W, FL + 2 + R() * 48, 2 + R() * 6, 1, R() < .5 ? '#777785' : '#9493a0', 1);
    // the window: the town asleep, or a pale morning
    const wx = 73, wy = 8, ww = 74, wh = 23; P(b, wx - 3, wy - 3, ww + 6, wh + 6, '#b9afc0', 0); P(b, wx - 3, wy - 3, ww + 6, 1, '#d6ccda'); P(b, wx - 1, wy - 1, ww + 2, wh + 2, '#5f5871');
    for (let y = wy; y < wy + wh; y++) P(b, wx, y, ww, 1, night ? [20 + y * .8, 24 + y * .7, 60 + y * 1.2] : [176 + y * 2, 190 + y * 1.3, 204 + y * .4], 4);
    if (night) { [[78, 16], [88, 18], [95, 15], [104, 17], [119, 16], [142, 17]].forEach(([x, y], i) => P(b, x, y, 1, 1, i % 2 ? '#7f86c4' : '#cfd3f2', 5)); [[131, 3, 3], [130, 4, 5], [129, 5, 6], [129, 6, 6], [130, 7, 5], [131, 8, 3]].forEach(([x, y, w]) => P(b, x, y + 11, w, 1, '#f3e8c2', 5)); P(b, 132, 15, 3, 3, [31, 35, 79], 5); }
    let bx = wx; [7, 5, 8, 6, 9, 5, 7, 6, 8, 5, 8].forEach((w, n) => { const top = 20 + [3, 0, 4, 1, 5, 2, 0, 4, 1, 3, 2][n]; w = Math.min(w, wx + ww - bx); if (w <= 0) return; P(b, bx, top, w, wy + wh - top, night ? (n % 2 ? '#1a1b3d' : '#14152f') : n % 2 ? '#8a97b0' : '#7c89a6', 4); P(b, bx, top, w, 1, night ? '#30335f' : '#aeb9cb', 4); for (let j = top + 2; j < wy + wh - 1; j += 3) for (let i = bx + 1; i < bx + w - 1; i += 2) if (R() < .34) P(b, i, j, 1, 1, night ? (R() < .8 ? '#ffc25e' : '#ff9a52') : '#66748f', night ? 5 : 4); bx += w; });
    P(b, wx + 36, wy, 2, wh, '#5f5871', 0); P(b, wx - 5, wy + wh + 1, ww + 10, 2, '#cfc3cd', 0); P(b, wx - 5, wy + wh + 3, ww + 10, 1, '#5c526a', 0);
    // the blind: hangs off one end until it is fixed
    if (F('blind')) { for (let y = wy; y < wy + 4; y += 2) { P(b, wx, y, ww, 1, '#d8cfd6', 0); P(b, wx, y + 1, ww, 1, '#857b90', 0); } P(b, wx, wy + 4, ww, 2, '#e2d9df', 0); P(b, wx + ww - 5, wy + 6, 1, 8, '#cfc6cf', 0); }
    else { P(b, wx, wy, ww, 1, '#d8cfd6', 0); for (let i = 0; i < ww; i++) for (let j = 0; j < 9; j++) { const y = wy + 1 + j + Math.floor(i * .13); if (i > 3 + j * .8 || j < 2) P(b, wx + i, y, 1, 1, j === 8 ? '#e2d9df' : j % 2 ? '#857b90' : '#d0c7cf', 0); } P(b, wx + 3, wy, 1, 14, '#cfc6cf', 0); }
    // the whiteboard: wiped until fixed, then a line for each bed and a green dot when they are done
    P(b, 13, 6, 40, 24, '#6d6480', 0); P(b, 14, 7, 38, 22, '#e9e7ea', 0); P(b, 14, 30, 38, 1, '#5c526a', 0); P(b, 18, 29, 7, 1, '#c25a62', 0); P(b, 27, 29, 6, 1, '#4e66a0', 0);
    if (F('board')) { P(b, 17, 8, 14, 1, '#4e66a0'); for (let i = 0; i < 4; i++) { const y = 11 + i * 4, q = o.beds[i]; P(b, 17, y, 2, 2, '#4e66a0'); P(b, 21, y + 1, q ? 13 + (i * 5) % 8 : 5, 1, q ? '#5a5f80' : '#c4c4d2'); if (q) P(b, 45, y, 3, 2, q.state === 'done' ? '#4f9a6c' : q.state === 'away' ? '#c4c4d2' : '#e8a83c'); } }
    else { for (let i = 0; i < 30; i++) P(b, 16 + R() * 28, 9 + R() * 18, 2 + R() * 6, 1, '#d9d7e0'); P(b, 32, 21, 8, 1, '#b7bad0'); }
    // the clock: stopped and crooked until it is fixed
    const cx = 187, cy = 18; for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const r = Math.hypot(x, y); if (r < 7.4) P(b, cx + x, cy + y, 1, 1, r > 5.9 ? (y < 0 ? '#c9c3d3' : '#5f5871') : '#efebe6', 0); } [[0, -5], [5, 0], [0, 5], [-5, 0]].forEach(([x, y]) => P(b, cx + x, cy + y, 1, 1, '#7a7288'));
    if (F('clock')) { P(b, cx, cy - 4, 1, 5, '#2f2a44'); P(b, cx, cy, 4, 1, '#2f2a44'); } else { P(b, cx - 1, cy, 1, 5, '#2f2a44'); P(b, cx - 3, cy + 1, 3, 1, '#2f2a44'); P(b, cx + 2, cy - 4, 1, 3, '#a9a3b5'); P(b, cx + 3, cy - 2, 1, 2, '#a9a3b5'); }
  }
  function headwall(b, i, q) { // the rail behind a bed, its lamp and the call light
    const x = BX[i], on = q && (q.state === 'new' || q.state === 'back');
    P(b, x - 17, 43, 34, 5, '#c9c6d2', 0); P(b, x - 17, 43, 34, 1, '#e8e4ec'); P(b, x - 17, 48, 34, 1, '#665e76'); [-13, 9].forEach(d => { P(b, x + d, 44, 4, 3, '#e9e6ee', 0); P(b, x + d + 1, 45, 1, 1, '#4b465a'); P(b, x + d + 3, 45, 1, 1, '#4b465a'); }); P(b, x + 14, 44, 2, 3, '#3f5f80', 0);
    // lamp
    P(b, x - 1, 41, 2, 3, '#55506a', 0); P(b, x - 3, 34, 6, 1, '#c86a58', 2); P(b, x - 5, 35, 10, 2, '#c05a4b', 2); P(b, x - 6, 37, 12, 2, '#9c423d', 2); P(b, x - 5, 39, 10, 1, on ? '#fff3cf' : '#5d4a52', on ? 5 : 2); if (on) P(b, x - 3, 40, 6, 1, '#ffdf96', 5);
    // number plate, and the call light beside it
    P(b, x - 16, 34, 7, 7, '#e9e7ea', 0); P(b, x - 16, 41, 7, 1, '#5c526a', 0); [...NUM[i]].forEach((v, n) => { if (v === '1') P(b, x - 14 + n % 3, 35 + Math.floor(n / 3), 1, 1, '#38335a'); });
    const lit = q && q.state === 'back', ok = q && q.state === 'done'; P(b, x + 9, 34, 6, 5, '#d6d0dc', 0); P(b, x + 10, 35, 4, 3, lit ? '#ffd25a' : ok ? '#6fcf97' : '#8a8398', lit || ok ? 5 : 0);
  }
  function bed(b, i, q) {
    const x = BX[i], S = SKIN[(i * 3 + (q ? q.seed : 0)) % 4], [hd, hl] = HAIR[(i * 2 + (q ? q.seed : 0)) % 5], [B, B1, B2, BT] = BLANKET[i], here = q && q.state !== 'done', asleep = here && q.state === 'away';
    // locker beside the bed, with a glass, and a card for someone who has been in
    P(b, x + 18, 63, 11, 17, '#a87450', 2); P(b, x + 17, 62, 13, 2, '#d9a878', 2); P(b, x + 17, 64, 13, 1, '#6e4537', 2); P(b, x + 19, 66, 9, 5, '#b98360', 2); P(b, x + 23, 68, 2, 1, '#efe2c6', 2); P(b, x + 19, 72, 9, 7, '#b98360', 2); P(b, x + 26, 75, 1, 2, '#efe2c6', 2); if (here) { P(b, x + 19, 57, 3, 5, '#bcd9e3', 2); P(b, x + 19, 59, 3, 3, '#8abdd2', 2); if (i % 2) { P(b, x + 24, 57, 4, 5, '#f1e6cc', 2); P(b, x + 25, 59, 2, 1, '#d8606a', 2); } }
    // frame and head end
    P(b, x - 15, 51, 30, 12, '#9b6a4c', 2); P(b, x - 15, 51, 30, 1, '#d6a47c', 2); P(b, x - 13, 53, 26, 8, '#8a5c43', 2); P(b, x - 16, 50, 2, 14, '#b98360', 2); P(b, x + 14, 50, 2, 14, '#b98360', 2);
    const wd = (y) => 14 + (y - 58) * .075; for (let y = 58; y < 99; y++) { const w = Math.round(wd(y)); P(b, x - w, y, w * 2, 1, '#dcdde4', 2); P(b, x - w, y, 1, 1, '#f4f3f4', 2); P(b, x + w - 1, y, 1, 1, '#a9a9bd', 2); }
    // pillow
    P(b, x - 11, 55, 22, 10, '#efe9e4', 2); P(b, x - 12, 56, 24, 8, '#efe9e4', 2); P(b, x - 11, 55, 22, 1, '#fffaf0', 2); P(b, x - 11, 64, 22, 1, '#c5bcc4', 2); P(b, x - 12, 63, 1, 1, '#c5bcc4', 2); P(b, x + 9, 58, 1, 4, '#d5ccd0', 2);
    if (here) {
      // the head on the pillow, turned a little to one side, eyes closed or lowered: never a cartoon face
      const t = i % 2 ? 1 : -1, HEAD = ['..hhhhh..', '.hhHHHhh.', 'hhHHhhhhh', 'hhfffffhh', 'hffffFFfh', 'hfssfssfh', '.ffffFff.', '.ffsssff.', '..fffff..', '...sss...']; P(b, x - 6, 62, 12, 3, '#d5ccd0', 2);
      HEAD.forEach((r, j) => [...(t > 0 ? r : [...r].reverse().join(''))].forEach((c, k) => { if (c !== '.') P(b, x - 5 + k + (t > 0 ? 1 : 0), 55 + j, 1, 1, { h: hd, H: hl, f: S[0], F: S[1], s: S[2] }[c], 2); }));
      P(b, x - 10, 65, 20, 5, '#8fb7bd', 2); P(b, x - 10, 65, 20, 1, '#c2dcdd', 2); P(b, x - 2, 65, 4, 2, S[2], 2); P(b, x - 11, 66, 1, 5, '#7ca3ad', 2); P(b, x + 10, 66, 1, 5, '#5d8a96', 2);
    }
    // blanket: a body under it, or a made bed
    const y0 = here ? (asleep ? 67 : 70) : 68; for (let y = y0; y < 99; y++) { const w = Math.round(wd(y)) + 1; for (let k = -w; k < w; k++) {
      const u = k / w, body = here ? Math.exp(-(((k + (i % 2 ? 1 : -1)) / 8.5) ** 2)) * (y < 92 ? 1 : .5) : 0, legs = here && y > 80 ? Math.exp(-((k / 1.6) ** 2)) * .5 : 0, fold = Math.sin(k * .9 + y * .35 + i) * .1, m = .78 + body * .34 - legs * .5 + fold * (here ? 1 : .35) - Math.max(0, Math.abs(u) - .82) * 1.3;
      P(b, x + k, y, 1, 1, hex(m > 1.02 ? B1 : B).map(v => Math.min(255, v * m * (m > 1.02 ? .92 : 1.1))), 2); } }
    for (let k = -16; k < 16; k++) { P(b, x + k, y0 - 2, 1, 4, k % 5 ? '#ece6e2' : '#d3cacf', 2); P(b, x + k, y0 - 2, 1, 1, '#fffaf0', 2); P(b, x + k, y0 + 2, 1, 1, B2, 2); } [88, 91].forEach(y => P(b, x - Math.round(wd(y)), y, Math.round(wd(y)) * 2, 1, BT, 2));
    if (here && !asleep) { P(b, x + (i % 2 ? -10 : 3), 72, 8, 2, S[0], 2); P(b, x + (i % 2 ? -10 : 3), 74, 8, 1, S[2], 2); P(b, x + (i % 2 ? -3 : 1), 72, 3, 3, S[1], 2); } // one arm out on the blanket
    if (!here) { P(b, x - 11, 82, 22, 6, '#ece6e2', 2); P(b, x - 11, 82, 22, 1, '#fffaf0', 2); P(b, x - 11, 85, 22, 1, '#c5bcc4', 2); P(b, x - 11, 88, 22, 1, B2, 2); } // a clean blanket, folded
    // foot end, its chart, the wheels
    P(b, x - 19, 96, 38, 12, '#a87450', 2); P(b, x - 19, 96, 38, 1, '#e0b186', 2); P(b, x - 19, 97, 38, 1, '#c08a64', 2); P(b, x - 17, 99, 34, 7, '#93634a', 2); P(b, x - 20, 95, 2, 17, '#c08a64', 2); P(b, x + 18, 95, 2, 17, '#7d5140', 2); P(b, x - 19, 108, 38, 1, '#4d3034', 2);
    if (q) { P(b, x - 5, 97, 10, 10, '#5a6480', 2); P(b, x - 4, 99, 8, 7, '#f1ece2', 2); P(b, x - 2, 96, 4, 2, '#c9ccda', 2); P(b, x - 3, 101, 5, 1, '#9aa0b8', 2); P(b, x - 3, 103, 4, 1, '#9aa0b8', 2); }
    [x - 20, x + 17].forEach(k => { P(b, k, 112, 4, 3, '#2d2e44', 2); P(b, k + 1, 113, 1, 1, '#8a8da4', 2); });
  }
  function drape(b, x0, n, bot, torn) { // a curtain hanging from the rail
    for (let i = 0; i < n; i++) { const f = Math.sin(i * 1.15) * .55 + Math.sin(i * .37 + x0) * .3, to = bot + Math.round(Math.sin(i * 1.15)) - (torn ? Math.max(0, Math.round((i - n * .3) * 5 + (i % 3) * 3)) : 0); for (let y = 3; y < to; y++) { const s = .96 + f * .3, st = (y + 3) % 19, c = st < 1 ? [226, 196, 150] : st < 2 ? [150, 92, 110] : [203, 122, 132]; P(b, x0 + i, y, 1, 1, c.map(v => Math.min(255, v * s)), 3); } }
  }
  function front(b, o) {
    const F = o.has;
    // the desk, its lamp, the notes and the phone
    P(b, 0, 113, 50, 17, '#8a5c43', 2); P(b, 0, 110, 52, 3, '#d9a878', 2); P(b, 0, 113, 52, 1, '#6e4537', 2); P(b, 4, 117, 18, 11, '#a87450', 2); P(b, 26, 117, 20, 11, '#a87450', 2); P(b, 4, 117, 18, 1, '#c99a74', 2); P(b, 26, 117, 20, 1, '#c99a74', 2); P(b, 11, 121, 4, 1, '#efe2c6', 2); P(b, 34, 121, 4, 1, '#efe2c6', 2);
    P(b, 17, 108, 12, 2, '#f1ece2', 2); P(b, 18, 107, 11, 1, '#d8d2c8', 2); P(b, 19, 105, 9, 2, '#5b86a8', 2); P(b, 34, 107, 12, 3, '#a8404c', 2); P(b, 33, 109, 14, 1, '#7d2f3d', 2); P(b, 32, 104, 16, 2, '#d0596a', 2); P(b, 32, 106, 3, 1, '#a8404c', 2); P(b, 45, 106, 3, 1, '#a8404c', 2); P(b, 38, 107, 4, 2, '#f1e3cf', 2);
    if (o.ring) { [[29, 101], [28, 104], [50, 101], [51, 104], [37, 99], [42, 99]].forEach(([x, y]) => P(b, x, y, 1, 2, '#ffd25a', 5)); P(b, 35, 108, 2, 1, '#ff6a5a', 5); }
    P(b, 6, 107, 6, 3, '#55506a', 2); P(b, 8, 98, 1, 9, '#8b859e', 2); P(b, 4, 94, 9, 2, '#3f7655', 2); P(b, 3, 96, 11, 2, '#2f5c48', 2); P(b, 4, 98, 9, 1, o.night ? '#fff3cf' : '#efe2c6', o.night ? 5 : 2);
    if (F('flowers')) { P(b, 20, 99, 6, 6, '#cfe0ea', 2); P(b, 20, 99, 1, 6, '#f4fafc', 2); [[21, 93, '#5d9466'], [23, 91, '#3f7655'], [25, 94, '#5d9466']].forEach(([x, y, c]) => P(b, x, y, 1, 7, c, 2)); [[19, 91, '#e0707c'], [22, 88, '#f0c35a'], [24, 92, '#e8dfe6']].forEach(([x, y, c]) => { P(b, x, y, 3, 3, c, 2); P(b, x + 1, y + 1, 1, 1, '#8c3d45', 2); }); }
    // the trolley
    P(b, 166, 113, 30, 2, '#c8ccdc', 2); P(b, 166, 115, 30, 1, '#6f7288', 2); P(b, 168, 122, 26, 1, '#a9adc0', 2); [167, 194].forEach(x => { P(b, x, 111, 1, 17, '#a9adc0', 2); P(b, x - 1, 127, 3, 3, '#2d2e44', 2); }); P(b, 170, 108, 6, 5, '#e9e7ea', 2); P(b, 170, 110, 6, 1, '#5b86a8', 2); P(b, 179, 106, 4, 7, '#79b0c8', 2); P(b, 179, 105, 4, 1, '#e8f6fa', 2); P(b, 186, 109, 7, 4, '#e8b84c', 2); P(b, 186, 109, 7, 1, '#f6d98c', 2); P(b, 172, 118, 9, 4, '#8fb7bd', 2); P(b, 184, 119, 7, 3, '#ece6e2', 2);
    if (F('chair')) { P(b, 202, 98, 2, 26, '#9b6a4c', 2); P(b, 203, 99, 10, 11, '#4f7f86', 2); P(b, 203, 99, 10, 1, '#86b3b3', 2); P(b, 202, 111, 15, 4, '#5f9298', 2); P(b, 202, 111, 15, 1, '#a6cccb', 2); P(b, 202, 115, 15, 1, '#35596a', 2); P(b, 202, 116, 2, 11, '#7d5140', 2); P(b, 214, 116, 2, 11, '#7d5140', 2); }
  }
  // paint(context of a WP_W x WP_H canvas, { beds, night, has(id): is it fixed yet, ring })
  return function paint(x, o) {
    const b = { c: new Uint8ClampedArray(W * H * 3), k: new Uint8Array(W * H) }, night = !!o.night, lamps = [];
    room(b, o); for (let i = 0; i < 4; i++) headwall(b, i, o.beds[i]);
    P(b, 0, 1, W, 1, '#d3cfdb', 0); P(b, 0, 2, W, 1, '#5c556c', 0); // the curtain rail
    for (let i = 0; i < 4; i++) { bed(b, i, o.beds[i]); const q = o.beds[i]; if (q && (q.state === 'new' || q.state === 'back')) lamps.push([BX[i], 40, 1, q.state === 'back']); }
    [58, 109, 161].forEach((x0, i) => drape(b, x0, o.beds[i] && o.beds[i].state === 'away' ? 11 : 5, 92)); if (o.beds[0] && o.beds[0].state === 'away') drape(b, 4, 9, 92); drape(b, 211, 9, 94, !o.has('curtain'));
    front(b, o);
    // soft shadow under each bed, the desk and the trolley
    const sh = (n) => { const px = n % W, py = (n / W) | 0; let s = 0; for (const c of BX) s = Math.max(s, .5 * Math.max(0, 1 - Math.hypot((px - c) / 24, (py - 113) / 6))); s = Math.max(s, .5 * Math.max(0, 1 - Math.hypot((px - 181) / 20, (py - 128) / 4))); return 1 - s; };
    const out = x.createImageData(W, H), d = out.data;
    for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) {
      const n = y * W + i, k = b.k[n], q = (DI[(y & 3) * 4 + (i & 3)] + .5) / 16; let r = b.c[n * 3], g = b.c[n * 3 + 1], bl = b.c[n * 3 + 2];
      if (k < 4) {
        let w = 0, cl = 0; for (const [lx, ly, , call] of lamps) { const dx = i - lx, dy = y - ly, cone = dy > 0 ? Math.max(0, 1 - Math.max(0, Math.abs(dx) - 6 - dy * .62) / (5 + dy * .3)) : Math.max(0, 1 - Math.hypot(dx * .8, dy * 1.5) / 15) * .5; w = Math.max(w, (k === 1 ? .8 : k === 2 ? 1.35 : 1.15) / (1 + (Math.hypot(dx, dy) / 40) ** 2) * cone); if (call) cl = Math.max(cl, .55 * Math.max(0, 1 - Math.hypot(i - lx - 12, y - 36) / 16)); }
        if (night && y > 88) w = Math.max(w, .95 * Math.max(0, 1 - Math.hypot((i - 9) * .7, (y - 106) * 1.1) / 26)); // the desk lamp
        if (k === 3) w *= .5; if (!night) w *= .5; w = Math.floor(w * 12 + q) / 12; cl = Math.floor(cl * 8 + q) / 8;
        let mo = 0, md = 0; if (k === 1) { const a = i - 82 + (y - FL) * .5; if (a > 0 && a < 74 && Math.abs(a - 37) > 1.5) mo = .3 * Math.max(0, Math.min(1, (y - 82) / 10)); } if (!night) { md = mo; mo = 0; } mo = Math.floor(mo * 8 + q) / 8;
        const amb = (k === 3 ? .42 : .4) + (night ? 0 : .4), vg = 1 - .26 * Math.max(0, Math.hypot((i - 110) / 112, (y - 64) / 70) - .7), s = k === 1 ? sh(n) : 1, cool = night ? 1.36 : 1;
        md = Math.floor(md * 8 + q) / 8; r = (r * (amb * (night ? .8 : .97) * vg + w + mo * .5 + md) + w * 10) * s + cl * 120; g = (g * (amb * (night ? .85 : .97) * vg + w * .78 + mo * .7 + md * .92) + w * 3) * s + cl * 84; bl = (bl * (amb * cool * vg + w * .46 + mo * 1.2 + md * .72)) * s + cl * 10;
      }
      const m = n * 4; d[m] = r; d[m + 1] = g; d[m + 2] = bl; d[m + 3] = 255;
    }
    x.putImageData(out, 0, 0);
  };
})();
