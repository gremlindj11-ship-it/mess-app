// Mess · petknow.js · The buddy gets to know you (pets-brief.md part 13; research in pets-relationship.md).
// - What it remembers is worked out on this device from the student's own Mess and never sent anywhere. Me › Your buddy
//   shows every item with Forget; a forgotten item is not used again until the student says so.
// - It speaks first only on Home, and after a set has ended: never mid-question, never beside clinical content.
//   Normal: once per visit. Chatty: whenever it has something. Quiet: only when tapped. Ten ×'s in a row moves it down.
// - It never mentions how long you were away, never shows a sad face, never takes anything away, and its lines carry
//   no clinical facts and no name prefix.
// Year is not on the list: the buddy never uses it (Ask does, from You).
// Not built here: friendship hearts (they unlock tricks and outfits, which do not exist yet), in-jokes, letters.

const PET_AWAY_MS = 3 * 864e5;
const PET_CHAT = [['chatty', 'Chatty', 'Speaks up whenever it has something useful'], ['normal', 'Normal', 'Speaks first once per visit'], ['quiet', 'Quiet', 'Only when you tap it']];
function petMem() { let m = db.petMem; if (!m || typeof m !== 'object' || Array.isArray(m)) m = db.petMem = {}; if (!m.forgot || typeof m.forgot !== 'object') m.forgot = {}; if (!PET_CHAT.some(c => c[0] === m.chat)) m.chat = 'normal'; m.hours = (Array.isArray(m.hours) ? m.hours : []).filter(x => Number.isInteger(x) && x >= 0 && x < 24).slice(-30); m.mins = (Array.isArray(m.mins) ? m.mins : []).filter(x => Number.isFinite(x) && x > 0).slice(-30); if (typeof m.seen !== 'string') delete m.seen; m.dis = +m.dis || 0; return m; }
const petChat = () => petMem().chat;
// Flashcards can be switched off in You: then the buddy never offers cards.
const petCardsOn = () => !(db.sections && db.sections.Flashcards === false);
// The cards a buddy's button opens, worked out once for the words on it and again for the tap: same list, so the promise holds.
// Easy = you turn it over (no typing) and you had it right last time. With none of those, quick = you turn it over.
const petBest = (l) => l.sort((a, b) => ((b.fs && b.fs.stability) || 0) - ((a.fs && a.fs.stability) || 0)).map(c => c.id);
const petFirst = (n) => petBest(petDue()).slice(0, n);
const petMore = () => { const q0 = ui.q, base = qBase(); return (base.length >= 5 ? base : pool()).slice().sort(() => Math.random() - .5).slice(0, 5); }; // after a rough set: five more, or as many as there are
const petEasy = () => { const turn = petDue().filter(c => !isExplain(c)), easy = turn.filter(c => c.fs && c.fs.state === 2); return easy.length ? { ids: petBest(easy).slice(0, 5), say: 'easy' } : { ids: petBest(turn).slice(0, 5), say: 'quick' }; };
const petDue = () => petCardsOn() ? (db.cards || []).filter(cardIsDue) : [];
// The exam date as a local day (a date typed as 2027-01-16 means that day here, not midnight UTC); the plan runs through exam day.
function petExamDay() { const e = petKnow('exam'), m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(e), d = m ? new Date(+m[1], +m[2] - 1, +m[3], 23, 59, 59) : e ? new Date(e) : null; if (m && d && (d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3])) return null; return d && !isNaN(d) ? d : null; }
const petStory = (n) => typeof storyGet === 'function' && !!storyGet(n);

