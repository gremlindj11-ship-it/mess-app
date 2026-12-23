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
  ['skill', /\b(cannulas?|cannulat\w*|venepunctures?|phlebotomy|bloods|blood (gas|cultures?|glucose|sugar)|abgs?|catheters?|catheteri\w*|ecgs?|injections?|sutur\w*|swabs?|urine dip|dipstick|peak flow|ng tubes?|obs|news2?|scrub(bed|bing)|cpr|airways?|fluids|speculum|spirometry)\b/i],
  ['case', /\b(\d{1,3} ?(m|f|yo|y\/o|year[- ]old)|[mf] ?\d{2}|patient|pt|clerk(ed|ing)?|presented|hpc|pmh)\b/i],
  ['went', /\b(clinics?|theatres?|ward rounds?|on[- ]?calls?|teaching|shift|mdt|home visits?|surgery list|lecture|seminar|tutorial)\b/i]];
const kindGuess = (t) => (KIND_WORDS.find(([, re]) => re.test(t)) || ['note'])[0];

const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayBack = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return isoOf(d); };
const isDay = (s) => /^\d{4}-\d\d-\d\d$/.test(s || '') && !isNaN(new Date(s + 'T12:00'));
const dayWord = (s) => !isDay(s) ? '' : s === dayBack(0) ? 'Today' : s === dayBack(1) ? 'Yesterday' : new Date(s + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(s.slice(0, 4) === dayBack(0).slice(0, 4) ? {} : { year: 'numeric' }) });
const logLine = (c) => [c.kind && KINDS[kindOf(c)][0], kindOf(c) === 'skill' && DID[c.did], dayWord(c.on)].filter(Boolean);

// ---------- the box
// What is typed but not saved lives in its own place on this device, so a closed tab loses nothing, and it is never in a backup or a locker.
const LOG_KEY = 'medos.logdraft';
const LOG0 = () => ({ t: '', kind: '', on: '', folder: null, did: 'did', sign: false });
let LOGD = (() => { try { const o = JSON.parse(localStorage.getItem(LOG_KEY)); return o && typeof o.t === 'string' ? { ...LOG0(), ...o } : LOG0(); } catch (e) { return LOG0(); } })();
const logKeep = () => { try { if (LOGD.t) localStorage.setItem(LOG_KEY, JSON.stringify(LOGD)); else localStorage.removeItem(LOG_KEY); } catch (e) {} };
const logKind = () => Object.prototype.hasOwnProperty.call(KINDS, LOGD.kind) ? LOGD.kind : kindGuess(LOGD.t);
const logFolder = () => LOGD.folder !== null && (LOGD.folder === '' || db.folders.includes(LOGD.folder)) ? LOGD.folder : db.folders.includes(ui.folder) ? ui.folder : db.folders.includes(db.logFolder) ? db.logFolder : '';
// Your own short logs from before, to log again with a tap.
const logAgain = () => [...new Set(db.cases.filter(c => (c.kind === 'skill' || c.kind === 'went') && !c.note && c.title.length <= 32).map(c => c.title))].slice(0, 4);
const pickBtn = (a, v, on, t) => `<button class="lchip ${on ? 'on' : ''}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${!!on}">${esc(t)}</button>`;

