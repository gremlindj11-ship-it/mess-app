// Mess · store.js · Saving and loading: the student’s data, sample data, decks kept on the device.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- actions
// Every button in Mess runs an action by name (data-a). Each file adds its own with Object.assign(act, {...}).
const act = {};
// Mess: no build step, no server. All data stays in this browser.
const REAL_KEY = 'mso.v1', SAMPLE_KEY = 'mso.sample.v1', SECRET = 'mso.key';
let SAMPLE = false;
 try { SAMPLE = localStorage.getItem('mso.sample') === '1'; } catch (e) {}
let KEY = SAMPLE ? SAMPLE_KEY : REAL_KEY;
const FRESH = () => ({
  v: 1, setupDone: false, pet: { on: false, kind: null, fits: 1 }, toured: false, theme: 'clean', profile: { year: '', uni: '', curriculum: '' }, examDate: '',
  tasks: [], day: [], scores: [], other: [], history: [], missed: [],
  folders: [], cases: [], layout: LAYOUTS.clerking.sections, memory: [], reports: [],
  pins: {}, opens: {}, cStyle: 'Kind', instructions: '', ai: 'none',
  todayOn: { plan: true, day: true }, customColour: '', customHi: '', railPlain: false, pages: { Practice: true, Gaps: true, Placement: true, Links: true, Tools: true }, sections: { OSCE: null, Exam: null, Games: null } // null: tucked away. A new student's Practice starts with Questions and Flashcards (js/ways.js)
});
let db = FRESH();
// 15 Dec 2026 (code-health 20a): saved data that cannot be read used to be dropped without a word, and the next save()
// wrote the fresh start over it. Now the unreadable text is kept beside it (KEY + '.damaged') and Me offers it as a
// file. Only the first damaged copy is kept, so a second bad start cannot replace it with something worse.
function damagedKeep(raw) { try { if (!localStorage.getItem(KEY + '.damaged')) localStorage.setItem(KEY + '.damaged', raw); } catch (e) { } }
// Saved work carries the number of its shape (v). A change that old saves can't just be merged into adds a step to MOVES and
// adds one to v above: MOVES[1] takes a version 1 save to version 2, and so on. A save from before 21 Dec 2026 has no number and counts as 1.
const MOVES = {};
function upToDate(o, now = FRESH().v) { let v = Number.isInteger(o.v) && o.v > 0 ? o.v : 1; for (; v < now; v++) if (MOVES[v]) o = MOVES[v](o) || o; return { ...o, v: Math.max(v, now) }; }
// Two of each buddy's three outfits are found (pets.js) since 30 Dec 2026. A save from before that with a buddy in it keeps them all; `fits` says it was looked at.
const petFits = (p) => !p || typeof p !== 'object' || Array.isArray(p) || p.fits ? p : { ...p, fits: 1, ...(p.kind ? { hats: [...new Set([...(Array.isArray(p.hats) ? p.hats : []), 'own2', 'own3'])] } : {}) };
// Cards from an Anki deck (ankicards.js) are saved short, because a real deck has thousands and this store is small: what can be worked out is left out, and
// the ten scheduling numbers go in a row. Here, not in ankicards.js, because Mess reads and writes a save before that file has loaded.
const akN = (n) => Number.isFinite(+n) ? +(+n).toFixed(4) : 0, akD = (d) => d ? +new Date(d) || 0 : 0;
function akThin() {
  const { f, b, ak, dk, id, src, topic, due, fs, r0, added, ...rest } = this, o = { ak }; if (id !== 'a:' + ak) o.id = id; if (dk) o.dk = dk; if (src !== 'Anki') o.src = src; if (topic) o.topic = topic;
  if (fs) { o.x = [akD(fs.due), akN(fs.stability), akN(fs.difficulty), akN(fs.elapsed_days), akN(fs.scheduled_days), akN(fs.reps), akN(fs.lapses), akN(fs.learning_steps), akN(fs.state), akD(fs.last_review)]; if ((r0 || 0) !== o.x[5]) o.r0 = r0 || 0; if (due !== o.x[0]) o.due = due; } else if (due) o.due = due;
  return { ...o, ...rest };
}
const akHook = (c) => Object.defineProperty(c, 'toJSON', { value: akThin, enumerable: false, configurable: true });
function akWide(c) {
  if (!c || typeof c !== 'object' || typeof c.ak !== 'string') return c; const { x, ...o } = c, d = (n) => new Date(Number.isFinite(n) ? Math.min(8e15, Math.max(0, n)) : 0).toISOString(); if (!o.id) o.id = 'a:' + o.ak; if (!o.src) o.src = 'Anki'; if (!o.topic) o.topic = '';
  if (Array.isArray(x)) { o.fs = { due: d(x[0]), stability: +x[1] || .5, difficulty: +x[2] || 5, elapsed_days: +x[3] || 0, scheduled_days: +x[4] || 0, reps: +x[5] || 0, lapses: +x[6] || 0, learning_steps: +x[7] || 0, state: +x[8] || 0, ...(x[9] ? { last_review: d(x[9]) } : {}) }; if (!('r0' in o)) o.r0 = o.fs.reps; if (!('due' in o)) o.due = +x[0] || 0; }
  if (!('due' in o)) o.due = 0; return akHook(o);
}
const akWideAll = (l) => Array.isArray(l) && l.some(c => c && c.ak) ? l.map(akWide) : l;
const allWays = (o) => ({ ...o, ...(Array.isArray(o.cards) ? { cards: akWideAll(o.cards) } : {}), ...(o.pet ? { pet: petFits(o.pet) } : {}), sections: o.sections && typeof o.sections === 'object' && !Array.isArray(o.sections) ? o.sections : {} }); // a save with no list of its own had every way to practise on
const damagedGet = () => { try { return localStorage.getItem(KEY + '.damaged') || ''; } catch (e) { return ''; } };
{ let raw = ''; try { raw = localStorage.getItem(KEY) || ''; } catch (e) { }
  if (raw) { try { const o = JSON.parse(raw); if (o && typeof o === 'object' && !Array.isArray(o)) db = { ...db, ...allWays(upToDate(o)) }; else damagedKeep(raw); } catch (e) { damagedKeep(raw); } } tabSeen(raw); }
