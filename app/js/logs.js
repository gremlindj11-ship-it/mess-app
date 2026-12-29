// Mess · logs.js · Quick logging on Placement: one box you type or talk into, and Save.
// Loaded the first time Placement opens (logLoad in placement.js), with js/logs.css.
// A log is a case in db.cases with a few extra fields, so folders, search, tags, topics and backups all work on it:
//   kind (KINDS below; none = an older case), on ('2026-12-23'), did (skills: watched/helped/did), sign (true = still to get signed), note.
// Research and decisions: knowledge/claude/placement-teardown.md. Mess is the quick notebook; the uni's portfolio stays the official record.

const KINDS = { case: ['Case', 'Cases'], skill: ['Skill', 'Skills'], went: ['Went to', 'Went to'], assess: ['Assessment', 'Assessments'], reflect: ['Reflection', 'Reflections'], note: ['Note', 'Notes'] };
const DID = { watched: 'Watched', helped: 'Helped', did: 'Did it' };
const kindOf = (c) => Object.prototype.hasOwnProperty.call(KINDS, c.kind) ? c.kind : 'case';
// What kind of log the words sound like. Only a first pick: the student sees it lit up and can tap another.
const KIND_WORDS = [
  ['assess', /\b(cbds?|mini[- ]?cex|dops|osler|supervisor meeting|sign(ed)?[- ]?off)\b/i],
  ['reflect', /\b(reflect(ion|ing|ed)?|i felt|next time i|i learn(ed|t))\b/i],
  ['skill', /\b(cannulas?|cannulat\w*|venepunctures?|phlebotomy|bloods|blood (gas|cultures?|glucose|sugar)|abgs?|catheters?|catheteri\w*|ecgs?|injections?|sutur\w*|swabs?|urine dip|dipstick|peak flow|ng tubes?|obs|news2?|scrub(bed|bing)|cpr|airways?|fluids|speculum|spirometry|ophthalmoscop\w*|fundoscop\w*|otoscop\w*|manual handling|moving and handling|inhaler teaching|dressings?|stitch(es|ed|ing)|local an(ae|e)sthetic)\b/i],
  ['case', /\b(\d{1,3} ?(m|f|yo|y\/o|year[- ]old)|[mf] ?\d{2}|patient|pt|clerk(ed|ing)?|presented|hpc|pmh)\b/i],
  ['went', /\b(clinics?|theatres?|ward rounds?|on[- ]?calls?|teaching|shift|mdt|home visits?|surgery list|lecture|seminar|tutorial)\b/i]];
const kindGuess = (t) => (KIND_WORDS.find(([, re]) => re.test(t)) || ['note'])[0];

const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayBack = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return isoOf(d); };
const isDay = (s) => /^\d{4}-\d\d-\d\d$/.test(s || '') && !isNaN(new Date(s + 'T12:00'));
const dayWord = (s) => !isDay(s) ? '' : s === dayBack(0) ? 'Today' : s === dayBack(1) ? 'Yesterday' : new Date(s + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(s.slice(0, 4) === dayBack(0).slice(0, 4) ? {} : { year: 'numeric' }) });
// A log can count as more than one kind (Sofia, 23 Dec: "adding more in than less so you are never wrong"): kind is the main one, also the rest.
const kindsOf = (c) => [...new Set([kindOf(c), ...(Array.isArray(c.also) ? c.also.filter(k => Object.prototype.hasOwnProperty.call(KINDS, k)) : [])])];
const logLine = (c) => [c.kind && kindsOf(c).map(k => KINDS[k][0]).join(' + '), kindsOf(c).includes('skill') && DID[c.did], dayWord(c.on)].filter(Boolean);

