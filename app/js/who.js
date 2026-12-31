// Mess · who.js · Does this say who a patient is? The patterns (WHO), and what is asked before a log is copied or downloaded (leaveAsk).
// Loaded before logs.js the first time Placement or a quick note opens (logLoad in placement.js). Nothing can be copied out of Placement until it is here.
// Audit job 14, 29 Dec 2026. Tests: tests/patient-check.test.js.

// intake.js's patterns (PII) and more, for what a student writes about a patient (placement.js, note.js, logs.js, looks.js): titles in any case, first names,
// beds, wards and hospitals too. Stricter than what is taken out of a lecture there, because here a person can answer "it isn't".
// Clinical words that start like a name (Allen test, MR angiogram, Sister Mary Joseph nodule) are left alone. Tuned on 100 made-up logs:
// tests/patient-check.test.js. Each rule is [what it says, stand-in for a copy, small?, pattern, ok(match, rest)].
const WHO_NOT = /^(?:practitioner|specialist|led|in|on|call|said|says|asked|told|was|is|and|or|the|came|wants?|wanted|will|has|had|to|for|with|who|at|from|scan|scans|imaging|angio\w*|spectr\w*|mary joseph|google|review\w*|notes?|station|manager|home|student|shift|not|severe|mild|moderate|murmur|assessment|bleep\w*|then|about|today|yesterday|tomorrow)\b/i;
const WHO_NAMES = 'Aaron|Abdul|Abigail|Adam|Adele|Ahmed|Aisha|Alan|Alex|Alexander|Alfie|Alice|Alison|Ali|Amanda|Amelia|Amina|Amy|Andrea|Andrew|Angela|Anita|Ann|Anna|Anne|Anthony|Archie|Arthur|Ava|Barbara|Barry|Ben|Benjamin|Bernard|Beth|Betty|Brenda|Brian|Callum|Carl|Carol|Caroline|Catherine|Charlie|Charlotte|Chloe|Chris|Christine|Christopher|Claire|Colin|Connor|Craig|Daniel|Darren|Dave|David|Debbie|Deborah|Dennis|Derek|Diane|Donald|Donna|Doreen|Dorothy|Edith|Edward|Eileen|Elaine|Eleanor|Elizabeth|Ella|Ellie|Elsie|Emily|Emma|Eric|Ethel|Evelyn|Fatima|Fiona|Florence|Frank|Fred|Freddie|Freya|Gareth|Gary|Geoff|Geoffrey|George|Georgia|Gerald|Gillian|Gladys|Graham|Hannah|Harold|Harry|Hassan|Helen|Henry|Hilda|Hussain|Ian|Ibrahim|Irene|Isaac|Isabella|Isla|Jacob|Jacqueline|James|Jamie|Jane|Janet|Janice|Jason|Jayden|Jean|Jennifer|Jenny|Jess|Jessica|Jim|Joan|Joanne|Joe|John|Jordan|Joseph|Josh|Joshua|Joyce|Judith|Julia|Julie|Karen|Kate|Katie|Keith|Kelly|Kenneth|Kevin|Khadija|Kieran|Laura|Lauren|Leah|Leanne|Leo|Leonard|Lesley|Lewis|Liam|Linda|Lisa|Louise|Lucy|Luke|Lynn|Malcolm|Margaret|Maria|Marie|Marion|Martin|Mary|Maryam|Matt|Matthew|Maureen|Megan|Mia|Michael|Michelle|Mike|Mohammad|Mohammed|Muhammad|Nadia|Natalie|Nathan|Neil|Nicholas|Nicola|Nigel|Noah|Norman|Oliver|Olivia|Omar|Oscar|Pamela|Patricia|Patrick|Paul|Paula|Pauline|Peter|Philip|Phoebe|Phyllis|Priya|Rachel|Raymond|Rebecca|Richard|Robert|Roger|Ronald|Ryan|Sally|Sam|Samantha|Samuel|Sandra|Sara|Sarah|Sean|Sharon|Sheila|Shirley|Simon|Sofia|Sophia|Sophie|Stacey|Stanley|Stephanie|Stephen|Steve|Steven|Stuart|Susan|Sylvia|Teresa|Terry|Thomas|Tim|Timothy|Toby|Tom|Tony|Tracey|Trevor|Tyler|Valerie|Vera|Vincent|Wayne|Wendy|William|Yusuf|Yvonne|Zainab|Zara|Zoe';
const WHO_EPON = /^(?:['’]s)?[ -]*(?:splint|test|sign|syndrome|disease|law|murmur|method|classification|criteria|score|scale|forceps|clamp|tube|procedure|operation|position|triad|nodes?|nodule|maneuver|manoeuvre|joseph nodule|anomaly|way lesions?|h(?:a)?ematuria|pus|blood|bleeding|breech|psychosis|steell|lind|marshall|seacole|arbor|broome|lead|bonnet|flint|johnson|hunt|hodgkin|parkinson|coombs|collip|gruber|barr|down|lister|snow|gehrig|barré|parks|hospital|house|ward|wing|unit|centre|center|building)\b/i;
const WHO_PLACE = new RegExp('^(?:the|a|an|this|that|our|my|their|district|general|community|teaching|local|university|children’?\'?s?|private|cottage|day|nhs|field|big|small|main|acute|tertiary|psychiatric|eye|to|at|in|from|of|and)$', 'i');
const WHO = [
  ['This looks like an NHS number.', 'number', 0, /\b\d{3}[ -]?\d{3}[ -]?\d{4}\b/g],
  ...PII.filter(x => ['hospital number', 'date of birth', 'address', 'postcode', 'phone number', 'email'].includes(x[0])).map(([k, , re]) => [`This looks like ${/^[aeiou]/.test(k) ? 'an' : 'a'} ${k}.`, k, 0, re, k === 'postcode' ? (m) => /\d[A-Z]{2}$/.test(m) && !/^[CTLS]\d{1,2}\s?\d/.test(m) : null]),
  ['This looks like a date of birth.', 'date', 0, /\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b/g],
  ['This looks like a name.', 'name', 0, /\b(?:Mr|Mrs|Miss|Ms|Mx|Master)\.?\s+[A-Z][a-z'’-]+(?:[- ][A-Z][a-z'’-]+)?/g, (m) => !WHO_NOT.test(m.replace(/^\S+\s+/, ''))],
  ['This looks like a name.', 'name', 0, /(?:^|[.\n]\s*|\b(?:saw|seen|with|for|from) )miss [a-z'’-]{3,}(?=,| (?:has|had|is|was|with|in)\b)/g],
  ['This looks like a name.', 'name', 0, /\b(?:mrs?)\.?\s+[a-z][a-z'’-]{2,}/g, (m) => !WHO_NOT.test(m.replace(/^\S+\s+/, ''))],
  ['This looks like a name.', 'name', 0, /\b(?:[Pp]atient|[Pp]t|[Ll]ady|[Gg]entleman|[Mm]an|[Ww]oman|[Bb]oy|[Gg]irl|[Bb]aby|[Cc]hild|[Ss]on|[Dd]aughter|[Ww]ife|[Hh]usband|[Mm]um|[Dd]ad|[Ww]ho is|[Ss]?[Hh]e(?: is|[’']s))\s+(?:called|named)\s+[A-Za-z][a-z'’-]+(?:\s+[A-Z][a-z'’-]+)?|\b[Nn]ame(?:\s+is|\s*:)\s*[A-Z][a-z'’-]+(?:\s+[A-Z][a-z'’-]+)?/g],
  ['This looks like a name.', 'name', 0, new RegExp('\\b(?:' + WHO_NAMES + ')\\b(?:\\s+[A-Z][a-z\'’-]+)?', 'g'), (m, rest) => { const [a, b] = m.split(/\s+/); return !WHO_EPON.test(b ? ' ' + b : rest) && !WHO_EPON.test(rest) && a.length > 1; }],
  ['This looks like a name.', 'name', 0, /(?<![\w.])[A-Z]\.\s?[A-Z]\.(?![\w.])/g, (m) => !/^(?:S\.?C|I\.?V|I\.?M|P\.?R|P\.?O|P\.?V|S\.?L|Q\.?D|B\.?D|O\.?D|G\.?P|E\.?G|I\.?E|A\.?E)/i.test(m.replace(/\s/g, ''))],
  ['This looks like someone’s name.', 'name', 1, /\b(?:Dr|Doctor|Prof|Professor|Sister|Nurse|Consultant)\.?\s+[A-Z][a-z'’-]+(?:[- ][A-Z][a-z'’-]+)?|\b(?:dr|prof|professor)\.?\s+[a-z][a-z'’-]{2,}/g, (m) => !WHO_NOT.test(m.replace(/^\S+\s+/, ''))],
  ['This says which bed.', 'bed', 1, /\b(?:bed|bay|cubicle|side ?room)\s*(?:no\.?\s*|number\s*)?[A-Z]?\d{1,3}[A-Za-z]?\b/gi, (m, rest) => !/^\s*(?:°|deg|days?|hours?|weeks?|mins?|x\b)/i.test(rest)],
  ['This says which ward.', 'ward', 1, /\bward\s+(?:no\.?\s*|number\s*)?(?:[A-Z]{1,2}-?)?\d{1,3}[A-Z]?\b|\b[A-Z][a-z]+\s+Ward\b/gi, (m) => /\d/.test(m) || /^[A-Z][a-z]+ Ward$/.test(m) && !/^(?:The|On|My|This|That|Our|Medical|Surgical|Stroke|Acute|Elderly|Respiratory|Cardiac|Cardiology|Renal|Gastro\w*|Maternity|Labour|Postnatal|Antenatal|Children|Paediatric|Oncology|Haematology|Orthopaedic|Neuro\w*|Vascular|Assessment|Psychiatric|Geriatric|Every|First|Second|Admissions?|Medicine|Surgery|Rehab\w*|Gynae\w*|Urology|Burns|Trauma|Isolation|Morning|Evening|Night) /.test(m)],
  ['This says which hospital.', 'hospital', 1, /\b(?:St\.?\s+)?[A-Z][A-Za-z'’]+(?:\s+(?:[A-Z][A-Za-z'’]+|of|and)){0,4}\s+(?:Hospital|Infirmary)\b|\b(?:at|in|from)\s+(?!the\b|a\b|an\b|our\b|my\b|this\b|that\b|another\b|hospital\b)[a-z]{4,}\s+(?:hospital|infirmary)\b/g, (m) => m.replace(/\s+(?:hospital|infirmary)$/i, '').replace(/^(?:at|in|from) /, '').split(/\s+/).some(w => !WHO_PLACE.test(w) && !/^(?:went|taken|admitted|saw|seen|left|back|after|before|another|outside|same|other|their|local)$/i.test(w))]
];
// Every place in t that could say who a patient is, less anything the student has said doesn't (fine): [{ it, what, kind, soft, start, end }].
function whoIn(t, fine) {
  const s = String(t || ''), no = new Set(Array.isArray(fine) ? fine.filter(x => typeof x === 'string') : []), hits = [];
  WHO.forEach(([what, kind, soft, re, ok]) => { re.lastIndex = 0; let m; while ((m = re.exec(s))) { if (ok && !ok(m[0], s.slice(re.lastIndex, re.lastIndex + 24))) { re.lastIndex = m.index + 1; continue; } /* a wrong one must not hide a right one inside it */ if (!no.has(m[0])) hits.push({ it: m[0], what, kind, soft: !!soft, start: m.index, end: re.lastIndex }); if (re.lastIndex === m.index) re.lastIndex++; } });
  hits.sort((a, b) => a.start - b.start || b.end - a.end); const out = []; hits.forEach(h => { const l = out[out.length - 1]; if (!l || h.start >= l.end) out.push(h); }); return out;
}
// The same words with each of those swapped for a plain stand-in. Only ever used on a copy that is leaving Mess, never on the log itself.
const whoOut = (t, fine) => { const s = String(t || ''); let o = '', at = 0; whoIn(s, fine).forEach(h => { o += s.slice(at, h.start) + '[' + h.kind + ']'; at = h.end; }); return o + s.slice(at); };
// What looks like it says who a patient is: the patterns are WHO in intake.js. While typing, and on an open log, only the likely ones are said
// (a bed or a ward would nag); before anything leaves Mess, all of them are asked about (leaveAsk below).
// The first of them is the one to answer; the words name every kind there is, so a name can't hide a date of birth behind it (30 Dec 2026).
const flagIn = (t, fine) => flagSay(whoIn(t, fine)); // less anything the student has said isn't a patient's
const flagSay = (hits) => { const l = hits.filter(h => !h.soft); if (!l.length) return null; const k = [...new Set(l.map(h => h.what.replace(/^This looks like |\.$/g, '')))]; return k.length < 2 ? l[0] : { ...l[0], what: `This looks like ${k.slice(0, -1).join(', ')} and ${k[k.length - 1]}.` }; };
const caseBits = (c) => [['title', c.title], ...secsOf(c).map(([k]) => [k, c[k]])].filter(x => typeof x[1] === 'string' && x[1]);
const caseWho = (c) => caseBits(c).flatMap(([, t]) => whoIn(t, c.fine));
const caseFlag = (c) => flagSay(caseWho(c));
const flagOf = (c) => { const f = caseFlag(c); return f ? f.what + ' Best to remove it.' : ''; };
const flagBox = (c) => { const f = caseFlag(c); return f ? `<div class="warn whobox" role="alert"><p>${f.what} <b>${esc(f.it)}</b></p><button class="tlink" data-a="casefine">It isn’t a patient’s</button></div>` : ''; };
// A copy with every one of those taken out. The log itself is never touched.
const caseClean = (c) => ({ ...c, ...Object.fromEntries(caseBits(c).map(([k, t]) => [k, whoOut(t, c.fine)])) });
// Copying or downloading logs: anything that could say who a patient is gets asked about first, on the same screen, and nothing leaves until it is
// answered: keep it, or take it out of the copy. LEAVE: how it goes out, given the logs.
const LEAVE = { one: ['Copy', (l) => copyOut(l[0].title + '\n\n' + secsOf(l[0]).map(([k, n]) => l[0][k] ? n + '\n' + l[0][k] : '').filter(Boolean).join('\n\n'))] };
const copyOut = async (t, said = 'Copied.') => toast(await copyText(t) ? said : "Couldn't copy here.");
const leaveOpen = () => { const w = ui.leave; return w ? w.ids.map(id => db.cases.find(c => c.id === id)).filter(Boolean) : []; };
function leaveHits() { const m = new Map(); leaveOpen().forEach(c => caseWho(c).forEach(h => { if (!m.has(h.it)) m.set(h.it, { ...h, c }); })); return [...m.values()]; }
function leaveAsk(how, cases) { ui.leave = { how, ids: cases.map(c => c.id) }; if (!leaveHits().length) return leaveGo(); render(); const b = $('.leave'); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); } }
function leaveGo() { const w = ui.leave, l = leaveOpen().map(caseClean); ui.leave = null; return l.length ? LEAVE[w.how][1](l) : undefined; }
function leaveBox(...hows) {
  const w = ui.leave; if (!w || !hows.includes(w.how)) return ''; const l = leaveHits(); if (!l.length) { ui.leave = null; return ''; }
  return `<div class="warn leave" role="alertdialog" aria-label="Before this leaves Mess" tabindex="-1"><p><b>${l.length === 1 ? 'This could' : 'These could'} say who a patient is.</b></p><ul>${l.slice(0, 6).map(h => `<li><span>${esc(h.it)}</span><button class="tlink" data-a="leavekeep" data-v="${esc(h.it)}" aria-label="Keep ${esc(h.it)}">Keep</button></li>`).join('')}${l.length > 6 ? `<li class="s">and ${l.length - 6} more</li>` : ''}</ul><div class="qrow"><button class="btn sm pri" data-a="leavego">${l.length === 1 ? 'Take it out' : 'Take them out'} and ${LEAVE[w.how][0].toLowerCase()}</button><button class="btn sm" data-a="leavestop">Cancel</button></div></div>`;
}
Object.assign(act, {
  casecopy: () => { const c = db.cases.find(x => x.id === ui.curId); if (c) leaveAsk('one', [c]); },
  casefine: () => { const c = db.cases.find(x => x.id === ui.curId), f = c && caseFlag(c); if (!f) return; c.fine = [...(Array.isArray(c.fine) ? c.fine : []), f.it]; save(); const el = $('#flag'); if (el) el.innerHTML = flagBox(c); },
  leavekeep: (v) => { leaveOpen().forEach(c => { if (caseWho(c).some(h => h.it === v)) c.fine = [...(Array.isArray(c.fine) ? c.fine : []), v]; }); save(); if (!leaveHits().length) { const p = leaveGo(); render(); return p; } render(); const b = $('.leave'); if (b) b.focus({ preventScroll: true }); },
  leavego: () => { const p = leaveGo(); render(); return p; },
  leavestop: () => { ui.leave = null; render(); }
});
