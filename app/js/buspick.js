// The starter pick: a night bus where each buddy changes the whole evening. Drawn and played in code (no image or sound files).
// The scene is the one from The Royal Mess world draft (project files: build-app/games/royal-mess/world/source), so the two stay the same look.
// Opens from the intro cutscene's last shot. busPick({ pets, none, more, onPick }) calls onPick('lub' | ... | 'none' | 'more').
(function () {
'use strict';
let X = null, VW = 0, VH = 0, Z = 2, now = 0, still = false, RIDERS = [], OWN = [], PIMG = {};
const owns = (k) => k === 'none' || OWN.includes(k);
const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; f((a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); }, x); return c; };
const F3 = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', X: '101101010101101', Y: '101101010010010', Z: '111001010100111', '5': '111100110001110', '3': '110001010001110', '6': '011100111101111', '1': '010110010010111', '2': '110001010100111', '4': '101101111001001', '+': '000010111010000', ' ': '000000000000000' };
const F5 = { M: '1000111011101011000110001', N: '1001110111101110011001', W: '1000110001101011101110001' };
function words(P, s, x, y, col, k) { k = k || 1; for (const ch of s) { let w = 3, b = F3[ch]; if (ch === 'M' || ch === 'W') { w = 5; b = F5[ch]; } if (ch === 'N') { w = 4; b = '10011101101110011001'; } for (let i = 0; i < b.length; i++) if (b[i] === '1') P(x + (i % w) * k, y + (i / w | 0) * k, k, k, col); x += (w + 1) * k; } return x; }
const wide = (s) => [...s].reduce((a, c) => a + (c === 'M' || c === 'W' ? 6 : c === 'N' ? 5 : 4), -1);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const glowC = {}; function glow(r, col) { const k = r + col; if (glowC[k]) return glowC[k]; const [a, b, c] = col.split(',').map(Number), cv = mk(r * 2, r * 2, () => { }), x = cv.getContext('2d'), d = x.createImageData(r * 2, r * 2); for (let j = 0; j < r * 2; j++) for (let i = 0; i < r * 2; i++) { const q = Math.max(0, 1 - Math.hypot(i + .5 - r, j + .5 - r) / r), v = Math.round(q * q * (3 - 2 * q) * 10 + ((i + j) % 2 ? .22 : -.22)) / 10, o = (j * r * 2 + i) * 4; d.data[o] = a * v; d.data[o + 1] = b * v; d.data[o + 2] = c * v; d.data[o + 3] = 255; } x.putImageData(d, 0, 0); return glowC[k] = cv; } // solid colour on black, in ten steps: see-through gradients turn green at the edges when they are added up
const motes = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), s: .3 + Math.random(), p: Math.random() * 6 }));
const CITY = [0, 1, 2].map(k => { seed = 31 + k * 17; const W = 620; return mk(W, 130, (P) => { let x = 0; const c = ['#2b2150', '#231a44', '#171131'][k]; while (x < W - 8) { const w = 14 + rnd() * (18 + k * 10) | 0, h = 34 + rnd() * (62 - k * 14) | 0; P(x, 130 - h, Math.min(w, W - x), h, c); if (rnd() < .4) P(x + (w >> 1), 130 - h - 6, 1, 6, c); for (let j = 6; j < h - 4; j += 6) for (let i = 3; i < w - 4; i += 5) if (x + i < W - 3 && rnd() < .34) P(x + i, 130 - h + j, 2, 3, ['#ffcf7a', '#ff9e7a', '#8fd0ee', '#ff8fae'][rnd() * 4 | 0]); x += w + (rnd() * 5 | 0); } if (k === 2) [['CHIPS', 60, '#ff5d9a'], ['OPEN', 214, '#7fe0c0'], ['KEBAB', 372, '#ffd76a'], ['LAUNDRY', 498, '#8fb8ff']].forEach(([s, X0, col]) => { const w = wide(s) * 2 + 8; P(X0, 74, w, 16, '#0f0b22'); P(X0, 74, w, 1, col); P(X0, 89, w, 1, col); words(P, s, X0 + 4, 77, col, 2); }); }); });
const ALLP = ['lub', 'zip', 'nox', 'vee', 'mito', 'pip'];
// things going past the window
const PASS = [
  [mk(78, 46, (P) => { P(8, 30, 3, 16, '#0f0b22'); P(67, 30, 3, 16, '#0f0b22'); P(0, 0, 78, 32, '#0f0b22'); P(2, 2, 74, 28, '#ece2cb'); P(2, 2, 74, 4, '#c5495f'); words(P, 'CAR PARK', 39 - (wide('CAR PARK') >> 1), 10, '#2a2040'); words(P, 'COMING SOON', 39 - (wide('COMING SOON') >> 1), 19, '#c5495f'); }), .16, 900, 0, 46],
  [mk(92, 34, (P) => { P(0, 4, 92, 26, '#c5495f'); P(0, 4, 92, 2, '#ee8a86'); P(0, 22, 92, 2, '#8e2f4c'); for (let i = 0; i < 6; i++) { P(4 + i * 15, 8, 11, 10, '#ffe9a8'); if (i % 3 !== 1) { P(7 + i * 15, 12, 5, 6, '#2a2040'); P(8 + i * 15, 10, 3, 3, '#2a2040'); } } P(10, 28, 10, 6, '#0f0b22'); P(70, 28, 10, 6, '#0f0b22'); words(P, 'DEPOT', 36, 24, '#ffe9a8'); }), .5, 1500, 400, 34],
  [mk(30, 16, (P) => { P(0, 12, 30, 4, '#3a2f5c'); P(8, 6, 12, 6, '#d9823a'); P(18, 3, 6, 5, '#d9823a'); P(18, 1, 2, 3, '#d9823a'); P(22, 1, 2, 3, '#d9823a'); P(2, 4, 7, 3, '#d9823a'); P(1, 3, 3, 2, '#fff6dc'); P(21, 5, 1, 1, '#0f0b22'); }), .22, 1300, 700, 16],
  [mk(120, 74, (P) => { P(10, 20, 100, 54, '#171131'); P(0, 30, 120, 44, '#171131'); P(50, 6, 20, 16, '#171131'); P(58, 0, 4, 8, '#171131'); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) P(8 + i * 12, 34 + r * 9, 5, 5, r === 0 && i === 6 ? '#ffcf7a' : '#241c42'); P(54, 62, 12, 12, '#ffcf7a'); }), .03, 760, 380, 74]
];
const busSeat = (i) => { const half = innerHeight < 520 && innerWidth > innerHeight, all = half ? VW * .54 : VW, g = 48; return { x: Math.round(all / 2 + (i - BM.pos) * g), g }; };
// each rider changes the whole evening: the sky, how fast the bus goes, what the weather is doing
// no buddy: your chips get the seat (Sofia, 30 Dec 2026: "change the wet coat nobody one")
let chipbox = null;
function CHIPBOX() {
  return chipbox || (chipbox = mk(28, 30, (P) => {
    [[5, 5, 9, 0], [9, 1, 12, 1], [13, 4, 9, 0], [16, 0, 13, 1], [20, 5, 9, 0], [7, 8, 7, 1], [18, 8, 7, 0]].forEach(([x, y, h, b]) => { P(x, y, 4, h, b ? '#ffe08a' : '#f5c24a'); P(x, y, 4, 1, '#fff3c4'); P(x + 3, y + 1, 1, h - 1, b ? '#e0a63a' : '#c98a2a'); });
    for (let y = 0; y < 18; y++) { const q = y / 5 | 0, x = 2 + q, w = 24 - q * 2; P(x, 12 + y, w, 1, '#f7f0e1'); for (let k = 0; k < 4; k++) P(x + 1 + Math.round(k * w / 4), 12 + y, 3, 1, '#d8434f'); P(x + w - 1, 12 + y, 1, 1, '#c9bda6'); }
    P(8, 11, 12, 2, '#a3303f'); P(2, 12, 6, 1, '#ffffff'); P(20, 12, 6, 1, '#ffffff'); P(5, 29, 18, 1, '#8a2a38');
  }));
}
const BM = { w: {}, d: 0, t: 0, pick: 0, pos: 0 }, SPD = { lub: 1, zip: 3.4, nox: .4, vee: 1.3, mito: 2, pip: 4.6, none: .8, '?': .8 };
const SKY = Object.fromEntries(Object.entries({ lub: ['#3a2464', '#5a2f72', '#8f3f74', '#d8635f', '#ffa060'], zip: ['#14285e', '#1f5a96', '#3fa0c0', '#ffd24a', '#fff2a0'], nox: ['#05061a', '#0b0e30', '#141a4c', '#202864', '#343a80'], vee: ['#2a1050', '#5a1f8a', '#a03aa8', '#ff6ac0', '#ffb0e0'], mito: ['#4a1020', '#8a2a20', '#d8502a', '#ff8a2a', '#ffd060'], pip: ['#0a2a3a', '#0f5a6a', '#1fa0a0', '#7fe0c0', '#e8fff0'], none: ['#262838', '#34384c', '#444a62', '#58647a', '#74808e'], '?': ['#262838', '#34384c', '#444a62', '#58647a', '#74808e'] }).map(([k, r]) => [k, r.map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)))]));
const PCOL = { lub: '255,90,130', zip: '255,200,60', nox: '110,100,255', vee: '200,120,255', mito: '255,140,60', pip: '255,80,90', none: '90,150,170', '?': '120,110,160' };
function drawBus(sel, beat, since) {
  const dtb = Math.min(50, now - BM.t); BM.t = now; const ez = still ? 1 : Math.min(1, dtb / 160); BM.pos += (sel - BM.pos) * (still ? 1 : Math.min(1, dtb / 110)); for (const k of RIDERS) BM.w[k] = (BM.w[k] || 0) + ((k === RIDERS[sel] ? 1 : 0) - (BM.w[k] || 0)) * ez; const Wk = (k) => BM.w[k] || 0, w0 = Wk('lub'), w1 = Wk('zip'), w2 = Wk('nox'), w3 = Wk('none') + Wk('?'), w4 = Wk('vee'), w5 = Wk('mito'), w6 = Wk('pip'), pk = BM.pick ? now - BM.pick : -1;
  BM.d += dtb * RIDERS.reduce((a, k) => a + Wk(k) * SPD[k], 0) * (pk < 0 ? 1 : Math.max(0, 1 - pk / 450)); const D = still ? 0 : BM.d;
  const floorY = Math.round(VH * (VH > VW ? .56 : .6)), winT = Math.max(42, Math.round(VH * .1)), winB = floorY - 34, d = still ? 0 : now;
  X.fillStyle = '#1b1436'; X.fillRect(0, 0, VW, VH);
  // outside
  X.save(); X.beginPath(); X.rect(0, winT, VW, winB - winT); X.clip(); const H = winB - winT; [0, .3, .52, .74, .9].forEach((k, j) => { const c = [0, 1, 2].map(q => Math.round(RIDERS.reduce((a, r) => a + SKY[r][j][q] * Wk(r), 0))); X.fillStyle = `rgb(${c})`; X.fillRect(0, winT + H * k | 0, VW, H); });
  if (w2 > .02) { X.globalAlpha = w2; for (let i = 0; i < 34; i++) { const q = motes[i], tw = still ? 1 : .5 + .5 * Math.sin(now / 400 + i * 2.3); X.fillStyle = tw > .6 ? '#ffffff' : '#9aa6e8'; X.fillRect(Math.round(q.x * VW), Math.round(winT + q.y * H * .7), 1, 1); if (i % 7 === 0 && tw > .8) { X.fillRect(Math.round(q.x * VW) - 1, Math.round(winT + q.y * H * .7), 3, 1); X.fillRect(Math.round(q.x * VW), Math.round(winT + q.y * H * .7) - 1, 1, 3); } } X.globalAlpha = 1; }
  X.globalAlpha = Math.min(1, w0 + w1 + w4 * .6 + w5 + w6); X.fillStyle = w1 + w6 > .5 ? '#ffffff' : w5 > .5 ? '#fff0a0' : '#ffe6b0'; X.beginPath(); X.arc(VW * .72, winT + H * (.5 + .22 * (w1 + w6) + .12 * w5), 13 + 5 * w1 + w5 * (9 + (still ? 0 : 5 * Math.pow(1 - beat, 2))), 0, 7); X.fill(); if (w2 > .02) { X.globalAlpha = w2; const mx = Math.round(VW * .7), my = Math.round(winT + H * .3); X.fillStyle = '#e8ecff'; X.beginPath(); X.arc(mx, my, 20, 0, 7); X.fill(); X.fillStyle = '#c2c9ee'; X.fillRect(mx - 9, my - 6, 6, 5); X.fillRect(mx + 3, my + 4, 8, 6); X.fillRect(mx + 5, my - 11, 4, 3); X.globalCompositeOperation = 'lighter'; X.globalAlpha = w2 * .5; X.drawImage(glow(60, '140,150,255'), mx - 60, my - 60); X.globalCompositeOperation = 'source-over'; } X.globalAlpha = 1;
  CITY.forEach((c, k) => { const v = -((D * [.012, .035, .09][k]) % 620); for (let x = v; x < VW; x += 620) X.drawImage(c, Math.round(x), winB - 130 + 14 + k * 5); });
  PASS.forEach(([im, v, per, off, hh], i) => { const x = VW + 20 - ((D * v + off) % (per + VW)); if (x > -im.width && x < VW) X.drawImage(im, Math.round(x), winB - hh + (i === 3 ? 6 : 2)); });
  const lampX = VW + 40 - ((D * .22) % (VW + 180)); X.fillStyle = '#0f0b22'; X.fillRect(Math.round(lampX), winT, 3, H); X.fillStyle = '#fff0b8'; X.fillRect(Math.round(lampX) - 12, winT + 12, 14, 3);
  X.fillStyle = 'rgba(190,210,255,.3)'; for (let i = 0; i < 34; i++) { const q = motes[i], x = (q.x * VW * 1.2 - D * .05 * (1 + q.s)) % (VW * 1.2), y = (q.y * H + d * .06 * (1 + q.s)) % H; for (let k = 0; k < 4 + Math.round(w3 * 5); k++) X.fillRect(Math.round((x < 0 ? x + VW * 1.2 : x) - k), Math.round(winT + y - k), 1, 1); }
  if (w0 > .02 && !still) { X.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const q = motes[i * 3], x = ((q.x * VW * 1.3 - D * .02 * (1 + q.s)) % (VW * 1.3) + VW * 1.3) % (VW * 1.3) - 10, y = winT + H - ((q.y * H + now * .012 * (1 + q.s)) % (H + 20)); X.globalAlpha = w0 * .55; X.drawImage(glow(14, '255,170,90'), Math.round(x) - 14, Math.round(y) - 14); X.globalAlpha = w0; X.fillStyle = '#ffd9a0'; X.fillRect(Math.round(x) - 2, Math.round(y) - 3, 4, 5); X.fillStyle = '#ff9a5a'; X.fillRect(Math.round(x) - 2, Math.round(y) + 2, 4, 1); } X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; }
  if (w1 > .02 && !still) { X.fillStyle = '#ffffff'; for (let i = 0; i < 16; i++) { const q = motes[i + 8], len = 18 + q.s * 40, x = VW + len - ((D * (.5 + q.s * .5) + q.x * 900) % (VW + len * 2)); X.globalAlpha = w1 * (.25 + q.s * .3); X.fillRect(Math.round(x), Math.round(winT + 6 + q.y * (H - 12)), Math.round(len), 1); } const fl = now % 3700; if (fl < 140) { X.globalAlpha = w1 * .3 * (1 - fl / 140); X.fillRect(0, winT, VW, H); } X.globalAlpha = 1; }
  if (w4 > .02 && !still) { for (let i = 0; i < 14; i++) { const q = motes[i + 4], x = ((q.x * VW * 1.3 - D * .03) % (VW * 1.3) + VW * 1.3) % (VW * 1.3) - 8 + Math.sin(now / 700 + i) * 4, y = winT + H - ((q.y * H + now * .02 * (1 + q.s)) % (H + 16)), r = 2 + (i % 3); X.globalAlpha = w4 * .8; X.strokeStyle = ['#ffb3d9', '#e7dcff', '#9af0ff'][i % 3]; X.lineWidth = 1; X.strokeRect(Math.round(x) + .5, Math.round(y) + .5, r * 2, r * 2); X.fillStyle = '#ffffff'; X.fillRect(Math.round(x) + 1, Math.round(y) + 1, 1, 1); } X.globalAlpha = w4 * .1 * Math.pow(1 - beat, 2); X.fillStyle = '#ff6ac0'; X.fillRect(0, winT, VW, H); X.globalAlpha = 1; }
  if (w5 > .02 && !still) { X.globalCompositeOperation = 'lighter'; for (let i = 0; i < 22; i++) { const q = motes[i + 2], x = ((q.x * VW * 1.2 - D * .04) % (VW * 1.2) + VW * 1.2) % (VW * 1.2), y = winT + H - ((q.y * H + now * .07 * (1 + q.s)) % (H + 8)); X.globalAlpha = w5 * (.5 + q.s * .5); X.fillStyle = i % 4 ? '#ffb050' : '#fff0a0'; X.fillRect(Math.round(x), Math.round(y), 1, 2 + (i % 2)); } X.globalAlpha = w5 * .16 * Math.pow(1 - beat, 2); X.fillStyle = '#ff8a2a'; X.fillRect(0, winT, VW, H); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; }
  if (w6 > .02 && !still) { for (let i = 0; i < 20; i++) { const q = motes[i + 6], len = 26 + q.s * 60, x = VW + len - ((D * (.5 + q.s * .5) + q.x * 900) % (VW + len * 2)), y = winT + H * .45 + q.y * H * .5; X.globalAlpha = w6 * (.3 + q.s * .4); X.fillStyle = i % 3 ? '#ff5a66' : '#ffe0a0'; X.fillRect(Math.round(x), Math.round(y + (x - VW / 2) * .08), Math.round(len), 1); } X.globalAlpha = 1; }
  X.restore();
  // the bus: ceiling, rail, pillars, panelling
  const P = (a, b, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)); };
  P(0, 0, VW, winT, '#2c2352'); P(0, winT - 4, VW, 4, '#4a3a86'); P(0, winT - 1, VW, 1, '#7a66c4'); for (let x = 14; x < VW; x += 54) { P(x, winT - 9, 30, 3, '#fff0c8'); P(x, winT - 6, 30, 1, '#ffb07a'); }
  P(0, winB, VW, floorY - winB, '#6a3f78'); P(0, winB, VW, 3, '#a86a9c'); P(0, floorY - 6, VW, 6, '#4a2c5a'); P(0, floorY, VW, VH - floorY, '#241a3e'); for (let y = floorY + 6; y < VH; y += 9) P(0, y, VW, 1, '#2f2450');
  for (let x = VW / 2 % 98 - 98 + 46; x < VW + 10; x += 98) { P(x, winT, 5, H, '#3d2f6a'); P(x, winT, 1, H, '#7a66c4'); }
  P(0, winT + 10, VW, 2, '#d9a441'); P(0, winT + 10, VW, 1, '#ffe08a'); for (let x = 20; x < VW; x += 34) { const sw = still ? 0 : Math.round(Math.sin(d / 500 + x) * 2); P(x + (sw >> 1), winT + 12, 1, 8, '#6a5a94'); P(x - 3 + sw, winT + 20, 7, 6, '#ff8fae'); P(x - 1 + sw, winT + 22, 3, 2, '#5a2f72'); }
  // four seats
  RIDERS.forEach((k, i) => { const { x, g } = busSeat(i), on = i === sel, sw = Math.min(46, g - 4), top = floorY - 40, b = still ? 0 : Math.pow(1 - beat, 3), up = on ? Math.round(b * 7) + 5 : 0;
    P(x - sw / 2, top - 6, sw, 52, on ? '#c4506e' : '#54407c'); P(x - sw / 2, top - 6, sw, 3, on ? '#f7a3b0' : '#7a62a8'); for (let j = 0; j < 4; j++) for (let q = 0; q < 4; q++) P(x - sw / 2 + 5 + q * 10 + (j % 2) * 4, top + 2 + j * 9, 3, 3, on ? '#ffd076' : '#6d5698'); P(x - sw / 2 - 1, top + 30, sw + 2, 16, on ? '#a93e5e' : '#42315f'); P(x - sw / 2 - 1, top + 30, sw + 2, 2, on ? '#f093a2' : '#6d5698');
    if (k === 'none') X.drawImage(CHIPBOX(), x - 14, top + 1);
    else if (k === '?') { P(x - 12, top + 2, 24, 30, '#3a2f5c'); P(x - 9, top - 2, 18, 5, '#3a2f5c'); P(x - 15, top + 8, 3, 18, '#3a2f5c'); P(x + 12, top + 8, 3, 18, '#3a2f5c'); P(x - 2, top + 8, 5, 2, '#8f84b8'); P(x + 2, top + 10, 2, 4, '#8f84b8'); P(x - 1, top + 14, 3, 2, '#8f84b8'); P(x - 1, top + 18, 3, 3, '#8f84b8'); }
    else { if (on) return; const im = PIMG[k], sq = 0; X.globalAlpha = on ? 1 : .62; X.drawImage(im, Math.round(x - 21 - sq / 2), Math.round(top + 34 - 47 - up + sq), 42 + sq, 47 - sq); X.globalAlpha = 1; }
  });
  // the light of whoever is chosen, and street lamps going past
  const s = busSeat(sel); X.globalCompositeOperation = 'lighter'; const col = PCOL[RIDERS[sel]]; X.globalAlpha = .34 + (still ? 0 : .22 * Math.pow(1 - beat, 2)); X.drawImage(glow(70, col), s.x - 70, floorY - 90); X.globalAlpha = .24; X.drawImage(glow(60, '255,220,150'), Math.round(lampX) - 60, floorY - 80); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over';
  // whoever is chosen climbs out of the seat, twice the size, and bounces to the beat
  if (PIMG[RIDERS[sel]]) { const b = still ? 0 : Math.pow(1 - beat, 2), grow = still ? 1 : Math.min(1, since / 220), pop = grow < 1 ? 1 - Math.pow(1 - grow, 3) : 1, k = 1 + pop, sq = Math.round(b * 6) + (pk >= 0 ? Math.round(Math.min(1, pk / 450) * 16) : 0), w = Math.round(42 * k) + sq, h = Math.round(47 * k) - sq, x = Math.max(w / 2 + 2, Math.min(VW - w / 2 - 2, s.x)), y = floorY + 4 - Math.round((1 - b) * 7); X.drawImage(PIMG[RIDERS[sel]], Math.round(x - w / 2), y - h, w, h); }
  if (since < 200 && !still) { X.fillStyle = `rgba(255,240,210,${.13 * (1 - since / 200)})`; X.fillRect(0, 0, VW, VH); }
  if (pk >= 450) { const t = pk - 530, k = RIDERS[sel], cx = VW >> 1, cy = Math.round(VH * .4), e = Math.max(0, Math.min(1, t / 260)), pop = 1 + 2.2 * (1 - Math.pow(1 - e, 3)) + (e < 1 ? .5 * Math.sin(e * 3.14) : 0), col = PCOL[k];
    X.fillStyle = `rgba(20,12,40,${.86 * Math.min(1, pk / 520)})`; X.fillRect(0, 0, VW, VH);
    if (t > 0) { X.save(); X.translate(cx, cy); X.rotate(now / 2600); X.fillStyle = `rgba(${col},.2)`; for (let i = 0; i < 12; i++) { X.rotate(Math.PI / 6); X.beginPath(); X.moveTo(0, 0); X.lineTo(-22, -VH); X.lineTo(22, -VH); X.fill(); } X.restore(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = .7; X.drawImage(glow(70, col), cx - 105, cy - 105, 210, 210); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over';
      const P2 = (a, b, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)); }, bb = Math.pow(1 - beat, 2), up = Math.round(bb * 8);
      if (k === 'none') { const w = Math.round(56 * pop), h = Math.round(60 * pop); X.drawImage(CHIPBOX(), cx - (w >> 1), cy - (h >> 1) - up - 4, w, h); } else { const w = Math.round(42 * pop), h = Math.round(47 * pop); X.drawImage(PIMG[k], cx - (w >> 1), cy - (h >> 1) - up + 8, w, h); }
      const name = k === 'none' ? 'ON YOUR OWN' : RIDER[k].n.toUpperCase(), sc = k === 'none' ? 3 : name.length > 3 ? 5 : 6, sub = k === 'none' ? 'FOR NOW' : 'IS WITH YOU', ny = cy + 92, drop = Math.round((1 - Math.min(1, Math.max(0, (t - 180) / 200))) * 30);
      if (t > 180) { words(P2, name, cx - (wide(name) * sc >> 1) + 2, ny + 2 - drop, '#140c28', sc); words(P2, name, cx - (wide(name) * sc >> 1), ny - drop, `rgb(${col})`, sc); }
      if (t > 520) words(P2, sub, cx - (wide(sub) * 2 >> 1), ny + 5 * sc + 14, '#fff6dc', 2); }
    if (pk < 640) { X.fillStyle = `rgba(255,255,255,${.9 * (1 - (pk - 450) / 190)})`; X.fillRect(0, 0, VW, VH); } }
}
const RIDER = {
  lub: { n: 'Lub', c: '#ffb3c6', q: "I saved you a seat. It's my seat. We can share.", p: 'People tell Lub things.' },
  zip: { n: 'Zip', c: '#ffe08a', q: "Pick me and we're already inside.", p: 'You walk a lot faster.' },
  nox: { n: 'Nox', c: '#c9c6ee', q: "I was getting off here anyway.", p: 'Spots things people left behind.' },
  vee: { n: 'Vee', c: '#e7dcff', q: "I saved you the seat everyone avoids. More legroom.", p: 'More goes on around you.' },
  mito: { n: 'Mito', c: '#ffd2b0', q: "Forty laps of this bus so far. The driver's counting.", p: 'Longer clock on timed calls.' },
  pip: { n: 'Rollo', c: '#ff8a8a', q: "I asked him to take the hill faster. He's thinking about it.", p: 'Hints go straight to the arrow.' },
  none: { n: 'Just you', c: '#ffd76a', q: 'You and a box of chips. They won\'t ask how revision\'s going.', p: 'Just you. No witnesses.' }
};
// ---------- music, made here out of oscillators. One clock, a few parts; the place and the pet choose which parts play.
const N2F = (n) => 440 * Math.pow(2, (n - 69) / 12);
const SONGS = { // 16 steps a bar, 4 bars. '.' is rest; letters are steps up the scale from the root
  bus: { bpm: 108, chords: [[57, 60, 64, 67], [53, 57, 60, 64], [60, 64, 67, 71], [55, 59, 62, 65]], bass: [45, 41, 48, 43], kick: 'x...x...x...x...', hat: '..x...x...x...xx', snare: '....x.......x...', bassP: 'x..x..x...x.x...', pad: .05, vol: 1 },
  out: { bpm: 72, chords: [[57, 60, 64, 71], [53, 57, 60, 67]], bass: [45, 41], kick: '', hat: '', snare: '', bassP: 'x.......x.......', pad: .07, vol: 1, bell: '....c.......g...' },
  cor: { bpm: 84, chords: [[57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]], bass: [45, 50, 43, 48], kick: 'x.........x.....', hat: '..x...x...x...x.', snare: '....x.......x...', bassP: 'x......x..x.....', pad: .045, vol: .8, bell: '........e...b...' },
  mess: { bpm: 84, chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]], bass: [48, 45, 41, 43], kick: 'x.......x.x.....', hat: 'x.x.x.x.x.x.x.x.', snare: '....x.......x...', bassP: 'x..x....x..x....', pad: .055, vol: .8, bell: 'c...e...g.....e.' },
  tun: { bpm: 66, chords: [[45, 52, 57], [44, 51, 56]], bass: [33, 32], kick: 'x...............', hat: '', snare: '', bassP: 'x...............', pad: .08, vol: .9, bell: '......h.......a.' },
  race: { bpm: 152, chords: [[57, 60, 64], [57, 60, 64], [53, 57, 60], [55, 59, 62]], bass: [45, 45, 41, 43], kick: 'x...x...x...x...', hat: 'x.x.x.x.x.x.x.x.', snare: '....x.......x..x', bassP: 'x.x.x.x.x.x.x.x.', pad: .03, vol: .8, lead: 'zip' }
};
const LEADS = { // each pet brings its own tune to the same groove
  lub: { w: 'triangle', v: .11, len: .34, p: ['c...e.g...e.c...', 'd...e...c.......', 'e...g.b...g.e...', 'd...g...f.d.....'] },
  zip: { w: 'square', v: .035, len: .07, p: ['a.c.e.a.g.e.c.e.', 'f.a.c.f.e.c.a.c.', 'c.e.g.c.b.g.e.g.', 'g.b.d.g.f.d.b.dd'] },
  nox: { w: 'sawtooth', v: .05, len: .7, p: ['a.......c...b...', 'a.......f.......', 'g.......b...g...', 'f...d.......b...'], low: 1 },
  vee: { w: 'triangle', v: .08, len: .1, p: ['c.e.g.e.c.e.g.h.', 'd.f.a.f.d.f.a.f.', 'e.g.b.g.e.g.b.g.', 'd.g.b.g.d.g.f.d.'] },
  mito: { w: 'sawtooth', v: .04, len: .09, p: ['a.a.a.a.c.c.e.e.', 'f.f.f.f.a.a.c.c.', 'c.c.c.c.e.e.g.g.', 'g.g.g.g.b.b.d.dd'] },
  pip: { w: 'square', v: .03, len: .05, p: ['h.g.e.c.h.g.e.c.', 'h.f.c.a.h.f.c.a.', 'h.g.e.c.g.e.c.a.', 'g.d.b.g.d.b.g.dd'] },
  none: null
};
const STEP = { a: 69, b: 71, c: 72, d: 74, e: 76, f: 77, g: 79, h: 81 };
const MU = { on: false, AC: null, out: null, song: 'bus', lead: 'lub', step: 0, at: 0, t: 0, beat0: 0 };
function audio() { if (MU.AC) return MU.AC; const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; const ac = MU.AC = new A(); wire(ac); return ac; }
function wire(ac) { MU.out = ac.createGain(); MU.out.gain.value = .8; const c = ac.createDynamicsCompressor(); c.threshold.value = -14; MU.out.connect(c).connect(ac.destination); MU.echo = ac.createDelay(1); MU.echo.delayTime.value = .33; const fb = ac.createGain(); fb.gain.value = .34; const wet = ac.createGain(); wet.gain.value = .3; MU.echo.connect(fb).connect(MU.echo); MU.echo.connect(wet).connect(MU.out); const n = MU.noise = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
function tone(f, t, len, w, v, cut, echo) { const ac = MU.AC, o = ac.createOscillator(), g = ac.createGain(); o.type = w; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); let e = o; if (cut) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(cut, t); l.frequency.exponentialRampToValueAtTime(Math.max(120, cut * .4), t + len); o.connect(l); e = l; } e.connect(g); g.connect(MU.out); if (echo) g.connect(MU.echo); o.start(t); o.stop(t + len + .02); return o; }
function hiss(t, len, v, hp) { const ac = MU.AC, s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = MU.noise; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f).connect(g).connect(MU.out); s.start(t); s.stop(t + len); }
function playStep(t) {
  const S = SONGS[MU.song], n = MU.step % 16, bar = (MU.step / 16 | 0), c = S.chords[bar % S.chords.length], b = S.bass[bar % S.bass.length], q = 60 / S.bpm / 4, v = S.vol;
  if (S.kick[n] === 'x') { const o = tone(130, t, .2, 'sine', .5 * v); o.frequency.exponentialRampToValueAtTime(42, t + .16); if (MU.lead === 'lub' && MU.song === 'bus') { const p = tone(100, t + .16, .16, 'sine', .28 * v); p.frequency.exponentialRampToValueAtTime(40, t + .3); } }
  if (S.hat[n] === 'x') hiss(t, .04, .07 * v, 7000); if (S.snare[n] === 'x') hiss(t, .15, .16 * v, 1800);
  if (S.bassP[n] === 'x') tone(N2F(b), t, q * 3.2, 'square', .1 * v, 420);
  if (n === 0) for (const k of c) { tone(N2F(k), t, q * 17, 'sawtooth', S.pad * v, 900); tone(N2F(k) * 1.004, t, q * 17, 'sawtooth', S.pad * .7 * v, 700); }
  if (S.bell && STEP[S.bell[n]]) tone(N2F(STEP[S.bell[n]]), t, 1.4, 'sine', .07 * v, 0, true);
  const L = LEADS[S.lead || (MU.song === 'bus' ? MU.lead : '')]; if (L) { const k = STEP[L.p[bar % 4][n]]; if (k) tone(N2F(k - (L.low ? 12 : 0)), t, L.len, L.w, L.v * v * (S.lead ? .8 : 1), L.w === 'triangle' ? 0 : 2200, true); }
}
function pump() { if (!MU.on || !MU.AC) return; const ac = MU.AC; if (MU.at < ac.currentTime - .3) MU.at = ac.currentTime + .06; while (MU.at < ac.currentTime + .16) { playStep(MU.at); if (MU.step % 4 === 0) MU.beat0 = MU.at; MU.at += 60 / SONGS[MU.song].bpm / 4; MU.step++; } }

