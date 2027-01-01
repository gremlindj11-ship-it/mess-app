// Mess · ready.js · Placement: a blank note that saves itself, and the list under it (beside it on a computer). Sofia, 30 Dec 2026: "it's still
// honestly harder than just writing a note your own self", "optional dont wnat in the way if jut want to write note", "better but messy"; 31 Dec:
// "Yes, build it". Brief and working try-out: knowledge/claude/placement-ready-brief.md (version 3) and build-app/placement/ready/.
// - opens empty, the cursor in it; saves as you type; Done clears the page for the next one; nothing offered until then
// - a row is the main line, its tags and Uni form; everything else about a note is in the opened note, and about the list in the ⋯ menu
// - a note is a log like any other (db.cases), so old logs, folders, targets, search, topics and backups are the same as before
// c.auto marks a note written here, and which parts Mess still works out: t the main line, k what it counts as, d their part. A change by the
// student takes the letter off for good. c.maybe: topics only offered. c.tags: the student's own. c.uni: { k, f, done } for the uni form.
// Loaded last with logs.js (logLoad, placement.js), whose draft (LOGD), mic and sorting it uses. All on the device, no AI. Tests: tests/ready.test.js.
const RDY = { on: false, add: false, uni: '', cpd: [], show: [], head: false };
const RI = { mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', plus: '<path d="M12 5v14M5 12h14"/>', tick: '<path d="m5 12 5 5 9-10"/>', doc: '<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', bin: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>' }, ri = (n) => SV(RI[n]);
const strs = (l) => Array.isArray(l) ? l.filter(x => typeof x === 'string' && x) : [], mineAuto = (c) => typeof c.auto === 'string', autoHas = (c, k) => mineAuto(c) && c.auto.includes(k), autoOff = (c, k) => { if (autoHas(c, k)) c.auto = c.auto.replace(k, ''); };
const caseAt = (id) => db.cases.find(x => x && x.id === id), rdFlat = (s) => String(s || '').replace(/\s+/g, ' ').trim().replace(/[.…]$/, '').toLowerCase();