// Sample data saved before 28 Nov carried built-in clinical flashcards with no checked source; drop them.
if (SAMPLE && Array.isArray(db.cards)) db.cards = db.cards.filter(c => !(c && /^(ks\d+|ka[12]|ke1)$/.test(c.id)));
// The reference ranges box was removed on 30 Nov (it came from a revision site); forget it if it was left open.
if (Array.isArray(db.wins)) db.wins = db.wins.filter(w => !(w && w.id === 'ranges'));
syncMyTopics(db.myTopics);
const ui = { page: 'Today' /* someone new too: their Home opens with the tips in its boxes (tips.js) */, step: 0, mode: 'Questions', calc: 'Basic', basic: { disp: '0', acc: null, op: null, fresh: true },
  askOpen: false, askLog: [], report: false, curId: null, open: {}, folderOpen: {}, search: '', filter: 'All',
  o: { stage: 'mode', who: 'solo', st: null, log: [], talk: false }, q: { stage: 'start', topic: 'All', kind: 'All', i: 0, pick: null, score: 0, extra: [] },
  note: '', teach: {} };
// A save that fails puts a bar on every page until one works (saveBar in parts.js), not a line that vanishes. SAVE_BAD: '' | 'full' | 'off'
// ('off': the browser keeps nothing at all, as some private windows do).
let SAVE_BAD = '';
const storeOff = () => { try { if (localStorage.length) return false; localStorage.setItem('mso.try', '1'); localStorage.removeItem('mso.try'); return false; } catch (e) { return true; } };
const save = () => {
  let ok = true;
  try { tabWrite(); } catch (e) { try { localStorage.removeItem(KEY + '.before'); tabWrite(); } catch (e2) { ok = false; } }
  if (typeof omSoon === 'function') omSoon();
  const was = SAVE_BAD; SAVE_BAD = ok ? '' : storeOff() ? 'off' : 'full'; if (SAVE_BAD !== was && typeof saveBar === 'function') saveBar(was);
};
const getKey = () => { try { return localStorage.getItem(SECRET + '.' + db.ai) || (db.ai === 'groq' || db.ai === 'claude' ? localStorage.getItem(SECRET) : '') || ''; } catch (e) { return ''; } };
function exportMine() { const cards = (db.cards || []).filter(c => c.topic && TOPICS.has(c.topic) && (c.src === c.topic || c.src === 'AI')).map(c => ({ f: c.f, b: c.b, topic: c.topic })), qs = (db.myQs || []).filter(q => !q.src).map(({ kind, topic, stem, opts, a, why, tp }) => ({ kind, topic, stem, opts, a, why, tp })); return { app: 'mess-additions', version: 1, myTopics: db.myTopics || [], myQs: qs, cards }; }
function importMine(o) { if (!o || o.app !== 'mess-additions') throw new Error('bad'); const S = (x) => typeof x === 'string', L = (x) => Array.isArray(x) ? x.filter(S) : []; let nt = 0, nn = 0, nq = 0, nc = 0; db.myTopics = db.myTopics || []; db.myNotes = db.myNotes || {}; db.myQs = db.myQs || []; L0(o.myTopics).forEach(t => { if (t && S(t.name) && t.name.trim() && !TOPICS.has(t.name)) { db.myTopics.push({ name: t.name.trim(), kind: t.kind === 'd' ? 'd' : 'c', area: S(t.area) ? t.area : '', al: L(t.al), rel: L(t.rel), drugs: L(t.drugs) }); syncMyTopics(db.myTopics); nt++; } }); Object.entries(o.myNotes && typeof o.myNotes === 'object' ? o.myNotes : {}).forEach(([n, m]) => { if (!TOPICS.has(n) || !m || typeof m !== 'object') return; Object.entries(m).forEach(([i, pts]) => { const l = L(pts); if (l.length && /^\d+$/.test(i) && !(db.myNotes[n] || {})[i]) { (db.myNotes[n] = db.myNotes[n] || {})[i] = l; nn++; } }); }); L0(o.myQs).forEach(q => { const opts = q ? L(q.opts).slice(0, 5) : []; if (q && S(q.stem) && opts.length >= 2 && Number.isInteger(q.a) && q.a >= 0 && q.a < opts.length && !allQs().some(x => x.stem === q.stem)) { db.myQs.push({ id: 'q' + Date.now() + db.myQs.length, kind: 'SBA', topic: S(q.topic) ? q.topic : '', stem: q.stem, opts, a: q.a, why: S(q.why) ? q.why : '', tp: S(q.tp) ? q.tp : '' }); nq++; } }); if (o.myDiagrams && typeof o.myDiagrams === 'object') { db.myDiagrams = db.myDiagrams || {}; Object.entries(o.myDiagrams).forEach(([n, m]) => { if (TOPICS.has(n) && m && typeof m === 'object' && !db.myDiagrams[n]) db.myDiagrams[n] = m; }); } L0(o.cards).forEach(c => { if (c && S(c.f) && S(c.b) && addCard(c.f, c.b, S(c.topic) ? c.topic : '', S(c.topic) ? c.topic : '')) nc++; }); save(); const pl = (k, w) => k + ' ' + w + (k === 1 ? '' : 's'); return `Added ${pl(nt, 'topic')}, ${pl(nn, 'note section')}, ${pl(nq, 'question')}, ${pl(nc, 'card')}.`; }
// Every request gets a limit, so a dead connection ends in a plain message, never a spinner: fetch(url, { ...inTime(15) }).
const inTime = (sec) => { if (typeof AbortController !== 'function') return {}; const c = new AbortController(); setTimeout(() => c.abort(), sec * 1000); return { signal: c.signal }; };
const L0 = (x) => Array.isArray(x) ? x : [];
const LIB = { cards: [] };
// Delete everything Mess keeps in this browser: the main save and the sample one, the copies kept for Undo, AI keys,
// the library and links, and what's in IndexedDB (imported decks, the Anki match). The website's "stop counting my
// visits" choice is kept. The store is emptied first (that works even while other connections are open), then the
// database is deleted, then the page reloads so nothing old stays in memory (the ? panel's Undo, chats, the Anki match).
async function wipeAll() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith('mess-review')) localStorage.removeItem(k); } catch (e) {} // a reviewer's private link and anything unsent (review.js)
  try { if (localStorage.getItem('mess-locker')) { localStorage.removeItem('mess-locker'); fetch('/api/locker/out', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}', keepalive: true, ...inTime(15) }).catch(() => {}); } } catch (e) {} // first, so an emptied device can never be saved over the student's locker
  try { for (const k of Object.keys(localStorage)) if (/^(mso|medos)\./.test(k)) localStorage.removeItem(k); } catch (e) {}
  try { sessionStorage.clear(); } catch (e) {}
  db = FRESH(); LIB.cards = []; SAMPLE = false; KEY = REAL_KEY; ui.undo = null; // nothing old can be saved back while it finishes
  // Other open Mess tabs reload too (boot.js listens), so none of them writes its old copy back.
  try { localStorage.setItem('mess-wipe', String(Date.now())); localStorage.removeItem('mess-wipe'); } catch (e) {}
  let cleared = false, deleted = false;
  try { const d = await idb(); cleared = await new Promise(ok => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').clear(); t.oncomplete = () => ok(true); t.onerror = t.onabort = () => ok(false); }); d.close(); } catch (e) {}
  await new Promise(ok => { try { const r = indexedDB.deleteDatabase('mess'); r.onsuccess = () => { deleted = true; ok(); }; r.onerror = ok; r.onblocked = () => setTimeout(ok, 1500); } catch (e) { ok(); } setTimeout(ok, 3000); });
  return cleared || deleted; // false: the decks and Anki match saved in this browser may still be there
}
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('mess', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); ok(r.result); }; r.onerror = () => no(r.error); });
// Drawings in notes (notedraw.js) sit in the same store under 'sk:' and an id. A backup takes every one the work points to, each as plain text.
async function skAll() { const all = JSON.stringify(db), out = {}; if (!all.includes('"sketch"')) return null; try { const d = await idb(), s = d.transaction('kv').objectStore('kv'), G = (q) => new Promise((ok, no) => { q.onsuccess = () => ok(q.result); q.onerror = no; }), R = IDBKeyRange.bound('sk:', 'sk;'), [k, v] = await Promise.all([G(s.getAllKeys(R)), G(s.getAll(R))]); d.close(); k.forEach((x, i) => { if (all.includes(x.slice(3))) out[x.slice(3)] = JSON.stringify(v[i]); }); } catch (e) {} return Object.keys(out).length ? out : null; }
// The decks, the same way: a card another tab brought in since this one last looked stays, one it cleared goes.
const libK = (c) => c.f + '\u0001' + c.b; let LIB_WAS = new Set();
async function libSave() { try { const d = await idb(), s = d.transaction('kv', 'readwrite').objectStore('kv'), q = s.get('lib'); await new Promise((ok, no) => { q.onsuccess = () => { const there = L0(q.result), T = new Set(there.map(libK)), mine = new Set(LIB.cards.map(libK)); LIB.cards = [...LIB.cards.filter(c => T.has(libK(c)) || !LIB_WAS.has(libK(c))), ...there.filter(c => !mine.has(libK(c)) && !LIB_WAS.has(libK(c)))]; const w = s.put(LIB.cards, 'lib'); w.onsuccess = () => { LIB_WAS = new Set(LIB.cards.map(libK)); ok(); }; w.onerror = no; }; q.onerror = no; }); } catch (e) {} }
async function libLoad() { try { const d = await idb(), q = d.transaction('kv').objectStore('kv').get('lib'); q.onsuccess = () => { if (Array.isArray(q.result)) { LIB.cards = q.result; LIB_WAS = new Set(LIB.cards.map(libK)); render(); } }; } catch (e) {} }
function sampleDB() {
  const d = Object.assign(FRESH(), { startDone: true, openedTopic: true, sections: {} }), now = new Date(), day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10), k = todayKey(), has = (n) => TOPICS.has(n);
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const plan = [['Cardiovascular', ['Atrial fibrillation', 'Heart failure', 'Acute coronary syndrome', 'Hypertension'], .74], ['Respiratory', ['Asthma', 'COPD', 'Pneumonia', 'Pulmonary embolism'], .63], ['Neurosciences', ['Stroke', 'Epilepsy', 'Migraine'], .52], ['Renal and urology', ['Acute kidney injury', 'Hyperkalaemia'], .81], ['Gastrointestinal (GI)', ['Upper GI bleed', 'Inflammatory bowel disease', 'Appendicitis'], .68], ['Endocrine, diabetes and metabolic', ['Diabetic ketoacidosis', 'Hyperthyroidism'], .77], ['Mental health', ['Depression'], .85], ['Acute and emergency', ['Sepsis'], .7]];
  const hist = []; for (let i = 0; i < 210; i++) { const [area, ts, acc] = plan[Math.floor(rnd() * plan.length)], t = ts.filter(has)[Math.floor(rnd() * ts.filter(has).length)]; if (!t) continue; hist.push({ d: day(Math.floor(rnd() * 45)), ok: rnd() < acc, topic: area, ts: [t] }); }
  hist.sort((a, b) => a.d < b.d ? -1 : 1);
  const exam = new Date(Date.now() + 70 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  // No built-in clinical flashcards: sample cards had no checked source (Sofia, 28 Nov). Starter cards may only ever
  // be agreed statements with their source; until then the sample has none of its own.
  Object.assign(d, {
    setupDone: true, profile: { name: 'Alex', year: 'Final year', uni: 'University of Manchester', curriculum: 'UKMLA (UK)' }, examDate: exam,
    history: hist, scores: [['Cardiovascular', 72], ['Respiratory', 61], ['Neurosciences', 54], ['Renal and urology', 80], ['Gastrointestinal (GI)', 67], ['Endocrine, diabetes and metabolic', 76], ['Mental health', 84], ['Acute and emergency', 69]],
    missed: ['A 72-year-old with sudden right arm weakness and slurred speech, onset 2 hours ago. CT shows no bleed. What next?...', 'A 24-year-old with asthma: PEF 45% of best, can complete sentences, SpO₂ 95%. How severe is this?...', 'A 58-year-old on ramipril and spironolactone has K⁺ 6.8 with peaked T waves. What first?...'],
    tasks: [{ t: 'Practise Neurosciences', sub: 'Your lowest score: 54%', go: 'Practice/Questions', done: false }, { t: 'Write up the AF case from Tuesday', done: false }, { t: '20 respiratory questions', go: 'Practice/Questions', done: false }, { t: 'Book GP sign-off', done: true }],
    day: [{ start: 540, end: 720, label: 'Ward round', date: k, fromCal: true }, { start: 780, end: 810, label: 'Asthma questions', date: k }, { start: 900, end: 1020, label: 'Teaching: chest X-rays', date: k, fromCal: true }, { start: 1050, end: 1080, label: 'Flashcards', date: k }, { start: 1110, end: 1170, label: 'OSCE practice with Sam', date: k, fromCal: true }],
    cards: [],
    folders: ['Cardiology', 'Respiratory', 'GP'],
    cases: [{ id: 'cs1', folder: 'Cardiology', title: '78M, palpitations', hx: 'Two days of palpitations and breathlessness on exertion. Background of hypertension. On ramipril.', ex: 'Irregularly irregular pulse, rate 130. ECG shows atrial fibrillation. Bloods normal, TSH normal.', concerns: 'Worried about having a stroke like his brother.', qs: 'Why apixaban over warfarin for him?' }, { id: 'cs2', folder: 'Respiratory', title: '24F, acute asthma', hx: 'Worsening wheeze over 2 days after a cold. Uses salbutamol 6 times a day.', ex: 'PEF 45% of best, speaking in sentences, SpO₂ 95%. Wheeze throughout.', concerns: 'Missing exams.', qs: 'When would you give magnesium?' }, { id: 'cs3', folder: 'GP', title: '55M, new type 2 diabetes', hx: 'HbA1c 58 on routine bloods. Tired, thirsty.', ex: 'BMI 31. BP 148/92.', concerns: 'Does he need insulin?', qs: 'Metformin first, then what?' }],
    memory: [{ text: 'CURB-65: Confusion, Urea over 7, Resp rate 30 or more, BP under 90 systolic or 60 diastolic, age 65 or over', name: '', folder: 'Mnemonics and teaching points' }, { text: 'Hyperkalaemia: protect the heart, shift it, get it out', name: '', folder: 'Mnemonics and teaching points' }],
    lectures: [{ id: 'ls1', title: 'Cardiology lecture 3: arrhythmias', name: 'cardiology-lecture-3.pdf', date: new Date(Date.now() - 6 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), summary: ['How to spot AF, flutter and heart block on an ECG', 'Rate control versus rhythm control', 'Who needs anticoagulation'], topics: ['Atrial fibrillation', 'Atrial flutter', 'Heart failure'].filter(has) }],
    todayOn: { fix: true, plan: true, day: true, calendar: true, email: true, exam: true, lowest: true, cards: true, station: true, missed: true, lastcase: true, reminders: true }, dayUsed: true,
    // A few of everything, so every part of Mess shows something: mistakes logged from elsewhere (with causes),
    // a guess made before reading, AI-made cards (one checked), the student's own note and topic, prescribing scores.
    missLog: [['Gave high-flow oxygen in a COPD exacerbation', 'Controlled oxygen, target 88–92%', 'COPD', 'familiar', 1], ['Picked salbutamol nebs alone for life-threatening asthma', 'Add IV magnesium and get senior help', 'Asthma', 'two', 3], ['Misread: the question asked for the next investigation, not treatment', 'CT head first', 'Stroke', 'misread', 6]].filter(m => has(m[2])).map(([text, right, n, reason, ago], i) => ({ id: 'ms' + i, d: new Date(Date.now() - ago * 864e5).toISOString(), text, right, from: 'q', n, k: -1, alts: [], pts: [], reason, card: '' })),
    predict: { COPD: { pick: 1, d: day(2) } },
    ownNotes: { 'Atrial fibrillation': [{ id: 'sn1', at: Date.now() - 864e5, t: 'From the ward round: ask about thyroid and alcohol first.' }] },
    myTopics: [{ name: 'Long COVID', kind: 'c', area: 'Respiratory', al: ['post-COVID syndrome'], rel: ['Pulmonary embolism'], drugs: [] }],
    rxLog: [{ d: day(5), kind: 'Prescribe', got: 3, of: 4 }, { d: day(3), kind: 'Review', got: 4, of: 4 }, { d: day(1), kind: 'Calculate', got: 2, of: 3 }],
    ankiStats: Object.fromEntries([['Stroke', 48, 31], ['Epilepsy', 36, 22], ['Pulmonary embolism', 40, 19], ['Atrial fibrillation', 62, 17], ['Diabetic ketoacidosis', 30, 14], ['Asthma', 55, 9], ['Heart failure', 44, 8]].filter(([n]) => has(n)).map(([n, c, l]) => [n, { cards: c, lapses: l }]))
  });
  return d;
}
function sampleOn() { try { localStorage.setItem('mso.sample', '1'); } catch (e) {} SAMPLE = true; KEY = SAMPLE_KEY; db = sampleDB(); syncMyTopics(db.myTopics); save(); theme(); ui.page = 'Today'; window.scrollTo(0, 0); render(); }
function sampleOff() { try { localStorage.removeItem('mso.sample'); localStorage.removeItem(SAMPLE_KEY); } catch (e) {} SAMPLE = false; KEY = REAL_KEY; db = FRESH(); try { const raw = localStorage.getItem(KEY); tabSeen(raw); if (raw) db = { ...db, ...allWays(upToDate(JSON.parse(raw))) }; } catch (e) {} if (Array.isArray(db.wins)) db.wins = db.wins.filter(w => !(w && w.id === 'ranges')); syncMyTopics(db.myTopics); theme(); ui.page = db.setupDone ? 'Today' : 'intro'; window.scrollTo(0, 0); render(); }
