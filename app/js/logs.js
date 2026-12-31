// Mess · logs.js · What a log is, the draft being written, the mic, targets, and taking the list out. The page itself is ready.js.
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
const LOG_KEY = 'medos.logdraft', OLD_KEY = 'medos.logold';
const LOG0 = () => ({ t: '', kinds: null, moves: {}, on: '', folder: null, did: 'did', sign: false });
let LOGD = (() => { try { const o = JSON.parse(localStorage.getItem(LOG_KEY)); return o && typeof o.t === 'string' ? { ...LOG0(), ...o, moves: o.moves && typeof o.moves === 'object' ? o.moves : {} } : LOG0(); } catch (e) { return LOG0(); } })();
// Words put aside before 31 Dec 2026, when notes began saving themselves. rdLeft (ready.js) turns each into a saved note, once.
const OLD_MIN = 30;
let LOGOLD = (() => { try { const l = JSON.parse(localStorage.getItem(OLD_KEY)); return Array.isArray(l) ? l.filter(o => o && typeof o.t === 'string' && o.t.trim()) : []; } catch (e) { return []; } })();
const oldKeep = () => { try { if (LOGOLD.length) localStorage.setItem(OLD_KEY, JSON.stringify(LOGOLD)); else localStorage.removeItem(OLD_KEY); return true; } catch (e) { return false; } };
const logKeep = () => { LOGD.at = Date.now(); try { if (LOGD.t) localStorage.setItem(LOG_KEY, JSON.stringify(LOGD)); else localStorage.removeItem(LOG_KEY); } catch (e) {} };
// The kinds it counts as: what the student ticked, or everything the words clearly say.
const logKinds = () => { const l = Array.isArray(LOGD.kinds) ? LOGD.kinds.filter(k => Object.prototype.hasOwnProperty.call(KINDS, k)) : []; return l.length ? l : kindsGuess(LOGD.t).on; };
const logFolder = (d = LOGD) => d.folder !== null && (d.folder === '' || db.folders.includes(d.folder)) ? d.folder : db.folders.includes(ui.folder) ? ui.folder : db.folders.includes(db.logFolder) ? db.logFolder : '';
const opts = (l, on) => l.map(([v, t]) => `<option value="${esc(v)}" ${v === on ? 'selected' : ''}>${esc(t)}</option>`).join('');

// The next words, in a row under the text like a phone's own. With no words to offer, it offers the sections that fit what is being written and are still empty. It keeps its height, so nothing jumps.
// Off until it is switched on in You, Make it yours (Sofia, 30 Dec: "optional dont wnat in the way if jut want to write note").
const sugOn = () => db.logSug === true;
function logSug() {
  const b = $('#logt'), at = b ? b.selectionStart : LOGD.t.length, l = MIC || LSUG.hide || !sugOn() || !LSUG.on && !LOGD.t ? [] : logPredict(LOGD.t, b && b.selectionStart !== b.selectionEnd ? -1 : at); LSUG.l = l;
  if (!l.length && sugOn() && !MIC && !LSUG.hide && LOGD.t.trim()) l.push(...logGaps(LOGD.t).slice(0, 3).map(r => ({ show: '+ ' + ROLES[r][1], role: r, say: `Start a new line called “${ROLES[r][1]}”` })));
  return l.map((x, i) => `<button ${x.role ? 'class="lhead" ' : ''}data-a="logput" data-v="${i}" tabindex="-1"${x.say ? ` title="${esc(x.say)}" aria-label="${esc(x.say)}"` : ''}>${esc(x.show)}${!i && x.cut && !LSUG.tab && matchMedia('(hover: hover) and (pointer: fine)').matches ? '<kbd>Tab</kbd>' : ''}</button>`).join('');
}
const LSUG = { l: [], on: false, hide: false, tab: false, gap: -1 };
const sugPaint = () => { const s = $('#logsug'); if (s) { s.innerHTML = logSug(); s.hidden = !!MIC || !s.innerHTML; } };
const logPaint = () => { sugPaint(); const s = $('.lsave'); if (s) s.hidden = !LOGD.t.trim(); if (typeof notePaint === 'function') notePaint(); if (typeof rdPaint === 'function') rdPaint(); if (typeof askDodge === 'function') try { askDodge(); } catch (e) {} };

