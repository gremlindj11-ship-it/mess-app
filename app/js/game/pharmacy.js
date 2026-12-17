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
const PH_FACE = ['....hhhhhh....', '...hhhhhhhh...', '..hhsssssshh..', '..hssssssssh..', '..sgggssgggs..', '..sgeggggegs..', '..sgggssgggs..', '..ssssssssss..', '...sssmmsss...', '....ssssss....', '..wwwwttwwww..', '.wwwwwttwwwww.', '.wwwpwttwwwww.', '.wwwpwttwwwww.'];
let PH_IMG = null;
function phFace() { if (!PH_IMG) { const C = gCols(); PH_IMG = pixArt(PH_FACE, { h: '#3B2A20', s: '#E9B58C', g: '#0E1B33', e: '#FFFFFF', m: '#9C4A3C', w: '#FFFFFF', t: C.top, p: C.gold }, 5); } return PH_IMG; }
const phPet = () => typeof petOn === 'function' && petOn() && db.pet && PETS[db.pet.kind] ? db.pet.kind : '';
function phPetImg() { const k = phPet(); if (!k) return null; const im = new Image(); im.src = petArt(k, 'idle', typeof petAcc === 'function' ? petAcc() : ''); return im; }
const phStill = () => (typeof petStill === 'function' && petStill()) || matchMedia('(prefers-reduced-motion: reduce)').matches;
const phData = () => { if (!db.game || typeof db.game !== 'object') db.game = {}; const g = db.game; if (!g.seen || typeof g.seen !== 'object') g.seen = {}; if (!g.pharm || typeof g.pharm !== 'object') g.pharm = { shifts: 0, last: [] }; return g; };
function phBottles(c, C, x, y, j, few) { c.fillStyle = C.shelf; c.fillRect(x, y, 76, 4); for (let i = 0; i < 5; i++) { if (few && (i + j) % 3) continue; const h = 14 + ((i * 7 + j * 5) % 4) * 4, bx = x + 5 + i * 14; c.fillStyle = [C.top, C.soft, C.pink, C.pale, C.gold][(i + j) % 5]; c.fillRect(bx, y - h, 9, h); c.fillStyle = C.wall2; c.fillRect(bx + 2, y - h - 3, 5, 3); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(bx + 1, y - h + 5, 7, 5); } }
function phSlip(c, C, x, y, rot, kind, pop) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(pop || 1, pop || 1); c.fillStyle = C.edge; c.fillRect(-26, -7, 52, 15); c.fillStyle = C.paper; c.fillRect(-26, -8, 52, 14); c.fillStyle = kind === 'shown' ? C.gold : C.ok; c.fillRect(12, -5, 9, 8); c.fillStyle = '#C9C2AC'; c.fillRect(-21, -4, 26, 2); c.fillRect(-21, 0, 18, 2); c.restore(); }

