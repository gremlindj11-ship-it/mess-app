// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Mess · oncall.js · On call: a short shift on a ward (claude/on-call-brief.md parts 1, 2 and 4; research in claude/games-teardown.md).
// - Checked content only: a bed is one agreed question from ITEMS (steps.js itemsOf), wording unchanged; the feedback is that
//   question's own idea and the picked option's own why. Nothing written for the game says anything clinical.
// - One visit per bed for now. Patients who come back with a later decision need a checked chain file per topic (brief
//   rule 2); none exists yet, so none is shown.
// - Worse by story, never by error: a miss brings the same question back once ("another look"), then the bed is done.
// - No score, timer, rank, streak or level. The handover says what was seen and what is worth a recap.
// - The buddy is in the corridor and at handover only, says personality lines only, and never reacts to an answer.
// - One record: answers go through itemLogged() (steps.js), so a miss marks that step in its topic.
// - On the device. db.oncall keeps only the last shift size and topics picked. The shift itself lives in memory (ui.oc), with a copy
//   in this tab (sessionStorage) so a reload, or a phone dropping the page, brings it back.
// - Shown only when there is checked content: no topic with agreed questions, no On call in Practise.

const OC_SIZES = [['quick', 'Quick', 2, '2 beds'], ['steady', 'Steady', 3, '3 beds'], ['night', 'Night', 4, '4 beds, lights low']];
const OC_STATE = { new: 'Waiting', back: 'Back: another look', away: 'Settled for now', done: 'Done' };
// Personality only: nothing about a patient, an organ or an answer.
const OC_SAY = {
  lub: { start: "Ward's calm. Let's keep it that way.", bell: (n) => `Bed ${n} is ringing. After you.`, done: "Shift done. That's my kind of cardio." },
  zip: { start: 'Go go go. Not literally. Take your time.', bell: (n) => `Bed ${n}. I heard it first.`, done: 'Done already. Again later, then.' },
  nox: { start: "Bleep's quiet. Don't say the word.", bell: (n) => `Bed ${n}. Bell. You said the word, didn't you.`, done: 'Handover done. Go home. Sleep. I mean it.' },
  vee: { start: "A whole ward. I'll try not to spread myself thin.", bell: (n) => `Bed ${n} wants you. I only want attention.`, done: 'Shift over. I was on my best behaviour. Mostly.' },
  mito: { start: 'Short shift. Pace yourself. I never do.', bell: (n) => `Bed ${n}. Bell. Quick feet.`, done: 'Shift done. Good session. Stretch.' },
  pip: { start: 'I do rounds for a living. After you.', bell: (n) => `Bed ${n} again. Round we go.`, done: 'Round complete. Same again tomorrow.' }
};

