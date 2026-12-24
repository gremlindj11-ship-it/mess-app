// Bedside (19 Dec 2026, Sofia "Yesss" to games-upgrade-teardown.md 4-6): a patient you clerk yourself.
// Ask, Examine (tap the body; every spot is also a button), Order (results come back on a game clock),
// Call, Decide, then a minute-by-minute debrief. Plays case cards from assets/cases.js (format:
// build-app/games/bedside/teardown.md). Only cards whose status is "checked" and whose every clinical
// line carries its quote are played; with none, the mode is hidden. Scripted worsening never ends in death.
// Game minutes per action, never real seconds. No streaks, no scores to beat, no doses.
const BS_COST = { ask: 1, exam: 2, ord: 1, call: 3 };
const BS_TABS = [['ask', 'Ask'], ['exam', 'Examine'], ['ord', 'Order'], ['call', 'Call'], ['dec', 'Decide']];
const BS_GROUPS = { complaint: 'The problem', history: 'Their history', meds: 'Medicines', social: 'Life at home', family: 'Family', other: 'Anything else' };
const BS_TESTS = { bedside: 'At the bedside', bloods: 'Bloods', imaging: 'Scans and X-rays', other: 'Other' };
// Where each exam region sits on the body picture (viewBox 0 0 100 200)
const BS_BODY = { head: [50, 18, 'Head'], eyes: [50, 16, 'Eyes'], neck: [50, 38, 'Neck'], chest: [50, 62, 'Chest'], heart: [44, 64, 'Heart'], lungs: [58, 60, 'Lungs'], abdomen: [50, 92, 'Tummy'], arms: [20, 86, 'Arms'], hands: [14, 112, 'Hands'], legs: [40, 160, 'Legs'], feet: [40, 192, 'Feet'], neuro: [62, 22, 'Nerves'], skin: [76, 120, 'Skin'], general: [80, 30, 'General look'] };
const BS_SAY = {
  lub: { start: 'I will keep the monitor company. Someone has to.', caught: 'Caught it. Somewhere a registrar is quietly relieved.', miss: 'Not this time. Cases get written up because people miss them.' },
  zip: { start: 'Go. I have read the obs twice already.', caught: 'Done. Faster than the vending machine.', miss: 'Missed. The next bay is already waiting. So am I.' },
  nox: { start: 'Night shift. I am not helping. I am supervising.', caught: 'Caught it. Shame nobody else is awake to hear about it.', miss: 'Missed. In good company: someone wrote a paper about missing it.' }
};
const bsData = () => { if (!db.game || typeof db.game !== 'object') db.game = {}; const g = db.game; if (!g.bside || typeof g.bside !== 'object') g.bside = { seen: {} }; if (!g.bside.seen || typeof g.bside.seen !== 'object') g.bside.seen = {}; return g.bside; };
const bsCase = () => bsCases().find(c => c.id === (ui.bs && ui.bs.id)) || null;
const bsHM = (c, m) => { const [h, mm] = String((c.patient && c.patient.clock) || '22:00').split(':').map(Number), t = (h || 0) * 60 + (mm || 0) + m; return String(Math.floor(t / 60) % 24).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
const bsStill = () => (typeof petStill === 'function' && petStill()) || (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
const bsPet = (k) => { if (typeof petOn !== 'function' || !petOn()) return ''; const s = BS_SAY[db.pet.kind] || BS_SAY.lub; return `<div class="bspet">${petImg(db.pet.kind, k === 'miss' ? 'sad' : 'happy', 2)}<p>${esc(s[k])}</p></div>`; };
// Today's patient (games-upgrade-teardown.md 4.2 and 8): one case a day, the same for everyone, picked by the date.
// No streak counter, no scores to beat; the share card shows how you got there, never the answer.
const bsDay = () => { const n = (typeof window !== 'undefined' && window.MESS_TEST_DAY) || new Date(); const d = new Date(n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function bsToday() { const cs = bsCases().slice().sort((a, b) => (a.id < b.id ? -1 : 1)); if (!cs.length) return null; const k = Math.floor(Date.UTC(...bsDay().split('-').map((x, i) => i === 1 ? x - 1 : +x)) / 864e5); return cs[((k % cs.length) + cs.length) % cs.length]; }
function bsShare(c, S) { const kA = (c.ask || []).filter(a => a.key), kE = (c.exam || []).filter(a => a.key), kT = (c.tests || []).filter(t => t.key), g = (id) => bsKnown(S, id) ? '🟩' : '⬜', caught = S.dx === c.dx.right && S.who === c.dispo.right;
  const d = new Date(bsDay()), when = d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
  return ['Mess · Today\'s patient · ' + when, 'Asked   ' + (kA.map(a => g(a.id)).join('') || '·'), 'Looked  ' + (kE.map(a => g(a.id)).join('') || '·'), 'Tested  ' + (kT.map(t => { const r = S.orders[t.id]; return r && r.ready ? '🟩 at +' + r.at + ' min' : '⬜'; }).join(' ') || '·'), (caught ? 'Caught it' : 'Next time') + '   messmed.co.uk'].join('\n'); }
function bsNew(id, daily) { ui.bs = { id, daily: daily || null, view: 'bay', min: 0, done: {}, orders: {}, calls: {}, log: [], tab: 'ask', last: null, worse: [], obs: null, dx: null, who: null, region: null, counted: false }; }
// What the patient knows that you have found, by id (asked, examined, or a test that is back)
const bsKnown = (S, id) => !!(S.done[id] || (S.orders[id] && S.orders[id].ready));
function bsSpend(c, m, what, key, kind, note) { const S = ui.bs; S.min += m; S.log.push({ t: S.min, what, key: !!key, kind, note }); bsTick(c); }
function bsTick(c) {
  const S = ui.bs;
  for (const t of c.tests || []) { const r = S.orders[t.id]; if (r && !r.ready && S.min >= r.at) { r.ready = true; S.log.push({ t: r.at, what: t.label + ' back: ' + t.res, key: !!t.key, kind: 'res', id: t.id }); } }
  (c.worsen || []).forEach((w, i) => { if (S.worse.includes(i) || S.min < (w.at || 0) || (w.unless || []).some(id => bsKnown(S, id))) return; S.worse.push(i); S.obs = Object.assign({}, S.obs || {}, w.obs || {}); S.log.push({ t: S.min, what: w.say, ev: true, kind: 'ev' }); S.last = { who: 'nurse', ev: true, txt: w.say }; });
  S.log.sort((a, b) => a.t - b.t);
}
const bsObs = (c) => { const o = Object.assign({}, c.obs || {}, (ui.bs && ui.bs.obs) || {}), hi = new Set([...(c.obs && c.obs.high) || [], ...Object.keys((ui.bs && ui.bs.obs) || {})]); return [['hr', 'HR'], ['bp', 'BP'], ['rr', 'RR'], ['spo2', 'SpO₂'], ['temp', 'Temp'], ['gcs', 'GCS']].filter(([k]) => o[k] != null && o[k] !== '').map(([k, n]) => `<div class="bsv${hi.has(k) ? ' hi' : ''}"><b>${esc(o[k])}</b><span>${n}</span></div>`).join(''); };
// The bay: a small pixel room. Every spot you can tap is also a tab or a button below it.
function bsBayDraw() {
  const cv = $('#bscv'); if (!cv) return; const x = cv.getContext('2d'), R = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); }, S = ui.bs || {};
  R('#1b2a55', 0, 0, 192, 112); for (let i = 0; i < 192; i += 16) R('#203161', i, 0, 1, 70); R('#3a4a78', 0, 70, 192, 42);
  R('#0e1838', 64, 8, 44, 22); R('#f3f0d0', 98, 12, 4, 4); R('#8a96b5', 4, 4, 40, 2); for (let i = 0; i < 5; i++) R(i % 2 ? '#f48fb1' : '#f6a5bf', 6 + i * 6, 6, 6, 54);
  R('#5c6a93', 52, 46, 70, 6); R('#e9eef8', 52, 52, 70, 22); R('#8fc3ff', 72, 54, 50, 18); R('#6fa8ee', 72, 70, 50, 4); R('#3b476e', 54, 74, 4, 12); R('#3b476e', 116, 74, 4, 12); R('#dfe5f3', 56, 48, 22, 8);
  R('#f0c7a4', 62, 44, 14, 13); R('#6b4a35', 61, 42, 16, 5); R('#7a5040', 65, 50, 3, 1); R('#7a5040', 71, 50, 3, 1);
  R('#9aa6c4', 150, 18, 2, 40); R('#26304f', 140, 22, 36, 26); R('#0b1328', 142, 24, 32, 18);
  const ph = S.ph || 0; for (let i = 0; i < 32; i++) { const t = (i + ph) % 16; R(S.worse && S.worse.length ? '#ff8aa6' : '#3ee08f', 142 + i, t === 6 ? 27 : t === 7 ? 38 : t === 8 ? 31 : 33, 1, 1); }
  R('#2a375f', 0, 84, 40, 28); R('#16213f', 8, 80, 12, 5); R('#e8505b', 14, 81, 4, 2); R('#aab4cc', 130, 20, 1, 56); R('#dbe9ff', 126, 20, 8, 10);
}
function bsBody(c) {
  const regs = [...new Set((c.exam || []).map(e => e.region || 'general'))].filter(r => BS_BODY[r]);
  return `<svg class="bsbody" viewBox="0 0 100 200" role="group" aria-label="Tap where to examine"><g class="bsfig" aria-hidden="true"><circle cx="50" cy="18" r="13"/><rect x="44" y="30" width="12" height="10" rx="3"/><rect x="30" y="40" width="40" height="70" rx="12"/><rect x="16" y="44" width="11" height="66" rx="5"/><rect x="73" y="44" width="11" height="66" rx="5"/><rect x="33" y="108" width="15" height="86" rx="6"/><rect x="52" y="108" width="15" height="86" rx="6"/></g>${regs.map(r => { const [cx, cy, n] = BS_BODY[r], on = ui.bs.region === r, all = (c.exam || []).filter(e => (e.region || 'general') === r).every(e => ui.bs.done[e.id]); return `<g class="bsdot${on ? ' on' : ''}${all ? ' did' : ''}" data-k="reg" data-v="${esc(r)}" role="button" tabindex="0" aria-label="Examine: ${esc(n)}"><circle cx="${cx}" cy="${cy}" r="9"/><circle cx="${cx}" cy="${cy}" r="3.2"/></g>`; }).join('')}</svg>`;
}
function bsSayHTML() { const L = ui.bs.last; if (!L) return ''; const c = bsCase(), who = L.who === 'pt' ? ((c.patient.initials) || 'Pt') : L.who === 'you' ? 'You' : L.who === 'nurse' ? 'Nurse' : L.who; return `<div class="bssay${L.ev ? ' ev' : ''}${L.who === 'pt' ? '' : ' staff'}" role="status"><span class="bsface">${esc(who)}</span><p>${esc(L.txt)}</p></div>`; }
function bsPanel(c) {
  const S = ui.bs, chip = (k, it, extra) => `<button class="bschip${S.done[it.id] || (k === 'ord' && S.orders[it.id]) ? ' done' : ''}" data-k="${k}" data-v="${esc(it.id)}">${esc(it.label)}${extra || ''}</button>`;
  if (S.tab === 'ask') { const g = {}; (c.ask || []).forEach(a => (g[a.group || 'other'] = g[a.group || 'other'] || []).push(a)); return `<p class="bshint">Ask ${esc(c.patient.name)}. ${BS_COST.ask} game minute each. Asking again is free.</p>${Object.keys(g).map(k => `<h3 class="bsgh">${esc(BS_GROUPS[k] || k)}</h3><div class="bschips">${g[k].map(a => chip('ask', a)).join('')}</div>`).join('')}${bsSayHTML()}`; }
  if (S.tab === 'exam') { const list = (c.exam || []).filter(e => !S.region || (e.region || 'general') === S.region); return `<div class="bsexam">${bsBody(c)}<div><p class="bshint">Tap the body or pick below. ${BS_COST.exam} game minutes each.${S.region ? ` <button class="bslink" data-k="reg" data-v="">Show everything</button>` : ''}</p><div class="bschips">${list.map(e => chip('exam', e)).join('')}</div></div></div>${S.lastExam ? `<div class="bssay staff" role="status"><span class="bsface">You</span><p>${esc(S.lastExam)}</p></div>` : ''}${bsSayHTML()}`; }
  if (S.tab === 'ord') { const g = {}; (c.tests || []).forEach(t => (g[t.group || 'other'] = g[t.group || 'other'] || []).push(t)); const ks = Object.keys(S.orders), pend = ks.filter(id => !S.orders[id].ready);
    return `<p class="bshint">Results come back on the game clock.</p>${Object.keys(g).map(k => `<h3 class="bsgh">${esc(BS_TESTS[k] || k)}</h3><div class="bschips">${g[k].map(t => chip('ord', t, `<small>${t.wait >= 600 ? 'tomorrow' : t.wait + ' min'}</small>`)).join('')}</div>`).join('')}${ks.length ? `<h3 class="bsgh">Your tests</h3><ul class="bsres">${ks.map(id => { const t = c.tests.find(x => x.id === id), r = S.orders[id]; return `<li><span>${esc(t.label)}</span>${r.ready ? `<b>${esc(t.res)}${t.flag ? ` <em class="bsflag">${esc(t.flag)}</em>` : ''}</b>` : `<i>back at ${bsHM(c, r.at)}</i>`}</li>`; }).join('')}</ul>` : ''}${pend.length ? `<button class="btn" data-k="wait">Wait for the next result</button>` : ''}${bsSayHTML()}`; }
  if (S.tab === 'call') return `<p class="bshint">Phone someone. ${BS_COST.call} game minutes.</p><div class="bschips">${(c.calls || []).map(k => `<button class="bschip" data-k="call" data-v="${esc(k.id)}">${esc(k.label)}</button>`).join('')}</div>${bsSayHTML()}`;
  const ready = S.dx !== null && S.who !== null;
  return `<h3 class="bsq">What do you think it is?</h3>${c.dx.options.map((d, i) => `<button class="bsopt" data-k="dx" data-v="${i}" aria-pressed="${S.dx === i}">${esc(d)}</button>`).join('')}<h3 class="bsq">Who sees ${esc(c.patient.name)} now?</h3>${c.dispo.options.map(o => `<button class="bsopt" data-k="who" data-v="${esc(o.id)}" aria-pressed="${S.who === o.id}">${esc(o.label)}</button>`).join('')}<div class="bsrow"><button class="btn pri" data-k="hand"${ready ? '' : ' disabled'}>Hand over</button><span class="bshint">${ready ? 'This ends the case.' : 'Pick both to hand over.'}</span></div>${bsSayHTML()}`;
}
function bsNotes(c) { const L = ui.bs.log.filter(l => l.kind !== 'wait' && l.note !== false); return `<div class="bsnotes"><h3>Your notes</h3>${L.length ? `<ol>${L.map(l => `<li class="${l.ev ? 'bsev' : ''}"><time>${bsHM(c, l.t)}</time>${esc(l.note || l.what)}</li>`).join('')}</ol>` : '<p class="bshint">Nothing yet. Start anywhere.</p>'}</div>`; }
function bsBay(c) {
  const S = ui.bs;
  return `<div class="bsbay"><div class="bsleft"><div class="bsscene"><canvas id="bscv" width="192" height="112" aria-hidden="true"></canvas><span class="bsclock" aria-live="polite">${bsHM(c, S.min)}<small>+${S.min} min</small></span>
<button class="bshot" data-k="tab" data-v="ask" aria-label="Talk to ${esc(c.patient.name)}" style="left:30%;top:36%;width:30%;height:24%"></button><button class="bshot" data-k="tab" data-v="exam" aria-label="Examine ${esc(c.patient.name)}" style="left:60%;top:46%;width:16%;height:22%"></button><button class="bshot" data-k="tab" data-v="ord" aria-label="Order tests" style="left:64%;top:14%;width:9%;height:30%"></button><button class="bshot" data-k="tab" data-v="call" aria-label="Use the phone" style="left:2%;top:68%;width:14%;height:16%"></button></div>
<div class="bsvit" aria-label="Observations">${bsObs(c)}</div></div>
<div class="bsright"><div class="bstabs" role="tablist">${BS_TABS.map(([k, l]) => `<button role="tab" data-k="tab" data-v="${k}" aria-selected="${S.tab === k}">${l}</button>`).join('')}</div><div class="bspanel" role="tabpanel">${bsPanel(c)}</div>${bsNotes(c)}
<p class="bsquit"><button class="bslink" data-k="quit">Leave the bay</button> <span class="bshint">Saved. You can come back to ${esc(c.patient.name)}.</span></p></div></div>`;
}
function bsStart() {
  const cs = bsCases(), d = bsData(), saved = d.cur && cs.find(c => c.id === d.cur.id);
  const T = bsToday(), td = d.daily && d.daily.date === bsDay() ? d.daily : null;
  const today = T ? `<div class="bscard bstoday"><span class="bstag">Today's patient</span><h2>${esc(T.patient.name)}, ${esc(T.patient.age)}</h2><p>${esc(T.patient.intro)}</p>${td ? `<p class="bshint">Done for today${td.caught ? ', and you caught it' : ''}. A new patient tomorrow. Everyone gets the same one.</p><pre class="bsshare">${esc(td.share)}</pre><div class="bsrow"><button class="btn" data-k="copy">Copy for a friend</button><button class="btn" data-k="open" data-v="${esc(T.id)}">See them again</button></div>` : `<p class="bshint">One patient a day, the same for everyone. About 5 minutes.</p><div class="bsrow"><button class="btn pri" data-k="today">See today's patient</button></div>`}</div>` : '';
  return `<div class="bsstart">${bsPet('start')}${today}${saved ? `<div class="bscard"><span class="bstag">Still in the bay</span><h2>${esc(saved.patient.name)}, ${esc(saved.patient.age)}</h2><p>${esc(saved.patient.intro)}</p><div class="bsrow"><button class="btn pri" data-k="resume">Back to ${esc(saved.patient.name)}</button><button class="btn" data-k="drop">Start again</button></div></div>` : ''}
${cs.map((c, i) => `<div class="bscard"><span class="bstag">${d.seen[c.id] ? 'Seen before' : 'Real published case'}</span><h2>Bay ${i + 1}: ${esc(c.patient.name)}, ${esc(c.patient.age)}</h2><p>${esc(c.patient.intro)}</p>${c.missedInRealLife ? '<p class="bshint">In real life, the first team went down the wrong path.</p>' : ''}<p class="bshint">Ask, look, test, then decide. Every move costs game minutes, not real ones.</p><div class="bsrow"><button class="btn${saved || T ? '' : ' pri'}" data-k="open" data-v="${esc(c.id)}">Go to bay ${i + 1}</button></div></div>`).join('')}</div>`;
}
function bsDebrief(c) {
  const S = ui.bs, right = S.dx === c.dx.right, team = S.who === c.dispo.right, caught = right && team, kA = (c.ask || []).filter(a => a.key), kE = (c.exam || []).filter(a => a.key), kT = (c.tests || []).filter(t => t.key), got = (L) => L.filter(a => bsKnown(S, a.id)).length;
  const bar = (n, a, b) => `<div class="bsbar"><span>${n}</span><span class="t"><i style="--w:${b ? Math.round(a / b * 100) : 0}%"></i></span><span>${a}/${b}</span></div>`;
  const tests = kT.map(t => { const r = S.orders[t.id]; return `<div class="bsbar"><span>${esc(t.label)}</span><span class="${r && r.ready ? 'bshint' : 'bsmiss'}">${r && r.ready ? 'back at ' + bsHM(c, r.at) + ' (+' + r.at + ' min)' : 'Not done'}</span><span></span></div>`; }).join('');
  const low = (c.tests || []).filter(t => t.low && S.orders[t.id]);
  const missed = [...kA, ...kE].filter(a => !S.done[a.id]);
  const fix = (tag, what) => typeof sugBtn === 'function' ? sugBtn(c.patient.name + ' (Bedside)', 'case.' + c.id + '.' + tag, what) : '';
  return `<div class="bsdeb">${bsPet(caught ? 'caught' : 'miss')}<div class="bscard"><span class="bstag">${caught ? 'Caught it' : 'Not this time'}</span><h2 class="bsbig">${caught ? 'You caught it at ' + bsHM(c, S.min) : right ? 'Right idea, wrong door' : 'Not this time'}</h2><p>${caught ? (S.worse.length ? 'It had started to slip before you got there. Earlier next time.' : 'Sorted before anything slipped.') : right ? 'You named it, then sent them the wrong way.' : 'Easy to walk past.' + (c.missedInRealLife ? ' The first real team did too.' : '')}</p>
<div class="bsbars">${bar('Key history', got(kA), kA.length)}${bar('Key exam', got(kE), kE.length)}${bar('What it is', right ? 1 : 0, 1)}${bar('Right team', team ? 1 : 0, 1)}${tests}</div>
<h3>Your shift, minute by minute</h3><ol class="bstl">${S.log.filter(l => l.kind !== 'wait').map(l => `<li class="${l.ev ? 'bsev' : l.key ? 'bskey' : ''}"><time>${bsHM(c, l.t)}</time><span>${esc(l.what)}</span></li>`).join('')}</ol>
${missed.length ? `<h3>What you missed</h3><ul class="bsmissed">${missed.map(a => `<li><details><summary>${esc(a.label)}</summary><p>${esc(a.say || a.res)}</p><p class="bsquote">“${esc(a.q)}” ${fix(a.id, 'fact')}</p></details></li>`).join('')}</ul>` : ''}
${low.length ? `<p class="bshint">Didn't change anything here: ${low.map(t => esc(t.label)).join(', ')}.</p>` : ''}</div>
<div class="bscard"><h3>The answer</h3><p><b>${esc(c.dx.options[c.dx.right])}</b>. ${esc((c.dispo.options.find(o => o.id === c.dispo.right) || {}).label || '')}.</p>
${c.real && c.real.text ? `<details><summary>What happened in the real case</summary><p>${esc(c.real.text)}</p>${(c.real.q || []).map(q => `<p class="bsquote">“${esc(q)}”</p>`).join('')}</details>` : ''}
${(c.learn || []).filter(l => typeof STORY === 'object' && STORY[l.topic]).map(l => `<p><button class="bslink" data-k="learn" data-v="${esc(l.topic)}">Read the Mess story: ${esc(l.topic)}</button></p>`).join('')}
<p class="bssrc">${esc(c.source && c.source.cite || '')} ${esc(c.source && c.source.licence || '')}.${c.source && c.source.via ? ' Case adapted via ' + esc(c.source.via) + '.' : ''} Patient name made up. ${fix('case', 'case')}</p></div>
${S.daily ? `<div class="bscard"><h3>Today's patient: share without spoilers</h3><pre class="bsshare">${esc(bsShare(c, S))}</pre><div class="bsrow"><button class="btn" data-k="copy">Copy for a friend</button></div><p class="bshint">No streaks, no scores to beat. Friends get the same patient today.</p></div>` : ''}${typeof restoreStrip === 'function' && typeof ocGame === 'function' ? restoreStrip('ward', ocGame().ward.shifts) : ''}
<div class="bsrow"><button class="btn" data-k="again">See ${esc(c.patient.name)} again</button><button class="btn pri" data-k="list">Next bay</button></div></div>`;
}
function bsDone(c) { const S = ui.bs; S.view = 'deb'; if (!S.counted) { S.counted = true; const d = bsData(); d.seen[c.id] = (d.seen[c.id] || 0) + 1; delete d.cur; if (S.daily === bsDay() && !(d.daily && d.daily.date === S.daily)) d.daily = { date: S.daily, caught: S.dx === c.dx.right && S.who === c.dispo.right, share: bsShare(c, S) }; if (typeof ocGame === 'function') { const g = ocGame(); g.ward.shifts = (Math.floor(g.ward.shifts) || 0) + 1; } save(); } }
function bsKeep() { const S = ui.bs; if (!S || S.view !== 'bay') return; const d = bsData(); d.cur = { id: S.id, s: JSON.parse(JSON.stringify(S)) }; save(); }
function bsPress(k, v) {
  const c = bsCase(), S = ui.bs;
  if (k === 'open') { bsNew(v); bsKeep(); return bsPaint(); }
  if (k === 'today') { const T = bsToday(); if (!T) return; bsNew(T.id, bsDay()); bsKeep(); return bsPaint(true); }
  if (k === 'copy') { const t = (bsData().daily || {}).share || (c && S ? bsShare(c, S) : ''), done = (m) => { const b = document.querySelector('#bside [data-k="copy"]'); if (b) { b.textContent = m; setTimeout(() => { if (b.isConnected) b.textContent = 'Copy for a friend'; }, 2200); } };
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { navigator.share({ text: t }).catch(() => {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => done('Copied'), () => done('Select the text to copy')); else done('Select the text to copy'); return; }
  if (k === 'resume') { const d = bsData(); ui.bs = Object.assign({}, d.cur.s); return bsPaint(); }
  if (k === 'drop') { delete bsData().cur; save(); return bsPaint(); }
  if (k === 'list' || k === 'quit') { if (k === 'quit') bsKeep(); ui.bs = null; return bsPaint(); }
  if (!c || !S) return;
  if (k === 'tab') { S.tab = v; S.last = null; S.lastExam = null; }
  if (k === 'reg') { S.tab = 'exam'; S.region = v || null; }
  if (k === 'ask') { const a = c.ask.find(x => x.id === v); if (!S.done[a.id]) { S.done[a.id] = 1; bsSpend(c, BS_COST.ask, 'Asked: ' + a.label, a.key, 'ask', a.note || a.label); } S.last = { who: 'pt', txt: a.say }; }
  if (k === 'exam') { const a = c.exam.find(x => x.id === v); if (!S.done[a.id]) { S.done[a.id] = 1; bsSpend(c, BS_COST.exam, 'Examined: ' + a.label, a.key, 'exam', a.res); } S.lastExam = a.res; S.last = null; }
  if (k === 'ord') { const t = c.tests.find(x => x.id === v); if (!S.orders[t.id]) { bsSpend(c, BS_COST.ord, 'Ordered: ' + t.label, false, 'ord'); S.orders[t.id] = { at: S.min + (t.wait || 0), ready: false }; bsTick(c); } }
  if (k === 'wait') { const p = Object.values(S.orders).filter(r => !r.ready); if (p.length) { const to = Math.min(...p.map(r => r.at)); S.min = Math.max(S.min, to); S.log.push({ t: S.min, what: 'Waited', kind: 'wait' }); bsTick(c); } }
  if (k === 'call') { const x = c.calls.find(y => y.id === v), after = (x.after || []).length && x.after.every(id => bsKnown(S, id)); bsSpend(c, BS_COST.call, 'Called: ' + x.label, false, 'call'); S.calls[x.id] = S.min; S.last = { who: x.label, txt: after && x.sayAfter ? x.sayAfter : x.say }; }
  if (k === 'dx') S.dx = +v; if (k === 'who') S.who = v;
  if (k === 'hand') { if (S.dx === null || S.who === null) return; bsDone(c); }
  if (k === 'again') { bsNew(c.id); }
  if (k === 'learn') { if (typeof act.topicopen === 'function') return act.topicopen(v); }
  bsKeep(); bsPaint(k === 'tab' || k === 'hand' || k === 'again');
}
let BS_LOOP = null;
function bsPaint(top) {
  const box = $('#bside'); if (!box) return; const c = bsCase(), S = ui.bs;
  box.innerHTML = `<h1 class="bsh">Bedside</h1>` + (!c || !S ? bsStart() : S.view === 'deb' ? bsDebrief(c) : bsBay(c));
  if (c && S && S.view === 'bay') { bsBayDraw(); if (!BS_LOOP && !bsStill()) BS_LOOP = setInterval(() => { if (!$('#bscv') || !ui.bs) { clearInterval(BS_LOOP); BS_LOOP = null; return; } ui.bs.ph = ((ui.bs.ph || 0) + 1) % 16; bsBayDraw(); }, 120); }
  if (top) { box.scrollIntoView({ block: 'start' }); const f = box.querySelector('.bsbig, [aria-selected="true"], h2'); if (f) { f.tabIndex = -1; try { f.focus({ preventScroll: true }); } catch (e) { } } }
}
function bsRoom(box) {
  if (box.dataset.on) return; box.dataset.on = '1';
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b || b.disabled) return; if (b.tagName === 'A') return; e.preventDefault(); bsPress(b.dataset.k, b.dataset.v); });
  box.addEventListener('keydown', (e) => { const b = e.target.closest('g[data-k]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); bsPress(b.dataset.k, b.dataset.v); } });
  bsPaint();
}
if (typeof window !== 'undefined') window.__bs = { press: bsPress };
