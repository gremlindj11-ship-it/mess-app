// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Shelf run, Golden Hour's third level (psa-plan.md Part 3, S2; pharmacy-game-teardown.md "S2 Shelf run").
// The verb is "find": a slip asks for one thing about one medicine. You look it up in your own BNF (another tab, the app,
// the book), come back, and tap the heading you found it under. Mess times the look-up and knows only the heading.
// Rules that must stay true (mess-game-builder skill, and Sofia's NEVER list):
// - Mess holds no BNF content and never links to the BNF (it is on the out list, tests/out-links.test.js). All it has is the
//   names of the headings on a drug page and a plain-words ask for each. It never says what the page says, and it never
//   says a medicine has or lacks anything: "Not on this page" is always an honest answer and is never marked wrong.
// - The drug names come from the list the Prescribing practice already offers (RX_OPTS.drug in data.js).
// - Finishing counts, right answers do not. A miss is never a punishment: the slip comes back once at the end, and after a
//   second miss the heading is shown. No score, streak or rank. Busy shows a stopwatch on each look-up; Calm shows none.
// - Each finished round is a "day": day 1 has five headings on the shelf and every day adds more, up to SHELF.DAYS.
// - Every jar is a real button with its name in words; the whole level works from the keyboard. With reduced motion nothing
//   slides. Sounds follow the Pharmacy's switch. State is in db.game.pharm.shelf; a finished round also counts as a round
//   worked in the room (db.game.pharm.shifts).
// OFF since 23 Dec 2026. A slip pairs any medicine with any heading, and nobody had compared those pairs with the real pages:
// Sofia was sent to look for clarithromycin's Contra-indications, a section its page does not have. It stays hidden until every
// slip is one Sofia has confirmed on her own BNF. window.MESS_SHELF_TEST = 1 opens it for the tests only.
const shelfOn = () => window.MESS_SHELF_TEST === 1;
const SHELF = (() => {
  // kind: [the heading as the BNF prints it, the ask in plain words ({d} is the medicine), a short name for the result]
  const KIND = {
    dose: ['Indications and dose', 'the usual adult dose of {d}', 'Dose'],
    side: ['Side-effects', 'a side effect of {d}', 'Side effects'],
    inter: ['Interactions', 'whether {d} clashes with another medicine', 'Clashes'],
    contra: ['Contra-indications', 'who must never be given {d}', 'Never give'],
    forms: ['Medicinal forms', 'what strengths {d} comes in', 'Strengths'],
    kidney: ['Renal impairment', 'what to do with {d} when the kidneys are struggling', 'Kidneys'],
    liver: ['Hepatic impairment', 'what to do with {d} when the liver is struggling', 'Liver'],
    preg: ['Pregnancy', 'whether {d} is all right in pregnancy', 'Pregnancy'],
    milk: ['Breast feeding', 'whether {d} is all right while breastfeeding', 'Breastfeeding'],
    monitor: ['Monitoring requirements', 'what to check or measure while someone is on {d}', 'Monitoring'],
    give: ['Directions for administration', 'how {d} should be given or taken', 'How to give'],
    tell: ['Patient and carer advice', 'what to tell the patient about {d}', 'What to tell them'],
    caution: ['Cautions', 'who needs extra care with {d}', 'Extra care'],
    safety: ['Important safety information', 'any safety alert on the page for {d}', 'Safety alert']
  };
  const DAYS = [['dose', 'side', 'inter', 'contra', 'forms'], ['kidney', 'liver', 'preg', 'milk'], ['monitor', 'give', 'tell'], ['caution', 'safety']];
  const N = 6, NONE = 'none';
  const day = (shifts) => Math.max(1, Math.min(DAYS.length, (Math.floor(Number(shifts)) || 0) + 1));
  const kindsFor = (d) => DAYS.slice(0, d).flat();
  const rng = (seed) => { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const shuffle = (r, xs) => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ask = (s) => 'Find ' + KIND[s.kind][1].replace('{d}', s.drug.toLowerCase()) + '.';
  // A round: N slips. Today's new headings come first in the draw, then ones that came back last time, then the rest.
  function plan(o) {
    const r = rng(o.seed), d = o.day, fresh = d > 1 ? DAYS[d - 1] : [], all = kindsFor(d), weak = (o.weak || []).filter(k => all.includes(k) && !fresh.includes(k));
    const rest = shuffle(r, all.filter(k => !fresh.includes(k) && !weak.includes(k))), kinds = [...shuffle(r, fresh), ...shuffle(r, weak), ...rest].slice(0, N);
    while (kinds.length < N) kinds.push(all[Math.floor(r() * all.length)]);
    const drugs = shuffle(r, o.drugs && o.drugs.length >= N ? o.drugs : ['Medicine A', 'Medicine B', 'Medicine C', 'Medicine D', 'Medicine E', 'Medicine F']);
    return shuffle(r, kinds).map((kind, i) => ({ kind, drug: drugs[i], tries: 0, ms: 0, result: null }));
  }
  class Round {
    constructor(o) { this.o = o; this.day = o.day; this.mode = o.mode === 'busy' ? 'busy' : 'calm'; this.all = plan(o); this.q = this.all.slice(); this.done = []; this.cur = null; this.phase = 'slip'; this.pick = null; this.next(true); }
    get jars() { return kindsFor(this.day); }
    emit(e, c) { if (this.o.on) this.o.on(e, c); }
    next(first) { if (!this.q.length) { this.cur = null; this.phase = 'over'; if (!first) this.emit('over'); return; } this.cur = this.q.shift(); this.phase = 'slip'; this.pick = null; this.t = 0; if (!first) this.emit('ask', this.cur); }
    start() { if (this.phase !== 'slip') return; this.phase = 'look'; this.t = 0; this.emit('look', this.cur); }
    tick(dt) { if (this.phase === 'look') this.t += dt; }
    // "none" (not on this page) is taken on trust and is never a miss: Mess cannot know what the page holds.
    answer(k) {
      const c = this.cur; if (this.phase !== 'look' || !c) return; this.pick = k; c.ms += this.t;
      if (k === NONE) { c.result = 'none'; this.done.push(c); this.phase = 'stamped'; return this.emit('none', c); }
      if (k === c.kind) { c.result = c.tries ? 'second' : 'first'; this.done.push(c); this.phase = 'stamped'; return this.emit('right', c); }
      c.tries++; if (c.tries >= 2) { c.result = 'shown'; this.done.push(c); this.phase = 'told'; return this.emit('shown', c); }
      this.q.push(c); this.phase = 'stamped'; this.emit('back', c);
    }
    quit() { if (this.phase === 'over') return; this.quitted = true; if (this.cur && !this.done.includes(this.cur)) this.q.unshift(this.cur); this.cur = null; this.phase = 'over'; this.emit('over'); }
    summary() {
      const left = this.all.filter(c => !this.done.includes(c)), rows = [...this.done.map(c => ({ kind: c.kind, label: KIND[c.kind][2], drug: c.drug, ms: c.ms, result: c.result })), ...left.map(c => ({ kind: c.kind, label: KIND[c.kind][2], drug: c.drug, ms: 0, result: 'left' }))], n = (x) => rows.filter(r => r.result === x).length;
      return { rows, first: n('first'), second: n('second'), shown: n('shown'), none: n('none'), left: n('left'), quit: !!this.quitted };
    }
  }
  return { KIND, DAYS, N, NONE, day, kindsFor, ask, plan, Round };
})();

let SHG = null;
const shView = () => { const c = db.game && db.game.pharm && db.game.pharm.shelf, o = c && typeof c === 'object' ? c : {}; return { shifts: Math.max(0, Math.floor(Number(o.shifts)) || 0), last: Array.isArray(o.last) ? o.last : [], weak: Array.isArray(o.weak) ? o.weak : [], best: o.best && typeof o.best === 'object' ? o.best : {} }; }; // read only
const shData = () => { const g = phData(); if (!g.pharm.shelf || typeof g.pharm.shelf !== 'object') g.pharm.shelf = { shifts: 0, last: [], weak: [], best: {} }; const c = g.pharm.shelf; c.shifts = Math.max(0, Math.floor(Number(c.shifts)) || 0); if (!Array.isArray(c.last)) c.last = []; if (!Array.isArray(c.weak)) c.weak = []; if (!c.best || typeof c.best !== 'object' || Array.isArray(c.best)) c.best = {}; return c; };
const shSecs = (ms) => (Math.round(ms / 100) / 10).toFixed(1) + ' s';
const shDrugs = () => (typeof RX_OPTS !== 'undefined' && Array.isArray(RX_OPTS.drug) ? RX_OPTS.drug : []).filter(d => typeof d === 'string' && /^[A-Za-z][A-Za-z -]{2,30}$/.test(d));
// The level's part of the Pharmacy room screen.
function shelfCard() {
  if (!shelfOn()) return '';
  const c = shView(), d = SHELF.day(c.shifts), all = c.shifts >= SHELF.DAYS.length, names = (a) => a.map(k => SHELF.KIND[k][0]).join(', '), last = c.last.filter(r => ['first', 'second', 'shown', 'none', 'left'].includes(r)), best = Object.entries(c.best).filter(([k, v]) => SHELF.KIND[k] && Number(v) > 0).sort((a, b) => a[1] - b[1]);
  return `<section class="phlevel" id="shlevel"><h2>Shelf run</h2><p class="m">Six look-ups. A slip asks for one thing about a medicine. Find it in your own BNF, then tap the heading you found it under. Mess holds the headings, never what the page says.</p>
<div class="row phgo"><button class="btn pri" data-a="shelfplay" data-v="calm"><span>Calm</span><small>No clock</small></button><button class="btn" data-a="shelfplay" data-v="busy"><span>Busy</span><small>Stopwatch</small></button></div>
<p class="s phnext" id="shday"><b>${all ? 'Every heading is on the shelf.' : `Day ${d} of ${SHELF.DAYS.length}.`}</b> ${all ? '' : `${c.shifts ? 'New today' : 'Today'}: ${esc(names(SHELF.DAYS[d - 1]))}.`}</p>
${best.length ? `<p class="s m shbest" id="shbest"><b>Quickest finds:</b> ${best.slice(0, 3).map(([k, v]) => `${esc(SHELF.KIND[k][2])} ${shSecs(v)}`).join(' · ')}</p>` : ''}
${c.shifts ? `<p class="s m phlast"><span class="gstamps sm" role="img" aria-label="Last round: ${last.filter(r => r === 'first').length} first go, ${last.filter(r => r === 'second').length} second go, ${last.filter(r => r === 'shown').length} shown, ${last.filter(r => r === 'none').length} not on the page">${last.map(r => `<span class="gst ${r}"></span>`).join('')}</span><span>${c.shifts} round${c.shifts === 1 ? '' : 's'} done</span></p>` : ''}</section>`;
}
function shelfPlay(mode) {
  if (!shelfOn()) return;
  if (SHG) shelfClose(true); if (typeof CHG !== 'undefined' && CHG) chartClose(true); if (typeof PHG !== 'undefined' && PHG) pharmClose(); if (SCN) sceneEnd();
  const still = phStill(), box = document.createElement('div'), k = phPet();
  box.id = 'gov'; box.className = 'gov shov' + (still ? ' rm' : ''); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Shelf run');
  box.innerHTML = `<div class="gwrap"><div class="gplay" id="gplay"><div class="gtop"><button class="gico" data-k="quit" aria-label="Leave the round">${GICO.x}</button><div class="gprog" id="gprog"></div><span class="gtopr"><button class="gico" data-k="rules" id="shrulesb" aria-label="How this works" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/></svg></button><button class="gico" data-k="sound" aria-label="Game sounds" aria-pressed="false">${GICO.note}</button></span></div>
<div class="gtools" id="shrules" hidden></div>
<div class="shdesk" id="shdesk"><div class="shslip" id="shslip"><small id="shagain"></small><p id="shask"></p><span class="shwatch" id="shwatch" role="timer" hidden></span><span class="cstamp" id="shstamp" aria-hidden="true"></span>${k ? `<span class="cpet shpet" id="shpet" aria-hidden="true">${petImg(k, 'idle', 1)}</span>` : ''}</div>
<button class="gcheck" data-k="go" id="shgo">I have my BNF open. Start</button>
<p class="shhow m" id="shhow">Look it up, come back, then tap where you found it.</p>
<div class="shjars" id="shjars" role="group" aria-label="The headings on a drug's page"></div>
<button class="gcheck ghost2 shnone" data-k="jar:none" id="shnone">Not on this page</button></div>
<p class="gsr" aria-live="polite" id="glive"></p>
<p class="cwhy" id="shwhy" hidden></p>
<button class="gcheck" data-k="next" id="gnext" hidden>Next</button></div>
<div class="gres" id="gres" hidden></div></div>`;
  document.body.appendChild(box); document.body.classList.add('govopen');
  const $g = (s) => box.querySelector(s), slip = $g('#shslip');
  const G = SHG = { box, mode, sfx: phSfx(), back: document.activeElement, last: 0, timers: [], busy: false };
  const snd = $g('[data-k="sound"]'); snd.setAttribute('aria-pressed', G.sfx.on); snd.classList.toggle('on', G.sfx.on);
  const later = (ms, fn) => { const id = setTimeout(() => { G.timers = G.timers.filter(x => x !== id); if (SHG === G) fn(); }, still ? Math.min(ms, 60) : ms); G.timers.push(id); };
  const say = (t) => { $g('#glive').textContent = t; };
  const jars = () => { const r = G.round, fresh = r.day > 1 ? SHELF.DAYS[r.day - 1] : []; $g('#shjars').innerHTML = r.jars.map(x => `<button class="shjar${fresh.includes(x) ? ' new' : ''}" data-k="jar:${x}">${esc(SHELF.KIND[x][0])}</button>`).join(''); };
  const show = () => {
    const r = G.round, look = r.phase === 'look';
    $g('#gprog').textContent = r.phase === 'over' ? '' : Math.min(r.all.length, r.done.length + 1) + ' of ' + r.all.length;
    box.querySelectorAll('.shjar, #shnone').forEach(b => { b.disabled = !look; });
    $g('#shgo').hidden = r.phase !== 'slip'; $g('#shhow').hidden = r.phase !== 'slip';
    const w = $g('#shwatch'); w.hidden = !(r.mode === 'busy' && (look || r.phase === 'stamped' || r.phase === 'told')); if (!w.hidden) { const t = shSecs(look ? r.t : r.cur ? r.cur.ms : 0); if (w.textContent !== t) w.textContent = t; }
  };
  const rules = () => { const d = G.round.day; $g('#shrules').innerHTML = `<p class="crulesh">Have your own BNF open somewhere else. Mess never shows it.</p><ul class="crules"><li>Read the slip, press Start, and go and find it.</li><li>Come back and tap the heading you found it under.</li><li>If the page has no such part, say so. That is a real answer.</li>${d > 1 ? `<li class="new">${esc(SHELF.DAYS[d - 1].map(x => SHELF.KIND[x][0]).join(', '))} <small>New today</small></li>` : ''}</ul><button class="gcheck ghost2" data-k="rules">Got it</button>`; };
  const cheer = () => { const p = $g('#shpet'); if (!p || !k) return; p.innerHTML = petImg(k, 'cheer', 1); later(900, () => { if (p.isConnected) p.innerHTML = petImg(k, 'idle', 1); }); };
  const leave = (done) => { G.busy = true; if (!still) slip.classList.add('cout'); later(260, () => { G.busy = false; slip.classList.remove('cout'); done(); }); };
  const mark = (kind, cls) => { const b = box.querySelector(`[data-k="jar:${kind}"]`); if (b) b.classList.add(cls); };
  const on = (e, c) => {
    const r = G.round, go = () => { r.next(); show(); if (r.phase === 'slip') $g('#shgo').focus(); };
    if (e === 'ask') { G.sfx.play('slide'); jars(); const st = $g('#shstamp'); st.className = 'cstamp'; st.textContent = ''; $g('#shask').textContent = SHELF.ask(c); $g('#shagain').textContent = c.tries ? 'Back again' : 'Slip'; $g('#shwhy').hidden = true; $g('#gnext').hidden = true; $g('#shnone').hidden = false; if (!still) { slip.classList.remove('cin'); void slip.offsetWidth; slip.classList.add('cin'); } say(SHELF.ask(c) + (c.tries ? ' Back again.' : '')); }
    if (e === 'look') { G.sfx.play('tap'); say('Clock started. Tap the heading when you have found it.'); const f = box.querySelector('.shjar'); if (f) f.focus(); }
    if (e === 'right') { const st = $g('#shstamp'); st.textContent = 'Found'; st.classList.add('on', 'ok'); mark(c.kind, 'found'); G.sfx.play('stamp'); cheer(); say('Found, under ' + SHELF.KIND[c.kind][0] + '.'); G.busy = true; later(800, () => leave(go)); }
    if (e === 'none') { const st = $g('#shstamp'); st.textContent = 'Not there'; st.classList.add('on'); G.sfx.play('later'); say('Noted: not on that page.'); G.busy = true; later(700, () => leave(go)); }
    if (e === 'back') { const st = $g('#shstamp'); st.textContent = 'Back later'; st.classList.add('on', 'no'); mark(r.pick, 'miss'); G.sfx.play('later'); say('Mess files that somewhere else. This slip comes back at the end.'); G.busy = true; later(800, () => leave(go)); }
    if (e === 'shown') { mark(c.kind, 'told'); const w = $g('#shwhy'), t = 'Mess files this under ' + SHELF.KIND[c.kind][0] + '. If your page puts it elsewhere, trust the page.'; w.textContent = t; w.hidden = false; say(t); $g('#shnone').hidden = true; $g('#gnext').hidden = false; $g('#gnext').focus(); }
    if (e === 'over') result();
    show();
  };
  const result = () => {
    const s = G.round.summary(), res = $g('#gres'), finished = !s.quit, g = phData(), sd = shData(), dayWas = G.round.day, timed = G.round.mode === 'busy', max = Math.max(1, ...s.rows.map(r => r.ms));
    const seen = s.rows.filter(r => r.result !== 'left'), past = [...new Set(s.rows.filter(r => r.result === 'second' || r.result === 'shown').map(r => r.kind))];
    if (seen.length) sd.weak = past;
    if (timed) s.rows.filter(r => r.result === 'first' && r.ms > 0).forEach(r => { if (!(Number(sd.best[r.kind]) > 0) || r.ms < sd.best[r.kind]) sd.best[r.kind] = Math.round(r.ms); });
    if (finished) { sd.shifts++; sd.last = s.rows.map(r => r.result); g.pharm.shifts = (Math.floor(Number(g.pharm.shifts)) || 0) + 1; G.sfx.play('done'); } // finishing counts; right answers do not
    save();
    const slow = seen.slice().sort((a, b) => b.ms - a.ms)[0], dn = SHELF.day(sd.shifts), more = finished && dn > dayWas ? SHELF.DAYS[dn - 1] : null;
    const smart = seen.length && (timed || past.length) ? `<p class="gsmart">${timed ? `<b>Longest look:</b> ${esc(slow.label)}, ${shSecs(slow.ms)}.` : ''}${past.length ? ` <b>Looked somewhere else first:</b> ${esc(past.map(x => SHELF.KIND[x][0]).join(', '))}.` : ''}</p>` : '';
    res.innerHTML = `<h2 tabindex="-1" id="gresh">${s.quit ? 'Left early' : 'Round done'}</h2>
<div class="gstamps" role="img" aria-label="${s.first} first go, ${s.second} second go, ${s.shown} shown, ${s.none} not on the page${s.left ? ', ' + s.left + ' for next time' : ''}">${s.rows.map((r, i) => `<span class="gst ${r.result}" style="--i:${i}"></span>`).join('')}</div>
<p class="gkeyline">${seen.length ? `<b>${s.first}</b> first go · <b>${s.second}</b> second go · <b>${s.shown}</b> shown${s.none ? ` · <b>${s.none}</b> not on the page` : ''}${s.left ? ` · <b>${s.left}</b> for next time` : ''}` : `<b>${s.left}</b> for next time`}</p>
${seen.length && timed ? `<h3>Time on each look-up</h3><div class="gbars">${seen.map((r, i) => `<div class="gbar"><span>${esc(r.label)}</span><span class="gbt"><i class="${r.result}" style="--w:${Math.max(.04, r.ms / max).toFixed(3)};--i:${i}"></i></span><span class="gbv">${shSecs(r.ms)}</span></div>`).join('')}</div>` : ''}${smart}
<p class="gsmart shtrust">Mess marked the heading only. What the page said is between you and the BNF.</p>
${more ? `<p class="gsmart" id="shmore"><b>Day ${dn} adds:</b> ${esc(more.map(x => SHELF.KIND[x][0]).join(', '))}.</p>` : ''}
<div class="gresb"><button class="gcheck" data-k="again">Another round</button><button class="gcheck ghost2" data-k="close">Back to the Pharmacy</button></div>`;
    res.hidden = false; $g('#gplay').hidden = true; if (still) res.classList.add('rm'); $g('#gresh').focus(); say('');
  };
  const begin = () => {
    G.timers.forEach(clearTimeout); G.timers = []; G.busy = false; $g('#gres').hidden = true; $g('#gplay').hidden = false; const sd = shData();
    G.round = new SHELF.Round({ day: SHELF.day(sd.shifts), weak: sd.weak, mode, drugs: shDrugs(), seed: window.MESS_SHELF_SEED || (Date.now() ^ (Math.random() * 1e9)) >>> 0 || 1, on });
    rules(); on('ask', G.round.cur);
    const first = !phData().seen['shelf' + G.round.day]; if (first) { phData().seen['shelf' + G.round.day] = true; save(); G.press('rules'); $g('#shrules button').focus(); } else $g('#shgo').focus(); // a new day's headings are shown once before its first slip
  };
  G.press = (key) => {
    const r = G.round;
    if (key === 'sound') { const g = phData(); g.sound = !g.sound; save(); G.sfx.set(g.sound); snd.setAttribute('aria-pressed', g.sound); snd.classList.toggle('on', g.sound); G.sfx.play('tap'); return; }
    if (key === 'rules') { const m = $g('#shrules'); m.hidden = !m.hidden; $g('#shrulesb').setAttribute('aria-expanded', !m.hidden); $g('#shdesk').inert = !m.hidden; if (m.hidden) $g('#shrulesb').focus(); return; }
    if (key === 'quit') return r.phase === 'over' ? shelfClose() : r.quit();
    if (key === 'close') return shelfClose();
    if (key === 'again') return begin();
    if (G.busy) return;
    if (key === 'next') { if (r.phase !== 'told') return; return leave(() => { r.next(); show(); if (r.phase === 'slip') $g('#shgo').focus(); }); }
    if (key === 'go') return r.start();
    if (key.startsWith('jar:')) r.answer(key.slice(4));
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b && !b.disabled) G.press(b.dataset.k); });
  G.key = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || document.getElementById('mailov')) return;
    if (e.key === 'Escape') { if (!$g('#shrules').hidden) G.press('rules'); else G.press('quit'); }
    else if (e.key === 'Tab') { const all = [...box.querySelectorAll('button, a[href]')].filter(b => !b.disabled && b.offsetParent !== null), i = all.indexOf(document.activeElement); (all[(i + (e.shiftKey ? -1 : 1) + all.length) % all.length] || all[0]).focus(); }
    else return;
    e.preventDefault(); e.stopPropagation();
  };
  document.addEventListener('keydown', G.key, true);
  G.pop = () => shelfClose(); addEventListener('popstate', G.pop);
  // The stopwatch runs on real time, so it keeps counting while the student is away in another tab looking it up.
  G.frame = (now) => { if (SHG !== G) return; const dt = G.last ? now - G.last : 16; G.last = now; const r = G.round; if (r && r.phase === 'look' && !window.MESS_PHARM_HOLD) { r.tick(dt); if (r.mode === 'busy') show(); } G.raf = requestAnimationFrame(G.frame); };
  begin(); G.raf = requestAnimationFrame(G.frame);
}
function shelfClose(quiet) {
  const G = SHG; if (!G) return; SHG = null; G.sfx.rest(); cancelAnimationFrame(G.raf); G.timers.forEach(clearTimeout); document.removeEventListener('keydown', G.key, true); removeEventListener('popstate', G.pop); G.box.remove(); document.body.classList.remove('govopen');
  if (quiet) return;
  const g = phData(), after = () => { if ($('#pharm')) render(); const b = document.querySelector('[data-a="shelfplay"]'); if (b) b.focus(); };
  if (g.pharm.shifts > 0 && !g.seen.pharm2) { g.seen.pharm2 = true; save(); phScene(2, after); } else after();
}
// For tests and the playtest script.
function shelfState() { const G = SHG; if (!G) return null; const r = G.round, c = r.cur; return { mode: r.mode, day: r.day, phase: r.phase, busy: G.busy, kind: c ? c.kind : null, drug: c ? c.drug : null, tries: c ? c.tries : 0, done: r.done.length, left: r.q.length, jars: r.jars, t: r.t, plan: r.all.map(x => x.kind) }; }
Object.assign(act, { shelfplay: (v) => shelfPlay(v === 'busy' ? 'busy' : 'calm') });
