// Mess · intro.js · First open: the one-screen intro and setup.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, diagrams.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- intro + setup
// The first visit is one screen (Sofia, 30 Nov): what Mess is, that it's free, the being-built line above it, one way to start.
function intro() {
  return `<main class="introone"><div class="d" style="font-size:20px;letter-spacing:0">Mess</div><h1>All of med school.<br><span class="hl">One place.</span></h1><p class="introlede">A free study hub for medical students. Stories that explain conditions, questions, cards and your placement cases, all linked up. Use it with the AI you already have, or none. Your work is stored only on this device.</p><div class="introgo"><button class="btn pri big" data-a="startsetup">Set it up</button><span class="introalt"><button class="tlink" data-a="skipintro">Go straight in</button><button class="tlink" data-a="sampleon">See it with sample data</button></span></div><p class="s m introfoot">A study tool, not for patient care. Check anything clinical against current guidance.</p></main>`;
}
// ---------- setup (v10, Sofia 7 Dec 13:32; claude/onboarding-teardown.md v10): pick a buddy (its card on tap), a quick glimpse of all six,
// then the buddy asks your name and the three picks in its own voice, offers the tour, and after the tour (or Skip) a screen of
// optional extras. The factual line is the same for every pet; only the joke line changes. With no buddy the same steps are plain.
const YEARS = ['1st year', '2nd year', '3rd year', '4th year', 'Final year', 'Not sure'];
const EXAMS = [['Finals / UKMLA', 'UKMLA'], ['PLAB', 'PLAB'], ['USMLE', 'USMLE'], ['Something else', 'Something else'], ['Not sure', '']];
// "All of it" stands for every other choice, so picking it clears them, and picking one clears "All of it".
const SETUP = ['buddy', 'glimpse', 'name', 'picks', 'offer', 'extras'];
const SETUP_COUNTED = ['buddy', 'name', 'picks', 'offer']; // the glimpse and the extras are not steps you answer
const sbFill = (t) => String(t).replace('{stops}', () => ['Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][TOUR.length - 6] || TOUR.length - 1).replace(/\{name\}/g, (db.profile.name || '').trim() || 'you').replace(/, you([.?!:])/g, '$1').replace(/^you[.!] /, '');
const sbVoice = (key) => petOn() && PET_VOICE[db.pet.kind] ? sbFill(PET_VOICE[db.pet.kind][key]) : '';
let sbGlimpseT = 0;
function setup() {
  const k = SETUP[ui.step] || 'buddy', p = db.profile, pet = petOn(), nm = (p.name || '').trim(), kind = pet ? db.pet.kind : '';
  const say = (mood, html, big) => pet ? `<div class="sbsay${big ? ' sbbig' : ''}" style="--tint:${PET_TINT[kind] || '#EEF2F8'}">${petImg(kind, mood, big ? 3 : 2, 'hop')}<p>${html}</p></div>` : '';
  const n = SETUP_COUNTED.indexOf(k);
  const top = n < 0 ? '' : `<div class="row mono s m" style="justify-content:space-between;margin-bottom:6px"><span>STEP ${n + 1} OF ${SETUP_COUNTED.length}</span><button class="m" style="background:none;border:0;min-height:40px" data-a="finish">Finish later</button></div><div class="bar" style="margin-bottom:clamp(22px,5vw,40px)"><i style="width:${(n + 1) / SETUP_COUNTED.length * 100}%"></i></div>`;
  let body = '';
  if (k === 'buddy') { const sel = ui.petPick === undefined || (ui.petPick && !petMine().includes(ui.petPick)) ? 'lub' : ui.petPick; body = `<h1 class="sbh">Choose your study buddy</h1><p class="m sbsub">Pick one. They show you round, then sit in the corner being useful. The rest are… around.</p><div class="sbstage" role="group" aria-label="Study buddies">${petMine().map(q => `<button class="sbpet" data-a="sbpick" data-v="${q}" aria-pressed="${sel === q}">${petImg(q, sel === q ? 'hello' : 'idle', 2)}<b>${PETS[q].name}</b></button>`).join('')}</div><p class="sbblurb" aria-live="polite">${sel ? petCard(sel) : 'Tap one to meet them.'}</p><div class="row"><button class="btn pri big" data-a="sbchoose" ${sel ? '' : 'disabled'}>Choose ${sel ? PETS[sel].name : ''}</button><button class="btn big" data-a="sbnone">No buddy, thanks</button></div>`; }
  if (k === 'glimpse') { const all = PET_ORDER; return `<main class="sbglimpse" style="--tint:${PET_TINT[kind] || '#EEF2F8'}"><div class="glane" aria-hidden="true">${all.map((q, i) => `<span class="gpast" style="--d:${(i * 0.18).toFixed(2)}s">${petImg(q, 'cheer', 1)}</span>`).join('')}<span class="gback">${petImg(kind || 'lub', 'hello', 3)}</span></div><div class="giris" aria-hidden="true"></div><button class="tlink gskip" data-a="sbglimpsedone">Skip</button></main>`; }
  if (k === 'name') body = `${say('hello', `${esc(sbVoice('hello'))} <span class="sbjoke">${esc(sbVoice('intro'))}</span>`, true)}<h1 class="sbh sbq1">${pet ? 'What do you want me to call you?' : 'What should we call you?'}</h1><input class="f" id="stepin" style="min-height:54px;font-size:17px;margin:6px 0 6px;max-width:420px" aria-label="Your first name" placeholder="First name, nickname, whatever" value="${esc(nm)}" autocomplete="given-name" data-enter="next"><p class="s m" style="margin:0 0 18px">It stays on this device.</p><div class="row"><button class="btn pri big" data-a="next">Next</button><button class="btn big" data-a="skipstep">Skip</button></div>`;
  if (k === 'picks') { const row = (key, l, opts) => `<h2 class="sbq">${l}</h2><div class="row sbchips" role="group" aria-label="${esc(l)}">${opts.map(o => { const [lab, v] = Array.isArray(o) ? o : [o, o]; const on = key === 'year' ? p.year === v || (v === 'Not sure' && ui.sbYearUnsure) : key === 'curriculum' ? (v ? p.curriculum === v : ui.sbExamUnsure) : false; return `<button class="seg ${on ? 'on' : ''}" data-a="sbset" data-v="${key}|${esc(v)}" aria-pressed="${on}">${esc(lab)}</button>`; }).join('')}</div>`;
    body = `${say('idle', esc(sbVoice('picks'))) || `<h1 class="sbh">${nm ? `Nice to meet you, ${esc(nm)}.` : 'Two quick ones'}</h1><p class="m sbsub">Two quick ones so Mess fits you.</p>`}${row('year', 'What year are you in?', YEARS)}${row('curriculum', 'Which exams?', EXAMS)}<div class="row" style="margin-top:22px"><button class="btn pri big" data-a="next">Next</button></div><p class="s m" style="margin:8px 0 0">All of these change any time in You.</p>`; }
  if (k === 'offer') body = `<div class="sboffer" style="--tint:${pet ? PET_TINT[kind] : '#12264F'}"${pet ? '' : ' data-dark="1"'}>${pet ? petImg(kind, 'hello', 3, 'hop') : ''}<p>${esc(pet ? sbVoice('offer') : sbFill('Want a quick look round, {name}? {stops} stops, and you can skip at any point.'))}</p><button class="btn pri big" data-a="sbtour">Show me around</button><button class="tlink" data-a="sbskiptour">Skip</button></div>`;
  if (k === 'extras') { const iw = typeof installWay === 'function' ? installWay() : '';
    const X = [['Built-in AI answers', `Add your own key (Gemini, Groq or OpenRouter) and ${pet ? 'I' : 'Mess'} can answer questions about any page. Everything else works without it.`, `<button class="btn" data-a="sbx" data-v="ai">Add a key</button>`],
      iw ? ['Install Mess', 'Its own icon on your phone, and it works with no signal.', `<button class="btn" data-a="install">Install</button>`] : null,
      ['Bring in what you have', 'Anki decks, Quizlet, NotebookLM, lecture slides.', `<button class="btn" data-a="sbx" data-v="bring">Bring it in</button>`],
      ['Your exam date', db.examDate ? `Saved: ${esc(db.examDate)}. Home counts down to it.` : 'So Home counts down to it.', `<span class="row" style="gap:6px;flex-wrap:nowrap"><input class="f" type="date" id="sbexam" aria-label="Your exam date" value="${esc(/^\d{4}-\d\d-\d\d$/.test(db.examDate || '') ? db.examDate : '')}" style="min-height:44px;max-width:170px"><button class="btn" data-a="sbexam">${db.examDate ? 'Change' : 'Add'}</button></span>`]].filter(Boolean);
    body = `${say('hello', esc(sbVoice('extra'))) || '<h1 class="sbh">Optional extras</h1><p class="m sbsub">None of these are needed. Set them up now or any time in You.</p>'}<div class="sbxlist">${X.map(([a, b, c]) => `<div class="sbxrow"><div><b>${a}</b><span class="s m">${b}</span></div>${c}</div>`).join('')}</div><div class="row" style="margin-top:20px"><button class="btn pri big" data-a="finish">Start studying</button></div>`; }
  return `<main class="sbsetup" style="max-width:760px">${top}${body}</main>`;
}
// The glimpse runs once by itself (about 2.8 s), then the name step. Reduced motion and "No buddy" never show it.
function sbGlimpse() { clearTimeout(sbGlimpseT); if (ui.page === 'setup' && SETUP[ui.step] === 'glimpse') sbGlimpseT = setTimeout(() => { if (ui.page === 'setup' && SETUP[ui.step] === 'glimpse') act.adv(''); }, Number(window.MESS_GLIMPSE) || 2800); }
// Open setup at the extras (after the tour's map, the first time).
function sbExtras() { ui.page = 'setup'; ui.step = SETUP.indexOf('extras'); db.extrasSeen = true; save(); render(); scrollTo(0, 0); }
// The first-run cutscene (messintro.js) plays once in a lifetime, so it is fetched while the welcome page is read, not for every visit.
let MC_LOAD = null;
const mcWanted = () => !db.setupDone && !db.introSeen && !petStill() && !window.MESS_NO_CUTSCENE;
const mcLoad = () => MC_LOAD = MC_LOAD || loadScript('js/messintro.js', () => typeof mcOpen === 'function').catch((e) => { MC_LOAD = null; throw e; });
addEventListener('load', () => { if (mcWanted()) mcLoad().catch(() => {}); });
Object.assign(act, {
  messintro: () => mcLoad().then(() => mcOpen(true), () => toast('The intro could not load. Check your connection and try again.')),
  startsetup: () => { ui.page = 'setup'; ui.step = 0; ui.note = ''; ui.petPick = db.pet && db.pet.on && petMine().includes(db.pet.kind) ? db.pet.kind : undefined; render(); if (!mcWanted()) return; if (typeof mcOpen === 'function') mcOpen(); else mcLoad().then(() => { if (mcWanted() && ui.page === 'setup' && ui.step === 0) mcOpen(); }, () => {}); /* no connection: setup simply opens */ },
  skipintro: () => { db.setupDone = true; save(); go('Today'); },
  seeintro: () => { ui.page = 'intro'; render(); },
  finish: () => { const skipped = ui.sbSkipped && petOn(); ui.sbSkipped = false; db.setupDone = true; save(); go('Today'); if (typeof petWake === 'function') petWake(); if (skipped) toast(PET_VOICE[db.pet.kind] ? PET_VOICE[db.pet.kind].skip : 'Tap me any time if you get lost.'); },
  sbpick: (v) => { ui.petPick = petMine().includes(v) ? v : null; render(); const b = $(`.sbpet[data-v="${v}"]`); if (b) b.focus(); },
  sbglimpsedone: () => { clearTimeout(sbGlimpseT); if (SETUP[ui.step] === 'glimpse') act.adv(''); },
  sbchoose: () => { const k = ui.petPick === undefined ? 'lub' : ui.petPick; if (!petMine().includes(k)) return; db.pet = Object.assign({}, db.pet || {}, { found: petFound(), on: true, kind: k }); save(); act.adv(''); if (petStill()) act.adv(''); else sbGlimpse(); },
  sbnone: () => { db.pet = Object.assign({}, db.pet || {}, { on: false }); save(); ui.step = SETUP.indexOf('glimpse'); act.adv(''); },
  sbset: (v) => { const i = v.indexOf('|'), k = v.slice(0, i), x = v.slice(i + 1), p = db.profile;
    if (k === 'year') { ui.sbYearUnsure = x === 'Not sure'; p.year = x === 'Not sure' ? '' : x; }
    else if (k === 'curriculum') { ui.sbExamUnsure = !x; p.curriculum = x; }
    save(); render(); const b = $(`[data-a=sbset][data-v="${CSS.escape(v)}"]`); if (b) b.focus(); },
  sbtour: () => { db.setupDone = true; save(); tourStart(1); if (ui.tour) ui.tour.setup = !db.extrasSeen; },
  sbskiptour: () => { db.setupDone = true; ui.sbSkipped = true; act.adv(''); db.extrasSeen = true; save(); },
  sbx: (v) => { db.setupDone = true; save(); if (v === 'ai') { ui.aiOpen = true; go('Profile'); setTimeout(() => { const e = document.getElementById('aisec'); if (e) e.scrollIntoView({ block: 'start' }); }, 0); } else if (v === 'bring') { go('Topics'); act.lecopen(); } },
  sbexam: () => { const v = val('sbexam'); if (!v) { toast('Pick a date first.'); return; } db.examDate = v; save(); render(); },
  next: () => { const e = $('#stepin'); if (e && SETUP[ui.step] === 'name') { db.profile.name = e.value.trim(); save(); } act.adv(''); },
  skipstep: () => act.adv(''),
  adv: (msg) => { if (ui.step >= SETUP.length - 1) return act.finish(); ui.step++; ui.note = msg; render(); const h = $('main h1, main .sbsay p, main h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
});
