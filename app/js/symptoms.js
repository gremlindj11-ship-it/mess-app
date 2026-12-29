// Mess · symptoms.js · Start from a symptom (22 Dec 2026): Topics search for "chest pain" or "SOB" shows the conditions whose
// checked stories mention it, each with the story's own line, and one tap opens the story at that step. Rules this file keeps:
//  - nothing clinical is written here: SYMPTOMS holds everyday words for the same thing, and every line shown is read from STORIES;
//  - it never ranks (A to Z) and never claims to be a full list of causes: the note says how many conditions have a story, and
//    symGaps() names the stories that don't list their main symptoms yet, so a missing one isn't read as "not a cause";
//  - "How it shows" lines come from a story's Presentation steps; anything else, and any "call 999" line, sits in a fold.
// The names are plain words, not the GMC's list of presentations (its copyright). Checked by tests/symptoms.test.js.
// Fetched the first time Topics opens (symLoad in topics.js), so it costs nothing before Mess starts.
// Each: [name, other words people type, what to look for in a line].
const SYMPTOMS = [
  ['Anxiety or worry', 'anxious, panic, nerves, nervous, worried', /\banxi(ety|ous)\b|\bworry\b/],
  ['Back pain', 'lumbar pain, sore back', /\bback pain\b|\b(pain|ache)[^.;:]{0,30}\b(lower )?back\b(?! of)/],
  ['Bleeding from the bottom', 'rectal bleeding, PR bleed, blood in stool, blood in poo, melaena, haematochezia, black stools, tarry stool, bleeding bum', /\brectal bleeding\b|\bblood[^.;]{0,20} in (the )?(stool|poo)\b|\b(bleeding|blood)[^.;]{0,20}(from the bottom|after a poo)\b|\bblack[^.;]{0,14} stools?\b|\bbloody diarrhoea\b|\bdiarrhoea possibly with blood\b/],
  ['Blurred vision', 'loss of vision, visual loss, sight loss, eye symptoms, losing sight, blurry vision, cannot see, vision problems, blurry eyes', /\bblurr(ed|ing)( vision)?\b|\bvision (loss|problems)\b|\bsight loss\b|\bblindness\b/],
  ['Breathlessness', 'SOB, shortness of breath, dyspnoea, dyspnea, difficulty breathing, orthopnoea, out of breath, cannot breathe, puffed, trouble breathing, struggling to breathe, hard to breathe, fast breathing, short of breath', /\bbreathless(ness)?\b|\bshort(ness)? of breath\b|\bdyspn(o)?ea\b|\b(difficulty|problems with|trouble) breathing\b|\bfast(er)? breathing\b/],
  ['Bruising', 'easy bruising, bruises', /\bbruis(e|es|ed|ing)\b/],
  ['Chest pain', 'chest tightness, tight chest, chest discomfort, CP, chest pressure, heavy chest', /\bchest (pain|tightness|discomfort|pressure)\b|\bpain in the chest\b/],
  ['Confusion', 'delirium, confused, acute confusion, muddled, disorientated', /\bconfus(ed|ion)\b|\bdelirium\b/],
  ['Constipation', 'not opening bowels, BNO, constipated, hard stools, cannot poo', /\bconstipation\b/],
  ['Cough', 'coughing', /(?<!swallowing, )(?<!bigger on )\bcough(ing)?\b(?! up blood)/],
  ['Coughing up blood', 'haemoptysis, hemoptysis, coughing blood, spitting blood, blood in phlegm, blood in sputum', /\bcoughing up blood\b|\bhaemoptysis\b/],
  ['Diarrhoea', 'diarrhea, loose stools, D&V, runny poo, the runs, watery stools, loose poo', /\bdiarrhoea\b/],
  ['Dizziness', 'dizzy, vertigo, lightheaded, light-headed, spinning, giddy, woozy', /\bdizz(y|iness)\b|\blight-?headed(ness)?\b|\bspinning\b/],
  ['Fainting or collapse', 'syncope, blackout, faint, LOC, passing out, loss of consciousness, passed out, blacking out, collapsed, fainted, black out', /\bfaint(ing|ness)?\b|\bsyncope\b|\bcollaps(e|es|ing)\b|\blos(e|es|ing|s of) consciousness\b|\bblackouts?\b|\bpassing out\b/],
  ['Falls', 'falling, unsteady, poor balance, off balance, loss of balance', /\bbalance and falls\b|\bfalling, jerking\b|\b(poor|off) balance\b/],
  ['Fever', 'high temperature, pyrexia, temperature, shivers, rigors, feverish, shivering, chills', /\bfever\b|\b(high|raised) temperature\b|\bshiver(y|ing|s)?\b/],
  ['Floaters or flashes', 'flashing lights, floaters, flashes in vision, flashes of light, seeing spots', /\bfloaters?\b|\blight flashes\b/],
  ['Hair loss', 'alopecia, hair shedding, losing hair, hair falling out, bald, balding', /\bhair (loss|shedding)\b/],
  ['Hallucinations', 'hearing voices, psychosis, delusions, seeing things, hearing things', /\bhallucinations?\b|\bdelusions?\b/],
  ['Headache', 'sore head, head pain', /\bheadaches?\b/],
  ['Heartburn or indigestion', 'reflux, dyspepsia, acid reflux, burning in chest', /\bheartburn\b|\bindigestion\b/],
  ['Itching', 'pruritus, itchy, itch, scratching, itches', /\bitch(y|ing)?\b/],
  ['Jaundice', 'yellow skin, yellow eyes, going yellow, yellowing', /\bjaundice\b|\byellow(ing)? (skin|eyes|of the skin)\b/],
  ['Joint pain', 'arthralgia, sore joints, swollen joint, hot joint, painful joints, stiff joints, knee pain, hip pain, swollen knee', /\bjoint pain\b|\bpainful,? (\w+ )?joints?\b|\bpain and stiffness\b/],
  ['Leg pain', 'calf pain, claudication, leg cramps, calf swelling', /\bleg pain\b|\b(pain|swelling|throbbing)[^.;]{0,30}\b(leg|calf)\b/],
  ['Leg swelling', 'ankle swelling, swollen legs, swollen ankles, oedema, swollen limb, swollen foot, edema, fluid in legs', /\bswollen (\w+ or )?(legs?|feet|ankles?|calf)\b|\bswelling (in|of) [^.;]{0,20}(legs?|ankles?|feet|calf)\b|\bthigh, and swelling\b/],
  ['Loss of appetite', 'not eating, poor appetite, anorexia, not hungry, off food, no appetite, reduced appetite', /\b(loss of|poor|lost) appetite\b|\bappetite (loss|or weight changes)\b/],
  ['Low mood', 'feeling low, sad, sadness, depressed, unhappy, feeling down, hopeless', /\blow mood\b|\bsadness\b/],
  ['Lump', 'swelling, bulge, groin lump, neck lump, breast lump, testicular lump, swollen glands', /\blumps?\b|\bbulge\b/],
  ['Memory problems', 'memory loss, forgetful, poor concentration, forgetting, losing memory, cannot concentrate, forgetfulness', /\bmemory\b|\bpoor concentration\b/],
  ['Mouth ulcers', 'sore mouth, sore tongue, mouth sores', /\bmouth(-corner)? ulcers?\b|\bsore tongue\b/],
  ['Muscle weakness', 'limb weakness, one-sided weakness, arm weakness, weak legs, hemiparesis, weakness on one side', /\bmuscle weakness\b|\bone-sided weakness\b|\bweakness\b/],
  ['Nausea or vomiting', 'being sick, N&V, feeling sick, throwing up, nauseous, feel sick, puking, sickness', /\bnausea\b|\bvomit(s|ing)?\b|\b(feeling|being) (or being )?sick\b|\bfeels sick\b/],
  ['Numbness or tingling', 'pins and needles, paraesthesia, numb hands, tingly, loss of feeling, numb', /\bnumb(ness)?\b|\btingling\b/],
  ['Painful periods', 'dysmenorrhoea, heavy periods, period pain, menorrhagia, heavy bleeding, bad periods, period cramps', /\b(heavy|painful)( or painful| or heavy)? periods\b/],
  ['Palpitations', 'racing heart, heart racing, irregular heartbeat, noticeable heartbeats, fast heartbeat, fast heart rate, heart fluttering, heart pounding, heart skipping, skipped beats', /\bpalpitations?\b|\bracing heart\b|\bnoticeable heartbeats?\b|\b(fast|irregular)( or irregular)? heartbeat\b/],
  ['Pelvic pain', 'lower tummy pain in women, pain during sex, dyspareunia, pain after sex, painful sex', /\bpelvic (or lower tummy )?pain\b|\bpain during (or after )?sex\b/],
  ['Periods that stop or are irregular', 'amenorrhoea, missed periods, irregular periods, oligomenorrhoea, no periods, late period, absent periods, periods stopped', /\b(irregular|missed|stopped)( or stopped)? periods\b/],
  ['Rash', 'skin rash, spots, spotty, rashes', /\brash(es)?\b/],
  ['Red or painful eye', 'eye pain, red eye, sore eyes, bloodshot eye', /\beye pain\b|\b(red|sore)(, painful)? eyes\b/],
  ['Seizure', 'fit, fits, convulsion, having a fit, fitting', /\bseizures?\b|\bconvulsions?\b/],
  ['Sleep problems', 'insomnia, poor sleep, cannot sleep, trouble sleeping, sleepless, sleeplessness, waking at night', /\b(poor sleep|sleep (disturbance|problems)|sleeping badly)\b/],
  ['Sore throat', 'throat pain, odynophagia', /\bsore throat\b/],
  ['Swallowing problems', 'dysphagia, trouble swallowing, difficulty swallowing, food getting stuck, cannot swallow, hard to swallow, painful swallowing', /\bdysphagia\b|\b(trouble|difficulty) swallowing\b|\bswallowing (problems|difficult)/],
  ['Testicular pain', 'sore testicles, testicle pain, ball pain, scrotal pain', /\btesticular pain\b|\bsore testicles\b|\bspread to the groin, testicles\b/],
  ['Thirst', 'polydipsia, thirsty, dry mouth, drinking a lot', /\bthirst\b|\bdry mouth\b/],
  ['Tiredness', 'fatigue, TATT, tired all the time, lethargy, exhausted, no energy, low energy, exhaustion, worn out, sleepy, always tired', /\btired(ness)?\b|\bfatigue\b|\blow energy\b|\btiring easily\b/],
  ['Tremor', 'shaking, shaky hands, trembling, hands shake', /\btremor\b/],
  ['Trouble speaking', 'slurred speech, dysphasia, aphasia, dysarthria, cannot speak, speech problems, slurring', /\b(trouble|difficulty) speaking\b|\bslurred\b|\bspeech (problems|difficult)/],
  ['Tummy pain', 'abdominal pain, abdo pain, stomach ache, stomach pain, belly pain, epigastric pain, RUQ pain, abdominal cramps, right upper quadrant pain', /\btummy pain\b|\babdominal pain\b|\bstomach (pain|ache)\b|\bpain in the[^.;]{0,20} tummy\b/],
  ['Urine: blood in it', 'haematuria, hematuria, blood in urine, blood in pee, red urine, pink urine', /\bblood in (the |their )?(urine|pee)\b|\bhaematuria\b/],
  ['Urine: burning or pain', 'dysuria, burning on passing urine, pain passing urine, stinging, burning urine, burning pee, pain peeing, stings to pee', /\b(burning|pain)[^.;]{0,30} passing urine\b|\bdysuria\b/],
  ['Urine: going often', 'polyuria, frequency, urinary frequency, nocturia, urgency, passing urine often, peeing a lot, needing to pee, frequent urination, urinating often, going to the toilet a lot, up at night to pee', /\bfrequent urination\b|\bincreased urination\b|\bpassing urine (more )?often\b|\b(go|needing to go) more often\b/],
  ['Vaginal bleeding', 'bleeding between periods, bleeding after sex, postcoital bleeding, intermenstrual bleeding, PV bleed, bleeding after menopause, postmenopausal bleeding, spotting, irregular bleeding, bleeding in pregnancy', /\bvaginal bleeding\b|\bbleeding (between periods|after sex)\b/],
  ['Vaginal or penile discharge', 'discharge, PV discharge, urethral discharge', /\bdischarge from the penis\b|\b(vaginal|unusual) (vaginal )?discharge\b|\bwatery discharge\b/],
  ['Weight gain', 'putting on weight, gaining weight, gained weight, getting fat', /\bweight gain\b|\bextra fat\b/],
  ['Weight loss', 'losing weight, unintentional weight loss, lost weight, loosing weight', /\bweight loss\b|\blosing weight\b/],
  ['Wheeze', 'wheezing, noisy breathing, whistling breathing, whistling chest, wheezy', /\bwheez(e|es|ing|y)\b/],
  ['Wounds that won\'t heal', 'ulcer, leg ulcer, foot ulcer, slow healing, wound not healing, sores that do not heal, non healing wound', /\b(non|slow)-healing\b|\bulcers on the legs\b/]
].map(([n, al, re]) => ({ n, al: al.split(', '), re: new RegExp(re.source, 'i') }));
const symGet = (n) => SYMPTOMS.find(s => s.n === n || slug(s.n) === n); // by name, or by its address
const SYM_HELP = /\b999\b|\bA&E\b|\bNHS 111\b|\burgent (GP|help|optician|medical)\b|\bcan (lead to|cause) (stroke|blindness)\b|\bsame-day appointment\b/i; // when to get help is a warning, not how it usually shows
const symText = (p) => { const h = ptT(p), src = h.match(SRC_TAIL); return src ? h.slice(0, src.index) : h; };
// Every line of a step: its points, the ones under "Go deeper", and each table row ("Chest and spreading pain: ..."). Reading the
// points alone left Acute coronary syndrome off Chest pain, because its symptoms are in a table (23 Dec 2026).
const symItems = (st) => [...(st.pts || []), ...(st.more || [])].map(symText).concat(st.table && Array.isArray(st.table.rows) ? st.table.rows.map(r => r.map(symText).join(': ')) : []);
const SYM_NOT = /\bhay fever\b|\bwhen cold, anxious or stressed\b/gi, symHas = (re, t) => re.test(t.replace(SYM_NOT, ' ')); // the word is there, the symptom isn't
// Each step's lines with the look-alike words already out, made once: every symptom is tried on every line (29 Dec 2026).
const SYM_LINE = new WeakMap(), symLineOf = (st) => { let l = SYM_LINE.get(st); if (!l) SYM_LINE.set(st, l = symItems(st).map(t => [t, t.replace(SYM_NOT, ' ')])); return l; };
const symShows = (st, t) => st.section === 'Presentation' && !SYM_HELP.test(t);
const symStories = () => Object.keys(typeof STORIES !== 'undefined' ? STORIES : {}).filter(n => TOPICS.has(n) && topicReady(n) && Array.isArray(STORIES[n].steps)).sort((a, b) => a.localeCompare(b));
// Conditions with a line that matches: { shows: [{ n, lines: [{ k, h, t }] }], also: [...] }. A condition is in one list only.
function symFind(re) {
  const shows = [], also = [];
  for (const n of symStories()) { const a = [], b = [];
    STORIES[n].steps.forEach((st, k) => symLineOf(st).forEach(([t, c]) => { if (re.test(c)) (symShows(st, t) ? a : b).push({ k, h: st.h, t }); }));
    if (a.length) shows.push({ n, lines: a }); else if (b.length) also.push({ n, lines: b }); }
  return { shows, also };
}
// Stories that don't list their main symptoms yet: their own "not covered yet" list says so, or no symptom above is in how they show.
let SYM_GAPS = null, SYM_HAVE = null;
const symGaps = () => SYM_GAPS = SYM_GAPS || symStories().filter(n => (STORIES[n].gaps || []).some(g => /^the main symptoms|^symptoms of|^signs of/i.test(ptT(g)))
  || !STORIES[n].steps.some(st => symLineOf(st).some(([t, c]) => symShows(st, t) && SYMPTOMS.some(s => s.re.test(c)))));
