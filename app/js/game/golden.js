// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Golden Hour (games-upgrade-teardown.md 8.2, 8.7, 8.8; Sofia "Y" 19 Dec): the Pharmacy, repainted as a pharmacy by the sea.
// Art in code: soft washes, paper grain, light as the clock. The sun's height is time: high in the afternoon,
// setting as a busy shift runs out. Never a red flashing timer.
// The water cave behind the pharmacy is a breathing game, free for everyone, always. It makes no health claims.
const GH_W = 390, GH_H = 230, GH_SEA = 150;
// ---- the paint kit: every shape is laid as a few rough, see-through washes with a darker pooled edge, over cold-press paper
const ghRng = (seed) => { let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const ghHex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const ghMix = (a, b, t) => { const A = ghHex(a), B = ghHex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const ghRgba = (h, a) => 'rgba(' + ghHex(h).join(',') + ',' + a + ')';
let GH_PAPER = null;
function ghPaper() {
  if (GH_PAPER) return GH_PAPER; const N = 256, g = document.createElement('canvas'); g.width = g.height = N; const x = g.getContext('2d'), im = x.createImageData(N, N), r = ghRng(11);
  // soft blotches (paper that took the water unevenly) + fine tooth
  const L = 9, grid = Array.from({ length: (L + 1) * (L + 1) }, r), at = (i, j) => grid[(j % L) * (L + 1) + (i % L)];
  for (let y = 0; y < N; y++) for (let X = 0; X < N; X++) {
    const fx = X / N * L, fy = y / N * L, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, s = (q) => q * q * (3 - 2 * q);
    const n = (at(i, j) * (1 - s(u)) + at(i + 1, j) * s(u)) * (1 - s(v)) + (at(i, j + 1) * (1 - s(u)) + at(i + 1, j + 1) * s(u)) * s(v);
    const k = (y * N + X) * 4, tooth = r(), val = 235 - n * 22 - (tooth > .9 ? 26 : tooth * 10);
    im.data[k] = val; im.data[k + 1] = val - 2; im.data[k + 2] = val - 8; im.data[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); return GH_PAPER = g;
}
// a polygon's edge broken up the way a wet brush leaves it
function ghRough(pts, amt, r) {
  const out = []; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 5));
    for (let k = 0; k < n; k++) { const t = k / n; out.push([x1 + (x2 - x1) * t + (r() - .5) * amt, y1 + (y2 - y1) * t + (r() - .5) * amt]); } }
  return out;
}
const ghPoly = (c, p) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.closePath(); };
const ghEll = (cx, cy, rx, ry, n, a0 = 0, a1 = Math.PI * 2) => Array.from({ length: n }, (x, i) => { const a = a0 + (a1 - a0) * i / (n - 1); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
// col may be a colour or a gradient; o.a strength, o.rough edge wobble, o.edge pooled edge (default on)
function ghPaint(c, pts, col, o = {}) {
  const r = ghRng(o.seed || (pts[0][0] * 131 + pts[0][1] * 17 + pts.length * 7)), a = o.a == null ? 1 : o.a, rough = o.rough == null ? 1.4 : o.rough;
  c.save(); c.fillStyle = col; for (let i = 0; i < 4; i++) { c.globalAlpha = a * (i ? .22 : .62); ghPoly(c, ghRough(pts, rough * (1 + i * .7), r)); c.fill(); }
  if (o.edge !== false && typeof col === 'string') { c.globalAlpha = a * .5; c.strokeStyle = ghMix(col, '#2A1E33', .32); c.lineWidth = .6; ghPoly(c, ghRough(pts, rough * .5, r)); c.stroke(); }
  c.restore();
}
// a loose ink line, broken now and then like a dip pen
function ghInk(c, pts, closed, o = {}) {
  const r = ghRng(pts[0][0] * 7 + pts[0][1] * 3 + 5), P = closed ? [...pts, pts[0]] : pts; c.save(); c.strokeStyle = o.col || '#4A3550'; c.lineWidth = o.w || .55; c.globalAlpha = o.a || .6; c.lineCap = 'round';
  for (let i = 0; i < P.length - 1; i++) { const [x1, y1] = P[i], [x2, y2] = P[i + 1], n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 7));
    for (let k = 0; k < n; k++) { if (r() < .08) continue; const t0 = k / n, t1 = (k + 1) / n, j = () => (r() - .5) * .7; c.beginPath(); c.moveTo(x1 + (x2 - x1) * t0 + j(), y1 + (y2 - y1) * t0 + j()); c.lineTo(x1 + (x2 - x1) * t1 + j(), y1 + (y2 - y1) * t1 + j()); c.stroke(); } }
  c.restore();
}
// a reflection: the band [y0-h, y0] of what is already painted, flipped below y1, squashed, faded and broken into ripples
function ghMirror(c, h, y0, y1, a, sq, x0 = 0, w = GH_W) {
  const k = c.canvas.width / GH_W, src = c.canvas; c.save(); c.beginPath(); c.rect(x0, y1, w, GH_H - y1); c.clip(); c.globalAlpha = a;
  for (let y = 0; y < h * sq; y += 2) { const sy = y0 - y / sq, dx = Math.sin(y * 1.3) * (1 + y * .04); c.drawImage(src, x0 * k, (sy - 2 / sq) * k, w * k, (2 / sq) * k, x0 + dx, y1 + y, w, 1.6); }
  c.restore();
}
// ---- light: three keyframes, afternoon (1), golden hour (.55), dusk (0)
const GH_KEYS = [
  [0, { skyT: '#2B2A55', skyM: '#7A5583', skyB: '#E08A7E', cloud: '#F0A08A', cloudSh: '#4B3B67', far: '#5E4E7E', mid: '#43375F', near: '#2C2546', rock: '#54456E', seaT: '#B27E8C', seaB: '#1C2648', sun: '#F47C55', wall: '#C9B3BF', wallLit: '#E7A98F', roof: '#8C4E5C', wood: '#6E5060', ink: '#2E2340' }],
  [.55, { skyT: '#D88FA8', skyM: '#F6B796', skyB: '#FCE0B2', cloud: '#FFD49A', cloudSh: '#B88AA3', far: '#D6A9AE', mid: '#A27A9E', near: '#7E6290', rock: '#8E6E8E', seaT: '#F4C79C', seaB: '#33658F', sun: '#FFC266', wall: '#F4E4D0', wallLit: '#FFD8A6', roof: '#C86A55', wood: '#A97B5E', ink: '#4A3550' }],
  [1, { skyT: '#8DB9D3', skyM: '#C9DCE3', skyB: '#F6E8CF', cloud: '#FFFFFF', cloudSh: '#C4C3D6', far: '#B9C6D6', mid: '#9A93B4', near: '#6F6690', rock: '#8F86A6', seaT: '#A9D2CF', seaB: '#3D7591', sun: '#FFEDB0', wall: '#F7EEE2', wallLit: '#FFF1D6', roof: '#C9705A', wood: '#B08B6A', ink: '#4A3D55' }]];
