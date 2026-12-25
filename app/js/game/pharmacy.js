// Mess · game/pharmacy.js · The Pharmacy room and its first level, Sums rush (psa-plan Part 3, speed track S1).
// Loaded only when the room is opened (practice.js gameLoad), with feel.js and scenes.js.
// - One verb: TYPE the answer, then stamp the slip. Eight sums a shift, one of each kind, fresh numbers every time.
// - Every sum is about a made-up "Drug X": it is maths only and says nothing about a real medicine. The answers are worked
//   out by the code that makes the question, and tests/pharmacy.test.js works each one out again from the question's words.
// - A miss is never a punishment: the slip goes back through the hatch and comes round once more at the end. A second miss
//   shows the working. No score, streak, rank or lives. Busy puts a clock on the whole shift; what is left waits.
// - The result shows time and marks as two separate things: a stamp for each sum, and a bar for how long each took.
// - The buddy is on the counter and on the result screen, with personality lines only. It never reacts to an answer.
//   A finished shift is counted (db.game.pharm.shifts) for friendship later; right answers are not.
// - What comes up adapts to the student (SUMS.plan): a kind that came back gets a second sum next shift, and a kind got
//   right first time twice running rests for a shift. The room says so before the shift starts. Nothing is hidden for good.
// - Juice (stamp, freeze, shake, flecks, the pile) is on the student's action and the result, never on the question's words.
// - The calculator and every other tool in Mess can be opened from the level (the real exam allows a calculator). The result
//   says which sums had a tool open, so speed with and without one can be told apart.
// - Sounds are off until the note button is pressed (db.game.sound). "Reduce motion" turns every move into a cut.
// - Only what works is shown: the room lists Sums rush and nothing else until another level exists.

// ---------- the rules (no drawing in here)
const SUMS = (() => {
  const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const pick = (r, xs) => xs[Math.floor(r() * xs.length)], nice = (n) => String(Math.round(n * 1000) / 1000);
  // Each maker returns { ask, unit, answer, steps }. Numbers are picked so the answer is tidy.
  // Exam level: after one warm-up, each sum takes two or three steps (a unit change, a strength, a rate), the kind a
  // prescribing exam's calculation section asks, and worth a calculator.
  const MAKE = {
    dose: (r) => { const d = pick(r, [0.5, 1.5, 2, 5, 15]), w = pick(r, [50, 60, 70, 80, 90]); return { ask: `Drug X is given at ${d} mg/kg. The patient weighs ${w} kg. What is the dose?`, unit: 'mg', answer: d * w, steps: `${d} mg/kg × ${w} kg = ${nice(d * w)} mg` }; },
    units: (r) => { const m = pick(r, [0.25, 0.5, 0.75, 1]), t = pick(r, [125, 250]); return { ask: `The dose of Drug X is ${m} mg. Each tablet is ${t} micrograms. How many tablets?`, unit: 'tablets', answer: m * 1000 / t, steps: `${m} mg = ${nice(m * 1000)} micrograms. ${nice(m * 1000)} ÷ ${t} = ${nice(m * 1000 / t)} tablets` }; },
    divided: (r) => { const per = pick(r, [5, 10, 15, 20]), n = pick(r, [2, 3, 4]), w = pick(r, [12, 16, 20, 24]), d = per * n; return { ask: `Drug X is given at ${d} mg/kg/day in ${n} divided doses. The child weighs ${w} kg. How many mg is each dose?`, unit: 'mg', answer: per * w, steps: `${d} mg/kg/day × ${w} kg = ${d * w} mg/day. ${d * w} ÷ ${n} = ${per * w} mg` }; },
    liquid: (r) => { const s = pick(r, [50, 100, 125, 250]), k = pick(r, [2.5, 7.5, 10, 15]), dose = s * k / 5; return { ask: `You need ${nice(dose)} mg of Drug X. The liquid is ${s} mg in 5 mL. How many mL is that?`, unit: 'mL', answer: k, steps: `${nice(dose)} mg ÷ ${s} mg × 5 mL = ${k} mL` }; },
    supply: (r) => { const a = pick(r, [20, 40, 60]), d1 = pick(r, [3, 5, 7]), d2 = pick(r, [3, 5, 7]), t = pick(r, [5, 10]), mg = a * d1 + a / 2 * d2; return { ask: `Drug X ${a} mg once a day for ${d1} days, then ${a / 2} mg once a day for ${d2} days. Tablets are ${t} mg. How many tablets altogether?`, unit: 'tablets', answer: mg / t, steps: `${a} × ${d1} = ${a * d1} mg. ${a / 2} × ${d2} = ${a / 2 * d2} mg. ${mg} mg ÷ ${t} mg = ${mg / t} tablets` }; },
    strength: (r) => {
      if (r() < .5) { const p = pick(r, [0.5, 1, 2, 5]), v = pick(r, [2, 4, 5, 10]), mg = p * 10 * v; return { ask: `Drug X is a ${p}% w/v solution. How many mL contain ${nice(mg)} mg?`, unit: 'mL', answer: v, steps: `${p}% w/v = ${nice(p * 10)} mg/mL. ${nice(mg)} mg ÷ ${nice(p * 10)} mg/mL = ${v} mL` }; }
      const c = pick(r, [['1,000', 1], ['10,000', 0.1]]), v = pick(r, [0.5, 1, 3, 5, 10]), mg = nice(c[1] * v); return { ask: `Drug X is a 1 in ${c[0]} solution. How many mL contain ${mg} mg?`, unit: 'mL', answer: v, steps: `1 in ${c[0]} is 1 g in ${c[0]} mL = ${c[1]} mg/mL. ${mg} mg ÷ ${c[1]} mg/mL = ${v} mL` };
    },
    infusion: (r) => { const b = pick(r, [[500, 250], [250, 250], [500, 500], [1000, 500]]), d = pick(r, [1, 2, 4]), w = pick(r, [50, 60, 70, 80]), c = b[0] / b[1]; return { ask: `Drug X: ${b[0]} mg in a ${b[1]} mL bag. The dose is ${d} mg/kg/hour and the patient weighs ${w} kg. What rate do you set?`, unit: 'mL/hour', answer: d * w / c, steps: `${b[0]} mg ÷ ${b[1]} mL = ${c} mg/mL. ${d} mg/kg/hour × ${w} kg = ${d * w} mg/hour. ${d * w} ÷ ${c} = ${nice(d * w / c)} mL/hour` }; },
    microrate: (r) => { const m = pick(r, [2, 5, 10]), w = pick(r, [50, 60, 80, 100]), y = pick(r, [[50, 50], [100, 50]]), c = y[0] / y[1], mgh = Math.round(m * w * 60) / 1000, a = Math.round(mgh / c * 1000) / 1000; return { ask: `Drug X runs at ${m} micrograms/kg/min. The patient weighs ${w} kg. The syringe has ${y[0]} mg in ${y[1]} mL. What rate do you set?`, unit: 'mL/hour', answer: a, steps: `${m} × ${w} = ${m * w} micrograms/min. × 60 = ${m * w * 60} micrograms/hour = ${nice(mgh)} mg/hour. ${nice(mgh)} ÷ ${c} mg/mL = ${nice(a)} mL/hour` }; }
  };
  // One idea first, then built on, then a twist, then the hardest to finish on.
  const ORDER = ['dose', 'units', 'divided', 'liquid', 'supply', 'strength', 'infusion', 'microrate'];
  const LABEL = { dose: 'Dose by weight', units: 'Units', divided: 'Divided doses', liquid: 'Liquid dose', supply: 'Total supply', strength: 'Strengths', infusion: 'Infusion rate', microrate: 'Syringe rate' };
  // Forgiving on how it is typed (spaces, commas, a trailing dot or zeros); strict on the value.
  const parse = (s) => { s = String(s).replace(/[\s,]/g, ''); if (!/^\d*\.?\d*$/.test(s) || !/\d/.test(s)) return null; return parseFloat(s); };
  const same = (a, b) => a !== null && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
  // What comes up next shift, from the student's own record (the agreed rule: own misses first, right twice rests).
  // hist: { kind: ['first' | 'second' | 'shown' | 'rest', ...] }, newest last. A kind got right first time on its last two
  // shifts rests for one shift; its place goes to a second, different sum of a kind that last came back or was worked
  // through. Never more rests than there are weak kinds, two at most, and the two sums of one kind are kept apart
  // (mixing kinds beats doing the same kind in a row). Returns { order, more, rest }.
  const plan = (hist) => {
    const h = (k) => (hist && hist[k]) || [], weak = ORDER.filter(k => ['second', 'shown'].includes(h(k).slice(-1)[0])).slice(0, 2);
    const rest = ORDER.filter(k => h(k).length >= 2 && h(k).slice(-2).every(x => x === 'first')).slice(0, weak.length), more = weak.slice(0, rest.length);
    const order = ORDER.filter(k => !rest.includes(k)); more.forEach(k => order.splice(Math.min(order.length, order.indexOf(k) + 3), 0, k));
    return { order, more, rest };
  };
  class Round {
    constructor(o) {
      const r = rng(o.seed || 1); this.on = o.on || (() => {}); this.mode = o.mode === 'busy' ? 'busy' : 'calm'; this.clock = this.mode === 'busy' ? 360000 : 0; // Busy: six minutes for the shift, 45 seconds a sum
      this.t = 0; this.q = (o.order || ORDER).map((k, i) => Object.assign(MAKE[k](r), { kind: k, label: LABEL[k], id: i + 1, tries: 0, ms: 0, result: '' }));
      this.queue = this.q.slice(); this.done = []; this.typed = ''; this.phase = 'ask'; this.cur = this.queue.shift(); // phase: ask | told | over
    }
    key(k) {
      if (this.phase !== 'ask') return;
      if (k === 'back') { if (!this.typed) return this.on('empty'); this.typed = this.typed.slice(0, -1); } // Delete with nothing typed nudges, so no key is ever dead
      else if (k === '.') { if (!this.typed.includes('.') && this.typed.length < 7) this.typed += this.typed ? '.' : '0.'; }
      else if (/^\d$/.test(k) && this.typed.length < 7) this.typed += k;
      this.on('type');
    }
    check() {
      if (this.phase !== 'ask') return; const v = parse(this.typed); if (v === null) return this.on('empty');
      const c = this.cur; c.tries++; this.phase = 'told';
      if (same(v, c.answer)) { c.result = c.tries === 1 ? 'first' : 'second'; this.done.push(c); this.on('right', c); }
      else if (c.tries === 1) { this.queue.push(c); this.on('back', c); }   // a miss comes back once, later
      else { c.result = 'shown'; this.done.push(c); this.on('shown', c); }   // second miss: the working is shown, and it is done
    }
    next() { if (this.phase !== 'told') return; this.typed = ''; this.cur = this.queue.shift() || null; if (!this.cur) return this.finish(); this.phase = 'ask'; this.on('ask', this.cur); }
    finish() { if (this.phase === 'over') return; this.phase = 'over'; this.cur = null; this.on('over'); }
    quit() { this.left = true; this.finish(); }
    tick(ms) { if (this.phase === 'over') return; this.t += ms; if (this.phase === 'ask' && this.cur) this.cur.ms += ms; if (this.clock && this.t >= this.clock) { this.timeUp = true; this.finish(); } }
    summary() {
      const n = (k) => this.q.filter(x => x.result === k).length, first = n('first'), second = n('second'), shown = n('shown');
      return { total: this.q.length, first, second, shown, left: this.q.length - first - second - shown, ms: this.t, timeUp: !!this.timeUp, quit: !!this.left, rows: this.q.map(x => ({ kind: x.kind, label: x.label, ms: x.ms, result: x.result || 'left', steps: x.steps, tool: !!x.tool })) };
    }
  }
  return { Round, MAKE, ORDER, LABEL, parse, same, rng, plan };
})();