const song = (s) => { if (MU.song === s) return; MU.song = s; MU.step = 0; };
// how far through the beat we are, 0 to 1. Keeps going with the sound off, so the bus still bounces.
const beatNow = () => { const len = 60 / SONGS[MU.song].bpm; if (MU.on && MU.AC && MU.AC.state === 'running') return Math.min(1, Math.max(0, ((MU.AC.currentTime - MU.beat0) % len) / len)); return (now / 1000 % len) / len; };
function sound(on) { MU.on = on; if (on) { const ac = audio(); if (!ac) return; if (ac.state !== 'running') ac.resume(); MU.at = 0; } }
document.addEventListener('visibilitychange', () => { if (!MU.AC) return; if (document.hidden) MU.AC.suspend(); else if (MU.on) MU.AC.resume(); });
function blip(f, ms, w) { if (!MU.on || !MU.AC) return; try { tone(f, MU.AC.currentTime, (ms || 45) / 1000 + .02, w || 'triangle', .07); } catch (e) { } }

let S = null; // the open pick, or null
function size() { const w = innerWidth, h = innerHeight; Z = Math.max(2, Math.round(Math.min(w / 190, h / 250))); if (w > 900) Z = Math.max(3, Math.round(h / 270)); VW = Math.ceil(w / Z); VH = Math.ceil(h / Z); S.cv.width = VW; S.cv.height = VH; X = S.cv.getContext('2d'); X.imageSmoothingEnabled = false; }
function sit(i) { if (!S || i === S.sel && S.selT > 0) return; S.sel = i; S.selT = now; const k = RIDERS[i], r = RIDER[k], q = (s) => S.el.querySelector(s); MU.lead = k; q('.bpn').textContent = r.n; q('.bpn').style.color = r.c; q('.bpq').textContent = r.q; q('.bpoff').textContent = k === 'none' ? 'Carry on alone' : 'Pick ' + r.n; q('.bpoff').dataset.v = k; const no = q('[data-bp="none"]'); if (no) no.style.visibility = k === 'none' ? 'hidden' : ''; blip(400 + ((i * 3) % 7) * 70, 90); }
function loop(t) { if (!S) return; now = t; drawBus(S.sel, beatNow(), now - S.selT); S.raf = requestAnimationFrame(loop); }
function done(v) { if (!S || S.gone) return; S.gone = true; const cb = S.onPick; close(); cb(v); }
function close() { if (!S) return; cancelAnimationFrame(S.raf); clearInterval(S.pump); clearTimeout(S.offT); removeEventListener('resize', size); removeEventListener('keydown', S.key, true); S.el.remove(); MU.on = false; if (MU.AC) { try { MU.AC.close(); } catch (e) { } MU.AC = null; MU.out = null; } BM.pick = 0; S = null; }
function pick() { if (!S || BM.pick) return; const k = RIDERS[S.sel]; if (still) return done(k); BM.pick = now; S.el.classList.add('picked'); blip(160, 420, 'sawtooth'); setTimeout(() => { blip(130, 120); [0, 90, 180, 300].forEach((d, i) => setTimeout(() => blip([523, 659, 784, 1047][i] * (k === 'nox' ? .5 : 1), 260, k === 'zip' || k === 'pip' ? 'square' : 'triangle'), d)); }, 450); S.offT = setTimeout(() => done(k), 2500); }
window.busPick = function (o) {
  if (S) return; still = typeof petStill === 'function' && petStill(); OWN = (o.pets || ALLP.slice(0, 3)).filter(k => ALLP.includes(k)); RIDERS = [...OWN, ...(o.none ? ['none'] : [])]; PIMG = {};
  for (const k of OWN) { PIMG[k] = new Image(); PIMG[k].src = petArt(k, 'happy'); }
  const el = document.createElement('div'); el.className = 'bpick'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Pick a study buddy');
  el.innerHTML = '<canvas aria-hidden="true"></canvas><p class="bph">Last stop: The Mess.<br>Who’s coming in with you?</p><button class="bpsnd" aria-pressed="false" aria-label="Sound">♪</button><div class="bpp"><div class="bprow"><button class="bparr" data-bp="prev" aria-label="Previous">‹</button><b class="bpn" aria-live="polite"></b><button class="bparr" data-bp="next" aria-label="Next">›</button></div><p class="bpq"></p><button class="btn pri bpoff" data-bp="off"></button>' + (o.none ? '<button class="bpmore" data-bp="none">No buddy, thanks</button>' : '') + (o.more ? '<button class="bpmore" data-bp="more">More options</button>' : '') + '</div>';
  document.body.appendChild(el); S = { el, cv: el.querySelector('canvas'), sel: -1, selT: -999, onPick: o.onPick, raf: 0 }; BM.pos = 0; BM.w = {}; BM.pick = 0; MU.song = 'bus'; MU.step = 0;
  const step = (d) => sit((S.sel + d + RIDERS.length) % RIDERS.length);
  el.addEventListener('click', (e) => { if (BM.pick) { if (now - BM.pick > 900) done(RIDERS[S.sel]); return; } const b = e.target.closest('[data-bp]'), a = b && b.dataset.bp; if (a === 'prev') step(-1); else if (a === 'next') step(1); else if (a === 'off') pick(); else if (a === 'none') { sit(RIDERS.indexOf('none')); pick(); } /* the coat's seat is off the side of a phone, so the way out has its own words (Sofia, 30 Dec 2026) */ else if (a === 'more') done('more'); else if (e.target.closest('.bpsnd')) { const on = !MU.on; sound(on); e.target.closest('.bpsnd').setAttribute('aria-pressed', on); } else if (e.target === S.cv) { const x = e.clientX / Z, i = RIDERS.findIndex((_, k) => Math.abs(busSeat(k).x - x) < 24); if (i >= 0) sit(i); } });
  S.key = (e) => { if (BM.pick) { if (now - BM.pick > 900) done(RIDERS[S.sel]); return; } if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); } else if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } }; addEventListener('keydown', S.key, true);
  addEventListener('resize', size); size(); sit(0); S.pump = setInterval(pump, 45); S.raf = requestAnimationFrame(loop); el.querySelector('.bpoff').focus({ preventScroll: true });
};
window.busPickOpen = () => !!S;
// the night itself, for the roof run hidden on the front page (roofrun.js)
window.busKit = { mk, words, wide, glow, motes, CITY, PASS, SKY, PCOL, MU, song, sound, blip, pump, hiss: (len, v, hp) => { if (MU.on && MU.AC) hiss(MU.AC.currentTime, len, v, hp); } };
})();
