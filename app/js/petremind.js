// Mess · petremind.js · Reminders from the buddy (pets-brief 11h, teardown 8.14).
// - All off until the student picks what and which days. Nothing is sent anywhere and there are no notifications:
//   push needs a server, which is parked.
// - Two ways. In Mess: the buddy says it once on Home, the first time Mess is open at or after the chosen time on a
//   chosen day. Calendar: a weekly .ics event with an alert, built on this device, holding only the chosen labels.
// - The buddy's line is personality only; what is due is on the buttons. Never sad, never counts days missed.
// Saved in db.pet.remind = { what: { cards, study, backup }, days: ['MO', ...], time: 'HH:MM', mess: true, said: 'yyyymmdd' }.

const PR_WHAT = [['cards', 'Cards due'], ['study', 'A study session'], ['backup', 'Save a copy of my work']];
const PR_DAYS = [['MO', 'Mon', 'Monday'], ['TU', 'Tue', 'Tuesday'], ['WE', 'Wed', 'Wednesday'], ['TH', 'Thu', 'Thursday'], ['FR', 'Fri', 'Friday'], ['SA', 'Sat', 'Saturday'], ['SU', 'Sun', 'Sunday']];
const PR_JS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']; // Date.getDay() order
const PR_MIN = 7 * 60, PR_MAX = 22 * 60, PR_STEP = 30;
const PR_SAY = { lub: 'You asked me to mention this. Consider it mentioned.', zip: 'It is that time. Your idea, not mine.', nox: 'A reminder, as arranged. I take no pleasure in it.', vee: 'Past you left a note. Present you may ignore it.', mito: 'Scheduled effort has arrived. A small dose.', pip: 'Round again. This is the thing you picked.' };

const prNow = () => new Date(typeof MESS_PET_NOW === 'number' ? MESS_PET_NOW : Date.now());
const prMins = (t) => { const m = /^(\d\d):(\d\d)$/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : 18 * 60; };
const prClock = (n) => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
const prDayKey = (d) => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
function prGet() {
  const r = db.pet && db.pet.remind && typeof db.pet.remind === 'object' ? db.pet.remind : {}, w = r.what && typeof r.what === 'object' ? r.what : {};
  const mins = Math.min(PR_MAX, Math.max(PR_MIN, Math.round(prMins(r.time) / PR_STEP) * PR_STEP));
  return { what: { cards: !!w.cards, study: !!w.study, backup: !!w.backup }, days: PR_DAYS.map(d => d[0]).filter(d => Array.isArray(r.days) && r.days.includes(d)), time: prClock(mins), mess: r.mess !== false, said: typeof r.said === 'string' ? r.said : '' };
}
function prSet(patch) { db.pet = Object.assign({}, db.pet || {}, { remind: Object.assign(prGet(), patch) }); save(); }
const prPicked = (r = prGet()) => PR_WHAT.filter(w => r.what[w[0]]).map(w => w[0]);
const prReady = (r = prGet()) => prPicked(r).length > 0 && r.days.length > 0;

// What the buddy would say right now, as buttons. Empty: nothing to say (off, wrong day, too early, said already, or nothing due).
function prDue() {
  if (typeof petOn !== 'function' || !petOn()) return [];
  const r = prGet(), now = prNow(); if (!r.mess || !prReady(r) || r.said === prDayKey(now)) return [];
  if (!r.days.includes(PR_JS[now.getDay()]) || now.getHours() * 60 + now.getMinutes() < prMins(r.time)) return [];
  const out = [], due = typeof petDue === 'function' ? petDue().length : 0;
  if (r.what.cards && due) out.push([due + (due === 1 ? ' card due' : ' cards due'), 'prdo', 'cards']);
  if (r.what.study) out.push(['Study: open Topics', 'prdo', 'study']);
  if (r.what.backup) out.push(['Save a copy of my work', 'prdo', 'backup']);
  return out;
}
const prSaid = () => prSet({ said: prDayKey(prNow()) });
// The card on Home (petknow.js petHome calls this when prDue() has something).
const prCard = () => petBubble('remind', 'hello', PR_SAY[db.pet.kind] || PR_SAY.lub, [...prDue(), ['Not now', 'prdo', 'no']]);

// ---------- the calendar file: one weekly event with an alert. Floating local time, so it rings at that time wherever the phone is.
function prIcs(r = prGet(), now = prNow()) {
  if (!prReady(r)) return '';
  const labels = PR_WHAT.filter(w => r.what[w[0]]).map(w => w[1].toLowerCase()), mins = prMins(r.time);
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(mins / 60), mins % 60, 0);
  for (let i = 0; i < 8 && (!r.days.includes(PR_JS[start.getDay()]) || start <= now); i++) start.setDate(start.getDate() + 1);
  const p = (n) => String(n).padStart(2, '0'), loc = (d) => d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + 'T' + p(d.getHours()) + p(d.getMinutes()) + '00';
  const utc = now.getUTCFullYear() + p(now.getUTCMonth() + 1) + p(now.getUTCDate()) + 'T' + p(now.getUTCHours()) + p(now.getUTCMinutes()) + p(now.getUTCSeconds()) + 'Z';
  const uid = (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + String(Math.random()).slice(2)) + '@messmed.co.uk';
  const text = 'Mess: ' + labels.join('\\, ');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mess//Reminders//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:' + uid, 'DTSTAMP:' + utc, 'DTSTART:' + loc(start), 'DURATION:PT15M', 'RRULE:FREQ=WEEKLY;BYDAY=' + r.days.join(','), 'SUMMARY:' + text, 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + text, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
}
function prDownload(text) {
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: 'text/calendar' }));
  a.href = url; a.download = 'mess-reminder.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// ---------- Me › Your buddy › Reminders
