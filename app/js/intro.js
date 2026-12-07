// Mess · intro.js · First open: the one-screen intro and setup.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, diagrams.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- intro + setup
// The first visit is one screen (Sofia, 30 Nov): what Mess is, that it's free, the being-built line above it, one way to start.
function intro() {
  return `<main class="introone"><div class="d" style="font-size:20px;letter-spacing:0">Mess</div><h1>All of med school.<br><span class="hl">One place.</span></h1><p class="introlede">A free study hub for medical students. Stories that explain conditions, questions, cards and your placement cases, all linked up. Use it with the AI you already have, or none. Your work is stored only on this device.</p><div class="introgo"><button class="btn pri big" data-a="startsetup">Set it up</button><span class="introalt"><button class="tlink" data-a="skipintro">Go straight in</button><button class="tlink" data-a="sampleon">See it with sample data</button></span></div><p class="s m introfoot">A study tool, not for patient care. Check anything clinical against current guidance.</p></main>`;
}
// ---------- setup (v3, Sofia 6 Dec 22:08 to 23:03): pick a study buddy, your name, three picks, then "Want the grand tour?".
// It replaces the old six steps: uni and AI moved to Me, and the ? lesson is the tour's last basic stop.
const YEARS = ['1st year', '2nd year', '3rd year', '4th year', 'Final year', 'Not sure'];
const EXAMS = [['Finals / UKMLA', 'UKMLA'], ['PLAB', 'PLAB'], ['USMLE', 'USMLE'], ['Something else', 'Something else'], ['Not sure', '']];
const WANTS = ['All of it', 'Learning topics', 'Question practice', 'OSCEs', 'Placement cases', 'Lectures into cards'];
// "All of it" stands for every other choice, so picking it clears them, and picking one clears "All of it".
const wantsToggle = (cur, v) => v === 'All of it' ? (cur.includes(v) ? [] : [v]) : cur.includes(v) ? cur.filter(x => x !== v) : [...cur.filter(x => x !== 'All of it'), v];
const SETUP = ['buddy', 'name', 'picks', 'offer'];
function setup() {
  const k = SETUP[ui.step] || 'buddy', p = db.profile, pet = petOn(), pn = petName(), nm = (p.name || '').trim();
  const say = (mood, html) => pet ? `<div class="sbsay">${petImg(db.pet.kind, mood, 2, 'hop')}<p>${html}</p></div>` : '';
  const top = `<div class="row mono s m" style="justify-content:space-between;margin-bottom:6px"><span>STEP ${ui.step + 1} OF ${SETUP.length}</span><button class="m" style="background:none;border:0;min-height:40px" data-a="finish">Finish later</button></div><div class="bar" style="margin-bottom:clamp(22px,5vw,40px)"><i style="width:${(ui.step + 1) / SETUP.length * 100}%"></i></div>`;
  let body = '';
  if (k === 'buddy') { const sel = ui.petPick === undefined ? 'lub' : ui.petPick; body = `<h1 class="sbh">Choose your study buddy</h1><p class="m sbsub">They show you round, then sit in the corner being useful. You can swap any time in Me.</p><div class="sbstage" role="group" aria-label="Study buddies">${PET_ORDER.map(q => `<button class="sbpet" data-a="sbpick" data-v="${q}" aria-pressed="${sel === q}">${petImg(q, sel === q ? 'hello' : 'idle', 2)}<b>${PETS[q].name}</b></button>`).join('')}</div><p class="sbblurb" aria-live="polite">${sel ? `<b>${PETS[sel].name}, ${PETS[sel].what}.</b> ${esc(PETS[sel].blurb)}` : 'Tap one to meet them.'}</p><div class="row"><button class="btn pri big" data-a="sbchoose" ${sel ? '' : 'disabled'}>Choose ${sel ? PETS[sel].name : ''}</button><button class="btn big" data-a="sbnone">No buddy, thanks</button></div>`; }
  if (k === 'name') body = `${say('hello', `Hi! I'm ${pn}. What should I call you? "Dr" is a few years off, so first name for now.`) || '<h1 class="sbh">What should we call you?</h1>'}<input class="f" id="stepin" style="min-height:54px;font-size:17px;margin:14px 0 6px;max-width:420px" aria-label="Your first name" placeholder="Your first name" value="${esc(nm)}" autocomplete="given-name" data-enter="next"><p class="s m" style="margin:0 0 18px">It stays on this device.</p><div class="row"><button class="btn pri big" data-a="next">That's me</button><button class="btn big" data-a="skipstep">Skip</button></div>`;
  if (k === 'picks') { const row = (key, l, opts, multi) => `<h2 class="sbq">${l}</h2><div class="row sbchips" role="group" aria-label="${esc(l)}">${opts.map(o => { const [lab, v] = Array.isArray(o) ? o : [o, o]; const on = multi ? (p.wants || []).includes(v) : key === 'year' ? p.year === v || (v === 'Not sure' && ui.sbYearUnsure) : key === 'curriculum' ? (v ? p.curriculum === v : ui.sbExamUnsure) : false; return `<button class="seg ${on ? 'on' : ''}" data-a="sbset" data-v="${key}|${esc(v)}" aria-pressed="${on}">${esc(lab)}</button>`; }).join('')}</div>`;
    body = `${say('idle', `Nice one${nm ? ', ' + esc(nm) : ''}. Three quick ones, then I stop asking questions.`) || '<h1 class="sbh">Three quick ones</h1>'}${row('year', 'What year are you in?', YEARS)}${row('curriculum', 'Which exams?', EXAMS)}${row('wants', 'What do you want Mess for? Pick as many as you like', WANTS, true)}<div class="row" style="margin-top:22px"><button class="btn pri big" data-a="next">Done</button></div><p class="s m" style="margin:8px 0 0">All of these change any time in Me.</p>`; }
  if (k === 'offer') body = `${say('hello', `Right${nm ? ', ' + esc(nm) : ''}. Want the grand tour? Six stops, then you're in.`) || `<h1 class="sbh">Want a quick look round?</h1><p class="m sbsub">Six stops to show where things live. You can skip at any point.</p>`}<div class="row" style="margin-top:18px"><button class="btn pri big" data-a="sbtour">Show me</button><button class="btn big" data-a="finish">I'll explore</button></div><p class="s m" style="margin:10px 0 0">${pet ? `Tap ${pn} any time to see it again.` : 'Tap the ? any time to see it again.'}</p>`;
  return `<main class="sbsetup" style="max-width:760px">${top}${body}</main>`;
}
Object.assign(act, {
  startsetup: () => { ui.page = 'setup'; ui.step = 0; ui.note = ''; ui.petPick = db.pet && db.pet.on ? db.pet.kind : undefined; render(); },
  skipintro: () => { db.setupDone = true; save(); go('Today'); },
  seeintro: () => { ui.page = 'intro'; render(); },
  finish: () => { db.setupDone = true; save(); go('Today'); if (typeof petWake === 'function') petWake(); },
  sbpick: (v) => { ui.petPick = PETS[v] ? v : null; render(); const b = $(`.sbpet[data-v="${v}"]`); if (b) b.focus(); },
  sbchoose: () => { const k = ui.petPick === undefined ? 'lub' : ui.petPick; if (!PETS[k]) return; db.pet = Object.assign({}, db.pet || {}, { on: true, kind: k }); save(); act.adv(''); },
  sbnone: () => { db.pet = Object.assign({}, db.pet || {}, { on: false }); save(); act.adv(''); },
  sbset: (v) => { const i = v.indexOf('|'), k = v.slice(0, i), x = v.slice(i + 1), p = db.profile;
    if (k === 'wants') p.wants = wantsToggle(p.wants || [], x);
    else if (k === 'year') { ui.sbYearUnsure = x === 'Not sure'; p.year = x === 'Not sure' ? '' : x; }
    else if (k === 'curriculum') { ui.sbExamUnsure = !x; p.curriculum = x; }
    save(); render(); const b = $(`[data-a=sbset][data-v="${CSS.escape(v)}"]`); if (b) b.focus(); },
  sbtour: () => { db.setupDone = true; save(); tourStart(1); },
  next: () => { const e = $('#stepin'); if (e && SETUP[ui.step] === 'name') { db.profile.name = e.value.trim(); save(); } act.adv(''); },
  skipstep: () => act.adv(''),
  adv: (msg) => { if (ui.step >= SETUP.length - 1) return act.finish(); ui.step++; ui.note = msg; render(); const h = $('main h1, main .sbsay p, main h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
});