// ---------- the box
// What is typed but not saved lives in its own place on this device, so a closed tab loses nothing, and it is never in a backup or a locker.
const LOG_KEY = 'medos.logdraft';
const LOG0 = () => ({ t: '', kinds: null, moves: {}, on: '', folder: null, did: 'did', sign: false });
let LOGD = (() => { try { const o = JSON.parse(localStorage.getItem(LOG_KEY)); return o && typeof o.t === 'string' ? { ...LOG0(), ...o, moves: o.moves && typeof o.moves === 'object' ? o.moves : {} } : LOG0(); } catch (e) { return LOG0(); } })();
const logKeep = () => { try { if (LOGD.t) localStorage.setItem(LOG_KEY, JSON.stringify(LOGD)); else localStorage.removeItem(LOG_KEY); } catch (e) {} };
// The kinds it counts as: what the student ticked, or everything the words clearly say.
const logKinds = () => { const l = Array.isArray(LOGD.kinds) ? LOGD.kinds.filter(k => Object.prototype.hasOwnProperty.call(KINDS, k)) : []; return l.length ? l : kindsGuess(LOGD.t).on; };
const logFolder = () => LOGD.folder !== null && (LOGD.folder === '' || db.folders.includes(LOGD.folder)) ? LOGD.folder : db.folders.includes(ui.folder) ? ui.folder : db.folders.includes(db.logFolder) ? db.logFolder : '';
// Your own short logs from before, to log again with a tap.
const logAgain = () => [...new Set(db.cases.filter(c => (c.kind === 'skill' || c.kind === 'went') && !c.also && !c.note && !LOG_SECS.some(([k]) => c[k]) && c.title.length <= 32).map(c => c.title))].slice(0, 4);
const opts = (l, on) => l.map(([v, t]) => `<option value="${esc(v)}" ${v === on ? 'selected' : ''}>${esc(t)}</option>`).join('');