// The room from further back (390 × 190): the hatch with its shutter, the shelves, the pin board, the buddy.
// o: { open 0..1 (the shutter), tilt, pins, pet (an Image), bob, fix (finished shifts: what has been repaired, see restore.js) }
function phRoom(c, C, o) {
  c.fillStyle = C.wall; c.fillRect(0, 0, GW, 190); c.fillStyle = C.wall2; for (let i = 0; i < GW; i += 26) c.fillRect(i, 0, 1, 156);
  const F = restoreState('pharm', o.fix), lit = F.has('light');
  phBottles(c, C, 10, 62, 0, !F.has('shelves')); phBottles(c, C, 10, 118, 1); phBottles(c, C, 304, 118, 2, !F.has('shelves'));
  c.fillStyle = C.shelf; c.fillRect(146, 3, 98, 7); c.fillStyle = lit ? C.soft : C.wall2; c.fillRect(149, 5, 92, 4);          // the strip light
  if (lit) { c.fillStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.moveTo(149, 9); c.lineTo(241, 9); c.lineTo(300, 156); c.lineTo(90, 156); c.fill(); }
  if (!F.has('leak')) { c.fillStyle = C.wall2; c.fillRect(272, 0, 34, 5); c.fillRect(278, 5, 22, 3); c.fillRect(286, 8, 8, 3); c.fillStyle = C.pale; c.fillRect(289, 14, 2, 5); } // the stain and its drip
  c.fillStyle = C.shelf; c.fillRect(300, 24, 82, 56); c.fillStyle = C.wall2; c.fillRect(303, 27, 76, 50); // the pin board: one slip for each shift worked
  for (let i = 0; i < Math.min(o.pins || 0, 9); i++) { const x = 316 + (i % 3) * 25, y = 38 + Math.floor(i / 3) * 16; c.save(); c.translate(x, y); c.rotate(((i * 37) % 7 - 3) * .03); c.fillStyle = C.paper; c.fillRect(-10, -6, 20, 12); c.fillStyle = C.ok; c.fillRect(3, -3, 5, 5); c.fillStyle = C.pink; c.fillRect(-1, -7, 2, 2); c.restore(); }
  c.fillStyle = C.top; c.fillRect(120, 22, 150, 14); c.fillStyle = C.wall2; c.font = '700 9px ui-monospace,Menlo,monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(F.has('sign') ? 'P H A R M A C Y' : 'P H   R M A   Y', 195, 29.5);
  c.fillStyle = C.wall2; c.fillRect(126, 40, 138, 96);                              // the hatch
  if (o.open > .15 && o.face) c.drawImage(o.face, 160, 66, 70, 70);                  // the pharmacist, once the shutter is up
  const gap = 8, down = 96 - gap - (96 - gap - 14) * (o.open || 0);                 // stuck: an 8 px gap at the bottom, slips fit under it
  c.save(); c.translate(195, 40); c.rotate(o.tilt || 0); c.fillStyle = C.pale; c.fillRect(-69, 0, 138, down); c.fillStyle = C.shelf; for (let y = 5; y < down - 2; y += 7) c.fillRect(-69, y, 138, 2); c.fillStyle = C.top; c.fillRect(-12, Math.max(0, down - 6), 24, 3); c.restore();
  c.fillStyle = C.top; c.fillRect(116, 136, 158, 6); c.fillStyle = C.shelf; c.fillRect(120, 36, 6, 100); c.fillRect(264, 36, 6, 100);
  c.fillStyle = C.counter; c.fillRect(0, 156, GW, 34); c.fillStyle = C.top; c.fillRect(0, 156, GW, 3);
  if (!F.has('leak')) { c.fillStyle = C.pale; c.fillRect(280, 143, 20, 13); c.fillStyle = C.shelf; c.fillRect(278, 142, 24, 3); c.fillStyle = C.top; c.fillRect(282, 146, 16, 2); } // the bucket under it
  if (F.has('plant')) { c.fillStyle = C.ok; c.fillRect(343, 132, 4, 14); c.fillRect(337, 136, 6, 4); c.fillRect(347, 134, 6, 4); c.fillRect(339, 129, 4, 5); c.fillStyle = C.gold; c.fillRect(338, 146, 14, 10); c.fillStyle = C.edge; c.fillRect(337, 145, 16, 3); }
  if (!lit) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, 0, GW, 190); }                                             // dim until the light is fixed
  if (o.spark) { const [sx, sy] = PH_SPOT[o.spark.id] || [195, 90], t = o.spark.t; c.fillStyle = C.soft; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 8 + t * 26, z = Math.max(1, 4 - t * 3); c.fillRect(Math.round(sx + Math.cos(a) * r - z / 2), Math.round(sy + Math.sin(a) * r - z / 2), z, z); } }
  if (o.pet && o.pet.complete && o.pet.naturalWidth) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(64, 180, 44, 4); c.drawImage(o.pet, 65, 182 - 47 + Math.round(o.bob || 0), 42, 47); }
}

