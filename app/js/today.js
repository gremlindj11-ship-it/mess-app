// Mess · today.js · Today: the day, plan, side cards and Start here.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// "teaching 3pm tomorrow", "Friday", "12 March": which day a typed line means, read by the laptop's line reader (home/lhline.js), fetched only when a
// line has such a word. { date, rest: the line without the day, says: 'tomorrow', due: it is a deadline }, or null when no day is named.
const DAY_WORD = /\b(?:today|tonight|tomorrow|tmrw|tmr|mon|tue|tues|weds?|thu|thurs?|fri|sat|sun|(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*)\b/i;
async function dayRead(raw) {
  if (!DAY_WORD.test(raw)) return null; await loadScript('js/home/lhline.js', () => typeof lhLine === 'function').catch(() => {}); if (typeof lhLine !== 'function') return null;
  const now = new Date(), q = lhLine(raw, { now }), day = q.bits.find(b => b.k === 'day'); if (q.due) return { date: q.due, rest: raw, due: true }; if (!day) return null;
  const at = raw.replace(/\s+/g, ' ').trim(); return { date: q.date, rest: at.replace(day.words, ' ').replace(/\s+/g, ' ').trim(), says: day.says };
}
function parseDay(input) { let mins = 0, text = input; const dur = input.match(/\b(?:for\s+)?(?:(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours)\b(?:\s*(?:and\s*)?(\d+)\s*(?:m|min|mins|minutes)\b)?|(\d+)\s*(?:m|min|mins|minutes)\b|(half an hour)|(an hour))/i); if (dur) { mins = dur[1] ? Math.round(+dur[1] * 60) + +(dur[2] || 0) : dur[3] ? +dur[3] : dur[4] ? 30 : 60; text = input.replace(dur[0], ' '); } const m = text.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?(?:\s*(?:-|–|to|until)\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?)?/i); if (!m) return null; const hr = (h, ap, fb) => { h = +h; const a = (ap || fb || '').toLowerCase(); if (a === 'pm' && h < 12) h += 12; if (a === 'am' && h === 12) h = 0; if (!a && h < 7) h += 12; return h; }; const sh = hr(m[1], m[3], m[6]), start = sh * 60 + +(m[2] || 0); let end = m[4] ? hr(m[4], m[6], m[3]) * 60 + +(m[5] || 0) : start + (mins || 60); if (end <= start) end = start + 60; const label = text.replace(m[0], ' ').replace(/\b(at|from)\b/gi, ' ').replace(/\s+/g, ' ').trim(); return label && sh < 24 ? { start, end, label } : null; }
const hhmm = (n) => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
const todayKey = () => { const d = new Date(); return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0'); };
function readICS(text) { const lines = text.replace(/\r?\n[ \t]/g, '').split(/\r?\n/), out = []; let ev = null; lines.forEach(l => { if (l === 'BEGIN:VEVENT') ev = {}; else if (l === 'END:VEVENT') { if (ev && ev.dt && ev.sum) out.push(ev); ev = null; } else if (ev) { if (l.startsWith('SUMMARY')) ev.sum = l.slice(l.indexOf(':') + 1).replace(/\\,/g, ','); if (l.startsWith('DTSTART')) ev.dt = l.slice(l.indexOf(':') + 1); if (l.startsWith('DTEND')) ev.end = l.slice(l.indexOf(':') + 1); } }); const local = (v) => { const m = v.match(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/); if (!m) return null; return v.endsWith('Z') ? new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5])) : new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]); }; return out.map(e => { const a = local(e.dt); if (!a) return null; const k = a.getFullYear() + String(a.getMonth() + 1).padStart(2, '0') + String(a.getDate()).padStart(2, '0'); if (k !== todayKey()) return null; const b = e.end ? local(e.end) : null, start = a.getHours() * 60 + a.getMinutes(); return { start, end: b ? b.getHours() * 60 + b.getMinutes() : start + 60, label: e.sum, date: k }; }).filter(Boolean); }
// ---------- shared
// Every area with a score: a result you added, or else your last 50 answers in that area in Mess, once there are five.
const SCORE_FROM = 5, SCORE_FINE = 80; // at 80% and up, Home does not nudge you to practise your lowest area
const areaScores = () => {
  const out = new Map(db.scores), c = {}, h = db.history || [];
  for (let i = h.length - 1; i >= 0; i--) { const x = h[i], a = x && x.topic; if (!a || out.has(a)) continue; const r = c[a] = c[a] || [0, 0]; if (r[1] < 50) { r[1]++; if (x.ok) r[0]++; } }
  const real = new Set(areas()); Object.entries(c).forEach(([a, [ok, n]]) => { if (n >= SCORE_FROM && real.has(a)) out.set(a, Math.round(ok / n * 100)); });
  return [...out];
};
const lowest = () => areaScores().sort((a, b) => a[1] - b[1])[0];
const reminders = () => db.memory.filter(m => m.folder === 'Mnemonics and teaching points');
// ---------- today
const DOODLE = { play: '<path d="M4 21V8l8-5 8 5v13"/><path d="M10 21v-6h4v6M12 7v4M10 9h4"/>', email: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/>', calendar: '<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M9 3v4M15 3v4M8 14h2M14 14h2"/>', exam: '<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M9 2.5h6"/>', lowest: '<path d="M4 20V4M4 20h16M8 9l4 3 3-2 5 6"/>', lastcase: '<path d="M4 7h6l2 2h8v10H4z"/>', station: '<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v3a4 4 0 0 0 8 0v-3"/>', fix: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/>', missed: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>', cards: '<rect x="3" y="6" width="14" height="12" rx="1.5"/><path d="M7 3h14v12"/>', reminders: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8h5.2c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3Z"/>', pickup: '<path d="M4 12h12M12 6l6 6-6 6"/>', day: '<path d="M3 8h18M3 16h18M7 8v8M13 8v8M18 8v8"/>', plan: '<path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M11 6.5h9M11 12.5h9M11 18.5h9"/>' };
const SKETCHES = [['pickup', 'Pick up', 'Continue where you were, and cards due'], ['play', 'Games', 'Your favourite games, one tap away'], ['day', 'Day bar', 'Everything laid out by the hour'], ['plan', 'Plan', 'Your tasks for today'], ['calendar', 'Calendar', "Today's events on your day bar"], ['email', 'Email', 'A shortcut to your inbox'], ['exam', 'Exam countdown', 'Keep your dates in view'], ['lowest', 'Weakest topic', 'From your scores'], ['cards', 'Flashcards due', 'How many to review today'], ['station', 'Station of the day', 'From your weakest area'], ['fix', 'Got something wrong?', 'Type it and Mess shows the step that explains it'], ['missed', 'Last wrong answer', 'From questions you do in Mess, and ones you type in'], ['lastcase', 'Last case', 'Pick up where you stopped'], ['reminders', 'Reminders', 'Your mnemonics and teaching points']];
function dayBox() {
  if (ui.dayOpen === undefined || ui.dayOpen === null || !db.day[ui.dayOpen]) return '';
  const d = normDay(db.day[ui.dayOpen], ui.dayOpen);
  return `<div class="daybox"><div class="row" style="justify-content:space-between;margin-bottom:10px"><b style="font-weight:600">${esc(d.label)}</b><button class="icob btn" style="min-height:34px;padding:0 10px" data-a="dayclose" title="Close" aria-label="Close">${CROSS}</button></div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><div><label class="l" for="ev-label">What</label><input class="f" id="ev-label" value="${esc(d.label)}" data-dayf="label"></div><div><label class="l" for="ev-start">Start</label><input class="f" id="ev-start" type="time" value="${hhmm(d.start)}" data-dayf="start"></div><div><label class="l" for="ev-end">End</label><input class="f" id="ev-end" type="time" value="${hhmm(d.end)}" data-dayf="end"></div><div><label class="l" for="ev-loc">Where</label><input class="f" id="ev-loc" placeholder="e.g. Ward H4" value="${esc(d.where || '')}" data-dayf="where"></div></div><label class="l" for="ev-notes" style="margin-top:10px">Notes</label><textarea class="f" id="ev-notes" rows="2" placeholder="Who, what to bring, anything else" data-dayf="notes">${esc(d.notes || '')}</textarea><button class="btn" style="margin-top:10px;min-height:38px;color:var(--bad);border-color:var(--bad)" data-a="dayrm" data-v="${d.i}">Delete</button></div>`;
}
function dayBar() {
  const key = todayKey(), items = db.day.map((d, i) => normDay(d, i)).filter(d => d.date === key).sort((a, b) => a.start - b.start);
  const from = Math.min(480, ...items.map(d => Math.floor(d.start / 60) * 60)), to = Math.max(1200, ...items.map(d => Math.ceil(d.end / 60) * 60)), span = to - from, pct = (m) => (m - from) / span * 100;
  const lanes = []; items.forEach(d => { let l = lanes.findIndex(e => e <= d.start); if (l < 0) { l = lanes.length; lanes.push(0); } lanes[l] = d.end; d.lane = l; });
  const hrs = []; for (let m = from; m <= to; m += 120) hrs.push(m);
  const now = new Date(), nm = now.getHours() * 60 + now.getMinutes();
  if ((db.dayView || (isPhone() ? 'tl' : 'bar')) === 'tl') { const H = 0.6, nl = Math.max(1, lanes.length), hh = []; for (let m = from; m < to; m += 60) hh.push(m); return `<div class="daytl" style="height:${span * H}px">${hh.map(m => `<span class="tlhr" style="top:${(m - from) * H}px">${hhmm(m)}</span>`).join('')}${nm > from && nm < to ? `<i class="tlnow" style="top:${(nm - from) * H}px"></i>` : ''}${items.map(d => `<button class="tlev ${d.fromCal ? 'cal' : ''}" style="top:${(d.start - from) * H}px;height:${Math.max(22, (d.end - d.start) * H - 3)}px;left:calc(56px + (100% - 60px) * ${d.lane / nl});width:calc((100% - 60px) / ${nl} - 4px)" data-a="dayopen" data-v="${d.i}" aria-expanded="${ui.dayOpen === d.i}" aria-label="${esc(d.label)}, ${hhmm(d.start)} to ${hhmm(d.end)}. Open details">${esc(d.label)} <small>${hhmm(d.start)}–${hhmm(d.end)}</small></button>`).join('')}</div>`; }
  return `<div class="daywrap"><div class="daybar" style="height:${Math.max(1, lanes.length) * 50 + 30}px">${hrs.map(m => `<span class="dayhr" style="left:${pct(m)}%">${hhmm(m)}</span>`).join('')}${nm > from && nm < to ? `<i class="daynow" style="left:${pct(nm)}%"></i>` : ''}${items.map(d => `<button class="dayev ${d.fromCal ? 'cal' : ''}" style="left:${pct(d.start)}%;width:${pct(d.end) - pct(d.start)}%;top:${28 + d.lane * 50}px" data-a="dayopen" data-v="${d.i}" aria-expanded="${ui.dayOpen === d.i}" title="${esc(d.label)}, ${hhmm(d.start)} to ${hhmm(d.end)}" aria-label="${esc(d.label)}${d.fromCal ? ', from your calendar' : ''}, ${hhmm(d.start)} to ${hhmm(d.end)}. Open details">${esc(d.label)}</button>`).join('')}</div>${items.some(d => d.fromCal) ? '<p class="daykey s m"><span class="k cal"></span>From your calendar <span class="k"></span>Added by you</p>' : ''}</div>`;
}
const normDay = (d, i) => Array.isArray(d) ? { start: +d[0].slice(0, 2) * 60 + +d[0].slice(3, 5), end: +d[0].slice(0, 2) * 60 + +d[0].slice(3, 5) + 60, label: d[1], date: todayKey(), i } : { ...d, i };
// Struck items wait a beat, then glide to the bottom of the list.
function taskRoute(t) { if (t.go) return t.go; const l = t.t.toLowerCase(), hit = ROUTES.find(([re, d]) => re.test(l) && /^(Practice|Tools|Links|Gaps|Placement)/.test(d)); return hit ? hit[1] : /practi[sc]e|revise/.test(l) ? 'Practice/Questions' : null; }
function settleTasks() {
  if (ui.page !== 'Today' || !$('.task')) return;
  const before = {}; document.querySelectorAll('.task[data-id]').forEach(n => { before[n.dataset.id] = n.getBoundingClientRect().top; });
  render();
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  document.querySelectorAll('.task[data-id]').forEach(n => { const d = before[n.dataset.id] - n.getBoundingClientRect().top; if (d) n.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
}
// Hand-drawn boxes and doodles, via Rough.js (MIT). Seeded so they don't wobble on each render.
function drawSketches() {}
// Browsers can clear saved data (Safari after about a week away), so once there's real work in Mess,
// a quiet monthly reminder to download a copy. Later hides it for two weeks.
// iPhone and iPad Safari delete a site's saved data after about 7 days of using Safari without opening it.
// Added to the Home Screen, Mess is kept far more reliably. So on iPhone/iPad Safari, Mess asks to be added
// (once setup is done), and until it is, the backup reminder comes weekly instead of monthly.
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installedApp = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const iosAtRisk = () => isIOS() && !installedApp() && !inClaude();
const daysSince = (d) => d ? (Date.now() - new Date(d).getTime()) / 864e5 : Infinity;
const iosDevice = () => /iPad/.test(navigator.userAgent) || navigator.platform === 'MacIntel' ? 'iPad' : 'iPhone';
// The Home Screen card is now the install card (install.js).
// Pick up where you left off (open-and-install.md): the last topic and story step you had open, and cards due if the
// Flashcards section isn't already on Today. Only what's real; nothing when there's nothing. Kept on this device (db.resume), never in a web address.
// "Carry on": the one filled button on Home, and where it goes. In order: a question set or OSCE station left part-way,
// the story step you last read, questions missed before today, cards that are due. The first is the button; the others are quiet links under it.
// Nothing to carry on: a new student gets one finished story to start on (firstStory), anyone else "Pick a topic". A section you can remove with ×, like the others.
// The story a new student starts on, so the first tap is something to read and not a list of 400. The first one here that is live, complete
// (topicDone) first, short steps, and it has its own questions. Not Acute coronary syndrome or Epilepsy until their treatment is in
// (28 Dec 2026). Null once they have done anything.
const FIRST_STORIES = ['Giant cell arteritis', 'Sepsis', 'Cholecystitis'], firstList = () => tpWant() ? ['Asthma', ...FIRST_STORIES] : FIRST_STORIES;
const newHere = () => !(db.history || []).length && !(db.cards || []).length && !Object.keys(db.storyAt || {}).length;
const firstSay = (f, then) => f.steps ? `${f.steps} short steps${then || ''}` : 'Your notes, lectures and cards go on it';
const firstOr = (f) => f.n === db.firstPick ? 'Or pick another' : 'Or pick your own'; // they picked this one on the first opening's board
const firstAs = (f) => f.steps ? 'Your first story' : 'Your first topic';
// What the student pinned on the first opening's notice board comes first (db.firstPick, opening.js), whether or not Mess has written it.
function firstStory() { const own = typeof db.firstPick === 'string' && TOPICS.has(db.firstPick) && newHere() && !(db.resume && db.resume.n) ? db.firstPick : ''; if (own) return { n: own, steps: topicReady(own) ? storySteps(storyGet(own)).length : 0 };
  const can = newHere() && !(db.resume && db.resume.n) ? firstList().filter(x => TOPICS.has(x) && topicReady(x) && itemsOf(x).qs.length) : [], n = can.find(topicDone) || can[0]; // its own questions: some are held back (uk.js)
  return n ? { n, steps: storySteps(storyGet(n)).length } : null; }
const storyDone = (n) => !!(db.storyRead && typeof db.storyRead === 'object' && db.storyRead[n] === true); // read to the end: nothing left to carry on with
function carryList() {
  let out = []; const q = ui.q || {};
  if (q.stage === 'session' && typeof pool === 'function') { const n = pool().length; if (n && q.i < n) out.push({ a: 'sessgo', v: 'Questions', t: 'Questions', sub: qAt(pool()), frac: q.i / n }); }
  { const e = typeof examLive === 'function' && examLive(); if (e) out.push({ a: 'examback', v: '', t: 'Your exam', sub: `${Object.keys(e.pick || {}).length} of ${e.ids.length} answered, clock stopped`, frac: Object.keys(e.pick || {}).length / e.ids.length }); }
  if (ui.o && ui.o.stage === 'live' && ui.o.st) out.push({ a: 'sessgo', v: 'OSCE', t: 'OSCE station', sub: 'Under way', frac: -1 });
  const live = out.length, r = db.resume, t = r && r.n && TOPICS.has(r.n) ? r.n : '', st = t && typeof storyGet === 'function' ? storyGet(t) : null;
  const steps = st ? storySteps(st).length : 0, at = Math.min((r && r.step || 0) + 1, steps);
  if (t && !storyDone(t)) out.push({ a: 'pickup', v: '', t, sub: steps ? `Story, step ${at} of ${steps}` : '', frac: steps ? (at - 1) / steps : -1 });
  const backQ = missedBack(), back = backQ.length; if (back) out.push({ a: 'missedback', v: '', t: `${back} ${back === 1 ? 'question' : 'questions'} to try again`, sub: missedSay(backQ), frac: -1, ic: 'back' });
  const due = db.todayOn.cards ? 0 : (db.cards || []).filter(cardIsDue).length;
  if (typeof seenCarry === 'function') out = lookCarry(seenCarry(out, live), live); // something from placement, for tonight (seen.js)
  if (due) out.push({ a: 'goto', v: 'Practice/Flashcards', t: `${due} ${due === 1 ? 'card' : 'cards'} due`, sub: 'Review them', frac: -1 });
  return out;
}
const carryShown = () => !(ui.todayEdit || SAMPLE || db.todayOn.pickup === false);
// A ring that fills to how far through you are (r = 15, so the full circle is about 94.25 long). No count, no ring.
const carryRing = (frac, key) => { if (frac < 0) return ''; const fresh = ui.ringKey !== key; ui.ringKey = key; return `<svg class="cring" viewBox="0 0 36 36" width="40" height="40" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="on${fresh ? ' fill' : ''}" cx="18" cy="18" r="15" stroke-dasharray="${Math.min(88, Math.max(.03, frac) * 94.25).toFixed(1)} 94.25" transform="rotate(-90 18 18)"/></svg>`; };
function pickUp() {
  if (!carryShown()) return '';
  const list = carryList(), x = list[0], rest = list.slice(1, 3), X = '<button class="xsec" data-a="secoff" data-v="pickup" aria-label="Remove this section">×</button>';
  const f = !x && firstStory(); if (f) return `<section class="pickwrap">${X}<div class="pickup carry" role="group" aria-label="Start"><div class="carrytxt"><small>${firstAs(f)}</small><b>${esc(f.n)}</b><small>${firstSay(f, ', then questions on it')}</small><button class="tlink s" data-a="go" data-v="Topics">${firstOr(f)}</button></div><button class="icob btn pri" data-a="topicopen" data-v="${esc(f.n)}" aria-label="${f.steps ? 'Read' : 'Open'} ${esc(f.n)}">${PLAY}</button></div></section>`;
  if (!x) return `<section class="pickwrap">${X}<div class="pickup carry" role="group" aria-label="Start"><div class="carrytxt"><small>Start</small><b>${newHere() ? 'Your first topic' : 'A new topic'}</b><small>A story to read, then cards and questions on it</small></div><button class="btn pri" data-a="go" data-v="Topics">Pick a topic</button></div></section>`;
  return `<section class="pickwrap">${X}<div class="pickup carry" role="group" aria-label="Carry on">${carryRing(x.frac, x.t + '|' + x.sub)}<div class="carrytxt"><small>Carry on</small><b>${esc(x.t)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</div><button class="icob btn pri" data-a="${x.a}" data-v="${esc(x.v)}" aria-label="Carry on: ${esc(x.t)}${x.sub ? ', ' + esc(x.sub) : ''}">${PLAY}</button></div>${rest.length ? `<p class="carryalso s m">Or ${rest.map(y => `<button class="tlink" data-a="${y.a}" data-v="${esc(y.v)}">${esc(y.t)}${y.sub ? ' · ' + esc(y.sub.charAt(0).toLowerCase() + y.sub.slice(1)) : ''}</button>`).join(' ')}</p>` : ''}</section>`;
}
// Conditions and drugs first, then the Beyond conditions pages (find.js does the matching).
function homeFindHits(q) {
  if (String(q || '').trim().length < 2) return []; const f = findAll(q); return [...f.topics, ...f.practice].slice(0, 5);
}
document.addEventListener('input', (e) => {
  const t = e.target; if (!t.dataset || !('hfind' in t.dataset)) return; const out = document.getElementById('hfindout'); if (!out) return;
  ui.hfindQ = t.value; out.innerHTML = hfindOut(t.value);
});
function hfindOut(v) {
  v = String(v || ''); const hits = homeFindHits(v), named = placeRows(v, true), places = placeRows(v, false), sub = ({ t, also }) => [also, t.kind === 'd' ? 'Drug' : t.kind === 'p' ? BEYOND : t.area].filter(Boolean).join(' · ');
  // A symptom opens its own page, as in Learn. One named exactly comes before topics that only share a word with it.
  const near = hits.some(h => h.near), syms = v.trim().length > 1 && typeof symMatch === 'function' ? symMatch(v).filter(s => symFind(s.re).shows.length).slice(0, 3) : [], first = !hits.length || syms.length && syms[0].exact && hits[0].t.name.toLowerCase() !== v.trim().toLowerCase();
  const S = syms.map(s => `<button class="hfindhit" data-a="hfindsym" data-v="${esc(s.n)}"><b>${esc(s.n)}</b><span class="s m">Symptom</span></button>`).join(''), T = hits.map(h => `<button class="hfindhit"${h.near ? ' data-near' : ''} data-a="hfindgo" data-v="${esc(h.t.name)}"><b>${esc(h.t.name)}</b><span class="s m">${esc(sub(h))}</span></button>`).join('');
  // A place named in full comes first, unless a topic or symptom has that very name. Nothing by name: the story lines that say it, right here.
  const low = v.trim().toLowerCase(), own = syms.length && syms[0].exact || hits.some(h => !h.near && (h.t.name.toLowerCase() === low || (h.also || '').toLowerCase() === low)), lines = !T && !S && !named && typeof symLines === 'function' ? symLines(v) : '';
  if (T || S || places || named || lines) return (own ? '' : named) + (near ? '<p class="s m" style="margin:8px 0 0">Did you mean</p>' : '') + (first ? S + T : T + S) + (own ? named : '') + lines + places;
  return v.trim().length < 2 ? '' : `<p class="s m" style="margin:8px 0 0">Nothing by that name. <button class="tlink" data-a="go" data-v="Topics">See all topics</button>${inClaude() ? '' : ' or <a class="tlink" href="../help.html" target="_blank" rel="noopener">look in Help</a>'}</p>`;
}
// Notes the topic you're on (called after each draw) and, as you read a story, the step you've reached.
// The topic you open is noted, unless you're partway through a story: then only reading another story (scrolling it) moves
// the place, so a quick look at another topic, or opening the same one again at the top, keeps "Carry on" where you were.
function resumeNote() {
  if (SAMPLE || ui.page !== 'Topics' || !ui.topic || !TOPICS.has(ui.topic)) return;
  const r = db.resume, reading = r && TOPICS.has(r.n) && r.step > 0 && !storyDone(r.n); // a story read partway stays the place
  if (!reading && (!r || r.n !== ui.topic)) { db.resume = { n: ui.topic, step: 0 }; save(); }
}
// The step is worked out as you scroll (cheap: a handful of steps) and kept in memory straight away, so leaving Topics at once
// doesn't lose it; only the save waits. Back above the first step counts as step 1; at the very bottom, the last step.
// The place itself: step k of the open topic, last when it is the story's last step.
function storyPlace(k, last) {
  if (last && typeof petDid === 'function') petDid('story'); // read to its last step: kept even if the student then scrolls back up (the place moves, this does not)
  if (last && typeof STORY === 'object' && STORY[ui.topic]) { if (!db.storyRead || typeof db.storyRead !== 'object' || Array.isArray(db.storyRead)) db.storyRead = {}; if (db.storyRead[ui.topic] !== true) { db.storyRead[ui.topic] = true; if (typeof predRead === 'function') predRead(ui.topic); clearTimeout(ui.resT); ui.resT = setTimeout(save, 400); } } // which stories were read to the end (db.storyAt is only the place to carry on from, and moves back when the student scrolls up)
  if (!db.storyAt || typeof db.storyAt !== 'object' || Array.isArray(db.storyAt)) db.storyAt = {}; const at = db.storyAt;
  if (!db.resume || db.resume.n !== ui.topic || k !== db.resume.step || at[ui.topic] !== k) { db.resume = { n: ui.topic, step: k }; at[ui.topic] = k; clearTimeout(ui.resT); ui.resT = setTimeout(save, 400); }
}
// Each story keeps its own place too (db.storyAt), for the "Carry on from step N" link at the top of the story.
document.addEventListener('scroll', () => {
  if (ui.page !== 'Topics' || SAMPLE || !ui.topic || !TOPICS.has(ui.topic) || document.querySelector('.lps')) return; // one step at a time on a computer: js/home/lpstory.js says which.
  // Your topics → your own things is a jump the app made, not reading. On a phone that block sits under the whole story,
  // so the place stays put until the student scrolls back up into the story (over half a screen); on a computer, until
  // they scroll that far either way.
  if (ui.noPlace) { const j = ui.noPlace, d = scrollY - j.y; if (j.n === ui.topic && (j.phone ? d > -innerHeight * 0.5 : Math.abs(d) < innerHeight * 0.5)) return; ui.noPlace = null; }
  if (ui.resumeHold) { if (scrollY < 5) return; ui.resumeHold = false; } // the jump to the top when a topic opens isn't reading
  const all = [...document.querySelectorAll('[id^="sstep"]')].map(el => [+el.id.slice(5), el]).filter(([n]) => !isNaN(n)); if (!all.length) return;
  let k = 0; all.forEach(([n, el]) => { if (el.getBoundingClientRect().top < innerHeight * 0.4) k = Math.max(k, n); });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = Math.max(...all.map(([n]) => n));
  if (!k && !isPhone() && db.storyOne !== true && typeof lsOn !== 'function') return; // a reload on a computer scrolls to the top before the page is laid out: not a step back
  storyPlace(k, k === Math.max(...all.map(([n]) => n)));
}, { passive: true, capture: true });
// The exam date as a student would say it. What they typed in words ("written in March") is left as it is.
const examIso = () => /^\d{4}-\d\d-\d\d$/.test(db.examDate || '');
const examToday = () => examIso() && db.examDate === new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
function examSay() {
  if (!examIso()) return db.examDate; if (examToday()) return 'Today'; const d = new Date(db.examDate + 'T12:00');
  if (isNaN(d)) return db.examDate; const t = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric' }).replace(',', ''); return d < Date.now() ? 'Done, ' + t : t;
}
function backupNudge() {
  if (!SAMPLE && !ui.todayEdit && typeof damagedGet === 'function' && damagedGet()) return `<div class="nudge" role="note"><span>Mess could not read what was saved on this device, so it started fresh. A copy of the old data was kept.</span><button class="btn sm" data-a="goto" data-v="Profile">See it in You</button></div>`;
  if (SAMPLE || ui.todayEdit) return ''; const ios = iosAtRisk();
  const amount = (db.cases || []).length * 3 + (db.cards || []).length + (db.myQs || []).length + (Object.keys(db.myNotes || {}).length + Object.keys(db.ownNotes || {}).length) * 2;
  if (amount < (ios ? 5 : 15)) return ''; if (!db.firstWork) { db.firstWork = new Date().toISOString().slice(0, 10); save(); return ''; }
  const every = ios ? 7 : 30;
  if (Math.min(daysSince(db.lastBackup), daysSince(db.firstWork)) < every || daysSince(db.backupLater) < (ios ? 7 : 14)) return '';
  if (phHome()) return phNudge(ios ? 'Safari can clear your work after a week away.' : 'Your work is only on this device.', 'backup', 'Save a copy', 'backuplater');
  return `<div class="nudge" role="note"><span>${ios ? 'Safari can clear your work if Mess isn’t opened for a week. Save a copy somewhere safe.' : db.lastBackup ? 'It’s been a month since you saved a copy of your work.' : 'Your work only lives in this browser. Save a copy somewhere safe.'}</span><button class="btn sm" data-a="backup">Download a backup</button><button class="tlink s" data-a="backuplater">Later</button></div>`;
}
// One reminder at a time. On an iPhone the install card comes first, since it fixes the cause; elsewhere the backup reminder does.
const keepNudge = () => (isIOS() ? installCard() || backupNudge() : backupNudge() || installCard()) || (typeof useAsk === 'function' ? useAsk() : '');
// Day one (Sofia, 7 Dec "ok" to the onboarding brief): until the student has done anything, Home shows only Find a topic and
// Start here, so the first screen is three to five things. Everything else appears once there's something to show.
const dayOne = () => !SAMPLE && !ui.todayEdit && !db.openedTopic && !(db.history || []).length && !(db.cards || []).length && !(db.cases || []).length && !(db.tasks || []).length && !(db.scores || []).length && !(db.lectures || []).length && !Object.keys(db.myNotes || {}).length && !Object.keys(db.ownNotes || {}).length && !Object.keys(db.itemLog || {}).length && !db.examDate;
function startHere(all) {
  if (db.startDone || ui.todayEdit) return '';
  const did = { topic: !!((db.cards || []).length || Object.keys(db.myNotes || {}).length || Object.keys(db.ownNotes || {}).length || db.openedTopic), bring: !!((db.lectures || []).length || (db.cards || []).some(c => c.src && c.src !== c.topic) || (db.myQs || []).some(q => q.src)), exam: !!db.examDate, q: !!(db.history || []).length };
  // Three of the four, or a week of using Mess, is started (30 Dec 2026: students 900 answers in still had this list on Home).
  if (Object.values(did).filter(Boolean).length > 2 || (db.history || []).some(h => h && h.d && daysSince(String(h.d).slice(0, 10)) > 7)) return '';
  const f = firstStory(), items = [f ? ['topic', f.steps ? 'Read your first story' : 'Open your first topic', `${esc(f.n)}, ${f.steps ? firstSay(f) : 'for your notes and lectures'}`, 'topicopen', f.n, `<button class="tlink s" data-a="go" data-v="Topics">${firstOr(f)}</button>`] : ['topic', 'Open a condition', 'Notes, questions and cards, all on one page', 'go', 'Topics'], ['q', 'Try a few questions', 'They count towards your stats', 'starttry', ''], ['bring', 'Bring in what you already have', 'Cards, notes or questions from NotebookLM, Quizlet, Anki or any AI', 'lecopen', ''], ['exam', 'Add your exam date', 'So Home counts down and plans around it', 'startexam', '']];
  // The Carry on card already offers one when there's nothing to carry on: don't ask twice.
  const shown = !all && carryShown() && !carryList().length ? items.filter(([k]) => k !== 'topic') : items;
  if (shown.every(([k]) => did[k])) return '';
  return `<section class="tsec starthere" aria-label="Start here"><button class="xsec" data-a="startdone" aria-label="Hide this">×</button><h2>Start here</h2>${shown.map(([k, t, d, a, v, or]) => `<div class="task ${did[k] ? 'done' : ''}" style="opacity:1"><span class="dot"></span><span class="grow"><span style="display:block">${t}</span><small class="m">${d}</small>${or || ''}</span>${did[k] ? '' : `<button class="btn sm" data-a="${a}" data-v="${v}">Go →</button>`}</div>`).join('')}</section>`;
}
// One task in the plan, and the one Mess adds for the weakest area (Plan here; Today on a phone, phonehome.js).
const taskRow = (t, i) => { const r = taskRoute(t); return `<div class="task ${t.done ? 'done' : ''}" data-id="${i}"><button class="taskb" data-a="tasktoggle" data-v="${i}" aria-pressed="${t.done}"><span class="dot"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 7 12l5.5-7"/></svg></span><span><span class="tt">${esc(t.t)}</span>${t.sub ? `<br><small class="m">${esc(t.sub)}</small>` : ''}</span></button>${r && !t.done ? `<button class="taskgo" data-a="${r === 'Placement' ? 'taskplace' : 'taskgo'}" data-v="${r === 'Placement' ? esc(t.t) : r}" title="Open ${esc(r.replace('/', ': '))}">Go →</button>` : ''}</div>`; };
const taskLater = (t) => /^\d{8}$/.test(t.day || '') && t.day > todayKey(); // a to-do put on a later day waits for it
const lowTaskOn = (low) => !!low && low[1] < SCORE_FINE && db.lowSkip !== todayKey() + low[0] && !db.tasks.some(t => t.t.includes(low[0]));
const lowTask = (low) => `<div class="task"><button class="taskb" data-a="lowstrike"><span class="dot"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 7 12l5.5-7"/></svg></span><span><span class="tt">Practise ${esc(low[0])}</span><br><small class="m">Your lowest score: ${low[1]}%</small></span></button><button class="taskgo" data-a="taskgo" data-v="Practice/Questions">Go →</button></div>`;
// The laptop's Home (js/home/): fetched when a computer first opens Mess, never on a phone. Until it is here Home is a heading; if it can't be
// fetched, or the student went back to the old Home (db.lh.old), the page below is Home as before.
let LH_LOAD = null, LH_OFF = false;
const lhWant = () => !isPhone() && !ui.todayEdit && !LH_OFF && !(db.lh && typeof db.lh === 'object' && db.lh.old === true), lhHere = () => typeof lhHome === 'function';
function lhLoad() {
  if (LH_LOAD || !lhWant()) return LH_LOAD; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/home/lhome.css'; const css = new Promise((ok, no) => { l.onload = ok; l.onerror = no; }); document.head.append(l);
  return LH_LOAD = Promise.all([css, ...['lhgrid', 'lhopts', 'lhline', 'lhnow', 'lhfacts'].map(n => loadScript('js/home/' + n + '.js', () => n === 'lhline' && typeof lhLine === 'function'))]).then(() => loadScript('js/home/lhome.js', lhHere)).then(() => Promise.all(['lhday', 'lhbox'].map(n => loadScript('js/home/' + n + '.js', () => false)))).then(() => { LH_READY = true; if (ui.page === 'Today') render(); }, () => { l.remove(); LH_OFF = true; if (ui.page === 'Today') render(); setTimeout(() => { LH_LOAD = null; LH_OFF = false; }, 30000); });
}
let LH_READY = false;
// Someone new: Home's boxes say what goes in them (js/tips.js, fetched only for them). Kept for as long as db.tips is there.
let TP_LOAD = null, TP_OFF = false;
function tpWant() { return !SAMPLE && !TP_OFF && (!db.setupDone || !!db.tips); }
function tpLoad() {
  if (TP_LOAD) return TP_LOAD; const l = document.createElement('link'), css = new Promise((ok) => { l.onload = l.onerror = ok; }); l.rel = 'stylesheet'; l.href = 'js/tips.css'; document.head.append(l);
  return TP_LOAD = Promise.all([css, loadScript('js/tips.js', () => false)]).then(() => { if (ui.page === 'Today') render(); }, () => { TP_OFF = true; if (ui.page === 'Today') render(); });
}
const tpHere = () => typeof tpOn === 'function' && tpWant();
document.addEventListener('DOMContentLoaded', () => { if (tpWant()) tpLoad(); });
document.addEventListener('DOMContentLoaded', lhLoad); addEventListener('resize', lhLoad);
function today() {
  if (tpWant() && typeof tpOn !== 'function') { tpLoad(); return `<h1 class="s m" style="font:400 15px Outfit,sans-serif" role="status">Opening Home…</h1>`; }
  if (lhWant()) { if (LH_READY) return lhHome(); lhLoad(); return `<h1 class="s m" style="font:400 15px Outfit,sans-serif" role="status">Opening Home…</h1>`; }
  if (db.todayOn.fix === undefined) db.todayOn.fix = true;
  if (db.todayOn.pickup === undefined) db.todayOn.pickup = true;
  if (db.todayOn.play === undefined) db.todayOn.play = true;
  const on = db.todayOn, low = lowest(), next = db.tasks.find(t => !t.done && !taskLater(t));
  const nm = (db.profile.name || '').trim(), hr = new Date().getHours(), hello = nm && !phHome() && ui.hello !== 'done' ? `${hr < 5 ? 'Still up' : hr < 12 ? 'Morning' : hr < 18 ? 'Afternoon' : 'Evening'}, ${esc(nm)}${hr < 5 ? '?' : '.'}` : '';
  if (hello && !ui.hello) { ui.hello = 'on'; setTimeout(() => { ui.hello = 'done'; const h = $('#hhead'); if (!h) return; h.classList.add('helloout'); setTimeout(() => { if ($('#hhead') && !$('#lhome')) render(); }, 320); }, 2600); }
  const allDone = db.tasks.length && db.tasks.every(t => t.done);
  const head = allDone ? `All done${nm ? ', ' + esc(nm) : ''}.` : low ? `${esc(low[0].split(/[ ,]/)[0])} first.` : next ? `Next: ${esc(next.t)}.` : "What's today looking like?";
  const ed = db.examDate ? new Date(db.examDate) : null, edays = ed && !isNaN(ed) ? Math.ceil((ed - Date.now()) / 864e5) : null, when = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (edays > 0 ? `, ${edays} ${edays === 1 ? 'day' : 'days'} to exams` : examToday() ? ', exam day' : '');
  const rem = reminders(), r = rem.length ? rem[new Date().getDate() % rem.length] : null;
  const close = (k) => `<button class="xsec" data-a="secoff" data-v="${k}" aria-label="Remove this section">×</button>`;
  const custom = ui.todayEdit ? `<section class="custom" aria-label="Customise Home"><div class="chead"><h2>Customise Home</h2><div class="row" style="gap:6px">${ui.mcp ? '<button class="btn sm" data-a="appsopen">Connect apps</button>' : ''}${isPhone() ? '' : '<button class="btn sm" data-a="lhnew">Use the new Home</button>'}<button class="btn sm" data-a="lookgo">Colours</button><button class="btn sm pri" data-a="todayedit">Done</button></div></div>${homeTiles(on)}${typeof gameFavPick === 'function' ? gameFavPick('Favourite games. Star one and it sits on Home.') : ''}${on.day ? `<div class="cview" role="group" aria-label="Show your day as"><span>Your day as</span>${[...(isPhone() ? [['', 'List']] : []), ['bar', 'Bar'], ['tl', 'Timeline']].map(([v, l]) => `<button class="${(db.dayView || (isPhone() ? '' : 'bar')) === v ? 'on' : ''}" aria-pressed="${(db.dayView || (isPhone() ? '' : 'bar')) === v}" data-a="dayview" data-v="${v}">${l}</button>`).join('')}</div>` : ''}</section>` : '';
  const fix = on.fix ? fixBox() : '';
  const main = [
    on.day ? `<section aria-label="Your day" class="tsec">${close('day')}<h2>Your day</h2>${dayBar()}${dayBox()}<details class="dd ddinline" style="margin-top:8px" ${db.dayUsed ? '' : 'open'}><summary class="tlink s">+ Add to your day</summary><div class="row" style="flex-wrap:nowrap;margin-top:8px;max-width:520px"><input class="f grow" id="dayin" aria-label="Add to your day" placeholder="${db.dayUsed ? 'Like 3pm teaching for 2 hours' : 'Try: 3pm teaching for 2 hours'}" data-enter="dayadd"><button class="icob btn" data-a="dayadd" title="Add to your day" aria-label="Add to your day">${PLUS}</button></div></details><p class="s" id="daynote" style="color:var(--onwarm);margin:6px 0 0"></p></section>` : '',
  ].join('');
  const plan = on.plan ? `<section aria-label="Plan" class="tsec">${close('plan')}<h2>Plan</h2>${db.tasks.map((t, i) => [t, i]).filter(([t]) => !taskLater(t)).sort((a, b) => a[0].done - b[0].done).map(([t, i]) => taskRow(t, i)).join('')}${db.tasks.some(t => t.done) ? `<div class="s m taskfoot">${db.tasks.every(t => t.done) ? "That's everything." : db.tasks.filter(t => t.done).length + ' done'} <button class="lockbtn" style="display:inline;margin:0 0 0 6px;font-weight:500" data-a="taskclear">Clear</button></div>` : ''}${lowTaskOn(low) ? lowTask(low) : ''}<div class="taskaddrow"><span class="dot addot" aria-hidden="true"></span><input id="taskin" aria-label="Add a task" placeholder="Add a task" autocomplete="off" data-enter="taskadd"></div></section>` : '';
  const side = [
    on.calendar ? (SAMPLE && !ui.mcp ? sampleCal(close('calendar')) : ui.mcp ? calCard(close('calendar')) : `<div class="card tsec">${close('calendar')}<h2>Your calendar</h2><p class="s m">Add a calendar file from Google, Outlook, Apple or your uni timetable, and today's events go on your day bar.</p>${icsPick('Add a calendar file')}${calMore(false)}<p class="s" id="icsnote" style="color:var(--muted);margin:7px 0 0">${esc(ui.icsNote || '')}</p></div>`) : '',
    on.email ? (SAMPLE && !ui.mcp ? sampleMail(close('email')) : ui.mcp ? mailCard(close('email')) : `<div class="card tsec">${close('email')}<h2>Email shortcut</h2><p class="s m">Opens your inbox in a new tab. Mess doesn't read your email.</p><div class="row"><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="https://mail.google.com/" target="_blank" rel="noopener">Gmail ↗</a><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="https://outlook.office.com/mail/" target="_blank" rel="noopener">Outlook ↗</a></div>${mailMore(true, 2)}</div>`) : '',
    on.exam ? `<div class="card tsec">${close('exam')}<h2>Your exams</h2>${db.examDate ? `<div class="row" style="flex-wrap:nowrap;justify-content:space-between"><b style="font-size:20px;font-weight:600">${esc(examSay())}</b><button class="icob btn" data-a="examnew" title="Change the date" aria-label="Change the date">${PEN}</button></div>` : `<div class="row" style="flex-wrap:nowrap"><input class="f grow" id="examin" aria-label="Your exam dates" placeholder="e.g. written in March" data-enter="examadd"><button class="icob btn" data-a="examadd" title="Add this exam date" aria-label="Add this exam date">${PLUS}</button></div>`}</div>` : '',
    on.lowest ? `<div class="card tsec">${close('lowest')}<div class="s m">Weakest topic</div>${low ? `<div style="font-size:18px;font-weight:500;margin:6px 0 2px">${esc(low[0])}</div><div class="s m" style="margin-bottom:10px">${low[1]}% so far</div><button class="btn" style="min-height:36px" data-a="qgo2" data-v="${esc(low[0])}">Practise it</button>` : `<p style="margin:6px 0 10px">Add your results to see this.</p><button class="btn" style="border-color:currentColor" data-a="go" data-v="Gaps">See how it’s going →</button>`}</div>` : '',
    on.cards ? `<div class="card tsec">${close('cards')}<div class="s m">Flashcards</div><div style="font-size:18px;font-weight:500;margin:6px 0 10px">${cardsDue().length} due</div><button class="btn" style="min-height:36px" data-a="goto" data-v="Practice/Flashcards">Review</button></div>` : '',
    on.lastcase ? `<div class="card tsec">${close('lastcase')}<div class="s m">Last case</div>${db.cases[0] ? `<div style="font-size:18px;font-weight:500;margin:6px 0 10px">${esc(db.cases[0].title)}</div><button class="btn" style="min-height:36px" data-a="caseopen" data-v="${db.cases[0].id}">Open</button>` : `<p style="margin:6px 0 10px">Your newest case will show up here.</p><button class="btn" style="min-height:36px" data-a="go" data-v="Placement">Go to Placement</button>`}</div>` : '',
    on.station ? (() => { const list = stationsToday(low), st = list[(Math.floor(Date.now() / 864e5) + (ui.stShift || 0)) % list.length]; return `<div class="card tsec">${close('station')}<div class="s m">Today's station</div><div style="font-size:18px;font-weight:500;margin:6px 0 2px">${esc(st.focus)}</div><div class="s m" style="margin-bottom:10px">${list.length < allStations().length && low ? 'From ' + esc(low[0]) + ', your weakest area.' : 'A different one each day.'}</div><div class="row" style="gap:6px"><button class="btn" style="min-height:36px" data-a="topicst" data-v="${st.id}">Practise</button>${list.length > 1 ? '<button class="btn" style="min-height:36px" data-a="stnext">Another</button>' : ''}</div></div>`; })() : '',
    on.missed ? `<div class="card tsec">${close('missed')}<div class="s m">Last wrong answer</div><p style="margin:6px 0 10px">${db.missed[0] ? esc(db.missed[0]) : 'Nothing yet. Questions you get wrong show up here.'}</p><button class="btn" style="min-height:36px" data-a="goto" data-v="Practice/Questions">Questions</button></div>` : '',
    on.reminders ? `<div class="card tsec" style="background:var(--bg)">${close('reminders')}<div class="s m">Remember</div>${r ? `<div style="font-size:18px;font-weight:500;margin-top:6px">${esc(r.text)}</div>` : `<p style="margin:6px 0 10px">Add mnemonics or teaching points and they show up here.</p>`}${r && !ui.remAdd ? `<button class="icob btn" style="min-height:34px;margin-top:9px" data-a="remopen" title="Add a reminder" aria-label="Add a reminder">${PLUS}</button>` : `<div class="row" style="flex-wrap:nowrap;margin-top:9px"><input class="f grow" id="remin" aria-label="Add a mnemonic or teaching point" placeholder="e.g. DRS ABCDE" data-enter="remadd"><button class="icob btn" data-a="remadd" title="Add this reminder" aria-label="Add this reminder">${PLUS}</button></div>`}</div>` : ''
  ].filter(Boolean).map((h) => [(h.match(/data-a="secoff" data-v="(\w+)"/) || [])[1], h]).sort((a, b) => sideRank(a[0]) - sideRank(b[0])).map((x) => x[1]).reduce((acc, h, k, all) => ui.todayEdit || phHome() || all.length <= 4 ? acc + h : k < 3 ? acc + h : k === 3 ? acc + `<details class="dd ddinline sidemore"><summary class="tlink s">Show ${all.length - 3} more ▾</summary><div style="display:flex;flex-direction:column;gap:14px;margin-top:10px">` + h + (k === all.length - 1 ? '</div></details>' : '') : acc + h + (k === all.length - 1 ? '</div></details>' : ''), '');
  if (phHome()) return phoneHome({ low, edays, side, games: on.play && typeof homeHosp === 'function' ? homeHosp(close('play')) : '' });
  return `<div class="row" style="justify-content:space-between;align-items:flex-start"><div class="s m">${when}</div>${ui.todayEdit ? '' : `<button class="icob btn" data-a="todayedit" title="Customise" aria-label="Customise this page">${TUNE}</button>`}</div><h1 style="font-size:clamp(40px,6vw,72px);margin:12px 0 26px"><span class="hl" id="hhead">${ui.todayEdit ? 'Your Home' : hello || head}</span></h1>${dayOne() ? `${keepNudge()}${startHere(true)}<p class="s m dayone">More shows up here as you use Mess: what to carry on with, what's due, your plan.</p>` : `${custom}${typeof petHome === 'function' ? petHome() : ''}${pickUp()}${keepNudge()}${startHere()}${on.play && typeof homeHosp === 'function' ? homeHosp(ui.todayEdit ? '' : close('play')) : ''}${fix}${main}<div class="cols" style="margin-top:30px">${plan ? `<div class="c3">${plan}</div>` : ''}${side ? `<aside class="c2" style="display:flex;flex-direction:column;gap:14px">${side}</aside>` : ''}</div>${!on.fix && !on.day && !on.plan && !side ? '<div class="empty">A clean page. Add sections any time.</div>' : ''}`}`;
}
// 9 Dec 2026 (Sofia: "work more like app icons on the page of a phone like bubbles... cant move around that easy on a list"):
// Customise Home is two grids of icon tiles. On your Home: hold and drag to move (pointer events, so touch and mouse), or
// focus one and use the arrow keys; − takes it off. Add to Home: + puts it back. Your day, Plan and Pick up always lead Home,
// so their tiles sit first and do not move; everything after them is in the order of the tiles.
const PINNED = ['day', 'plan', 'pickup', 'play'];
const TILE_NAME = { pickup: 'Pick up', play: 'Games', day: 'Your day', plan: 'Plan', calendar: 'Calendar', email: 'Email', exam: 'Exam countdown', lowest: 'Weakest topic', cards: 'Cards due', station: 'Station of the day', fix: 'Got one wrong?', missed: 'Last wrong answer', lastcase: 'Last case', reminders: 'Reminders' };
function homeTiles(on) {
  const t = (k, isOn) => { const nm = TILE_NAME[k] || k, pin = PINNED.includes(k); return `<li class="htile${pin ? ' pin' : ''}" data-k="${k}"${isOn ? '' : ` data-a="secon" data-v="${k}"`}${isOn && !pin ? ` tabindex="0" aria-label="${esc(nm)}. Hold and drag, or use the arrow keys, to move it."` : ''}><span class="hic"><svg viewBox="0 0 24 24" aria-hidden="true">${DOODLE[k] || '<circle cx="12" cy="12" r="7"/>'}</svg></span><span class="hl2">${esc(nm)}</span><button class="hbadge ctog" data-a="${isOn ? 'secoff' : 'secon'}" data-v="${k}" aria-label="${isOn ? 'Take ' + esc(nm) + ' off Home' : 'Add ' + esc(nm) + ' to Home'}">${isOn ? '−' : '+'}</button></li>`; };
  const all = SKETCHES.map(x => x[0]).filter(k => k !== 'play' || (typeof gameFavs === 'function' && gameFavs().length)) /* no Games tile until a game is starred: the band would be empty */, mine = [...PINNED.filter(k => on[k] && all.includes(k)), ...SIDE_KEYS().filter(k => on[k] && all.includes(k))], rest = all.filter(k => !on[k]);
  return `<p class="s m" style="margin:0 0 10px">Hold and drag to move. Your day, Plan and Pick up always come first.${isPhone() ? ' The rest open from the “More on Home” row.' : ''}</p><h3 class="hgh">On your Home</h3><ol class="htiles" id="hton">${mine.map(k => t(k, true)).join('') || '<li class="s m">Nothing yet. Add some below.</li>'}</ol>${rest.length ? `<h3 class="hgh">Add to Home</h3><ol class="htiles tray">${rest.map(k => t(k, false)).join('')}</ol>` : ''}`;
}
// The order of the movable tiles is saved as db.sideOrder (the cards' order on Home), with any tile that is off kept after them.
function tilesSave() { const g = document.getElementById('hton'); if (!g) return; const vis = [...g.querySelectorAll('.htile:not(.pin)')].map(x => x.dataset.k); db.sideOrder = [...vis, ...SIDE_KEYS().filter(k => !vis.includes(k))]; save(); }
document.addEventListener('pointerdown', (e) => {
  const li = e.target.closest && e.target.closest('#hton .htile:not(.pin)'); if (!li || e.target.closest('.hbadge') || e.button > 0) return;
  const g = li.parentNode, r = li.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, x0 = e.clientX, y0 = e.clientY; let gh = null;
  const mv = (ev) => {
    if (!gh) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return; gh = li.cloneNode(true); gh.classList.add('hghost'); gh.style.width = r.width + 'px'; document.body.appendChild(gh); li.classList.add('hdrag'); }
    ev.preventDefault(); gh.style.left = ev.clientX - dx + 'px'; gh.style.top = ev.clientY - dy + 'px';
    const over = document.elementFromPoint(ev.clientX, ev.clientY), t = over && over.closest('#hton .htile:not(.pin)');
    if (t && t !== li) { const kids = [...g.children]; g.insertBefore(li, kids.indexOf(t) > kids.indexOf(li) ? t.nextSibling : t); }
  };
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (!gh) return; gh.remove(); li.classList.remove('hdrag'); tilesSave(); render(); };
  addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
document.addEventListener('keydown', (e) => {
  const li = e.target.closest && e.target.closest('#hton .htile:not(.pin)'); if (!li) return; const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (!d) return;
  e.preventDefault(); const sib = d < 0 ? li.previousElementSibling : li.nextElementSibling; if (!sib || sib.classList.contains('pin')) return;
  li.parentNode.insertBefore(li, d < 0 ? sib : sib.nextSibling); const k = li.dataset.k; tilesSave(); render(); const n = document.querySelector(`#hton .htile[data-k="${k}"]`); if (n) n.focus();
});
const SIDE_KEYS = () => { const o = db.sideOrder || []; return [...o, ...SKETCHES.map(x => x[0]).filter(k => !['day', 'plan', 'pickup', 'play'].includes(k) && !o.includes(k))]; };
const sideRank = (k) => { const i = SIDE_KEYS().indexOf(k); return i < 0 ? 99 : i; };
function stationsToday(low) { const all = allStations(); if (!low) return all; const hit = all.filter(st => topicsIn(st.focus + ' ' + st.teach.dx).some(n => areaOf(n) === low[0])); return hit.length ? hit : all; }
Object.assign(act, {
  hfindgo: (v) => { if (!TOPICS.has(v)) { if (PRACTICE.has(v)) { ui.hfindQ = ''; act.practiceopen(v); } return; } ui.hfindQ = ''; go('Topics'); act.topicopen(v); },
  hfindfirst: () => { if (!ui.hfindQ) return; const b = document.querySelector('#hfindout .hfindhit'); if (!b) return; if ('near' in b.dataset) b.focus(); else b.click(); }, // Enter opens the first, but never a guess
  hfindsym: (v) => { ui.hfindQ = ''; act.symopen(v); },
  hfindin: () => { const q = ui.hfindQ; ui.hfindQ = ''; ui.topic = ui.ptopic = ui.tsym = null; ui.tq = q; go('Topics'); },
  pickup: () => { const r = db.resume; if (!r || !TOPICS.has(r.n)) return; const k = r.step || 0; act.topicopen(r.n); if (k > 0) setTimeout(() => { const el = document.getElementById('sstep' + k); if (el) el.scrollIntoView({ block: 'start' }); }, 80); },
  dayadd: async () => { const raw = val('dayin'); if (!raw) return needText('dayin', 'Type what is on and when first, like 3pm teaching.'); const on = await dayRead(raw), p = parseDay(on ? on.rest : raw); if (!p) { const n = $('#daynote'); if (n) n.textContent = 'Add a time and what it is, like 2pm teaching.'; return; } if (p.label) p.label = p.label.charAt(0).toUpperCase() + p.label.slice(1); db.day.push({ ...p, date: on ? on.date : todayKey() }); db.dayUsed = true; ui.dayOpen = null; save(); render(); if (on && on.date !== todayKey()) toast(`Added for ${on.says || 'then'} at ${hhmm(p.start)}.`); },
  secon: (k) => { db.todayOn[k] = true; save(); render(); },
  secoff: (k) => { db.todayOn[k] = false; save(); render(); },
  examnew: () => { const was = db.examDate; db.examDate = ''; save(); render(); const e = $('#examin'); if (e) e.focus(); undoToast('Date cleared.', () => { db.examDate = was; }); },
  examadd: () => { const t = val('examin'); if (!t) return needText('examin', 'Type when it is first.'); db.examDate = t; if (PH_SHEET === 'exam') phShut(false); save(); render(); },
  dayopen: (v) => { ui.dayOpen = ui.dayOpen === +v ? null : +v; const f = document.activeElement; if (f && f.blur) f.blur(); render(); },
  dayclose: () => { ui.dayOpen = null; render(); },
  dayrm: (v) => { db.day.splice(+v, 1); ui.dayOpen = null; save(); render(); },
  taskadd: () => { const t = val('taskin'); if (!t) return needText('taskin', 'Type the task first.'); db.tasks.push({ t, done: false }); save(); render(); },
  tasktoggle: (v) => { const t = db.tasks[+v]; t.done = !t.done; save(); const b = $(`.task[data-id="${v}"]`); if (b) { b.classList.toggle('done', t.done); b.querySelector('.taskb').setAttribute('aria-pressed', t.done); const g = b.querySelector('.taskgo'); if (g) g.style.visibility = t.done ? 'hidden' : ''; } clearTimeout(ui.taskT); ui.taskT = setTimeout(settleTasks, 850); },
  taskplace: (t) => { ui.prFor = { t }; goTo('Placement'); }, // the note box says which to-do it is for (rdFor, ready.js)
  taskgo: (v) => { if (v === 'Practice/Questions') ui.q.stage = 'start'; goTo(v); },
  lowstrike: () => { const low = lowest(); if (!low) return; db.lowSkip = todayKey() + low[0]; db.tasks.push({ t: 'Practise ' + low[0], sub: 'Your lowest score: ' + low[1] + '%', go: 'Practice/Questions', done: false }); const i = db.tasks.length - 1; save(); render(); requestAnimationFrame(() => requestAnimationFrame(() => act.tasktoggle(i))); }
});
Object.assign(act, {
  secadd: () => { const t = val('secadd'); if (!t) return; db.layout = [...db.layout, ['x' + Date.now(), t, '']]; save(); render(); }
});
Object.assign(act, {
  taskclear: () => { db.tasks = db.tasks.filter(t => !t.done); save(); render(); }
});
Object.assign(act, {
  backuplater: () => { db.backupLater = new Date().toISOString().slice(0, 10); save(); render(); },
  startdone: () => { db.startDone = true; save(); render(); },
  starttry: () => { go('Practice'); ui.mode = 'Questions'; ui.q.stage = 'start'; render(); },
  startexam: () => { db.todayOn.exam = true; save(); render(); if (!$('#examin') && phHome()) act.phadd('exam'); setTimeout(() => { const e = $('#examin'); if (e) { e.scrollIntoView({ block: 'center' }); e.focus(); } }, 50); }
});
Object.assign(act, {
  dayview: (v) => { db.dayView = v; save(); render(); }
});
Object.assign(act, {
  remopen: () => { ui.remAdd = true; render(); const n = $('#remin'); if (n) n.focus(); },
  remadd: () => { const t = val('remin'); if (!t) return; db.memory.push({ text: t, name: '', folder: 'Mnemonics and teaching points' }); ui.remAdd = false; save(); render(); }
});
Object.assign(act, {
  lhnew: () => { db.lh = Object.assign({}, db.lh, { old: false }); ui.todayEdit = false; save(); render(); },
  // Its own step in the browser's history, so Back means Done, as the Home tab does (go(), flow.js; popstate, route.js).
  todayedit: () => { ui.todayEdit = !ui.todayEdit; render(); if (typeof routeOn !== 'function' || !routeOn()) return; if (ui.todayEdit) history.pushState({ arrange: 1 }, ''); else if (history.state && history.state.arrange) history.back(); }
});

// The made-up student shows connected apps as they'd look once linked: events from Google Calendar on the day bar
// (next to the ones they typed in themselves) and a few unread emails. Labelled as examples; nothing is fetched.
function sampleCal(x) { const k = todayKey(), cal = (db.day || []).filter(d => d.date === k && d.fromCal), mine = (db.day || []).filter(d => d.date === k && !d.fromCal);
  return `<div class="card tsec">${x}<h2>Your calendar</h2><p class="s m" style="margin:0 0 8px">Example: Google Calendar connected.</p><ul class="calist">${cal.map(d => `<li><span class="k cal"></span><b>${hhmm(d.start)}</b> ${esc(d.label)} <span class="m s">· Google Calendar</span></li>`).join('')}${mine.map(d => `<li><span class="k"></span><b>${hhmm(d.start)}</b> ${esc(d.label)} <span class="m s">· added by Alex</span></li>`).join('')}</ul><p class="s m" style="margin:8px 0 0">All day: Respiratory block, week 3.</p></div>`; }
function sampleMail(x) { const m = [['Placement office', 'Teaching moved to 3pm today (chest X-rays)'], ['Dr Okafor', 'Your AF case write-up: two small comments'], ['Med school', 'Portfolio sign-off closes Friday']];
  return `<div class="card tsec">${x}<h2>Email <span class="mcount">3 unread</span></h2><p class="s m" style="margin:0 0 8px">Example: Gmail connected. Mess only reads, and nothing is kept.</p><ul class="calist">${m.map(([f, t]) => `<li><b>${esc(f)}</b><br><span class="m">${esc(t)}</span></li>`).join('')}</ul></div>`; }