// Made-up plain names, so a bed is a person and not a number. The title follows the question's own wording
// (whichever of man/woman words comes first; none if it names neither; a first name for a child). A name adds no clinical fact.
const OC_NAMES = ['Okafor', 'Whitfield', 'Begum', 'Kowalski', 'Hughes', 'Mensah', 'Patel', 'Doyle', 'Lindqvist', 'Rahman', 'Fraser', 'Nowak', 'Chen', 'Abara', 'Pryce', 'Mistry'];
const OC_KIDS = { f: ['Maya', 'Elsie', 'Zara', 'Niamh'], m: ['Leo', 'Kofi', 'Arjun', 'Finn'], x: ['Robin', 'Alex', 'Charlie', 'Ash'] };
function ocName(stem, k) {
  const t = String(stem || ''), at = (re) => { const m = re.exec(t); return m ? m.index : -1; };
  const f = at(/\b(woman|female|lady|girl|she|her|mother|pregnant)\b/i), m = at(/\b(man|male|gentleman|boy|he|his|him|father)\b/i), sex = f >= 0 && (m < 0 || f < m) ? 'f' : m >= 0 ? 'm' : 'x';
  const kid = /\b(boy|girl|child|infant|baby|toddler|neonate|newborn)\b/i.test(t) || /\b(\d|1[0-5])[- ](year|month|week|day)s?[- ]old\b/i.test(t);
  if (kid) return OC_KIDS[sex][k % 4];
  const n = OC_NAMES[k % OC_NAMES.length]; return sex === 'f' ? 'Ms ' + n : sex === 'm' ? 'Mr ' + n : 'ABCDEJKLMNRST'[k % 13] + '. ' + n;
}
// What the ward keeps for good: shifts worked (one thing in the room is fixed for each, game/restore.js).
const ocGame = () => { if (!db.game || typeof db.game !== 'object') db.game = {}; const g = db.game; if (!g.seen || typeof g.seen !== 'object') g.seen = {}; if (!g.ward || typeof g.ward !== 'object') g.ward = { shifts: 0 }; return g; };
// A shift counts once, when handover is reached with at least one patient seen. Never from answers.
function ocCount() { const O = ui.oc; if (!O || O.counted || !O.beds.some(b => b.log.length)) return; O.counted = true; const g = ocGame(); g.ward.shifts = (Math.floor(g.ward.shifts) || 0) + 1; O.fixed = g.ward.shifts; save(); }
const OC_PIC = '<div class="wardpic"><canvas id="wardcv" role="img" aria-label="The ward"></canvas></div>';
const ocFixes = () => typeof restoreStrip === 'function' ? restoreStrip('ward', ocGame().ward.shifts) : '';
// Topics that can be on a shift: Mess's own story with at least one agreed question.
const ocTopics = () => typeof itemsOf !== 'function' || typeof STORY !== 'object' ? [] : Object.keys(ITEM_SRC()).filter(n => STORY[n] && TOPICS.has(n) && itemsOf(n).qs.length > 0);
const ocOn = () => ocTopics().length > 0;
function ocPrefs() {
  const o = db.oncall && typeof db.oncall === 'object' && !Array.isArray(db.oncall) ? db.oncall : {}, all = ocTopics();
  const opened = all.filter(n => (db.storyAt && typeof db.storyAt === 'object' && db.storyAt[n] !== undefined) || (db.resume && db.resume.n === n));
  const saved = Array.isArray(o.topics) ? all.filter(n => o.topics.includes(n)) : [];
  return { size: OC_SIZES.some(s => s[0] === o.size) ? o.size : 'steady', topics: saved.length ? saved : opened.length ? opened : all, admit: o.admit !== false, call: o.call !== false };
}
const ocSave = (patch) => { db.oncall = Object.assign(ocPrefs(), patch); save(); };
// Fitting the student (brief part 4): last answer wrong first, then never seen, then seen; right twice in a row rests
// until everything else in the pick has been seen. Nothing is hidden or dropped.
function ocRank(n, id) {
  const raw = itemLog()[itemKey(n, id)], l = Array.isArray(raw) ? raw.filter(x => x && typeof x === 'object' && typeof x.ok === 'boolean') : []; if (!l.length) return 1; // a damaged entry in a restored backup (no true or false in it) counts as not seen
  const last = l[l.length - 1], prev = l[l.length - 2]; if (!last.ok) return 0; return prev && prev.ok ? 3 : 2;
}
// Exam papers give five options, so within each step of that order (wrong, new, seen, rested) the five-option questions come
// first and the shorter ones after them (24 Dec 2026: 69% of patients had three options).
const ocShort = (q) => (q.opts || []).length < 5 ? 1 : 0;
const ocNeed = (a, b) => a.r - b.r || ocShort(a.q) - ocShort(b.q) || a.x - b.x;
function ocDeal(topics, beds) {
  const qs = topics.flatMap(n => itemsOf(n).qs).map(q => ({ q, r: ocRank(q.n, q.id), x: ocRand() })).sort(ocNeed).slice(0, beds).map(o => o.q);
  return qs.map(q => ({ q, x: ocRand() })).sort((a, b) => a.x - b.x).map(o => ({ q: o.q, state: 'new', again: false, readyAt: 0, log: [] })); // dealt by need, laid out in any order
}
// What else can happen on a shift (brief, Round 4 "Events"). One thing at a time, only between patients, each can be switched off.
// A new admission: once a shift, into an empty bed, the next question by need from the topics picked.
// Another ward calling: once a shift, an agreed question from a topic NOT picked; "Let it ring" costs nothing.
const OC_EVENTS = [['admit', 'New admission', 'One more patient, if a bed is free'], ['call', 'Another ward calling', 'A question from a topic you did not pick']];
const ocPts = (O) => O.beds.filter(b => !b.call);
const ocOther = (topics) => ocTopics().filter(n => !topics.includes(n));
function ocNext(topics, O) { const on = new Set(O.beds.map(b => itemKey(b.q.n, b.q.id))); return topics.flatMap(n => itemsOf(n).qs).filter(q => !on.has(itemKey(q.n, q.id))).map(q => ({ q, r: ocRank(q.n, q.id), x: ocRand() })).sort(ocNeed).map(o => o.q)[0] || null; }
function ocEvents() {
  const O = ui.oc; if (!O || O.stage !== 'ward' || O.rang >= 0 || O.ring) return;
  const canAdmit = O.admit && !O.admitted && !O.beds.some(b => b.call) && O.beds.length < 4;
  if (canAdmit && O.beds.some(b => b.state === 'done')) { const q = ocNext(O.topics, O); O.admitted = true; if (q) { O.beds.push({ q, state: 'new', again: false, readyAt: 0, log: [], came: true, name: ocName(q.stem, O.k0 + O.beds.length * 3) }); O.news = O.beds.length - 1; return; } }
  if (O.call && !O.called && O.tick >= 2 && !(canAdmit && !O.admitted)) { const q = ocNext(ocOther(O.topics), O); O.called = true; if (q) O.ring = { q }; }
}
const ocRand = () => typeof window !== 'undefined' && window.MESS_OC_FIXED ? 0 : Math.random(); // MESS_OC_FIXED: a test hook, the same beds in the same order every time
const ocReady = (b) => b.state === 'new' || b.state === 'back';
const ocStill = () => (typeof petStill === 'function' && petStill()) || (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
const ocLine = (k, n) => { const s = OC_SAY[db.pet.kind] || OC_SAY.lub; return k === 'bell' ? s.bell(n) : s[k]; };
const ocPet = (mood, line) => typeof petOn === 'function' && petOn() ? `<div class="occorr">${petImg(db.pet.kind, mood, 2)}<p id="ocline">${esc(line)}</p></div>` : '';

// Patients come back after two other visits, or at once if nobody else is waiting.
function ocToWard() {
  const O = ui.oc; let rang = -1;
  O.beds.forEach((b, i) => { if (b.state === 'away' && O.tick >= b.readyAt) { b.state = 'back'; if (rang < 0) rang = i; } });
  if (!O.beds.some(ocReady)) { const i = O.beds.findIndex(b => b.state === 'away'); if (i >= 0) { O.beds[i].state = 'back'; rang = i; } }
  O.cur = -1; O.pick = null; O.shown = false; O.rang = rang;
  O.news = -1; O.stage = O.beds.every(b => b.state === 'done') ? 'handover' : 'ward'; if (O.stage === 'handover') { O.ring = null; ocCount(); } else ocEvents();
}

// ---------- the four screens
function ocStart() {
  const p = ocPrefs(), all = ocTopics(), size = OC_SIZES.find(s => s[0] === p.size), have = p.topics.flatMap(n => itemsOf(n).qs).length, beds = Math.min(size[2], have);
  return `<div class="oc ocstart"><h1 style="font:600 24px/1.25 Outfit,sans-serif;letter-spacing:0;margin:8px 0 12px" tabindex="-1" id="octop">On call</h1><p class="m" style="margin:0 0 14px">A short shift on a ward. Each bed is one decision. No score and no clock.</p>
<h3 class="lh" aria-level="2" id="ocsizeh">Shift</h3><div class="row occhips" role="group" aria-labelledby="ocsizeh">${OC_SIZES.map(([k, l, , d]) => `<button class="btn sm ocsize" data-a="ocsize" data-v="${k}" aria-pressed="${p.size === k}"><span>${l}</span><small>${d}</small></button>`).join('')}</div>
<div class="row" style="margin-top:14px"><button class="btn pri" data-a="ocgo">Start the shift</button></div>
${OC_PIC}${ocFixes()}
<details class="dd octops" id="octops"${ui.ocTops ? ' open' : ''}><summary class="tlink" id="octopich">Topics: ${p.topics.length === all.length ? 'all' : p.topics.length} ▾</summary><div class="row occhips" role="group" aria-labelledby="octopich">${all.map(n => `<button class="btn sm" data-a="octopic" data-v="${esc(n)}" aria-pressed="${p.topics.includes(n)}">${esc(n)}</button>`).join('')}</div></details>
<h3 class="lh" aria-level="2" id="ocevh">What can happen</h3><div class="row occhips" role="group" aria-labelledby="ocevh">${OC_EVENTS.filter(([k]) => k !== 'call' || ocOther(p.topics).length).map(([k, l, d]) => `<button class="btn sm ocsize" data-a="ocev" data-v="${k}" aria-pressed="${!!p[k]}"><span>${l}</span><small>${d}</small></button>`).join('')}</div>
<p class="s m" id="ocnote" role="status" style="margin:10px 0 14px">${beds < size[2] ? `${plural(beds, 'bed', 'beds')} this time: that is every checked question in what you picked. ` : ''}A missed decision comes back once. Only topics with checked questions are here.</p></div>`;
}
const ocTitle = (b, i) => b.call ? 'Phone · Ward 7' : `Bed ${i + 1}${b.name ? ' · ' + esc(b.name) : ''}`;
function ocWard() {
  const O = ui.oc, pts = ocPts(O), left = pts.filter(b => b.state !== 'done').length, name = OC_SIZES.find(s => s[0] === O.size)[1];
  const bed = (b, i) => { const inner = `<canvas class="ocbedpic" data-ocbed="${i}" width="40" height="24" aria-hidden="true"></canvas><b>${ocTitle(b, i)}</b>${O.news === i ? '<span class="s ocnew">Just admitted</span>' : ''}${b.log.length ? `<span class="tag">${esc(b.q.n)}</span>` : ''}<span class="s ocst">${OC_STATE[b.state]}</span>`; return ocReady(b) ? `<button class="ocbed ${b.state}" data-a="ocbed" data-v="${i}">${inner}</button>` : `<div class="ocbed ${b.state}">${inner}</div>`; };
  return `<div class="oc ocward${O.size === 'night' ? ' ocnight' : ''}"><h1 style="font:600 24px/1.25 Outfit,sans-serif;letter-spacing:0;margin:8px 0 12px" tabindex="-1" id="octop">${name} shift</h1><p class="m" style="margin:0 0 12px">${left} of ${pts.length} patients still with you. See anyone who is waiting or back.</p>
${ocPet(O.rang >= 0 ? 'ask' : 'idle', O.rang >= 0 ? ocLine('bell', O.rang + 1) : ocLine('start'))}
${O.ring ? `<div class="card ocring" id="ocring" role="status"><p style="margin:0 0 8px"><b>The phone.</b> Ward 7 would like a second opinion.</p><div class="row" style="gap:8px"><button class="btn sm pri" data-a="ocanswer">Answer it</button><button class="btn sm" data-a="ocletring">Let it ring</button></div></div>` : ''}
${OC_PIC}
<div class="ocbeds">${O.beds.map(bed).join('')}</div>
<div class="row" style="margin-top:16px"><button class="btn sm" data-a="ocend">End shift now</button></div></div>`;
}
function ocBedHTML() {
  const O = ui.oc, b = O.beds[O.cur], x = b.q, ans = O.pick !== null, hide = x.first && !O.shown && !ans, k = stepOf(x.n, x.step);
  const more = ans && k >= 0 ? `<details class="dd ddinline ocmore"><summary class="tlink">Learn more about this</summary><p class="s m" style="margin:8px 0">${esc(x.n)} › ${esc(x.step)}</p>${stepBodyHTML(x.n, k)}</details>` : '';
  return `<div class="oc ocbedview"><div class="row ochead"><h1 style="font:600 24px/1.25 Outfit,sans-serif;letter-spacing:0;margin:0" tabindex="-1" id="octop">${ocTitle(b, O.cur)}</h1>${ans ? `<span class="tag">${esc(x.n)}</span>` : ''}${O.look ? '<span class="s m">Another look</span>' : ''}${typeof sugBtn === 'function' ? sugBtn(x.n, 'q.' + x.id, 'question') : ''}</div>
<div class="occard" id="occard">${stAsk(x, ans)}${hide ? `<p class="s m" style="margin:0 0 8px">Answer it in your head first.</p><div class="row"><button class="btn sm pri" data-a="ocshow">Show the options</button></div>` : x.opts.map((o, i) => `<button class="opt ${ans && i === x.a ? 'ok' : ''} ${ans && i === O.pick && i !== x.a ? 'no' : ''}" data-a="ocpick" data-v="${i}"${optSay(o, i, x.a, ans ? O.pick : null)}>${'ABCDE'[i]}. ${esc(o)}</button>`).join('')}
${ans ? `<div class="card" id="ocfb" role="status" tabindex="-1" style="margin-top:8px">${qxWords(x)}${whyOk(x.a, x.idea)}${esc(x.idea)}${O.pick !== x.a && x.why[O.pick] ? `<p class="s" style="margin:8px 0 0"><b>Why not ${'ABCDE'[O.pick]}:</b> ${esc(x.why[O.pick])}</p>` : ''}</div><p class="s m stchk">${STEP_CHECKED}</p>` : ''}</div>
${more}${ans ? `<div class="row" style="margin-top:12px"><button class="btn pri" data-a="ocback">Back to the ward</button></div>` : `<div class="row" style="margin-top:12px"><button class="btn sm" data-a="ocback">Back to the ward</button></div>`}</div>`;
}
function ocHandover() {
  const O = ui.oc, seen = ocPts(O).filter(b => b.log.length), calls = O.beds.filter(b => b.call && b.log.length).length, dec = O.beds.reduce((a, b) => a + b.log.length, 0), miss = O.beds.filter(b => b.log.some(l => !l.ok)), unseen = ocPts(O).length - seen.length;
  const pool = O.topics.flatMap(n => itemsOf(n).qs), notMet = pool.filter(q => !(itemLog()[itemKey(q.n, q.id)] || []).length).length;
  const recap = [...new Map(miss.map(b => [b.q.n + '|' + b.q.step, b.q])).values()].filter(q => stepOf(q.n, q.step) >= 0);
  return `<div class="oc ochand"><h1 style="font:600 24px/1.25 Outfit,sans-serif;letter-spacing:0;margin:8px 0 12px" tabindex="-1" id="octop">Handover</h1>
${ocPet('cheer', ocLine('done'))}
<p id="ocsum" style="margin:0 0 6px">${seen.length || calls ? `${seen.length ? `You followed ${plural(seen.length, 'patient', 'patients')}${calls ? ' and took a call from Ward 7:' : ' through'}` : 'You took a call from Ward 7:'} ${plural(dec, 'decision', 'decisions')}.${miss.length ? ' ' + miss.length + ' worth a recap.' : ''}` : 'Nobody was seen on this shift.'}</p>
<p class="s m" style="margin:0 0 12px">${unseen ? plural(unseen, 'patient', 'patients') + ' not seen: they will be on a later shift. ' : ''}Not met yet: ${notMet} of ${pool.length}.</p>
${recap.length ? `<h3 class="lh" aria-level="2">Worth a recap</h3><div class="ocrecap">${recap.map(q => `<button class="btn sm" data-a="ocstep" data-v="${esc(q.n)}|${stepOf(q.n, q.step)}">Open ${esc(q.n)} › ${esc(q.step)}</button>`).join('')}</div>` : ''}
${O.fixed && typeof restoreState === 'function' && restoreState('ward', O.fixed).n === O.fixed && restoreState('ward', O.fixed).last ? `<p class="gfixed" id="ocfixed">Fixed while you worked: ${esc(restoreState('ward', O.fixed).last.name)}.</p>` : ''}${ocFixes()}
<div class="row" style="margin-top:16px"><button class="btn pri" data-a="ocagain">Another shift</button></div></div>`;
}
// The copy: beds point at their question by topic and id, so the words always come from the checked bank. Anything odd in it and there is no shift.
const OC_AT = 'mess-oncall', ocQ = (r) => Array.isArray(r) && itemsOf(String(r[0])).qs.find(q => q.id === r[1]);
function ocKeep(O) { try { if (O && O.stage !== 'start') sessionStorage.setItem(OC_AT, JSON.stringify(O, (k, v) => k === 'q' && v && v.stem ? [v.n, v.id] : v)); else sessionStorage.removeItem(OC_AT); } catch (e) { } }
function ocLeft() {
  try {
    const O = JSON.parse(sessionStorage.getItem(OC_AT)); if (!O || O.key !== KEY || !['ward', 'bed', 'handover'].includes(O.stage) || !O.beds.length) return null;
    for (const b of O.ring ? [...O.beds, O.ring] : O.beds) if (!(b.q = ocQ(b.q)) || b.log && !Array.isArray(b.log)) return null;
    return O.stage === 'bed' && !O.beds[O.cur] ? null : O;
  } catch (e) { return null; }
}
function oncall() {
  if (!ocOn()) return '<p class="m">On call opens when a topic has checked questions.</p>';
  if (ui.oc === undefined) ui.oc = ocLeft();
  if (ui.oc && ui.oc.key !== KEY) ui.oc = null; // a shift belongs to the data it was dealt from (the sample, or your own Mess)
  const O = ui.oc; setTimeout(ocDraw, 0); ocKeep(O);
  return !O || O.stage === 'start' ? ocStart() : O.stage === 'ward' ? ocWard() : O.stage === 'bed' ? ocBedHTML() : ocHandover();
}
// The pictures: the ward, and a corner of it on each bed's button (both drawn by game/ward.js). Nothing moves by itself.
function ocDraw() {
  if (document.getElementById('wardcv') || document.querySelector('.ochand')) { if (typeof wardShow === 'function') wardShow(); else if (typeof gameLoad === 'function') gameLoad().then(() => { if (typeof wardShow === 'function') wardShow(); if (document.querySelector('.ochand, .ocstart') && !document.getElementById('gfixes')) render(); }, () => { const p = document.querySelector('.wardpic'); if (p) p.hidden = true; }); }
}
const ocFocus = (sel) => { const h = document.querySelector(sel || '#octop'); if (h) try { h.focus({ preventScroll: true }); } catch (e) { } };
const ocShow = (sel) => { render(); window.scrollTo(0, 0); ocFocus(sel); };

Object.assign(act, {
  ocsize: (v) => { if (!OC_SIZES.some(s => s[0] === v)) return; ocSave({ size: v }); render(); ocFocus(`[data-a="ocsize"][data-v="${v}"]`); },
  octopic: (v) => { const all = ocTopics(); if (!all.includes(v)) return; const p = ocPrefs(), t = p.topics.includes(v) ? p.topics.filter(n => n !== v) : [...p.topics, v]; if (!t.length) { toast('Keep at least one topic.'); return; } ocSave({ topics: all.filter(n => t.includes(n)) }); ui.ocTops = true; render(); const b = [...document.querySelectorAll('[data-a="octopic"]')].find(x => x.dataset.v === v); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } },
  ocgo: () => { const p = ocPrefs(), beds = ocDeal(p.topics, OC_SIZES.find(s => s[0] === p.size)[2]); if (!beds.length) { toast('No checked questions in those topics yet.'); return; } ocSave({}); const k0 = window.MESS_OC_FIXED ? 0 : Math.floor(Math.random() * OC_NAMES.length); beds.forEach((b, i) => { b.name = ocName(b.q.stem, window.MESS_OC_FIXED ? i : k0 + i * 3); }); ui.oc = { k0, admit: p.admit, call: p.call && ocOther(p.topics).length > 0, news: -1, ring: null, key: KEY, stage: 'ward', size: p.size, topics: p.topics, beds, tick: 0, cur: -1, pick: null, shown: false, rang: -1 }; ocShow(); },
  ocbed: (v) => { const O = ui.oc, i = +v; if (!O || !O.beds[i] || !ocReady(O.beds[i])) return; O.cur = i; O.pick = null; O.shown = false; O.look = O.beds[i].again; O.stage = 'bed'; ocShow(); },
  ocshow: () => { const O = ui.oc; if (!O || O.stage !== 'bed') return; O.shown = true; render(); ocFocus('#occard .opt'); },
  ocpick: (v) => {
    const O = ui.oc; if (!O || O.stage !== 'bed' || O.pick !== null) return; const b = O.beds[O.cur], i = +v; if (!(i >= 0 && i < b.q.opts.length)) return;
    const ok = i === b.q.a; O.pick = i; b.log.push({ ok }); O.tick++; itemLogged(b.q.n, b.q.id, ok);
    if (ok || b.again) b.state = 'done'; else { b.again = true; b.state = 'away'; b.readyAt = O.tick + 2; }
    render(); ocFocus('#ocfb'); { const f = document.getElementById('ocfb'); if (f && f.getBoundingClientRect().bottom > innerHeight - 70) f.scrollIntoView({ block: 'center' }); } // only when it would be off the screen
  },
  ocev: (v) => { if (!OC_EVENTS.some(e => e[0] === v)) return; ocSave({ [v]: !ocPrefs()[v] }); render(); ocFocus(`[data-a="ocev"][data-v="${v}"]`); },
  ocanswer: () => { const O = ui.oc; if (!O || O.stage !== 'ward' || !O.ring) return; O.beds.push({ q: O.ring.q, state: 'new', again: false, readyAt: 0, log: [], call: true, name: 'Ward 7' }); O.ring = null; act.ocbed(O.beds.length - 1); },
  ocletring: () => { const O = ui.oc; if (!O || !O.ring) return; O.ring = null; ocShow(); },
  ocback: () => { const O = ui.oc; if (!O) return; ocToWard(); ocShow(); },
  ocend: () => { const O = ui.oc; if (!O) return; O.stage = 'handover'; O.cur = -1; ocCount(); ocShow(); },
  ocagain: () => { ui.oc = null; ocShow(); },
  ocstep: (v) => { const k = String(v).lastIndexOf('|'), n = String(v).slice(0, k), s = +String(v).slice(k + 1); if (!TOPICS.has(n) || !(s >= 0)) return; go('Topics'); act.topicopen(n); if (act.storyjump) act.storyjump(s); }
});
