// Mess · oncall.js · On call: a short shift on a ward (claude/on-call-brief.md parts 1, 2 and 4; research in claude/games-teardown.md).
// - Checked content only: a bed is one agreed question from ITEMS (steps.js itemsOf), wording unchanged; the feedback is that
//   question's own idea and the picked option's own why. Nothing written for the game says anything clinical.
// - One visit per bed for now. Patients who come back with a later decision need a checked chain file per topic (brief
//   rule 2); none exists yet, so none is shown.
// - Worse by story, never by error: a miss brings the same question back once ("another look"), then the bed is done.
// - No score, timer, rank, streak or level. The handover says what was seen and what is worth a recap.
// - The buddy is in the corridor and at handover only, says personality lines only, and never reacts to an answer.
// - One record: answers go through itemLogged() (steps.js), so a miss marks that step in its topic.
// - On the device. db.oncall keeps only the last shift size and topics picked. The shift itself lives in memory (ui.oc).
// - Shown only when there is checked content: no topic with agreed questions, no On call in Practice.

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
const OC_BED = ['...........................', '.KK........................', '.KWK.HHH...................', '.KWWKHHHBBBBBBBBBBBBBBB....', '.KWWWHHHBBBBBBBBBBBBBBBBKK.', '.KWWBBBBBBBBBBBBBBBBBBBBBK.', '.KKKKKKKKKKKKKKKKKKKKKKKKK.', '.K.......................K.', '.K.......................K.'];
const OC_TONES = ['#F6D3B3', '#D9A47A', '#A9714B', '#7A4B2E', '#EBC29A'];

// Topics that can be on a shift: Mess's own story with at least one agreed question.
const ocTopics = () => typeof itemsOf !== 'function' || typeof STORY !== 'object' ? [] : Object.keys(ITEM_SRC()).filter(n => STORY[n] && TOPICS.has(n) && itemsOf(n).qs.length > 0);
const ocOn = () => ocTopics().length > 0;
function ocPrefs() {
  const o = db.oncall && typeof db.oncall === 'object' && !Array.isArray(db.oncall) ? db.oncall : {}, all = ocTopics();
  const opened = all.filter(n => (db.storyAt && typeof db.storyAt === 'object' && db.storyAt[n] !== undefined) || (db.resume && db.resume.n === n));
  const saved = Array.isArray(o.topics) ? all.filter(n => o.topics.includes(n)) : [];
  return { size: OC_SIZES.some(s => s[0] === o.size) ? o.size : 'steady', topics: saved.length ? saved : opened.length ? opened : all };
}
const ocSave = (patch) => { db.oncall = Object.assign(ocPrefs(), patch); save(); };
// Fitting the student (brief part 4): last answer wrong first, then never seen, then seen; right twice in a row rests
// until everything else in the pick has been seen. Nothing is hidden or dropped.
function ocRank(n, id) {
  const raw = itemLog()[itemKey(n, id)], l = Array.isArray(raw) ? raw.filter(x => x && typeof x === 'object' && typeof x.ok === 'boolean') : []; if (!l.length) return 1; // a damaged entry in a restored backup (no true or false in it) counts as not seen
  const last = l[l.length - 1], prev = l[l.length - 2]; if (!last.ok) return 0; return prev && prev.ok ? 3 : 2;
}
function ocDeal(topics, beds) {
  const qs = topics.flatMap(n => itemsOf(n).qs).map(q => ({ q, r: ocRank(q.n, q.id), x: ocRand() })).sort((a, b) => a.r - b.r || a.x - b.x).slice(0, beds).map(o => o.q);
  return qs.map(q => ({ q, x: ocRand() })).sort((a, b) => a.x - b.x).map(o => ({ q: o.q, state: 'new', again: false, readyAt: 0, log: [] })); // dealt by need, laid out in any order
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
  O.stage = O.beds.every(b => b.state === 'done') ? 'handover' : 'ward';
}

