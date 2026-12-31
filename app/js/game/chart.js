// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Chart scan, the Pharmacy's second level (psa-plan.md Part 3, S3; pharmacy-game-teardown.md "S3 Chart scan").
// The verb is "stamp": a drug chart comes to the hatch, you tap the slip and send the chart back, or sign it if there is none.
// Rules that must stay true (mess-game-builder skill):
// - Nothing clinical. Every drug is made up ("Drug X"), and a slip is only ever paperwork: a box left empty, a name that
//   does not match the wristband, or a line written twice. The level never says a dose, route or drug is right or wrong.
// - Finishing counts, right answers do not. A miss is never a punishment: the chart comes back once at the end, and after
//   a second miss the slip is shown. No score, no streak, nothing to lose.
// - Each finished round is a "day": day 1 has two checks and every day adds more, up to CHART.DAYS. The checks for today
//   are always one tap away (the list button). Slips that got past you last round turn up once more the next round.
// - Every box is a real button with a name in words; the whole level works from the keyboard. With reduced motion nothing slides.
// - Sounds follow the Pharmacy's switch (off until pressed). State is in db.game.pharm.chart; a finished round also counts
//   as a round worked in the room (db.game.pharm.shifts), which is what fixes the room up.
const CHART = (() => {
  const LABEL = { date: 'Start date', sign: 'Signature', unit: 'Unit', route: 'Route', freq: 'How often', allergy: 'Allergies', name: 'Name', twice: 'Written twice', none: 'Nothing wrong' };
  const RULE = { date: 'Every line has a start date.', sign: 'Every line is signed.', unit: 'Every dose has a unit.', route: 'Every line says the route.', freq: 'Every line says how often.', allergy: 'The allergies box is filled in.', name: 'The name matches the wristband.', twice: 'No drug is written twice.' };
  const DAYS = [['date', 'sign'], ['unit', 'route'], ['freq', 'allergy'], ['name'], ['twice']];
  const N = 8, BUSY = 180000;
  const day = (shifts) => Math.max(1, Math.min(DAYS.length, (Math.floor(Number(shifts)) || 0) + 1));
  const kindsFor = (d) => DAYS.slice(0, d).flat();
  const rng = (seed) => { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const SUR = ['Okafor', 'Whitfield', 'Begum', 'Kowalski', 'Mensah', 'Hartley', 'Castellano', 'Lindqvist', 'Abernathy', 'Thackeray', 'Olawale', 'Fairweather'];
  const DRUG = ['Drug X', 'Drug Y', 'Drug Q', 'Drug Z', 'Drug W', 'Drug J', 'Drug V', 'Drug F'];
  // Made-up drugs, but an amount and unit that could sit on that route, so nothing right looks wrong (24 Dec: "75 g inhaled").
  const MG = [['5', 'mg'], ['10', 'mg'], ['20', 'mg'], ['25', 'mg'], ['40', 'mg'], ['50', 'mg'], ['100', 'mg'], ['250', 'mg'], ['500', 'mg'], ['1', 'g'], ['25', 'micrograms'], ['50', 'micrograms'], ['100', 'micrograms']];
  const AMOUNT = { 'by mouth': [...MG, ['5', 'mL'], ['10', 'mL']], 'into a vein': MG, 'under the skin': MG.filter(x => x[1] === 'mg' && +x[0] <= 100), inhaled: [['50', 'micrograms'], ['100', 'micrograms'], ['200', 'micrograms'], ['250', 'micrograms']], 'on the skin': [['1', 'g'], ['2', 'g'], ['5', 'g']] };
  const ROUTE = ['by mouth', 'into a vein', 'under the skin', 'inhaled', 'on the skin'], FREQ = ['once a day', 'twice a day', 'three times a day', 'every 8 hours', 'at night', 'every morning'];
  const SIGN = ['J. Marsh', 'P. Adeyemi', 'R. Solberg', 'T. Whelan', 'M. Castro'], ALLERGY = ['None known', 'None known', 'Drug K', 'Drug B'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // One letter of a surname changed, so the two names look alike at a glance.
  const near = (s, rnd) => { const v = 'aeiou', i = 1 + Math.floor(rnd() * (s.length - 2)), c = s[i]; let r = c; const pool = v.includes(c) ? v : 'lnrstm'; while (r === c) r = pool[Math.floor(rnd() * pool.length)]; return s.slice(0, i) + r + s.slice(i + 1); };
  // The eight charts of a round: the day's new checks at least once, last round's misses once more, two with nothing wrong.
  function plan(d, weak, rnd) {
    const all = kindsFor(d), fresh = DAYS[d - 1], out = ['none', 'none', ...fresh];
    (Array.isArray(weak) ? weak : []).filter(k => all.includes(k)).slice(0, 3).forEach(k => out.push(k));
    let guard = 0; while (out.length < N && guard++ < 200) { const k = all[Math.floor(rnd() * all.length)]; if (out.filter(x => x === k).length < 2 || all.length < 4) out.push(k); }
    out.length = Math.min(out.length, N);
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }
  function make(kind, d, rnd, today) {
    const pick = (a) => a[Math.floor(rnd() * a.length)], n = Math.min(5, 2 + d) - (rnd() < .4 ? 1 : 0), t0 = today || new Date();
    const drugs = DRUG.slice().sort(() => rnd() - .5).slice(0, n), sur = pick(SUR), ini = 'ABDEGHJKLMNPRST'[Math.floor(rnd() * 15)];
    const lines = drugs.map((drug) => { const dt = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() - Math.floor(rnd() * 4)); const route = pick(ROUTE), [dose, unit] = pick(AMOUNT[route]); return { drug, dose, unit, route, freq: pick(FREQ), date: dt.getDate() + ' ' + MON[dt.getMonth()], sign: pick(SIGN) }; });
    const c = { kind, name: ini + '. ' + sur, band: ini + '. ' + sur, allergy: pick(ALLERGY), lines, at: null, also: null, ms: 0, tries: 0, result: null };
    const li = Math.floor(rnd() * lines.length);
    if (['date', 'sign', 'unit', 'route', 'freq'].includes(kind)) { lines[li][kind] = ''; c.at = li; }
    if (kind === 'allergy') c.allergy = '';
    if (kind === 'name') c.band = ini + '. ' + near(sur, rnd);
    if (kind === 'twice') { let o = Math.floor(rnd() * (lines.length - 1)); if (o >= li) o++; lines[o].drug = lines[li].drug; c.at = Math.min(li, o); c.also = Math.max(li, o); }
    return c;
  }
  // Is this box the slip? A box is 'name', 'band', 'allergy' or '<line>.<field>'.
  function hit(c, box) {
    const m = /^(\d+)\.(\w+)$/.exec(box || ''), line = m ? +m[1] : -1, field = m ? m[2] : box;
    if (c.kind === 'none') return false;
    if (c.kind === 'allergy') return box === 'allergy';
    if (c.kind === 'name') return box === 'name' || box === 'band';
    if (c.kind === 'twice') return line === c.at || line === c.also; // anywhere on either of the two lines
    return line === c.at && (field === c.kind || (c.kind === 'unit' && field === 'dose'));
  }
  const spot = (c) => c.kind === 'none' ? [] : c.kind === 'allergy' ? ['allergy'] : c.kind === 'name' ? ['name', 'band'] : c.kind === 'twice' ? [c.at + '.drug', c.also + '.drug'] : [c.at + '.' + c.kind];
  function why(c) {
    const n = c.at + 1;
    return { none: 'Nothing was wrong with this one. It could be signed.', date: `Line ${n} has no start date.`, sign: `Line ${n} is not signed.`, unit: `Line ${n} has a dose with no unit.`, route: `Line ${n} does not say the route.`, freq: `Line ${n} does not say how often.`, allergy: 'The allergies box is empty.', name: `The chart says ${c.name}. The wristband says ${c.band}.`, twice: c.kind === 'twice' ? `${c.lines[c.at].drug} is written on lines ${n} and ${c.also + 1}.` : '' }[c.kind];
  }
  // A round: charts in turn; a miss goes to the back once; a second miss is shown. on(event, chart) tells the screen.
  function Round(o) {
    const rnd = rng(o.seed), d = o.day;
    this.day = d; this.mode = o.mode; this.on = o.on || (() => {}); this.clock = o.mode === 'busy' ? BUSY : 0; this.t = 0;
    this.all = plan(d, o.weak, rnd).map(k => make(k, d, rnd, o.today)); this.q = this.all.slice(); this.done = []; this.cur = this.q.shift(); this.pick = ''; this.phase = 'scan'; this.wasQuit = false; this.timeUp = false;
  }
  Round.prototype.select = function (box) { if (this.phase !== 'scan') return; this.pick = this.pick === box ? '' : box; this.on('pick', this.cur); };
  Round.prototype.answer = function (sign) {
    if (this.phase !== 'scan') return; const c = this.cur;
    if (!sign && !this.pick) return this.on('empty', c);
    const ok = sign ? c.kind === 'none' : hit(c, this.pick);
    if (ok) { c.result = c.tries ? 'second' : 'first'; c.signed = !!sign; this.phase = 'move'; return this.on('right', c); }
    c.tries++;
    if (c.tries === 1) { this.q.push(c); this.phase = 'move'; return this.on('back', c); }
    c.result = 'shown'; this.phase = 'told'; this.on('shown', c);
  };
  Round.prototype.next = function () {
    if (this.phase === 'over') return; const c = this.cur; if (c && c.result) this.done.push(c);
    this.pick = ''; this.cur = this.q.shift() || null;
    if (!this.cur) { this.phase = 'over'; return this.on('over'); }
    this.phase = 'scan'; this.on('ask', this.cur);
  };
  Round.prototype.tick = function (dt) {
    if (this.phase === 'over') return; if (this.cur && this.phase === 'scan') this.cur.ms += dt;
    if (this.clock) { this.t += dt; if (this.t >= this.clock) { this.timeUp = true; this.end(); } }
  };
  Round.prototype.end = function () { if (this.phase === 'over') return; const c = this.cur; if (c && c.result && !this.done.includes(c)) this.done.push(c); this.phase = 'over'; this.cur = null; this.on('over'); };
  Round.prototype.quit = function () { this.wasQuit = true; this.end(); };
  Round.prototype.summary = function () {
    const rows = this.all.map(c => ({ kind: c.kind, label: LABEL[c.kind], result: c.result || 'left', ms: c.ms })), n = (r) => rows.filter(x => x.result === r).length;
    return { rows, first: n('first'), second: n('second'), shown: n('shown'), left: n('left'), quit: this.wasQuit, timeUp: this.timeUp };
  };
  return { LABEL, RULE, DAYS, N, BUSY, day, kindsFor, plan, make, hit, spot, why, rng, Round };
})();

let CHG = null;
const chView = () => { const c = db.game && db.game.pharm && db.game.pharm.chart, o = c && typeof c === 'object' ? c : {}; return { shifts: Math.max(0, Math.floor(Number(o.shifts)) || 0), last: Array.isArray(o.last) ? o.last : [], weak: Array.isArray(o.weak) ? o.weak : [] }; }; // read only: the room screen saves nothing
const chData = () => { const g = phData(); if (!g.pharm.chart || typeof g.pharm.chart !== 'object') g.pharm.chart = { shifts: 0, last: [], weak: [] }; const c = g.pharm.chart; c.shifts = Math.max(0, Math.floor(Number(c.shifts)) || 0); if (!Array.isArray(c.last)) c.last = []; if (!Array.isArray(c.weak)) c.weak = []; return c; };
// The level's part of the Pharmacy room screen.
function chartCard() {
  const c = chView(), d = CHART.day(c.shifts), all = c.shifts >= CHART.DAYS.length, weak = c.weak.filter(k => CHART.LABEL[k] && k !== 'none'), names = (a) => a.map(k => CHART.LABEL[k].toLowerCase()).join(' and '), last = c.last.filter(r => ['first', 'second', 'shown', 'left'].includes(r));
  return `<section class="phlevel" id="chlevel"><h2>Chart scan</h2><p class="m">Eight drug charts. Tap the slip and send the chart back, or sign it if there is none. Every drug on them is made up.</p>
<div class="row phgo"><button class="btn pri" data-a="chartplay" data-v="calm"><span>Calm</span><small>No clock</small></button><button class="btn" data-a="chartplay" data-v="busy"><span>Busy</span><small>3 minutes</small></button></div>
<p class="s phnext" id="chday"><b>${all ? 'All eight checks are in.' : `Day ${d} of ${CHART.DAYS.length}.`}</b> ${all ? '' : `${c.shifts ? 'New today' : 'Today'}: ${esc(names(CHART.DAYS[d - 1]))}.`}${weak.length ? ` More ${esc(names(weak))} this round.` : ''}</p>
${c.shifts ? `<p class="s m phlast"><span class="gstamps sm" role="img" aria-label="Last round: ${last.filter(r => r === 'first').length} first go, ${last.filter(r => r === 'second').length} second go, ${last.filter(r => r === 'shown').length} shown">${last.map(r => `<span class="gst ${r}"></span>`).join('')}</span><span>${c.shifts} round${c.shifts === 1 ? '' : 's'} done</span></p>` : ''}</section>`;
}
function chartPlay(mode) {
  if (CHG) chartClose(true); if (typeof PHG !== 'undefined' && PHG) pharmClose(); if (SCN) sceneEnd();
  const still = phStill(), box = document.createElement('div'), k = phPet();
  box.id = 'gov'; box.className = 'gov chov' + (still ? ' rm' : ''); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Chart scan');
  box.innerHTML = `<div class="gwrap"><div class="gplay" id="gplay"><div class="gtop"><button class="gico" data-k="quit" aria-label="Leave the round">${GICO.x}</button><div class="gprog" id="gprog"></div><span class="gtopr"><button class="gico" data-k="rules" id="crulesb" aria-label="Today's checks" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/></svg></button><button class="gico" data-k="sound" aria-label="Game sounds" aria-pressed="false">${GICO.note}</button></span></div>
<div class="gtools" id="crules" hidden></div>
<div class="gclock" id="gclock" role="timer" hidden>${ghClockSvg()}<b id="gtime"></b><span class="gcbar"><i></i></span><small id="gtea"></small></div>
<div class="cdesk" id="cdesk"><div class="cbandrow"><span class="cbandl">Wristband</span><button class="cband cbox" data-k="box:band" id="cband"></button>${k ? `<span class="cpet" id="cpet" aria-hidden="true">${petImg(k, 'idle', 1)}</span>` : ''}</div>
<div class="cpaper" id="cpaper"></div></div>
<p class="gsr" aria-live="polite" id="glive"></p>
<p class="cwhy" id="cwhy" hidden></p>
<div class="cbtns" id="cbtns"><button class="gcheck cback" data-k="send" id="csend">Send back</button><button class="gcheck csign" data-k="sign" id="csign">Sign it</button></div>
<button class="gcheck" data-k="next" id="gnext" hidden>Next</button></div>
<div class="gres" id="gres" hidden></div></div>`;
  document.body.appendChild(box); document.body.classList.add('govopen');
  const $g = (s) => box.querySelector(s), paper = $g('#cpaper');
  const G = CHG = { box, mode, sfx: phSfx(), back: document.activeElement, last: 0, timers: [], busy: false };
  const snd = $g('[data-k="sound"]'); snd.setAttribute('aria-pressed', G.sfx.on); snd.classList.toggle('on', G.sfx.on);
  const later = (ms, fn) => { const id = setTimeout(() => { G.timers = G.timers.filter(x => x !== id); if (CHG === G) fn(); }, still ? Math.min(ms, 60) : ms); G.timers.push(id); };
  const say = (t) => { $g('#glive').textContent = t; };
  const cell = (id, label, text, cls) => `<button class="cbox ${cls || ''}${text ? '' : ' cblank'}" data-k="box:${id}" aria-label="${esc(label)}: ${text ? esc(text) : 'blank'}" aria-pressed="false">${text ? esc(text) : '&nbsp;'}</button>`;
  const draw = (c) => {
    $g('#cband').textContent = c.band; $g('#cband').setAttribute('aria-label', 'Wristband: ' + c.band); $g('#cband').setAttribute('aria-pressed', 'false');
    paper.className = 'cpaper'; paper.innerHTML = `<div class="chead"><b>Drug chart</b><small id="cagain">${c.tries ? 'Back again' : ''}</small>${typeof sugBtn === 'function' ? sugBtn('Chart scan', 'chart.day' + G.round.day, 'chart') : ''}</div>
<div class="crow2"><span class="cl">Name</span>${cell('name', 'Name', c.name, 'cname')}<span class="cl">Allergies</span>${cell('allergy', 'Allergies', c.allergy, 'call')}</div>
<ol class="clines">${c.lines.map((l, i) => `<li><span class="cn" aria-hidden="true">${i + 1}</span><div class="cline">${cell(i + '.drug', `Line ${i + 1}, drug`, l.drug, 'cdrug')}${cell(i + '.dose', `Line ${i + 1}, dose`, l.dose, 'cdose')}${cell(i + '.unit', `Line ${i + 1}, unit`, l.unit, 'cunit')}${cell(i + '.route', `Line ${i + 1}, route`, l.route, 'croute')}${cell(i + '.freq', `Line ${i + 1}, how often`, l.freq, 'cfreq')}${cell(i + '.date', `Line ${i + 1}, start date`, l.date, 'cdate')}${cell(i + '.sign', `Line ${i + 1}, signed by`, l.sign, 'csig')}</div></li>`).join('')}</ol>
<span class="cstamp" id="cstamp" aria-hidden="true"></span><span class="ctag" id="ctag" aria-hidden="true">Back later</span>`;
    if (!still) { paper.classList.add('cin'); }
  };
  const show = () => {
    const r = G.round, scan = r.phase === 'scan';
    $g('#gprog').textContent = r.phase === 'over' ? '' : Math.min(r.all.length, r.done.length + 1) + ' of ' + r.all.length;
    box.querySelectorAll('.cbox').forEach(b => { const on = b.dataset.k === 'box:' + r.pick && (scan || !r.cur || r.cur.kind !== 'none'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = !scan; });
    $g('#csend').disabled = !scan; $g('#csign').disabled = !scan; $g('#csend').classList.toggle('ready', scan && !!r.pick);
    const ck = $g('#gclock'); ck.hidden = !r.clock; if (r.clock) { const left = Math.max(0, r.clock - r.t), part = left / r.clock, sec = Math.ceil(left / 1000), tm = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), steam = String(part > .66 ? 3 : part > .33 ? 2 : part > .08 ? 1 : 0); ck.style.setProperty('--left', part); if ($g('#gtime').textContent !== tm) { $g('#gtime').textContent = tm; ck.setAttribute('aria-label', Math.floor(sec / 60) + ' minutes ' + sec % 60 + ' seconds left'); } if (ck.dataset.steam !== steam) { ck.dataset.steam = steam; $g('#gtea').textContent = GH_LIGHT[+steam]; } ck.classList.toggle('late', sec <= 30); }
  };
  const rules = () => { const d = G.round.day; $g('#crules').innerHTML = `<p class="crulesh">The hatch sends a chart back for any of these. Otherwise, sign it.</p><ul class="crules">${CHART.DAYS.slice(0, d).map((ks, i) => ks.map(x => `<li${i === d - 1 && d > 1 ? ' class="new"' : ''}>${esc(CHART.RULE[x])}${i === d - 1 && d > 1 ? ' <small>New today</small>' : ''}</li>`).join('')).join('')}</ul><button class="gcheck ghost2" data-k="rules">Got it</button>`; };
  const cheer = () => { const p = $g('#cpet'); if (!p || !k) return; p.innerHTML = petImg(k, 'cheer', 1); later(900, () => { if (p.isConnected) p.innerHTML = petImg(k, 'idle', 1); }); };
  const leave = (done) => { G.busy = true; if (!still) paper.classList.add('cout'); later(260, () => { G.busy = false; done(); }); };
  const on = (e, c) => {
    const r = G.round, go = () => { r.next(); show(); };
    if (e === 'pick') G.sfx.play('tap');
    if (e === 'empty') { const b = $g('#csend'); b.classList.remove('gshake'); void b.offsetWidth; b.classList.add('gshake'); say('Tap the slip first, or sign the chart.'); }
    if (e === 'ask') { G.sfx.play('slide'); draw(c); $g('#cwhy').hidden = true; $g('#gnext').hidden = true; $g('#cbtns').hidden = false; say(`Chart for ${c.name}. ${c.lines.length} lines.${c.tries ? ' Back again.' : ''}`); }
    if (e === 'right') { const st = $g('#cstamp'); st.textContent = c.signed ? 'Signed' : 'Sent back'; st.classList.add('on', c.signed ? 'ok' : 'no'); CHART.spot(c).forEach(id => { const b = box.querySelector(`[data-k="box:${id}"]`); if (b) b.classList.add('found'); }); G.sfx.play('stamp'); cheer(); say(c.signed ? 'Signed. Nothing was wrong.' : 'Sent back. ' + CHART.why(c)); G.busy = true; later(c.signed ? 700 : 1100, () => leave(go)); }
    if (e === 'back') { $g('#ctag').classList.add('on'); G.sfx.play('later'); say('Not that. This chart comes back at the end.'); G.busy = true; later(800, () => leave(go)); }
    if (e === 'shown') { CHART.spot(c).forEach(id => { const b = box.querySelector(`[data-k="box:${id}"]`); if (b) b.classList.add('told'); }); const w = $g('#cwhy'); w.textContent = CHART.why(c); w.hidden = false; say(CHART.why(c)); $g('#cbtns').hidden = true; $g('#gnext').hidden = false; $g('#gnext').focus({ preventScroll: true }); w.scrollIntoView({ block: 'nearest' }); }
    if (e === 'over') result();
    show();
  };
  const secs = (ms) => (Math.round(ms / 100) / 10).toFixed(1) + ' s';
  const result = () => {
    const s = G.round.summary(), res = $g('#gres'), finished = !s.quit, g = phData(), cd = chData(), dayWas = G.round.day, max = Math.max(1, ...s.rows.map(r => r.ms));
    const seen = s.rows.filter(r => r.result !== 'left'), past = [...new Set(s.rows.filter(r => r.result === 'second' || r.result === 'shown').map(r => r.kind))];
    if (seen.length) cd.weak = past.filter(x => x !== 'none');
    if (finished) { cd.shifts++; cd.last = s.rows.map(r => r.result); g.pharm.shifts = (Math.floor(Number(g.pharm.shifts)) || 0) + 1; G.sfx.play('done'); } // finishing counts; right answers do not
    save();
    const slow = seen.slice().sort((a, b) => b.ms - a.ms)[0], dn = CHART.day(cd.shifts), more = finished && dn > dayWas ? CHART.DAYS[dn - 1] : null;
    const smart = seen.length ? `<p class="gsmart"><b>Longest look:</b> ${esc(slow.label)}, ${secs(slow.ms)}.${past.length ? ` <b>Got past you first time:</b> ${esc(past.map(x => CHART.LABEL[x]).join(', '))}.` : ''}</p>` : '';
    res.innerHTML = `<h2 tabindex="-1" id="gresh">${s.quit ? 'Left early' : s.timeUp ? 'Hatch shut' : 'Round done'}</h2>
<div class="gstamps" role="img" aria-label="${s.first} first go, ${s.second} second go, ${s.shown} shown${s.left ? ', ' + s.left + ' for next time' : ''}">${s.rows.map((r, i) => `<span class="gst ${r.result}" style="--i:${i}"></span>`).join('')}</div>
<p class="gkeyline">${seen.length ? `<b>${s.first}</b> first go · <b>${s.second}</b> second go · <b>${s.shown}</b> shown${s.left ? ` · <b>${s.left}</b> for next time` : ''}` : `<b>${s.left}</b> for next time`}</p>
${seen.length ? `<h3>Time on each chart</h3><div class="gbars">${seen.map((r, i) => `<div class="gbar"><span>${esc(r.label)}</span><span class="gbt"><i class="${r.result}" style="--w:${Math.max(.04, r.ms / max).toFixed(3)};--i:${i}"></i></span><span class="gbv">${secs(r.ms)}</span></div>`).join('')}</div>${smart}` : ''}
${more ? `<p class="gsmart" id="cmore"><b>Day ${dn} adds:</b> ${esc(more.map(x => CHART.LABEL[x].toLowerCase()).join(' and '))}.</p>` : ''}
${finished && g.pharm.shifts > 1 && g.pharm.shifts <= restoreState('pharm', 99).total ? `<p class="gfixed"><span class="gpips" aria-hidden="true"><i class="on"></i></span><span><b>Fixed while you worked:</b> ${esc(restoreState('pharm', g.pharm.shifts).last.name)}.</span></p>` : ''}
<div class="gresb"><button class="gcheck" data-k="again">Another round</button><button class="gcheck ghost2" data-k="close">Back to the Pharmacy</button></div>`;
    res.hidden = false; $g('#gplay').hidden = true; if (still) res.classList.add('rm'); $g('#gresh').focus(); say('');
  };
  const begin = () => {
    G.timers.forEach(clearTimeout); G.timers = []; G.busy = false; $g('#gres').hidden = true; $g('#gplay').hidden = false; const cd = chData();
    G.round = new CHART.Round({ day: CHART.day(cd.shifts), weak: cd.weak, mode, seed: window.MESS_CHART_SEED || (Date.now() ^ (Math.random() * 1e9)) >>> 0 || 1, on });
    rules(); on('ask', G.round.cur);
    const first = !phData().seen['chart' + G.round.day]; if (first) { phData().seen['chart' + G.round.day] = true; save(); G.press('rules'); $g('#crules button').focus(); } else $g('#cband').focus(); // a new day's checks are shown once before its first chart
  };
  G.press = (key) => {
    const r = G.round;
    if (key === 'sound') { const g = phData(); g.sound = !g.sound; save(); G.sfx.set(g.sound); snd.setAttribute('aria-pressed', g.sound); snd.classList.toggle('on', g.sound); G.sfx.play('tap'); return; }
    if (key === 'rules') { const m = $g('#crules'); m.hidden = !m.hidden; $g('#crulesb').setAttribute('aria-expanded', !m.hidden); ['#cdesk', '#cbtns'].forEach(x => { $g(x).inert = !m.hidden; }); if (m.hidden) $g('#crulesb').focus(); return; }
    if (key === 'quit') return r.phase === 'over' ? chartClose() : r.quit();
    if (key === 'close') return chartClose();
    if (key === 'again') return begin();
    if (G.busy) return;
    if (key === 'next') { if (r.phase !== 'told') return; return leave(() => { r.next(); show(); const b = $g('#cband'); if (r.phase === 'scan' && b) b.focus(); }); }
    if (key === 'send') return r.answer(false);
    if (key === 'sign') return r.answer(true);
    if (key.startsWith('box:')) r.select(key.slice(4));
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b && !b.disabled) G.press(b.dataset.k); });
  G.key = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || document.getElementById('mailov')) return;
    if (e.key === 'Escape') { if (!$g('#crules').hidden) G.press('rules'); else G.press('quit'); }
    else if (e.key === 'Tab') { const all = [...box.querySelectorAll('button, a[href]')].filter(b => !b.disabled && b.offsetParent !== null), i = all.indexOf(document.activeElement); (all[(i + (e.shiftKey ? -1 : 1) + all.length) % all.length] || all[0]).focus(); }
    else return;
    e.preventDefault(); e.stopPropagation();
  };
  document.addEventListener('keydown', G.key, true);
  G.pop = () => chartClose(); addEventListener('popstate', G.pop);
  G.frame = (now) => { if (CHG !== G) return; const dt = G.last ? Math.min(50, now - G.last) : 16; G.last = now; const r = G.round; if (r && r.phase !== 'over' && !window.MESS_PHARM_HOLD && $g('#crules').hidden) { r.tick(dt); if (r.clock) show(); } G.raf = requestAnimationFrame(G.frame); };
  begin(); G.raf = requestAnimationFrame(G.frame);
}
function chartClose(quiet) {
  const G = CHG; if (!G) return; CHG = null; G.sfx.rest(); cancelAnimationFrame(G.raf); G.timers.forEach(clearTimeout); document.removeEventListener('keydown', G.key, true); removeEventListener('popstate', G.pop); G.box.remove(); document.body.classList.remove('govopen');
  if (quiet) return;
  const g = phData(), after = () => { if ($('#pharm')) render(); const b = document.querySelector('[data-a="chartplay"]'); if (b) b.focus(); };
  if (g.pharm.shifts > 0 && !g.seen.pharm2) { g.seen.pharm2 = true; save(); phScene(2, after); } else after(); // the shutter opens after the first finished round in the room
}
// For tests and the playtest script.
function chartState() { const G = CHG; if (!G) return null; const r = G.round, c = r.cur; return { mode: r.mode, day: r.day, phase: r.phase, busy: G.busy, pick: r.pick, kind: c ? c.kind : null, spot: c ? CHART.spot(c) : [], tries: c ? c.tries : 0, done: r.done.length, left: r.q.length, plan: r.all.map(x => x.kind), clock: r.clock, t: r.t }; }
Object.assign(act, { chartplay: (v) => chartPlay(v === 'busy' ? 'busy' : 'calm') });