function prSummary(r = prGet()) {
  if (!prReady(r)) return 'Off';
  const days = r.days.length === 7 ? 'every day' : PR_DAYS.filter(d => r.days.includes(d[0])).map(d => d[1]).join(', ');
  return days + ' at ' + r.time;
}
function prRow() {
  if (typeof petOn !== 'function' || !petOn()) return '';
  const r = prGet(), name = esc(petName()), ready = prReady(r), mins = prMins(r.time);
  const hint = ready ? (r.mess ? `${name} says it once on Home, the first time Mess is open after ${r.time} on those days.` : 'Nothing is said in Mess. The calendar file still works.') : 'Off until you pick what and which days.';
  return `<details class="dd ddinline prbox" id="prbox"${ui.prOpen ? ' open' : ''}><summary class="tlink">Reminders:&nbsp;<span id="prsum">${esc(prSummary(r))}</span></summary>
<p class="s m" style="margin:6px 0 8px">No notifications: Mess cannot send any. Saved on this device.</p>
<div role="group" aria-label="Remind me about"><b>What</b><div class="row prchips">${PR_WHAT.map(([k, l]) => `<button class="btn sm" data-a="prwhat" data-v="${k}" aria-pressed="${r.what[k]}">${l}</button>`).join('')}</div></div>
<div role="group" aria-label="On these days"><b>Days</b><div class="row prchips">${PR_DAYS.map(([k, l, full]) => `<button class="btn sm" data-a="prday" data-v="${k}" aria-pressed="${r.days.includes(k)}" aria-label="${full}">${l}</button>`).join('')}</div></div>
<div role="group" aria-label="At this time"><b>Time</b><div class="row prchips prtime"><button class="icob btn sm" data-a="prtime" data-v="-1" aria-label="Half an hour earlier"${mins <= PR_MIN ? ' aria-disabled="true"' : ''} title="Half an hour earlier">${BACK}</button><span id="prclock" aria-live="polite">${r.time}</span><button class="icob btn sm" data-a="prtime" data-v="1" aria-label="Half an hour later"${mins >= PR_MAX ? ' aria-disabled="true"' : ''} title="Half an hour later">${ON}</button></div></div>
<div role="group" aria-label="How"><b>How</b><div class="row prchips"><button class="btn sm" data-a="prmess" aria-pressed="${r.mess}">In Mess when I open it</button><button class="btn sm" data-a="prics">Add to my calendar</button></div></div>
<p class="s m" id="prhint" role="status" style="margin:8px 0 0">${hint}</p></details>`;
}
function prPaint(focus) {
  const box = document.getElementById('prbox'); if (!box) { render(); return; }
  ui.prOpen = true; box.outerHTML = prRow();
  const b = focus && document.querySelector('#prbox ' + focus); if (b) try { b.focus({ preventScroll: true }); } catch (e) { }
}
Object.assign(act, {
  prwhat: (k) => { if (!PR_WHAT.some(w => w[0] === k)) return; const r = prGet(); r.what[k] = !r.what[k]; prSet({ what: r.what }); prPaint(`[data-a="prwhat"][data-v="${k}"]`); },
  prday: (k) => { if (!PR_DAYS.some(d => d[0] === k)) return; const r = prGet(), days = r.days.includes(k) ? r.days.filter(d => d !== k) : [...r.days, k]; prSet({ days: PR_DAYS.map(d => d[0]).filter(d => days.includes(d)) }); prPaint(`[data-a="prday"][data-v="${k}"]`); },
  prtime: (v) => { const r = prGet(), n = prMins(r.time) + (String(v) === '-1' ? -PR_STEP : PR_STEP); if (n < PR_MIN || n > PR_MAX) { toast(n < PR_MIN ? 'The earliest is 07:00.' : 'The latest is 22:00.'); return; } prSet({ time: prClock(n), said: '' }); prPaint(`[data-a="prtime"][data-v="${String(v) === '-1' ? '-1' : '1'}"]`); },
  prmess: () => { prSet({ mess: !prGet().mess }); prPaint('[data-a="prmess"]'); },
  prics: () => { const t = prIcs(); if (!t) { toast('Pick what and which days first.'); return; } prDownload(t); toast('Calendar file downloaded. Open it to add the reminder, and change or delete it in your calendar.'); },
  // A button on the Home card: the reminder is said for today, then the thing itself.
  prdo: (v) => {
    prSaid(); if (typeof petSceneDone === 'function') { ui.petScene = 'remind'; petSceneDone(v !== 'no'); }
    if (v === 'cards') { const ids = petDue().sort((a, b) => ((b.fs && b.fs.stability) || 0) - ((a.fs && a.fs.stability) || 0)).slice(0, 20).map(c => c.id); if (ids.length) { ui.kids = ids; ui.kt = ''; ui.flip = false; ui.mode = 'Flashcards'; go('Practice'); return; } }
    if (v === 'study') { act.go('Topics'); return; }
    if (v === 'backup' && typeof backup === 'function') { backup(); }
    render();
  }
});
if (typeof document !== 'undefined') document.addEventListener('toggle', (e) => { const t = e.target; if (t && t.id === 'prbox') ui.prOpen = t.open; }, true);