// ---------- colours and sprites: the student's theme, pixel data, nothing drawn by a tool
const GW = 390, GH = 280, SLIP = { x: 34, y: 30, w: 322, h: 172 }, PILE = { x: 24, y: 264 };
function gCols() {
  const cs = getComputedStyle(document.documentElement), v = (n, d) => cs.getPropertyValue(n).trim() || d;
  const rgb = (s) => { const m = /^#([0-9a-f]{3,8})$/i.exec(s); if (m) { const h = m[1].length < 6 ? [...m[1]].map(x => x + x).join('') : m[1]; return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); } const n = (s.match(/[\d.]+/g) || []).map(Number); return n.length >= 3 ? n.slice(0, 3) : [18, 38, 79]; };
  const acc = rgb(v('--acc', '#12264F')), lum = (acc[0] * 299 + acc[1] * 587 + acc[2] * 114) / 1000, base = lum > 150 ? acc.map(x => x * .32) : acc; // a pale accent still gets a dark room
  const mix = (a, b, t) => 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(',') + ')', W = [255, 255, 255], K = [0, 0, 0];
  return { wall: mix(base, W, 0), wall2: mix(base, K, .24), shelf: mix(base, W, .14), counter: mix(base, W, .2), top: mix(base, W, .36), pale: mix(base, W, .6), paper: '#FFF9E8', edge: '#E7DCBE', ink: '#0E1B33', ok: '#1E7F5C', gold: '#E0A100', soft: v('--soft', '#FFF27A'), pink: '#E8577A' };
}
let PH_IMG = null;
function phFace() { // the pharmacist beside the speech: the same painting, close up, in a round of lamplight
  if (!PH_IMG) { const cv = document.createElement('canvas'), c = (cv.width = cv.height = 210, cv.getContext('2d')); ghPaint(c, ghEll(105, 105, 98, 98, 40), '#F6CF93', { rough: 2, seed: 470 }); c.save(); c.beginPath(); c.arc(105, 105, 97, 0, 7); c.clip(); phWho(c, -10, 8, 3.3); c.restore(); PH_IMG = cv.toDataURL(); }
  return PH_IMG;
}
const phPet = () => typeof petOn === 'function' && petOn() && db.pet && PETS[db.pet.kind] ? db.pet.kind : '';
function phPetImg() { const k = phPet(); if (!k) return null; const im = new Image(); im.src = petArt(k, 'idle', typeof petAcc === 'function' ? petAcc() : ''); return im; }
const phStill = () => (typeof petStill === 'function' && petStill()) || matchMedia('(prefers-reduced-motion: reduce)').matches;
const phData = () => { if (!db.game || typeof db.game !== 'object') db.game = {}; const g = db.game; if (!g.seen || typeof g.seen !== 'object') g.seen = {}; if (!g.pharm || typeof g.pharm !== 'object') g.pharm = { shifts: 0, last: [] }; return g; };
function phBottles(c, C, x, y, j, few) { c.fillStyle = C.shelf; c.fillRect(x, y, 76, 4); for (let i = 0; i < 5; i++) { if (few && (i + j) % 3) continue; const h = 14 + ((i * 7 + j * 5) % 4) * 4, bx = x + 5 + i * 14; c.fillStyle = [C.top, C.soft, C.pink, C.pale, C.gold][(i + j) % 5]; c.fillRect(bx, y - h, 9, h); c.fillStyle = C.wall2; c.fillRect(bx + 2, y - h - 3, 5, 3); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(bx + 1, y - h + 5, 7, 5); } }
function phSlip(c, C, x, y, rot, kind, pop) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(pop || 1, pop || 1); c.fillStyle = C.edge; c.fillRect(-26, -7, 52, 15); c.fillStyle = C.paper; c.fillRect(-26, -8, 52, 14); c.fillStyle = kind === 'shown' ? C.gold : C.ok; c.fillRect(12, -5, 9, 8); c.fillStyle = '#C9C2AC'; c.fillRect(-21, -4, 26, 2); c.fillRect(-21, 0, 18, 2); c.restore(); }