// ---------- speaking
// The browser's own speech-to-text. Where there is none, or it is blocked, the box is focused and the keyboard's own mic is pointed at.
// Never call SpeechRecognition.available() (can it work without sending the sound away?): it crashes the whole tab in some Chromium builds (23 Dec).
let MIC = null, MIC_SAY = ''; // MIC: the listener that is on (hearStart, practice.js), or null
const micSay = (t) => { MIC_SAY = t; const b = $('.lmic'), n = $('#logsay'); if (n) n.textContent = t; if (b) { b.classList.toggle('on', !!MIC); b.setAttribute('aria-pressed', !!MIC); b.setAttribute('aria-label', MIC ? 'Stop listening' : 'Say it'); } };
const micKeys = (why) => { const t = $('#logt'); if (t) t.focus(); micSay((why ? why + ' ' : '') + (matchMedia('(pointer: coarse)').matches ? 'Tap the mic on your keyboard instead.' : /Win/.test(navigator.userAgent) ? 'Press the Windows key and H to speak instead.' : 'Type it here instead.')); };
// Words can still arrive after a stop, and must not land on top of typing or a saved log: dropped means nothing more is taken.
const micDrop = () => { const m = MIC; MIC = null; if (m) m.drop(); else if (HEAR.now) HEAR.now.drop(); };
// Where spoken words go: the box being written in, or the opened note (its Notes part, or the first part it has).
function micTo() {
  const ed = !$('#logt') && (document.querySelector('.prw.open .noteed[data-note="note"]') || document.querySelector('.prw.open .noteed')), c = ed && db.cases.find(x => x.id === ui.curId);
  if (!c) return { from: LOGD.t.trim(), put: (t) => { LOGD.t = t; logKeep(); const b = $('#logt'); if (b) { b.value = LOGD.t; b.scrollTop = b.scrollHeight; } } };
  const k = ed.dataset.note, from = String(c[k] || '').trim(), was = noteHTML(c, k); return { from, put: (t) => { const e = document.querySelector(`.prw.open .noteed[data-note="${k}"]`); if (!e || ui.curId !== c.id) return; e.innerHTML = was + esc(t.slice(from.length)); saveNote(e); } };
}
function micStart() {
  micDrop(); const to = micTo(), from = to.from; let me = null, over = false;
  me = hearStart({
    live: true, on: () => { if (MIC === me) micSay('Listening…'); }, wait: () => { if (MIC === me) micSay('Nothing yet. Allow the mic if asked, or use the one on your keyboard.'); },
    words: (e) => {
      let t = ''; for (const x of e.results) t += x[0].transcript; t = t.trim(); if (!t) return;
      if (!from) t = t[0].toUpperCase() + t.slice(1); to.put(from ? from + (/[.!?,:]$/.test(from) ? ' ' : ', ') + t : t); logPaint();
    },
    end: (why) => {
      over = true; MIC = null; if (why === 'heard') micSay('Tap the mic to add more.'); else if (why === 'quiet') micSay("Didn't catch that. Tap the mic and try again."); else if (why === 'stopped') micSay('');
      else micKeys({ blocked: 'The microphone is blocked here.', nomic: 'Mess can’t find a microphone.', broken: "The mic isn't answering right now. Tap it to try again, or:" }[why] || ''); logPaint();
    }
  });
  if (over) return; MIC = me; micSay('Starting…'); logPaint();
}

