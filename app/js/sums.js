// Mess · sums.js · The sums Golden Hour and Home's prescribing sum use: made-up "Drug X" maths, the answer worked out by the code that makes
// the question. No drawing in here. Loaded first by gameLoad (practice.js), or alone by Home's sum box (home/lhbox.js).
// ---------- the rules (no drawing in here)
const SUMS = (() => {
  const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const pick = (r, xs) => xs[Math.floor(r() * xs.length)], nice = (n) => String(Math.round(n * 1000) / 1000);
  // Each maker returns { ask, unit, answer, steps }. Numbers are picked so the answer is tidy.
  // Exam level: after one warm-up, each sum takes two or three steps (a unit change, a strength, a rate), the kind a
  // prescribing exam's calculation section asks, and worth a calculator.
  // Amounts somebody could really be given (content-rules C4; the limits are plain sense, not from a clinical source): held by tests/sums-real.test.js.
  const until = (make, ok) => { let x; do x = make(); while (!ok(x)); return x; };
  const MAKE = {
    dose: (r) => { const [d, w] = until(() => [pick(r, [0.5, 1.5, 2, 5, 15]), pick(r, [50, 60, 70, 80, 90])], x => x[0] * x[1] <= 1000); return { ask: `Drug X is given at ${d} mg/kg. The patient weighs ${w} kg. What is the dose?`, unit: 'mg', answer: d * w, steps: `${d} mg/kg × ${w} kg = ${nice(d * w)} mg` }; },
    units: (r) => { const [m, t] = pick(r, [[0.25, 125], [0.25, 250], [0.5, 125], [0.5, 250], [0.5, 500], [0.75, 250], [1, 250], [1, 500]]); return { ask: `The dose of Drug X is ${m} mg. Each tablet is ${t} micrograms. How many tablets?`, unit: 'tablets', answer: m * 1000 / t, flip: t / (m * 1000), steps: `${m} mg = ${nice(m * 1000)} micrograms. ${nice(m * 1000)} ÷ ${t} = ${nice(m * 1000 / t)} tablet${m * 1000 === t ? '' : 's'}` }; },
    divided: (r) => { const per = pick(r, [5, 10, 15, 20]), n = pick(r, [2, 3, 4]), w = pick(r, [12, 16, 20, 24]), d = per * n; return { ask: `Drug X is given at ${d} mg/kg/day in ${n} divided doses. The child weighs ${w} kg. How many mg is each dose?`, unit: 'mg', answer: per * w, steps: `${d} mg/kg/day × ${w} kg = ${d * w} mg/day. ${d * w} ÷ ${n} = ${per * w} mg` }; },
    liquid: (r) => { const s = pick(r, [50, 100, 125, 250]), k = pick(r, [2.5, 7.5, 10, 15]), dose = s * k / 5; return { ask: `You need ${nice(dose)} mg of Drug X. The liquid is ${s} mg in 5 mL. How many mL is that?`, unit: 'mL', answer: k, flip: s / dose * 5, steps: `${nice(dose)} mg ÷ ${s} mg × 5 mL = ${k} mL` }; },
    supply: (r) => { const a = pick(r, [20, 40]), d1 = pick(r, [3, 5, 7]), d2 = pick(r, [3, 5, 7]), t = a === 40 ? 10 : pick(r, [5, 10]), mg = a * d1 + a / 2 * d2; return { ask: `Drug X ${a} mg once a day for ${d1} days, then ${a / 2} mg once a day for ${d2} days. Tablets are ${t} mg. How many tablets altogether?`, unit: 'tablets', answer: mg / t, steps: `${a} × ${d1} = ${a * d1} mg. ${a / 2} × ${d2} = ${a / 2 * d2} mg. ${mg} mg ÷ ${t} mg = ${mg / t} tablets` }; },
    strength: (r) => {
      if (r() < .5) { const p = pick(r, [0.5, 1, 2, 5]), v = pick(r, [2, 4, 5, 10]), mg = p * 10 * v; return { ask: `Drug X is a ${p}% w/v solution. How many mL contain ${nice(mg)} mg?`, unit: 'mL', answer: v, steps: `${p}% w/v = ${nice(p * 10)} mg/mL. ${nice(mg)} mg ÷ ${nice(p * 10)} mg/mL = ${v} mL` }; }
      const c = pick(r, [['1,000', 1], ['10,000', 0.1]]), v = pick(r, [0.5, 1, 3, 5, 10]), mg = nice(c[1] * v); return { ask: `Drug X is a 1 in ${c[0]} solution. How many mL contain ${mg} mg?`, unit: 'mL', answer: v, steps: `1 in ${c[0]} is 1 g in ${c[0]} mL = ${c[1]} mg/mL. ${mg} mg ÷ ${c[1]} mg/mL = ${v} mL` };
    },
    infusion: (r) => { const [b, d, w] = until(() => [pick(r, [[500, 250], [250, 250], [500, 500], [1000, 500]]), pick(r, [1, 2, 4]), pick(r, [50, 60, 70, 80])], x => { const v = x[1] * x[2] * x[0][1] / x[0][0]; return v <= 150 && x[0][1] / v >= 2; }), c = b[0] / b[1]; return { ask: `Drug X: ${b[0]} mg in a ${b[1]} mL bag. The dose is ${d} mg/kg/hour and the patient weighs ${w} kg. What rate do you set?`, unit: 'mL/hour', answer: d * w / c, flip: c / (d * w), steps: `${b[0]} mg ÷ ${b[1]} mL = ${c} mg/mL. ${d} mg/kg/hour × ${w} kg = ${d * w} mg/hour. ${d * w} ÷ ${c} = ${nice(d * w / c)} mL/hour` }; },
    microrate: (r) => { const [m, w, y] = until(() => [pick(r, [2, 5, 10]), pick(r, [50, 60, 80, 100]), pick(r, [[50, 50], [100, 50]])], x => { const v = x[0] * x[1] * .06 * x[2][1] / x[2][0]; return v <= 25 && x[2][1] / v >= 2; }), c = y[0] / y[1], mgh = Math.round(m * w * 60) / 1000, a = Math.round(mgh / c * 1000) / 1000; return { ask: `Drug X runs at ${m} micrograms/kg/min. The patient weighs ${w} kg. The syringe has ${y[0]} mg in ${y[1]} mL. What rate do you set?`, unit: 'mL/hour', answer: a, steps: `${m} × ${w} = ${m * w} micrograms/min. × 60 = ${m * w * 60} micrograms/hour = ${nice(mgh)} mg/hour. ${nice(mgh)} ÷ ${c} mg/mL = ${nice(a)} mL/hour` }; }
  };
  // One idea first, then built on, then a twist, then the hardest to finish on.
  const ORDER = ['dose', 'units', 'divided', 'liquid', 'supply', 'strength', 'infusion', 'microrate'];
  const LABEL = { dose: 'Dose by weight', units: 'Units', divided: 'Divided doses', liquid: 'Liquid dose', supply: 'Total supply', strength: 'Strengths', infusion: 'Infusion rate', microrate: 'Syringe rate' };
  // Forgiving on how it is typed (spaces, commas, a trailing dot or zeros); strict on the value.
  const parse = (s, unit) => { s = String(s).replace(/[\s,]/g, ''); if (unit && s.toLowerCase().endsWith(unit.toLowerCase())) s = s.slice(0, -unit.length); /* the right unit typed after the number */ if (!/^\d*\.?\d*$/.test(s) || !/\d/.test(s)) return null; return parseFloat(s); };
  const same = (a, b) => a !== null && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
  // A wrong answer that has a likely reason says so, without giving the answer: a decimal place, a unit change, or a division the wrong way round.
  const slip = (v, q) => { const near = (x) => x > 0 && Math.abs(v - x) <= 0.006 * x, a = q.answer; return near(a * 1000) || near(a / 1000) ? 'That’s out by a thousand. Check your units.' : near(a * 10) || near(a / 10) || near(a * 100) || near(a / 100) ? 'Right digits, decimal point in the wrong place.' : q.flip && near(q.flip) ? 'That looks divided the wrong way round.' : ''; };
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
  return { Round, MAKE, ORDER, LABEL, parse, same, slip, rng, plan };
})();
