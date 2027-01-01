// Mess · uses.js · Weekly counts: which parts of Mess get used and roughly how long for, so Sofia knows what to work on (29 Dec 2026).
// Off until the student says yes, and nothing is even noted down before that. Then, once a finished week is over, one message goes to
// worker/count.js: the kind of device, a band for how many days Mess was opened, and for each part of Mess a band for the time. No name,
// no device number, no topic, nothing typed. The words of the message are shown in plain English before and after saying yes.
// Kept on this device in db.use = { on, w: { Monday: { d: days opened, last: the latest of them, p: { part: minutes } } } }.
// Never asked, noted or sent: in the sample, inside Claude, or when the browser asks sites not to track (Global Privacy Control).
// Loaded just after Mess opens (boot.js). Asked once, on Home (keepNudge, today.js); switched in You, by the backup.
const USE_PARTS = ['Home', 'Learn', 'Questions', 'Flashcards', 'Timed paper', 'OSCE', 'Prescribing', 'Consultant', 'Games', 'Scores', 'Placement', 'Toolbox', 'You', 'Ask Mess'];
const USE_TIME = ['under 5 minutes', '5 to 30 minutes', 'half an hour to 2 hours', 'over 2 hours'], USE_DAYS = ['1 day', '2 or 3 days', '4 days or more'];
const useBand = (m) => m < 5 ? 0 : m < 30 ? 1 : m < 120 ? 2 : 3, useDays = (n) => n < 2 ? 0 : n < 4 ? 1 : 2;
const useWeek = (d = new Date()) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const useNoTrack = () => navigator.globalPrivacyControl === true, useCan = () => !SAMPLE && !inClaude() && /^https?:$/.test(location.protocol);
// What is saved, with anything odd left out (it may come from an old or altered backup).
function useNow() {
  const o = db.use && typeof db.use === 'object' && !Array.isArray(db.use) ? db.use : {}, w = {};
  if (o.on === true && o.w && typeof o.w === 'object') for (const k of Object.keys(o.w)) { const x = o.w[k]; if (!/^\d{4}-\d\d-\d\d$/.test(k) || !x || typeof x !== 'object') continue; const p = {}; for (const n of USE_PARTS) { const m = x.p && typeof x.p === 'object' ? x.p[n] : 0; if (Number.isFinite(m) && m > 0) p[n] = Math.min(m, 10080); } w[k] = { d: Number.isInteger(x.d) ? Math.max(1, Math.min(x.d, 7)) : 1, last: /^\d{4}-\d\d-\d{3}$/.test(x.last) ? x.last : '', p }; }
  return { on: o.on === true ? true : o.on === false ? false : null, w };
}
const useOn = () => useCan() && !useNoTrack() && useNow().on === true;
const useKind = () => { const m = Math.min(screen.width, screen.height); return !matchMedia('(pointer: coarse)').matches ? 'computer' : m < 600 ? 'phone' : 'tablet'; };
// Where the student is, as one of USE_PARTS.
function useAt() {
  if (ui.askOpen) return 'Ask Mess'; if (ui.tbx) return 'Toolbox';
  if (ui.page === 'Practice') return { Questions: 'Questions', Flashcards: 'Flashcards', Exam: 'Timed paper', OSCE: 'OSCE', Prescribing: 'Prescribing', Consultant: 'Consultant', 'On call': 'Games', Pharmacy: 'Games', Bedside: 'Games' }[ui.mode] || 'Questions';
  return { Today: 'Home', Topics: 'Learn', Games: 'Games', Gaps: 'Scores', Placement: 'Placement', Look: 'Placement', Points: 'Questions', Links: 'Toolbox', Tools: 'Toolbox', Profile: 'You' }[ui.page] || '';
}
const useMsg = (w) => ({ use: 1, on: useKind(), days: useDays(w.d), parts: Object.fromEntries(USE_PARTS.filter(n => w.p[n] >= .5).map(n => [n, useBand(w.p[n])])) });
// ---------- noting time: a quarter of a minute at a time, only while Mess is on screen and was touched in the last three minutes
let USE_LAST = Date.now(), USE_OWE = 0;
for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, () => { USE_LAST = Date.now(); }, { capture: true, passive: true });
function useTick(min = .25) {
  if (document.hidden || Date.now() - USE_LAST > 18e4 || !useOn()) return; const part = useAt(); if (!part) return;
  const o = useNow(), k = useWeek(), t = new Date(), day = useWeek(t) + t.getDay(), w = o.w[k] = o.w[k] || { d: 0, last: '', p: {} }; if (w.last !== day) { w.d = Math.min(7, w.d + 1); w.last = day; } w.p[part] = Math.round(((w.p[part] || 0) + min) * 100) / 100; db.use = o;
  if (++USE_OWE >= 4) { USE_OWE = 0; save(); }
}
setInterval(useTick, 15000);
addEventListener('visibilitychange', () => { if (document.hidden) { if (USE_OWE) { USE_OWE = 0; save(); } } else useSend(); });
// ---------- sending: each finished week once. Older than two weeks is thrown away, and so is one the server says is wrong.
let USE_BUSY = false;
async function useSend() {
  if (USE_BUSY || !useOn() || navigator.onLine === false) return; const now = useWeek(), old = useWeek(new Date(Date.now() - 14 * 864e5)); USE_BUSY = true;
  try { for (const k of Object.keys(useNow().w).filter(k => k !== now).sort()) {
    const drop = () => { const o = useNow(); delete o.w[k]; db.use = o; save(); }, m = useMsg(useNow().w[k]); if (k < old || k > now || !Object.keys(m.parts).length) { drop(); continue; }
    const r = await fetch('/api/count', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(m), ...inTime(15) }); if (r.ok || r.status === 400) drop(); else break;
    if (!useOn()) break;
  } } catch (e) { } USE_BUSY = false;
}
// ---------- what the student sees
function useSee() {
  const o = useNow(), ks = Object.keys(o.w).sort(), w = o.w[ks[ks.length - 1]], eg = !w || !Object.keys(useMsg(w).parts).length, m = eg ? { on: useKind(), days: 1, parts: { Home: 0, Learn: 2, Questions: 1 } } : useMsg(w);
  return `<div class="usesee" id="usesee" style="flex:1 1 100%;margin-top:6px"><p class="s m">${eg ? 'An example of the whole message:' : 'What it says so far this week:'}</p><ul class="s" style="margin:4px 0;padding-left:20px"><li>On a ${esc(m.on)}, ${USE_DAYS[m.days]}</li>${Object.entries(m.parts).map(([n, b]) => `<li>${esc(n)}: ${USE_TIME[b]}</li>`).join('')}</ul><p class="s m">That’s all of it. It’s added to everyone’s totals and not kept.</p></div>`;
}
const useSeeBtn = () => `<button class="tlink s" data-a="usesee" aria-expanded="${!!ui.useSee}">${ui.useSee ? 'Hide it' : 'See what’s sent'}</button>`;
const USE_SAY = 'Once a week, Mess would send us which parts you used and roughly how long for. No name, no topics, nothing you wrote.';
// Once, on Home, after a first story read to the end or ten questions. Both answers look the same, and either one ends it.
function useAsk() {
  if (!useCan() || useNoTrack() || ui.todayEdit || ui.tour || useNow().on !== null) return ''; const read = db.storyRead && typeof db.storyRead === 'object' ? Object.keys(db.storyRead).length : 0; if (!read && (db.history || []).length < 10) return '';
  if (!phHome() && typeof petHome === 'function' && petHome()) return ''; // one thing asked at a time: this one can wait until the buddy's is answered
  if (phHome() && !ui.useWhy) return phNudge('Can Mess count what gets used?', 'usewhy', 'See what', 'useset', 'off', 'No thanks');
  return `<div class="nudge" id="useask" role="note"><span><b>Can Mess count what gets used?</b> ${USE_SAY}</span><button class="btn sm" data-a="useset" data-v="on">Yes</button><button class="btn sm" data-a="useset" data-v="off">No thanks</button>${useSeeBtn()}${ui.useSee ? useSee() : ''}</div>`;
}
function useRow() {
  if (!useCan()) return ''; const on = useOn();
  return `<div id="userow" style="margin-top:22px"><h2>Weekly counts</h2><p class="s m">${useNoTrack() ? 'Your browser asks sites not to track you, so Mess never counts anything here.' : on ? 'On. Once a week Mess sends us which parts you used and roughly how long for. No name, no topics, nothing you wrote.' : 'Off. ' + USE_SAY}</p>${useNoTrack() ? '' : `<div class="row"><button class="toggle ${on ? 'on' : ''}" role="switch" aria-checked="${on}" data-a="useset" data-v="${on ? 'off' : 'on'}">Send weekly counts</button>${useSeeBtn()}</div>${ui.useSee ? useSee() : ''}`}</div>`;
}
Object.assign(act, {
  usewhy: () => { ui.useWhy = true; render(); const b = document.querySelector('#useask .btn'); if (b) b.focus({ preventScroll: true }); },
  useset: (v) => { const home = !!document.getElementById('useask'); if (!useCan() || useNoTrack()) return; db.use = v === 'on' ? { on: true, w: useNow().w } : { on: false }; ui.useSee = false; USE_OWE = 0; save(); render(); if (home) toast(v === 'on' ? 'Thank you. You can turn it off in You, by the backup.' : 'Nothing is counted.'); else { const b = document.querySelector('#userow [role="switch"]'); if (b) b.focus({ preventScroll: true }); } },
  usesee: () => { ui.useSee = !ui.useSee; render(); const b = document.querySelector('[data-a="usesee"]'); if (b) b.focus({ preventScroll: true }); }
});
{ const base = pfBits; pfBits = function () { const o = base(), s = o.save; o.save = (w) => s(w) + useRow(); return o; }; }
setTimeout(useSend, 4000);