// ---------- the four screens
function ocStart() {
  const p = ocPrefs(), all = ocTopics(), size = OC_SIZES.find(s => s[0] === p.size), have = p.topics.flatMap(n => itemsOf(n).qs).length, beds = Math.min(size[2], have);
  return `<div class="oc ocstart"><h1 style="font:600 24px/1.25 Geist,sans-serif;letter-spacing:0;margin:8px 0 12px" tabindex="-1" id="octop">On call</h1><p class="m" style="margin:0 0 14px">A short shift on a ward. Each bed is one decision. No score and no clock.</p>
<h3 class="lh" id="ocsizeh">Shift</h3><div class="row occhips" role="group" aria-labelledby="ocsizeh">${OC_SIZES.map(([k, l, , d]) => `<button class="btn sm ocsize" data-a="ocsize" data-v="${k}" aria-pressed="${p.size === k}"><span>${l}</span><small>${d}</small></button>`).join('')}</div>
<h3 class="lh" id="octopich">Topics</h3><div class="row occhips" role="group" aria-labelledby="octopich">${all.map(n => `<button class="btn sm" data-a="octopic" data-v="${esc(n)}" aria-pressed="${p.topics.includes(n)}">${esc(n)}</button>`).join('')}</div>
<p class="s m" id="ocnote" role="status" style="margin:10px 0 14px">${beds < size[2] ? `${plural(beds, 'bed', 'beds')} this time: that is every checked question in what you picked. ` : ''}A missed decision comes back once. Only topics with checked questions are here.</p>
<div class="row"><button class="btn pri" data-a="ocgo">Start the shift</button></div></div>`;
}
function ocWard() {
  const O = ui.oc, left = O.beds.filter(b => b.state !== 'done').length, name = OC_SIZES.find(s => s[0] === O.size)[1];
  const bed = (b, i) => { const inner = `<canvas class="ocbedpic" data-ocbed="${i}" width="27" height="9" aria-hidden="true"></canvas><b>Bed ${i + 1}</b><span class="tag">${esc(b.q.n)}</span><span class="s ocst">${OC_STATE[b.state]}</span>`; return ocReady(b) ? `<button class="ocbed ${b.state}" data-a="ocbed" data-v="${i}">${inner}</button>` : `<div class="ocbed ${b.state}">${inner}</div>`; };
  return `<div class="oc ocward${O.size === 'night' ? ' ocnight' : ''}"><h1 style="font:600 24px/1.25 Geist,sans-serif;letter-spacing:0;margin:8px 0 12px" tabindex="-1" id="octop">${name} shift</h1><p class="m" style="margin:0 0 12px">${left} of ${O.beds.length} patients still with you. See anyone who is waiting or back.</p>
${ocPet(O.rang >= 0 ? 'ask' : 'idle', O.rang >= 0 ? ocLine('bell', O.rang + 1) : ocLine('start'))}
<div class="ocbeds">${O.beds.map(bed).join('')}</div>
<div class="row" style="margin-top:16px"><button class="btn sm" data-a="ocend">End shift now</button></div></div>`;
}
function ocBedHTML() {
  const O = ui.oc, b = O.beds[O.cur], x = b.q, ans = O.pick !== null, hide = x.first && !O.shown && !ans, k = stepOf(x.n, x.step);
  const more = ans && k >= 0 ? `<details class="dd ddinline ocmore"><summary class="tlink">Learn more about this</summary><p class="s m" style="margin:8px 0">${esc(x.n)} › ${esc(x.step)}</p>${stepBodyHTML(x.n, k)}</details>` : '';
  return `<div class="oc ocbedview"><div class="row ochead"><h1 style="font:600 24px/1.25 Geist,sans-serif;letter-spacing:0;margin:0" tabindex="-1" id="octop">Bed ${O.cur + 1}</h1><span class="tag">${esc(x.n)}</span>${O.look ? '<span class="s m">Another look</span>' : ''}</div>
<div class="occard" id="occard"><p class="stfront">${esc(x.stem)}${x.task ? ' <b>' + esc(x.task) + '</b>' : ''}</p>${hide ? `<p class="s m" style="margin:0 0 8px">Answer it in your head first.</p><div class="row"><button class="btn sm pri" data-a="ocshow">Show the options</button></div>` : x.opts.map((o, i) => `<button class="opt ${ans && i === x.a ? 'ok' : ''} ${ans && i === O.pick && i !== x.a ? 'no' : ''}" data-a="ocpick" data-v="${i}"${ans ? ' aria-disabled="true"' : ''}>${'ABCDE'[i]}. ${esc(o)}</button>`).join('')}
${ans ? `<div class="card" id="ocfb" role="status" tabindex="-1" style="margin-top:8px">${esc(x.idea)}${O.pick !== x.a && x.why[O.pick] ? `<p class="s" style="margin:8px 0 0"><b>Why not ${'ABCDE'[O.pick]}:</b> ${esc(x.why[O.pick])}</p>` : ''}</div><p class="s m stchk">${STEP_CHECKED}</p>` : ''}</div>
${more}${ans ? `<div class="row" style="margin-top:12px"><button class="btn pri" data-a="ocback">Back to the ward</button></div>` : `<div class="row" style="margin-top:12px"><button class="btn sm" data-a="ocback">Back to the ward</button></div>`}</div>`;
}
function ocHandover() {
  const O = ui.oc, seen = O.beds.filter(b => b.log.length), dec = O.beds.reduce((a, b) => a + b.log.length, 0), miss = O.beds.filter(b => b.log.some(l => !l.ok)), unseen = O.beds.length - seen.length;
  const pool = O.topics.flatMap(n => itemsOf(n).qs), notMet = pool.filter(q => !(itemLog()[itemKey(q.n, q.id)] || []).length).length;
  const recap = [...new Map(miss.map(b => [b.q.n + '|' + b.q.step, b.q])).values()].filter(q => stepOf(q.n, q.step) >= 0);
  return `<div class="oc ochand"><h1 style="font:600 24px/1.25 Geist,sans-serif;letter-spacing:0;margin:8px 0 12px" tabindex="-1" id="octop">Handover</h1>
${ocPet('cheer', ocLine('done'))}
<p id="ocsum" style="margin:0 0 6px">${seen.length ? `You followed ${plural(seen.length, 'patient', 'patients')} through ${plural(dec, 'decision', 'decisions')}.${miss.length ? ' ' + miss.length + ' worth a recap.' : ''}` : 'Nobody was seen on this shift.'}</p>
<p class="s m" style="margin:0 0 12px">${unseen ? plural(unseen, 'patient', 'patients') + ' not seen: they will be on a later shift. ' : ''}Not met yet: ${notMet} of ${pool.length}.</p>
${recap.length ? `<h3 class="lh">Worth a recap</h3><div class="ocrecap">${recap.map(q => `<button class="btn sm" data-a="ocstep" data-v="${esc(q.n)}|${stepOf(q.n, q.step)}">Open ${esc(q.n)} › ${esc(q.step)}</button>`).join('')}</div>` : ''}
<div class="row" style="margin-top:16px"><button class="btn pri" data-a="ocagain">Another shift</button></div></div>`;
}
function oncall() {
  if (!ocOn()) return '<p class="m">On call opens when a topic has checked questions.</p>';
  if (ui.oc && ui.oc.key !== KEY) ui.oc = null; // a shift belongs to the data it was dealt from (the sample, or your own Mess)
  const O = ui.oc; setTimeout(ocDraw, 0);
  return !O || O.stage === 'start' ? ocStart() : O.stage === 'ward' ? ocWard() : O.stage === 'bed' ? ocBedHTML() : ocHandover();
}
// The bed pictures (27×9, copied up three times by CSS). Nothing moves.
function ocDraw() {
  const O = ui.oc; if (!O) return; const night = O.size === 'night';
  document.querySelectorAll('canvas[data-ocbed]').forEach(c => {
    const i = +c.dataset.ocbed, b = O.beds[i]; if (!b) return; const empty = b.state === 'done', x = c.getContext('2d'); if (!x) return;
    const col = { K: night ? '#C9CEEA' : '#0E1B33', W: '#FFFFFF', B: empty ? (night ? '#3A4275' : '#E6ECF5') : b.state === 'away' ? '#B9E3D6' : '#8EC5FF', H: empty ? null : OC_TONES[i % OC_TONES.length] };
    x.clearRect(0, 0, 27, 9); OC_BED.forEach((r, j) => [...r].forEach((ch, k) => { if (col[ch]) { x.fillStyle = col[ch]; x.fillRect(k, j, 1, 1); } }));
  });
}
const ocFocus = (sel) => { const h = document.querySelector(sel || '#octop'); if (h) try { h.focus({ preventScroll: true }); } catch (e) { } };
const ocShow = (sel) => { render(); window.scrollTo(0, 0); ocFocus(sel); };

