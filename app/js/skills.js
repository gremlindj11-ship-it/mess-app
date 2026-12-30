// Mess · skills.js · The GMC's 23 practical skills on Placement: one row that opens into a list, filled in from what the student logged.
// Loaded with logs.js. Names are Mess's own short ones for the 23 in the GMC's "Practical skills and procedures" (2019), and the groups are the
// GMC's three levels for a new doctor. Nothing here says how to do a skill, and a tick is only the student's own note: the university's portfolio
// stays the record that counts. db.skillTicks = { id: 'y' | 'n' } holds only what was ticked or unticked by hand.
const GMC_URL = 'https://www.gmc-uk.org/education/standards-guidance-and-curricula/standards-and-outcomes/outcomes-for-graduates/outcomes-for-graduates---practical-skills-and-procedures/procedures';
const SKILL_LEVELS = [['near', 'By yourself, with help nearby'], ['watch', 'With someone watching you'], ['sim', 'In a simulation']];
const SKILL_LIST = [
  ['obs', 'near', 'Observations', 'obs|observations|news2?|blood pressures?|bp'],
  ['pef', 'near', 'Peak flow', 'peak (?:expiratory )?flows?|pefr?'],
  ['eyes', 'near', 'Ophthalmoscopy', 'ophthalmoscop\\w*|fundoscop\\w*'],
  ['ears', 'near', 'Otoscopy', 'otoscop\\w*'],
  ['ven', 'near', 'Venepuncture', 'ven[ei]puncture\\w*|phlebotomy|bloods|blood tests?'],
  ['bm', 'near', 'Finger-prick glucose', 'bms?|(?:finger[- ]?prick|capillary|blood) (?:glucose|sugars?)|cbgs?|finger[- ]?pricks?'],
  ['dip', 'near', 'Urine dipstick', 'urine dips?(?:tick)?s?|dipsticks?|urinalysis'],
  ['ecg', 'near', 'ECG', 'ecgs?'],
  ['swab', 'near', 'Swabs', 'swab\\w*'],
  ['move', 'near', 'Moving and handling', '(?:moving and|manual) handling|hoist\\w*|log ?rolls?'],
  ['inh', 'near', 'Inhaler teaching', 'inhalers?'],
  ['oxy', 'near', 'Oxygen', 'oxygen|o2'],
  ['cult', 'watch', 'Blood cultures', 'blood cultures?'],
  ['abg', 'watch', 'Arterial blood gas', 'abgs?|(?:arterial )?blood gas(?:es)?'],
  ['scrub', 'watch', 'Scrubbing up', 'scrub(?:s|bed|bing)?'],
  ['inf', 'watch', 'Setting up an infusion', 'infusions?|(?:iv )?fluids|drips?'],
  ['inj', 'watch', 'Injections', 'inject\\w*|iv antibiotics?|vaccinat\\w*'],
  ['can', 'watch', 'Cannula', 'cannula\\w*'],
  ['cath', 'watch', 'Urinary catheter', 'catheter\\w*'],
  ['wound', 'watch', 'Stitches and dressings', 'sutur\\w*|stitch\\w*|dressings?|wound (?:care|closure)'],
  ['la', 'watch', 'Local anaesthetic', 'local an(?:ae|e)sthetic\\w*|lidocaine|lignocaine'],
  ['tx', 'sim', 'Blood transfusion', '(?:blood )?transfusions?'],
  ['ng', 'sim', 'NG tube', '(?:ng|nasogastric)(?: tubes?)?']
].map(([id, level, name, re]) => ({ id, level, name, re: new RegExp(`\\b(${re})\\b`, 'i') }));