// One line says what Mess took from the words. The choices stay shut until that line is tapped (Sofia, 23 Dec: five rows of pills "looks messy").
function logMore() {
  const mic = MIC ? `<p class="s m lsend">Your browser may send the sound off to turn it into words, so no names or dates of birth.</p>` : '';
  const d = LOGD, ks = logKinds(), on = isDay(d.on) ? d.on : dayBack(0), day = on === dayBack(0) ? '0' : on === dayBack(1) ? '1' : 'x', f = logFolder();
  if (!d.t.trim()) { const l = ui.logDone || MIC ? [] : logAgain(); return l.length ? `<p class="lagain s m">Again: ${l.map(t => `<button class="tlink" data-a="logagain" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</p>` : mic; }
  const warn = flagOf({ title: d.t }), row = (n, x) => `<label class="lopt"><span>${n}</span>${x}</label>`, sel = (key, l, v) => `<select class="f" data-logpick="${key}">${opts(l, v)}</select>`;
  return `${mic}${warn ? `<div class="warn" role="alert">${warn}</div>` : ''}<button class="lsum" data-a="logopts" aria-expanded="${!!ui.logOpts}"><span>${esc([ks.map(k => KINDS[k][0]).join(' + '), ks.includes('skill') && DID[d.did], dayWord(on), f, d.sign && 'To get signed'].filter(Boolean).join(' · '))}</span><b>${ui.logOpts ? 'Done' : 'Change'}</b></button>
  ${ui.logOpts ? `<div class="lopts"><fieldset class="lkinds"><legend>Counts as</legend>${Object.entries(KINDS).map(([id, [n]]) => `<label><input type="checkbox" data-logkind="${id}" ${ks.includes(id) ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>${ks.includes('skill') ? row('Your part', sel('did', Object.entries(DID), d.did)) : ''}${row('When', sel('day', [['0', 'Today'], ['1', 'Yesterday'], ['x', day === 'x' ? dayWord(on) : 'Another day']], ui.logCal ? 'x' : day))}${day === 'x' || ui.logCal ? row('Date', `<input class="f" type="date" data-logday max="${dayBack(0)}" value="${on}">`) : ''}${db.folders.length ? row('Folder', sel('folder', [['', 'No folder'], ...db.folders.map(x => [x, x])], f)) : ''}<label class="lopt ltick"><input type="checkbox" data-logpick="sign" ${d.sign ? 'checked' : ''}><span>Still to get signed</span></label></div>` : ''}${ui.logOpts ? '' : logSections(ks)}`;
}
// What Mess heard, sorted as you go. Each heading is a menu, so a sentence in the wrong place moves with one tap. 
function logSections(ks) {
  const rows = logRows(logBits(LOGD.t, LOGD.moves)), sorted = rows.some(r => r.role) && (rows.length > 1 || LOGD.t.length > 70), may = Array.isArray(LOGD.kinds) ? [] : kindsGuess(LOGD.t).maybe.slice(0, 2), link = (a, v, t, say) => `<button class="tlink" data-a="${a}" data-v="${v}" aria-label="${esc(say)}">${esc(t)}</button>`;
  return `${may.length ? `<p class="lagain s m">Also count it as: ${may.map(k => link('logalso', k, KINDS[k][0], 'Also count it as ' + KINDS[k][0])).join('')}</p>` : ''}${sorted ? `<div class="lsecs">${rows.map((r, i) => `<div class="lsec"><select data-logmove="${i}" aria-label="Section for: ${esc(r.t.slice(0, 40))}">${opts([...Object.entries(ROLES).map(([k, x]) => [k, x[0]]), ['', 'Notes']], r.role)}</select><p>${esc(r.t)}</p></div>`).join('')}</div>` : ''}`;
}
// The next words, in a row under the text like a phone's own. With no words to offer, it offers the sections that fit what is being written and are still empty. It keeps its height, so nothing jumps.
function logSug() {
  const b = $('#logt'), at = b ? b.selectionStart : LOGD.t.length, l = MIC || LSUG.hide || !LSUG.on && !LOGD.t ? [] : logPredict(LOGD.t, b && b.selectionStart !== b.selectionEnd ? -1 : at); LSUG.l = l;
  if (!l.length && !MIC && !LSUG.hide && LOGD.t.trim()) l.push(...logGaps(LOGD.t).slice(0, 3).map(r => ({ show: ROLES[r][1] + ':', role: r })));
  return l.map((x, i) => `<button ${x.role ? 'class="lhead" ' : ''}data-a="logput" data-v="${i}" tabindex="-1">${esc(x.show)}${!i && x.cut && !LSUG.tab && matchMedia('(hover: hover) and (pointer: fine)').matches ? '<kbd>Tab</kbd>' : ''}</button>`).join('');
}
const LSUG = { l: [], on: false, hide: false, tab: false, gap: -1 };
const sugPaint = () => { const s = $('#logsug'); if (s) { s.innerHTML = logSug(); s.hidden = !!MIC || !LSUG.on && !LOGD.t; } const h = $('#loghint'); if (h) h.hidden = !!LOGD.t.trim(); };
const logPaint = () => { sugPaint(); const m = $('#logmore'); if (m) m.innerHTML = logMore(); const s = $('.lsave'); if (s) s.hidden = !LOGD.t.trim(); if (typeof notePaint === 'function') notePaint(); if (typeof askDodge === 'function') try { askDodge(); } catch (e) {} };

// ---------- speaking
// The browser's own speech-to-text. Where there is none, or it is blocked, the box is focused and the keyboard's own mic is pointed at.
// Never call SpeechRecognition.available() (can it work without sending the sound away?): it crashes the whole tab in some Chromium builds (23 Dec).
let MIC = null, MIC_SAY = '', MIC_LAST = null; // MIC_LAST: words can still arrive after a stop, and must not land on top of typing or a saved log
const micMaker = () => window.SpeechRecognition || window.webkitSpeechRecognition;
const micSay = (t) => { MIC_SAY = t; const b = $('.lmic'), n = $('#logsay'); if (n) n.textContent = t; if (b) { b.classList.toggle('on', !!MIC); b.setAttribute('aria-pressed', !!MIC); b.setAttribute('aria-label', MIC ? 'Stop listening' : 'Say it'); } };
const micKeys = (why) => { const t = $('#logt'); if (t) t.focus(); micSay((why ? why + ' ' : '') + (matchMedia('(pointer: coarse)').matches ? 'Tap the mic on your keyboard instead.' : /Win/.test(navigator.userAgent) ? 'Press the Windows key and H to speak instead.' : 'Type it here instead.')); };
function micStop() { const m = MIC; if (!m) return; MIC = null; clearTimeout(m.wait); try { m.r.stop(); } catch (e) {} }
const micDrop = () => { micStop(); if (MIC_LAST) MIC_LAST.over = true; MIC_LAST = null; };
function micStart() {
  if (MIC_LAST) MIC_LAST.over = true;
  const S = micMaker(); if (!S) return micKeys('');
  let r; try { r = new S(); } catch (e) { return micKeys(''); }
  const me = { r, from: LOGD.t.trim(), heard: false }; r.lang = 'en-GB'; r.interimResults = true;
  const end = (say, keys) => { clearTimeout(me.wait); if (MIC === me) MIC = null; if (me.over) return; me.over = true; if (keys) micKeys(say); else micSay(say); logPaint(); };
  r.onstart = () => { clearTimeout(me.wait); if (MIC === me) micSay('Listening…'); };
  r.onresult = (e) => {
    if (me.over) return; if (ui.page !== 'Placement' && ui.page !== 'Note') return micDrop(); let t = ''; for (const x of e.results) t += x[0].transcript; t = t.trim(); if (!t) return; me.heard = true;
    if (!me.from) t = t[0].toUpperCase() + t.slice(1); LOGD.t = me.from ? me.from + (/[.!?,]$/.test(me.from) ? ' ' : ', ') + t : t; logKeep(); ui.logDone = null; document.querySelectorAll('.ldone').forEach(x => x.remove());
    const b = $('#logt'); if (b) { b.value = LOGD.t; b.scrollTop = b.scrollHeight; } logPaint();
  };
  r.onerror = (e) => { if (e.error === 'no-speech') end("Didn't catch that. Tap the mic and try again."); else if (e.error === 'aborted') end(''); else if (e.error === 'not-allowed' || e.error === 'service-not-allowed') end('The microphone is blocked here.', true); else end("Speaking isn't working here right now.", true); };
  r.onend = () => end(me.heard ? 'Tap the mic to add more.' : me.quit ? '' : MIC === me ? "Didn't catch that. Tap the mic and try again." : '');
  me.wait = setTimeout(() => { if (MIC === me) micSay('Nothing yet. Allow the mic if asked, or use the one on your keyboard.'); }, 5000);
  MIC = MIC_LAST = me; try { r.start(); } catch (e) { return end('', true); }
  micSay('Starting…'); logPaint();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) micStop(); });

// Straight after Save: what Mess has on what you just saved. Only things that are really there.
function logDone() {
  const c = db.cases.find(x => x.id === ui.logDone); if (!c) return '';
  const tp = caseTags(c), read = tp.filter(topicReady).slice(0, 1), qs = tp.map(n => [n, qsFor(n).length]).filter(x => x[1]).slice(0, 1), row = (a, v, t) => `<button class="lnext" data-a="${a}" data-v="${esc(v)}">${esc(t)}<span aria-hidden="true">›</span></button>`;
  return `<div class="ldone" role="status"><div class="lsaved"><b>Saved${c.folder ? ' to ' + esc(c.folder) : ''}</b>${typeof ui.logUndo === 'function' ? '<button class="tlink" data-a="logundo">Undo</button>' : ''}</div>${read.map(n => row('topicopen', n, 'Read ' + n)).join('')}${qs.map(([n, k]) => row('logqs', n, `${k} question${k > 1 ? 's' : ''} on ${n}`)).join('')}${typeof noteOffer === 'function' ? noteOffer() : ''}</div>`;
}
function logBox() {
  const has = !!LOGD.t.trim();
  return `<div class="logbox"><div class="lbox"><textarea id="logt" rows="2" data-logt aria-label="What did you do?" placeholder="What did you do? Type it or say it.">${esc(LOGD.t)}</textarea><div id="logsug" role="group" aria-label="Suggested words" ${LSUG.on || has ? '' : 'hidden'}>${logSug()}</div><div class="ltools"><button class="lmic ${MIC ? 'on' : ''}" data-a="logmic" aria-label="${MIC ? 'Stop listening' : 'Say it'}" aria-pressed="${!!MIC}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><span id="logsay" class="s m" role="status">${esc(MIC_SAY)}</span><button class="lqn" data-a="go" data-v="Note" title="A blank page to write on"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/></svg>Quick note</button><button class="btn pri lsave" data-a="logsave" ${has ? '' : 'hidden'}>Save</button></div></div><div id="logmore">${logMore()}</div>${has ? '' : logDone()}${db.cases.length ? '' : `<p class="s m" id="loghint" ${has ? 'hidden' : ''}>Like “cannula on the ward, second go”. No names or dates of birth.</p>`}</div>`;
}

// ---------- the list: filters with counts, targets, taking it out
const inFolder = (sel) => db.cases.filter(c => sel === 'All cases' || (sel === 'Portfolio' ? c.portfolio : sel.startsWith('hl:') ? marksOf(c).some(([k]) => k === sel[3]) : c.folder === sel));
const logShow = (c) => !ui.logK || (ui.logK === 'sign' ? !!c.sign : kindsOf(c).includes(ui.logK));
const goalsOf = (f) => { const g = db.logGoals && Object.prototype.hasOwnProperty.call(db.logGoals, f) ? db.logGoals[f] : null; return g && typeof g === 'object' ? g : {}; };
const goalN = (g, k) => { const n = Number(g[k]); return Number.isInteger(n) && n > 0 && n < 1000 ? n : 0; };
function logFilters(sel) {
  const l = inFolder(sel), fold = db.folders.includes(sel), g = fold ? goalsOf(sel) : {}, n = (k) => l.filter(c => kindsOf(c).includes(k)).length, sign = l.filter(c => c.sign).length;
  const ks = Object.keys(KINDS).filter(k => n(k)); if (ui.logK && ui.logK !== 'sign' && !ks.includes(ui.logK) || ui.logK === 'sign' && !sign) ui.logK = '';
  const got = Object.keys(KINDS).filter(k => goalN(g, k)), all = `${l.length} ${l.length === 1 ? 'log' : 'logs'}`;
  ui.logHead = ui.logK ? `<b>${esc(ui.logK === 'sign' ? 'To get signed' : KINDS[ui.logK][1])}</b><button class="tlink" data-a="logfilt" data-v="${ui.logK}">Show all</button>` : `<b>${all}</b>${sign ? `<button class="tlink" data-a="logfilt" data-v="sign">${sign} to get signed</button>` : ''}${sel === 'All cases' ? lookLink() : ''}`;
  ui.logKinds = ks.length > 1 ? `<label class="lopt"><span class="s m">Show</span><select class="f" data-logshow><option value="">Everything</option>${opts(ks.map(k => [k, `${KINDS[k][1]} (${n(k)})`]), ui.logK)}</select></label>` : '';
  const bars = got.length ? `<ul class="lprog" aria-label="Targets for ${esc(sel)}">${got.map(k => { const t = goalN(g, k), c = n(k); return `<li><span>${KINDS[k][1]}</span><b>${c} of ${t}${c >= t ? ' ✓' : ''}</b><i style="--p:${Math.min(1, c / t)}"></i></li>`; }).join('')}</ul>` : '';
  const goals = fold && ui.logGoals ? `<div class="lgoals"><div class="lsaved"><b>Targets for ${esc(sel)}</b><button class="tlink" data-a="loggoals">Done</button></div><p class="s m">How many you need by the end. Leave a box empty for no target.</p><div class="lgrid">${Object.entries(KINDS).filter(([k]) => k !== 'note').map(([k, [, many]]) => `<label>${many}<input class="f" type="number" inputmode="numeric" min="0" max="999" data-loggoal="${k}" value="${goalN(g, k) || ''}"></label>`).join('')}</div></div>` : '';
  return goals || bars;
}
const logMenu = () => { const fold = db.folders.includes(ui.folder), any = db.cases.length; return pMenu('this list', [{ t: 'Write up a full case', s: 'History, examination and plan, your own layout', a: 'casenew' }, fold && { t: 'Targets', s: 'How many you need in this folder', a: 'loggoals' }, any && { t: 'Copy this list', s: 'Everything showing, ready to paste', a: 'logcopy' }, any && { t: 'Download as a spreadsheet', s: 'One row each, for your own records', a: 'logcsv' }]); };
const logListed = () => { const q = ui.search.toLowerCase(); return q ? db.cases.filter(c => caseText(c).toLowerCase().includes(q) || (c.folder || '').toLowerCase().includes(q)) : inFolder(ui.folder || 'All cases').filter(logShow); };
const logText = (c) => [c.title, [...logLine(c), c.folder].filter(Boolean).join(', '), ...secsOf(c).map(([k, l]) => c[k] ? l + '\n' + c[k] : '')].filter(Boolean).join('\n');
// A cell that starts like a formula would run in a spreadsheet, so it is made plain text.
const cell = (s) => { s = String(s || ''); if (/^[\s]*[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
const logCsv = (l) => '\ufeff' + [['Date', 'Kind', 'What', 'Your part', 'Folder', 'To get signed', 'Details'], ...l.map(c => [isDay(c.on) ? c.on : '', kindsOf(c).map(k => KINDS[k][0]).join(' + '), c.title, kindsOf(c).includes('skill') ? DID[c.did] || '' : '', c.folder, c.sign ? 'Yes' : '', secsOf(c).map(([k, n]) => c[k] ? n + ': ' + c[k] : '').filter(Boolean).join('\n')])].map(r => r.map(cell).join(',')).join('\r\n');
async function logOut(how) {
  const l = logListed(); if (!l.length) return toast('Nothing in this list yet.');
  if (how === 'csv') return saveFile('mess-placement.csv', logCsv(l));
  try { await navigator.clipboard.writeText(l.map(logText).join('\n\n')); toast(l.length === 1 ? 'Copied 1 log.' : `Copied ${l.length} logs.`); } catch (e) { toast("Couldn't copy here."); }
}
// Before a list leaves Mess, anything that looks like it names a patient is shown first.
function logAsk(how) { const bad = logListed().filter(c => flagOf(c)); if (!bad.length) return logOut(how); ui.logWarn = { how, ids: bad.map(c => c.id) }; render(); }
function logWarn() {
  const w = ui.logWarn; if (!w) return ''; const l = w.ids.map(id => db.cases.find(c => c.id === id)).filter(c => c && flagOf(c)); if (!l.length) { ui.logWarn = null; return ''; }
  return `<div class="warn lwarn" role="alert"><p>${l.length === 1 ? 'One of these looks' : l.length + ' of these look'} like it could identify a patient. Check before it leaves Mess.</p><div class="qrow">${l.slice(0, 3).map(c => `<button class="btn sm" data-a="logopen" data-v="${esc(c.id)}">Open ${esc(c.title.slice(0, 24))}</button>`).join('')}<button class="btn sm" data-a="loggo">${w.how === 'csv' ? 'Download' : 'Copy'} anyway</button><button class="btn sm" data-a="logstop">Cancel</button></div></div>`;
}

// The strip on an open log: what kind, when, your part, and whether it still needs signing.
function logMeta(c) {
  const on = kindsOf(c);
  return `<div class="logmeta"><details class="dd ddinline lkdd" ${ui.logKO ? 'open' : ''}><summary class="tlink">${on.map(k => KINDS[k][0]).join(' + ')} ▾</summary><fieldset class="lkinds"><legend>Counts as</legend>${Object.entries(KINDS).map(([id, [n]]) => `<label><input type="checkbox" data-logset="kind" value="${id}" ${on.includes(id) ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset></details><input class="f lfold" type="date" data-logset="on" aria-label="Date" value="${isDay(c.on) ? c.on : ''}">${on.includes('skill') ? `<select class="f lfold" data-logset="did" aria-label="Your part">${Object.entries(DID).map(([id, n]) => `<option value="${id}" ${id === c.did ? 'selected' : ''}>${n}</option>`).join('')}</select>` : ''}<label class="lopt"><input type="checkbox" data-logset="sign" ${c.sign ? 'checked' : ''}><span>Still to get signed</span></label></div>`;
}

// Words go in as if typed, so the keyboard's and the browser's own undo still work.
function logType(put, cut) {
  const b = $('#logt'); if (!b) return; const at = b.selectionStart; b.focus({ preventScroll: true }); b.setSelectionRange(at - cut, at); let ok = false; try { ok = document.execCommand('insertText', false, put); } catch (e) {}
  if (!ok) { b.setRangeText(put, at - cut, at, 'end'); b.dispatchEvent(new Event('input', { bubbles: true })); } b.scrollTop = b.scrollHeight;
}
function logPut(x) { const b = $('#logt'); if (!b) return; logType(x.put + (/\s/.test(b.value[b.selectionStart] || '') ? '' : ' '), x.cut); LSUG.gap = b.selectionStart; }
const logTitle = (t) => { const one = t.split('\n')[0].trim(), s = (one.match(/^.{3,70}?[.!?](?=\s|$)/) || [one])[0].replace(/\.$/, ''); return s.length <= 70 ? s : s.slice(0, 70).replace(/\s+\S*$/, '') + '…'; };
Object.assign(act, {
  logopts: () => { ui.logOpts = !ui.logOpts; ui.logCal = false; logPaint(); const b = $('.lsum'); if (b) b.focus({ preventScroll: true }); },
  logmic: () => { if (MIC) { MIC.quit = true; micStop(); micSay(''); } else micStart(); },
  logundo: () => { const f = ui.logUndo; ui.logUndo = null; if (typeof f === 'function') { f(); save(); render(); toast('Undone'); } },
  loggoals: () => { ui.logGoals = !ui.logGoals; render(); },
  logagain: (v) => { const was = db.cases.find(c => c.kind && c.title === v); LOGD = { ...LOG0(), t: v, kinds: was ? [was.kind] : null, did: was && DID[was.did] ? was.did : 'did' }; logKeep(); render(); const b = $('.lsave'); if (b) b.focus({ preventScroll: true }); },
  logsave: () => {
    micDrop(); MIC_SAY = ''; const t = LOGD.t.trim(); if (!t) { needText('logt', 'Type or say what you did first'); return; }
    const ks = logKinds(), k = ks[0], title = logTitle(t), f = logFolder(), id = 'c' + Date.now(), secs = logSort(t, LOGD.moves, title);
    const c = { id, kind: k, ...(ks.length > 1 ? { also: ks.slice(1) } : {}), title, folder: f, on: isDay(LOGD.on) ? LOGD.on : dayBack(0), ...(title === t.replace(/\.$/, '') ? (secs && secs.s_look ? { s_look: secs.s_look } : {}) /* one short line is all title, but something to look up must still reach Home */ : secs || { note: t }), ...(ks.includes('skill') ? { did: LOGD.did } : {}), ...(LOGD.sign ? { sign: true } : {}), ...(ui.folder === 'Portfolio' ? { portfolio: true } : {}) };
    const was = { ...LOGD }; db.cases.unshift(c); db.logFolder = f; ui.logDone = id; ui.logOpts = ui.logCal = false; LSUG.on = false; ui.logK = ''; ui.search = ''; LOGD = LOG0(); logKeep();
    const a = document.activeElement; if (a && a.blur) a.blur(); ui.logUndo = () => { db.cases = db.cases.filter(x => x.id !== id); if (db.cards) db.cards = db.cards.filter(k => !(k.from && k.from.id === id)); LOGD = was; logKeep(); ui.logDone = null; };
    save(); const box = $('#logt'); if (box) box.value = ''; render();
  },
  logput: (v) => { const x = LSUG.l[+v]; if (x && x.role) act.logadd(x.role); else if (x) logPut(x); },
  logadd: (v) => { if (!ROLES[v]) return; const b = $('#logt'); if (!b) return; b.focus(); b.setSelectionRange(b.value.length, b.value.length); micDrop(); logType((b.value.trim() && !/\n\s*$/.test(b.value) ? '\n' : '') + ROLES[v][1] + ': ', 0); },
  logalso: (v) => { LOGD.kinds = [...logKinds().filter(k => k !== 'note'), v]; logKeep(); logPaint(); const b = $('.lsum'); if (b) b.focus({ preventScroll: true }); },
  logqs: (v) => { ui.topic = v; act.topicqs(0); },
  logopen: (v) => { ui.logWarn = null; ui.logDone = null; act.casepick(v); window.scrollTo(0, 0); },
  logfilt: (v) => { ui.logK = ui.logK === v ? '' : v; render(); },
  logcopy: () => logAsk('copy'), logcsv: () => logAsk('csv'),
  loggo: () => { const w = ui.logWarn; ui.logWarn = null; render(); if (w) logOut(w.how); },
  logstop: () => { ui.logWarn = null; render(); }
});
['folderpick', 'folderadd'].forEach(k => { const f = act[k]; act[k] = (v) => { ui.logDone = null; ui.logKO = false; ui.logK = ''; ui.logGoals = false; ui.logWarn = ui.logUndo = null; return f(v); }; });
document.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset || {}; if (!('logt' in d)) return;
  micDrop(); micSay(''); LSUG.on = true; LSUG.hide = false;
  // A full stop straight after a suggested word closes up the space that came with it.
  if (/^[.,;:!?]$/.test(e.data || '') && LSUG.gap === t.selectionStart - 1 && t.value[LSUG.gap - 1] === ' ') t.setRangeText('', LSUG.gap - 1, LSUG.gap, 'preserve'); LSUG.gap = -1;
  const was = !!LOGD.t.trim(); LOGD.t = t.value; if (!t.value.trim()) LOGD = LOG0(); logKeep();
  if (!was && t.value.trim()) document.querySelectorAll('.ldone').forEach(x => x.remove()); logPaint();
});
document.addEventListener('change', (e) => {
  const t = e.target, d = t.dataset || {};
  if ('logday' in d) { LOGD.on = isDay(t.value) && t.value <= dayBack(0) ? t.value : ''; ui.logCal = false; logKeep(); logPaint(); }
  if ('logshow' in d) { ui.logK = t.value; render(); }
  if (d.logkind) { let l = logKinds().filter(k => k !== d.logkind); if (t.checked) l = [...l, d.logkind]; if (d.logkind !== 'note') l = l.filter(k => k !== 'note'); LOGD.kinds = l.length ? l : ['note']; logKeep(); logPaint(); const b = $(`[data-logkind="${d.logkind}"]`); if (b) b.focus({ preventScroll: true }); }
  if ('logmove' in d) { const r = logRows(logBits(LOGD.t, LOGD.moves))[+d.logmove]; if (r) { r.keys.forEach(k => { LOGD.moves[k] = t.value; }); logKeep(); logPaint(); const b = $(`[data-logmove="${d.logmove}"]`); if (b) b.focus({ preventScroll: true }); } }
  if (d.logpick) {
    const v = t.value, k = d.logpick; ui.logCal = k === 'day' && v === 'x';
    if (k === 'day') { if (v !== 'x') LOGD.on = v === '1' ? dayBack(1) : ''; } else LOGD[k] = k === 'sign' ? t.checked : v;
    logKeep(); logPaint(); const back = $(ui.logCal ? '[data-logday]' : `[data-logpick="${k}"]`); if (back) back.focus({ preventScroll: true });
  }
  if (d.loggoal) { const f = ui.folder; if (!db.folders.includes(f)) return; const n = Math.max(0, Math.min(999, Math.round(+t.value) || 0)); if (!db.logGoals || typeof db.logGoals !== 'object') db.logGoals = {}; const g = { ...goalsOf(f) }; if (n) g[d.loggoal] = n; else delete g[d.loggoal]; db.logGoals[f] = g; ui.logGoals = true; save(); render(); }
  if (d.logset) { const c = db.cases.find(x => x.id === ui.curId); if (!c) return; if (d.logset === 'kind') { let l = kindsOf(c).filter(k => k !== t.value); if (t.checked) l = [...l, t.value]; if (t.value !== 'note') l = l.filter(k => k !== 'note'); if (!l.length) l = ['note']; c.kind = l[0]; if (l.length > 1) c.also = l.slice(1); else delete c.also; ui.logKO = true; } else if (d.logset === 'sign') c.sign = t.checked; else if (d.logset === 'on' && !isDay(t.value)) delete c.on; else c[d.logset] = t.value; if (d.logset === 'kind' && kindsOf(c).includes('skill') && !DID[c.did]) c.did = 'did'; save(); render(); if (d.logset === 'kind') { const b = $(`[data-logset=kind][value=${t.value}]`); if (b) b.focus({ preventScroll: true }); } }
});
// The row follows the cursor, a tap on it keeps the keyboard up, Tab finishes the word being typed, and Escape puts the row away (then Tab moves on as usual).
document.addEventListener('focusin', (e) => { if (e.target.id === 'logt' && !LSUG.on) { LSUG.on = true; sugPaint(); } });
document.addEventListener('selectionchange', () => { const b = $('#logt'); if (b && document.activeElement === b && LSUG.on && LSUG.at !== b.selectionStart) { LSUG.at = b.selectionStart; sugPaint(); } });
document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('#logsug')) e.preventDefault(); });
document.addEventListener('keydown', (e) => {
  if (e.target.id !== 'logt' || e.isComposing) return;
  if (e.key === 'Escape' && LSUG.l.length) { LSUG.hide = true; sugPaint(); }
  if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && LSUG.l[0] && LSUG.l[0].cut && !LSUG.hide) { e.preventDefault(); LSUG.tab = true; logPut(LSUG.l[0]); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target.id === 'logt') { e.preventDefault(); act[ui.page === 'Note' ? 'notesave' : 'logsave'](); } });