function logMore() {
  const d = LOGD, k = logKind(), on = isDay(d.on) ? d.on : dayBack(0), other = on !== dayBack(0) && on !== dayBack(1), f = logFolder();
  if (!d.t.trim()) { const l = ui.logDone ? [] : logAgain(); return l.length ? `<div class="qrow"><span class="s m">Again:</span>${l.map(t => `<button class="lchip" data-a="logagain" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''; }
  const warn = flagOf({ title: d.t });
  return `${warn ? `<div class="warn" role="alert">${warn}</div>` : ''}<div class="qrow" role="group" aria-label="What kind">${Object.entries(KINDS).map(([id, [n]]) => pickBtn('logkind', id, id === k, n)).join('')}</div>
  ${k === 'skill' ? `<div class="qrow" role="group" aria-label="Your part">${Object.entries(DID).map(([id, n]) => pickBtn('logdid', id, d.did === id, n)).join('')}</div>` : ''}
  <div class="qrow" role="group" aria-label="When">${pickBtn('logday', '0', on === dayBack(0), 'Today')}${pickBtn('logday', '1', on === dayBack(1), 'Yesterday')}<label class="lchip lday ${other ? 'on' : ''}"><span>${other ? esc(dayWord(on)) : 'Another day'}</span><input type="date" data-logday aria-label="Another day" max="${dayBack(0)}" value="${on}"></label></div>
  <div class="qrow">${db.folders.length ? `<select class="f lfold" data-logfold aria-label="Folder"><option value="">No folder</option>${db.folders.map(x => `<option ${x === f ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>` : ''}${pickBtn('logsign', '', d.sign, 'To get signed')}</div>`;
}
const logPaint = () => { const m = $('#logmore'); if (m) m.innerHTML = logMore(); };

// Straight after Save: what Mess has on what you just saw. Only things that are really there.
function logDone() {
  const c = db.cases.find(x => x.id === ui.logDone); if (!c) return '';
  const tp = caseTags(c), read = tp.filter(topicReady).slice(0, 2), qs = tp.map(n => [n, qsFor(n).length]).filter(x => x[1]).slice(0, 2);
  return `<div class="ldone" role="status"><b>Saved${c.folder ? ' to ' + esc(c.folder) : ''}</b><span class="s m">${esc(c.title)}</span><div class="qrow">${read.map(n => `<button class="btn sm" data-a="topicopen" data-v="${esc(n)}">Read ${esc(n)}</button>`).join('')}${qs.map(([n, k]) => `<button class="btn sm" data-a="logqs" data-v="${esc(n)}">${k} question${k > 1 ? 's' : ''} on ${esc(n)}</button>`).join('')}<button class="btn sm" data-a="logopen" data-v="${esc(c.id)}">Add more to it</button></div></div>`;
}
function logBox() {
  return `<div class="logbox"><div class="lhead"><label for="logt">Log something</label><button class="btn pri lsave" data-a="logsave">Save</button></div><textarea class="f" id="logt" rows="2" data-logt placeholder="Did a cannula on the ward, second go">${esc(LOGD.t)}</textarea><div id="logmore">${logMore()}</div>${LOGD.t.trim() ? '' : logDone()}${LOGD.t.trim() || db.cases.length ? '' : '<p class="s m">Type it, or tap the mic on your keyboard and say it. No names or dates of birth.</p>'}</div>`;
}

// ---------- the list: filters with counts, targets, taking it out
const inFolder = (sel) => db.cases.filter(c => sel === 'All cases' || (sel === 'Portfolio' ? c.portfolio : sel.startsWith('hl:') ? marksOf(c).some(([k]) => k === sel[3]) : c.folder === sel));
const logShow = (c) => !ui.logK || (ui.logK === 'sign' ? !!c.sign : kindOf(c) === ui.logK);
const goalsOf = (f) => { const g = db.logGoals && Object.prototype.hasOwnProperty.call(db.logGoals, f) ? db.logGoals[f] : null; return g && typeof g === 'object' ? g : {}; };
const goalN = (g, k) => { const n = Number(g[k]); return Number.isInteger(n) && n > 0 && n < 1000 ? n : 0; };
function logFilters(sel) {
  const l = inFolder(sel), fold = db.folders.includes(sel), g = fold ? goalsOf(sel) : {}, n = (k) => l.filter(c => kindOf(c) === k).length, sign = l.filter(c => c.sign).length;
  const ks = Object.keys(KINDS).filter(k => n(k) || goalN(g, k)); if (ui.logK && ui.logK !== 'sign' && !ks.includes(ui.logK) || ui.logK === 'sign' && !sign) ui.logK = '';
  const chips = (ks.length > 1 || sign || ks.some(k => goalN(g, k))) ? `<div class="qrow lfilt" role="group" aria-label="Show">${ks.map(k => { const t = goalN(g, k), c = n(k); return pickBtn('logfilt', k, ui.logK === k, `${KINDS[k][1]} ${t ? c + ' of ' + t + (c >= t ? ' ✓' : '') : c}`); }).join('')}${sign ? pickBtn('logfilt', 'sign', ui.logK === 'sign', 'To get signed ' + sign) : ''}</div>` : '';
  const goals = fold ? `<details class="dd ddinline lgoals" ${ui.logGoals ? 'open' : ''}><summary class="tlink s">Targets for ${esc(sel)} ▾</summary><p class="s m">How many you need by the end. Leave a box empty for no target.</p><div class="lgrid">${Object.entries(KINDS).filter(([k]) => k !== 'note').map(([k, [, many]]) => `<label>${many}<input class="f" type="number" inputmode="numeric" min="0" max="999" data-loggoal="${k}" value="${goalN(g, k) || ''}"></label>`).join('')}</div></details>` : '';
  return chips + goals;
}
const logMenu = () => db.cases.length ? pMenu('this list', [{ t: 'Copy this list', s: 'Everything showing, ready to paste', a: 'logcopy' }, { t: 'Download as a spreadsheet', s: 'One row each, for your own records', a: 'logcsv' }]) : '';
const logListed = () => { const q = ui.search.toLowerCase(); return q ? db.cases.filter(c => caseText(c).toLowerCase().includes(q) || (c.folder || '').toLowerCase().includes(q)) : inFolder(ui.folder || 'All cases').filter(logShow); };
const logText = (c) => [c.title, [...logLine(c), c.folder].filter(Boolean).join(', '), ...secsOf(c).map(([k, l]) => c[k] ? l + '\n' + c[k] : '')].filter(Boolean).join('\n');
// A cell that starts like a formula would run in a spreadsheet, so it is made plain text.
const cell = (s) => { s = String(s || ''); if (/^[\s]*[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
const logCsv = (l) => '\ufeff' + [['Date', 'Kind', 'What', 'Your part', 'Folder', 'To get signed', 'Details'], ...l.map(c => [isDay(c.on) ? c.on : '', KINDS[kindOf(c)][0], c.title, kindOf(c) === 'skill' ? DID[c.did] || '' : '', c.folder, c.sign ? 'Yes' : '', secsOf(c).map(([k, n]) => c[k] ? n + ': ' + c[k] : '').filter(Boolean).join('\n')])].map(r => r.map(cell).join(',')).join('\r\n');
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
  const k = kindOf(c);
  return `<div class="logmeta"><select class="f lfold" data-logset="kind" aria-label="Kind">${Object.entries(KINDS).map(([id, [n]]) => `<option value="${id}" ${id === k ? 'selected' : ''}>${n}</option>`).join('')}</select><input class="f lfold" type="date" data-logset="on" aria-label="Date" value="${isDay(c.on) ? c.on : ''}">${k === 'skill' ? `<select class="f lfold" data-logset="did" aria-label="Your part">${Object.entries(DID).map(([id, n]) => `<option value="${id}" ${id === c.did ? 'selected' : ''}>${n}</option>`).join('')}</select>` : ''}${pickBtn('logsigned', '', c.sign, 'To get signed')}</div>`;
}

const logTitle = (t) => { const one = t.split('\n')[0].trim(), s = (one.match(/^.{3,70}?[.!?](?=\s|$)/) || [one])[0].replace(/\.$/, ''); return s.length <= 70 ? s : s.slice(0, 70).replace(/\s+\S*$/, '') + '…'; };
Object.assign(act, {
  logkind: (v) => { LOGD.kind = v; logKeep(); logPaint(); },
  logdid: (v) => { LOGD.did = v; logKeep(); logPaint(); },
  logday: (v) => { LOGD.on = v === '0' ? '' : dayBack(+v); logKeep(); logPaint(); },
  logsign: () => { LOGD.sign = !LOGD.sign; logKeep(); logPaint(); },
  logagain: (v) => { const was = db.cases.find(c => c.kind && c.title === v); LOGD = { ...LOG0(), t: v, kind: was ? was.kind : '', did: was && DID[was.did] ? was.did : 'did' }; logKeep(); render(); const b = $('.lsave'); if (b) b.focus({ preventScroll: true }); },
  logsave: () => {
    const t = LOGD.t.trim(); if (!t) { needText('logt', 'Type or say what you did first'); return; }
    const k = logKind(), title = logTitle(t), f = logFolder(), id = 'c' + Date.now();
    const c = { id, kind: k, title, folder: f, on: isDay(LOGD.on) ? LOGD.on : dayBack(0), ...(title === t.replace(/\.$/, '') ? {} : { note: t }), ...(k === 'skill' ? { did: LOGD.did } : {}), ...(LOGD.sign ? { sign: true } : {}), ...(ui.folder === 'Portfolio' ? { portfolio: true } : {}) };
    const was = { ...LOGD }; db.cases.unshift(c); db.logFolder = f; ui.logDone = id; ui.logK = ''; ui.search = ''; LOGD = LOG0(); logKeep();
    const a = document.activeElement; if (a && a.blur) a.blur(); save(); const box = $('#logt'); if (box) box.value = ''; render();
    undoToast('Saved', () => { db.cases = db.cases.filter(x => x.id !== id); LOGD = was; logKeep(); ui.logDone = null; });
  },
  logqs: (v) => { ui.topic = v; act.topicqs(0); },
  logopen: (v) => { ui.logWarn = null; ui.logDone = null; act.casepick(v); window.scrollTo(0, 0); },
  logfilt: (v) => { ui.logK = ui.logK === v ? '' : v; render(); },
  logsigned: () => { const c = db.cases.find(x => x.id === ui.curId); if (!c) return; c.sign = !c.sign; save(); render(); },
  logcopy: () => logAsk('copy'), logcsv: () => logAsk('csv'),
  loggo: () => { const w = ui.logWarn; ui.logWarn = null; render(); if (w) logOut(w.how); },
  logstop: () => { ui.logWarn = null; render(); }
});
['folderpick', 'folderadd'].forEach(k => { const f = act[k]; act[k] = (v) => { ui.logDone = null; ui.logK = ''; ui.logGoals = false; ui.logWarn = null; return f(v); }; });
document.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset || {}; if (!('logt' in d)) return;
  const was = !!LOGD.t.trim(); LOGD.t = t.value; if (!t.value.trim()) LOGD = LOG0(); logKeep();
  if (!was && t.value.trim()) document.querySelectorAll('.ldone').forEach(x => x.remove()); logPaint();
});
document.addEventListener('change', (e) => {
  const t = e.target, d = t.dataset || {};
  if ('logday' in d) { LOGD.on = isDay(t.value) && t.value <= dayBack(0) ? t.value : ''; logKeep(); logPaint(); }
  if ('logfold' in d) { LOGD.folder = t.value; logKeep(); }
  if (d.loggoal) { const f = ui.folder; if (!db.folders.includes(f)) return; const n = Math.max(0, Math.min(999, Math.round(+t.value) || 0)); if (!db.logGoals || typeof db.logGoals !== 'object') db.logGoals = {}; const g = { ...goalsOf(f) }; if (n) g[d.loggoal] = n; else delete g[d.loggoal]; db.logGoals[f] = g; ui.logGoals = true; save(); render(); }
  if (d.logset) { const c = db.cases.find(x => x.id === ui.curId); if (!c) return; if (d.logset === 'on' && !isDay(t.value)) delete c.on; else c[d.logset] = t.value; if (d.logset === 'kind' && t.value === 'skill' && !DID[c.did]) c.did = 'did'; save(); render(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target.id === 'logt') { e.preventDefault(); act.logsave(); } });