Object.assign(act, {
  ocsize: (v) => { if (!OC_SIZES.some(s => s[0] === v)) return; ocSave({ size: v }); render(); ocFocus(`[data-a="ocsize"][data-v="${v}"]`); },
  octopic: (v) => { const all = ocTopics(); if (!all.includes(v)) return; const p = ocPrefs(), t = p.topics.includes(v) ? p.topics.filter(n => n !== v) : [...p.topics, v]; if (!t.length) { toast('Keep at least one topic.'); return; } ocSave({ topics: all.filter(n => t.includes(n)) }); render(); const b = [...document.querySelectorAll('[data-a="octopic"]')].find(x => x.dataset.v === v); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } },
  ocgo: () => { const p = ocPrefs(), beds = ocDeal(p.topics, OC_SIZES.find(s => s[0] === p.size)[2]); if (!beds.length) { toast('No checked questions in those topics yet.'); return; } ocSave({}); ui.oc = { key: KEY, stage: 'ward', size: p.size, topics: p.topics, beds, tick: 0, cur: -1, pick: null, shown: false, rang: -1 }; ocShow(); },
  ocbed: (v) => { const O = ui.oc, i = +v; if (!O || !O.beds[i] || !ocReady(O.beds[i])) return; O.cur = i; O.pick = null; O.shown = false; O.look = O.beds[i].again; O.stage = 'bed'; ocShow(); },
  ocshow: () => { const O = ui.oc; if (!O || O.stage !== 'bed') return; O.shown = true; render(); ocFocus('#occard .opt'); },
  ocpick: (v) => {
    const O = ui.oc; if (!O || O.stage !== 'bed' || O.pick !== null) return; const b = O.beds[O.cur], i = +v; if (!(i >= 0 && i < b.q.opts.length)) return;
    const ok = i === b.q.a; O.pick = i; b.log.push({ ok }); O.tick++; itemLogged(b.q.n, b.q.id, ok);
    if (ok || b.again) b.state = 'done'; else { b.again = true; b.state = 'away'; b.readyAt = O.tick + 2; }
    render(); ocFocus('#ocfb');
  },
  ocback: () => { const O = ui.oc; if (!O) return; ocToWard(); ocShow(); },
  ocend: () => { const O = ui.oc; if (!O) return; O.stage = 'handover'; O.cur = -1; ocShow(); },
  ocagain: () => { ui.oc = null; ocShow(); },
  ocstep: (v) => { const k = String(v).lastIndexOf('|'), n = String(v).slice(0, k), s = +String(v).slice(k + 1); if (!TOPICS.has(n) || !(s >= 0)) return; if (db.topicView === 'ref') { db.topicView = 'story'; save(); } go('Topics'); act.topicopen(n); if (act.storyjump) act.storyjump(s); }
});