// What the logs say about one skill: 'done', 'seen' or ''. Watching, helping or not getting it counts as seen.
const SKILL_MISS = /\b(watched|observed|saw|failed|missed|unsuccessful\w*|couldn'?t|didn'?t (get|manage))\b/i, SKILL_GOT = /\b(got it|got one|managed|success\w*)\b/i;
function skillState() {
  const own = db.skillTicks && typeof db.skillTicks === 'object' ? db.skillTicks : {}, out = {};
  const logs = db.cases.filter(c => c.kind && kindsOf(c).includes('skill')).map(c => { const t = caseText(c); return { t, on: isDay(c.on) ? c.on : '', did: c.did === 'did' && (!SKILL_MISS.test(t) || SKILL_GOT.test(t)) }; });
  SKILL_LIST.forEach(s => {
    const l = logs.filter(x => s.re.test(x.t)), did = l.filter(x => x.did), mine = Object.prototype.hasOwnProperty.call(own, s.id) ? own[s.id] : '';
    out[s.id] = { done: mine === 'y' || mine !== 'n' && did.length > 0, seen: l.length > 0, n: did.length, last: l.map(x => x.on).sort().pop() || '' };
  });
  return out;
}
const skillNote = (x) => x.done ? (x.n > 1 ? `${x.n} times · ` : '') + (x.last ? dayWord(x.last) : 'Done') : x.seen ? 'Watched, helped or tried' : '';
function skillRow() {
  const st = skillState(), n = SKILL_LIST.filter(s => st[s.id].done).length, open = !!ui.skillsOpen;
  const line = (s) => { const x = st[s.id], note = skillNote(x); return `<li class="${x.done ? 'done' : ''}"><button class="sktick" role="checkbox" aria-checked="${x.done}" data-a="skilltick" data-v="${s.id}"><i aria-hidden="true">${x.done ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</i><span>${s.name}${note ? `<small>${note}</small>` : ''}</span></button><button class="sklog" data-a="skilllog" data-v="${s.id}" title="Log it" aria-label="Log ${s.name}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></li>`; };
  return `<div class="skills"><button class="skrow" data-a="skillsopen" aria-expanded="${open}"><span>Practical skills</span><b>${n} of ${SKILL_LIST.length}</b><svg class="${open ? 'up' : ''}" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${open ? `<div class="sklist"><p class="s m">Ticks itself from your logs, or tap to tick. Your uni's sign-off is the one that counts.</p>${skillWant().length ? '<button class="btn skshow" data-a="skillshow" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2-3.4A8 8 0 1 1 21 12z"/></svg>Show staff what I need</button>' : ''}${SKILL_LEVELS.map(([k, h]) => `<h3>${h}</h3><ul>${SKILL_LIST.filter(s => s.level === k).map(line).join('')}</ul>`).join('')}<p class="s m">Based on the GMC's <a class="tlink" href="${GMC_URL}" target="_blank" rel="noopener">practical skills list</a>, which sets these levels for new doctors.</p></div>` : ''}</div>`;
}
const skillFocus = (a, v) => { const b = document.querySelector(`[data-a="${a}"]${v ? `[data-v="${v}"]` : ''}`); if (b) b.focus({ preventScroll: true }); };
Object.assign(act, {
  skillsopen: () => { ui.skillsOpen = !ui.skillsOpen; render(); skillFocus('skillsopen'); },
  skilltick: (v) => { const s = SKILL_LIST.find(x => x.id === v); if (!s) return; if (!db.skillTicks || typeof db.skillTicks !== 'object') db.skillTicks = {}; db.skillTicks[v] = skillState()[v].done ? 'n' : 'y'; save(); render(); skillFocus('skilltick', v); },
  // Puts the skill in the box above, so the student only adds where and how it went.
  skilllog: (v) => { const s = SKILL_LIST.find(x => x.id === v); if (!s) return; logPark(); LOGD = { ...LOG0(), t: s.name, kinds: ['skill'] }; logKeep(); ui.logDone = null; render(); const b = $('#logt'); if (b) { b.focus(); b.setSelectionRange(b.value.length, b.value.length); b.scrollIntoView({ block: 'center' }); } }
});

