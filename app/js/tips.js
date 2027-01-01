// Mess · tips.js · Someone new opens Mess straight on the real Home (Sofia, 30 Dec 2026: "better just opening site and it being instructions
// there can fill stuff in tho like taht it helping u", "but also options to skip etc", "what if i dk what starting on"). No opening scene, no steps.
// Each empty box says in a few words what goes in it and takes it there: what to study, today, a first question, an exam date. Filled, it is the
// normal box. Skip on each, Skip all, Undo, and the ? brings them back. Never shown to anyone who was here before: db.tips is only made here.
// db.tips = { at: when they started, skip: { now, day, sc, ex }, auto: Mess chose the topic }. After two weeks the tips go by themselves.
// Loaded by tpLoad (today.js) for someone new only. Phones: tpPhone, in phonehome.js. Computers: tpBar and tpBox, in home/lhome.js.
const TP_ALL = ['now', 'day', 'sc', 'ex'], TP_FIRST = 'Asthma';
const TP_AREA = { Heart: ['Cardiovascular', 'Heart failure'], Lungs: ['Respiratory', 'Asthma'], Gut: ['Gastrointestinal (GI)', 'Inflammatory bowel disease'], Kidneys: ['Renal and urology', 'Acute kidney injury'], Brain: ['Neurosciences', 'Stroke'], Hormones: ['Endocrine, diabetes and metabolic', 'Diabetes type 2'] };
const tpObj = () => db.tips && typeof db.tips === 'object' && !Array.isArray(db.tips) ? db.tips : {};
const tpCut = () => { const s = tpObj().skip; return s && typeof s === 'object' && !Array.isArray(s) ? s : {}; };
const tpOn = () => !SAMPLE && !ui.todayEdit && tpWant() && !(Date.now() - (+tpObj().at || Date.now()) > 14 * 864e5);
const tpNeed = { now: () => newHere() && !db.openedTopic && !(db.resume && db.resume.n) && !(typeof db.firstPick === 'string' && TOPICS.has(db.firstPick)), day: () => !db.tasks.length && !db.day.length, sc: () => !(db.history || []).length, ex: () => !db.examDate };
const tpLeft = (k) => tpOn() && tpCut()[k] !== true && tpNeed[k]();
const tpHas = () => TP_ALL.some(tpLeft);
// From the first thing they press or type, this device is set up (before that nothing is saved, so a look round leaves no trace).
function tpStart() { if (db.setupDone && db.tips) return; if (!db.setupDone) db.tips = { at: Date.now(), skip: {} }; db.setupDone = true; save(); }
{ const go = (e) => { if (db.setupDone || SAMPLE || ui.page === 'intro' || ui.page === 'setup') return; if (e.type === 'click' ? e.target.closest && e.target.closest('[data-a]') : e.key === 'Enter' && e.target.matches && e.target.matches('input')) tpStart(); }; document.addEventListener('click', go, true); document.addEventListener('keydown', go, true); }
// What people call an area when they type it: "cardio" is Heart.
const TP_SAY = { Heart: 'heart cardiology cardiac cardiovascular', Lungs: 'lungs respiratory chest pulmonary', Gut: 'gut gastroenterology gi bowel abdominal', Kidneys: 'kidneys renal urology nephrology', Brain: 'brain neurology neurosciences', Hormones: 'hormones endocrinology endocrine diabetes' };
const tpAreas = (q) => q.length < 2 ? [] : Object.keys(TP_AREA).filter(k => tpOf(k) && TP_SAY[k].split(' ').some(w => w.startsWith(q.toLowerCase())));
const tpReady = (n) => TOPICS.has(n) && topicReady(n), tpOf = (k) => { const [a, n] = TP_AREA[k]; return tpReady(n) ? n : ([...TOPICS.values()].find(t => t.area === a && t.kind === 'c' && !t.mine && tpReady(t.name) && topicDone(t.name)) || {}).name; };
// What fits the words typed: an area by its plain name, then topics. One that isn't written yet says so.
function tpHits(q) {
  q = q.trim(); if (q.length < 2) return Object.keys(TP_AREA).filter(tpOf).map(k => `<button data-a="tparea" data-v="${k}">${k}</button>`).join('');
  const ar = tpAreas(q).map(k => `<button data-a="tparea" data-v="${k}">${k}</button>`).join(''), l = homeFindHits(q).filter(h => !h.t.mine).slice(0, 4); return ar || l.length ? ar + l.map(h => `<button data-a="tppick" data-v="${esc(h.t.name)}">${esc(h.t.name)}${tpReady(h.t.name) ? '' : '<small>not written yet</small>'}</button>`).join('') : '<p class="m">Nothing by that name. Try another word for it.</p>';
}
const tpHead = (k, h) => `<div class="tph"><h2>${h}</h2><button class="tlink" data-a="tpskip" data-v="${k}" aria-label="Skip: ${h}">Skip</button></div>`;
const TP_BOX = {
  now: () => `${tpHead('now', 'What do you want to study?')}<p class="m">Type it, or tap one and Mess finds you a good first topic.</p><input class="f" id="tpq" aria-label="Type a topic" placeholder="Type a topic" autocomplete="off" value="${esc(ui.tpq || '')}" data-enter="tpfirst"><div class="tpch" id="tpch">${tpHits(ui.tpq || '')}</div><button class="btn tpns" data-a="tpns">Not sure, pick for me</button>`,
  day: () => `${tpHead('day', 'Anything on today?')}<p class="m">Type it like a text. It stays here till you tick it off.</p>${phHome() ? `<div class="phtype"><input id="phin" type="text" aria-label="Add to today" autocomplete="off" enterkeyhint="done" placeholder="3pm teaching, or a task" data-enter="phtype"><button class="phi" data-a="phtype" aria-label="Add">${phIc('plus')}</button></div>` : lhType('day', '3pm teaching, or a task', 'Add to today', 'lhaddday', 'Add it')}`,
  sc: () => `${tpHead('sc', 'How it’s going')}<p class="m">Answer one question and your score starts here.</p><button class="btn pri" data-a="tptry">Try one</button>`,
  ex: () => `${tpHead('ex', 'Got an exam coming?')}<p class="m">Put the date in and Home counts down.</p><div class="tpr"><input class="f" type="date" id="tpdate" aria-label="Exam date" min="${tpDay(0)}" data-enter="tpexam"><button class="btn pri" data-a="tpexam">Set</button></div>`
};
const tpDay = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
const TP_SAFE = 'Free, no account, and your work stays on this device. For studying, not for looking after patients. Check anything clinical against current guidance.';
const tpBar = () => tpHas() ? `<section class="tpbar" aria-label="Getting started"><p><b>Fill in what you like, or just start.</b>${phHome() ? '' : `<small>${TP_SAFE}</small>`}</p><button class="tlink" data-a="tpall">Skip all</button></section>` : '';
// One to four answers: too few for a week's numbers, so the count itself.
const tpFew = () => { const h = db.history || []; return tpOn() && tpCut().sc !== true && h.length > 0 && h.length < 5 ? `<h2>How it’s going</h2><p class="tpbig">${h.filter(x => x && x.ok).length} of ${h.length} right</p><p class="m">Every answer adds to this.</p><button class="btn pri" data-a="tptry">Another go</button>` : ''; };
// A phone, from the fifth answer: one row, as long as the tips are about. A computer has the real box by then.
const tpScore = () => { const h = db.history || []; return tpOn() && tpCut().sc !== true && h.length > 4 ? `<button class="phr tpscore" data-a="go" data-v="Gaps">${phIc('bars')}<span>How it’s going<small>${h.filter(x => x && x.ok).length} of ${h.length} right</small></span>${phIc('go', 'phgoes')}</button>` : ''; };
// A computer: the box's own insides, or nothing when it is a normal box.
const TP_LH = { next: 'now', day: 'day', stats: 'sc', exam: 'ex' };
const tpBox = (k) => { const t = TP_LH[k], h = !t ? '' : tpLeft(t) ? TP_BOX[t]() : k === 'stats' ? tpFew() : ''; return h ? `<div class="tpin tp-${t}">${h}</div>` : ''; };
// How it's going and the exam share the row under Right now; whichever was skipped and is still empty takes no room.
const tpLay = () => { const sc = tpLeft('sc') || (db.history || []).length, ex = tpLeft('ex') || db.examDate; if (ex && !sc) return 'next,0,0,4,5 day,4,0,2,3 exam,4,3,2,2'; /* the countdown is never wider than two */ return `next,0,0,4,${sc || ex ? 3 : 5} ${sc ? `stats,0,3,${ex ? 2 : 4},2 ` : ''}${ex ? 'exam,2,3,2,2 ' : ''}day,4,0,2,5`; };
// A phone: the same four, one under another, in place of the old "Start here" list. list is Home's own Today.
function tpPhone(list, rows = []) {
  if (!tpOn() || !tpHas() && !tpFew()) return ''; const sec = (k, h) => h ? `<section class="tpsec tp-${k}">${h}</section>` : '';
  return `${tpBar()}${tpLeft('now') ? sec('now', TP_BOX.now()) : phCarry()}${tpLeft('day') ? sec('day', TP_BOX.day()) + (rows.length ? `<section class="tpsec tp-back" aria-label="Waiting for you"><ul class="phl">${rows.join('')}</ul></section>` : '') : list}${sec('sc', tpLeft('sc') ? TP_BOX.sc() : tpFew() || tpScore())}${tpLeft('ex') ? sec('ex', TP_BOX.ex()) : ''}${tpHas() ? `<p class="s m tpsafe">${TP_SAFE}</p>` : ''}`;
}
const tpFocus = () => { const h = document.getElementById('hhead'); if (h && !(document.activeElement && document.activeElement.closest('#app input'))) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
function tpSkip(ks) {
  tpStart(); if (!db.tips) return; const was = { ...tpCut() }; db.tips.skip = { ...was }; for (const k of ks) db.tips.skip[k] = true; save(); render(); tpFocus();
  undoToast('Skipped. The ? brings it back.', () => { if (db.tips) db.tips.skip = was; });
}
function tpPick(n, auto) { if (!TOPICS.has(n)) return; tpStart(); db.firstPick = n; if (db.tips) { db.tips.auto = !!auto; delete tpCut().now; } ui.tpq = ''; save(); render(); tpFocus(); }
Object.assign(act, {
  tppick: (n) => tpPick(n), tparea: (k) => { if (Object.hasOwn(TP_AREA, k)) tpPick(tpOf(k), true); }, tpns: () => tpPick(tpReady(TP_FIRST) ? TP_FIRST : (firstStory() || {}).n, true),
  tpfirst: () => { const b = document.querySelector('#tpch button'); if ((ui.tpq || '').trim().length > 1 && b) b.click(); else needText('tpq', 'Type a topic first.'); },
  tptry: () => { const l = [db.firstPick, TP_FIRST].find(n => typeof n === 'string' && TOPICS.has(n) && qsFor(n).length); if (!l) return act.starttry(); Object.assign(ui.q, { only: qsFor(l), extra: [], topic: 'All', kind: 'All', i: 0, pick: null, score: 0, stage: 'session' }); ui.mode = 'Questions'; go('Practice'); },
  tpexam: () => { const v = val('tpdate'), n = v ? Math.round((new Date(v + 'T12:00') - new Date(tpDay(0) + 'T12:00')) / 864e5) : -1; if (!v) return needText('tpdate', 'Pick the date first.'); if (!(n >= 0 && n < 4000)) return needText('tpdate', 'Pick a date that hasn’t gone yet.'); tpStart(); db.examDate = v; save(); render(); tpFocus(); toast(n ? `${n} ${n === 1 ? 'day' : 'days'} to go.` : 'That is today. Good luck.'); },
  tpskip: (k) => { if (TP_ALL.includes(k)) tpSkip([k]); }, tpall: () => tpSkip(TP_ALL.filter(tpLeft)),
  tpback: () => { if (!db.tips) return; db.tips.skip = {}; db.tips.at = Date.now(); save(); ui.askOpen = false; go('Today'); scrollTo(0, 0); if (!tpHas()) toast('You’ve filled everything in.'); }
});
document.addEventListener('input', (e) => { if (e.target.id !== 'tpq') return; ui.tpq = e.target.value; const c = document.getElementById('tpch'); if (c) c.innerHTML = tpHits(ui.tpq); });
// In the ? (tour.js), while something was skipped and is still empty.
const tpBack = () => tpWant() && TP_ALL.some(k => tpCut()[k] === true && tpNeed[k]()) ? bhBtn('tpback', 'bulb', 'Tips', 'Home’s tips again') : '';