// ---------- what it remembers
// The topic the student's own answers go worst on: at least 4 answers, under 60% right.
function petNemesis() {
  const by = {}; (db.history || []).forEach(h => (Array.isArray(h.ts) ? h.ts : []).forEach(t => { if (!TOPICS.has(t)) return; const x = by[t] = by[t] || [0, 0]; x[0]++; if (h.ok) x[1]++; }));
  const worst = Object.entries(by).filter(([, [n, ok]]) => n >= 4 && ok / n < .6).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0] || b[1][0] - a[1][0])[0];
  return worst ? worst[0] : '';
}
// When and for how long they tend to study, from the last 30 visits. Says nothing until there are three.
function petHabit() {
  const m = petMem(), h = m.hours.filter(x => Number.isInteger(x) && x >= 0 && x < 24); if (h.length < 3) return '';
  const part = (x) => x < 5 ? 'late at night' : x < 12 ? 'in the morning' : x < 18 ? 'in the afternoon' : x < 22 ? 'in the evening' : 'late at night', count = {};
  h.forEach(x => { const p = part(x); count[p] = (count[p] || 0) + 1; });
  const when = Object.entries(count).sort((a, b) => b[1] - a[1])[0][0], mins = m.mins.filter(x => x > 0).sort((a, b) => a - b), mid = mins.length >= 3 ? mins[Math.floor(mins.length / 2)] : 0;
  return (mid ? (mid < 20 ? 'Short sessions, ' : mid > 45 ? 'Long sessions, ' : 'Middling sessions, ') : 'Mostly ') + when;
}
const PET_KNOWS = [['call', 'Calls you'], ['exam', 'Exam'], ['nemesis', 'Your nemesis topic'], ['last', 'Last time'], ['habit', 'How you like to study']];
function petRaw(k) {
  const p = db.profile || {}, r = db.resume;
  if (k === 'call') return String(p.name || '').trim();
  if (k === 'exam') return String(db.examDate || '');
  if (k === 'nemesis') return petNemesis();
  if (k === 'last') return r && r.n && TOPICS.has(r.n) ? r.n + (r.step > 0 ? ', step ' + (r.step + 1) : '') : '';
  if (k === 'habit') return petHabit();
  return '';
}
// What the buddy may use: nothing once the student has told it to forget.
const petKnow = (k) => petMem().forgot[k] ? '' : petRaw(k);
// Called once when Mess opens: was the last visit three or more days ago, and note this one (the hour, for the habit).
function petVisit(now = Date.now()) {
  const m = petMem(), last = m.seen ? +new Date(m.seen) : 0;
  ui.petBack = !!last && now - last >= PET_AWAY_MS; ui.petStart = now;
  m.seen = new Date(now).toISOString();
  if (!m.forgot.habit) m.hours = [...m.hours, new Date(now).getHours()].slice(-30);
  if (db.setupDone) save();
}
// When the tab is left: how long this visit was, in minutes (for the habit). Kept on this device like the rest.
function petLeave(now = Date.now()) { const m = petMem(); if (!ui.petStart || m.forgot.habit || !db.setupDone) return; const mins = Math.round((now - ui.petStart) / 6e4); ui.petStart = 0; if (mins < 1 || mins > 600) return; m.mins = [...m.mins, mins].slice(-30); save(); }