// ---------- what a sentence is, for the main line and the uni form. The sections are logsmart.js's own; these three come first.
const RD_NEXT = /\b(next time|i need to|need to (?:read|ask|look|practi[sc]e|revise|know)|i must|i should|i will|i['’]ll|going to (?:read|ask|look|practi[sc]e)|look(?:ing)? (?:it |this |that )?up|read (?:up|about)|revise|find out|ask (?:to|\w+ (?:why|how|about|to)|why|how|about)|not sure (?:why|how|what))\b/i;
const RD_LEARN = /\b(told me|(?<!\bi )(?:taught|explained)|learn(?:t|ed)|reali[sz]ed|didn['’]t know|did not know|remember|turns out|main thing|key thing|showed me|the reason)\b/i;
const RD_FEEL = /\b(i felt|i feel|(?<=^)felt|nervous|anxious|confident|proud|scared|awkward|upset|struggled|found (?:it|that|this) \w+|went (?:really )?(?:well|badly|ok|okay|fine|wrong)|(?:two|three|four|\d) goes|first (?:time|go|try)|on my own)\b/i;
const RD_THEM = /\b(patient|pt|he|she|they|him|her|lady|man|woman|gentleman|girl|boy|mum|dad|mother|father|family|relatives?)\b/i; // "Patient was nervous" is about the patient
const RD_AS = { plan: 'plan', ex: 'find', learn: 'learn', look: 'next', fb: 'learn', how: 'feel' };
const rdRole = (b) => RD_NEXT.test(b.t) ? 'next' : RD_LEARN.test(b.t) ? 'learn' : RD_FEEL.test(b.t) && !(RD_THEM.test(b.t) && !/\bI\b/.test(b.t)) ? 'feel' : RD_AS[b.role] || 'what';
const rdBits = (t) => logBits(t).filter(b => b.t).flatMap(b => b.t.split(/\s+/).length > 18 ? b.t.split(/,?\s+(?=and then\b)/i).map(s => ({ ...b, t: s })) : [b]); // a long spoken line has no full stops
// The main line: one of the student's own sentences, with an opener like "On the ward today" cut. They can change it in the opened note.
function rdMain(t) {
  const l = rdBits(t); if (!l.length) return '';
  const sc = (b, i) => (/\b(main|key|important|biggest) (?:thing|point|bit)\b/i.test(b.t) ? 6 : 0) + ({ learn: 4, feel: 1, next: -2 }[rdRole(b)] || 0) + (topicsIn(notHad(b.t)).length ? 2 : 0) + (SKILL_LIST.some(s => s.re.test(b.t)) ? 2 : 0) + (/\b(clerked|took a history|saw a|cbd)\b/i.test(b.t) ? 4 : 0) + (b.t.split(' ').length > 3 ? 1 : -1) - i * .1;
  let m = l.map((b, i) => [sc(b, i), b.t]).sort((a, b) => b[0] - a[0])[0][1], w; do { w = m; m = m.replace(/^(?:so|um+|er+m?|ok(?:ay)?|right|and then|and|today|this (?:morning|afternoon)|(?:on the ward|in clinic|in theatre)(?: today)?)[,\s]+(?=\S)/i, ''); } while (w !== m);
  m = m.replace(/^(?:the )?(?:main|key|important) (?:thing|point) (?:is|was)(?: that)?[:,]? /i, '').replace(/^(?:the |my )?(?:consultant|reg|registrar|doctor|nurse|F1|F2|SHO) (?:told me|said|explained) that /i, '').replace(/^I (?:learnt|learned|realised|realized) that /i, '').replace(/\.$/, '');
  m = m.charAt(0).toUpperCase() + m.slice(1); return m.length <= 110 ? m : m.slice(0, 110).replace(/\s+\S*$/, '') + '…';
}
// Topics only thought of, or a relative's ("thought it was an MI", "dad had a stroke"), are offered with a "?", never put on.
const RD_HEDGE = /(?:\?|\b(?:possible|possibly|query|maybe|probably|thought|thinking|sure|could be|might be|rule out|ruling out|exclude|versus|vs|family history of|fh of|unlikely|no longer (?:has|have|had)|no (?:evidence|signs?|suggestion|features) of|negative for|(?:do|does|did)n['’]?t think|not thought to be|(?:mum|dad|mother|father|brother|sister|aunt|uncle)\s+(?:has|had|with)))\s*(?:(?:it['’]?s?|this|that|was|is|an?|if|to|be|has|have|any)\s+)*/gi;
function rdMaybe(t) {
  let out = t; const all = topicsIn(notHad(t)); if (!all.length) return all;
  for (const m of t.matchAll(RD_HEDGE)) { let at = m.index + m[0].length; for (let k = 0; k < 6; k++) { const rest = t.slice(at, at + 90), names = topicsIn(rest); let n = 0; topicRe.forEach(([re, x]) => { if (!names.includes(x)) return; const h = re.exec(rest); if (h && h.index === 0 && !h[1]) n = Math.max(n, h[0].length); }); if (!n) break; out = out.slice(0, at) + ' '.repeat(n) + out.slice(at + n); const more = /^\s*(?:,|or|and|\/|vs|versus)\s*/i.exec(t.slice(at + n)); if (!more) break; at += n + more[0].length; } }
  const sure = topicsIn(notHad(out)); return all.filter(n => !sure.includes(n));
}
const RD_PLACE = [[/\b(ward|wards)\b/i, 'Ward'], [/\bclinic\b/i, 'Clinic'], [/\b(theatre|theatres)\b/i, 'Theatre'], [/\b(A&E|ED|resus|emergency department)\b/, 'A&E'], [/\b(GP|general practice)\b/, 'GP']], rdPlaces = (t) => RD_PLACE.filter(([r]) => r.test(t)).map(x => x[1]);
const rdPart = (t, c) => skillPart(t) || (c && strs(c.skills).length ? 'did' : '');
// Put the words into the note, and work out what the student hasn't set. One line is all main line, so it isn't kept twice.
function rdWork(c, t) {
  if (autoHas(c, 't')) c.title = rdMain(t) || logTitle(t); if (rdFlat(c.title) === rdFlat(t)) { delete c.note; delete c.note_h; } else c.note = t;
  if (autoHas(c, 'k')) { const l = kindsGuess(t).on; c.kind = l[0]; if (l.length > 1) c.also = l.slice(1); else delete c.also; }
  if (autoHas(c, 'd')) { const p = kindsOf(c).includes('skill') && rdPart(t, c); if (p) c.did = p; else delete c.did; }
  const m = rdMaybe(t); if (m.length) c.maybe = m; else delete c.maybe; return c;
}
const rdNew = (t, d = {}) => rdWork({ id: d.id || 'c' + Date.now(), kind: 'note', title: '', folder: logFolder(d), on: isDay(d.on) ? d.on : dayBack(0), auto: 'tkd', ...(strs(d.tags).length ? { tags: strs(d.tags) } : {}), ...(d.sign ? { sign: true } : {}), ...(strs(d.fine).length ? { fine: strs(d.fine).filter(x => t.includes(x)) } : {}), ...(ui.folder === 'Portfolio' ? { portfolio: true } : {}) }, t);
// Once a note is closed, one that is only its main line keeps that line as written, so adding to it later never replaces it.
const rdSettle = (c) => { if (c && !rdFilled(c).length) autoOff(c, 't'); };
const rdFilled = (c) => secsOf(c).filter(([k]) => String(c[k] || '').trim()), rdTitle = (c) => c.title && c.title !== 'New case' ? c.title : rdMain(String((rdFilled(c)[0] || [])[0] ? c[rdFilled(c)[0][0]] : '')) || 'Untitled';

// ---------- words from before notes saved themselves, and words that weren't saved because they may name a patient
// Each becomes a saved note once: its id comes from when it was written, so two tabs or a crash half way can't make two. One that looks like it
// names a patient goes back in the box and asks. all: false on the quick note page, where a few minutes' old words are still being written.
function rdLeft(all) {
  if (!all) prOut(); // on the quick note page: Placement's note isn't this one
  const l = [...LOGOLD].reverse(), keep = [], made = [], had = !!LOGD.t.trim() && !LOGD.id && (all || !MIC && (document.activeElement || {}).id !== 'logt' && Date.now() - (Number(LOGD.at) || 0) > OLD_MIN * 6e4); if (had) l.push(LOGD);
  if (!l.length) return;
  l.forEach((d, i) => { if (flagIn(d.t, d.fine)) { keep.unshift(d); return; } const at = Number(d.at) || 0, id = 'c' + (at || 1 + i) + 'd', t = d.t.trim(); if (caseAt(id)) return; const c = rdNew(t, { ...d, id, on: isDay(d.on) ? d.on : at ? isoOf(new Date(at)) : '' }); if (Array.isArray(d.kinds) && d.kinds.length) { c.kind = d.kinds[0]; if (d.kinds.length > 1) c.also = d.kinds.slice(1); else delete c.also; autoOff(c, 'k'); if (kindsOf(c).includes('skill') && DID[d.did]) { c.did = d.did; autoOff(c, 'd'); } } rdSettle(c); made.push(c); });
  if (made.length) { db.cases.unshift(...made.reverse()); save(); if (SAVE_BAD) { db.cases = db.cases.filter(c => !made.includes(c)); return; } } // no room: the words stay where they are
  if (had) LOGD = LOG0(); if (!LOGD.t.trim() && keep.length) LOGD = { ...LOG0(), ...keep.shift() }; LOGOLD = keep; oldKeep(); try { if (LOGD.t) localStorage.setItem(LOG_KEY, JSON.stringify(LOGD)); else localStorage.removeItem(LOG_KEY); } catch (e) { }
}
// Done with the note in the box: the last words go in, and the box is let go of. Not while it may name a patient, or there is no room to save.
function prOut() { if (!LOGD.id || rdFlag()) return; const c = caseAt(LOGD.id), t = LOGD.t.trim(); if (t && (!c || (c.note || c.title) !== t && !rdFlat(c.note || c.title).includes(rdFlat(t)))) rdPut(true); if (!SAVE_BAD) { rdSettle(caseAt(LOGD.id)); LOGD = LOG0(); logKeep(); } }
// Coming to Placement, or back after half an hour: a blank page, with what was written at the top of the list.
function rdEnter() {
  RDY.on = true; RDY.add = false; ui.logDone = null;
  prOut();
  if (!LOGD.t.trim()) MIC_SAY = ''; rdLeft(true);
}
document.addEventListener('visibilitychange', () => { if (document.hidden || ui.page !== 'Placement' || !LOGD.id || Date.now() - (Number(LOGD.at) || 0) < OLD_MIN * 6e4) return; rdEnter(); render(); });

// ---------- writing
const rdFlag = () => flagIn(LOGD.t, LOGD.fine);
function rdPut(quiet) {
  const t = LOGD.t.trim(), c = LOGD.id && caseAt(LOGD.id); if (rdFlag()) return;
  if (!t) { if (c) { db.cases = db.cases.filter(x => x !== c); save(); } return; }
  if (c) { if ((c.note || c.title) === t) return; if (strs(LOGD.fine).length) c.fine = strs(LOGD.fine); rdWork(c, t); } else { const n = rdNew(t, LOGD); db.cases.unshift(n); LOGD.id = n.id; if (!quiet) logKeep(); }
  save();
}
// Called whenever the words in the box change (logPaint, logs.js).
function rdPaint() {
  const b = document.getElementById('logt'), w = document.getElementById('prwarn'); if (!b || !w || ui.page !== 'Placement') return; rdPut();
  const f = rdFlag(), has = !!LOGD.t.trim(), h = f ? `<p>Not saving yet. ${f.what} <b>${esc(f.it)}</b></p><button class="tlink" data-a="logfine">It isn’t</button>` : ''; if (w.innerHTML !== h) w.innerHTML = h; w.hidden = !f;
  const s = document.getElementById('logsay'), say = MIC_SAY || (f || !has ? '' : SAVE_BAD ? 'Not saved' : 'Saved'); if (s && s.textContent !== say) s.textContent = say;
  document.getElementById('prempty').hidden = has || !!MIC; document.getElementById('prdone').hidden = !has; document.getElementById('prmic').hidden = !MIC;
  if (has && ui.logDone) { ui.logDone = null; const r = document.getElementById('prrows'); if (r) r.innerHTML = rdRows(); }
}
const rdMic = () => `<button class="lmic ${MIC ? 'on' : ''}" data-a="logmic" aria-label="${MIC ? 'Stop listening' : 'Say it'}" aria-pressed="${!!MIC}">${ri('mic')}</button>`, rdMicSay = () => `<p class="s m prmic" id="prmic" ${MIC ? '' : 'hidden'}>Your browser may send the sound off to turn it into words, so no names or dates of birth.</p>`;
// Come from a to-do ("Write up AF case"): the box says which one, and offers to tick it once something is saved. ui.prFor goes when they leave Placement (go, flow.js).
const rdTask = () => ui.prFor ? db.tasks.findIndex(t => t && !t.done && t.t === ui.prFor.t) : -1;
const rdFor = () => rdTask() < 0 ? '' : `<p class="prfor">${ui.prFor.done ? `<span>Tick off “${esc(ui.prFor.t)}”?</span><button class="btn sm" data-a="prtick">Tick it off</button><button class="ib" data-a="prtickno" aria-label="Not yet" title="Not yet">${ri('x')}</button>` : `<span>For: <b>${esc(ui.prFor.t)}</b></span>`}</p>`;
function rdBlank() {
  const has = !!LOGD.t.trim(), f = rdFlag(), tag = strs(LOGD.tags)[0];
  return `<section class="prw" aria-label="New note">${rdFor()}<textarea id="logt" data-logt aria-label="${tag ? esc('Your note, about ' + tag) : 'Your note'}" placeholder="${tag ? esc('Anything about ' + tag) : 'Write anything'}" autocapitalize="sentences">${esc(LOGD.t)}</textarea>${sugOn() ? `<div id="logsug" role="group" aria-label="Suggested words" ${LSUG.on || has ? '' : 'hidden'}>${logSug()}</div>` : ''}<div class="warn whobox" id="prwarn" role="alert" ${f ? '' : 'hidden'}>${f ? `<p>Not saving yet. ${f.what} <b>${esc(f.it)}</b></p><button class="tlink" data-a="logfine">It isn’t</button>` : ''}</div>${rdMicSay()}
  <div class="prt">${rdMic()}<span id="logsay" class="s m" role="status">${esc(MIC_SAY || (has && !f ? 'Saved' : ''))}</span><span id="prempty" ${has || MIC ? 'hidden' : ''}><button class="prb" data-a="prskills">${ri('tick')}Skill</button><button class="prb" data-a="casenew">${ri('doc')}Full case</button></span><button class="btn pri" id="prdone" data-a="prdone" ${has ? '' : 'hidden'}>Done</button></div></section>`;
}

// ---------- tags: what it counts as, the skill, topics, where, the student's own, and the folder
const RD_KIND = { case: 'Case', skill: 'Skill', went: 'Attended', assess: 'Assessment', reflect: 'Reflection' };
const RD_SAID = (c) => mineAuto(c) ? skillsSaid(c) : [], rdSure = (c, s) => mineAuto(c) && c.title !== s.name ? RD_SAID(c).some(([id, x]) => id === s.id && /^(did|helped|watched)$/.test(x)) : s.re.test(skillText(c));
const rdSkills = (c) => kindsOf(c).includes('skill') ? SKILL_LIST.filter(s => rdSure(c, s) && !strs(c.untag).includes(s.name)).slice(0, 3) : [];
function rdTags(c) {
  const off = strs(c.untag), own = strs(c.tags), out = [], add = (k, v, t) => { if (!out.some(x => x.t === t)) out.push({ k, v, t }); };
  if (c.kind) kindsOf(c).forEach(k => RD_KIND[k] && add('kind', k, RD_KIND[k])); if (kindsOf(c).includes('skill') && DID[c.did]) add('did', c.did, DID[c.did]);
  if (db.autoTag !== false) { rdSkills(c).forEach(s => add('auto', s.name, s.name)); caseTags(c).forEach(n => own.includes(n) || add('auto', n, n)); if (mineAuto(c)) rdPlaces(caseText(c)).filter(n => !off.includes(n)).forEach(n => add('auto', n, n)); }
  own.forEach(n => add('own', n, n)); if (c.folder) add('folder', c.folder, c.folder); return out;
}
const rdLine = (c) => [...rdTags(c).map(x => x.t), lookUps(c).some(q => !lookDid(c, q)) && 'To look up', c.sign && 'To get signed', c.portfolio && 'Portfolio'].filter(Boolean).join(', ');
function rdTagRow(c) {
  const maybe = db.autoTag === false ? [] : strs(c.maybe).filter(n => TOPICS.has(n) && !strs(c.tags).includes(n)).slice(0, 3);
  const sk = db.autoTag === false ? [] : RD_SAID(c).filter(([id, x]) => /^(bare|tried|other)$/.test(x)).map(([id]) => SKILL_LIST.find(s => s.id === id)).filter(s => s && s.name !== c.title && !strs(c.untag).includes(s.name)).slice(0, 2);
  return rdTags(c).map(x => `<span class="ptag">${TOPICS.has(x.t) ? `<button data-a="topicopen" data-v="${esc(x.t)}">${esc(x.t)}</button>` : `<span>${esc(x.t)}</span>`}<button class="ptx" data-a="pruntag" data-v="${esc(x.k + ':' + x.v)}" aria-label="Take off ${esc(x.t)}">${ri('x')}</button></span>`).join('') + (c.sign ? `<span class="ptag"><span>To get signed</span><button class="ptx" data-a="prsign" aria-label="Take off To get signed">${ri('x')}</button></span>` : '')
    + sk.map(s => `<button class="pmay" data-a="prdid" data-v="${s.id}" aria-label="I did it: ${esc(s.name)}">${ri('plus')}${esc(s.name)}?</button>`).join('') + maybe.map(n => `<button class="pmay" data-a="prtag" data-v="${esc(n)}" aria-label="Add the tag ${esc(n)}">${ri('plus')}${esc(n)}?</button>`).join('') + (RDY.add ? '<input class="f" id="prnew" maxlength="40" aria-label="Your own tag" placeholder="Your tag" enterkeyhint="done" data-enter="prtagadd">' : `<button class="pmay" data-a="prtagnew" aria-label="Add your own tag" title="Add your own tag">${ri('plus')}</button>`) + (c.sign ? '' : `<button class="pmay" data-a="prsign">${ri('plus')}To get signed</button>`);
}
const caseChips = (c) => rdTagRow(c); // what saveNote (placement.js) redraws

// ---------- an opened note, old or new. Each part is the same box as before, so colours, flashcards and the student's own headings all still work.
const RD_HINT = { hx: 'What they told you', ex: 'What you found', concerns: 'What’s worrying them, or you', qs: 'What you want to ask', reflect: 'What you learned' };
const rdSecs = (c) => { const all = secsOf(c), full = fullCase(c) && !autoHas(c, 'k'), l = full ? all : all.filter(([k]) => String(c[k] || '').trim()); return l.length || full ? l : [['note', 'Notes', '']]; };
const rdUni = (c, now) => { const done = c.uni && c.uni.done; return `<button class="pruni${now && !done ? ' now' : ''}" data-a="pruni" data-v="${esc(c.id)}" aria-label="${done ? 'Uni form, copied' : 'Uni form'}">${ri(done ? 'tick' : 'doc')}${done ? 'Copied' : 'Uni form'}</button>`; };
function rdOpen(c) {
  const secs = rdSecs(c), one = secs.length === 1 && secs[0][0] === 'note', fresh = !!ui.freshCase && ui.freshCase.id === c.id, ib = (a, l, i) => `<button class="ib" data-a="${a}" aria-label="${l}" title="${l}">${ri(i)}</button>`;
  return `<section class="prw open" aria-label="${fresh ? 'New case' : 'Your note'}">${ui.leave && ui.leave.ids[0] === c.id ? leaveBox('one') : ''}<div id="flag">${flagBox(c)}</div><textarea id="casetitle" rows="1" aria-label="${one ? 'Main thing' : 'Title'}" placeholder="Title, if you want one" data-casefield="title">${c.title === 'New case' ? '' : esc(c.title)}</textarea><div class="casedoc${one ? ' one' : ''}">${secs.map(([k, l, ph]) => `<div class="docsec">${one ? '' : `<div class="doch"><span>${esc(l)}</span>${aiReady() && !fresh ? `<button class="lockbtn" data-a="casedraft" data-v="${esc(k)}">${ui.drafting === k ? 'Drafting...' : 'Draft with AI'}</button>` : ''}${secMine(k) ? `<button class="ib" data-a="casesecoff" data-v="${esc(k)}" title="Take this section off" aria-label="Take ${esc(l)} off">×</button>` : ''}</div>`}<div class="noteed" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${esc(one ? 'Your note' : l)}" data-ph="${esc(one ? 'Add more' : RD_HINT[k] || ph || 'Type here')}" data-note="${esc(k)}">${noteHTML(c, k)}</div></div>`).join('')}</div>
  ${fresh ? '' : `<div class="prtags" id="casetags">${rdTagRow(c)}</div>`}${rdMicSay()}<div class="prt">${fresh ? '' : rdMic()}<span id="logsay" class="s m" role="status">${esc(MIC_SAY)}</span><span class="s m" id="saved"></span>${fresh ? '' : rdUni(c) + ib('casecopy', 'Copy', 'copy') + ib('casedel', 'Delete', 'bin')}<button class="btn pri" data-a="caseback">Done</button></div>${fresh ? '' : rdMore(c)}${lookAny() ? lookNote(c) : ''}</section>`;
}
const rdWhen = (c) => [dayWord(c.on) || 'No date', c.folder].filter(Boolean).join(' · ') + ' ▾';
function rdMore(c) {
  const on = kindsOf(c), row = (t, x) => `<label class="lopt"><span>${t}</span>${x}</label>`, tick = (k, t) => `<label class="lopt ltick"><input type="checkbox" id="pr-${k}" data-logset="${k}" ${c[k] ? 'checked' : ''}><span>${t}</span></label>`, tags = caseTags(c);
  return `<details class="dd ddinline prmore" ${ui.prMore ? 'open' : ''}><summary class="tlink">${esc(rdWhen(c))}</summary><div class="lopts">${row('Date', `<input class="f" type="date" id="pr-on" data-logset="on" value="${isDay(c.on) ? c.on : ''}">`)}${row('Folder', `<select class="f" id="pr-folder" data-logset="folder">${opts([['', 'No folder'], ...[...new Set([...db.folders, c.folder].filter(Boolean))].map(x => [x, x]), ['\u0001', 'New folder…']], c.folder || '')}</select>`)}${ui.prFold ? '<div class="prfold"><input class="f" id="prfold" maxlength="60" aria-label="New folder name" placeholder="Folder name" data-enter="prfoldadd"><button class="btn sm" data-a="prfoldadd">Add</button></div>' : ''}${on.includes('skill') ? row('Your part', `<select class="f" id="pr-did" data-logset="did">${opts([...(DID[c.did] ? [] : [['', 'Not said']]), ...Object.entries(DID)], c.did || '')}</select>`) : ''}${tick('sign', 'Still to get signed')}${tick('portfolio', 'In my portfolio')}<fieldset class="lkinds"><legend>Counts as</legend>${Object.entries(KINDS).map(([id, [n]]) => `<label><input type="checkbox" data-logset="kind" value="${id}" ${on.includes(id) ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>${fullCase(c) && !autoHas(c, 'k') ? '<input class="f" id="secadd" placeholder="+ Add a section, e.g. Ethics" aria-label="Add a section" data-enter="secadd">' : ''}</div>${typeof seenOffer === 'function' && tags.length ? `<div class="ldone">${seenOffer(tags)}</div>` : ''}<p class="prend"><button class="tlink" data-a="asktopic">Teach me this</button><span class="s m">Select words to colour them or make a flashcard.</span></p></details>`;
}

// ---------- the list
const RD_LOOK = /\b(look(?:ing)? (?:it |this |that )?up|ask (?:\w+ )?(?:why|how|about)|not sure (?:why|how|what)|find out)\b[^.\n]*/i;
// One thing at most, under the note just finished, and only something real: a line to look up tonight, or a story Mess has.
function rdSug(c) {
  if (db.logTip === false || c.noTip) return null; const w = caseText(c), l = !c.s_look && w.match(RD_LOOK); if (l && !lookUps(c).length) return ['look', 'Remind me to look this up tonight'];
  const n = caseTags(c).find(topicReady); return n ? ['topic', `Open ${n} in Mess`, n] : null;
}
const rdHay = (c) => (rdTitle(c) + ' ' + (c.folder || '') + ' ' + caseTags(c).join(' ') + ' ' + strs(c.tags).join(' ') + ' ' + caseText(c)).toLowerCase();
const rdShown = () => { const q = ui.search.trim().toLowerCase(), sel = ui.folder || 'All cases'; return q ? db.cases.filter(c => rdHay(c).includes(q)) : inFolder(sel).filter(logShow); };
function rdItem(c) {
  const s = c.id === ui.logDone ? rdSug(c) : null, line = rdLine(c);
  return `<div class="prrow"><button class="case" data-a="casepick" data-v="${esc(c.id)}"><b>${esc(rdTitle(c))}</b>${line ? `<small>${esc(line)}</small>` : ''}</button>${rdUni(c, c.id === ui.logDone)}${s ? `<div class="prsug"><button class="tlink" data-a="prsug" data-v="${esc(s[0] + ':' + (s[2] || ''))}">${esc(s[1])}</button><button class="ib" data-a="prhide" aria-label="Hide this">${ri('x')}</button></div>` : ''}</div>`;
}
function rdRows() {
  const l = rdShown().filter(c => c.id !== ui.curId && c.id !== LOGD.id), by = db.caseSort || 'new', none = ui.search.trim() ? 'Nothing with that in it.' : ui.logK || (ui.folder || 'All cases') !== 'All cases' ? 'Nothing here yet.' : db.cases.length ? '' : 'Notes you write land here.'; if (!l.length) return none ? `<p class="m">${none}</p>` : '';
  const key = by === 'new' ? (c) => dayWord(c.on) || 'No date' : by === 'place' ? (c) => c.folder || 'No folder' : (c) => (caseTags(c).map(n => TOPICS.get(n)).find(t => t && t.kind === 'c') || {}).area || 'Not tagged';
  if (by === 'new') l.sort((a, b) => (isDay(b.on) ? b.on : '').localeCompare(isDay(a.on) ? a.on : '')); const g = new Map(); l.forEach(c => { const k = key(c); if (!g.has(k)) g.set(k, []); g.get(k).push(c); });
  const names = by === 'new' ? [...g.keys()] : by === 'place' ? [...new Set([...db.folders, ...g.keys()])].filter(k => g.has(k)) : [...g.keys()].sort(); return names.map(k => `<h2 class="prday">${esc(k)}</h2>${g.get(k).map(rdItem).join('')}`).join('');
}
// Folders, kinds, colours, order and automatic tags: one box, from the menu.
function rdFilter() {
  const sel = ui.folder || 'All cases', sign = db.cases.filter(c => c.sign).length, used = HL.filter(([k]) => sel === 'hl:' + k || db.cases.some(c => marksOf(c).some(m => m[0] === k))), n = (f) => ` (${inFolder(f).length})`, l = inFolder(sel), ks = Object.keys(KINDS).filter(k => l.some(c => kindsOf(c).includes(k)));
  return `<div class="prfilt"><div class="lsaved"><b>Folders and sorting</b><button class="tlink" data-a="prfilt">Done</button></div><label class="lopt"><span>Folder</span><select class="f" id="pr-show" data-prfolder>${opts([['All cases', 'Everything' + n('All cases')], ...db.folders.map(f => [f, f + n(f)]), ['Portfolio', 'Portfolio' + n('Portfolio')], ...used.map(([k, t]) => ['hl:' + k, 'Coloured: ' + t])], sel)}</select></label><div class="prfold"><input class="f" id="foldin" maxlength="60" aria-label="New folder name" placeholder="New folder" data-enter="folderadd"><button class="btn sm" data-a="folderadd">Add</button></div><label class="lopt"><span>Show</span><select class="f" id="pr-kind" data-logshow>${opts([['', 'Every kind'], ...ks.map(k => [k, `${KINDS[k][1]} (${l.filter(c => kindsOf(c).includes(k)).length})`]), ...(sign ? [['sign', `To get signed (${l.filter(c => c.sign).length})`]] : [])], ui.logK || '')}</select></label><label class="lopt"><span>Sort by</span><select class="f" id="pr-sort" data-prsort>${opts([['new', 'Newest'], ['place', 'Folder'], ['spec', 'Specialty']], db.caseSort || 'new')}</select></label><button class="tswitch ${db.autoTag === false ? '' : 'on'}" data-a="autotag" role="switch" aria-checked="${db.autoTag !== false}"><span>Tag my notes for me</span><i></i></button></div>`;
}
const rdMenu = () => {
  const fold = db.folders.includes(ui.folder), any = db.cases.length, look = lookTodo().length, st = skillState(), n = SKILL_LIST.filter(s => st[s.id].done).length;
  return pMenu('your notes', [{ t: 'Folders and sorting', s: 'Show one folder or kind, or make a folder', a: 'prfilt' }, { t: 'Practical skills', s: `${n} of ${SKILL_LIST.length} ticked`, a: 'skillsopen' }, look && { t: 'To look up', s: `${look} waiting`, a: 'lookopen', v: '' }, { t: 'Targets', s: fold ? 'How many you need in ' + ui.folder : 'How many you need in a folder', a: 'loggoals' }, any && { t: 'Copy this list', s: 'Everything showing, ready to paste', a: 'logcopy' }, any && { t: 'Download as a spreadsheet', s: 'One row each, for your own records', a: 'logcsv' }, { t: 'Open Mess on a note', s: 'Pick your placement days', a: 'noteset' }]);
};
function rdPage() {
  if (!RDY.on || ui.fresh !== false && !ui.askOpen) rdEnter(); caseTidy(); const c = caseAt(ui.curId), sel = ui.folder || 'All cases', bars = logFilters(sel), only = sel !== 'All cases' || ui.logK;
  const name = sel.startsWith('hl:') ? (HL.find(h => h[0] === sel[3]) || ['', ''])[1] : sel, head = only ? `<div class="lsaved prhead"><b>${esc([sel === 'All cases' ? '' : name, ui.logK ? ui.logK === 'sign' ? 'To get signed' : KINDS[ui.logK][1] : ''].filter(Boolean).join(' · '))}</b><button class="tlink" data-a="prall">Show all</button></div>` : '';
  const left = ui.skillsOpen ? `<section class="prw" aria-label="Practical skills"><div class="lsaved"><h2>Practical skills</h2><button class="btn pri" data-a="skillsopen">Done</button></div>${skillList()}</section>` : c ? rdOpen(c) : rdBlank();
  return `<div class="pr" id="prpage"><div class="prl">${left}</div><section class="prlist" aria-label="Your notes" data-keep="notes">${leaveBox('copy', 'csv')}${ui.noteSet ? noteSet() : ''}${ui.sortO ? rdFilter() : ''}${head}${bars}${db.cases.length >= 8 || ui.search ? `<input class="f prfind" type="search" id="casesearch" aria-label="Search your notes" placeholder="Search your notes" value="${esc(ui.search)}" data-search>` : ''}<div id="prrows">${rdRows()}</div></section></div>`;
}
// Boxes grow with their words. Browsers that can't do it from the stylesheet get it here.
const RD_FIT = !(window.CSS && CSS.supports && CSS.supports('field-sizing', 'content')), rdFit = () => { if (RD_FIT) document.querySelectorAll('#casetitle,.unif textarea,#prpage #logt').forEach(b => { b.style.height = 'auto'; b.style.height = b.scrollHeight + 'px'; }); };
{ const draw = render; render = function () { if (ui.page !== 'Placement') { RDY.on = false; prOut(); } if (RDY.pg !== ui.page) { const t = document.activeElement; if (RDY.pg && t && t.id === 'logt') t.blur(); RDY.pg = ui.page; } /* a redraw keeps a focused box's words, and the quick note page's box has the same name */ const m = document.querySelector('.prmore'); ui.prMore = !!m && m.open && RDY.at === ui.curId; RDY.at = ui.curId; const r = draw.apply(this, arguments); rdFit(); return r; }; }
document.addEventListener('input', (e) => { if (e.target.matches && e.target.matches('#casetitle,.unif textarea,#prpage #logt')) rdFit(); });

// ---------- a line across the bottom with something to press
function rdToast(html, ms, undo) { undoToast('', undo || (() => { })); const f = document.getElementById('ftoast'); f.innerHTML = html + (undo ? '<button class="tlink" data-a="undo">Undo</button>' : ''); clearTimeout(ui.ftT); ui.ftT = setTimeout(() => { f.classList.remove('show', 'undo'); f.textContent = ''; ui.undoFn = null; }, ui.undoMs || ms); }
const rdBack = (c) => { const was = JSON.stringify(c), id = c.id; return () => { const x = caseAt(id); if (!x) return; Object.keys(x).forEach(k => delete x[k]); Object.assign(x, JSON.parse(was)); }; };
const rdFocus = (s) => { const e = document.querySelector(s); if (e) e.focus({ preventScroll: true }); return e; }, rdMouse = () => matchMedia('(hover:hover)').matches;
// A note being written that may name a patient isn't left by accident: the question is put in front of them instead.
const rdHeld = () => { if (ui.curId || !rdFlag()) return false; rdFocus('#prwarn button'); return true; };
function rdSkill(name) {
  const c = { id: 'c' + Date.now(), kind: 'skill', title: name, folder: logFolder({}), on: dayBack(0), did: 'did', auto: '' }; db.cases.unshift(c); save(); render(); rdSkillSay(c.id);
}
function rdSkillSay(id) { const c = caseAt(id); if (!c) return; RDY.sk = id; rdToast(`<span>${esc(c.title)} saved</span>${[['did', 'Did it'], ['helped', 'Helped'], ['watched', 'Watched']].map(([k, t]) => `<button class="tlink${c.did === k ? ' on' : ''}" data-a="prpart" data-v="${k}" aria-pressed="${c.did === k}">${t}</button>`).join('')}`, 9000, () => { db.cases = db.cases.filter(x => x.id !== id); }); }

Object.assign(act, {
  prdone: () => {
    if (rdHeld()) return; micDrop(); MIC_SAY = ''; rdPut(true); const c = LOGD.id && caseAt(LOGD.id); if (SAVE_BAD) return; if (c && ui.prFor) ui.prFor.done = true; rdSettle(c); LOGD = LOG0(); logKeep(); LSUG.on = false; ui.search = ''; ui.logDone = c ? c.id : null; const b = document.getElementById('logt'); if (b) { b.value = ''; b.blur(); } if (c) save(); render(); if (c) sayNow('Saved.'); if (rdMouse() || KEYED) rdFocus('#logt');
  },
  prtick: () => { const i = rdTask(); ui.prFor = null; if (i >= 0) { db.tasks[i].done = true; save(); } render(); if (i >= 0) sayNow('Ticked off.'); },
  prtickno: () => { ui.prFor = null; render(); },
  caseback: () => { micDrop(); MIC_SAY = ''; const c = caseAt(ui.curId); RDY.add = ui.prFold = false; ui.leave = null; ui.curId = null; caseTidy(true); if (c && db.cases.includes(c)) { rdSettle(c); save(); } ui.logDone = c && !(c.uni && c.uni.done) ? c.id : null; render(); if (rdMouse() || KEYED) rdFocus('#logt'); },
  prall: () => { ui.folder = 'All cases'; ui.logK = ''; ui.logGoals = false; render(); },
  prfilt: () => { ui.sortO = !ui.sortO; render(); if (ui.sortO) { const e = document.querySelector('.prfilt'); if (e) e.scrollIntoView({ block: 'nearest' }); rdFocus('#pr-show'); } },
  pruntag: (v) => {
    const c = caseAt(ui.curId); if (!c) return; const i = v.indexOf(':'), k = v.slice(0, i), n = v.slice(i + 1), back = rdBack(c), said = k === 'kind' ? RD_KIND[n] : k === 'did' ? DID[n] : n;
    if (k === 'kind') { const l = kindsOf(c).filter(x => x !== n); autoOff(c, 'k'); c.kind = l[0] || 'note'; if (l.length > 1) c.also = l.slice(1); else delete c.also; } else if (k === 'did') { autoOff(c, 'd'); delete c.did; } else if (k === 'folder') c.folder = ''; else if (k === 'own') c.tags = strs(c.tags).filter(x => x !== n); if (k === 'auto' || k === 'own' && TOPICS.has(n)) c.untag = [...new Set([...strs(c.untag), n])];
    save(); render(); undoToast(`${said} off`, back); rdFocus('[data-a="prtagnew"]');
  },
  prdid: (v) => { const c = caseAt(ui.curId), s = SKILL_LIST.find(x => x.id === v); if (!c || !s) return; const back = rdBack(c); c.skills = [...new Set([...strs(c.skills), s.id])]; if (!kindsOf(c).includes('skill')) { autoOff(c, 'k'); if (kindOf(c) === 'note') c.kind = 'skill'; else c.also = [...new Set([...strs(c.also), 'skill'])]; } c.did = 'did'; save(); render(); undoToast(`${s.name}: did it`, back); rdFocus('[data-a="prtagnew"]'); },
  prtag: (v) => { const c = caseAt(ui.curId), said = String(v || '').trim().slice(0, 40), n = [...TOPICS.keys()].find(x => x.toLowerCase() === said.toLowerCase()) || said; RDY.add = false; if (!c || !n) { render(); return; } const f = flagIn(n); if (f) { toast(f.what + ' Not added.'); render(); return; } const was = strs(c.untag); c.untag = was.filter(x => x !== n); if (!c.untag.length) delete c.untag; if (!rdTags(c).some(x => x.t.toLowerCase() === n.toLowerCase())) c.tags = [...strs(c.tags), n]; save(); render(); rdFocus('[data-a="prtagnew"]'); },
  prtagnew: () => { RDY.add = true; render(); rdFocus('#prnew'); },
  prtagadd: () => { const e = document.getElementById('prnew'); act.prtag(e ? e.value : ''); },
  prsign: () => { const c = caseAt(ui.curId); if (!c) return; if (c.sign) delete c.sign; else c.sign = true; save(); render(); rdFocus('[data-a="prsign"]'); },
  prfoldadd: () => { const c = caseAt(ui.curId), e = document.getElementById('prfold'), t = e ? e.value.trim() : ''; if (!c) return; if (!t) return needText('prfold', 'Type a name for the folder first'); if (!db.folders.includes(t)) db.folders.push(t); c.folder = db.logFolder = t; ui.prFold = false; save(); render(); rdFocus('#pr-folder'); },
  prsug: (v) => { const c = caseAt(ui.logDone), i = v.indexOf(':'); if (!c) return; if (v.slice(0, i) === 'topic') return act.topicopen(v.slice(i + 1)); const l = caseText(c).match(RD_LOOK), back = rdBack(c); if (!l) return; c.s_look = l[0].trim(); save(); render(); undoToast('It’ll be on Home tonight.', back); },
  prhide: () => { const c = caseAt(ui.logDone); if (!c) return; c.noTip = true; save(); render(); rdToast('<span>Hidden.</span><button class="tlink" data-a="prtips" data-v="off">Never suggest</button>', 7000); },
  prtips: (v) => { if (v === 'off') db.logTip = false; else delete db.logTip; save(); render(); if (v === 'off') rdToast('<span>Suggestions are off.</span><button class="tlink" data-a="prtips" data-v="on">Turn back on</button>', 7000); else toast('Suggestions are on.'); },
  prpart: (v) => { const c = caseAt(RDY.sk); if (!c || !DID[v]) return; c.did = v; save(); render(); rdSkillSay(c.id); rdFocus(`#ftoast [data-v="${v}"]`); },
  prskills: () => { micDrop(); const st = skillState(), n = SKILL_LIST.filter(s => st[s.id].done).length; rdBox('Which skill?', `<div class="prsks">${SKILL_LIST.map(s => `<button data-a="prskill" data-v="${s.id}">${s.name}</button>`).join('')}</div><p class="prend"><button class="tlink" data-a="prmine">My list: ${n} of ${SKILL_LIST.length}</button></p>`); },
  prskill: (v) => { const s = SKILL_LIST.find(x => x.id === v); rdShut(); if (s) rdSkill(s.name); },
  skilllog: (v) => { const s = SKILL_LIST.find(x => x.id === v); if (s) rdSkill(s.name); }, // the + in the skills list
  prmine: () => { rdShut(); ui.skillsOpen = true; render(); }
});
{ const base = act.casepick; act.casepick = (v) => { if (rdHeld()) return; micDrop(); MIC_SAY = ''; if (LOGD.id) { rdSettle(caseAt(LOGD.id)); LOGD = LOG0(); logKeep(); } RDY.add = ui.prFold = ui.skillsOpen = false; ui.logDone = ui.leave = null; base(v); rdFocus('.prw.open'); if (isPhone()) window.scrollTo(0, 0); }; }
{ const base = act.casenew; act.casenew = (v) => { if (rdHeld()) return; micDrop(); MIC_SAY = ''; ui.skillsOpen = false; ui.logDone = null; base(v); }; }
{ const base = act.caseopen; act.caseopen = (v) => { ui.skillsOpen = false; return base(v); }; }
{ const base = act.loggoals; act.loggoals = (v) => { if (!db.folders.includes(ui.folder)) { ui.sortO = true; render(); toast(db.folders.length ? 'Pick a folder first. Targets belong to a folder.' : 'Make a folder first. Targets belong to a folder.'); rdFocus(db.folders.length ? '#pr-show' : '#foldin'); return; } return base(v); }; }

// ---------- a pop-up, as the others are
let RD_FROM = null;
function rdBox(title, body, top = '') {
  let m = document.getElementById('prbox'); if (!m) { const a = document.activeElement; RD_FROM = a && a.dataset && a.dataset.a ? `[data-a="${a.dataset.a}"]${a.dataset.v ? `[data-v="${CSS.escape(a.dataset.v)}"]` : ''}` : null; m = document.createElement('div'); m.id = 'prbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); document.body.appendChild(m); m.addEventListener('click', (e) => { if (e.target === m) act.prshut(); }); }
  m.setAttribute('aria-label', title); const at = m.firstElementChild ? m.firstElementChild.scrollTop : 0, fresh = !m.firstElementChild; const tt = fresh && document.getElementById('ftoast'); if (tt) { clearTimeout(ui.ftT); tt.classList.remove('show', 'undo'); ui.undoFn = null; } /* it would lie over the box */ m.innerHTML = `<div class="mbox ibox"><div class="ihead">${top || `<h2>${esc(title)}</h2>`}<button class="ib" data-a="prshut" aria-label="Close" title="Close">×</button></div>${body}</div>`; m.firstElementChild.scrollTop = at; rdFit(); if (fresh) m.querySelector('[data-a="prshut"]').focus();
}
const rdShut = () => { const m = document.getElementById('prbox'); if (m) m.remove(); RDY.uni = ''; RDY.head = false; };
act.prshut = () => { rdShut(); if (RD_FROM) rdFocus(RD_FROM); };
document.addEventListener('keydown', (e) => {
  const m = document.getElementById('prbox'); if (!m) { const row = /^Arrow(Down|Up)$/.exec(e.key), at = row && e.target.closest && e.target.closest('.prlist .case'); if (at) { const l = [...document.querySelectorAll('.prlist .case')], n = l[l.indexOf(at) + (row[1] === 'Down' ? 1 : -1)]; if (n) { e.preventDefault(); n.focus(); } } if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target.closest && e.target.closest('.prw.open')) { e.preventDefault(); act.caseback(); } if (e.key === 'Enter' && e.target.id === 'casetitle') e.preventDefault(); if (e.key === 'Escape' && e.target.id === 'prnew') { RDY.add = false; render(); rdFocus('[data-a="prtagnew"]'); } return; }
  if (e.key === 'Escape') { e.stopPropagation(); act.prshut(); return; }
  if (e.key !== 'Tab') return; const l = [...m.querySelectorAll('button,textarea,select')].filter(x => x.offsetParent), i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1 || i < 0) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);

// ---------- the same note, laid out for the uni's own form. It only moves the student's words; each sentence lands in one box.
const UNI_K = { case: 'Case', cbd: 'CBD', reflect: 'Reflection', skill: 'Skill', went: 'Attended' };
const UNI_H = { case: ['Date', 'Where', 'Summary', 'Examination and results', 'Plan', 'What I learned', 'What I’ll do next'], cbd: ['Date', 'Where', 'Case summary', 'What I learned', 'What I’ll do next'], reflect: ['Date', 'What happened', 'What I thought and felt', 'What I learned', 'What I’ll do next'], skill: ['Date', 'Skill', 'My part', 'How it went', 'What I learned', 'What I’ll do next'], went: ['Date', 'What it was', 'What I learned', 'What I’ll do next'] };
// A form's own headings are matched by the words in them.
const UNI_R = [['date', /\bdate\b/i], ['learn', /learn|take ?away|insight/i], ['next', /next|action|improve|differently|develop|goal|look up/i], ['part', /my part|\brole\b|did (?:i|you)|level/i], ['feel', /feel|felt|thought|think|well\b|evaluat|reflect/i], ['find', /exam|result|investig|finding/i], ['plan', /\bplan\b|manage|treat/i], ['where', /where|setting|place|location|\bward\b|block|rotation/i], ['skill', /skill|procedure/i], ['what', /summary|happen|descri|case|what|history|how it went|activity|details/i]], uniR = (h) => (UNI_R.find(([, re]) => re.test(h)) || [''])[0];
const uniHeads = (k) => { const h = db.uniHeads && typeof db.uniHeads === 'object' ? strs(db.uniHeads[k]) : []; return h.length ? h : UNI_H[k]; };
const uniKind = (c) => { const l = kindsOf(c), t = caseText(c); return /\b(cbd|case.based)\b/i.test(t) || l.includes('assess') ? 'cbd' : !c.kind ? 'case' : l.includes('skill') ? 'skill' : l.includes('case') ? 'case' : l.includes('went') ? 'went' : 'reflect'; };
// Every word of the log with what it is: [role, words]. The main line is left out when it was taken from the words under it.
function uniParts(c) {
  const secs = rdFilled(c), rest = secs.map(([k]) => c[k]).join('\n'), t = c.title === 'New case' ? '' : String(c.title || '').replace(/…$/, ''), split = (x) => rdBits(x).map(b => [rdRole(b), b.t]), said = !t || autoHas(c, 't') && rest || mineAuto(c) && c.note || rdFlat(rest).includes(rdFlat(t));
  const role = { s_hx: 'what', hx: 'what', s_ice: 'what', concerns: 'what', s_dx: 'what', s_plan: 'plan', s_how: 'what', s_fb: 'learn', s_look: 'next', qs: 'next' };
  return [...(said ? [] : secs.length && !c.note ? [['what', t]] : split(t)), ...secs.filter(([k]) => !(k === 's_look' && c.note && rdFlat(c.note).includes(rdFlat(c[k])))).flatMap(([k, l]) => k === 'note' ? split(c[k]) : [[role[k] || uniR(l) || 'what', c[k]]])];
}
function uniEntry(c) {
  const u = c.uni && typeof c.uni === 'object' ? c.uni : {}, k = Object.prototype.hasOwnProperty.call(UNI_K, u.k) ? u.k : uniKind(c), H = uniHeads(k), R = H.map(uniR), v = H.map(() => []), own = u.f && typeof u.f === 'object' ? u.f : {}, w = caseText(c);
  const put = (r, s) => { let i = R.indexOf(r); if (i < 0) i = R.indexOf('what'); if (i < 0) i = R.findIndex(q => ['learn', 'feel', 'find', 'plan', 'next'].includes(q)); if (i < 0) i = H.length - 1; v[i].push(s.replace(/^and then (\S)/i, (m, x) => x.toUpperCase())); };
  R.forEach((r, i) => { if (R.indexOf(r) !== i) return; const one = r === 'date' ? isDay(c.on) ? c.on.split('-').reverse().join('/') : '' : r === 'where' ? rdPlaces(w).join(', ') : r === 'skill' ? rdSkills(c).map(s => s.name).join(', ') : r === 'part' ? DID[c.did] || '' : ''; if (one) v[i].push(one); });
  uniParts(c).forEach(([r, s]) => put(r, s)); return { k, f: H.map((h, i) => ({ h, r: R[i], t: typeof own[h] === 'string' ? own[h] : v[i].reduce((a, s) => !a ? s : /[.!?;:,…]$/.test(a) ? a + ' ' + s : a + '. ' + s.charAt(0).toUpperCase() + s.slice(1), '') })) };
}
const uniCase = () => caseAt(RDY.uni), uniPut = (c, o) => { c.uni = { ...(c.uni && typeof c.uni === 'object' ? c.uni : {}), ...o }; };
function uniPaint() {
  const c = uniCase(); if (!c) return rdShut(); const e = uniEntry(c), empty = e.f.map((f, i) => [f, i]).filter(([f, i]) => !f.t.trim() && !RDY.show.includes(i));
  if (RDY.head) { rdBox('Your form’s headings', `<p>Type or paste the headings from your form, one a line. Do it once and every ${UNI_K[e.k] === 'CBD' ? 'CBD' : UNI_K[e.k].toLowerCase()} entry follows them.</p><textarea class="f" id="uheads" rows="9" aria-label="Headings, one a line">${esc(uniHeads(e.k).join('\n'))}</textarea><div class="prfoot"><button class="tlink" data-a="uheadsoff">Back to Mess’s</button><button class="btn pri" data-a="uheadsave">Use these</button></div>`); rdFocus('#uheads'); return; }
  rdBox('For your uni form', `${e.f.map((f, i) => empty.some(x => x[1] === i) ? '' : `<div class="unif"><label for="u${i}">${esc(f.h)}</label><textarea id="u${i}" data-u="${i}" rows="1">${esc(f.t)}</textarea><button class="ib" data-a="ucopy" data-v="${i}" ${f.t.trim() ? '' : 'hidden'} aria-label="Copy ${esc(f.h)}" title="Copy">${ri(RDY.cpd.includes(i) ? 'tick' : 'copy')}</button></div>`).join('')}${empty.length ? `<p class="uninone">Not in your note: ${empty.map(([f, i]) => `<button class="tlink" data-a="ushow" data-v="${i}">${esc(f.h)}</button>`).join('')}</p>` : ''}<div class="warn whobox" id="uwarn" role="alert" hidden></div><div class="prfoot"><button class="tlink" data-a="uheadsopen">Use my form’s headings</button><button class="btn pri" data-a="uall">${ri('copy')}Copy all</button></div>`, `<select class="f" id="ukind" aria-label="Kind of entry">${opts(Object.entries(UNI_K), e.k)}</select>`);
}
// Nothing goes on the clipboard while it could say who a patient is: take it out of the copy, or say it isn't one.
function uniStop(c, l) {
  const h = l.filter(f => f.r !== 'date').flatMap(f => whoIn(f.t, c.fine)), w = document.getElementById('uwarn'); if (!w) return !!h.length; w.hidden = !h.length; const say = h.length ? `<p>${h[0].what} <b>${esc(h[0].it)}</b></p><span><button class="tlink" data-a="uout">Take it out</button><button class="tlink" data-a="ukeep" data-v="${esc(h[0].it)}">Keep it</button></span>` : ''; if (w.dataset.say !== say) { w.dataset.say = say; w.innerHTML = say; } return !!h.length;
}
const uniDone = (c) => { uniPut(c, { done: 1 }); save(); render(); };
const uniOut = async (t, said) => { const ok = await copyText(t); toast(ok ? said : 'Couldn’t copy here. Press and hold the words instead.'); return ok; };
Object.assign(act, {
  pruni: (v) => { if (rdHeld()) return; micDrop(); const c = caseAt(v); if (!c) return; Object.assign(RDY, { uni: v, cpd: [], show: [], head: false }); uniPaint(); },
  ushow: (v) => { RDY.show.push(+v); uniPaint(); rdFocus('#u' + v); },
  ucopy: async (v) => { const c = uniCase(); if (!c) return; const e = uniEntry(c), f = e.f[+v]; if (!f || uniStop(c, [f]) || !await uniOut(f.t, 'Copied')) return; if (!RDY.cpd.includes(+v)) RDY.cpd.push(+v); if (!e.f.some((g, i) => g.t.trim() && !RDY.cpd.includes(i))) uniDone(c); uniPaint(); rdFocus(`[data-a="ucopy"][data-v="${v}"]`); },
  uall: async () => { const c = uniCase(); if (!c) return; const e = uniEntry(c), l = e.f.filter(f => f.t.trim()); if (uniStop(c, l)) { rdFocus('#uwarn button'); return; } if (!await uniOut(l.map(f => f.h + '\n' + f.t).join('\n\n'), 'Copied, with the headings')) return; RDY.cpd = e.f.map((f, i) => i); uniDone(c); uniPaint(); rdFocus('[data-a="uall"]'); },
  uout: () => { const c = uniCase(); if (!c) return; const e = uniEntry(c), f = {}; e.f.forEach(x => { if (x.r !== 'date' && whoIn(x.t, c.fine).length) f[x.h] = whoOut(x.t, c.fine); }); uniPut(c, { k: e.k, f: { ...((c.uni || {}).f || {}), ...f } }); save(); uniPaint(); rdFocus('[data-a="uall"]'); }, // the note itself keeps its words
  ukeep: (v) => { const c = uniCase(); if (!c) return; c.fine = [...strs(c.fine), v]; save(); if (!uniStop(c, uniEntry(c).f)) rdFocus('[data-a="uall"]'); else rdFocus('#uwarn button'); },
  uheadsopen: () => { RDY.head = true; uniPaint(); },
  uheadsave: () => { const c = uniCase(), b = document.getElementById('uheads'); if (!c || !b) return; const k = uniEntry(c).k, l = [...new Set(b.value.split('\n').map(s => s.trim().slice(0, 90)).filter(Boolean))].slice(0, 20); const o = db.uniHeads && typeof db.uniHeads === 'object' && !Array.isArray(db.uniHeads) ? db.uniHeads : {}; if (l.length) o[k] = l; else delete o[k]; db.uniHeads = o; Object.assign(RDY, { cpd: [], show: [], head: false }); save(); uniPaint(); rdFocus('[data-a="uall"]'); },
  uheadsoff: () => { const c = uniCase(); if (!c) return; if (db.uniHeads && typeof db.uniHeads === 'object') delete db.uniHeads[uniEntry(c).k]; Object.assign(RDY, { cpd: [], show: [], head: false }); save(); uniPaint(); rdFocus('[data-a="uall"]'); }
});
document.addEventListener('change', (e) => {
  const t = e.target, d = t.dataset || {};
  if (t.id === 'ukind') { const c = uniCase(); if (!c || !UNI_K[t.value]) return; uniPut(c, { k: t.value }); Object.assign(RDY, { cpd: [], show: [] }); save(); uniPaint(); rdFocus('#ukind'); }
  if ('prfolder' in d) { act.folderpick(t.value); rdFocus('#pr-show'); }
  if ('prsort' in d) act.casesort(t.value);
});
document.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset || {}; if (!('u' in d)) return; const c = uniCase(); if (!c) return; const en = uniEntry(c), i = +d.u, f = en.f[i]; if (!f) return;
  RDY.cpd = RDY.cpd.filter(n => n !== i); uniPut(c, { k: en.k, f: { ...((c.uni || {}).f || {}), [f.h]: t.value } }); save(); const b = t.parentNode.querySelector('button'); b.hidden = !t.value.trim(); b.innerHTML = ri('copy'); uniStop(c, uniEntry(c).f.filter(g => g.t.trim()));
});
// The main line follows the words until the student writes their own, and so do the tags.
{ const base = saveNote; saveNote = function (ed) { const c = caseAt(ui.curId), had = c && (c.note || rdFilled(c).length); if (c && mineAuto(c)) { const t = noteWalk(ed).text.trim(); if (!had) autoOff(c, 't'); if (t && ed.dataset.note === 'note') { const kd = c.auto; if (autoHas(c, 't')) c.title = rdMain(t) || c.title; const all = autoHas(c, 't') ? t : c.title + '\n' + t; if (kd.includes('k')) { const l = kindsGuess(all).on; c.kind = l[0]; if (l.length > 1) c.also = l.slice(1); else delete c.also; } if (kd.includes('d')) { const p = kindsOf(c).includes('skill') && rdPart(all, c); if (p) c.did = p; else delete c.did; } const m = rdMaybe(all); if (m.length) c.maybe = m; else delete c.maybe; const b = document.getElementById('casetitle'); if (b && autoHas(c, 't')) b.value = c.title; } } return base(ed); }; }
document.addEventListener('input', (e) => { if (e.target.id !== 'casetitle') return; const c = caseAt(ui.curId); if (c) { autoOff(c, 't'); save(); const g = document.getElementById('casetags'); if (g) g.innerHTML = rdTagRow(c); } });
