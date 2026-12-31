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
// "Look up peak flow" or "next time do a cannula" is a plan, not a skill done.
const SKILL_PLAN = /\b(?:next time|look(?:ing)? (?:it |this |that )?up|read (?:up|about)|revise|find out)\b[^.\n]*/gi, skillText = (c) => caseText(c).replace(SKILL_PLAN, ' ');
// Notes that sort themselves (ready.js) are stricter, and turn the default round (Placement walk, 31 Dec 2026): "Did it" and the tick need the student's
// own clear past action in the same breath as the skill. Anything less is offered ("Cannula?", rdTagRow) and ticks nothing. Older logs keep every tick they gave.
// What a note says about one skill: 'did' | 'helped' | 'watched' | 'tried' | 'other' (someone else did it, or shown how) | 'bare' (only named) | 'no' (never, forgot, a plan, a question) | ''.
const SK_WHO = /\b(?:he|she|they|nurses?|reg|registrar|consultant|doctor|dr|f[12]|fy[12]|sho|sister|hca|student|colleague|friend|partner|someone|somebody|patient|pt|team|midwife|physio|an(?:ae|e)sthetist|paramedic|phlebotomist|gp|who|mum|dad)\b/i;
const SK_NO = /\b(?:never|forgot|forget|without|(?:could|can|was|were|did|have|has|had|do|does|would|should|wo)n[’']?t|cannot|can not|did not|have not|had not|(?:not|nearly|almost|refused|declined|cancell?ed|asked|offered|wondered|if|whether|could|can|will|would|might|may|wish|supposed|meant|needs?|needed|wants?|wanted|waiting|due|awaiting))\b|[’']ll\b/i;
const SK_DO = /\b(?:did|took|put(?: in| up| on)?|inserted|placed|performed|gave|given|sutured|stitched|cannulated|catheteri[sz]ed|swabbed|dipped|sited|set up|drew up|changed|measured|recorded|applied|i(?:[’']ve| have)(?: now| finally)? done|got to (?:do|take|put in|insert|place|give)|managed (?:to (?:do|take|put in|insert|place|get)|an?|the|my))\b/gi, SK_HELP = /\b(?:helped|assisted)\b/gi, SK_WATCH = /\b(?:watched|observed|shadowed|saw|seen)\b/gi, SK_TRY = /\b(?:tried|attempted|had a go|practi[sc]ed|failed|missed|struggled)\b/i;
const SK_GAP = /\b(?:not|no|never|nearly|almost|until|to|how|about|teaching|session|lecture|history|hx|for|from|after|before|of|on|at|during|into|if|while|when|out|off|away|over|results?)\b|n[’']t\b/i, SK_MANY = /\b(?:set|lots?|loads?|one|couple|some|round|number|pair|few) of (?:the |my |his |her |their )?/gi;
const SK_END = /^\s*(?:session|lecture|tutorial|course|module|quiz|sim\w*|training|results?|reports?|back|out|off|wrong|trolley|machine|teaching)\b/i, SK_MODEL = /\b(?:model|mann?ikin|mannequin|dummy|simulat\w+|sim|fake|plastic|phantom|skills lab|osce)\b/i;
const SK_FILL = /^\W*(?:(?:and|then|also|so|today|tonight|yesterday|finally|just|actually|eventually|again|later|ok|okay|on|in|at|the|a|ward|clinic|theatre|placement|ed|gp|surgery|nights?|this|last|next|morning|afternoon|evening|week|after|lunch|busy|quiet|good|day|shift|my|first|second|time|successfully|personally|round)\b\W*)*$/i, SK_LED = /^\W*(?:i )?(?:clerked|saw|went|met|had|did|took|sat|spent|got|put|gave|examined|presented|helped|joined|attended|scrubbed)\b(?!.*\b(?:watch\w*|show\w*|told|asked|who|while)\b).*\b(?:and|then)(?: then| also| later)?\s*$/i;
// Is it the student doing it? Their "I", or nobody named before the verb, or a list of what they did ("Clerked a man and did his ECG").
const skMe = (pre) => { const i = /^(.*)\bi(?:[’']ve| have)?((?:\s+(?:also|then|just|finally|actually|eventually|successfully|now|later|only))*)\s*$/i.exec(pre); return i ? !/\b(?:if|whether|what|how|wish|where|that)\s*$/i.test(i[1]) && !/\bnever\b/i.test(i[1]) : SK_FILL.test(pre) || SK_LED.test(pre); };
const skVerb = (verb, a, b) => { verb.lastIndex = 0; let m; while ((m = verb.exec(a))) { const gap = a.slice(m.index + m[0].length).replace(SK_MANY, ' '); if (gap.length < 46 && !SK_GAP.test(gap) && !SK_WHO.test(gap.replace(/\b(?:patient|pt|he|she|they|mum|dad)(?:[’']s)\b/gi, '')) && skMe(a.slice(0, m.index))) return true; } return false; };
const SK_GOT = /(?:^|[\s,;:])(?:got (?:it|one|them|both)\b(?! (?:wrong|back|from))|did (?:it|one|them|both)\b|managed (?:it|one)\b|got (?:the|my|a|an|his|her)\b[^.]{0,14}\b(?:in|first (?:go|time|try)|second (?:go|time|try))\b)/i;
const SK_GETIN = /\bgot (?:(?:the|a|an|my|his|her|first|second|one) )*$/i, SK_IN = /^\s*(?:in\b(?! (?:clinic|theatre|a&e|ed)\b)|(?:on )?(?:the |my )?(?:first|second|third|1st|2nd|3rd) (?:go|time|try|attempt))/i;
function skillSay1(text, re) {
  const RANK = ['', 'no', 'other', 'bare', 'tried', 'watched', 'helped', 'did'], list = String(text).split(/([.!?\n]+)/); let best = '';
  for (let i = 0; i < list.length; i += 2) {
    const S = list[i], asks = /\?/.test(list[i + 1] || ''), parts = S.split(/([,;:]|\s-\s|\b(?:but|and then|then)\b)/i), next = list[i + 2] || ''; let was = '', at = '';
    for (let k = 0; k < parts.length; k += 2) {
      const cl = parts[k], m = re.exec(cl), sep = parts[k - 1] || '';
      if (!m) { if (at && at !== 'did' && !asks) { const g = SK_GOT.exec(' ' + cl); if (g && skMe((' ' + cl).slice(0, g.index)) && !(SK_WHO.test(parts.slice(0, k).join('')) && !/\bi\b/i.test((' ' + cl).slice(0, g.index + 3)))) { at = 'did'; if (RANK.indexOf('did') > RANK.indexOf(best)) best = 'did'; } } if (cl.trim() && !(sep === ',' && SK_LISTED(cl))) was = skillLead(cl); continue; }
      const a = cl.slice(0, m.index), b = cl.slice(m.index + m[0].length); let s;
      if (asks || !re.test(unplan(cl))) s = 'no';
      else if (/\b(?:failed|missed|couldn[’']?t get|didn[’']?t (?:get|manage)|unsuccessful\w*)\b/i.test(cl)) s = 'tried';
      else if (SK_NO.test(a) || /\bgot\b/i.test(a) && /^\s*(?:results? )?(?:back|from)\b/i.test(b)) s = 'no';
      else if (skHelp(a)) s = 'helped';
      else if (skTeach(a, m[0], b) || (skVerb(SK_DO, a, b) || SK_GETIN.test(a) && skMe(a.replace(SK_GETIN, '')) && SK_IN.test(b)) && !SK_END.test(b)) s = SK_MODEL.test(S) ? 'tried' : 'did';
      else if (skWatch(a)) s = 'watched';
      else if (was && sep === ',' && SK_LISTED(cl)) s = was;
      else if (SK_TRY.test(a) && skMe(a.slice(0, a.search(SK_TRY)))) s = 'tried';
      else if (SK_WHO.test(a) || /\b(?:read|revised|learn\w*|osces?|lecture|tutorial|teaching|session|quiz)\b.*\b(?:about|on|up)\b/i.test(a) || /^\s*(?:was |were )?(?:done|inserted|placed|taken|sited|put in)?\s*by (?!me\b)/i.test(b)) s = 'other';
      else s = DOING.test(cl) ? 'bare' : '';
      if (s === 'did' && /^\W*(?:but )?(?:i )?(?:failed|missed|couldn[’']?t get)\b/i.test(next + ' ') && !SK_GOT.test(' ' + next)) s = 'tried';
      if (s !== 'did' && s !== 'no' && !asks) { const g = SK_GOT.exec(b), who = SK_WHO.test(a); if (g && (/\bi\W*$/i.test(b.slice(0, g.index + 1)) || !who && !SK_WHO.test(b.slice(0, g.index + 1))) && !SK_MODEL.test(S)) s = 'did'; }
      if (s && s !== 'bare') was = s; at = s; if (RANK.indexOf(s) > RANK.indexOf(best)) best = s;
    }
  }
  return best;
}
const SK_ANY = new RegExp(`\\b(?:${PROC}|${PROC_CARE}|${SKILL_LIST.map(s => s.re.source.replace(/^\\b\(|\)\\b$/g, '')).join('|')}|stitched|sutured)\\b`, 'gi');
const SK_LISTED = (cl) => /\w/.test(cl) && !cl.replace(SK_ANY, ' ').replace(/\b(?:and|also|an?|the|some|then|his|her|their|my|first|two|three|\d+)\b/gi, ' ').replace(/\W+/g, '');
// The clause a list hangs from: "Did bloods, an ABG and an ECG".
const skillLead = (cl) => { const m = new RegExp(SK_ANY.source, 'i').exec(cl); if (!m || !unplan(cl).trim() || SK_NO.test(cl.slice(0, m.index)) || SK_MODEL.test(cl)) return ''; const a = cl.slice(0, m.index), b = cl.slice(m.index + m[0].length); return skWatch(a) ? 'watched' : skHelp(a) ? 'helped' : skVerb(SK_DO, a, b) && !SK_END.test(b) ? 'did' : ''; };
// "Watched a cannula", "saw the reg put in a cannula": straight after the word, or done by staff they were watching. "Saw a patient with ECG changes" is neither.
const skWatch = (a) => { SK_WATCH.lastIndex = 0; const m = SK_WATCH.exec(a); if (!m || !skMe(a.slice(0, m.index))) return false; const g = a.slice(m.index + m[0].length); return !/\b(?:with|and|after|before|about)\b/i.test(g) && (g.trim().split(/\s+/).length < 4 && !SK_WHO.test(g) || SK_WHO.test(g) && /\b(?:do(?:ing)?|did|put(?:ting)?|tak(?:e|ing)|insert(?:ing)?|plac(?:e|ing)|perform(?:ing)?|giv(?:e|ing)|try(?:ing)?|get(?:ting)?)\b/i.test(g)); };
const skHelp = (a) => { SK_HELP.lastIndex = 0; const m = SK_HELP.exec(a); return !!m && skMe(a.slice(0, m.index)) && a.length - m.index < 60; };
const skTeach = (a, w, b) => { const m = /^inhal/i.test(w) && /\b(?:taught|showed|explained|demonstrated)\b/i.exec(a); return !!m && skMe(a.slice(0, m.index)) && !/\bto (?:me|us)\b/i.test(a + b) && !/\b(?:me|us)\b/i.test(a.slice(m.index)); };
// Every skill a self-sorting note names, with what it says. A skill the student pressed "+ Cannula?" on (c.skills) counts as done.
const SK_WAS = new WeakMap();
function skillsSaid(c) {
  const t = caseText(c), h = SK_WAS.get(c); let l = h && h.t === t ? h.l : null; if (!l) { l = SKILL_LIST.filter(s => s.re.test(t)).map(s => [s.id, skillSay1(t, s.re)]).filter(x => x[1]); SK_WAS.set(c, { t, l }); }
  const own = Array.isArray(c.skills) ? c.skills : [], all = !c.auto.includes('d') && c.did === 'did'; // they said "Did it" themselves: every skill it names, unless the words say no. Changed to Helped or Watched: none of them
  return l.map(([id, s]) => [id, own.includes(id) || all && (s === 'bare' || s === 'tried') ? 'did' : s === 'did' && !c.auto.includes('d') && c.did !== 'did' ? /^(?:helped|watched)$/.test(c.did) ? c.did : 'tried' : s]).concat(own.filter(id => SKILL_LIST.some(s => s.id === id) && !l.some(x => x[0] === id)).map(id => [id, 'did']));
}
// The surest thing it says about any skill: "F1 did bloods and I did the ECG" is the student's ECG.
const skillTop = (t) => { const R = ['', 'no', 'other', 'bare', 'tried', 'watched', 'helped', 'did']; return [new RegExp(SK_ANY.source, 'i'), ...SKILL_LIST.map(s => s.re).filter(re => re.test(t))].map(re => skillSay1(t, re)).reduce((a, b) => R.indexOf(b) > R.indexOf(a) ? b : a, ''); };
const skillPart = (t) => { const s = skillTop(t); return ['did', 'helped', 'watched'].includes(s) ? s : ''; };
// Does the note count as a skill at all? Not when all it says is that someone else did one, or that it hasn't happened.
const skillIs = (t) => !['no', 'other'].includes(skillTop(t));
function skillState() {
  const own = db.skillTicks && typeof db.skillTicks === 'object' ? db.skillTicks : {}, out = {};
  const logs = db.cases.filter(c => c.kind && kindsOf(c).includes('skill')).map(c => { const t = skillText(c); if (typeof c.auto === 'string') { const said = c.auto === '' && !c.note && SKILL_LIST.some(s => s.name === c.title) ? SKILL_LIST.filter(s => s.name === c.title).map(s => [s.id, c.did || 'bare']) : skillsSaid(c); return { t: '', on: isDay(c.on) ? c.on : '', said: Object.fromEntries(said) }; } return { t, on: isDay(c.on) ? c.on : '', did: c.did === 'did' && (!SKILL_MISS.test(t) || SKILL_GOT.test(t)) }; });
  SKILL_LIST.forEach(s => {
    const l = logs.filter(x => x.said ? /^(?:did|helped|watched|tried)$/.test(x.said[s.id] || '') : s.re.test(x.t)), did = l.filter(x => x.said ? x.said[s.id] === 'did' : x.did && (!skillSaw(s).test(x.t) || SKILL_GOT.test(x.t))), mine = Object.prototype.hasOwnProperty.call(own, s.id) ? own[s.id] : '';
    out[s.id] = { done: mine === 'y' || mine !== 'n' && did.length > 0, seen: l.length > 0, n: did.length, last: l.map(x => x.on).sort().pop() || '' };
  });
  return out;
}
const skillNote = (x) => x.done ? (x.n > 1 ? `${x.n} times · ` : '') + (x.last ? dayWord(x.last) : 'Done') : x.seen ? 'Watched, helped or tried' : '';
function skillList() {
  const st = skillState();
  const line = (s) => { const x = st[s.id], note = skillNote(x); return `<li class="${x.done ? 'done' : ''}"><button class="sktick" role="checkbox" aria-checked="${x.done}" data-a="skilltick" data-v="${s.id}"><i aria-hidden="true">${x.done ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</i><span>${s.name}${note ? `<small>${note}</small>` : ''}</span></button><button class="sklog" data-a="skilllog" data-v="${s.id}" title="Log it" aria-label="Log ${s.name}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></li>`; };
  return `<div class="sklist"><p class="s m">Ticks itself from your logs, or tap to tick. Your uni's sign-off is the one that counts.</p>${skillAskRow()}${SKILL_LEVELS.map(([k, h]) => `<h3>${h}</h3><ul>${SKILL_LIST.filter(s => s.level === k).map(line).join('')}</ul>`).join('')}<p class="s m">Based on the GMC's <a class="tlink" href="${GMC_URL}" target="_blank" rel="noopener">practical skills list</a>, which sets these levels for new doctors.</p></div>`;
}
const skillFocus = (a, v) => { const b = document.querySelector(`[data-a="${a}"]${v ? `[data-v="${v}"]` : ''}`); if (b) b.focus({ preventScroll: true }); };
Object.assign(act, {
  skillsopen: () => { ui.skillsOpen = !ui.skillsOpen; if (ui.skillsOpen) ui.curId = null; render(); if (KEYED) skillFocus('skillsopen'); },
  skilltick: (v) => { const s = SKILL_LIST.find(x => x.id === v); if (!s) return; if (!db.skillTicks || typeof db.skillTicks !== 'object') db.skillTicks = {}; db.skillTicks[v] = skillState()[v].done ? 'n' : 'y'; save(); render(); skillFocus('skilltick', v); },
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