// ---------- what it says. {n} is what it calls you (dropped, with its comma, when it doesn't know or was told to forget).
// Hidden buddies use Lub's lines until they have their own. No day counts; never "missed", "streak" or "lost".
const PET_SAY = {
  back: {
    lub: ['{n}, there you are. Your spot is still warm. Five easy cards to ease in?', '{n}, there you are. Your spot is still warm. Ease back in?'],
    zip: ['{n}, good, you are here. I reorganised your cards twice. Five quick ones?', '{n}, good, you are here. I tidied everything twice. Quick look round?'],
    nox: ['{n}. Oh. Hello. Five cards, no fuss?', '{n}. Oh. Hello. Have a look round, no fuss.'],
    vee: ['{n}, you are back. I never left, which is rather my thing. Five easy cards?', '{n}, you are back. I never left, which is rather my thing. A look round?'],
    mito: ['{n}. Good. I kept the lights on. Five light cards as a warm-up?', '{n}. Good. I kept the lights on. A gentle lap of the place?'],
    pip: ['{n}, round again. I saved your seat by sitting in it. Five easy cards?', '{n}, round again. I saved your seat by sitting in it. Have a wander?'],
    reg: ['{n}. Welcome back. Nothing got out of hand. Five easy cards?', '{n}. Welcome back. Nothing got out of hand. A look round?']
  },
  exam: {
    lub: 'There is an exam on your calendar, {n}. Today can be small: a few cards and one story. That is it, promise.',
    zip: 'Exam booked, {n}, so I kept today short: cards, one story, done.',
    nox: 'Exam ahead, {n}. No panic. Cards and one story today, then stop.',
    vee: 'An exam has got into your calendar, {n}. Keep today small: a few cards, one story, out.',
    mito: 'Exam on the calendar, {n}. Today is a light session: a few cards, one story, then rest. Rest counts.',
    pip: 'Exam coming round, {n}. Today is one short lap: a few cards and one story.',
    reg: 'There is an exam on your calendar, {n}. A few cards, one story, then stand down.'
  },
  rough: {
    lub: ['That one fought back. The story first, then another go?', 'That one fought back. Another go, a short one?'],
    zip: ['Tough set. Quick recap, then a rematch?', 'Tough set. Short rematch?'],
    nox: ['Rough one. Happens. Recap, then we go again.', 'Rough one. Happens. We go again, briefly.'],
    vee: ['That set had defences. The story first, then back in?', 'That set had defences. Back in, briefly?'],
    mito: ['Heavy set. Nobody lifts that cold. Recap, then one more?', 'Heavy set. Nobody lifts that cold. One more, lighter?'],
    pip: ['Bumpy lap. The story first, then round again?', 'Bumpy lap. Round again, a short one?'],
    reg: ['Rough set. No action needed. The story first, then again?', 'Rough set. No action needed. Another, shorter?']
  },
  good: {
    lub: ['Clean set, {n}. I would frame it. Take that form to your weakest area?', 'Clean set, {n}. I would frame it.'],
    zip: ['Quick and clean, {n}. Weakest area next, while it is working?', 'Quick and clean, {n}. That is the whole review.'],
    nox: ['Impressive, {n}. Do not tell anyone I said so. Weakest area next?', 'Impressive, {n}. Do not tell anyone I said so.'],
    vee: ['Clean set, {n}. Nothing got past you, and I did try. Weakest area next?', 'Clean set, {n}. Nothing got past you, and I did try.'],
    mito: ['Strong set, {n}. Barely a sweat. Weakest area while you are warm?', 'Strong set, {n}. Barely a sweat.'],
    pip: ['Smooth lap, {n}. Not a wobble. Weakest area next?', 'Smooth lap, {n}. Not a wobble.'],
    reg: ['Good set, {n}. I had nothing to do. Weakest area next?', 'Good set, {n}. I had nothing to do.']
  }
};
function petLine(kind, alt) {
  const set = PET_SAY[kind], v = set[db.pet.kind] || set.lub, raw = Array.isArray(v) ? v[alt ? 1 : 0] : v, n = petKnow('call');
  const t = n ? raw.replace(/\{n\}/g, n) : raw.replace(/^\{n\}[,.]\s*/, '').replace(/,\s*\{n\}/g, '').replace(/\{n\}\s*/g, '');
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const petBubble = (id, mood, line, btns) => `<section class="petcard" id="petcard" data-scene="${id}" aria-label="${esc(petName())} says">${petImg(db.pet.kind, mood, 2, 'petcardimg')}<div class="petcardmain"><p>${esc(line)}</p><div class="row">${btns.map(([l, a, v]) => `<button class="btn sm" data-a="${a}" data-v="${esc(v || '')}">${esc(l)}</button>`).join('')}</div></div>${id === 'set' ? '' : `<button class="xsec" data-a="petshush" aria-label="Dismiss">×</button>`}</section>`;
// May it speak first right now? (Home only calls this; the end of a set has its own rule below.)
const petMaySpeak = () => typeof petOn === 'function' && petOn() && !ui.tour && !ui.petAway && !ui.petHush && petChat() !== 'quiet' && (petChat() === 'chatty' || !ui.petSpoke);
// The exam plan's two parts, only what is really there: cards that are due, and a story to read.
function petPlan() {
  const due = petDue().length, cards = Math.min(/^Short/.test(petKnow('habit')) ? 10 : 20, due); // short sessions get a shorter plan
  const story = [petKnow('last').replace(/, step \d+$/, ''), petKnow('nemesis')].find(n => n && TOPICS.has(n) && petStory(n)) || '';
  return { cards, story };
}
function petExamOn() { const d = petExamDay(); return !!d && d - Date.now() > 0 && petMem().examNo !== todayKey() && (petPlan().cards > 0 || !!petPlan().story); }
// Home: one thing at most. Welcome back comes before the exam plan.
function petHome() {
  if (typeof petFindCheck === 'function' && ui.page === 'Today') petFindCheck();
  if (ui.todayEdit || (typeof dayOne === 'function' && dayOne())) return '';
  ui.petDone = ui.petDone || {};
  if (ui.petScene === 'exam' && !(petExamDay() > Date.now())) { ui.petScene = ''; ui.petPlanOpen = false; ui.petTook = {}; } // the exam was forgotten, removed or is over with half the plan still showing
  const ph = phHome(); // a phone's Home says the exam plan in the line under its greeting (phLine), so there is no card for it
  const showing = ui.petScene && !ui.petDone[ui.petScene] && !(ph && ui.petScene === 'exam') ? ui.petScene : '';
  // A reminder the student set comes first, even over a card already showing, and is said even on Quiet (they asked for it);
  // × or the tour still stops it. Whether it has been said today is prDue()'s business (a saved date), not this visit's.
  const rem = typeof prDue === 'function' && !ui.tour && !ui.petAway && !ui.petHush && prDue().length > 0;
  if (showing === 'remind' && !rem) { ui.petScene = ui.petHeld || ''; ui.petHeld = ''; return petHome(); }
  if (rem && showing && showing !== 'remind') ui.petHeld = showing; // an unfinished card (the exam plan) waits behind the reminder
  if (!showing && !rem && !petMaySpeak()) return '';
  const scene = rem ? 'remind' : showing || (ui.petBack && !ui.petDone.back ? 'back' : !ph && petExamOn() && !ui.petDone.exam ? 'exam' : '');
  if (!scene || !petOn() || (petChat() === 'quiet' && scene !== 'remind')) return '';
  ui.petScene = scene; ui.petSpoke = true;
  if (scene === 'remind') return prCard();
  if (scene === 'back') { const e = petEasy(), k = e.ids.length; return petBubble('back', 'hello', petLine('back', !(k === 5 && e.say === 'easy')), [k ? [`${k} ${e.say} ${k === 1 ? 'card' : 'cards'}`, 'petdo', 'cards5'] : ['Open Topics', 'petdo', 'topics'], ['Just looking around', 'petdo', 'none']]); }
  const p = petPlan();
  const took = ui.petTook || {};
  if (ui.petPlanOpen) return petBubble('exam', 'hello', took.cards || took.story ? 'One down. Still on the list:' : 'Today, and only today:', [...(p.cards && !took.cards ? [[p.cards + (p.cards === 1 ? ' card' : ' cards'), 'petdo', 'cards20']] : []), ...(p.story && !took.story ? [['One story: ' + p.story, 'petdo', 'story|' + p.story]] : []), ['Not today', 'petdo', 'notoday']]);
  return petBubble('exam', 'hello', petLine('exam'), [["Show today's plan", 'petdo', 'plan'], ['Not today', 'petdo', 'notoday']]);
}
// The end of a set (Practice › Questions, after the score): the useful next step. Never during the questions.
function petSetEnd(score, n) {
  if (typeof petOn !== 'function' || !petOn() || petChat() === 'quiet' || !n) return '';
  const pct = score / n, qs = typeof pool === 'function' ? pool() : [];
  if (pct < .5) { const count = {}; qs.forEach(q => (typeof qTags === 'function' ? qTags(q) : []).forEach(t => { if (TOPICS.has(t) && petStory(t)) count[t] = (count[t] || 0) + 1; })); const recap = (Object.entries(count).sort((a, b) => b[1] - a[1])[0] || [''])[0];
    return petBubble('set', 'ask', petLine('rough', !recap), [...(recap ? [['Recap first', 'petdo', 'recap|' + recap]] : []), [petMore().length + ' more', 'petdo', 'more5']]); }
  if (pct >= .9) { const low = typeof lowest === 'function' ? lowest() : null, area = low && low[0] !== ui.q.topic && allQs().some(q => q.topic === low[0]) ? low[0] : '';
    return petBubble('set', 'cheer', petLine('good', !area), [...(area ? [['Try ' + area, 'petdo', 'area|' + area]] : []), ["I'm good", 'petdo', 'setdone']]); }
  return '';
}
function petSceneDone(accepted) { ui.petDone = ui.petDone || {}; if (ui.petScene === 'remind') { if (typeof prSaid === 'function') prSaid(); ui.petScene = ui.petHeld || ''; ui.petHeld = ''; if (accepted) { const m = petMem(); if (m.dis) { m.dis = 0; save(); } } return; } /* a reminder is done for the day (a saved date), and the card it covered comes back */ if (ui.petScene) ui.petDone[ui.petScene] = true; ui.petScene = ''; ui.petPlanOpen = false; if (accepted) { const m = petMem(); if (m.dis) { m.dis = 0; save(); } } }
Object.assign(act, {
  petdo: (v) => {
    const k = String(v).indexOf('|'), what = k < 0 ? String(v) : String(v).slice(0, k), arg = k < 0 ? '' : String(v).slice(k + 1);
    if (what === 'plan') { ui.petPlanOpen = true; render(); const b = $('#petcard .btn'); if (b) b.focus({ preventScroll: true }); return; }
    if (what === 'notoday') { petMem().examNo = todayKey(); save(); ui.petScene = ''; ui.petPlanOpen = false; ui.petTook = {}; render(); return; }
    if (what === 'none') { petSceneDone(true); render(); return; }
    if (what === 'setdone') { ui.petSetDone = true; render(); return; }
    const plan = petPlan().cards || 20;
    // The plan has two halves: doing one leaves the other on Home until it is done too (or Not today).
    if (what === 'cards20' || what === 'story') { const p = petPlan(), t = ui.petTook = ui.petTook || {}; t[what === 'story' ? 'story' : 'cards'] = true; if ((!p.cards || t.cards) && (!p.story || t.story)) petSceneDone(true); else if (petMem().dis) { petMem().dis = 0; save(); } }
    else if (!/^(exam|remind)$/.test(ui.petScene) || !/^(more5|recap|area)$/.test(what)) petSceneDone(true); // a set's own offers leave an unfinished Home plan, or a Home reminder, alone
    if (what === 'cards5' || what === 'cards20') { cardRun(what === 'cards5' ? petEasy().ids : petFirst(plan)); return; }
    if (what === 'topics') { act.go('Topics'); return; }
    if (what === 'story' || what === 'recap') { const n = arg || petPlan().story; if (!n || !TOPICS.has(n)) { render(); return; } act.topicopen(n); return; }
    if (what === 'more5') { const qs = petMore(); if (!qs.length) return; Object.assign(ui.q, { only: qs, extra: [], i: 0, pick: null, score: 0, stage: 'session' }); render(); return; }
    if (what === 'area') { if (arg) act.qgo2(arg); return; }
  },
  // ×: the buddy stops for this visit. Ten in a row with nothing taken up, and it moves itself down a level.
  petshush: () => { const m = petMem(); ui.petHeld = ''; petSceneDone(false); ui.petHush = true; m.dis = (m.dis || 0) + 1; let said = ''; if (m.dis >= 10 && m.chat !== 'quiet') { m.chat = m.chat === 'chatty' ? 'normal' : 'quiet'; m.dis = 0; said = petName() + ' will speak up less from now on. You can change that in You.'; } save(); render(); if (said) toast(said); },
  petchat: (v) => { if (!PET_CHAT.some(c => c[0] === v)) return; const m = petMem(); m.chat = v; m.dis = 0; save(); render(); const b = document.querySelector('[data-a="petchat"][aria-pressed="true"]'); if (b) b.focus({ preventScroll: true }); },
  petforget: (k) => { if (!PET_KNOWS.some(x => x[0] === k)) return; const m = petMem(), keep = k === 'habit' ? { hours: m.hours.slice(), mins: m.mins.slice() } : null; m.forgot[k] = true; if (k === 'habit') { m.hours = []; m.mins = []; } save(); ui.petKnowOpen = true; render(); undoToast(petName() + ' has forgotten that.', () => { delete m.forgot[k]; if (keep) { m.hours = keep.hours; m.mins = keep.mins; } }); },
  petrecall: (k) => { const m = petMem(); delete m.forgot[k]; save(); ui.petKnowOpen = true; render(); }
});
// Me › Your buddy: how chatty, and what it remembers.
function petChatRow() {
  const m = petMem(), c = PET_CHAT.find(c => c[0] === m.chat);
  return petSet('petchats', ui.petChatOpen, 'How chatty', c[1], `<div class="row petchat" role="group" aria-label="How chatty">${PET_CHAT.map(([k, l]) => `<button class="btn sm" data-a="petchat" data-v="${k}" aria-pressed="${m.chat === k}">${l}</button>`).join('')}</div><p class="s m">${c[2]}. It never speaks during a question.</p>`);
}
function petKnowRow() {
  if (typeof petOn !== 'function' || !petOn()) return '';
  const m = petMem(), name = petName();
  const rows = PET_KNOWS.map(([k, label]) => { const gone = !!m.forgot[k], raw = petRaw(k), v = k === 'exam' && /^\d{4}-\d\d-\d\d$/.test(raw) && !isNaN(new Date(raw)) ? new Date(raw + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : raw; return `<div class="petknow"><span>${label}: ${gone ? '<i>forgotten</i>' : v ? `<b>${esc(v)}</b>` : '<span class="m">nothing yet</span>'}</span>${gone ? `<button class="btn sm" data-a="petrecall" data-v="${k}">Remember again<span class="twvh">: ${label}</span></button>` : v ? `<button class="btn sm" data-a="petforget" data-v="${k}" aria-label="Forget: ${label}">Forget</button>` : ''}</div>`; }).join('');
  return petSet('petknows', ui.petKnowOpen, 'What ' + esc(name) + ' remembers', '', `<p class="s m">Worked out from your own Mess and saved on this device. Forget anything and ${esc(name)} stops using it.</p>${rows}`);
}
if (typeof document !== 'undefined') {
  document.addEventListener('toggle', (e) => { const t = e.target; if (t && t.id === 'petknows') ui.petKnowOpen = t.open; if (t && t.id === 'petchats') ui.petChatOpen = t.open; }, true);
  // Left open and come back to after half an hour or more: that is a new visit (so the buddy may speak once again).
  document.addEventListener('visibilitychange', () => { try {
    const now = Date.now();
    if (document.visibilityState === 'hidden') { petLeave(now); ui.petHid = now; return; }
    if (ui.petHid && now - ui.petHid >= 18e5) { const a = document.activeElement, typing = !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)), kept = ui.page === 'Today' && typing && ui.petScene === 'remind'; /* no redraw while typing: a reminder card still on screen keeps its scene, so its x still marks it said */ ui.petSpoke = false; ui.petHush = false; ui.petDone = {}; ui.petTook = {}; ui.petScene = kept ? 'remind' : ''; ui.petHeld = ''; ui.petPlanOpen = false; petVisit(now); if (ui.page === 'Today' && !typing) render(); }
    else if (!ui.petStart) ui.petStart = now;
    ui.petHid = 0;
  } catch (e) { } });
  try { petVisit(); } catch (e) { }
}
