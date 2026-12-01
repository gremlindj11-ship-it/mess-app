// Mess · intro.js · First open: the one-screen intro and setup.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, diagrams.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- intro + setup
// The first visit is one screen (Sofia, 30 Nov): what Mess is, that it's free, the being-built line above it, one way to start.
function intro() {
  return `<main class="introone"><div class="d" style="font-size:20px;letter-spacing:0">Mess</div><h1>All of med school.<br><span class="hl">One place.</span></h1><p class="introlede">A free study hub for medical students. Stories that explain conditions, questions, cards and your placement cases, all linked up. Use it with the AI you already have, or none. Your work is stored only on this device.</p><div class="introgo"><button class="btn pri big" data-a="startsetup">Set it up</button><span class="introalt"><button class="tlink" data-a="skipintro">Go straight in</button><button class="tlink" data-a="sampleon">See it with sample data</button></span></div><p class="s m introfoot">A study tool, not for patient care. Check anything clinical against current guidance.</p></main>`;
}
const pickS = (k) => (t) => { db.profile[k] = t === 'Not sure yet' ? '' : t; };
const STEP = [
  { q: 'What should we call you?', help: 'Just your first name. It stays on this device.', input: 'Your first name', act: pickS('name') },
  { q: 'What year are you in?', help: "We'll use this to find what matters for you.", opts: ['1st year', '2nd year', '3rd year', '4th year', 'Final year'], act: pickS('year') },
  { q: 'Where do you study?', help: 'Your uni shapes your exams and placements.', input: 'Type your uni', act: pickS('uni') },
  { q: 'Which course are you following?', help: 'Your scores and questions get sorted into its sections. You can change this later.', opts: COURSES, act: pickS('curriculum') },
  { q: 'Switch on the AI', help: 'This powers your patients, explanations and the Ask a question button. You can change it any time.', ai: true },
  { q: 'Stuck? Just ask.', help: "On any page, at any time, tap the ? in the corner. It knows what you're looking at. Ask anything, double check an answer, or report a mistake. It can also take you straight to what you need.", demo: true }
];
function setup() {
  const s = STEP[ui.step], last = ui.step === STEP.length - 1;
  return `<main style="max-width:760px"><div class="row mono s m" style="justify-content:space-between;margin-bottom:6px"><span>STEP ${ui.step + 1} OF ${STEP.length}</span><button class="m" style="background:none;border:0;min-height:40px" data-a="finish">Finish later</button></div><div class="bar" style="margin-bottom:clamp(30px,6vw,56px)"><i style="width:${(ui.step + 1) / STEP.length * 100}%"></i></div><h1 style="font-size:clamp(36px,6vw,58px)">${s.q}</h1><p class="m" style="font-size:18px;margin-bottom:22px">${s.help}</p>${s.ai ? aiChoices() : ''}${s.demo ? '<div class="card row" style="margin-bottom:18px"><span class="ask" style="position:static;display:inline-flex;align-items:center;justify-content:center" aria-hidden="true">?</span><span class="m">Always in the corner, on every page.</span></div>' : ''}${s.opts ? `<div class="row" style="margin-bottom:14px">${s.opts.map(o => `<button class="btn" style="background:var(--surface);border:0;min-height:50px" data-a="stepopt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>` : ''}${s.input ? `<input class="f" id="stepin" style="min-height:54px;font-size:17px;margin-bottom:14px" aria-label="${esc(s.q)}" placeholder="${esc(s.input)}" data-enter="next">` : ''}<p id="note" style="color:var(--acc);font-weight:500;min-height:24px">${esc(ui.note)}</p><div class="row"><button class="btn pri big" data-a="next">${last ? 'Finish' : 'Next'}</button>${last ? '' : '<button class="btn big" data-a="skipstep">Skip</button>'}</div></main>`;
}
Object.assign(act, {
  startsetup: () => { ui.page = 'setup'; ui.step = 0; ui.note = ''; render(); },
  skipintro: () => { db.setupDone = true; save(); go('Today'); },
  seeintro: () => { ui.page = 'intro'; render(); },
  finish: () => { db.setupDone = true; save(); go('Today'); },
  stepopt: (v) => { const s = STEP[ui.step]; s.act(v); save(); if (s.stay) { ui.note = v === 'Download a backup' ? 'Backup downloaded.' : ''; render(); } else act.adv(v + '.'); },
  next: () => { const s = STEP[ui.step], e = $('#stepin'); if (e && e.value.trim() && s.act) { s.act(e.value.trim()); save(); } act.adv(''); },
  skipstep: () => act.adv(''),
  adv: (msg) => { if (ui.step >= STEP.length - 1) return act.finish(); ui.step++; ui.note = msg; render(); }
});
