// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Bedside (19 Dec 2026, Sofia "Yesss" to games-upgrade-teardown.md 4-6): a patient you clerk yourself.
// Ask, Examine (tap the body; every spot is also a button), Order (results come back on a game clock),
// Call, Decide, then a minute-by-minute debrief. Plays case cards from assets/cases.js (format:
// build-app/games/bedside/teardown.md). Only cards whose status is "checked" and whose every clinical
// line carries its quote are played; with none, the mode is hidden. Scripted worsening never ends in death.
// Game minutes per action, never real seconds. No streaks, no scores to beat, no doses.
// Each case is adapted from a published report under CC BY 4.0, which asks for its authors, a link to it, a link to the licence and a note that it was changed.
const bsLink = (x) => { const u = x && String(x.url || ''); return /^https:\/\//.test(u) && !outSite(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">Read the report ↗</a>. ` : ''; };
const bsLic = (x) => { const l = x && String(x.licence || ''); return l === 'CC BY 4.0' ? '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0 ↗</a>' : esc(l); };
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
// The bay: the painted room (game/bay.js). Every spot you can tap is also a tab or a button below it.
// Who is in the bed is only a picture, never a clue: hair and skin per card, or by age for a new one.
const BS_WHO = { 'addison-tb-1': { hair: 'black', skin: 1 }, 'dissection-legs-1': { hair: 'brown' }, 'heatstroke-1': { hair: 'grey', skin: 2 }, 'pe-syncope-1': { hair: 'grey' }, 'posterior-mi-1': { hair: 'fair' }, 'sah-missed-1': { hair: 'brown' } };
let BS_T = 0;
function bsBayDraw() {
  const cv = $('#bscv'), c = bsCase(); if (!cv || !c || typeof bayScene !== 'function') return; const S = ui.bs || {}, hr = parseInt(bsHM(c, 0), 10), p = c.patient || {};
  bayScene(cv.getContext('2d'), Object.assign({ hair: p.age >= 60 ? 'grey' : 'brown', long: p.sex === 'F' }, BS_WHO[c.id], { t: BS_T, still: bsStill(), worse: !!(S.worse && S.worse.length), day: hr >= 8 && hr < 16 }));
}
function bsBody(c) {
  const regs = [...new Set((c.exam || []).map(e => e.region || 'general'))].filter(r => BS_BODY[r]);
  return `<svg class="bsbody" viewBox="0 0 100 200" role="group" aria-label="Tap where to examine"><g class="bsfig" aria-hidden="true"><circle cx="50" cy="18" r="13"/><rect x="44" y="30" width="12" height="10" rx="3"/><rect x="30" y="40" width="40" height="70" rx="12"/><rect x="16" y="44" width="11" height="66" rx="5"/><rect x="73" y="44" width="11" height="66" rx="5"/><rect x="33" y="108" width="15" height="86" rx="6"/><rect x="52" y="108" width="15" height="86" rx="6"/></g>${regs.map(r => { const [cx, cy, n] = BS_BODY[r], on = ui.bs.region === r, all = (c.exam || []).filter(e => (e.region || 'general') === r).every(e => ui.bs.done[e.id]); return `<g class="bsdot${on ? ' on' : ''}${all ? ' did' : ''}" data-k="reg" data-v="${esc(r)}" role="button" tabindex="0" aria-label="Examine: ${esc(n)}"><circle class="bshit" cx="${cx}" cy="${cy}" r="16"/><circle cx="${cx}" cy="${cy}" r="9"/><circle cx="${cx}" cy="${cy}" r="3.2"/></g>`; }).join('')}</svg>`;
}
function bsSayHTML() { const L = ui.bs.last; if (!L) return ''; const c = bsCase(), who = L.who === 'pt' ? ((c.patient.initials) || 'Pt') : L.who === 'you' ? 'You' : L.who === 'nurse' ? 'Nurse' : L.who; return `<div class="bssay${L.ev ? ' ev' : ''}${L.who === 'pt' ? '' : ' staff'}" role="status"><span class="bsface">${esc(who)}</span><p>${esc(L.txt)}</p></div>`; }
// Who answers: a question that names someone ("Paramedics: what happened?") is theirs, and a patient too drowsy to talk (a GCS of 8 or less in the case) never speaks.
const bsAwake = (c) => !(Number((c.obs || {}).gcs) <= 8), bsWho = (c, a) => (/^([A-Z][a-z]+): /.exec(a.label) || [])[1] || (bsAwake(c) ? 'pt' : 'Notes');
function bsPanel(c) {
  const S = ui.bs, chip = (k, it, extra) => `<button class="bschip${S.done[it.id] || (k === 'ord' && S.orders[it.id]) ? ' done' : ''}" data-k="${k}" data-v="${esc(it.id)}">${esc(it.label)}${extra || ''}</button>`;
  if (S.tab === 'ask') { const g = {}; (c.ask || []).forEach(a => (g[a.group || 'other'] = g[a.group || 'other'] || []).push(a)); return `<p class="bshint">${bsAwake(c) ? `Ask ${esc(c.patient.name)}.` : `${esc(c.patient.name)} can’t answer. Ask who came in with them, or check the notes.`} ${BS_COST.ask} game minute each. Asking again is free.</p>${Object.keys(g).map(k => `<h3 class="bsgh" aria-level="2">${esc(BS_GROUPS[k] || k)}</h3><div class="bschips">${g[k].map(a => chip('ask', a)).join('')}</div>`).join('')}${bsSayHTML()}`; }
  if (S.tab === 'exam') { const list = (c.exam || []).filter(e => !S.region || (e.region || 'general') === S.region); return `<div class="bsexam">${bsBody(c)}<div><p class="bshint">Tap the body or pick below. ${BS_COST.exam} game minutes each.${S.region ? ` <button class="bslink" data-k="reg" data-v="">Show everything</button>` : ''}</p><div class="bschips">${list.map(e => chip('exam', e)).join('')}</div></div></div>${S.lastExam ? `<div class="bssay staff" role="status"><span class="bsface">You</span><p>${esc(S.lastExam)}</p></div>` : ''}${bsSayHTML()}`; }
  if (S.tab === 'ord') { const g = {}; (c.tests || []).forEach(t => (g[t.group || 'other'] = g[t.group || 'other'] || []).push(t)); const ks = Object.keys(S.orders), pend = ks.filter(id => !S.orders[id].ready);
    return `<p class="bshint">Results come back on the game clock.</p>${Object.keys(g).map(k => `<h3 class="bsgh" aria-level="2">${esc(BS_TESTS[k] || k)}</h3><div class="bschips">${g[k].map(t => chip('ord', t, `<small>${t.wait >= 600 ? 'tomorrow' : t.wait + ' min'}</small>`)).join('')}</div>`).join('')}${ks.length ? `<h3 class="bsgh" aria-level="2">Your tests</h3><ul class="bsres">${ks.map(id => { const t = c.tests.find(x => x.id === id), r = S.orders[id]; return `<li><span>${esc(t.label)}</span>${r.ready ? `<b>${esc(t.res)}${t.flag ? ` <em class="bsflag">${esc(t.flag)}</em>` : ''}</b>` : `<i>back at ${bsHM(c, r.at)}</i>`}</li>`; }).join('')}</ul>` : ''}${pend.length ? `<button class="btn" data-k="wait">Wait for the next result</button>` : ''}${bsSayHTML()}`; }
  if (S.tab === 'call') return `<p class="bshint">Phone someone. ${BS_COST.call} game minutes.</p><div class="bschips">${(c.calls || []).map(k => `<button class="bschip" data-k="call" data-v="${esc(k.id)}">${esc(k.label)}</button>`).join('')}</div>${bsSayHTML()}`;
  const ready = S.dx !== null && S.who !== null;
  return `<h3 class="bsq" aria-level="2">What do you think it is?</h3>${c.dx.options.map((d, i) => `<button class="bsopt" data-k="dx" data-v="${i}" aria-pressed="${S.dx === i}">${esc(d)}</button>`).join('')}<h3 class="bsq" aria-level="2">What does ${esc(c.patient.name)} need now?</h3>${c.dispo.options.map(o => `<button class="bsopt" data-k="who" data-v="${esc(o.id)}" aria-pressed="${S.who === o.id}">${esc(o.label)}</button>`).join('')}<div class="bsrow"><button class="btn pri" data-k="hand"${ready ? '' : ' disabled'}>Hand over</button><span class="bshint">${ready ? 'This ends the case.' : 'Pick both to hand over.'}</span></div>${bsSayHTML()}`;
}
function bsNotes(c) { const L = ui.bs.log.filter(l => l.kind !== 'wait' && l.note !== false); return `<div class="bsnotes"><h3 aria-level="2">Your notes</h3>${L.length ? `<ol>${L.map(l => `<li class="${l.ev ? 'bsev' : ''}"><time>${bsHM(c, l.t)}</time>${esc(l.note || l.what)}</li>`).join('')}</ol>` : '<p class="bshint">Nothing yet. Start anywhere.</p>'}</div>`; }
function bsBay(c) {
  const S = ui.bs;
  return `<div class="bsbay"><div class="bsleft"><div class="bsscene"><canvas id="bscv" width="192" height="112" aria-hidden="true"></canvas><span class="bsclock" aria-live="polite">${bsHM(c, S.min)}<small>+${S.min} min</small></span>
<button class="bshot" data-k="tab" data-v="ask" aria-label="${bsAwake(c) ? 'Talk to ' + esc(c.patient.name) : 'Ask about ' + esc(c.patient.name)}" style="left:28%;top:40%;width:19%;height:28%"></button><button class="bshot" data-k="tab" data-v="exam" aria-label="Examine ${esc(c.patient.name)}" style="left:48%;top:50%;width:26%;height:26%"></button><button class="bshot" data-k="tab" data-v="ord" aria-label="Order tests" style="left:76%;top:25%;width:20%;height:26%"></button><button class="bshot" data-k="tab" data-v="call" aria-label="Use the phone" style="left:80%;top:53%;width:16%;height:24%"></button></div>
<div class="bsvit" aria-label="Observations">${bsObs(c)}</div></div>
<div class="bsright"><div class="bstabs" role="tablist">${BS_TABS.map(([k, l]) => `<button role="tab" data-k="tab" data-v="${k}" aria-selected="${S.tab === k}">${l}</button>`).join('')}</div><div class="bspanel" role="tabpanel">${bsPanel(c)}</div>${bsNotes(c)}
<p class="bsquit"><button class="bslink" data-k="quit">Leave the bay</button> <span class="bshint">Saved. You can come back to ${esc(c.patient.name)}.</span></p></div></div>`;
}
function bsStart() {
  const cs = bsCases(), d = bsData(), saved = d.cur && cs.find(c => c.id === d.cur.id);
  const T = bsToday(), td = d.daily && d.daily.date === bsDay() ? d.daily : null;
  const bays = cs.filter(c => !(T && c.id === T.id) && !(saved && c.id === saved.id)); // each patient is on the page once: today's, or the one still in the bay, isn't in the list as well
  const today = T ? `<div class="bscard bstoday"><span class="bstag">Today's patient</span><h2>${esc(T.patient.name)}, ${esc(T.patient.age)}</h2><p>${esc(T.patient.intro)}</p>${td ? `<p class="bshint">Done for today${td.caught ? ', and you caught it' : ''}. A new patient tomorrow. Everyone gets the same one.</p><pre class="bsshare">${esc(td.share)}</pre><div class="bsrow"><button class="btn" data-k="copy">Copy for a friend</button><button class="btn" data-k="open" data-v="${esc(T.id)}">See them again</button></div>` : `<p class="bshint">One patient a day, the same for everyone. About 5 minutes.</p><div class="bsrow"><button class="btn pri" data-k="today">See today's patient</button></div>`}</div>` : '';
  return `<div class="bsstart">${bsPet('start')}${today}${saved ? `<div class="bscard"><span class="bstag">Still in the bay</span><h2>${esc(saved.patient.name)}, ${esc(saved.patient.age)}</h2><p>${esc(saved.patient.intro)}</p><div class="bsrow"><button class="btn pri" data-k="resume">Back to ${esc(saved.patient.name)}</button><button class="btn" data-k="drop">Start again</button></div></div>` : ''}
${bays.map((c, i) => `<div class="bscard"><span class="bstag">${d.seen[c.id] ? 'Seen before' : 'Real published case'}</span><h2>Bay ${i + 1}: ${esc(c.patient.name)}, ${esc(c.patient.age)}</h2><p>${esc(c.patient.intro)}</p>${c.missedInRealLife ? '<p class="bshint">In real life, the first team went down the wrong path.</p>' : ''}<p class="bshint">Ask, look, test, then decide. Every move costs game minutes, not real ones.</p><div class="bsrow"><button class="btn${saved || T ? '' : ' pri'}" data-k="open" data-v="${esc(c.id)}">Go to bay ${i + 1}</button></div></div>`).join('')}</div>`;
}
function bsDebrief(c) {
  const S = ui.bs, right = S.dx === c.dx.right, team = S.who === c.dispo.right, caught = right && team, kA = (c.ask || []).filter(a => a.key), kE = (c.exam || []).filter(a => a.key), kT = (c.tests || []).filter(t => t.key), got = (L) => L.filter(a => bsKnown(S, a.id)).length;
  const bar = (n, a, b) => `<div class="bsbar"><span>${n}</span><span class="t"><i style="--w:${b ? Math.round(a / b * 100) : 0}%"></i></span><span>${a}/${b}</span></div>`;
  const tests = kT.map(t => { const r = S.orders[t.id]; return `<div class="bsbar bstest"><span>${esc(t.label)}</span><span class="${r && r.ready ? 'bshint' : 'bsmiss'}">${r && r.ready ? 'back at ' + bsHM(c, r.at) + ' (+' + r.at + ' min)' : 'Not done'}</span></div>`; }).join('');
  const low = (c.tests || []).filter(t => t.low && S.orders[t.id]);
  const missed = [...kA, ...kE].filter(a => !S.done[a.id]);
  const fix = (tag, what) => typeof sugBtn === 'function' ? sugBtn(c.patient.name + ' (Bedside)', 'case.' + c.id + '.' + tag, what) : '';
  return `<div class="bsdeb">${bsPet(caught ? 'caught' : 'miss')}<div class="bscard"><span class="bstag">Handed over at ${bsHM(c, S.min)}</span><h2 class="bsbig">${caught ? 'You caught it at ' + bsHM(c, S.min) : right ? 'Right idea, wrong door' : 'This one got past you'}</h2><p>${caught ? (S.worse.length ? 'It had started to slip before you got there. Earlier next time.' : 'Sorted before anything slipped.') : right ? 'You named it, then sent them the wrong way.' : 'Easy to walk past.' + (c.missedInRealLife ? ' The first real team did too.' : '')}</p>
<div class="bsbars">${bar('Key history', got(kA), kA.length)}${bar('Key exam', got(kE), kE.length)}${bar('What it is', right ? 1 : 0, 1)}${bar('Right team', team ? 1 : 0, 1)}${tests}</div>
<h3>Your shift, minute by minute</h3><ol class="bstl">${S.log.filter(l => l.kind !== 'wait').map(l => `<li class="${l.ev ? 'bsev' : l.key ? 'bskey' : ''}"><time>${bsHM(c, l.t)}</time><span>${esc(l.what)}</span></li>`).join('')}</ol>
${missed.length ? `<h3>What you missed</h3><ul class="bsmissed">${missed.map(a => `<li><details><summary>${esc(a.label)}</summary><p>${esc(a.say || a.res)}</p><p class="bsquote">“${esc(a.q)}” ${fix(a.id, 'fact')}</p></details></li>`).join('')}</ul>` : ''}
${low.length ? `<p class="bshint">Didn't change anything here: ${low.map(t => esc(t.label)).join(', ')}.</p>` : ''}</div>
<div class="bscard"><h3>The answer</h3><p><b>${esc(c.dx.options[c.dx.right])}</b>. ${esc((c.dispo.options.find(o => o.id === c.dispo.right) || {}).label || '')}.</p>
${c.real && c.real.text ? `<details><summary>What happened in the real case</summary><p>${esc(c.real.text)}</p>${(c.real.q || []).map(q => `<p class="bsquote">“${esc(q)}”</p>`).join('')}</details>` : ''}
${(c.learn || []).filter(l => typeof STORY === 'object' && STORY[l.topic]).map(l => `<p><button class="bslink" data-k="learn" data-v="${esc(l.topic)}">Read the Mess story: ${esc(l.topic)}</button></p>`).join('')}
<p class="bssrc">${esc(c.source && c.source.cite || '')} ${bsLink(c.source)}${bsLic(c.source)}.${c.source && c.source.via ? ' Case shortened and adapted by Mess, via ' + esc(c.source.via) + '.' : ''} Patient name made up. ${fix('case', 'case')}</p></div>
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
  if (k === 'ask') { const a = c.ask.find(x => x.id === v); if (!S.done[a.id]) { S.done[a.id] = 1; bsSpend(c, BS_COST.ask, 'Asked: ' + a.label, a.key, 'ask', a.note || a.label); } S.last = { who: bsWho(c, a), txt: a.say }; }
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
  if (c && S && S.view === 'bay') { bsBayDraw(); if (!BS_LOOP && !bsStill()) BS_LOOP = setInterval(() => { if (!$('#bscv') || !ui.bs) { clearInterval(BS_LOOP); BS_LOOP = null; return; } if (!document.hidden) { BS_T++; bsBayDraw(); } }, 120); }
  if (top) { box.scrollIntoView({ block: 'start' }); const f = box.querySelector('.bsbig, [aria-selected="true"], h2'); if (f) { f.tabIndex = -1; try { f.focus({ preventScroll: true }); } catch (e) { } } }
}
function bsRoom(box) {
  if (box.dataset.on) return; box.dataset.on = '1';
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b || b.disabled) return; if (b.tagName === 'A') return; e.preventDefault(); bsPress(b.dataset.k, b.dataset.v); });
  box.addEventListener('keydown', (e) => { const b = e.target.closest('g[data-k]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); bsPress(b.dataset.k, b.dataset.v); } });
  bsPaint();
}
if (typeof window !== 'undefined') window.__bs = { press: bsPress };
