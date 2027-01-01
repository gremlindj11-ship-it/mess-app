// Mess · logsmart.js · What the Placement box works out while you type: the next words, what kinds of log it is, and which section each
// sentence belongs in. Loaded with logs.js when Placement opens. All on the device, no AI, nothing sent anywhere.
// Research (23 Dec): knowledge/claude/placement-teardown.md section 11. The rules that came out of it:
// - three suggestions at most, no trigger keys, and the row keeps its height so the page never jumps;
// - it offers names, places and ways to start a sentence, NEVER a finding, a result, a dose or a diagnosis the student didn't begin to type;
// - when it isn't sure it adds rather than picks: a log can count as several kinds, and an unsure sentence stays in Notes;
// - no word is ever dropped, and any sentence moves with one tap.

// ---------- sections
// role: [label, short heading typed into the box, layout sections it can go in, its own section when the layout has none]
const ROLES = {
  hx: ['History', 'History', ['hx', 'he'], 's_hx'], ex: ['Exam and tests', 'Exam', ['ex', 'he'], 's_ex'], ice: ['Concerns', 'Concerns', ['concerns'], 's_ice'],
  dx: ['Impression', 'Impression', ['dx'], 's_dx'], plan: ['Plan', 'Plan', ['mx'], 's_plan'], how: ['How it went', 'How it went', [], 's_how'],
  fb: ['Feedback', 'Feedback', [], 's_fb'], learn: ['What you learned', 'Learned', ['reflect'], 's_learn'], look: ['To look up', 'To look up', [], 's_look']
};
// Headings a student types. true = the heading only says which section it is, so it isn't repeated inside it.
const HEADS = [[/^(history|hx|hpc)$/i, 'hx', true], [/^(pc|pmhx?|dhx?|shx?|fhx?|ros|medicines|past history|social history|family history|allergies)$/i, 'hx', false], [/^(exam(ination)?|on examination|o\/?e|exam and tests)$/i, 'ex', true], [/^(tests|bloods|ecg|obs|imaging|x-?ray|ct|mri)$/i, 'ex', false], [/^(ice|concerns|ideas( and concerns)?)$/i, 'ice', true], [/^(impression|imp|diagnosis|dx|ddx|differentials?)$/i, 'dx', true], [/^(plan|mx|management)$/i, 'plan', true], [/^how it went$/i, 'how', true], [/^feedback$/i, 'fb', true], [/^(what i |what you )?(learn(ed|t)|reflections?)$/i, 'learn', true], [/^next time$/i, 'learn', false], [/^(to )?look up$/i, 'look', true]];
// Practical procedures, and the words for doing one.
const PROC = 'cannulas?|cannulat\\w*|venepunctures?|phlebotomy|bloods|blood (?:gas|cultures?|glucose|sugar)|abgs?|catheters?|catheteri\\w*|ecgs?|injections?|sutur\\w*|swabs?|urine dip|peak flow|ng tubes?|obs|cpr|speculum|spirometry';
// Words that are also about the patient ("on oxygen", "takes his inhaler"), so they need a doing word in front, or to be the whole log.
const PROC_CARE = "ophthalmoscop\\w*|fundoscop\\w*|otoscop\\w*|infusions?|drips?|(?:moving and|manual) handling|hoist\\w*|inhalers?|oxygen|(?:blood )?transfusions?|dressings?|stitch\\w*|local an(?:ae|e)sthetic\\w*|bms?|bp|blood pressures?|(?:iv )?antibiotics?|dipsticks?";
const DOING = new RegExp(`\\b(did|do|done|got|took|put in|inserted|placed|performed|watched|helped( with)?|practi[sc]ed|tried|attempted|my (first|second|third)|failed|missed)\\b[^.;]{0,24}\\b(${PROC})\\b|^\\W*(\\w+ )?(${PROC})\\b(?! (was|were|showed|normal|back|came|pending|results?))|\\b(did|do|done|set(ting)? up|put up|drew up|gave|giving|taught|teaching|showed|explained|changed|applied|used|measured|checked|scrubbed|stitched|watched|helped( with)?|practi[sc]ed|tried|took (a |an |the |his |her |their )?(?=b))\\b[^.;]{0,24}\\b(${PROC_CARE})\\b|^\\W*(${PROC_CARE})( (teaching|technique|change|set[- ]?up|practice))?\\W*$|\\b(stitched|sutured|scrubbed (up|in)|scrubbing up)\\b`, 'i');
// First match wins, so the surest signs come first.
const ROLE_WORDS = [
  ['learn', /\b(next time|should have|would do differently|i('ll| will) (remember|try)|learn(ed|t)|reali[sz]ed|take[- ]?away|reminded me|i felt|i was (really |very |so |quite |a bit )?(nervous|worried|pleased|unsure|proud|anxious)|i should|need (more )?(to )?practi[sc]e)\b/i],
  ['look', /\b(look(ing)? (it |this |that )?up|read (up )?(on|about)|revise|find out|ask (someone |them |my \w+ )?about|not sure (why|what|how|if)|didn'?t know)\b/i],
  ['fb', /\b(feedback|told me (that )?(i|to|my)\b|said (i|my|that i)|advised me|suggested i|signed (it |me )?off|praised|well done|scored (well|\d))\b/i],
  ['ice', /\b(worried (about|that|it|he|she|they)|concern(s|ed)?|expect(s|ing|ations?)|wants? to know|hop(es|ing) (for|to))\b/i],
  ['plan', /\b(the plan|plan (is|was|to)|start(ed)? (on|him|her|them)|refer(red|ral)?|admit|admitted (to|under|for)|discharged?|treat(ed|ment)|prescribed|follow[- ]up|booked|awaiting|for (an? )?(ct|mri|scan|theatre|surgery|x-?ray)|given (iv|oral|fluids|antibiotics))\b/i],
  ['dx', /(^|\s)\?\s?[a-z]|\b(impression|differentials?|diagnosis (is|was|of)|diagnosed|(most )?likely|(we|i|they|he|she|consultant|registrar|team) (think|thinks|thought) (it'?s|this is|it is|it was|this was|he has|she has|they have)|working diagnosis)\b/i],
  ['how', /\b(got it|missed( it)?|(first|second|third) (go|try|attempt)|with (help|supervision)|supervised|under supervision|on my own|unsupervised|vein blew|went (well|badly|ok|okay|fine))\b/i],
  ['how', { test: (t) => DOING.test(t) && !/\b(showed|normal|was|were)\b/i.test(t) }],
  ['ex', /\b(on exam(ination)?|o\/e|examin(ed|ation)|bp|hr|rr|sats|spo2|temp(erature)?|gcs|news2?|bloods|troponin|trop|crp|hb|wcc|u&es?|lfts?|abg|vbg|ecg (showed|normal)|(c|a)xr|x-?ray|ct|mri|ultrasound|urine dip|peak flow|murmurs?|crackles|crepitations|wheez(e|y|ing)|tender(ness)?|guarding|auscultation|palpation|power|reflexes|jvp)\b/i],
  ['hx', /\b(present(s|ed|ing)|c\/o|complain(s|ed|ing)|history|hpc|pmhx?|dhx?|fhx?|shx?|\d{1,3} ?(m|f|yo|y\/o|year[- ]olds?)|[mf] ?\d{2}|years? old|ago|since|allerg(y|ic|ies)|smok(es|er|ing)|lives (with|alone)|drinks|takes|taking|clerked|no history|pain|came in|admitted (with|after|following))\b/i]];
const roleOf = (t) => (ROLE_WORDS.find(([, re]) => re.test(t)) || [''])[0];
// Speech has no full stops, so the clearest openers start a new sentence too.
const OPENERS = /[,\s]\s*((?:and |then |but )?(?:on examination\b|o\/e\b|impression\b|(?:the |our )?plan (?:was|is)\b|next time\b|(?:my |the )?feedback\b|i learn(?:ed|t)\b|i felt\b|(?:i )?need to look up\b|(?:his |her |their |the )?bloods (?:showed|were)\b|(?:the |his |her |their )?ecg showed\b))/gi;
const headOf = (s) => { const m = s.match(/^([a-z\/][a-z\/ ]{0,22}?)\s*[:–]\s*/i) || s.match(/^(pc|hpc|pmhx?|dhx?|shx?|fhx?|ros|o\/e)\s*[-\/]\s*/i), h = m && HEADS.find(([re]) => re.test(m[1].trim())); return h ? { role: h[1], rest: h[2] ? s.slice(m[0].length) : s, none: !s.slice(m[0].length).trim() } : null; };
const moveKey = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 24);
// The words cut into sentences, each with its section. '' = Notes. nl = it began a new line.
function logBits(t, moves) {
  const out = [];
  t.split('\n').forEach((line, li) => {
    let stick = ''; const last = out.length ? out[out.length - 1].stick : '';
    line.replace(/([.!?;])\s+(?=\S)/g, '$1\u0001').replace(OPENERS, (m, x, at) => (m[0] === ',' ? ',' : '') + '\u0001' + x).split('\u0001').forEach((s, i) => {
      s = s.trim(); if (!s) return; const h = headOf(s); if (h) { stick = h.role; if (h.none) { out.push({ t: '', role: h.role, stick, nl: !i && li > 0 }); return; } s = h.rest.trim(); }
      const mk = moveKey(s), mv = moves && Object.prototype.hasOwnProperty.call(moves, mk) ? moves[mk] : null; let r = stick || roleOf(s); if (!r && !i && last) { r = last; stick = last; }
      out.push({ t: s, role: mv !== null && (mv === '' || ROLES[mv]) ? mv : r, stick, nl: !i && li > 0 });
    });
  });
  return out;
}
// Neighbours in the same section read as one row.
const logRows = (bits) => { const rows = []; bits.filter(b => b.t).forEach(b => { const p = rows[rows.length - 1]; if (p && p.role === b.role) { p.t += (b.nl ? '\n' : ' ') + b.t; p.keys.push(moveKey(b.t)); } else rows.push({ role: b.role, t: b.t, keys: [moveKey(b.t)] }); }); return rows; };
const KIND_ROLES = { case: ['hx', 'ex', 'dx', 'plan', 'ice', 'look'], skill: ['how', 'fb', 'learn'], went: ['learn', 'look'], assess: ['fb', 'learn', 'look'], reflect: ['learn', 'look'], note: ['look'] };

// ---------- kinds: it counts as everything it clearly is
const KIND_SURE = {
  assess: /\b(cbds?|mini[- ]?cex|dops|osler|supervisor meeting)\b/i,
  reflect: /\b(reflect(ion|ing|ed)?|i felt|i was (really |very |so |quite |a bit )?(nervous|pleased|proud|anxious)|next time i|i learn(ed|t))\b/i,
  skill: DOING,
  case: /\b(\d{1,3} ?(m|f|yo|y\/o|year[- ]old)|[mf] ?\d{2}|clerk(ed|ing)|present(ed|ing) with|hpc|pmh)\b/i,
  went: /\b(watched|saw|assisted( with| in)?|observed)\b[^.;]{0,30}\b(\w{3,}(ectomy|oscopy|ostomy|otomy|plasty)|delivery|c-section|caesarean|operation|surgery)\b|(^|\b(in|at|during|to|to the|in the|from) )(\w+ ){0,2}(clinics?|theatres?|ward rounds?|on[- ]?calls?|teaching|mdt|home visits?|lecture|seminar|tutorial)\b/i
};
// "Got it wrong on the ward round, look up" is something to go back to: the ward round is only where it happened (30 Dec 2026).
const MISSED = /\b((got|get)\b[^.;]{0,60}\bwrong|didn[’']?t know\b[^.;]{0,60}?) (on|in|at|during) /i;
// Only what has happened counts as done: "do an ECG next week", "need to try a cannula" and "didn't do the ABG" are cut before a skill is looked for.
// Clause by clause, and "did an ECG, will do another tomorrow" keeps its first half (Placement walk, 31 Dec 2026).
const PLAN_AT = /\b(?:(?<!the )next (?:time|week|month|year|shift|block|placement|rotation|(?:mon|tues|wednes|thurs|fri|satur|sun)day)|tomorrow|(?:need|needs|want|wants|hope|hoping|plan|planning|going|have|meant|aim|aiming|remember|supposed|would like|[’']d like) to|(?:i|we)(?:[’']ll| will)|should|must|to-do|todo|did(?:n[’']?t| not) (?:do|get to))\b/i, PLAN_DO = /^\W*(?:and |then |also |please )*(?:do|try|get|book|ask|arrange|organi[sz]e|practi[sc]e|watch|learn)\b(?! (?:it|one)\b)/i;
const PAST_DO = /\b(?:did(?!n)|done|took|put in|inserted|placed|performed|gave|watched|helped|got|tried|attempted|practi[sc]ed|managed|had a go)\b/i;
const unplan = (t) => String(t).split(/([.;:,\n!?]|\b(?:but|and then|then)\b)/i).map(s => { const m = PLAN_AT.exec(s); if (!m) return PLAN_DO.test(s) ? ' ' : s; const a = s.slice(0, m.index), b = s.slice(m.index + m[0].length); return !/^(?:did|should|must|have)/i.test(m[0]) && PAST_DO.test(b) ? s : PAST_DO.test(a) ? a : ' '; }).join('');
// Being told or shown something is teaching, even when a patient comes into it. Seeing someone, or taking a history, is a case.
const THEY_SAID = /\b(?:patient|pt|man|woman|lady|gentleman|mum|dad|mother|father|wife|husband|relatives?|family|daughter|son|parents?|carer)\b(?: \w+){0,2} (?:told|explained|showed|described)\b/i;
const TAUGHT = /\b(?:told|taught|showed) (?:me|us)\b|\b(?:consultant|reg|registrar|doctor|dr|nurse|sister|midwife|physio|pharmacist|gp|sho|[fs][12]|tutor|he|she|they)\b(?: \w+){0,2} (?:taught|explained|went (?:over|through))\b|\bexplained\b[^.;\n]{0,60}\bto (?:me|us)\b/i;
const SAW_ONE = /\b(?:took|taking|got) (?:an? |the |his |her |their |my |full |focused |first |collateral )*(?:history|hx)\b|\b(?:saw|seen|met|examined) (?:an? |the |my |our |one |another |first )?(?:[\w-]+ ){0,3}(?:patient|pt|man|woman|lady|gentleman|guy|boy|girl|child|baby|someone)\b/i, SAW_IT = /\bsaw (?:an?|my first|another|two|some) [^.;,\n]*/i;
function kindsGuess(t) {
  const did = unplan(t);
  // Where a patient is being sent isn't somewhere the student went.
  // "Bloods back, CRP 120" is a result, not something the student did.
  const g = kindGuess(t), first = g === 'skill' && (kindGuess(did) !== 'skill' || typeof skillIs === 'function' && !skillIs(t)) ? 'note' : g === 'skill' && !DOING.test(did) && kindGuess(t.replace(/\b(bloods|blood (gas|glucose|sugar)|obs|news2?|fluids|ecgs?|abgs?|peak flow|urine dip|spirometry)\b/gi, '')) !== 'skill' ? 'note' : g, here = logBits(t).filter(b => b.role !== 'plan' && b.role !== 'look').map(b => b.t).join('. '), said = (k) => k === 'went' ? here : k === 'skill' ? did : t, sure = ['case', 'assess', 'skill', 'went', 'reflect'].filter(k => (k !== 'skill' || typeof skillIs !== 'function' || skillIs(t)) && KIND_SURE[k].test(said(k)) || k === 'case' && SAW_ONE.test(t)), saw = !sure.length && SAW_IT.exec(t), all = sure.length ? sure : saw && topicsIn(saw[0]).length || !sure.length && THEY_SAID.test(t) ? ['case'] : TAUGHT.test(t) ? ['reflect'] : [first], on = all.join() === 'went' && MISSED.test(t) && !/\b(went|sat in|joined|attended|watched|saw|observed|assisted)\b/i.test(t) ? ['note'] : all;
  return { on, maybe: KIND_WORDS.filter(([k, re]) => !on.includes(k) && re.test(said(k))).map(([k]) => k) };
}

// ---------- the next words
const LW = (s) => s.split('|');
const LSAY = {
  skill: LW('cannula|venepuncture|blood gas|blood cultures|catheter|ECG|injection|suturing|wound swab|urine dip|peak flow|NG tube|observations|spirometry|speculum examination'),
  went: LW('clinic|outpatient clinic|theatre|ward round|on call|teaching|MDT meeting|home visit|bedside teaching|surgery list|night shift|handover'),
  feel: LW('chest pain|breathlessness|abdominal pain|headache|back pain|palpitations|dizziness|a cough|a fever|a rash|vomiting|diarrhoea|weight loss|a fall|confusion|joint pain|leg swelling|a seizure|collapse|weakness|tiredness'),
  who: LW('the consultant|the registrar|the F1|the F2|the nurse|the GP|the ward team|the physio|the pharmacist'),
  where: LW('on the ward|in clinic|in theatre|in A&E|at the GP|on the ward round|on call'),
  say: LW('examination|on examination|presented with|past medical history|medicines|allergies|family history|social history|ideas, concerns and expectations|differentials|investigations|management|under supervision|on my own|first attempt|second attempt|next time I would|I learned|I felt|need to look up|discussed with|supervised by|case-based discussion|mini-CEX|DOPS')
};
// What tends to follow, by what the words so far end with. Only ever ways to carry on, never what was found.
const LTHEN = [
  [new RegExp(`\\b(${PROC})$`, 'i'), LW('on the ward|second go|with supervision')],
  [/\b(did|took|tried|watched|helped with|practised) (a|an|the)$/i, LSAY.skill], [/\b(went to|sat in on|joined|attended)( the| a)?$/i, LSAY.went],
  [/(\b\d{1,3} ?(m|f|yo|year[- ]old)( (man|woman))?|\b[mf] ?\d{2})$/i, LW('with|presented with|came in with')],
  [/\b(present(s|ed|ing) with|came in with|c\/o|complaining of|patient with|(\d{1,3} ?(m|f|yo|year[- ]old)( (man|woman))?|[mf] ?\d{2}) with)$/i, LSAY.feel],
  [/\b(clinic|round|theatre|teaching|visit)$/i, LW('with|and saw|today')], [/\b(supervised by|signed off by|discussed with|feedback from|(clinic|round|theatre|teaching|visit) with)$/i, LSAY.who],
  [/\b(saw|clerked|seen) a$/i, LW('patient with|patient on the ward round|baby|child')], [/\bnext time( i)?$/i, LW("I would|I'll ask|I'll try")], [/\bneed to$/i, LW('look up|practise|ask about')], [/\bi learn(ed|t)$/i, LW('how to|that|why')]];
const LEMPTY = LW('Did a|Saw a|Went to');
const GRAMMAR = new Set('a an and as at be but by do for from had has he her him his i if in is it me my no not of on or our she so that the then they this to up us was we were who with you'.split(' '));
const KEEP_CAP = /[A-Z].*[A-Z]|'|^(Helicobacter|Clostridioides|Lyme|Perthes|Kawasaki|I )/;
// The student's own words, from their own logs, on this device. A phrase needs to come up twice, and nothing with a name or a number in it is used.
let LOWN = null;
function ownWords() {
  const sig = db.cases.length + ':' + (db.cases[0] ? db.cases[0].id : ''); if (LOWN && LOWN.sig === sig) return LOWN;
  const next = new Map(), words = new Map(), lines = new Map(), up = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  db.cases.slice(0, 200).forEach(c => {
    if (!c || caseWho(c).length) return; if (typeof c.title === 'string' && c.kind && c.title.length <= 40 && !/\d/.test(c.title)) up(lines, c.title);
    String(caseText(c)).split(/[.!?;:\n,]+/).forEach(s => { const w = s.trim().split(/\s+/); if (/\b(Dr|Prof|Sister|Nurse) [A-Z]/.test(s)) return; w.forEach((x, i) => { const fit = (y) => /^[a-z][a-z'-]*$/.test(y); if (x.length > 4 && fit(x)) up(words, x); if (i && w[i + 1] && fit(x) && fit(w[i + 1])) up(next, w[i - 1].toLowerCase() + '\u0001' + x + ' ' + w[i + 1]); }); });
  });
  const twice = (m) => [...m].filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).map(x => x[0]); return LOWN = { sig, next: twice(next).map(x => x.split('\u0001')), words: twice(words), lines: twice(lines) };
}
const topicNames = () => [...TOPICS.values()].map(t => t.name);
// Up to three: [{ show, put, cut }]. cut = how many letters before the cursor it replaces.
function logPredict(all, at) {
  const t = all.slice(0, at); if (/\S/.test(all[at] || '')) return [];
  if (!t.trim()) return LEMPTY.map(x => ({ show: x, put: x, cut: 0 }));
  const own = ownWords(), start = (cut) => !t.slice(0, t.length - cut).trim() || /([.!?:]\s*|\n\s*)$/.test(t.slice(0, t.length - cut)), cased = (x, cut) => start(cut) ? x[0].toUpperCase() + x.slice(1) : KEEP_CAP.test(x) ? x : x[0].toLowerCase() + x.slice(1), out = [];
  const add = (x, cut) => { if (out.length < 3 && !out.some(o => o.show.toLowerCase() === x.toLowerCase())) { const s = cased(x, cut); out.push({ show: s, put: s, cut }); } };
  if (/\s$/.test(t)) {
    if (/[.!?]\s+$|\n\s*$/.test(t)) return []; // a new sentence: the row offers sections instead (logs.js)
    const tail = t.trim(), w = (tail.match(/[\w'-]+$/) || [''])[0].toLowerCase(), hit = LTHEN.find(([re]) => re.test(tail)); own.next.filter(x => x[0] === w).slice(0, 2).forEach(x => add(x[1], 0)); if (hit) { const l = hit[1], pre = l === LSAY.skill ? own.lines.filter(x => new RegExp('^(' + PROC + ')$', 'i').test(x)) : []; [...pre, ...l].forEach(x => add(x, 0)); } return out;
  }
  const w = t.match(/\S+/g) || [], before = (n) => t.slice(0, t.length - n).trim(), names = topicNames(), whole = new Set(names.map(x => x.toLowerCase())); // a topic typed in full is not turned into a longer one
  for (let n = Math.min(4, w.length); n; n--) {
    if (n === 1 && out.length) break; // a longer phrase already fits
    const m = t.match(new RegExp('(?:\\S+\\s+){' + (n - 1) + '}\\S+$')), p = m[0].replace(/^[("']+/, ''), low = p.toLowerCase(); if (low.length < 2 || /[.!?;:,\n]/.test(p) || n === 1 && GRAMMAR.has(low) || !/^[a-z]/.test(low)) continue;
    const from = (l, min) => { if (low.length >= (min || 2)) l.forEach(x => { if (x.length > p.length && x.toLowerCase().startsWith(low)) add(x, p.length); }); };
    if (n === 1) { const short = [...TOPICS.values()].find(x => (x.al || []).some(a => a.length < 6 && (a.length < 4 ? a === p : a.toLowerCase() === low))); if (short) add(short.name, p.length); }
    if (start(p.length)) from(own.lines); const hit = LTHEN.find(([re]) => re.test(before(p.length))); if (hit) from(hit[1], 1);
    from([...LSAY.skill, ...LSAY.went, ...LSAY.say, ...LSAY.where, ...LSAY.feel, ...LSAY.who]); if (!whole.has(low)) from(names, n > 1 ? 4 : 3); if (n === 1) from(own.words, 3);
  }
  return out;
}
// Sections that fit what is being written and have nothing in them yet, the likeliest first.
function logGaps(t) { const has = new Set(logBits(t, LOGD.moves).map(b => b.role)), l = [...new Set(logKinds().flatMap(k => KIND_ROLES[k] || []))]; return l.filter(r => !has.has(r)); }