function ghPal(t) { let i = 0; while (i < GH_KEYS.length - 2 && t > GH_KEYS[i + 1][0]) i++; const [ta, A] = GH_KEYS[i], [tb, B] = GH_KEYS[i + 1], k = Math.max(0, Math.min(1, (t - ta) / (tb - ta))), o = {}; for (const key in A) o[key] = ghMix(A[key], B[key], k); return o; }
// ---- the room. sun: 1 = high afternoon, 0 = set. fix: restoreState('pharm', n). tide: 0 in, 1 out (the cave shows).
// The painting is cached (it only changes when something in it changes); the pet and sparkles go on top.
let GH_BG = null;
function ghScene(c, o) {
  const t = Math.max(0, Math.min(1, o.sun == null ? .55 : o.sun)), F = o.fix, fixed = ['sign', 'shelves', 'shutter', 'light', 'leak', 'plant'].filter(k => F && F.has && F.has(k)), tide = o.tide || 0, open = o.open == null ? (fixed.includes('shutter') ? 1 : 0) : o.open;
  const W = c.canvas.width, H = c.canvas.height, key = [W, H, t.toFixed(2), tide, open, fixed.join()].join('|');
  if (!GH_BG || GH_BG.key !== key) {
    const bg = (GH_BG && GH_BG.cv) || document.createElement('canvas'); bg.width = W; bg.height = H; const b = bg.getContext('2d'); b.setTransform(W / GH_W, 0, 0, W / GH_W, 0, 0);
    ghPaintRoom(b, t, new Set(fixed), tide, open); GH_BG = { key, cv: bg };
  }
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(GH_BG.cv, 0, 0); c.restore();
  // the pet on the boardwalk, with its shadow
  if (o.pet && o.pet.complete && o.pet.naturalWidth) { c.save(); c.fillStyle = 'rgba(60,40,60,.22)'; c.beginPath(); c.ellipse(170, 175, 15, 3, 0, 0, Math.PI * 2); c.fill(); c.imageSmoothingEnabled = false; c.drawImage(o.pet, 152, 136 + Math.round(o.bob || 0), 36, 40); c.restore(); }
  if (o.spark) { const sp = { shutter: [65, 130], light: [112, 117], shelves: [65, 128], leak: [119, 112], sign: [74, 84], plant: [14, 160] }[o.spark.id] || [80, 120], k = o.spark.t; c.save(); c.fillStyle = '#FFF4D6'; c.globalAlpha = 1 - k * .6; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 8 + k * 24, z = Math.max(1, 4 - k * 3); c.beginPath(); c.arc(sp[0] + Math.cos(a) * r, sp[1] + Math.sin(a) * r, z / 2, 0, Math.PI * 2); c.fill(); } c.restore(); }
}
function ghPaintRoom(c, t, has, tide, open) {
  const P = ghPal(t), S = GH_SEA, sx = 214, sy = 34 + (1 - t) * (S - 24), r = ghRng(42);
  // paper first, then everything is glazed over it
  c.fillStyle = c.createPattern(ghPaper(), 'repeat'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore();
  // sky: graded wash, then wet-in-wet blooms
  let g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, P.skyT); g.addColorStop(.55, P.skyM); g.addColorStop(1, P.skyB);
  ghPaint(c, [[-4, -4], [394, -4], [394, S + 1], [-4, S + 1]], g, { edge: false, rough: 3, a: .9 });
  [[60, 30, 70, P.skyM], [300, 20, 90, P.skyT], [150, 110, 80, P.skyB]].forEach(([x, y, rr, col]) => { const q = c.createRadialGradient(x, y, 4, x, y, rr); q.addColorStop(0, ghRgba(col, .35)); q.addColorStop(1, ghRgba(col, 0)); c.fillStyle = q; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); });
  // the sky in soft horizontal bands, the way a woodblock print lays it (art board, Golden Hour)
  [[18, 16, P.skyT, .35], [44, 12, P.cloudSh, .22], [70, 10, P.cloud, .4], [98, 9, P.cloudSh, .16], [118, 7, P.cloud, .35]].forEach(([y, h, col, a], i) => {
    const rr = ghRng(500 + i), pts = []; for (let x = -6; x <= 396; x += 12) pts.push([x, y - h / 2 + (rr() - .5) * 3]); for (let x = 396; x >= -6; x -= 12) pts.push([x, y + h / 2 + (rr() - .5) * 3]);
    ghPaint(c, pts, ghRgba(col, a), { rough: 1.8, edge: false, seed: 510 + i });
  });
  c.globalCompositeOperation = 'source-over';
  // the sun's halo, then the sun, clipped by the sea
  c.save(); c.beginPath(); c.rect(0, 0, GH_W, S); c.clip();
  g = c.createRadialGradient(sx, sy, 6, sx, sy, 110); g.addColorStop(0, ghRgba(P.sun, .9)); g.addColorStop(.3, ghRgba(P.sun, .38)); g.addColorStop(1, ghRgba(P.sun, 0)); c.fillStyle = g; c.fillRect(sx - 120, sy - 120, 240, 240);
  ghPaint(c, ghEll(sx, sy, 19, 19, 28), P.sun, { rough: .7, a: .9, edge: false }); c.restore();
  // gulls and a far sail
  c.save(); c.strokeStyle = ghRgba(P.ink, .7); c.lineWidth = .7; c.lineCap = 'round'; [[150, 56, 4], [162, 62, 3], [318, 40, 3.5]].forEach(([x, y, s]) => { c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s / 2, y - s * .7, x, y); c.quadraticCurveTo(x + s / 2, y - s * .7, x + s, y); c.stroke(); }); c.restore();
  // the far headland behind the pharmacy, hazy
  ghPaint(c, [[-4, S], [-4, 132], [30, 128], [70, 133], [120, 130], [170, 138], [200, S]], ghRgba(P.far, .85), { rough: 1.6, seed: 21 });
  ghPaint(c, [[176, S - 1], [180, 141], [182, 141], [184, S - 1]], ghRgba(P.ink, .5), { rough: .3, edge: false }); ghPaint(c, [[181, 141], [181, 132], [188, 140]], ghRgba('#FFF7EA', .9), { rough: .3, edge: false });
  // the cliffs: a hazier ridge, then the near rock with the cave
  const mid = [[236, S], [252, 118], [270, 110], [292, 96], [312, 104], [326, 92], [346, 98], [370, 86], [394, 92], [394, S]], near = [[288, S], [298, 120], [312, 106], [330, 100], [348, 80], [362, 84], [378, 74], [394, 78], [394, S]];
  ghPaint(c, mid, ghRgba(P.mid, .9), { rough: 1.8, seed: 31 });
  g = c.createLinearGradient(290, 80, 394, S); g.addColorStop(0, P.near); g.addColorStop(1, ghMix(P.near, P.ink, .35)); ghPaint(c, near, g, { rough: 1.6, seed: 32 });
  // warm light on the sun-facing slopes, strata in the rock
  ghPaint(c, [[298, 120], [312, 106], [330, 100], [334, 106], [316, 116], [302, 128]], ghRgba(P.sun, .22), { rough: 1.2, edge: false, seed: 33 });
  c.save(); c.strokeStyle = ghRgba(P.ink, .16); c.lineWidth = .5; for (let i = 0; i < 7; i++) { const y = 104 + i * 6.5, x0 = 304 + i * 3 + r() * 6; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo(x0 + 18, y - 2 + r() * 3, x0 + 30 + r() * 20, y + 1); c.stroke(); } c.restore();
  // the cave mouth: only its top shows at high tide; with the tide out, a dark arch, a glow inside, wet sand and rocks
  const cx = 338, ch = tide > 0 ? 27 : 9; ghPaint(c, ghEll(cx, S, 15, ch, 22, Math.PI, Math.PI * 2), '#1D1834', { rough: 1, seed: 35 });
  if (tide > 0) {
    g = c.createRadialGradient(cx, S - 4, 1, cx, S - 4, 16); g.addColorStop(0, 'rgba(110,210,210,.55)'); g.addColorStop(1, 'rgba(110,210,210,0)'); c.fillStyle = g; c.fillRect(cx - 16, S - 24, 32, 26);
    
  }
  // the sea: graded, the horizon line, reflections of the cliffs, the sun's path
  g = c.createLinearGradient(0, S, 0, GH_H); g.addColorStop(0, P.seaT); g.addColorStop(1, P.seaB); ghPaint(c, [[-4, S], [394, S], [394, GH_H + 4], [-4, GH_H + 4]], g, { rough: 1, edge: false, a: .97 });
  ghMirror(c, 60, S, S, .2, .55);
  c.fillStyle = ghRgba('#FFF6E4', .7); c.fillRect(0, S - .4, GH_W, .9);
  for (let i = 0; i < 60; i++) { const d = r(), y = S + 3 + d * d * 74, spread = 6 + d * 46, x = sx + (r() - .5) * spread * 2, w = 3 + r() * (10 - d * 6); c.fillStyle = ghRgba(i % 3 ? P.sun : '#FFF8E8', (.75 - d * .5).toFixed(2)); c.fillRect(x, y, w, .9 + (1 - d) * .8); }
  c.save(); c.strokeStyle = ghRgba(P.seaB, .35); c.lineWidth = .6; for (let i = 0; i < 26; i++) { const y = S + 10 + r() * 66, x = r() * GH_W, w = 6 + r() * 16; if (Math.abs(x - sx) < 30) continue; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 1.4, x + w, y); c.stroke(); } c.restore();
  if (tide > 0) {
    ghPaint(c, [[300, S + 1], [326, S - 1], [372, S], [394, S + 2], [394, S + 7], [350, S + 9], [310, S + 6]], ghRgba('#E4C59E', .9), { rough: 1.2, seed: 38 });
    [[306, S + 4, 6, 4], [318, S + 6, 4, 3], [366, S + 5, 7, 4], [382, S + 3, 5, 3]].forEach(([x, y, w, h], i) => ghPaint(c, ghEll(x, y, w, h, 12, Math.PI, Math.PI * 2), P.rock, { rough: .8, seed: 50 + i }));
    c.save(); c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = .8; c.beginPath(); c.moveTo(298, S + 8); c.quadraticCurveTo(330, S + 12, 360, S + 10); c.quadraticCurveTo(380, S + 9, 394, S + 10); c.stroke(); c.restore();
  }
  ghPaint(c, [[300, GH_H + 4], [318, 214], [340, 206], [362, 208], [394, 200], [394, GH_H + 4]], ghMix(P.near, P.ink, .55), { rough: 1.4, seed: 140, edge: false });
  // posts and their wobbling reflections
  const posts = [8, 34, 60, 86, 112, 138, 164, 188];
  posts.forEach((x, i) => { ghPaint(c, [[x, 178], [x + 3.4, 178], [x + 3.6, 206 - (i % 2) * 2], [x - .2, 206 - (i % 2) * 2]], P.wood, { rough: .5, seed: 60 + i }); c.save(); c.fillStyle = ghRgba(P.wood, .35); for (let y = 207; y < 226; y += 3) c.fillRect(x + Math.sin(y * .7 + i) * 1.4, y, 3.4, 1.6); c.restore(); });
  c.save(); c.strokeStyle = ghRgba('#E8D7BE', .8); c.lineWidth = .7; for (let i = 0; i < posts.length - 1; i++) { c.beginPath(); c.moveTo(posts[i] + 1.7, 184); c.quadraticCurveTo((posts[i] + posts[i + 1]) / 2 + 1.7, 191, posts[i + 1] + 1.7, 184); c.stroke(); } c.restore();
  c.save(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = .7; posts.forEach((x) => { c.beginPath(); c.ellipse(x + 1.7, 206, 5, 1.2, 0, 0, Math.PI * 2); c.stroke(); }); c.restore();
  // the boardwalk
  ghPaint(c, [[-4, 172], [196, 170], [196, 178], [-4, 180]], ghMix(P.wood, '#FFFFFF', .15), { rough: .6, seed: 70 });
  ghPaint(c, [[-4, 178.5], [196, 176.5], [196, 180], [-4, 182]], ghMix(P.wood, P.ink, .35), { rough: .5, seed: 71 });
  c.save(); c.strokeStyle = ghRgba(P.ink, .3); c.lineWidth = .45; for (let x = 6; x < 196; x += 9) { c.beginPath(); c.moveTo(x, 171.8 - x / 196 * 2); c.lineTo(x - 1.2, 178.6 - x / 196 * 2); c.stroke(); } c.restore();
  // ---- the pharmacy, three-quarter on: a front, a sunlit side, a gabled roof
  const front = [[28, 102], [120, 102], [120, 172], [28, 172]], side = [[120, 102], [146, 96], [146, 166], [120, 172]];
  ghPaint(c, front, P.wall, { rough: .8, seed: 80 });
  g = c.createLinearGradient(120, 0, 146, 0); g.addColorStop(0, ghMix(P.wallLit, P.wall, .2)); g.addColorStop(1, P.wallLit); ghPaint(c, side, g, { rough: .8, seed: 81 });
  c.save(); c.strokeStyle = ghRgba(P.ink, .16); c.lineWidth = .5; for (let y = 108; y < 172; y += 5.5) { c.beginPath(); c.moveTo(29, y); c.lineTo(119, y + .3); c.stroke(); c.beginPath(); c.moveTo(121, y - .3); c.lineTo(145, y - 5.8); c.stroke(); } c.restore();
  // shade under the eaves
  ghPaint(c, [[28, 102], [120, 102], [120, 110], [28, 108]], ghRgba(P.ink, .14), { rough: .6, edge: false, seed: 82 });
  // roof: front gable and the long side, with shingle rows
  const gable = [[20, 104], [74, 64], [128, 104]], roofSide = [[74, 64], [128, 104], [154, 97], [100, 58]];
  ghPaint(c, roofSide, ghMix(P.roof, P.sun, .18), { rough: .8, seed: 83 });
  c.save(); c.strokeStyle = ghRgba(P.ink, .3); c.lineWidth = .45; for (let k = 1; k < 7; k++) { const f = k / 7; c.beginPath(); c.moveTo(74 + 54 * f, 64 + 40 * f); c.lineTo(100 + 54 * f, 58 + 39 * f); c.stroke(); } c.restore();
  ghPaint(c, gable, P.wall, { rough: .8, seed: 84 }); ghPaint(c, [[20, 104], [74, 64], [80, 68], [30, 105]], ghMix(P.roof, P.ink, .2), { rough: .6, seed: 85 }); ghPaint(c, [[128, 104], [74, 64], [70, 68], [118, 105]], ghMix(P.roof, P.ink, .1), { rough: .6, seed: 86 });
  // the sign in the gable: grey until it is fixed, then a green cross
  ghPaint(c, ghEll(74, 86, 11, 11, 24), has.has('sign') ? '#FFFDF6' : ghMix(P.wall, P.ink, .12), { rough: .5, seed: 87 });
  const crossCol = has.has('sign') ? '#2E9C72' : '#AEB5B0'; ghPaint(c, [[71, 79], [77, 79], [77, 83], [81, 83], [81, 89], [77, 89], [77, 93], [71, 93], [71, 89], [67, 89], [67, 83], [71, 83]], crossCol, { rough: .35, seed: 88 });
  if (has.has('sign')) { g = c.createRadialGradient(74, 86, 2, 74, 86, 18); g.addColorStop(0, 'rgba(120,230,180,.35)'); g.addColorStop(1, 'rgba(120,230,180,0)'); c.fillStyle = g; c.fillRect(54, 66, 40, 40); }
  // the hatch: a striped awning (Mess pink), the window, shelves behind it, the shutter
  ghPaint(c, [[40, 114], [92, 114], [92, 150], [40, 150]], has.has('shelves') && open ? '#F7D7A6' : ghMix('#6F8FA8', P.seaB, .3), { rough: .5, seed: 89 });
  if (has.has('shelves')) {
    c.fillStyle = ghRgba(P.wood, .9); c.fillRect(42, 128, 48, 1.6); c.fillRect(42, 140, 48, 1.6);
    [['#E86B5A', 44, 122], ['#F2C14E', 51, 123], ['#5DA9A0', 58, 121], ['#8E7CC3', 66, 123], ['#E86B5A', 74, 122], ['#5DA9A0', 82, 121], ['#F2C14E', 46, 134], ['#8E7CC3', 55, 135], ['#E86B5A', 64, 134], ['#5DA9A0', 76, 133], ['#F2C14E', 84, 135]].forEach(([col, x, y], i) => ghPaint(c, [[x, y], [x + 4.5, y], [x + 4.5, y + 6 - (i % 2)], [x, y + 6 - (i % 2)]], col, { rough: .3, seed: 90 + i }));
  }
  const sh = 36 * (1 - open * .85); ghPaint(c, [[40, 114], [92, 114], [92, 114 + sh], [40, 114 + sh]], ghMix('#D9C6AC', P.wall, .2), { rough: .4, seed: 104 });
  c.save(); c.strokeStyle = ghRgba(P.ink, .28); c.lineWidth = .45; for (let y = 117; y < 114 + sh; y += 4) { c.beginPath(); c.moveTo(41, y); c.lineTo(91, y); c.stroke(); } c.restore();
  ghPaint(c, [[38, 150], [94, 150], [96, 154], [36, 154]], ghMix(P.wood, '#FFFFFF', .25), { rough: .4, seed: 105 });
  for (let i = 0; i < 7; i++) { const x0 = 34 + i * 9.4; ghPaint(c, [[x0 + 2, 106], [x0 + 11.4, 106], [x0 + 12.4, 115], [x0, 115]], i % 2 ? '#FFF3EA' : '#F48FAE', { rough: .3, seed: 110 + i, a: .95 }); }
  c.save(); c.strokeStyle = ghRgba(P.ink, .45); c.lineWidth = .5; c.beginPath(); for (let i = 0; i < 7; i++) { const x0 = 34 + i * 9.4; c.moveTo(x0, 115); c.quadraticCurveTo(x0 + 4.7, 118.5, x0 + 9.4, 115); } c.stroke(); c.restore();
  // the door, with a round window and a step
  ghPaint(c, [[100, 124], [115, 124], [115, 172], [100, 172]], ghMix('#4E7FA6', P.seaB, .2), { rough: .4, seed: 120 });
  ghPaint(c, ghEll(107.5, 134, 3.6, 3.6, 14), has.has('light') ? '#FFE2A6' : ghMix(P.skyB, '#88A5BB', .5), { rough: .2, seed: 121 }); c.fillStyle = ghRgba('#F2C14E', .9); c.fillRect(112, 149, 1.6, 1.6);
  // the lamp: a dark bracket until it is fixed, then a pool of warm light down the wall and on the boards
  c.fillStyle = P.ink; c.fillRect(110.5, 113, 4, 1); c.fillRect(110.5, 113, 1, 4); ghPaint(c, [[110, 116], [114, 116], [113, 121], [111, 121]], has.has('light') ? '#FFE9B8' : '#5C5670', { rough: .2, seed: 122 });
  if (has.has('light')) { g = c.createRadialGradient(112, 120, 1, 112, 135, 40); g.addColorStop(0, 'rgba(255,214,140,.75)'); g.addColorStop(.4, 'rgba(255,214,140,.22)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(70, 96, 84, 84); }
  // the lifebuoy on the sunlit side
  c.save(); c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.strokeStyle = i % 2 ? '#FFF6EE' : '#F27A99'; c.beginPath(); c.arc(133, 128, 6, i * Math.PI / 4, (i + 1) * Math.PI / 4); c.stroke(); } c.restore();
  // the gutter and downpipe: drips until it is fixed
  c.fillStyle = ghMix('#7A6A5E', P.ink, .2); c.fillRect(119, 104, 2.2, 66);
  if (!has.has('leak')) { c.fillStyle = 'rgba(150,200,220,.9)'; [[119.8, 112], [119.8, 117], [120, 123]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x + .5, y, .9, 1.4, 0, 0, Math.PI * 2); c.fill(); }); c.fillStyle = ghRgba(P.ink, .22); c.fillRect(116, 108, 8, 2); }
  // crates by the door
  ghPaint(c, [[126, 158], [140, 156], [140, 170], [126, 171]], ghMix(P.wood, P.sun, .2), { rough: .4, seed: 130 }); c.fillStyle = ghRgba(P.ink, .25); c.fillRect(126, 163.5, 14, .6);
  // the plant, once it is fixed
  if (has.has('plant')) { ghPaint(c, [[8, 162], [20, 162], [18, 173], [10, 173]], '#C9705A', { rough: .4, seed: 131 }); [[14, 152, 7, 8], [9, 156, 5, 5], [19, 155, 5, 6]].forEach(([x, y, w, h], i) => ghPaint(c, ghEll(x, y, w, h, 16), i ? '#6BAA74' : '#4E9A6A', { rough: .6, seed: 132 + i })); }
  // the pharmacy's reflection between the posts
  ghMirror(c, 114, 172, 184, .2, .32, 0, 160);
  // light over everything: warm from the sun's side, cooler and darker at the edges
  c.globalCompositeOperation = 'soft-light'; g = c.createRadialGradient(sx, sy, 10, sx, sy, 300); g.addColorStop(0, ghRgba(P.sun, .5)); g.addColorStop(1, 'rgba(60,40,90,.12)'); c.fillStyle = g; c.fillRect(0, 0, GH_W, GH_H);
  c.globalCompositeOperation = 'multiply'; g = c.createRadialGradient(GH_W / 2, GH_H / 2, 120, GH_W / 2, GH_H / 2, 260); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(120,95,130,.22)'); c.fillStyle = g; c.fillRect(0, 0, GH_W, GH_H);
  c.globalAlpha = .22; c.fillStyle = c.createPattern(ghPaper(), 'repeat'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore();
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
// The little sun for a busy round's clock: where the light is, not a red number. The pharmacy sets --left (time left, 1..0).
const ghClockSvg = () => `<svg class="gsun" viewBox="0 0 44 28" aria-hidden="true"><defs><linearGradient id="ghsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient><radialGradient id="ghsg"><stop offset="0" stop-color="#FFD58A" stop-opacity=".9"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></radialGradient><clipPath id="ghsc"><rect width="44" height="18"/></clipPath></defs><rect width="44" height="18" fill="url(#ghsk)"/><g clip-path="url(#ghsc)"><g class="sun"><circle cx="22" cy="7" r="9" fill="url(#ghsg)"/><circle cx="22" cy="7" r="4.2" class="disc"/></g></g><path d="M0 18 L6 14 L11 16 L16 13 L19 18Z" class="hill"/><rect y="18" width="44" height="10" class="sea"/><g class="path"><rect x="18" y="19.5" width="8" height="1" rx=".5"/><rect x="19.5" y="22" width="5" height="1" rx=".5"/><rect x="20.5" y="24.5" width="3" height="1" rx=".5"/></g></svg>`;
const GH_LIGHT = ['The sun has set', 'Last light', 'Golden hour', 'Afternoon'];
// ---- The water cave (games-upgrade-teardown.md 8.12, Octo canon from Sofia's knowledge/claude/octo/). Free for everyone, always.
// No label or hint on the way in. A wild sea of plankton round Octo's third heart, glowing blue: breathing in draws the swarm
// into the heart, breathing out blooms it back out, and each set calms the sea to still water. Breathing time adds up across visits (no streak, no counter shown), and the cave
// lights up in layers: the cracked roof, the star wreck, the tally marks, then Octo. After that each visit opens one track.
// It makes no health claims, and "What's real down here" stays out until it has a quote and both checkers.
const GH_BREATH = {
  heart: { name: 'With the heart', sub: '5 in, 5 out', steps: [['in', 5000, 'Breathe in'], ['out', 5000, 'Breathe out']] },
  double: { name: 'Double breath', sub: 'In, more, long out', steps: [['in', 2500, 'Breathe in'], ['top', 1000, 'A little more'], ['out', 6000, 'All the way out']] }
};
// seconds of breathing, added up over every visit, at which each layer lights
const GH_LAYERS = [['crack', 60], ['star', 180], ['tally', 360], ['octo', 600]];
const GH_OCTO = { first: 'you found the heart. don’t tell anyone. especially not the other two.', say: ['slower. the water can hear you panicking.', 'this is where i keep the heart i don’t use for small talk.', 'three hearts. two upstairs. one down here doing the actual work.', 'that’s it. the cave likes you. i’m still deciding.', 'most people never find this place. most people never stop scrolling long enough.'] };
// OCTO: THE TRACK LIST, in Sofia's words, shortened
const GH_TRACKS = [
  ['the quiet', 'Below the last light, below the whales, a cave of water so still it looks like glass. Octo hatched there alone, and met the dark instead. His arms each had their own little brain, and they did not always agree.', 'democracy. terrible system. i lost every vote.'],
  ['the star', 'One night something came down through miles of water and cracked the roof. It glowed green. Inside the wreck was a visor that turned sound into light, and far above, through the crack, it picked up music.', 'it’s alien goo. it does what it wants. like you.'],
  ['the climb', 'For once all eight arms agreed. The climb was long, and swimming kept stopping his third heart. Halfway up he left it behind, in the still water where he was born, beating slowly on its own.', 'i run on two now. it’s fine. most of you run on iced coffee and spite.'],
  ['the den', 'At the top he crawled out into a phone, decided it was a room, and made it his: violet walls, fairy lights, a brain in a jar. Through the visor the music finally came through clear, and he never stopped playing.', ''],
  ['the heart', 'At night, when the music is off, the visor sometimes shows one slow beat on its own. The water is still glass down here. The heart is still beating, slower than anything else, waiting for someone to match it.', '']];
function ghCaveSave() { const g = db.game || (db.game = {}); let v = g.cave; if (typeof v !== 'object' || !v) v = { sec: (Number(v) || 0) * 60, track: 0 }; return g.cave = v; }
const ghLit = (sec) => new Set(GH_LAYERS.filter(([, s]) => sec >= s).map(([k]) => k));
let GH_CV = null;
function ghCave() {
  ghCaveClose(true);
  const m = document.createElement('div'); m.className = 'ghcave'; m.id = 'ghcave'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'The water cave');
  const sv = ghCaveSave(), met = ghLit(sv.sec).has('octo');
  // a return visit after meeting Octo opens the next track
  if (met && sv.track < GH_TRACKS.length) { sv.track++; save(); }
  const trackList = () => sv.track ? `<details class="ghtracks"><summary>OCTO: THE TRACK LIST <span>${sv.track} of ${GH_TRACKS.length}</span></summary><ol>${GH_TRACKS.map(([n, txt, q], i) => i < sv.track ? `<li${i === sv.track - 1 ? ' class="new"' : ''}><b>${i + 1} ${n}</b>${i === sv.track - 1 ? `<p>${esc(txt)}</p>${q ? `<p class="ghq">“${esc(q)}”</p>` : ''}` : ''}</li>` : `<li class="shut"><b>${i + 1}</b> <span>…</span></li>`).join('')}</ol></details>` : '';
  m.innerHTML = `<canvas class="ghcv" aria-hidden="true"></canvas><div class="ghcin"><button class="ghx" data-gc="shut" aria-label="Leave the cave">×</button><h2 class="ghvh">The water cave</h2>
<p class="ghsay" aria-live="polite">${met ? esc(GH_OCTO.say[Math.floor(Math.random() * GH_OCTO.say.length)]) : ''}</p>${trackList()}
<div class="ghset"><div class="ghpick" role="group" aria-label="How to breathe">${Object.entries(GH_BREATH).map(([k, b], i) => `<button class="ghopt" data-gc="kind" data-v="${k}" aria-pressed="${i === 0}"><b>${b.name}</b><small>${b.sub}</small></button>`).join('')}</div>
<div class="ghpick" role="group" aria-label="How long">${[1, 3, 5].map((n, i) => `<button class="ghlen" data-gc="len" data-v="${n}" aria-pressed="${i === 0}">${n} min</button>`).join('')}</div>
<button class="btn pri ghgo" data-gc="go">Breathe</button></div>
<div class="ghplay" hidden><p class="ghcue" aria-live="polite"></p><p class="ghleft"></p><p class="ghhint">hold to breathe in · let go to breathe out</p><button class="ghstop" data-gc="stop">Stop</button></div></div>`;
  document.body.appendChild(m);
  const S = { kind: 'heart', len: 1, run: null, lvl: 0, guide: 0, calm: 0, ph: 'rest', k: 0, sec0: sv.sec, parts: [], jel: [] };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = (s) => m.querySelector(s), pick = (sel, v) => m.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
  const cv = q('.ghcv'), cx = cv.getContext('2d');
  // ---- the painting: the deep-water base, drawn once per size; plankton, heart, water line and lit layers on top each frame
  let base = null, raf = 0, t0 = performance.now();
  function size() { const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d); base = null; }
  // "Bloom" (Sofia, 21 Dec: "bloom but crazier.. to tranquility"): a deep sea of glowing plankton round a blue heart. It opens wild:
  // a dense, fast, many-coloured swarm in swirling currents, with jellyfish flashes. Holding draws the swarm into the heart (breathe
  // in); letting go blooms it out in a wave (breathe out). The longer you breathe with the heart, the calmer the sea gets: fewer,
  // slower, bluer plankton, the currents settle, and at the end the water is still glass. Rushing stirs it up again a little.
  // Without touching, the breath follows the guide. Reduced motion: one still, calm frame.
  const GH_HUES = [[110, 230, 255], [182, 255, 92], [255, 62, 165], [255, 178, 62], [160, 110, 255]], GH_CALM = [70, 140, 255];
  function paintBase(W, H) {
    const b = document.createElement('canvas'); b.width = W; b.height = H; const c = b.getContext('2d'), hy = H * .42;
    const g = c.createRadialGradient(W / 2, hy, 0, W / 2, hy, Math.max(W, H) * .85); g.addColorStop(0, '#0B1C3A'); g.addColorStop(.5, '#050C1E'); g.addColorStop(1, '#010309'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    return b;
  }
  // the swarm starts already turning: each plankton on its own orbit round the heart, moving along it (more of them on a big screen)
  function seed(W, H) { const d = W / innerWidth, n = Math.round(Math.min(2200, Math.max(700, innerWidth * innerHeight / 260))), R = Math.min(W, H) * .12;
    S.parts = Array.from({ length: n }, (_, i) => { const r = ghRng(i * 7 + 3), k = r(), a = r() * Math.PI * 2, rr = R * 1.3 + k * Math.min(W, H) * .75 + (r() - .5) * 40 * d, sgn = k < .5 ? 1 : -.6, v = (1.5 + r() * 2.5) * d * sgn;
      return { x: W / 2 + Math.cos(a) * rr, y: H * .42 + Math.sin(a) * rr, vx: -Math.sin(a) * v, vy: Math.cos(a) * v, z: .3 + r() * .7, h: r(), c: Math.floor(r() * GH_HUES.length), k }; }); S.jel = []; }
  function heartPath(c, x, y, w) { c.beginPath(); c.moveTo(x, y + w * .3); c.bezierCurveTo(x, y, x - w * .5, y, x - w * .5, y + w * .3); c.bezierCurveTo(x - w * .5, y + w * .6, x, y + w * .78, x, y + w); c.bezierCurveTo(x, y + w * .78, x + w * .5, y + w * .6, x + w * .5, y + w * .3); c.bezierCurveTo(x + w * .5, y, x, y, x, y + w * .3); }
  const glow = (x, y, r, col, a) => { if (a <= 0) return; const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill(); };
  const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  let lastNow = 0;
  function draw(now) {
    const W = cv.width, H = cv.height, d = W / innerWidth, sec = S.sec0 + (S.run ? (now - S.run.t0) / 1000 : 0), lit = ghLit(sec), t = still ? 0 : (now - t0) / 1000, dt = Math.min(.05, lastNow ? (now - lastNow) / 1000 : .016), cxp = W / 2, hy = H * .42, wy = H * .66, R = Math.min(W, H) * .12;
    lastNow = now; if (!base) { base = paintBase(W, H); seed(W, H); cx.drawImage(base, 0, 0); }
    // your breath: follows your finger once you hold; otherwise the guide
    if (S.touched && S.run && !still) S.lvl = Math.max(0, Math.min(1, S.lvl + (S.hold ? 1 : -1) * dt / 5));
    const lvl = S.lvl, drawIn = S.touched ? S.hold : S.ph === 'in' || S.ph === 'top', beat = still ? 0 : Math.max(0, Math.sin(t * Math.PI * 2 / 10)) ** 12;
    // calm: 0 wild, 1 still. It grows while you breathe with the heart and is all the way there near the end of the set.
    if (still) S.calm = 1; else if (S.run) { const match = S.touched ? 1 - Math.abs(S.lvl - S.guide) : 1; S.calm = Math.max(0, Math.min(1, S.calm + dt / (S.run.total / 1000 * .8) * (S.touched ? (match > .55 ? .4 + .7 * match : -.6) : 1.1))); }
    const calm = S.calm, wild = 1 - calm, sp = d * (still ? 0 : 1);
    // trails: the wilder the sea, the longer the streaks
    cx.globalAlpha = still ? 1 : .16 + .5 * calm; cx.drawImage(base, 0, 0); cx.globalAlpha = 1;
    if (lit.has('crack')) { const sw = Math.sin(t * .4) * W * .03; for (let i = 0; i < 3; i++) { const g = cx.createLinearGradient(0, 0, 0, H * .9); g.addColorStop(0, `rgba(150,215,255,${(.06 - i * .014) * (.5 + calm)})`); g.addColorStop(1, 'rgba(150,215,255,0)'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(W * (.47 + i * .02), 0); cx.lineTo(W * (.5 + i * .02), 0); cx.lineTo(W * (.62 + i * .08) + sw, H * .9); cx.lineTo(W * (.36 + i * .05) + sw, H * .9); cx.fill(); } }
    // jellyfish flashes, only while it's wild
    if (!still && wild > .2 && Math.random() < .03 * wild) S.jel.push({ x: W * (.1 + Math.random() * .8), y: H * (.12 + Math.random() * .7), r: (40 + Math.random() * 90) * d, c: GH_HUES[Math.floor(Math.random() * GH_HUES.length)], a: 1 });
    S.jel = S.jel.filter(j => (j.a -= dt * .7) > 0); S.jel.forEach(j => glow(j.x, j.y - (1 - j.a) * 30 * d, j.r * (1.2 - j.a * .2), j.c.join(','), .22 * j.a * wild));
    // the plankton
    const show = Math.round(S.parts.length * (.25 + .75 * wild)), maxD = Math.max(W, H) * .7;
    for (let n = 0; n < S.parts.length; n++) { const p = S.parts[n]; if (n >= show && p.k > .02) continue;
      const dx = cxp - p.x, dy = hy - p.y, dd = Math.hypot(dx, dy) + 1;
      if (sp) {
        if (drawIn) { const f = (.05 + .07 * wild) * p.z * sp; p.vx += dx / dd * f; p.vy += dy / dd * f; }
        else if (S.ph === 'out') { const push = (.05 + .1 * wild) * Math.max(0, 1 - dd / maxD) * sp; p.vx -= dx / dd * push; p.vy -= dy / dd * push; }
        // while it's wild, each one keeps to its own orbit, so the swarm whirls round the heart instead of piling at the edges
        if (!drawIn) { const ring = R * 1.3 + p.k * Math.min(W, H) * .75, pull = (dd - ring) / maxD * .25 * wild * sp; p.vx += dx / dd * pull; p.vy += dy / dd * pull; }
        // the currents: a swirl round the heart and a churn of eddies, both fading as it calms
        const sw = wild * .09 * sp * (p.k < .5 ? 1 : -.6), eddy = (.006 + .03 * wild) * sp; p.vx += -dy / dd * sw + Math.sin(p.y * .004 / d + t * (.3 + wild) + p.h * 6) * eddy; p.vy += dx / dd * sw + Math.cos(p.x * .004 / d + t * (.25 + .8 * wild)) * eddy - .003 * sp;
        const damp = .93 + .04 * wild; p.vx *= damp; p.vy *= damp; p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = W + 10; if (p.x > W + 20) p.x = -10; if (p.y < -20) p.y = H + 10; if (p.y > H + 20) p.y = -10;
        if (dd < R * .6 && drawIn) { p.x = Math.random() * W; p.y = Math.random() < .5 ? -10 : H + 10; p.vx = p.vy = 0; }
      }
      const v = Math.min(1, Math.hypot(p.vx, p.vy) / (3 * d)), a = Math.min(1, .2 + .5 * v + .25 * p.z) * (n >= show ? .4 : 1), col = mixc(GH_HUES[p.c], mixc(GH_CALM, [150, 210, 255], p.h), calm).join(',');
      if (v > .35 && wild > .3) { cx.strokeStyle = `rgba(${col},${a})`; cx.lineWidth = (1 + p.z) * d; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); cx.stroke(); }
      else { cx.fillStyle = `rgba(${col},${a})`; const z = (1 + p.z * 1.6) * d; cx.fillRect(p.x, p.y, z, z); } }
    // the heart: soft, veined, swelling as you breathe in
    const hw = R * (1.5 + .45 * lvl + .08 * beat); glow(cxp, hy, hw * 2.4, '60,130,255', .18 + .25 * lvl + .12 * calm);
    cx.save(); heartPath(cx, cxp, hy - hw * .5, hw); let g = cx.createRadialGradient(cxp - hw * .12, hy - hw * .1, 1, cxp, hy, hw * .7); g.addColorStop(0, 'rgba(220,240,255,.95)'); g.addColorStop(.35, 'rgba(110,170,255,.85)'); g.addColorStop(1, 'rgba(40,70,200,.6)'); cx.fillStyle = g; cx.fill(); cx.clip();
    cx.strokeStyle = 'rgba(255,255,255,.22)'; cx.lineWidth = 1.2 * d; for (let i = 0; i < 5; i++) { cx.beginPath(); cx.moveTo(cxp + (i - 2) * hw * .12, hy - hw * .45); cx.bezierCurveTo(cxp + (i - 2) * hw * .3, hy - hw * .1, cxp - (i - 2) * hw * .2, hy + hw * .1, cxp + (i - 2) * hw * .05, hy + hw * .5); cx.stroke(); } cx.restore();
    // the water line: choppy while it's wild, glass when it's calm, with the heart in it
    const amp = H * .018 * (wild * (.5 + .5 * (1 - lvl))) + H * .002; cx.save(); cx.strokeStyle = `rgba(150,210,255,${.25 + .35 * calm})`; cx.lineWidth = 1.4 * d; cx.beginPath();
    for (let x = 0; x <= W; x += 4 * d) { const k = x / W, y = wy + amp * (Math.sin(k * 18 - t * 2.4) * .6 + Math.sin(k * 47 + t * 4) * .4); x ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.stroke(); cx.restore();
    for (let i = 0; i < 10; i++) { const y = wy + 8 * d + i * 6 * d, w = hw * (.8 - i * .06) * (1 + .25 * wild * Math.sin(t * 2 + i)); cx.fillStyle = `rgba(90,150,255,${((.16 - i * .014) * (.4 + .6 * calm)).toFixed(3)})`; cx.fillRect(cxp - w / 2 + Math.sin(t * 1.5 + i * .8) * amp, y, w, 2 * d); }
    if (lit.has('star')) { const sx = W * .18, sy = wy - 22 * d, tw = .7 + .3 * Math.sin(t * 1.3); glow(sx, sy, 18 * d, '182,255,92', .28 * tw); cx.strokeStyle = `rgba(216,255,176,${.6 * tw})`; cx.lineWidth = d; cx.beginPath(); cx.moveTo(sx - 9 * d, sy); cx.lineTo(sx + 9 * d, sy); cx.moveTo(sx, sy - 9 * d); cx.lineTo(sx, sy + 9 * d); cx.stroke(); cx.fillStyle = '#E9FFD6'; cx.beginPath(); cx.arc(sx, sy, 2 * d, 0, Math.PI * 2); cx.fill(); }
    if (lit.has('tally')) { cx.save(); cx.strokeStyle = 'rgba(170,215,255,.32)'; cx.lineWidth = 1.4 * d; for (let gI = 0; gI < 3; gI++) { const bx = W * .78 + gI * 24 * d, by = H * .2; for (let k = 0; k < 4; k++) { cx.beginPath(); cx.moveTo(bx + k * 4 * d, by); cx.lineTo(bx + k * 4 * d + d, by + 14 * d); cx.stroke(); } cx.beginPath(); cx.moveTo(bx - 3 * d, by + 11 * d); cx.lineTo(bx + 16 * d, by + 3 * d); cx.stroke(); } cx.restore(); }
    // Octo: one dark arm curling in from the edge, its suckers glowing green, the visor's light bars on the rock above it
    if (lit.has('octo')) { const ax = W + 10 * d, ay = H * .9; let lx = 0, ly = 0; cx.save(); cx.strokeStyle = '#1A0F33'; cx.lineCap = 'round';
      for (let i = 0; i < 26; i++) { const k = i / 25, x = ax - k * W * .38, y = ay - Math.sin(k * 3.2) * H * .09 + Math.sin(t * .8 + k * 4) * 8 * d; cx.lineWidth = Math.max(2, (24 - k * 19) * d); if (i) { cx.beginPath(); cx.moveTo(lx, ly); cx.lineTo(x, y); cx.stroke(); } if (i % 4 === 2) glow(x, y + 3 * d, 7 * d, '182,255,92', .5 + .3 * lvl); lx = x; ly = y; } cx.restore();
      const vx = W * .8, vy = wy - 26 * d; for (let i = 0; i < 8; i++) { const h = Math.max(2 * d, (3 + 6 * Math.abs(Math.sin(t * 3 + i))) * d * (.4 + lvl)); cx.fillStyle = ['#B6FF5C', '#FF3EA5', '#FFB23E'][i % 3]; cx.fillRect(vx + i * 5 * d, vy - h, 3 * d, h); } }
    if (!still || S.run) raf = requestAnimationFrame(draw);
  }
  function stop(done) {
    if (S.run) { const add = Math.min((performance.now() - S.run.t0) / 1000, S.run.total / 1000); const before = ghLit(sv.sec).has('octo'); sv.sec = Math.round(sv.sec + add); S.sec0 = sv.sec; save(); if (!before && ghLit(sv.sec).has('octo')) q('.ghsay').textContent = GH_OCTO.first; cancelAnimationFrame(S.run.raf); S.run = null; }
    S.ph = 'rest'; S.lvl = 0; q('.ghplay').hidden = true; q('.ghset').hidden = false; const tl = q('.ghtracks'); if (tl) { tl.hidden = false; tl.open = false; }
    if (done) q('.ghcue').textContent = '';
    if (done && !q('.ghsay').textContent) q('.ghsay').textContent = 'The water is still again.';
    cancelAnimationFrame(raf); raf = requestAnimationFrame(draw);
  }
  function go() {
    const B = GH_BREATH[S.kind], cyc = B.steps.reduce((a, s) => a + s[1], 0), total = (typeof window !== 'undefined' && window.MESS_CAVE_MS) || S.len * 60000, t1 = performance.now();
    q('.ghplay').hidden = false; q('.ghset').hidden = true; q('.ghsay').textContent = ''; const tl = q('.ghtracks'); if (tl) tl.hidden = true;
    S.run = { raf: 0, t0: t1, total }; if (!still) S.calm = 0; let lastCue = '';
    const frame = (now) => {
      if (!S.run) return; const el = now - t1; if (el >= total) { stop(true); return; }
      let x = el % cyc, i = 0; while (x >= B.steps[i][1]) { x -= B.steps[i][1]; i++; } const [ph, len, cue] = B.steps[i], k = x / len;
      S.ph = ph; S.guide = ph === 'in' ? (S.kind === 'double' ? .8 * k : k) : ph === 'top' ? .8 + .2 * k : 1 - k; if (!S.touched || still) S.lvl = still ? (ph === 'out' ? 0 : 1) : S.guide;
      if (cue !== lastCue) { lastCue = cue; q('.ghcue').textContent = cue; }
      const left = Math.ceil((total - el) / 1000); q('.ghleft').textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      S.run.raf = requestAnimationFrame(frame);
    };
    S.run.raf = requestAnimationFrame(frame); cancelAnimationFrame(raf); raf = requestAnimationFrame(draw);
  }
  m.addEventListener('pointerdown', (e) => { if (!S.run || e.target.closest('button,details,summary')) return; S.touched = true; S.hold = true; });
  const let_go = () => { S.hold = false; }; m.addEventListener('pointerup', let_go); m.addEventListener('pointercancel', let_go); m.addEventListener('pointerleave', let_go);
  m.addEventListener('click', (e) => { const b = e.target.closest('[data-gc]'); if (!b) return; const a = b.dataset.gc;
    if (a === 'shut') return ghCaveClose(); if (a === 'kind') { S.kind = b.dataset.v; pick('.ghopt', S.kind); } if (a === 'len') { S.len = +b.dataset.v; pick('.ghlen', S.len); }
    if (a === 'go') go(); if (a === 'stop') { q('.ghcue').textContent = ''; stop(false); } });
  const esc_ = (e) => { if (e.key === 'Escape') { e.preventDefault(); ghCaveClose(); } }; document.addEventListener('keydown', esc_, true);
  const rs = () => { size(); cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }; addEventListener('resize', rs);
  GH_CV = { m, stop, esc_, rs, S, still, end: () => cancelAnimationFrame(raf) };
  const shell = document.querySelector('#pharm'); if (shell) shell.setAttribute('inert', '');
  size(); raf = requestAnimationFrame(draw);
  setTimeout(() => { const f = q('.ghgo'); if (f) f.focus(); }, 30);
}
function ghCaveClose(quiet) { if (!GH_CV) return; GH_CV.stop(false); GH_CV.end(); removeEventListener('resize', GH_CV.rs); GH_CV.m.remove(); document.removeEventListener('keydown', GH_CV.esc_, true); GH_CV = null; const sh = document.querySelector('#pharm'); if (sh) sh.removeAttribute('inert'); if (!quiet) { const b = document.querySelector('[data-a="ghcave"]'); if (b) b.focus(); } }
if (typeof act === 'object') act.ghcave = () => ghCave();