// ---------- the list: filters with counts, targets, taking it out
const inFolder = (sel) => db.cases.filter(c => sel === 'All cases' || (sel === 'Portfolio' ? c.portfolio : sel.startsWith('hl:') ? marksOf(c).some(([k]) => k === sel[3]) : c.folder === sel));
const logShow = (c) => !ui.logK || (ui.logK === 'sign' ? !!c.sign : kindsOf(c).includes(ui.logK));
const goalsOf = (f) => { const g = db.logGoals && Object.prototype.hasOwnProperty.call(db.logGoals, f) ? db.logGoals[f] : null; return g && typeof g === 'object' ? g : {}; };
const goalN = (g, k) => { const n = Number(g[k]); return Number.isInteger(n) && n > 0 && n < 1000 ? n : 0; };
function logFilters(sel) {
  const l = inFolder(sel), fold = db.folders.includes(sel), g = fold ? goalsOf(sel) : {}, n = (k) => l.filter(c => kindsOf(c).includes(k)).length, sign = l.filter(c => c.sign).length;
  const ks = Object.keys(KINDS).filter(k => n(k)); if (ui.logK && ui.logK !== 'sign' && !ks.includes(ui.logK) || ui.logK === 'sign' && !sign) ui.logK = '';
  const got = Object.keys(KINDS).filter(k => goalN(g, k));
  const bars = got.length ? `<ul class="lprog" aria-label="Targets for ${esc(sel)}">${got.map(k => { const t = goalN(g, k), c = n(k); return `<li><span>${KINDS[k][1]}</span><b>${c} of ${t}${c >= t ? ' ✓' : ''}</b><i style="--p:${Math.min(1, c / t)}"></i></li>`; }).join('')}</ul>` : '';
  const goals = fold && ui.logGoals ? `<div class="lgoals"><div class="lsaved"><b>Targets for ${esc(sel)}</b><button class="tlink" data-a="loggoals">Done</button></div><p class="s m">How many you need by the end. Leave a box empty for no target.</p><div class="lgrid">${Object.entries(KINDS).filter(([k]) => k !== 'note').map(([k, [, many]]) => `<label>${many}<input class="f" type="number" inputmode="numeric" min="0" max="999" data-loggoal="${k}" value="${goalN(g, k) || ''}"></label>`).join('')}</div></div>` : '';
  return goals || bars;
}
const logText = (c) => [c.title, [...logLine(c), c.folder].filter(Boolean).join(', '), ...secsOf(c).map(([k, l]) => c[k] ? l + '\n' + c[k] : '')].filter(Boolean).join('\n');
// A cell that starts like a formula would run in a spreadsheet, so it is made plain text.
const cell = (s) => { s = String(s || ''); if (/^[\s]*[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
const logCsv = (l) => '\ufeff' + [['Date', 'Kind', 'What', 'Your part', 'Folder', 'To get signed', 'Details'], ...l.map(c => [isDay(c.on) ? c.on : '', kindsOf(c).map(k => KINDS[k][0]).join(' + '), c.title, kindsOf(c).includes('skill') ? DID[c.did] || '' : '', c.folder, c.sign ? 'Yes' : '', secsOf(c).map(([k, n]) => c[k] ? n + ': ' + c[k] : '').filter(Boolean).join('\n')])].map(r => r.map(cell).join(',')).join('\r\n');
Object.assign(LEAVE, {
  copy: ['Copy', (l) => copyOut(l.map(logText).join('\n\n'), l.length === 1 ? 'Copied 1 log.' : `Copied ${l.length} logs.`)],
  csv: ['Download', (l) => saveFile('mess-placement.csv', logCsv(l))]
});
// Before a list leaves Mess, anything that could say who a patient is gets asked about first (leaveAsk in placement.js).
const logAsk = (how) => { const l = rdShown(); return l.length ? leaveAsk(how, l) : toast('Nothing in this list yet.'); };

// Words go in as if typed, so the keyboard's and the browser's own undo still work.
function logType(put, cut) {
  const b = $('#logt'); if (!b) return; const at = b.selectionStart; b.focus({ preventScroll: true }); b.setSelectionRange(at - cut, at); let ok = false; try { ok = document.execCommand('insertText', false, put); } catch (e) {}
  if (!ok) { b.setRangeText(put, at - cut, at, 'end'); b.dispatchEvent(new Event('input', { bubbles: true })); } b.scrollTop = b.scrollHeight;
}
function logPut(x) { const b = $('#logt'); if (!b) return; logType(x.put + (/\s/.test(b.value[b.selectionStart] || '') ? '' : ' '), x.cut); LSUG.gap = b.selectionStart; }
const logTitle = (t) => { const one = t.split('\n')[0].trim(), s = (one.match(/^.{3,70}?[.!?](?=\s|$)/) || [one])[0].replace(/\.$/, ''); return s.length <= 70 ? s : s.slice(0, 70).replace(/\s+\S*$/, '') + '…'; };
Object.assign(act, {
  logmic: () => { if (MIC && (MIC.live || !MIC.r)) { MIC.stop(); MIC = null; micSay(''); logPaint(); } else micStart(); }, // one that never got going is started again, not switched off
  loggoals: () => { ui.logGoals = !ui.logGoals; render(); },
  // Save, from the quick note page and Home's one line: the same note Placement makes.
  logsave: () => {
    micDrop(); MIC_SAY = ''; const t = LOGD.t.trim(); if (!t) { needText('logt', 'Type or say what you did first'); return; }
    const old = LOGD.id && caseAt(LOGD.id), c = old || rdNew(t, LOGD), was = { ...LOGD }; delete was.id; if (old) rdPut(true); else db.cases.unshift(c); rdSettle(c); ui.logDone = c.id; LSUG.on = false; ui.logK = ''; ui.search = ''; LOGD = LOG0(); logKeep();
    const a = document.activeElement; if (a && a.blur) a.blur(); ui.logUndo = () => { db.cases = db.cases.filter(x => x.id !== c.id); if (db.cards) db.cards = db.cards.filter(k => !(k.from && k.from.id === c.id)); LOGD = was; logKeep(); ui.logDone = null; };
    save(); const box = $('#logt'); if (box) box.value = ''; render(); sayNow('Saved.');
  },
  logput: (v) => { const x = LSUG.l[+v]; if (x && x.role) act.logadd(x.role); else if (x) logPut(x); },
  logadd: (v) => { if (!ROLES[v]) return; const b = $('#logt'); if (!b) return; b.focus(); b.setSelectionRange(b.value.length, b.value.length); micDrop(); logType((b.value.trim() && !/\n\s*$/.test(b.value) ? '\n' : '') + ROLES[v][1] + ': ', 0); },
  logcopy: () => logAsk('copy'), logcsv: () => logAsk('csv'),
  logfine: () => { const f = flagIn(LOGD.t, LOGD.fine); if (!f) return; LOGD.fine = [...(Array.isArray(LOGD.fine) ? LOGD.fine : []), f.it]; logKeep(); logPaint(); const t = $('#logt'); if (t) t.focus({ preventScroll: true }); }
});
['folderpick', 'folderadd'].forEach(k => { const f = act[k]; act[k] = (v) => { ui.logDone = null; ui.logK = ''; ui.logGoals = false; ui.leave = ui.logUndo = null; return f(v); }; });
document.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset || {}; if (!('logt' in d)) return;
  micDrop(); micSay(''); LSUG.on = true; LSUG.hide = false;
  // A full stop straight after a suggested word closes up the space that came with it.
  if (/^[.,;:!?]$/.test(e.data || '') && LSUG.gap === t.selectionStart - 1 && t.value[LSUG.gap - 1] === ' ') t.setRangeText('', LSUG.gap - 1, LSUG.gap, 'preserve'); LSUG.gap = -1;
  if (!MIC) MIC_SAY = ''; LOGD.t = t.value; if (!t.value.trim()) LOGD = { ...LOG0(), ...(LOGD.id ? { id: LOGD.id } : {}), ...(LOGD.tags ? { tags: LOGD.tags } : {}) }; logKeep(); logPaint(); // emptied: still the same note until Done
});
document.addEventListener('change', (e) => {
  const t = e.target, d = t.dataset || {};
  if ('logshow' in d) { ui.logK = t.value; render(); }
  if (d.loggoal) { const f = ui.folder; if (!db.folders.includes(f)) return; const n = Math.max(0, Math.min(999, Math.round(+t.value) || 0)); if (!db.logGoals || typeof db.logGoals !== 'object') db.logGoals = {}; const g = { ...goalsOf(f) }; if (n) g[d.loggoal] = n; else delete g[d.loggoal]; db.logGoals[f] = g; ui.logGoals = true; save(); } // no redraw: it would swallow the tap that left the box
  if (d.logset) { const c = db.cases.find(x => x.id === ui.curId); if (!c) return; if (d.logset === 'folder' && t.value === '\u0001') { ui.prFold = true; render(); const b = $('#prfold'); if (b) b.focus({ preventScroll: true }); return; } if (d.logset === 'kind' || d.logset === 'did') autoOff(c, d.logset[0]); if (d.logset === 'folder') { db.logFolder = t.value; ui.prFold = false; } if (d.logset === 'kind') { let l = kindsOf(c).filter(k => k !== t.value); if (t.checked) l = [...l, t.value]; if (t.value !== 'note') l = l.filter(k => k !== 'note'); if (!l.length) l = ['note']; c.kind = l[0]; if (l.length > 1) c.also = l.slice(1); else delete c.also; } else if (t.type === 'checkbox') { if (t.checked) c[d.logset] = true; else delete c[d.logset]; } else if (d.logset === 'on' && !isDay(t.value)) delete c.on; else c[d.logset] = t.value; if (d.logset === 'on') { save(); const h = $('.prmore summary'); if (h) h.textContent = rdWhen(c); return; } /* a date being typed keeps its place */ if (d.logset === 'kind' && kindsOf(c).includes('skill') && !DID[c.did]) c.did = 'did'; save(); render(); if (d.logset === 'kind') { const b = $(`[data-logset=kind][value=${t.value}]`); if (b) b.focus({ preventScroll: true }); } }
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
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target.id === 'logt') { e.preventDefault(); act[ui.page === 'Note' ? 'notesave' : 'prdone'](); } });