// The opening's stage (390 × 190): the hatch from the boardwalk, painted with golden.js's kit so it is the same place as the
// picture on the room page. The wall, sea and sky are painted once and kept; the shutter, slips, pharmacist and buddy go on top.
// o: { open 0..1 (the shutter), tilt, pins, pet (an Image), bob, sea (seconds, 0 = still), fix (finished shifts: what has been repaired, see restore.js) }
const PH_H = 190, PH_HATCH = [128, 52, 134, 84]; // x, y, w, h of the opening
let PH_BG = null;
const phBox = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// ---------- the old wood, rope and glass it is all made of
// A board: its own tone, long wavering grain, a knot or two the grain bends round, darker ends. o: { up: grain runs upwards, grain, knots, ragged }
function phPlank(c, x, y, w, h, col, seed, o = {}) {
  const r = ghRng(seed * 13 + 3), L = o.up ? h : w, D = o.up ? w : h, rag = o.ragged || 0, dark = ghMix(col, '#2E1E28', .5), pale = ghMix(col, '#FFEBCB', .5);
  c.save(); c.translate(x, y); if (o.up) c.transform(0, 1, 1, 0, 0, 0); // draw every board lying down
  const end = (a, s) => rag ? [[a, 0], [a + s * rag * r(), D * .3], [a - s * rag * .5 * r(), D * .55], [a + s * rag * r(), D * .8], [a, D]] : [[a, 0], [a, D]];
  ghPaint(c, [...end(0, 1).reverse(), ...end(L, -1)], col, { rough: .35, seed }); c.beginPath(); c.rect(.4, .4, L - .8, D - .8); c.clip();
  const kn = Array.from({ length: o.knots || 0 }, () => [L * (.08 + r() * .84), D * (.3 + r() * .4), 1.1 + r() * Math.min(1.4, D * .12)]);
  for (let i = 0; i < (o.grain || 4); i++) { const y0 = D * (i + .3 + r() * .5) / (o.grain || 4); let gx = r() * 14;
    while (gx < L) { const len = 16 + r() * 50, e = Math.min(L, gx + len); c.beginPath(); for (let u = gx; u <= e; u += 2.5) { let yy = y0 + Math.sin(u * .06 + i * 2 + seed) * .45; kn.forEach(([kx, ky, kr]) => { const d = Math.abs(u - kx); if (d < 9) yy += (y0 < ky ? -1 : 1) * kr * 1.1 * (1 - d / 9) ** 2; }); if (u === gx) c.moveTo(u, yy); else c.lineTo(u, yy); }
      c.strokeStyle = r() < .72 ? dark : pale; c.globalAlpha = .22 + r() * .3; c.lineWidth = .3 + r() * .4; c.stroke(); gx = e + 3 + r() * 16; } }
  kn.forEach(([kx, ky, kr]) => { c.globalAlpha = .7; c.fillStyle = dark; c.beginPath(); c.ellipse(kx, ky, kr * 1.3, kr * .8, 0, 0, 7); c.fill(); c.globalAlpha = .35; c.strokeStyle = dark; c.lineWidth = .4; c.beginPath(); c.ellipse(kx, ky, kr * 2.2, kr * 1.4, 0, 0, 7); c.stroke(); });
  c.globalAlpha = .35; c.fillStyle = pale; c.fillRect(0, .3, L, .5); c.globalAlpha = .3; c.fillStyle = dark; c.fillRect(0, D - 1.1, L, .9); c.restore();
}
function phRope(c, pts, w = 1.2) { // two strands: a pale line with dark ticks across it
  c.save(); c.lineCap = c.lineJoin = 'round'; const line = () => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); }; line(); c.strokeStyle = '#6E5140'; c.lineWidth = w + .7; c.stroke(); line(); c.strokeStyle = '#D8BC92'; c.lineWidth = w; c.stroke(); c.setLineDash([.5, 1.5]); c.lineCap = 'butt'; line(); c.strokeStyle = 'rgba(94,64,48,.7)'; c.lineWidth = w; c.stroke(); c.restore();
}
// A jar on the shelf at (x, y): five shapes, in amber, sea green, blue, clear glass or stoneware, corked, with a brown paper label.
function phJar(c, x, y, shape, glass, dim, seed) {
  const [w, h, neck] = [[7.6, 13, 3], [6, 17, 2.4], [9, 10.5, 5.4], [7, 15, 4.4], [8.4, 12, 3.4]][shape], n = '#2B2438', col = ghMix(['#B26A2C', '#5C8A72', '#54708F', '#CDBB98', '#A98D74'][glass], n, dim), sh = shape === 4 ? .62 : .78;
  ghPaint(c, [[x - w / 2, y], [x - w / 2, y - h * sh], [x - neck / 2, y - h], [x + neck / 2, y - h], [x + w / 2, y - h * sh], [x + w / 2, y]], col, { rough: .22, seed, a: glass === 4 ? 1 : .92 });
  c.fillStyle = ghMix('#C79C6C', n, dim); c.fillRect(x - neck / 2 + .3, y - h - 2.3, neck - .6, 2.6); c.fillStyle = 'rgba(60,34,30,.3)'; c.fillRect(x - neck / 2 + .3, y - h - .2, neck - .6, .5);
  if (glass < 4) { c.fillStyle = 'rgba(40,20,30,.2)'; c.fillRect(x - w / 2 + .5, y - h * .34, w - 1, h * .34); } // what is in it
  c.fillStyle = ghMix('#E9D3A8', n, dim * .9); c.fillRect(x - w / 2 + .9, y - h * .56, w - 1.8, 3.6); c.fillStyle = 'rgba(90,60,46,.55)'; c.fillRect(x - w / 2 + 1.7, y - h * .56 + 1, w - 3.4, .5); c.fillRect(x - w / 2 + 1.7, y - h * .56 + 2.1, w - 4.4, .5);
  c.fillStyle = 'rgba(255,246,222,' + (dim ? .14 : .5) + ')'; c.fillRect(x - w / 2 + .9, y - h * sh + .6, .8, h * .5);
}
function phHerbs(c, x, y, k, dim) { // a bunch tied with string, heads down
  const r = ghRng(520 + k), n = '#2B2438', leaf = ghMix(['#7E8A5C', '#8A8A66', '#6F8460'][k], n, dim), head = ghMix(['#8C78A8', '#C9A35C', '#9A84B0'][k], n, dim); c.save(); c.lineCap = 'round';
  for (let i = 0; i < 11; i++) { const a = (i - 5) * .1 + (r() - .5) * .08, l = 13 + r() * 5, ex = x + Math.sin(a) * l, ey = y + Math.cos(a) * l; c.strokeStyle = leaf; c.lineWidth = .7; c.beginPath(); c.moveTo(x, y - 3); c.lineTo(x, y); c.lineTo(ex, ey); c.stroke(); c.fillStyle = head; for (let q = 0; q < 4; q++) { c.beginPath(); c.ellipse(ex - Math.sin(a) * q * 1.5 + (q % 2 ? .5 : -.5), ey - Math.cos(a) * q * 1.5, .95, .8, 0, 0, 7); c.fill(); } }
  c.fillStyle = '#D8BC92'; c.fillRect(x - 1.6, y - 1.4, 3.2, 1.5); c.restore();
}
function phNet(c, r) { // hung from two nails, sagging, with three glass floats
  c.save(); c.beginPath(); c.moveTo(264, 60); c.quadraticCurveTo(282, 70, 298, 56); c.lineTo(297, 112); c.quadraticCurveTo(286, 134, 274, 118); c.quadraticCurveTo(264, 96, 264, 60); c.clip(); c.strokeStyle = 'rgba(92,70,58,.6)'; c.lineWidth = .5;
  for (let i = -6; i < 16; i++) { c.beginPath(); c.moveTo(254 + i * 5, 50); c.quadraticCurveTo(270 + i * 4.6, 94, 262 + i * 5 + 26, 136); c.stroke(); c.beginPath(); c.moveTo(310 - i * 5, 50); c.quadraticCurveTo(294 - i * 4.6, 94, 302 - i * 5 - 26, 136); c.stroke(); } c.restore();
  phRope(c, [[264, 60], [272, 64], [282, 65], [291, 62], [298, 56]], .9); [[276, 113, 4.4, '#6FA08E'], [286, 119, 5, '#7E9DB0'], [293, 109, 3.6, '#B98A4E']].forEach(([x, y, q, col], i) => { ghPaint(c, ghEll(x, y, q, q, 20), col, { rough: .15, seed: 540 + i, a: .92 }); c.fillStyle = 'rgba(255,250,230,.7)'; c.beginPath(); c.ellipse(x + q * .35, y - q * .4, q * .24, q * .16, .6, 0, 7); c.fill(); c.strokeStyle = 'rgba(92,70,58,.75)'; c.lineWidth = .45; c.beginPath(); c.ellipse(x, y, q, q * .35, .3, 0, 7); c.moveTo(x, y - q); c.lineTo(x, y + q); c.stroke(); });
}
function phPot(c, x, y) { // a crab pot: bent hoops, slats and netting
  ghPaint(c, ghEll(x, y, 16, 2.8, 18), 'rgba(50,34,48,.3)', { rough: .4, edge: false, seed: 550 }); c.save(); c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x - 14, y - 9); c.quadraticCurveTo(x - 13, y - 18, x, y - 18); c.quadraticCurveTo(x + 13, y - 18, x + 14, y - 9); c.lineTo(x + 14, y); c.closePath(); c.fillStyle = 'rgba(60,42,48,.5)'; c.fill(); c.clip(); c.strokeStyle = 'rgba(216,188,146,.75)'; c.lineWidth = .45; for (let i = -8; i < 9; i++) { c.beginPath(); c.moveTo(x + i * 4, y); c.lineTo(x + i * 4 + 18, y - 20); c.moveTo(x + i * 4, y); c.lineTo(x + i * 4 - 18, y - 20); c.stroke(); } c.restore();
  c.save(); c.strokeStyle = '#7A5A46'; c.lineWidth = 1.8; [-14, 0, 14].forEach((d, i) => { if (i === 1) return; c.beginPath(); c.moveTo(x + d, y); c.lineTo(x + d, y - 9); c.stroke(); }); c.beginPath(); c.moveTo(x - 14, y - 9); c.quadraticCurveTo(x - 13, y - 18, x, y - 18); c.quadraticCurveTo(x + 13, y - 18, x + 14, y - 9); c.stroke(); c.restore();
  phPlank(c, x - 15.5, y - 2.6, 31, 3, '#8C6B55', 551, { grain: 2 }); phPlank(c, x - 15, y - 10, 30, 2.2, '#9A7760', 552, { grain: 2 }); phRope(c, [[x + 9, y - 16], [x + 15, y - 13], [x + 19, y - 4], [x + 22, y]], 1);
}
function phStaves(c, x, y, top, foot, h, col, seed, rim) { // a pail or half barrel standing at (x, y)
  const n = 7; ghPaint(c, ghEll(x, y, foot + 4, 2.8, 18), 'rgba(50,34,48,.3)', { rough: .4, edge: false, seed }); for (let i = 0; i < n; i++) { const a = -1 + 2 * i / n, b = -1 + 2 * (i + 1) / n; ghPaint(c, [[x + a * top, y - h], [x + b * top, y - h], [x + b * foot, y], [x + a * foot, y]], ghMix(col, i > 3 ? '#FFE0B0' : '#4A3040', Math.abs(i - 3) * .07), { rough: .2, seed: seed + 1 + i }); }
  [.2, .74].forEach(t => { const w = top + (foot - top) * t; c.strokeStyle = '#5B5558'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(x - w, y - h * (1 - t)); c.quadraticCurveTo(x, y - h * (1 - t) + 1.4, x + w, y - h * (1 - t)); c.stroke(); c.strokeStyle = 'rgba(200,120,80,.5)'; c.lineWidth = .5; c.stroke(); }); ghPaint(c, ghEll(x, y - h, top, 2.4, 20), rim, { rough: .2, seed: seed + 12 });
}
const phPail = (c, x, y) => { phStaves(c, x, y, 10, 7.6, 16, '#94705A', 380, '#5C7C8A'); phRope(c, [[x - 10, y - 16], [x - 6, y - 23], [x, y - 25.4], [x + 6, y - 23], [x + 10, y - 16]], 1); };
function phTub(c, x, y) { // lavender and sea pinks
  const r = ghRng(560); phStaves(c, x, y, 16, 13, 20, '#8A644C', 390, '#4B3A34'); c.save(); c.lineCap = 'round';
  for (let i = 0; i < 34; i++) { const a = (r() - .5) * 1.7, l = 17 + r() * 21 * (1 - Math.abs(a) * .35), bx = x + (r() - .5) * 20, ex = bx + Math.sin(a) * l * .8, ey = y - 20 - Math.cos(a) * l; c.strokeStyle = ['#71875A', '#8A9A6A', '#5F7A58'][i % 3]; c.lineWidth = .8; c.beginPath(); c.moveTo(bx, y - 20); c.quadraticCurveTo(bx + Math.sin(a) * l * .2, y - 20 - l * .6, ex, ey); c.stroke();
    if (i % 4 === 3) { c.fillStyle = '#DE8D93'; c.beginPath(); c.arc(ex, ey, 2, 0, 7); c.fill(); c.fillStyle = 'rgba(255,238,226,.6)'; c.fillRect(ex, ey - 1, .8, .8); } else for (let q = 0; q < 5; q++) { c.fillStyle = q % 2 ? '#8D79B2' : '#A893C6'; c.beginPath(); c.ellipse(ex - Math.sin(a) * q * 1.6 + (q % 2 ? .6 : -.6), ey + q * 1.6, 1.15, .95, 0, 0, 7); c.fill(); } }
  c.restore();
}
function phLantern(c, lit) { // a ship's lantern on an iron bracket
  c.save(); c.strokeStyle = '#3F3640'; c.lineCap = 'round'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(106, 50); c.lineTo(106, 60); c.moveTo(106, 52); c.quadraticCurveTo(112, 50, 113.5, 54); c.stroke(); c.lineWidth = .7; c.beginPath(); c.arc(113.5, 57.4, 3, Math.PI, 0); c.stroke();
  ghPaint(c, [[109.6, 60.6], [111.6, 57.4], [115.4, 57.4], [117.4, 60.6]], '#4E4650', { rough: .1, seed: 580 }); ghPaint(c, [[109.4, 61], [117.6, 61], [118.6, 66], [117, 71], [110, 71], [108.4, 66]], lit ? '#FFD27A' : '#716A7E', { rough: .1, seed: 581 }); if (lit) { c.fillStyle = '#FFF6D8'; c.beginPath(); c.ellipse(113.5, 67, 1.3, 2.8, 0, 0, 7); c.fill(); }
  c.lineWidth = .6; [110.4, 113.5, 116.6].forEach((x, i) => { c.beginPath(); c.moveTo(x, 61); c.quadraticCurveTo(x + (i - 1) * 1.6, 66, x, 71); c.stroke(); }); ghPaint(c, phBox(109, 71, 9, 2.6), '#4E4650', { rough: .1, seed: 582 }); c.restore();
}
function phBack(F) {
  const key = Object.keys(PH_FIXED).filter(k => F.has(k)).join(); if (PH_BG && PH_BG.key === key) return PH_BG.cv;
  const K = 3, cv = document.createElement('canvas'); cv.width = GW * K; cv.height = PH_H * K; const c = cv.getContext('2d'); c.setTransform(K, 0, 0, K, 0, 0);
  const P = ghPal(.55), [hx, hy, hw, hh] = PH_HATCH, SEA = 112, sx = 350, sy = 84, r = ghRng(77); let g;
  c.fillStyle = c.createPattern(ghPaper(), 'repeat'); c.fillRect(0, 0, GW, PH_H);
  // the sky and the low sun, off to the right
  g = c.createLinearGradient(0, 0, 0, SEA); g.addColorStop(0, P.skyT); g.addColorStop(.55, P.skyM); g.addColorStop(1, P.skyB); ghPaint(c, [[290, -4], [394, -4], [394, SEA + 1], [290, SEA + 1]], g, { edge: false, rough: 2, a: .95 });
  [[16, 9, P.skyT, .35], [38, 7, P.cloud, .5], [56, 5, P.cloudSh, .22], [70, 5, P.cloud, .4]].forEach(([y, h, col, a], i) => ghPaint(c, [[286, y], [320, y - h / 2], [360, y + 1], [396, y - h / 2], [396, y + h / 2], [350, y + h / 2 + 1], [300, y + h / 2]], ghRgba(col, a), { rough: 1.8, edge: false, seed: 210 + i }));
  g = c.createRadialGradient(sx, sy, 4, sx, sy, 80); g.addColorStop(0, ghRgba(P.sun, .95)); g.addColorStop(.3, ghRgba(P.sun, .4)); g.addColorStop(1, ghRgba(P.sun, 0)); c.fillStyle = g; c.fillRect(290, 0, 100, SEA);
  ghPaint(c, ghEll(sx, sy, 15, 15, 28), P.sun, { rough: .6, a: .95, edge: false });
  ghPaint(c, [[290, SEA], [300, 104], [318, 100], [334, 106], [346, SEA]], ghRgba(P.far, .85), { rough: 1.2, seed: 220 });
  // the sea, with the sun's path on it
  g = c.createLinearGradient(0, SEA, 0, 160); g.addColorStop(0, P.seaT); g.addColorStop(1, P.seaB); ghPaint(c, [[290, SEA], [394, SEA], [394, 166], [290, 166]], g, { rough: .8, edge: false, a: .97 });
  c.fillStyle = ghRgba('#FFF6E4', .7); c.fillRect(290, SEA - .4, 100, .9);
  for (let i = 0; i < 46; i++) { const d = r(), y = SEA + 2 + d * d * 42, w = 3 + r() * (9 - d * 4), x = sx - w / 2 + (r() - .5) * (8 + d * 44); c.fillStyle = ghRgba(i % 3 ? P.sun : '#FFF8E8', (.8 - d * .5).toFixed(2)); c.fillRect(x, y, w, .9 + (1 - d) * .7); }
  // the wall: old boards of uneven width, silvered by the salt, with most of their paint still on
  for (let y = -2, i = 0; y < 146; i++) {
    const bh = 9 + ((i * 7) % 5) * 1.3, old = ghMix(['#A98E78', '#9C8576', '#B39A80', '#A0897B'][i % 4], P.cloudSh, .12); phPlank(c, -6, y, 308, bh, old, 230 + i, { grain: 5, knots: 3 });
    for (let x = -6 - r() * 40; x < 302;) { const w = 34 + r() * 92, x2 = Math.min(302, x + w), t = Math.max(0, Math.min(1, x / 300)), j = () => (r() - .5) * 5, wear = y > 104 ? 3.2 : 1.1, lo = y + bh - .9 - r() * wear;
      ghPaint(c, [[x + j(), y + .7], [x2 + j(), y + .7], [x2 - 2 + j(), y + bh * .45], [x2 - 1 + j(), lo], [(x + x2) / 2 + 8, lo - r() * wear], [(x + x2) / 2 - 6, y + bh - 1], [x + 2 + j(), lo], [x + 3 + j(), y + bh * .5]], ghMix(ghMix('#D9CFC2', '#F6E3C4', t), P.cloudSh, .12 * (1 - t) + (i % 3) * .03), { rough: .9, edge: false, seed: 600 + i * 11 + Math.round(x), a: .94 });
      x = x2 + (r() < .45 ? 2 + r() * 7 : .8); }
    c.fillStyle = ghRgba(P.ink, .34); c.fillRect(-4, y + bh - .7, 306, .8); c.fillStyle = 'rgba(255,248,232,.3)'; c.fillRect(-4, y + .3, 306, .5);
    [r() * 90 + 6, 110 + r() * 14, 268 + r() * 26].forEach(x => { c.fillStyle = ghRgba('#7A4A3A', .5); c.fillRect(x, y + bh / 2, 1.1, 1.1); if (r() < .4) { c.fillStyle = ghRgba('#9A5A40', .2); c.fillRect(x + .2, y + bh / 2 + 1, .8, 3 + r() * 3); } }); // nails, a few with a rust run
    y += bh; }
  g = c.createLinearGradient(0, 0, 306, 0); g.addColorStop(0, ghRgba(P.cloudSh, .26)); g.addColorStop(.6, ghRgba(P.wallLit, 0)); g.addColorStop(1, ghRgba(P.sun, .24)); c.fillStyle = g; c.fillRect(0, 0, 303, 156);
  // a footing of beach stones
  ghPaint(c, phBox(-6, 139, 310, 18), '#6F6468', { rough: .8, edge: false, seed: 231 });
  [[141, 8], [148.5, 9]].forEach(([y, h], q) => { for (let x = -8 - q * 7, i = 0; x < 300; i++) { const w = 13 + r() * 15; ghPaint(c, ghEll(x + w / 2, y + h / 2 - .6, w / 2 - .5, h / 2 - .2, 13), ghMix(['#A79A95', '#B9A591', '#8F868C', '#C2AF9C', '#9E8F88'][Math.floor(r() * 5)], P.sun, x / 1500), { rough: .8, seed: 700 + i + q * 40 }); c.fillStyle = 'rgba(255,246,226,.25)'; c.fillRect(x + w * .3, y + .4, w * .35, .8); x += w; } });
  phPlank(c, 298, -4, 8, 164, '#A68468', 232, { up: true, grain: 4 });
  // the eave and its gutter: it drips into a pail until it is mended
  phPlank(c, -4, -4, 314, 8, '#7E5B4C', 233, { grain: 4 }); for (let x = -2; x < 308; x += 13) { c.fillStyle = ghRgba(P.ink, .4); c.fillRect(x, 3, 5, 2.4); }
  ghPaint(c, phBox(-4, 5, 312, 3.4), '#6E7672', { rough: .5, seed: 234 }); [40, 118, 214, 270].forEach((x, i) => ghPaint(c, phBox(x, 5, 9, 3.2), ghRgba('#A2603F', .5), { rough: .8, edge: false, seed: 236 + i })); ghPaint(c, phBox(-4, 9, 303, 6), ghRgba(P.ink, .2), { rough: .5, edge: false, seed: 235 });
  if (!F.has('leak')) ghPaint(c, [[281, 8], [291, 8], [290, 60], [287, 104], [284, 62]], ghRgba('#4F6169', .36), { rough: 1.4, edge: false, seed: 241 });
  // the board for slips: cork in a driftwood frame
  ghPaint(c, phBox(18, 45, 86, 58), ghRgba(P.ink, .26), { rough: .8, edge: false, seed: 242 }); ghPaint(c, phBox(18, 44, 80, 52), '#C99B6E', { rough: .5, seed: 238 });
  for (let i = 0; i < 90; i++) { c.fillStyle = i % 3 ? 'rgba(110,72,48,.35)' : 'rgba(255,232,196,.4)'; c.fillRect(20 + r() * 75, 46 + r() * 47, .5 + r(), .5 + r() * .8); }
  phPlank(c, 13, 40, 90, 5.4, '#8C6A54', 243, { grain: 3 }); phPlank(c, 12, 94.6, 91, 5.6, '#7F5F4C', 244, { grain: 3 }); phPlank(c, 14.5, 43, 5, 54, '#947159', 245, { up: true, grain: 3 }); phPlank(c, 96, 43, 5, 54, '#876650', 246, { up: true, grain: 3 });
  [[17, 42.6], [98.5, 42.6], [17, 97.2], [98.5, 97.2]].forEach(([x, y]) => { c.fillStyle = '#4B3A3E'; c.beginPath(); c.arc(x, y, .9, 0, 7); c.fill(); });
  // the name, painted by hand on one big plank hung from the eave; two letters have gone until it is mended
  c.save(); c.translate(195, 8); c.rotate(F.has('sign') ? 0 : .012); [-62, 62].forEach(x => phRope(c, [[x - 1, 0], [x, 9]])); phPlank(c, -76, 7, 152, 20, F.has('sign') ? '#8A6147' : '#8C7768', 250, { grain: 11, knots: 3, ragged: 2.6 });
  [-62, 62].forEach(x => { c.fillStyle = '#4B3A3E'; c.beginPath(); c.arc(x, 10, 1.3, 0, 7); c.fill(); });
  c.font = '700 12.5px Georgia,"Times New Roman",serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  [...'PHARMACY'].forEach((ch, i) => { const gone = !F.has('sign') && (i === 2 || i === 6); c.save(); c.translate((i - 3.5) * 15.4, 17.6 + [.5, -.4, .3, 0, -.5, .4, -.2, .3][i]); c.rotate([-.03, .02, .01, -.02, .03, -.01, .02, -.03][i]); c.globalAlpha = gone ? .12 : 1; c.fillStyle = 'rgba(40,24,32,.5)'; c.fillText(ch, .5, .7); c.fillStyle = '#FBEBCB'; c.fillText(ch, 0, 0); c.restore(); });
  c.strokeStyle = 'rgba(110,72,54,.55)'; c.lineWidth = .35; for (let i = 0; i < 26; i++) { const x = -58 + r() * 112, y = 12 + r() * 11; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3 + r() * 6, y + (r() - .5) * .4); c.stroke(); } c.restore(); // the grain shows through the paint
  // inside the hatch: dark, or lamplit, with its shelves of old glass
  g = c.createLinearGradient(0, hy, 0, hy + hh); if (F.has('light')) { g.addColorStop(0, '#EDBE79'); g.addColorStop(1, '#A56D47'); } else { g.addColorStop(0, '#4B4359'); g.addColorStop(1, '#332C42'); } ghPaint(c, phBox(hx, hy, hw, hh), g, { rough: .4, seed: 260 });
  for (let x = hx + 9; x < hx + hw; x += 12) { c.fillStyle = 'rgba(70,38,34,.26)'; c.fillRect(x, hy, .8, hh); }
  const dim = F.has('light') ? 0 : .5, night = '#2B2438';
  [hy + 29, hy + 55].forEach((y, row) => { phPlank(c, hx + 1, y, hw - 2, 3.4, ghMix('#7D563F', night, dim), 262 + row, { grain: 3 }); c.fillStyle = 'rgba(40,20,30,.28)'; c.fillRect(hx + 1, y + 3.4, hw - 2, 2.2);
    for (let i = 0; i < 11; i++) { if (!F.has('shelves') && (i + row) % 4) continue; phJar(c, hx + 9 + i * 11.6, y, (i * 3 + row * 2) % 5, (i * 2 + row) % 5, dim, 270 + i * 3 + row * 40); } });
  if (F.has('shelves')) [[hx + 13, 0], [hx + 27, 1], [hx + hw - 13, 2]].forEach(([x, i]) => phHerbs(c, x, hy + 10, i, dim)); // bunches hung up to dry
  // the frame, cut from ship's timber
  phPlank(c, hx - 8, hy + 3, 8, hh + 1, '#86624C', 330, { up: true, grain: 4, knots: 1 }); phPlank(c, hx + hw, hy + 3, 8, hh + 1, '#94705A', 331, { up: true, grain: 4, knots: 1 });
  // an old lifebuoy on its peg, with a fishing net and glass floats behind it
  phNet(c, r); c.fillStyle = ghRgba(P.ink, .2); c.beginPath(); c.arc(285, 80, 12.5, 0, 7); c.arc(285, 80, 7, 0, 7, true); c.fill();
  c.lineWidth = 5; for (let i = 0; i < 8; i++) { c.strokeStyle = i % 2 ? '#EBDCC4' : '#BC6257'; c.beginPath(); c.arc(283, 78, 9, i * Math.PI / 4, (i + 1) * Math.PI / 4 + .02); c.stroke(); } for (let i = 0; i < 26; i++) { const a = r() * 7, q = 7 + r() * 4; c.fillStyle = i % 2 ? 'rgba(120,80,60,.3)' : 'rgba(255,244,222,.4)'; c.fillRect(283 + Math.cos(a) * q, 78 + Math.sin(a) * q, 1.2, .7); }
  c.strokeStyle = ghRgba(P.ink, .45); c.lineWidth = .6; [6.4, 11.6].forEach(q => { c.beginPath(); c.arc(283, 78, q, 0, 7); c.stroke(); }); phRope(c, [[273, 72], [278, 65], [283, 64], [288, 65], [293, 72]], 1.1);
  // the boardwalk: worn planks with gaps between them, and the sun coming along it
  ghPaint(c, [[-4, 154], [394, 154], [394, 194], [-4, 194]], '#54424A', { rough: .6, edge: false, seed: 340 });
  for (let i = 0; i < 21; i++) { const x = -90 + i * 28, a = (u) => 195 + (u - 195) * .82, b = (u) => u * 1.14 - 27, x2 = x + 27; if (a(x2) < -6 || a(x) > 396) continue; ghPaint(c, [[a(x), 155], [a(x2), 155], [b(x2), 191], [b(x), 191]], ghMix(['#A98468', '#97765F', '#B08C6E', '#8E7060', '#A27C62'][(i * 3) % 5], P.wallLit, Math.max(0, x / 1500)), { rough: .4, seed: 345 + i });
    for (let k = 0; k < 5; k++) { const u = x + 3 + r() * 21, t0 = r() * .5, t1 = t0 + .25 + r() * .3, at = (t) => [a(u) + (b(u) - a(u)) * t, 155 + 36 * t], [p0, q0] = at(t0), [p1, q1] = at(Math.min(1, t1)); c.strokeStyle = k % 4 ? 'rgba(70,42,40,.2)' : 'rgba(255,238,208,.13)'; c.lineWidth = .4; c.beginPath(); c.moveTo(p0, q0); c.quadraticCurveTo((p0 + p1) / 2 + .8, (q0 + q1) / 2, p1, q1); c.stroke(); }
    c.fillStyle = 'rgba(60,40,44,.55)'; c.fillRect(a(x + 5), 157.6, .9, .7); c.fillRect(a(x2 - 5), 157.6, .9, .7); }
  ghPaint(c, phBox(-4, 153, 310, 7), ghRgba(P.ink, .3), { rough: .8, edge: false, seed: 365 });
  ghPaint(c, [[310, 156], [394, 156], [394, 170], [250, 190], [150, 190]], ghRgba(P.sun, .24), { rough: 2, edge: false, seed: 366 });
  // mooring posts and rope, and a crab pot
  [[312, 0], [346, 1.4], [379, -.8]].forEach(([x, lean], i) => { c.save(); c.translate(x + 3, 158); c.rotate(lean * .02); phPlank(c, -3.4, -31, 6.8, 31, ['#8A6A56', '#7D604F', '#937360'][i], 370 + i, { up: true, grain: 4 }); ghPaint(c, ghEll(0, -31, 3.5, 1.3, 14), '#B99A7D', { rough: .3, seed: 374 + i }); c.restore(); phRope(c, [[x - .6, 133], [x + 6.6, 134]], 1.3); phRope(c, [[x - .6, 135], [x + 6.6, 136]], 1.3); });
  [[304, 312], [318, 346], [352, 379], [385, 396]].forEach(([a, b]) => phRope(c, Array.from({ length: 9 }, (x, i) => { const t = i / 8; return [a + (b - a) * t, 134 + (b - a) * .2 * 4 * t * (1 - t)]; }), 1.3));
  phPot(c, 336, 170);
  if (!F.has('leak')) phPail(c, 287, 164);
  // what grows by the door, in half a barrel
  if (F.has('plant')) phTub(c, 26, 178);
  PH_BG = { key, cv }; return cv;
}
const PH_FIXED = { shelves: 1, light: 1, leak: 1, sign: 1, plant: 1 };
// The pharmacist, head and shoulders in a w × h box: white coat, green tunic, hair up, lamplight on the glasses (so no eyes to draw).
function phWho(c, x, y, k) {
  c.save(); c.translate(x, y); c.scale(k, k); const skin = '#C98F6B', hair = '#3E2A33', coat = '#F6EFE4';
  ghPaint(c, [[6, 70], [9, 52], [21, 45], [47, 45], [60, 52], [64, 70]], coat, { rough: .4, seed: 401 }); ghPaint(c, [[25, 45], [43, 45], [38, 62], [34, 70], [30, 62]], '#3F8C78', { rough: .3, seed: 402 }); ghPaint(c, [[9, 52], [18, 47], [16, 70], [6, 70]], 'rgba(120,96,130,.28)', { rough: .3, edge: false, seed: 403 });
  ghInk(c, [[25, 45], [31, 60], [34, 70]]); ghInk(c, [[43, 45], [37, 60], [34, 70]]);
  ghPaint(c, [[29, 38], [39, 38], [41, 47], [34, 51], [27, 47]], ghMix(skin, '#5A3344', .25), { rough: .2, seed: 404 });
  ghPaint(c, ghEll(38, 8, 7.4, 6.4, 18), hair, { rough: .5, seed: 405 }); ghPaint(c, ghEll(34, 21, 14, 14, 24), hair, { rough: .5, seed: 406 });
  ghPaint(c, [[23, 20], [27, 15], [40, 14], [46, 20], [46, 30], [42, 38], [35, 42], [28, 38], [23, 30]], skin, { rough: .3, seed: 407 }); ghPaint(c, [[23, 20], [27, 16], [28, 38], [23, 30]], 'rgba(90,51,68,.28)', { rough: .3, edge: false, seed: 408 });
  ghPaint(c, [[21, 23], [24, 12], [35, 8], [47, 13], [48, 23], [43, 17], [33, 17]], hair, { rough: .4, seed: 409 });
  [[29.4, 26], [40.4, 26]].forEach(([gx, gy], i) => { ghPaint(c, ghEll(gx, gy, 4.6, 4, 18), '#FFE7B4', { rough: .15, seed: 410 + i }); c.strokeStyle = '#3A2740'; c.lineWidth = 1; c.beginPath(); c.ellipse(gx, gy, 4.7, 4.1, 0, 0, 7); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = .9; c.beginPath(); c.moveTo(gx - 2, gy + 1.4); c.lineTo(gx + 1, gy - 2); c.stroke(); });
  c.strokeStyle = '#3A2740'; c.lineWidth = .9; c.beginPath(); c.moveTo(34, 25.6); c.lineTo(35.8, 25.6); c.stroke(); c.strokeStyle = 'rgba(90,40,50,.75)'; c.lineCap = 'round'; c.beginPath(); c.moveTo(35.4, 28); c.lineTo(36.6, 32); c.lineTo(34.8, 32.4); c.stroke(); c.lineWidth = 1.1; c.beginPath(); c.moveTo(31.6, 36); c.quadraticCurveTo(35.4, 36.6, 39, 34.9); c.stroke();
  ghPaint(c, phBox(47, 56, 9, 6), '#F2C14E', { rough: .2, seed: 414 }); c.strokeStyle = '#3A2740'; c.lineWidth = .8; c.beginPath(); c.moveTo(42, 12); c.lineTo(52, 5); c.stroke(); // a pen through the bun
  c.restore();
}
function phSlat(c, x, y, w, down) { // drawn from one long painted shutter, so moving it costs nothing
  if (!PH_SHUT) { PH_SHUT = document.createElement('canvas'); PH_SHUT.width = 402; PH_SHUT.height = 300; const s = PH_SHUT.getContext('2d'); s.setTransform(3, 0, 0, 3, 0, 0); for (let q = 0, i = 0; q < 100; q += 8.2, i++) { phPlank(s, 0, q, 134, 8, ['#A89482', '#9C8879', '#B09B86', '#A28C7A'][i % 4], 480 + i, { grain: 3, knots: i % 3 ? 0 : 1 }); if (i % 2) ghPaint(s, phBox([4, 78, 20, 96, 50, 8][(i >> 1) % 6], q + .8, [52, 30, 22, 34, 46, 26][(i >> 1) % 6], 5 + (i % 3)), 'rgba(226,210,188,.34)', { rough: 2, edge: false, seed: 495 + i }); s.fillStyle = 'rgba(48,30,44,.5)'; s.fillRect(0, q + 7.6, 134, .8); } }
  const H = Math.min(100, down - 4); if (H > 0) c.drawImage(PH_SHUT, 0, 300 - H * 3, 402, H * 3, x, y, w, H);
  c.fillStyle = '#6E4F40'; c.fillRect(x, y + down - 4, w, 4); c.fillStyle = 'rgba(255,232,196,.4)'; c.fillRect(x, y + down - 4, w, .8); phRope(c, [[x + w / 2 - 8, y + down - 2.4], [x + w / 2 - 5, y + down + 1.6], [x + w / 2 + 5, y + down + 1.6], [x + w / 2 + 8, y + down - 2.4]], 1.1);
}
function phRoom(c, o) {
  const F = restoreState('pharm', o.fix), P = ghPal(.55), [hx, hy, hw, hh] = PH_HATCH, T = o.sea || 0; c.save(); c.imageSmoothingEnabled = true; c.drawImage(phBack(F), 0, 0, GW, PH_H);
  for (let i = 0; i < 7; i++) { const a = .5 + .5 * Math.sin(T * 1.1 + i * 2.1), y = 116 + i * 5.6; c.fillStyle = 'rgba(255,248,232,' + (.5 * a).toFixed(2) + ')'; c.fillRect(350 - 9 - i * 2 + Math.sin(T * .7 + i) * 5, y, 12 + (i * 5) % 9, 1); } // glints on the sun's path
  for (let i = 0; i < Math.min(o.pins || 0, 9); i++) { c.save(); c.translate(33 + (i % 3) * 25, 55 + Math.floor(i / 3) * 15); c.rotate(((i * 37) % 7 - 3) * .03); c.fillStyle = 'rgba(74,53,80,.25)'; c.fillRect(-9, -4, 20, 12); c.fillStyle = '#FFF9E8'; c.fillRect(-10, -6, 20, 12); c.fillStyle = '#C9B9A2'; c.fillRect(-8, -2, 9, 1); c.fillRect(-8, 1, 7, 1); c.fillStyle = '#2E9C72'; c.fillRect(3, -2, 5, 5); c.fillStyle = '#E8577A'; c.beginPath(); c.arc(0, -5, 1.5, 0, 7); c.fill(); c.restore(); }
  c.save(); c.beginPath(); c.rect(hx, hy, hw, hh); c.clip();
  if (o.open > .15) { c.drawImage(phFigure(), hx + 34, hy + 14, 70, 70); if (!F.has('light')) { c.fillStyle = 'rgba(48,38,72,.3)'; c.fillRect(hx, hy, hw, hh); } }
  c.restore();
  // the shutter: stuck, it leaves a gap of 9 at the bottom that slips fit under
  const down = hh - 9 - (hh - 9 - 13) * (o.open || 0); c.save(); c.translate(hx + hw / 2, hy); c.rotate(o.tilt || 0); phSlat(c, -hw / 2 + .5, 0, hw - 1, down); c.restore();
  if (!o.open) { c.save(); c.translate(hx + 88, hy + hh - 3); c.rotate(-.06); c.fillStyle = '#FFF9E8'; c.fillRect(-13, -3, 26, 7); c.fillStyle = '#2E9C72'; c.fillRect(6, -1, 4, 3); c.restore(); }
  c.drawImage(phFront(), 0, 0, GW, PH_H);
  if (F.has('light')) { const g = c.createRadialGradient(111, 72, 1, 111, 86, 46); g.addColorStop(0, 'rgba(255,214,140,.7)'); g.addColorStop(.4, 'rgba(255,214,140,.2)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(62, 26, 98, 108); }
  phLantern(c, F.has('light'));
  if (!F.has('leak')) { const t = (T % 1.6) / 1.6, y = 10 + t * t * 136; c.fillStyle = 'rgba(120,170,195,.95)'; c.beginPath(); c.ellipse(287, T ? y : 60, 1.1, 2, 0, 0, 7); c.fill(); }
  if (o.pet && o.pet.complete && o.pet.naturalWidth) { c.fillStyle = 'rgba(60,40,60,.25)'; c.beginPath(); c.ellipse(86, 182, 20, 3.4, 0, 0, 7); c.fill(); c.imageSmoothingEnabled = false; c.drawImage(o.pet, 65, 182 - 47 + Math.round(o.bob || 0), 42, 47); }
  c.restore();
}
// The awning and the counter sit in front of the shutter.
let PH_FRONT = null, PH_FIG = null, PH_SHUT = null;
function phFront() {
  if (PH_FRONT) return PH_FRONT; const K = 3, cv = document.createElement('canvas'), P = ghPal(.55), [hx, hy, hw, hh] = PH_HATCH; cv.width = GW * K; cv.height = PH_H * K; const c = cv.getContext('2d'); c.setTransform(K, 0, 0, K, 0, 0);
  ghPaint(c, phBox(hx - 6, hy + 5, hw + 12, 7), ghRgba(P.ink, .28), { rough: .8, edge: false, seed: 420 });
  // the awning: sailcloth, faded by the sun, frayed along the edge and patched once
  const r = ghRng(66), n = 11, w = (hw + 24) / n; for (let i = 0; i < n; i++) { const x = hx - 12 + i * w, col = ghMix(i % 2 ? '#EADBC0' : '#B9685C', '#D9B79A', .1 + r() * .16), a = [[x + (n / 2 - i) * .9, hy - 14], [x + w + (n / 2 - i - 1) * .9, hy - 14], [x + w, hy + 3], [x, hy + 3]]; ghPaint(c, a, col, { rough: .25, seed: 430 + i }); ghPaint(c, ghEll(x + w / 2, hy + 2.5, w / 2, 3.4 + r() * 1.6, 12, 0, Math.PI), ghMix(col, P.ink, .14), { rough: .5, seed: 445 + i });
    c.strokeStyle = ghRgba('#6B4A45', .22); c.lineWidth = .35; for (let k = 0; k < 4; k++) { const u = x + 1 + r() * (w - 2); c.beginPath(); c.moveTo(u + (n / 2 - i) * .7, hy - 13); c.lineTo(u, hy + 5); c.stroke(); } c.strokeStyle = ghMix(col, '#FFF3DA', .3); c.lineWidth = .4; for (let k = 0; k < 3; k++) { const u = x + 3 + r() * (w - 6); c.beginPath(); c.moveTo(u, hy + 5); c.lineTo(u + (r() - .5) * 2, hy + 7.4 + r() * 1.6); c.stroke(); } }
  c.save(); c.translate(hx + 90, hy - 5); c.rotate(.09); ghPaint(c, phBox(0, 0, 11, 8), '#8E9C8C', { rough: .3, seed: 458 }); c.strokeStyle = '#F4E6C8'; c.lineWidth = .5; c.setLineDash([1.3, 1]); c.strokeRect(.9, .9, 9.2, 6.2); c.restore();
  phPlank(c, hx - 14, hy - 17, hw + 28, 4, '#7B5945', 460, { grain: 3 });
  // the counter: one thick slab, with a brass scale at one end and a pestle and mortar at the other
  ghPaint(c, phBox(hx - 8, hy + hh + 9, hw + 16, 5), ghRgba(P.ink, .3), { rough: .6, edge: false, seed: 461 }); [hx - 4, hx + hw - 4].forEach((x, i) => ghPaint(c, [[x, hy + hh + 8], [x + 8, hy + hh + 8], [x + 6, hy + hh + 16], [x + 2, hy + hh + 16]], '#6E4F40', { rough: .3, seed: 463 + i })); phPlank(c, hx - 16, hy + hh, hw + 32, 9.4, '#9A7153', 462, { grain: 5, knots: 3, ragged: 1.6 });
  const Y = hy + hh + .6; c.save(); c.strokeStyle = '#8C6528'; c.lineWidth = 1.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx + 14, Y - 1); c.lineTo(hx + 14, Y - 18); c.stroke(); c.strokeStyle = '#C5953F'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(hx + 4, Y - 15); c.lineTo(hx + 24, Y - 18.6); c.stroke(); c.strokeStyle = 'rgba(110,78,40,.8)'; c.lineWidth = .35; [[4, -15], [24, -18.6]].forEach(([d, e], i) => { c.beginPath(); c.moveTo(hx + d, Y + e); c.lineTo(hx + d - 4.4, Y + e + 9); c.moveTo(hx + d, Y + e); c.lineTo(hx + d + 4.4, Y + e + 9); c.stroke(); ghPaint(c, ghEll(hx + d, Y + e + 9, 5, 2.4, 14, 0, Math.PI), '#CF9F48', { rough: .1, seed: 465 + i }); }); ghPaint(c, [[hx + 9, Y], [hx + 11, Y - 2.4], [hx + 17, Y - 2.4], [hx + 19, Y]], '#A97B32', { rough: .15, seed: 467 }); c.fillStyle = '#F0CE82'; c.beginPath(); c.arc(hx + 14, Y - 18.4, 1.3, 0, 7); c.fill();
  c.strokeStyle = '#D6C6B2'; c.lineWidth = 2; c.beginPath(); c.moveTo(hx + hw - 12, Y - 7); c.lineTo(hx + hw - 7, Y - 15); c.stroke(); c.restore(); ghPaint(c, [[hx + hw - 20.5, Y - 9], [hx + hw - 7.5, Y - 9], [hx + hw - 9.6, Y - 2], [hx + hw - 8.6, Y], [hx + hw - 19.4, Y], [hx + hw - 18.4, Y - 2]], '#A79C94', { rough: .25, seed: 468 }); ghPaint(c, ghEll(hx + hw - 14, Y - 9, 6.6, 1.3, 16), '#7F746F', { rough: .1, seed: 469 });
  return PH_FRONT = cv;
}
function phFigure() { if (!PH_FIG) { PH_FIG = document.createElement('canvas'); PH_FIG.width = PH_FIG.height = 280; phWho(PH_FIG.getContext('2d'), 0, 0, 4); } return PH_FIG; }

// ---------- the room (the Practice pane)
function pharmRoom(el) {
  const g = phData(), n = g.pharm.shifts, sn = Math.max(0, n - (g.pharm.chart && Math.floor(Number(g.pharm.chart.shifts)) || 0)), last = g.pharm.last || [], C = gCols(), plan = SUMS.plan(g.pharm.kinds); // n: rounds worked in the room (both levels), sn: Sums rush shifts
  el.innerHTML = `<h1 style="font:600 24px/1.25 Geist,sans-serif;letter-spacing:0;margin:8px 0 4px" tabindex="-1" id="phtop">Golden Hour</h1><p class="m" style="margin:0 0 12px">The pharmacy by the sea. Stay steady, not frantic.</p>
<div class="phpic ghpic"><canvas id="phcv" aria-hidden="true"></canvas>${n ? '<button class="ghcavebtn" data-a="ghcave" aria-label="The tide is out. Go into the water cave"></button>' : ''}<div class="phbtns"><button class="gico${g.sound ? ' on' : ''}" data-a="pharmsound" aria-label="Game sounds" aria-pressed="${!!g.sound}">${GICO.note}</button><button class="gico" data-a="pharmscene" aria-label="Watch the opening again">${GICO.film}</button></div></div>
${restoreStrip('pharm', n)}
<section class="phlevel"><h2>Sums rush</h2><p class="m">Eight exam-level sums. Type the answer, stamp the slip. Calculator allowed. It is all Drug X, which does not exist.</p>
<div class="row phgo"><button class="btn pri" data-a="pharmplay" data-v="calm"><span>Calm</span><small>No clock</small></button><button class="btn" data-a="pharmplay" data-v="busy"><span>Busy</span><small>6 minutes</small></button></div>
${plan.more.length ? `<p class="s phnext" id="phnext"><b>Next shift:</b> more ${esc(plan.more.map(k => SUMS.LABEL[k]).join(' and '))}. ${esc(plan.rest.map(k => SUMS.LABEL[k]).join(' and '))} ${plan.rest.length > 1 ? 'rest' : 'rests'}.</p>` : ''}
${sn ? `<p class="s m phlast"><span class="gstamps sm" role="img" aria-label="Last shift: ${last.filter(r => r === 'first').length} first go, ${last.filter(r => r === 'second').length} second go, ${last.filter(r => r === 'shown').length} worked through">${last.map(r => `<span class="gst ${esc(r)}"></span>`).join('')}</span><span>${sn} shift${sn === 1 ? '' : 's'} worked</span></p>` : ''}</section>${typeof chartCard === 'function' ? chartCard() : ''}${typeof shelfCard === 'function' ? shelfCard() : ''}`;
  const cv = el.querySelector('#phcv'), w = cv.getBoundingClientRect().width || 390, d = Math.min(3, devicePixelRatio || 1), c = cv.getContext('2d'), pet = phPetImg(), face = new Image();
  cv.width = Math.round(w * d); cv.height = Math.round(w * GH_H / GH_W * d);
  const draw = () => { if (!cv.isConnected) return; c.setTransform(cv.width / GH_W, 0, 0, cv.width / GH_W, 0, 0); c.imageSmoothingEnabled = true; ghScene(c, { sun: .55, open: n ? 1 : 0, tide: n ? 1 : 0, pet, fix: restoreState('pharm', n), spark }); };
  const FX = restoreState('pharm', n); let spark = null;
  face.onload = draw; face.src = phFace(); if (pet) pet.onload = draw; draw();
  // a newly fixed thing gets one small sparkle the first time the room is seen with it (not the shutter: it has its own scene)
  if (FX.n > (g.seen.pharmfix || 0) && !SCN && !PHG) {
    const was = g.seen.pharmfix || 0; g.seen.pharmfix = FX.n; save();
    if (FX.n > 1 && FX.n - was === 1 && !phStill()) { const t0 = performance.now(), id = FX.last.id, tick = (now) => { const t = (now - t0) / 900; if (t >= 1 || !cv.isConnected) { spark = null; draw(); return; } spark = { id, t }; draw(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
  }
  if (!g.seen.pharm1 && !SCN && !PHG) { g.seen.pharm1 = true; save(); phScene(1); }
}
const PH_TOOLS = ['volume', 'infusion', 'doseweight'];
const GICO = {
  note: '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M6 12V3l7-1.5V10" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="4.5" cy="12" r="2" fill="currentColor"/><circle cx="11.5" cy="10" r="2" fill="currentColor"/></svg>',
  film: '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M6.5 6v4l3.5-2z" fill="currentColor"/></svg>',
  x: '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2.2" fill="none"/></svg>',
  calc: '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><rect x="3" y="1.5" width="10" height="13" rx="1.5" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M5.5 4.5h5" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 8h1M7.5 8h1M9.5 8h1M5.5 10.2h1M7.5 10.2h1M9.5 10.2h1M5.5 12.2h1M7.5 12.2h1M9.5 12.2h1" stroke="currentColor" stroke-width="1.3"/></svg>',
  del: '<svg viewBox="0 0 20 14" width="24" height="17" aria-hidden="true"><path d="M7 1h12v12H7L1 7z M10 4l6 6M16 4l-6 6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/></svg>'
};

// ---------- the two scenes. 1: the shutter is stuck (first visit). 2: it opens (after the first finished shift).
// Personality only. Nothing here says anything about a medicine.
const PH_SAY = {
  1: { ph: ['Shutter is stuck. Has been since the refit. Slips still fit under it.', 'It is all Drug X in here. Made up, so only the maths can go wrong.', 'Type the answer, stamp the slip. Miss one and it comes round again.'],
    pet: { lub: 'Sums through a gap in a shutter. I have had worse dates.', zip: 'Under the gap is quicker anyway. Doors are a formality.', nox: 'Permanently shut. Finally, somewhere with my hours.', vee: 'A barrier. I will respect it. First time for everything.', mito: 'I could lift that. I have been asked not to.', pip: 'A gap that size is an invitation. I am just saying.' } },
  2: { ph: ['It moved. A year of estates tickets, and what it wanted was sums.', 'I am keeping the slips. Pinned up, where the shutter can see them.'],
    pet: { lub: 'It opened for you. Took me years to get that from anyone.', zip: 'Open already. I had a run-up planned.', nox: 'Open. I preferred it mysterious.', vee: 'An open hatch. I will stay this side. Mostly.', mito: 'I loosened it. Probably.', pip: 'Open. Shame. I liked the limbo.' } }
};
function phScene(n, done) {
  const S = PH_SAY[n], k = phPet(), C = gCols(), g = phData(), pet = phPetImg(), sfx = phSfx();
  const ph = (say, fx) => ({ who: 'The pharmacist', face: phFace(), say, fx, pitch: 300 }), me = (say) => ({ who: PETS[k].name, face: petArt(k, 'hello', typeof petAcc === 'function' ? petAcc() : ''), say, pitch: 440 });
  const beats = n === 1 ? [ph(S.ph[0], 'rattle'), ...(k ? [me(S.pet[k])] : []), ph(S.ph[1]), ph(S.ph[2])] : [ph(S.ph[0], 'open'), ph(S.ph[1], 'pin'), ...(k ? [me(S.pet[k])] : [])];
  scenePlay({
    name: n === 1 ? 'The stuck shutter' : 'The shutter opens', beats, sfx,
    start: (v, f) => { v.open = 0; v.tilt = .02; v.pins = n === 1 ? g.pharm.shifts : Math.max(0, g.pharm.shifts - 1); v.zoom = 1; v.dark = 0; v.title = 0;
      if (n === 1 && !f.reduce) {                                                  // the opening shot: the light comes up, the camera pulls back from the hatch, a title card
        v.zoom = 1.7; v.dark = .8; f.to(v, { dark: 0 }, 900, 'out', 150);
        f.to(v, { zoom: 1 }, 1500, 'inOut', 250); f.to(v, { title: 1 }, 380, 'back', 700); f.wait(2900, () => f.to(v, { title: 0 }, 220, 'in'));
      } },
    fx: (name, v, f) => {
      if (name === 'rattle') { const at = f.reduce ? 0 : 3200; [-.03, .035, -.01, .02].forEach((t, i) => f.to(v, { tilt: t }, 90, 'inOut', at + 300 + i * 95)); f.wait(at + 320, () => sfx.play('later')); }
      if (name === 'open') { f.to(v, { tilt: 0 }, 160, 'out', 200); f.to(v, { open: 1 }, 620, 'back', 380); f.wait(380, () => sfx.play('slide')); }
      if (name === 'pin') f.wait(350, () => { v.pins++; sfx.play('tap'); });
    },
    paint: (c, v, now, f) => {
      c.save(); c.translate(195, 88); c.scale(v.zoom, v.zoom); c.translate(-195, -88);
      phRoom(c, { open: v.open, tilt: v.tilt, pins: v.pins, pet, sea: f.reduce ? 0 : now / 1000, fix: g.pharm.shifts, bob: f.reduce ? 0 : Math.sin(now / 480) * 1.5 }); c.restore();
      if (v.dark > 0) { c.fillStyle = 'rgba(46,35,64,' + v.dark + ')'; c.fillRect(0, 0, GW, 190); }
      if (v.title > .02) { const t = Math.min(1.08, v.title); c.save(); c.translate(195, 95); c.scale(t, 1); c.fillStyle = 'rgba(74,53,80,.3)'; c.fillRect(-118, -25, 240, 56); c.fillStyle = '#FFF9EC'; c.fillRect(-120, -28, 240, 56); c.strokeStyle = '#D9A08C'; c.lineWidth = .8; c.strokeRect(-116, -24, 232, 48); c.fillStyle = '#7A5583'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '600 9px Georgia,"Times New Roman",serif'; c.fillText('M E S S   H O S P I T A L', 0, -12); c.fillStyle = '#4A3550'; c.font = '700 25px Georgia,"Times New Roman",serif'; c.fillText('The Pharmacy', 0, 8); c.restore(); }
    }
  }, () => { if (done) done(); else if ($('#pharm')) render(); });
}
let PH_SFX = null;
function phSfx() { if (!PH_SFX) PH_SFX = new Sfx(); PH_SFX.set(!!phData().sound); return PH_SFX; }

// ---------- Sums rush, the level (a pop-up over the app)
// After a shift where all eight got done. Four each, taken in turn, so one does not come round again for a while.
const PH_DONE = {
  lub: ['Eight slips and a break. I only ever get the slips.', 'You came back for the ones that came back. I notice loyalty.', 'Shift done. I stamped along. Occupational habit.', 'You get to clock off. Describe it to me sometime.'],
  zip: ['Done. Good. Next. No, wait, that was all of them.', 'Eight slips. I read them on the way in.', 'You stamp. I pace. It works.', 'Finished already. I had a whole impatience planned.'],
  nox: ['Hatch shut. The only thing round here that closes.', 'Eight sums before bed. I assume that is before bed.', 'Stamped and filed. At 4am this would count as a party.', 'You are done. I am up regardless.'],
  vee: ['All filed. I touched nothing. Write that down somewhere.', 'Eight slips went round and came back. I respect a good spread.', 'Done. I would high five, but people get funny about that.', 'A clean shift. Not a phrase I hear often.'],
  mito: ['Eight slips. That is a set. Rest two minutes.', 'Shift done. Stamp arm only, though. Never skip the other arm.', 'Finished. I burned more energy watching, but well done.', 'Good session. I will be sore for you.'],
  pip: ['Done. I did laps of the counter. Nobody timed me, apparently.', 'Eight slips, zero crashes. One of us is slipping.', 'Shift over. I would have gone under the shutter at speed.', 'You stopped at eight. Stopping. Interesting technique.']
};
let PHG = null;
function pharmPlay(mode) {
  if (PHG) pharmClose(); if (SCN) sceneEnd();
  const still = phStill(), C = gCols(), box = document.createElement('div'), keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'];
  box.id = 'gov'; box.className = 'gov'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Sums rush');
  box.innerHTML = `<div class="gwrap"><div class="gplay" id="gplay"><div class="gtop"><button class="gico" data-k="quit" aria-label="Leave the shift">${GICO.x}</button><div class="gprog" id="gprog"></div><span class="gtopr"><button class="gico" data-k="tools" id="gtoolb" aria-label="Calculator and tools" aria-expanded="false">${GICO.calc}</button><button class="gico" data-k="sound" aria-label="Game sounds" aria-pressed="false">${GICO.note}</button></span></div>
<div class="gtools" id="gtools" hidden><button class="gtbig" data-k="tool:basic">${GICO.calc}<span><b>Calculator</b><small>Keeps your working as a tape</small></span></button>
<p class="gth">For these sums</p><div class="gchips">${CALCS.filter(c => PH_TOOLS.includes(c.id)).map(c => `<button class="gchip" data-k="tool:${esc(c.id)}">${esc(c.name)}</button>`).join('')}</div>
<details class="gtall"><summary>All tools</summary><div class="gchips">${CALCS.filter(c => !c.basic && !PH_TOOLS.includes(c.id)).map(c => `<button class="gchip" data-k="tool:${esc(c.id)}">${esc(c.name)}</button>`).join('')}</div></details></div>
<div class="gclock" id="gclock" role="timer" hidden>${ghClockSvg()}<b id="gtime"></b><span class="gcbar"><i></i></span><small id="gtea"></small></div>
<div class="gstage" id="gstage"><canvas class="gbg" aria-hidden="true"></canvas><div class="gslip" id="gslip" hidden><small id="gsl"></small><p id="gsq"></p><p class="gsw" id="gsw"></p><span class="gtag" aria-hidden="true">Back later</span><span class="gstamp" aria-hidden="true"></span></div><div class="glip" aria-hidden="true"></div><canvas class="gfx" aria-hidden="true"></canvas></div>
<p class="gsr" aria-live="polite" id="glive"></p>
<div class="gans gempty" id="gans"><span class="gtyped" id="gtyped">&nbsp;</span><span class="gunit" id="gunit"></span></div>
<div class="gpad" id="gpad">${keys.map(k => `<button class="gkey" data-k="${k}"${k === 'back' ? ' aria-label="Delete"' : ''}>${k === 'back' ? GICO.del : k}</button>`).join('')}</div>
<button class="gcheck" data-k="check" id="gcheck">Stamp it</button><button class="gcheck" data-k="next" id="gnext" hidden>Next</button></div>
<div class="gres" id="gres" hidden></div></div>`;
  document.body.appendChild(box); document.body.classList.add('govopen');
  const $g = (s) => box.querySelector(s), bg = $g('.gbg'), fx = $g('.gfx'), stage = $g('#gstage'), slip = $g('#gslip'), stamp = $g('.gstamp'), tag = $g('.gtag'), sw = $g('#gsw');
  const G = PHG = { box, mode, feel: new Feel({ reduce: still }), sfx: phSfx(), pile: [], lub: { y: 0, sq: 1 }, tk: null, last: 0, pet: phPetImg(), back: document.activeElement, frames: [] };
  const f = G.feel, snd = $g('[data-k="sound"]'); snd.setAttribute('aria-pressed', G.sfx.on); snd.classList.toggle('on', G.sfx.on);
  const size = () => { const w = stage.getBoundingClientRect().width || 390, d = Math.min(3, devicePixelRatio || 1); G.u = w / GW; G.k = G.u * d; stage.style.setProperty('--u', G.u + 'px'); [bg, fx].forEach(cv => { cv.width = Math.round(w * d); cv.height = Math.round(w * GH / GW * d); }); G.bg = null; };
  size(); G.size = size; addEventListener('resize', size);

  // --- what the screen shows of the round
  const show = () => {
    const r = G.round; $g('#gtyped').textContent = r.typed || ' '; $g('#gunit').textContent = r.cur ? r.cur.unit : ''; $g('#gans').classList.toggle('gempty', !r.typed);
    $g('#gprog').textContent = r.phase === 'over' ? '' : Math.min(r.q.length, r.done.length + 1) + ' of ' + r.q.length;
    const ck = $g('#gclock'); ck.hidden = !r.clock; if (r.clock) { const left = Math.max(0, r.clock - r.t), part = left / r.clock, sec = Math.ceil(left / 1000), tm = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), steam = String(part > .66 ? 3 : part > .33 ? 2 : part > .08 ? 1 : 0); ck.style.setProperty('--left', part); if ($g('#gtime').textContent !== tm) { $g('#gtime').textContent = tm; ck.setAttribute('aria-label', Math.floor(sec / 60) + ' minutes ' + sec % 60 + ' seconds left'); } if (ck.dataset.steam !== steam) { ck.dataset.steam = steam; $g('#gtea').textContent = GH_LIGHT[+steam]; } ck.classList.toggle('late', sec <= 30); }
    const asking = r.phase === 'ask'; $g('#gpad').classList.toggle('off', !asking); $g('#gcheck').disabled = !asking;
  };
  const say = (t) => { $g('#glive').textContent = t; };
  // --- the slip's moves
  const ask = (q) => {
    const t = G.tk = { q, x: 0, y: -SLIP.h - 12, rot: -.03, sx: 1, sy: 1, st: 0, sa: 0, sr: -.5, tag: 0, sw: 0 };
    $g('#gsl').textContent = q.label + (q.tries > 0 ? ' · back again' : ''); if (typeof sugBtn === 'function') $g('#gsl').insertAdjacentHTML('beforeend', sugBtn('Sums rush: ' + q.ask, 'sum.' + q.kind, 'sum')); $g('#gsq').textContent = q.ask; sw.textContent = ''; stamp.textContent = ''; slip.classList.remove('told'); slip.hidden = false;
    f.to(t, { y: SLIP.y, rot: 0 }, 340, 'back'); f.wait(300, () => { if (G.tk === t) { t.sy = .96; f.to(t, { sy: 1 }, 220, 'spring'); } });
  };
  const file = (t, kind, done) => { // the slip shrinks onto the done pile, and stays there for the rest of the shift
    const n = G.pile.length;
    f.to(t, { x: PILE.x + 26 - SLIP.x - SLIP.w / 2, y: PILE.y - 9 - n * 3 - SLIP.h / 2, sx: .16, sy: .16, rot: n % 2 ? .06 : -.05 }, 300, 'inOut').then(() => { const p = { kind, rot: (n % 2 ? 1 : -1) * (.03 + (n % 3) * .02), pop: 1.25 }; G.pile.push(p); f.to(p, { pop: 1 }, 200, 'spring'); G.tk = null; slip.hidden = true; done(); });
  };
  const right = (q, done) => {
    const t = G.tk; stamp.textContent = q.tries === 1 ? 'Right' : 'Got it'; t.st = 2.6; t.sa = 0; t.sr = -.5;
    f.to(t, { st: 1, sa: 1, sr: -.14 }, 120, 'in').then(() => {
      f.freeze(80); f.shake(3, 180); f.burst(SLIP.x + t.x + 236, t.y + 122, 12, [C.ok, C.soft, '#FFFFFF'], 130); G.sfx.play('stamp');
      t.sy = .9; t.sx = 1.03; f.to(t, { sy: 1, sx: 1 }, 320, 'spring');
      const l = G.lub; l.sq = .8; f.to(l, { y: -14, sq: 1.08 }, 140, 'out', 80).then(() => f.to(l, { y: 0 }, 180, 'in').then(() => { l.sq = .86; f.to(l, { sq: 1 }, 200, 'spring'); }));
      f.wait(520, () => file(t, 'ok', done));
    });
  };
  const back = (q, done) => { const t = G.tk; f.to(t, { tag: 1 }, 200, 'back'); f.to(t, { rot: .025 }, 200, 'out'); f.wait(700, () => f.to(t, { y: -SLIP.h - 20, rot: -.02 }, 300, 'in').then(() => { G.tk = null; slip.hidden = true; done(); })); };
  const on = (e, q) => {
    const r = G.round, go = () => { r.next(); show(); };
    if (e === 'type') G.sfx.play('tap');
    if (e === 'empty') { const a = $g('#gans'); a.classList.remove('gshake'); void a.offsetWidth; a.classList.add('gshake'); say('Type an answer first.'); }
    if (e === 'ask') { if (document.querySelector('.twin')) q.tool = true; say(q.ask + ' Answer in ' + q.unit + '.'); G.sfx.play('slide'); ask(q); }
    if (e === 'right') { say('Right. ' + q.steps); right(q, go); }
    if (e === 'back') { say('Not that one. It comes back at the end.'); G.sfx.play('later'); back(q, go); }
    if (e === 'shown') { say('The working: ' + q.steps); sw.textContent = q.steps; slip.classList.add('told'); f.to(G.tk, { sw: 1 }, 220, 'out'); $g('#gnext').hidden = false; $g('#gcheck').hidden = true; $g('#gnext').focus(); }
    if (e === 'over') { if (G.tk) { const t = G.tk; f.to(t, { y: -SLIP.h - 20 }, 260, 'in').then(() => { if (G.tk === t) { G.tk = null; slip.hidden = true; } }); } result(); }
    show();
  };
  const secs = (ms) => (Math.round(ms / 100) / 10).toFixed(1) + ' s';
  const result = () => {
    const s = G.round.summary(), res = $g('#gres'), finished = !s.quit, g = phData(), k = phPet(), max = Math.max(1, ...s.rows.map(r => r.ms));
    { const H = g.pharm.kinds = g.pharm.kinds || {}, got = {}; s.rows.forEach(r => { if (r.result !== 'left') (got[r.kind] = got[r.kind] || []).push(r.result); }); // each kind's record: its worst result this shift, or that it rested
      Object.keys(got).forEach(k => { H[k] = [...(H[k] || []), got[k].includes('shown') ? 'shown' : got[k].includes('second') ? 'second' : 'first'].slice(-4); }); if (finished) (G.plan.rest || []).forEach(k => { H[k] = [...(H[k] || []), 'rest'].slice(-4); }); save(); }
    if (finished) { g.pharm.shifts = (g.pharm.shifts || 0) + 1; g.pharm.last = s.rows.map(r => r.result); save(); G.sfx.play('done'); } // finishing counts; right answers do not
    const seen = s.rows.filter(r => r.result !== 'left'), slow = seen.slice().sort((a, b) => b.ms - a.ms)[0], came = [...new Set(s.rows.filter(r => r.result === 'second' || r.result === 'shown').map(r => r.label))], tool = [...new Set(seen.filter(r => r.tool).map(r => r.label))], allTool = seen.every(r => r.tool);
    const smart = seen.length ? `<p class="gsmart"><b>Most time:</b> ${esc(slow.label)}, ${secs(slow.ms)}.${came.length ? ` <b>Came back:</b> ${esc(came.join(', '))}.` : ''}${tool.length ? ` <b>With a tool open:</b> ${allTool ? 'all of them' : esc(tool.join(', '))}.` : ''}</p>` : '';
    res.innerHTML = `<h2 tabindex="-1" id="gresh">${s.quit ? 'Left early' : s.timeUp ? 'Hatch shut' : 'Shift done'}</h2>
<div class="gstamps" role="img" aria-label="${s.first} first go, ${s.second} second go, ${s.shown} worked through${s.left ? ', ' + s.left + ' for next time' : ''}">${s.rows.map((r, i) => `<span class="gst ${r.result}" style="--i:${i}"></span>`).join('')}</div>
<p class="gkeyline">${seen.length ? `<b>${s.first}</b> first go · <b>${s.second}</b> second go · <b>${s.shown}</b> worked through${s.left ? ` · <b>${s.left}</b> for next time` : ''}` : `<b>${s.left}</b> for next time`}</p>
${seen.length ? `<h3>Time on each</h3><div class="gbars">${seen.map((r, i) => `<div class="gbar"><span>${esc(r.label)}</span><span class="gbt"><i class="${r.result}" style="--w:${Math.max(.04, r.ms / max).toFixed(3)};--i:${i}"></i></span><span class="gbv">${secs(r.ms)}</span></div>`).join('')}</div>${smart}` : ''}
${finished && g.pharm.shifts > 1 && g.pharm.shifts <= restoreState('pharm', 99).total ? `<p class="gfixed"><span class="gpips" aria-hidden="true"><i class="on"></i></span><span><b>Fixed while you worked:</b> ${esc(restoreState('pharm', g.pharm.shifts).last.name)}.</span></p>` : ''}
${k && finished && !s.left ? `<p class="gpet">${petImg(k, 'cheer', 1)}<span>${esc((PH_DONE[k] || PH_DONE.lub)[(g.pharm.shifts - 1) % 4])}</span></p>` : ''}
<div class="gresb"><button class="gcheck" data-k="again">Another shift</button><button class="gcheck ghost2" data-k="close">Back to the Pharmacy</button></div>`;
    res.hidden = false; $g('#gplay').hidden = true; if (still) res.classList.add('rm'); $g('#gresh').focus(); say('');
  };
  const begin = () => {
    $g('#gres').hidden = true; $g('#gplay').hidden = false; size(); $g('#gnext').hidden = true; $g('#gcheck').hidden = false; f.clear(); G.lub.y = 0; G.lub.sq = 1; G.pile = []; G.tk = null; slip.hidden = true;
    G.plan = SUMS.plan(phData().pharm.kinds); G.round = new SUMS.Round({ order: G.plan.order, seed: window.MESS_PHARM_SEED || (Date.now() ^ (Math.random() * 1e9)) >>> 0 || 1, mode, on }); on('ask', G.round.cur); $g('#gcheck').focus();
  };
  G.press = (k) => {
    const r = G.round;
    if (k === 'sound') { const g = phData(); g.sound = !g.sound; save(); G.sfx.set(g.sound); snd.setAttribute('aria-pressed', g.sound); snd.classList.toggle('on', g.sound); G.sfx.play('tap'); return; }
    if (k === 'tools') { const m = $g('#gtools'); m.hidden = !m.hidden; $g('#gtoolb').setAttribute('aria-expanded', !m.hidden); return; }
    if (k.startsWith('tool:')) { $g('#gtools').hidden = true; $g('#gtoolb').setAttribute('aria-expanded', 'false'); if (r.cur) r.cur.tool = true; const id = k.slice(5), phone = innerWidth < 700, fresh = !(db.wins || []).some(w => w.id === id); if (phone) db.wins = (db.wins || []).filter(w => w.id === id); openWin(id); const w = (db.wins || []).find(x => x.id === id), el = document.querySelector('.twin[data-win="' + id + '"]'); if (fresh && w && !w.full && phone) { w.x = 6; w.y = Math.max(8, innerHeight - (el ? el.offsetHeight : 300) - 8); save(); render(); } return; } // on a phone one tool at a time, docked low so the slip stays readable // the app's own tool windows sit over the level
    if (k === 'quit') return r.phase === 'over' ? pharmClose() : r.quit();
    if (k === 'close') return pharmClose();
    if (k === 'again') return begin();
    if (k === 'next') { $g('#gnext').hidden = true; $g('#gcheck').hidden = false; $g('#gcheck').focus(); return file(G.tk, 'shown', () => { r.next(); show(); }); }
    if (k === 'check') r.check(); else r.key(k);
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) G.press(b.dataset.k); });
  G.key = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || (e.target.closest && e.target.closest('.twin, #mailov')) || document.getElementById('mailov')) return; const r = G.round, over = r.phase === 'over', inBtn = e.target && e.target.tagName === 'BUTTON';
    if (e.key === 'Escape') G.press('quit');
    else if (e.key === 'Tab') { const all = [...box.querySelectorAll('button'), ...document.querySelectorAll('.twin button, .twin input, .twin select')].filter(b => !b.disabled && b.offsetParent !== null), i = all.indexOf(document.activeElement); (all[(i + (e.shiftKey ? -1 : 1) + all.length) % all.length] || all[0]).focus(); }
    else if (!over && (/^\d$/.test(e.key) || e.key === '.')) G.press(e.key);
    else if (!over && e.key === 'Backspace') G.press('back');
    else if (e.key === 'Enter') { if (inBtn && !e.target.classList.contains('gkey')) return; G.press(!$g('#gnext').hidden ? 'next' : over ? 'again' : 'check'); } // Enter on a named button presses that button
    else if (e.key === ' ' && inBtn) return;
    else return;
    e.preventDefault(); e.stopPropagation();
  };
  document.addEventListener('keydown', G.key, true);
  G.pop = () => pharmClose(); addEventListener('popstate', G.pop);

  // --- drawing: the scene behind the slip (hatch, shelves, counter, pile, buddy) and the flecks in front of it
  const paint = () => {
    const b = document.createElement('canvas'); b.width = bg.width; b.height = bg.height; const c = b.getContext('2d'); c.scale(G.k, G.k);
    c.fillStyle = C.wall; c.fillRect(0, 0, GW, GH); c.fillStyle = C.wall2; for (let i = 0; i < GW; i += 26) c.fillRect(i, 0, 1, 206);
    [[8, 56], [8, 122], [306, 56], [306, 122]].forEach((p, j) => phBottles(c, C, p[0], p[1], j));
    c.fillStyle = C.top; c.fillRect(0, 206, GW, 6); c.fillStyle = C.counter; c.fillRect(0, 212, GW, GH - 212); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(0, 212, GW, 3);
    c.fillStyle = C.wall2; c.fillRect(PILE.x - 6, PILE.y - 2, 66, 5); if (G.pet) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(312, 272, 56, 4); }
    return b;
  };
  const bc = bg.getContext('2d'), fc = fx.getContext('2d');
  G.frame = (now) => {
    if (PHG !== G) return; const dt = G.last ? Math.min(50, now - G.last) : 16; if (G.last) { G.frames.push(now - G.last); if (G.frames.length > 3000) G.frames.shift(); } G.last = now; f.step(dt);
    const r = G.round; if (r.phase !== 'over' && !window.MESS_PHARM_HOLD) { r.tick(dt); if (r.clock) show(); }
    if (!G.bg) G.bg = paint();
    bc.setTransform(1, 0, 0, 1, 0, 0); bc.drawImage(G.bg, 0, 0); bc.setTransform(G.k, 0, 0, G.k, 0, 0); bc.imageSmoothingEnabled = false;
    G.pile.forEach((p, i) => phSlip(bc, C, PILE.x + 26, PILE.y - 9 - i * 3, p.rot, p.kind, p.pop));
    if (G.pet && G.pet.complete && G.pet.naturalWidth) { const bob = still ? 0 : Math.round(Math.sin(now / 520) * 1.5), lw = 63, lh = 70.5; bc.save(); bc.translate(340, 274 + G.lub.y); bc.scale(2 - G.lub.sq, G.lub.sq); bc.drawImage(G.pet, -lw / 2, -lh + bob, lw, lh); bc.restore(); }
    const of = f.offset(); stage.style.transform = of[0] || of[1] ? `translate(${of[0]}px,${of[1]}px)` : '';
    const t = G.tk; if (t) { slip.style.transform = `translate(calc(${t.x} * var(--u)), calc(${t.y} * var(--u))) rotate(${t.rot}rad) scale(${t.sx},${t.sy})`; stamp.style.transform = `rotate(${t.sr}rad) scale(${t.st})`; stamp.style.opacity = t.sa; tag.style.transform = `rotate(-.06rad) scale(${t.tag})`; sw.style.opacity = t.sw; sw.hidden = !t.sw; }
    fc.setTransform(1, 0, 0, 1, 0, 0); fc.clearRect(0, 0, fx.width, fx.height); fc.setTransform(G.k, 0, 0, G.k, 0, 0); f.drawParts(fc);
    G.raf = requestAnimationFrame(G.frame);
  };
  begin(); G.raf = requestAnimationFrame(G.frame);
}
function pharmClose() {
  const G = PHG; if (!G) return; PHG = null; cancelAnimationFrame(G.raf); document.removeEventListener('keydown', G.key, true); removeEventListener('resize', G.size); removeEventListener('popstate', G.pop); G.box.remove(); document.body.classList.remove('govopen');
  const g = phData(), after = () => { if ($('#pharm')) render(); const b = document.querySelector('[data-a="pharmplay"]'); if (b) b.focus(); };
  if (g.pharm.shifts > 0 && !g.seen.pharm2) { g.seen.pharm2 = true; save(); phScene(2, after); } else after(); // the shutter opens after the first finished shift
}
// For tests and the playtest script: the round as text, and whether anything is still moving.
function pharmState() { const G = PHG; if (!G) return null; const r = G.round; return { mode: r.mode, phase: r.phase, typed: r.typed, ask: r.cur ? r.cur.ask : null, unit: r.cur ? r.cur.unit : null, kind: r.cur ? r.cur.kind : null, queue: r.queue.length, done: r.done.length, pile: G.pile.length, busy: G.feel.busy(), result: !G.box.querySelector('#gres').hidden, next: !G.box.querySelector('#gnext').hidden, clockLeft: r.clock ? Math.max(0, r.clock - r.t) : null }; }

Object.assign(act, {
  pharmplay: (v) => pharmPlay(v === 'busy' ? 'busy' : 'calm'),
  pharmsound: () => { const g = phData(); g.sound = !g.sound; save(); phSfx().play('tap'); render(); },
  pharmscene: () => phScene(1)
});