// ---------- "Show staff": a full-screen card in big words, to hold up when a doctor or nurse asks what you need.
// UCL's placement guide tells students to say what they hope to learn and ask which skills they could practise. The app only offers skills not yet
// ticked, never one the GMC sets for a simulation, and nothing from a log's own words (they may be about a patient). db.skillAsk = the ids picked.
const SKILL_MAX = 3;
const skillWant = () => { const st = skillState(); return SKILL_LIST.filter(s => s.level !== 'sim' && !st[s.id].done).sort((a, b) => st[b.id].seen - st[a.id].seen); }; // the ones they have watched come first, and are the only guess it makes
const skillPicked = () => { const w = skillWant(), st = skillState(); return Array.isArray(db.skillAsk) ? db.skillAsk.map(id => w.find(s => s.id === id)).filter(Boolean).slice(0, SKILL_MAX) : w.filter(s => st[s.id].seen).slice(0, SKILL_MAX); };
const skillSay = () => 'Hi, I\u2019m a medical student. If there\u2019s a chance today, could I try: ' + skillPicked().map(s => s.name + (s.level === 'watch' ? ' (with someone watching)' : '')).join(', ') + '?';
let SKCARD = null;
function skillCard() {
  // Picking and showing are two screens, so nothing moves under the finger while picking.
  const c = SKCARD, on = skillPicked(), ids = on.map(s => s.id); if (!on.length) c.pick = true;
  const ib = (k, label, title, ic) => `<button class="ib" data-k="${k}" aria-label="${label}" title="${title}">${ic}</button>`;
  c.box.innerHTML = `<div class="skcbar">${c.pick ? '' : ib('pick', 'Change the skills', 'Change', PEN) + ib('copy', 'Copy as a message', 'Copy', SV('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V4H4v11h5"/>'))}${ib('shut', 'Close', 'Close', CROSS)}</div>
<div class="skcmain" tabindex="-1">${c.pick ? `<h2>What do you need today?</h2><div class="skcpick" role="group" aria-label="Pick up to ${SKILL_MAX}"><p class="s m">Pick up to ${SKILL_MAX}.</p>${skillWant().map(s => { const y = ids.includes(s.id); return `<button class="seg${y ? ' on' : ''}" data-k="sk" data-v="${s.id}" aria-pressed="${y}">${s.name}</button>`; }).join('')}</div><div class="skcgo"><button class="btn pri" data-k="pick"${on.length ? '' : ' disabled'}>Show it</button></div>`
    : `<p>Hi, I\u2019m a medical student. If there\u2019s a chance today, could I try:</p><ul>${on.map(s => `<li>${s.name}${s.level === 'watch' ? '<small>With someone watching me</small>' : ''}</li>`).join('')}</ul>`}</div><p class="s skcnote" role="status"></p>`;
}
function skillCardShut(gone) {
  const c = SKCARD; if (!c) return; SKCARD = null; document.removeEventListener('keydown', c.key, true); removeEventListener('popstate', c.pop); c.box.remove();
  const back = () => skillFocus('skillshow'); // closing takes back its step in the history, which redraws the page, so the focus goes back after it
  if (gone === true) setTimeout(back, 0); else if (history.state && history.state.skc) { addEventListener('popstate', () => setTimeout(back, 0), { once: true }); history.back(); } else back();
}
act.skillshow = () => {
  if (SKCARD || !skillWant().length) return; const box = document.createElement('div'); box.className = 'skcard'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'What I need, to show staff');
  const c = SKCARD = { box, pick: false, pop: () => skillCardShut(true) }, focus = (k, v) => { const b = box.querySelector(`[data-k="${k}"]${v ? `[data-v="${v}"]` : ''}`); if (b) b.focus({ preventScroll: true }); };
  box.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k, v = b.dataset.v;
    if (k === 'shut') return skillCardShut(); if (k === 'copy') { const ok = await copyText(skillSay()), n = box.querySelector('.skcnote'); if (n) n.textContent = ok ? 'Copied.' : 'Copy didn\u2019t work.'; return; }
    if (k === 'pick') c.pick = !c.pick; else { const now = skillPicked().map(s => s.id); db.skillAsk = now.includes(v) ? now.filter(x => x !== v) : [...now, v].slice(-SKILL_MAX); save(); } // a fourth takes the place of the first
    const y = box.scrollTop; skillCard(); box.scrollTop = y; focus(k, v);
  });
  c.key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); skillCardShut(); return; } if (e.key !== 'Tab') return; const l = [...box.querySelectorAll('button:not(:disabled)')], i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } };
  document.addEventListener('keydown', c.key, true); document.body.append(box); skillCard(); history.pushState({ skc: 1 }, ''); addEventListener('popstate', c.pop); box.querySelector('.skcmain').focus({ preventScroll: true });
};