const symHave = () => SYM_HAVE = SYM_HAVE || SYMPTOMS.map(s => ({ s, c: symFind(s.re).shows.length })).filter(x => x.c); // only symptoms with something to show
// Everyday words for the same thing count as one ("sore calf" is calf pain, "swollen limb" is a swollen leg), in any order, so the list
// above doesn't need every way of saying it (23 Dec 2026).
const SYM_SAME = Object.entries({ pain: 'pains painful sore soreness hurt hurts hurting ache aches achy aching', swollen: 'swelling swell puffy puffiness', leg: 'legs limb limbs', foot: 'feet ankle ankles', tummy: 'stomach belly abdomen abdominal abdo',
  pee: 'peeing wee weeing urine urination urinating', poo: 'pooing stool stools', blood: 'bloody bleeding bleed', weak: 'weakness', cannot: 'cant', testicle: 'testicles testicular balls ball', eye: 'eyes', stiff: 'stiffness', loss: 'losing' })
  .reduce((m, [k, l]) => (l.split(' ').forEach(w => m.set(w, k)), m), new Map());
const SYM_SKIP = new Set('a an the my in of on and or to when i is it with that do dont'.split(' '));
const symWords = (t) => [...new Set(t.toLowerCase().replace(/['’]/g, '').replace(/([a-z]{3})aches?\b/g, '$1 pain').split(/[^a-z&]+/).filter(w => w && !SYM_SKIP.has(w)).map(w => SYM_SAME.get(w) || (w.length > 4 && !/ss$/.test(w) ? w.replace(/s$/, '') : w)))];
// What was typed, best match first: the name or another word for it, then a name inside a longer phrase ("chest pain on exertion"),
// the longest such name first.
let SYM_AL = null;
function symMatch(q) {
  q = String(q || '').trim().toLowerCase().replace(/\s+/g, ' '); if (q.length < 2) return [];
  SYM_AL = SYM_AL || new Map(SYMPTOMS.map(s => [s, [s.n, ...s.al].map(symWords)])); const qw = symWords(q);
  const rank = (s) => { const w = [s.n, ...s.al].map(x => x.toLowerCase()); if (w.includes(q)) return 0; if (q.length < 3) return 9;
    const in_ = SYM_AL.get(s).filter(x => x.length && x.every(y => qw.includes(y))).map(x => x.length), most = in_.length ? Math.max(...in_) : 0; if (most && most === qw.length) return .5;
    return w.some(x => x.startsWith(q)) ? 1 : w.some(x => x.split(/[\s-]+/).some(y => y.startsWith(q))) ? 2 : most ? 4 - most / 10 : 9; };
  return SYMPTOMS.map(s => [rank(s), s]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => Object.assign({ exact: x[0] < 1 }, x[1]));
}
const symMark = (t, re) => { const m = t.match(re); return m ? esc(t.slice(0, m.index)) + '<mark>' + esc(m[0]) + '</mark>' + esc(t.slice(m.index + m[0].length)) : esc(t); };
const symRow = (x, re) => `<li class="symc"><h3>${esc(x.n)}</h3>${x.lines.map(l => `<button class="syml" data-a="symstep" data-v="${esc(x.n + '|' + l.k)}"><span>${symMark(l.t, re)}</span><small>${esc(l.h)}</small></button>`).join('')}</li>`;
// A place in what was typed that the symptom's own name leaves out ("breast lump", listed under Lump): stories whose line names it come
// first, and if none does the page says so, or piles would answer a search for a breast lump.
const SYM_PLACE = { breast: /\bbreasts?\b/i, neck: /\bneck\b/i, groin: /\bgroin\b/i, testicle: /\btestic|\bscrot/i, armpit: /\barmpits?\b|\bunder the arms?\b/i, face: /\bfac(e|ial)\b/i, knee: /\bknees?\b/i, hip: /\bhips?\b/i };
const symPlace = (q, s) => { const w = symWords(q), own = symWords(s.n); return Object.keys(SYM_PLACE).find(k => w.includes(k) && !own.includes(k)); };
const symAt = (x, k) => x.lines.some(l => SYM_PLACE[k].test(l.t)) ? 1 : 0;
function symLists(re, max, place) {
  const f = symFind(re); if (place) f.shows.sort((a, b) => symAt(b, place) - symAt(a, place)); const cut = max && f.shows.length > max;
  return (f.shows.length ? `<ul class="symrows">${(cut ? f.shows.slice(0, max) : f.shows).map(x => symRow(x, re)).join('')}</ul>` : '') + (cut ? '' : f.also.length ? `<details class="symalso"><summary>Also mentioned in ${f.also.length} other ${f.also.length === 1 ? 'story' : 'stories'}: warning signs, tests, side effects</summary><ul class="symrows">${f.also.map(x => symRow(x, re)).join('')}</ul></details>` : '');
}
const symNote = (at) => { const all = [...TOPICS.values()].filter(t => t.kind === 'c' && !t.mine).length; return `<p class="s m symnote">Not every cause. Mess has stories for ${symStories().length} of ${all} conditions so far. ${symGaps().length} of those don't list their main symptoms yet, so they can be missing here. ${at ? `Stories that name the ${esc(at)} come first, then A to Z` : 'The order is A to Z'}, not how likely.</p>`; };
// Under the search box: the best-matching symptom opened up, the others as buttons; for any other word, the story lines that use it.
function symHits(q) {
  q = String(q || '').trim(); const m = symMatch(q), top = m[0];
  if (top) { const f = symFind(top.re), rest = m.slice(1, 7).filter(s => symFind(s.re).shows.length), n = f.shows.length, at = symPlace(q, top), none = at && !f.shows.some(x => symAt(x, at));
    const more = rest.length ? `<div class="row symmore"><span class="s m">Or:</span>${rest.map(s => `<button class="tag big" data-a="symopen" data-v="${esc(s.n)}">${esc(s.n)}</button>`).join('')}</div>` : '';
    return `<section class="symhit" aria-label="${esc(top.n)}"><h2>${esc(top.n)}</h2>${none && n ? `<p class="symnone"><b>No Mess story covers this in the ${esc(at)} yet.</b> These are the other stories under ${esc(top.n)}.</p>` : ''}${n || f.also.length ? symNote(none ? '' : at) + symLists(top.re, 6, at) + `<button class="btn sm" data-a="symopen" data-v="${esc(top.n)}">${n > 6 ? `See all ${n}` : 'Open this list'}</button>` : `<p class="s m">No Mess story mentions this yet.</p>`}${more}</section>`; }
  if (q.length < 4 || [...TOPICS.values()].some(t => t.name.toLowerCase().includes(q.toLowerCase()) || t.al.some(a => a.toLowerCase().includes(q.toLowerCase())))) return '';
  const re = new RegExp('\\b' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), f = symFind(re), l = [...f.shows, ...f.also].sort((a, b) => a.n.localeCompare(b.n)); if (!l.length) return '';
  return `<section class="symhit" aria-label="In the stories"><h2>In the stories</h2><ul class="symrows">${l.slice(0, 8).map(x => symRow({ n: x.n, lines: x.lines.slice(0, 2) }, re)).join('')}</ul>${l.length > 8 ? `<p class="s m">And ${l.length - 8} more. Add a word to narrow it down.</p>` : ''}</section>`;
}
// The same lines in the Find anything box: the first three, a story each, and the way to the rest.
function symLines(q) {
  q = String(q || '').trim(); if (q.length < 4) return ''; const re = new RegExp('\\b' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), f = symFind(re), l = [...f.shows, ...f.also].sort((a, b) => a.n.localeCompare(b.n)); if (!l.length) return '';
  return l.slice(0, 3).map(x => `<button class="hfindhit fdline" data-a="symstep" data-v="${esc(x.n + '|' + x.lines[0].k)}"><span>${symMark(x.lines[0].t, re)}</span><span class="s m">${esc(x.n)}</span></button>`).join('') + (l.length > 3 ? `<button class="tlink s fdall" data-a="hfindin">All ${l.length} stories that say it</button>` : '');
}
function symPage(s) {
  const f = symFind(s.re), g = symGaps().filter(n => !f.shows.some(x => x.n === n));
  return `<section class="tpage sympage">${pCrumb([{ t: 'Learn', a: 'topicsall', v: '' }, { t: 'Symptoms', a: 'symback', v: '' }, { t: s.n }])}<h1>${esc(s.n)}</h1><p class="s m symal">Also: ${esc(s.al.join(', '))}</p>${symNote()}${f.shows.length || f.also.length ? symLists(s.re) : '<p>No Mess story mentions this yet.</p>'}
  ${g.length ? `<div class="symgap"><h2>Could be missing from this list</h2><p class="s m">These stories don't list their main symptoms yet.</p><p class="symmiss">${g.map(n => `<button class="tlink" data-a="topicopen" data-v="${esc(n)}">${esc(n)}</button>`).join(' ')}</p></div>` : ''}</section>`;
}
const symIndex = () => `<p class="s m" style="margin:0 0 10px">Pick a symptom to see which stories mention it.</p><div class="symall">${symHave().map(({ s, c }) => `<button data-a="symopen" data-v="${esc(s.n)}">${esc(s.n)} <span class="tct">${c}</span></button>`).join('')}</div>`;
{ const base = topics; topics = function () { const s = ui.tsym && !ui.tnew && !(ui.topic && TOPICS.has(ui.topic)) && !(ui.ptopic && PRACTICE.has(ui.ptopic)) && symGet(ui.tsym); if (!s) ui.tsym = null; return s ? symPage(s) : base(); }; }
Object.assign(act, {
  symopen: (v) => { if (!symGet(v)) return; ui.topic = ui.ptopic = ui.citem = ui.tform = ui.tnew = null; ui.note = ''; ui.tsym = v; ui.askOpen = false; if (ui.page === 'Topics') { ui.fresh = true; window.scrollTo(0, 0); render(); } else { go('Topics'); } },
  symback: () => { ui.tsym = null; ui.tq = ''; ui.tview = 's'; window.scrollTo(0, 0); render(); },
  symstep: (v) => { const i = String(v).lastIndexOf('|'), n = String(v).slice(0, i), k = +String(v).slice(i + 1); if (!TOPICS.has(n) || !(k >= 0)) return; if (db.topicView === 'ref') { db.topicView = 'story'; save(); } act.topicopen(n); act.storyjump(k); }
});
// Going anywhere else closes the symptom; the browser's Back button brings it back by its address (route.js).
['topicopen', 'practiceopen', 'curopen', 'tnew', 'topicsall', 'topicsarea', 'go'].forEach(k => { const f = act[k]; if (typeof f === 'function') act[k] = (v) => { ui.tsym = null; return f(v); }; });
