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
// "Saw" only counts against a skill in the same breath as it: "saw a man with breathlessness, did an ABG" is an ABG done.
const SKILL_MISS = /\b(watched|observed|failed|missed|unsuccessful\w*|couldn'?t|didn'?t (get|manage))\b/i, SKILL_GOT = /\b(got it|got one|managed|success\w*)\b/i;
const skillSaw = (s) => new RegExp('\\bsaw\\b(?:(?!\\b(?:then|and (?:did|took|got|gave|tried|put|inserted|performed|sent))\\b)[^.,;\\n])*' + s.re.source, 'i');
function skillState() {
  const own = db.skillTicks && typeof db.skillTicks === 'object' ? db.skillTicks : {}, out = {};
  const logs = db.cases.filter(c => c.kind && kindsOf(c).includes('skill')).map(c => { const t = caseText(c); return { t, on: isDay(c.on) ? c.on : '', did: c.did === 'did' && (!SKILL_MISS.test(t) || SKILL_GOT.test(t)) }; });
  SKILL_LIST.forEach(s => {
    const l = logs.filter(x => s.re.test(x.t)), did = l.filter(x => x.did && (!skillSaw(s).test(x.t) || SKILL_GOT.test(x.t))), mine = Object.prototype.hasOwnProperty.call(own, s.id) ? own[s.id] : '';
    out[s.id] = { done: mine === 'y' || mine !== 'n' && did.length > 0, seen: l.length > 0, n: did.length, last: l.map(x => x.on).sort().pop() || '' };
  });
  return out;
}
const skillNote = (x) => x.done ? (x.n > 1 ? `${x.n} times · ` : '') + (x.last ? dayWord(x.last) : 'Done') : x.seen ? 'Watched, helped or tried' : '';
function skillRow() {
  const st = skillState(), n = SKILL_LIST.filter(s => st[s.id].done).length, open = !!ui.skillsOpen;
  const line = (s) => { const x = st[s.id], note = skillNote(x); return `<li class="${x.done ? 'done' : ''}"><button class="sktick" role="checkbox" aria-checked="${x.done}" data-a="skilltick" data-v="${s.id}"><i aria-hidden="true">${x.done ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</i><span>${s.name}${note ? `<small>${note}</small>` : ''}</span></button><button class="sklog" data-a="skilllog" data-v="${s.id}" title="Log it" aria-label="Log ${s.name}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></li>`; };
  return `<div class="skills"><button class="skrow" data-a="skillsopen" aria-expanded="${open}"><span>Practical skills</span><b>${n} of ${SKILL_LIST.length}</b><svg class="${open ? 'up' : ''}" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${open ? `<div class="sklist"><p class="s m">Ticks itself from your logs, or tap to tick. Your uni's sign-off is the one that counts.</p>${skillAskRow()}${SKILL_LEVELS.map(([k, h]) => `<h3>${h}</h3><ul>${SKILL_LIST.filter(s => s.level === k).map(line).join('')}</ul>`).join('')}<p class="s m">Based on the GMC's <a class="tlink" href="${GMC_URL}" target="_blank" rel="noopener">practical skills list</a>, which sets these levels for new doctors.</p></div>` : ''}</div>`;
}
const skillFocus = (a, v) => { const b = document.querySelector(`[data-a="${a}"]${v ? `[data-v="${v}"]` : ''}`); if (b) b.focus({ preventScroll: true }); };
Object.assign(act, {
  skillsopen: () => { ui.skillsOpen = !ui.skillsOpen; render(); skillFocus('skillsopen'); },
  skilltick: (v) => { const s = SKILL_LIST.find(x => x.id === v); if (!s) return; if (!db.skillTicks || typeof db.skillTicks !== 'object') db.skillTicks = {}; db.skillTicks[v] = skillState()[v].done ? 'n' : 'y'; save(); render(); skillFocus('skilltick', v); },
  // Puts the skill in the box above, so the student only adds where and how it went.
  skilllog: (v) => { const s = SKILL_LIST.find(x => x.id === v); if (!s) return; logPark(); LOGD = { ...LOG0(), t: s.name, kinds: ['skill'] }; logKeep(); ui.logDone = null; render(); const b = $('#logt'); if (b) { b.focus(); b.setSelectionRange(b.value.length, b.value.length); b.scrollIntoView({ block: 'center' }); } }
});

// What to say on the ward, one skill at a time, for the ones not ticked yet (Sofia, 30 Dec 2026, on the full-screen sign this replaced: "wtf is this
// lmaooooo im suposed to hsow someone"). Never one the GMC sets for a simulation, and nothing from a log's own words. The ones they have watched come first.
const skillWant = () => { const st = skillState(); return SKILL_LIST.filter(s => s.level !== 'sim' && !st[s.id].done).sort((a, b) => st[b.id].seen - st[a.id].seen); };
const SKILL_A = { can: 'a cannula', abg: 'an arterial blood gas', ecg: 'an ECG', cath: 'a urinary catheter', pef: 'a peak flow', dip: 'a urine dipstick', bm: 'a finger-prick glucose', wound: 'stitches or a dressing' };
const skillSay = (s) => `If there\u2019s ${SKILL_A[s.id] || 'any ' + s.name.toLowerCase()} today, could I have a go${s.level === 'watch' ? ' with you watching' : ''}?`;
const skillNext = () => { const w = skillWant(); return w.length ? w[(ui.skAsk || 0) % w.length] : null; };
function skillAskRow() {
  const w = skillWant(), s = skillNext(); if (!s) return '';
  const ib = (a, label, ic) => `<button class="ib" data-a="${a}" aria-label="${label}" title="${label}">${ic}</button>`;
  return `<div class="skask"><p><span class="s m">Still to try: ${w.length}. You could ask:</span><br><b>\u201c${skillSay(s)}\u201d</b></p>${ib('skillcopy', 'Copy it', SV('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V4H4v11h5"/>'))}${w.length > 1 ? ib('skillother', 'Another skill', SV('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>')) : ''}</div>`;
}
Object.assign(act, {
  skillother: () => { ui.skAsk = (ui.skAsk || 0) + 1; render(); skillFocus('skillother'); },
  skillcopy: async () => { const s = skillNext(); if (s) toast(await copyText(skillSay(s)) ? 'Copied.' : 'Copy didn\u2019t work.'); }
});