const PH_SPOT = { shutter: [195, 88], light: [195, 7], shelves: [48, 48], leak: [290, 146], sign: [195, 29], plant: [345, 140] };
// ---------- the room (the Practice pane)
function pharmRoom(el) {
  const g = phData(), n = g.pharm.shifts, sn = Math.max(0, n - (g.pharm.chart && Math.floor(Number(g.pharm.chart.shifts)) || 0)), last = g.pharm.last || [], C = gCols(), plan = SUMS.plan(g.pharm.kinds); // n: rounds worked in the room (both levels), sn: Sums rush shifts
  el.innerHTML = `<h1 style="font:600 24px/1.25 Geist,sans-serif;letter-spacing:0;margin:8px 0 12px" tabindex="-1" id="phtop">The Pharmacy</h1>
<div class="phpic"><canvas id="phcv" aria-hidden="true"></canvas><div class="phbtns"><button class="gico${g.sound ? ' on' : ''}" data-a="pharmsound" aria-label="Game sounds" aria-pressed="${!!g.sound}">${GICO.note}</button><button class="gico" data-a="pharmscene" aria-label="Watch the opening again">${GICO.film}</button></div></div>
${restoreStrip('pharm', n)}
<section class="phlevel"><h2>Sums rush</h2><p class="m">Eight exam-level sums. Type the answer, stamp the slip. Calculator allowed. It is all Drug X, which does not exist.</p>
<div class="row phgo"><button class="btn pri" data-a="pharmplay" data-v="calm"><span>Calm</span><small>No clock</small></button><button class="btn" data-a="pharmplay" data-v="busy"><span>Busy</span><small>6 minutes</small></button></div>
${plan.more.length ? `<p class="s phnext" id="phnext"><b>Next shift:</b> more ${esc(plan.more.map(k => SUMS.LABEL[k]).join(' and '))}. ${esc(plan.rest.map(k => SUMS.LABEL[k]).join(' and '))} ${plan.rest.length > 1 ? 'rest' : 'rests'}.</p>` : ''}
${sn ? `<p class="s m phlast"><span class="gstamps sm" role="img" aria-label="Last shift: ${last.filter(r => r === 'first').length} first go, ${last.filter(r => r === 'second').length} on the way back, ${last.filter(r => r === 'shown').length} worked through">${last.map(r => `<span class="gst ${esc(r)}"></span>`).join('')}</span><span>${sn} shift${sn === 1 ? '' : 's'} worked</span></p>` : ''}</section>${typeof chartCard === 'function' ? chartCard() : ''}`;
  const cv = el.querySelector('#phcv'), w = cv.getBoundingClientRect().width || 390, d = Math.min(3, devicePixelRatio || 1), c = cv.getContext('2d'), pet = phPetImg(), face = new Image();
  cv.width = Math.round(w * d); cv.height = Math.round(w * 190 / GW * d);
  const draw = () => { if (!cv.isConnected) return; c.setTransform(cv.width / GW, 0, 0, cv.width / GW, 0, 0); c.imageSmoothingEnabled = false; phRoom(c, C, { open: n ? 1 : 0, tilt: n ? 0 : .02, pins: n, pet, face, fix: n, spark }); };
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
  const S = PH_SAY[n], k = phPet(), C = gCols(), g = phData(), pet = phPetImg(), face = new Image(), sfx = phSfx(); face.src = phFace();
  const ph = (say, fx) => ({ who: 'The pharmacist', face: phFace(), say, fx, pitch: 300 }), me = (say) => ({ who: PETS[k].name, face: petArt(k, 'hello', typeof petAcc === 'function' ? petAcc() : ''), say, pitch: 440 });
  const beats = n === 1 ? [ph(S.ph[0], 'rattle'), ...(k ? [me(S.pet[k])] : []), ph(S.ph[1]), ph(S.ph[2])] : [ph(S.ph[0], 'open'), ph(S.ph[1], 'pin'), ...(k ? [me(S.pet[k])] : [])];
  scenePlay({
    name: n === 1 ? 'The stuck shutter' : 'The shutter opens', beats, sfx,
    start: (v, f) => { v.open = 0; v.tilt = .02; v.pins = n === 1 ? g.pharm.shifts : Math.max(0, g.pharm.shifts - 1); v.zoom = 1; v.dark = 0; v.title = 0;
      if (n === 1 && !f.reduce) {                                                  // the opening shot: lights stutter on, the camera pulls back from the hatch, a title card
        v.zoom = 1.7; v.dark = .85; [[200, .3], [290, .8], [430, .15], [520, .6], [680, 0]].forEach(([at, d]) => f.wait(at, () => { v.dark = d; }));
        f.to(v, { zoom: 1 }, 1500, 'inOut', 250); f.to(v, { title: 1 }, 380, 'back', 700); f.wait(2900, () => f.to(v, { title: 0 }, 220, 'in'));
      } },
    fx: (name, v, f) => {
      if (name === 'rattle') { const at = f.reduce ? 0 : 3200; [-.03, .035, -.01, .02].forEach((t, i) => f.to(v, { tilt: t }, 90, 'inOut', at + 300 + i * 95)); f.wait(at + 320, () => sfx.play('later')); }
      if (name === 'open') { f.to(v, { tilt: 0 }, 160, 'out', 200); f.to(v, { open: 1 }, 620, 'back', 380); f.wait(380, () => sfx.play('slide')); }
      if (name === 'pin') f.wait(350, () => { v.pins++; sfx.play('tap'); });
    },
    paint: (c, v, now, f) => {
      c.save(); c.translate(195, 88); c.scale(v.zoom, v.zoom); c.translate(-195, -88);
      phRoom(c, C, { open: v.open, tilt: v.tilt, pins: v.pins, pet, face, fix: g.pharm.shifts, bob: f.reduce ? 0 : Math.sin(now / 480) * 1.5 }); c.restore();
      if (v.dark > 0) { c.fillStyle = 'rgba(0,0,0,' + v.dark + ')'; c.fillRect(0, 0, GW, 190); }
      if (v.title > .02) { const t = Math.min(1.08, v.title); c.save(); c.translate(195, 95); c.scale(t, 1); c.fillStyle = C.ink; c.fillRect(-150, -24, 300, 52); c.fillStyle = C.soft; c.fillRect(-150, -28, 300, 52); c.fillStyle = C.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 10px ui-monospace,Menlo,monospace'; c.fillText('M E S S   H O S P I T A L', 0, -15); c.font = '800 24px ui-monospace,Menlo,monospace'; c.fillText('THE PHARMACY', 0, 6); c.restore(); }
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
<div class="gclock" id="gclock" role="timer" hidden><svg class="gmug" viewBox="0 0 15 15" aria-hidden="true"><rect class="st a" x="3" y="1" width="1" height="3"/><rect class="st b" x="6" y="0" width="1" height="3"/><rect class="st c" x="9" y="1" width="1" height="3"/><rect x="1" y="6" width="10" height="8" fill="#FFF9E8" stroke="#0E1B33"/><rect x="2" y="7" width="8" height="2" fill="#B5733C"/><path d="M11.5 8h2v4h-2" fill="none" stroke="#0E1B33"/></svg><b id="gtime"></b><span class="gcbar"><i></i></span><small id="gtea"></small></div>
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
    const ck = $g('#gclock'); ck.hidden = !r.clock; if (r.clock) { const left = Math.max(0, r.clock - r.t), part = left / r.clock, sec = Math.ceil(left / 1000), tm = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), steam = String(part > .66 ? 3 : part > .33 ? 2 : part > .08 ? 1 : 0); ck.style.setProperty('--left', part); if ($g('#gtime').textContent !== tm) { $g('#gtime').textContent = tm; ck.setAttribute('aria-label', Math.floor(sec / 60) + ' minutes ' + sec % 60 + ' seconds left'); } if (ck.dataset.steam !== steam) { ck.dataset.steam = steam; $g('#gtea').textContent = ['Tea is cold', 'Tea is tepid', 'Tea is cooling', 'Tea is hot'][+steam]; } ck.classList.toggle('late', sec <= 30); }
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
<div class="gstamps" role="img" aria-label="${s.first} first go, ${s.second} on the way back, ${s.shown} worked through${s.left ? ', ' + s.left + ' for next time' : ''}">${s.rows.map((r, i) => `<span class="gst ${r.result}" style="--i:${i}"></span>`).join('')}</div>
<p class="gkeyline">${seen.length ? `<b>${s.first}</b> first go · <b>${s.second}</b> on the way back · <b>${s.shown}</b> worked through${s.left ? ` · <b>${s.left}</b> for next time` : ''}` : `<b>${s.left}</b> for next time`}</p>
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
