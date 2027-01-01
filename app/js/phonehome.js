// Mess · phonehome.js · Home on a phone: one thing to do now, then a short list for today, on one screen.
// Sofia, 23 Dec 2026: "phone not as sleek home page ... computer fine but slightly too many features on the phone".
// Loaded after today.js, which still draws Home on a computer and Customise Home everywhere; this file only lays the same
// things out for a phone. The styles are in js/phonehome.css. Brief and research: knowledge/claude/phone-home.md (project files).
const phHome = () => ui.page === 'Today' && isPhone() && !ui.todayEdit;
// The other pages a phone lays out its own way (js/phonerest.js, fetched once Mess is open; until then, or if it never arrives, the
// page shows as on a computer). PH_ON: 0 no, 1 only the strip is gone, 2 the buddy is in the page's own header too.
let PH_ON = 0;
const phOpen = (page, k) => { if (isPhone()) ui.phs = { p: page, k }; else if (page === 'Profile') ui.meSec = k; };
const PH_IC = {
  case: '<path d="M4 7h6l2 2h8v10H4z"/>',
  bars: '<path d="M5 20v-7M12 20V5M19 20v-10"/>',
  tune: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>', plus: '<path d="M12 5v14M5 12h14"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  cards: '<rect x="3" y="6" width="14" height="12" rx="1.5"/><path d="M7 3h14v12"/>', time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', play: '<path d="M8 5v14l11-7z"/>', back: '<path d="M4 5v5h5"/><path d="M4.6 10a8 8 0 1 1-.6 4"/>', go: '<path d="m9 5 7 7-7 7"/>', fix: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/>', task: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.5"/>', miss: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>', wax: '<path d="M12 3c2 2.5 3 4 3 5.5a3 3 0 0 1-6 0C9 7 10 5.5 12 3z"/><path d="M8 13h8v8H8z"/>'
};
const phPlay = (a, v, label) => `<button class="btn pri phplay" data-a="${a}" data-v="${esc(v)}" aria-label="${esc(label)}" title="${esc(label)}">${phIc('play')}</button>`;
const phIc = (k, c) => `<svg viewBox="0 0 24 24" class="phic${c ? ' ' + c : ''}" aria-hidden="true">${PH_IC[k]}</svg>`;
const phCards = (n) => n + (n === 1 ? ' card' : ' cards');
// The line under the greeting: today's size, from the buddy's own plan (a story under way, cards due), else what is on the list.
function phLine(left) {
  const p = petPlan(), due = petDue().length, c = p.cards ? (p.cards < due ? p.cards + ' of your cards' : phCards(p.cards)) : '';
  if (p.story || c) return (p.story && c ? 'One story and ' + c : p.story ? 'One story' : c) + ' today.';
  return left ? left + (left === 1 ? ' thing' : ' things') + ' on your list.' : db.tasks.length ? "That's everything." : 'Nothing due today.';
}
// Today's rows, in order: anything else under way, cards due, what has a time, tasks, then what is over or done.
function phRows(low) {
  const on = db.todayOn, carry = carryShown() ? carryList() : [], rows = [], now = new Date(), nm = now.getHours() * 60 + now.getMinutes(), own = !phMain() && !(tpHere() && tpLeft('now')); // own: the first one has the main card to itself, so it isn't said twice
  const row = (ic, t, sub, a, v, end) => `<li><button class="phr" data-a="${a}" data-v="${esc(String(v))}">${phIc(ic)}<span>${esc(t)}${sub ? `<small>${esc(sub)}</small>` : ''}</span>${end || phIc('go', 'phgoes')}</button></li>`;
  carry.slice(own ? 1 : 0).filter(x => x.v !== 'Practice/Flashcards').forEach(x => rows.push(row(x.ic || 'play', x.t, x.sub, x.a, x.v)));
  const due = petDue().length; if (due && !on.cards && !(own && carry[0] && carry[0].v === 'Practice/Flashcards')) rows.push(row('cards', phCards(due) + ' due', '', 'goto', 'Practice/Flashcards'));
  // Someone who picked the bar or the timeline for their day keeps it, under Today; everyone else gets rows.
  const day = on.day && !phStrip() ? db.day.map((d, i) => normDay(d, i)).filter(d => d.date === todayKey()).sort((a, b) => a.start - b.start) : [], ev = (d) => row('time', d.label, d.where || '', 'dayopen', d.i, `<time>${hhmm(d.start)}</time>`);
  day.filter(d => d.end > nm).forEach(d => rows.push(ev(d)));
  const tasks = on.plan ? db.tasks.map((t, i) => [t, i]).filter(([t]) => !taskLater(t)) : [];
  tasks.filter(([t]) => !t.done).forEach(([t, i]) => rows.push(`<li>${taskRow(t, i)}</li>`));
  if (on.plan && lowTaskOn(low)) rows.push(`<li>${lowTask(low)}</li>`);
  const left = rows.length;
  day.filter(d => d.end <= nm).forEach(d => rows.push(ev(d).replace('class="phr"', 'class="phr phpast"')));
  tasks.filter(([t]) => t.done).forEach(([t, i]) => rows.push(`<li>${taskRow(t, i)}</li>`));
  return { rows, left, done: tasks.some(([t]) => t.done) };
}
// A reminder on a phone: one line under Today, one thing to press and a way to send it off (30 Dec 2026, Sofia: "Home so messy still not easy to read and scroll on my phone").
const phNudge = (say, a, label, off, offV = '', offSay = 'Later') => `<div class="nudge phnudge" role="note"><span>${say}</span><button class="btn sm" data-a="${a}">${label}</button><button class="ib" data-a="${off}" data-v="${offV}" aria-label="${offSay}" title="${offSay}">×</button></div>`;
// The strip of hours earns its room from three things on; with fewer, they are rows in Today.
const phStrip = () => !!(db.todayOn.day && db.dayView && db.day.map((d, i) => normDay(d, i)).filter(d => d.date === todayKey()).length > 2);
// The boxes added to Home, folded into one row that opens them all (the sheet below). What it says is what is in there.
let PH_SIDE = '';
function phBoxes(side) {
  PH_SIDE = side; const k = [...side.matchAll(/data-a="secoff" data-v="(\w+)"/g)].map(m => TILE_NAME[m[1]] || m[1]); if (!k.length) return '';
  return `<section class="phmoreon" aria-label="More on Home"><button class="phr" data-a="phadd" data-v="more">${phIc('cards')}<span>More on Home<small>${esc(k.length > 3 ? k.slice(0, 2).join(', ') + ' and ' + (k.length - 2) + ' more' : k.join(', '))}</small></span>${phIc('go', 'phgoes')}</button></section>`;
}
const phMain = () => typeof adMain === 'function' ? adMain() : ''; // where they usually start, once they asked Home to do that (adapt.js); what to carry on with is then a row
function phCarry() {
  if (!carryShown()) return '';
  const x = carryList()[0]; if (phMain()) return phMain();
  const f = !x && firstStory(); if (f) return `<section class="phmain phgo1 mcard" aria-label="Start"><div><span><b>${esc(f.n)}</b><small>${firstAs(f)}${f.steps ? ', ' + firstSay(f) : '. Mess hasn’t written it yet, but your notes and cards can go on it.'}</small><button class="tlink s" data-a="go" data-v="Topics">${firstOr(f)}</button></span></div>${phPlay('topicopen', f.n, (f.steps ? 'Read ' : 'Open ') + f.n)}</section>`;
  const miss = !x && missedQs().length; if (miss) return `<section class="phmain phgo1 mcard" aria-label="Start"><div><span><b>${missedName(missedQs())}</b><small>${miss} ${miss === 1 ? 'question' : 'questions'}</small></span></div>${phPlay('missnow', '', missedName(missedQs()))}</section>`;
  if (!x) return `<section class="phmain mcard" aria-label="Start"><div><span><b>${newHere() ? 'Your first topic' : 'A new topic'}</b><small>A story to read, then cards and questions on it</small></span></div><button class="btn pri" data-a="go" data-v="Topics">Pick a topic</button></section>`;
  return `<section class="phmain phgo1 mcard" aria-label="Carry on"><div>${carryRing(x.frac, x.t + '|' + x.sub)}<span><b>${esc(x.t)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span></div>${phPlay(x.a, x.v, 'Carry on: ' + x.t + (x.sub ? ', ' + x.sub : ''))}</section>`;
}
// low: the weakest area; edays: days to the exam; side: the boxes switched on in Customise Home; games: the starred games.
function phoneHome({ low, edays, side, games }) {
  const on = db.todayOn, nm = (db.profile.name || '').trim(), now = new Date(), hr = now.getHours(), first = dayOne() && !tpHere();
  const hi = (hr < 5 ? 'Still up' : hr < 12 ? 'Morning' : hr < 18 ? 'Afternoon' : 'Evening') + (nm ? ', ' + esc(nm) : '') + (hr < 5 ? '?' : '.');
  const pet = petOn(), asleep = pet && (ui.petTucked || ui.petAway), say = petHome(), T = phRows(low), rows = T.rows, all = ui.phAll;
  const lists = on.day || on.plan || rows.length, more = rows.length - 3;
  const list = lists ? `<section class="phtoday" aria-label="Today"><div class="phh"><h2>Today</h2></div><div class="phtype"><label class="phsr" for="phin">Add to today: a time makes it an event, anything else is a task</label><input id="phin" type="text" autocomplete="off" enterkeyhint="done" placeholder="3pm teaching, or a task" data-enter="phtype"><button class="phi" data-a="phtype" aria-label="Add">${phIc('plus')}</button></div><p class="phsr" id="phsaid" role="status">${esc(ui.phSaid || '')}</p>${rows.length ? `<ul class="phl">${(all ? rows : rows.slice(0, 3)).join('')}</ul>` : ''}${more > 0 ? `<button class="phmore" data-a="phmore" aria-expanded="${!!all}">${all ? 'Show less ▴' : `Show ${more} more ▾`}</button>` : ''}${T.done && (all || more < 1) ? '<button class="phmore" data-a="taskclear">Clear done tasks</button>' : ''}<button class="phmore phfix" data-a="phadd" data-v="fix">Got something wrong?</button></section>` : '';
  const pinned = first && db.firstPick && firstStory(), start = tpHere() ? '' : first ? startHere(!pinned) : startHere(), lost = typeof damagedGet === 'function' && !!damagedGet(); /* work that could not be read is said first */ // what they pinned on the first opening's board is the one main thing
  return `<div class="phtop"><p>${now.toLocaleDateString('en-GB', { weekday: 'short' })} ${now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}${edays > 0 ? ` · ${edays} ${edays === 1 ? 'day' : 'days'} to exams` : examToday() ? ' · Exam day' : ''} <span class="wiptag wipoff" id="phoff"${navigator.onLine === false ? '' : ' hidden'}>Offline</span></p>${!pet ? `<button class="phi tpask" data-a="ask" aria-label="Ask or search">${phIc('help')}</button>` : ''}<button class="phi" data-a="todayedit" aria-label="Make it yours: arrange Home">${phIc('tune')}</button></div>
<div class="phhi">${pet ? `<button data-a="ask" aria-label="${petAskLabel(asleep)}">${petImg(db.pet.kind, asleep ? 'sleep' : 'hello', 1)}</button>` : ''}<div><h1><span class="hl" id="hhead">${hi}</span></h1>${say || first || tpHere() && tpHas() ? '' : `<p>${phLine(T.left)}</p>`}</div>${pet ? `<button class="phi phwax" data-a="petfocus" aria-label="Light a candle: the focus timer" title="Focus timer">${phIc('wax')}</button>` : ''}</div>
${say}${tpHere() && tpPhone(list, rows) ? tpPhone(list, rows) + keepNudge() + games : first ? `${pinned ? phCarry() : ''}${keepNudge()}${start}${games}<p class="s m dayone">More shows up here as you use Mess: what to carry on with, what's due, your plan.</p>` : `${phCarry()}${typeof adHome === 'function' ? adHome() : ''}${lost ? keepNudge() : ''}${rows.length ? list + start : start + list}${tpHere() && !tpHas() ? tpScore() : ''}${lost || start ? '' : keepNudge()}${phStrip() ? `<section aria-label="Your day" class="tsec phday"><h2>Your day</h2>${dayBar()}</section>` : ''}${games}${phBoxes(side)}`}`;
}

// Typed straight into Today: "3pm teaching for 2 hours" is an event, "read chapter 3" a task. Only something that reads as a time of day
// counts (3pm, 15:30, at 3, 9-5 at the start), and it goes first so parseDay can't take another number for it ("2 cases by 5pm").
function phParse(raw) {
  const m = /\b\d{1,2}(?::|\.)[0-5]\d\b(?!\s*(?:mg|g|ml|l|%|kg))|\b\d{1,2}\s*(?:[-–]|to|until)\s*\d{1,2}\s*(?:am|pm)\b|\b\d{1,2}\s*(?:am|pm)\b|\bat\s+\d{1,2}\b|^\d{1,2}\s*(?:[-–]|to|until)\s*\d{1,2}\b/i.exec(raw); if (!m) return null;
  const pre = raw.slice(0, m.index), p = parseDay(/\d/.test(pre) ? raw.slice(m.index) + ' ' + pre.replace(/\b(by|at|from)\s*$/i, '') : raw);
  return p && p.start < 1440 && p.label ? p : null;
}
// ---------- the sheet: something I got wrong, and the details of something with a time.
let PH_SHEET = '', PH_KEY = '', PH_FROM = null;
const PH_FORM = {
  fix: ['Got something wrong?', () => fixForm()],
  day: ['On today', () => dayBox()],
  exam: ['Your exam date', () => `<div class="row" style="flex-wrap:nowrap"><input class="f grow" id="examin" aria-label="Your exam date" placeholder="e.g. written in March" data-enter="examadd"><button class="icob btn pri" data-a="examadd" title="Add this exam date" aria-label="Add this exam date">${PLUS}</button></div>`],
  more: ['More on Home', () => `<div class="phside">${PH_SIDE}</div>`]
};
function phShut(back) { const b = document.getElementById('phsheet'); PH_SHEET = PH_KEY = ''; ui.dayOpen = null; if (!b) return; b.remove(); const t = back !== false && PH_FROM && [...document.querySelectorAll(`#app [data-a="${PH_FROM[0]}"]`)].find(x => (x.dataset.v || '') === PH_FROM[1]); if (t) t.focus({ preventScroll: true }); }
function phPaint() {
  if (!phHome()) { if (document.getElementById('phsheet')) phShut(false); PH_SHEET = ''; return; }
  if (ui.dayOpen !== undefined && ui.dayOpen !== null && db.day[ui.dayOpen]) PH_SHEET = 'day'; else if (PH_SHEET === 'day') return phShut();
  if (PH_SHEET === 'more' && !PH_SIDE) return phShut(); if (!PH_SHEET) return;
  let b = document.getElementById('phsheet'); const key = PH_SHEET + '|' + (PH_SHEET === 'more' ? PH_SIDE : PH_SHEET === 'fix' ? ui.fixFrom || 'q' : ui.dayOpen), [h, body] = PH_FORM[PH_SHEET];
  if (b && key === PH_KEY) { // the same form after a redraw: nothing typed is touched, but an end time Mess moved is shown
    if (PH_SHEET === 'day') { const t = document.createElement('template'); t.innerHTML = body(); t.content.querySelectorAll('[data-dayf]').forEach(n => { const m = document.getElementById(n.id); if (m && m !== document.activeElement) m.value = n.value; }); } return;
  }
  const kept = b ? [...b.querySelectorAll('input[id]')].map(n => [n.id, n.value]) : []; PH_KEY = key;
  if (!b) { b = document.createElement('div'); b.id = 'phsheet'; b.className = 'overlay'; b.addEventListener('click', (e) => { if (e.target === b) phShut(); }); document.body.append(b); }
  b.innerHTML = `<div class="mbox phsheet" role="dialog" aria-modal="true" aria-labelledby="phsh"><div class="ihead"><h2 id="phsh" tabindex="-1">${h}</h2><button class="ib" data-a="phshut" aria-label="Close">×</button></div>${body()}</div>`;
  kept.forEach(([id, v]) => { const n = document.getElementById(id); if (n) n.value = v; });
  (PH_SHEET !== 'fix' ? b.querySelector('#phsh') : b.querySelector('input')).focus({ preventScroll: true });
}
const tmrwKey = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0'); };
Object.assign(act, {
  phadd: (k) => { PH_FROM = ['phadd', k]; PH_SHEET = k; phPaint(); },
  phtype: async () => {
    const raw = val('phin'); if (!raw) return needText('phin', 'Type what is on, or a task, first.'); const on = await dayRead(raw), /* a day in the words: tomorrow, Friday, 12 March */ p = on && on.due ? null : phParse(on ? on.rest : raw), at = new Date(), next = !!p && !on && at.getHours() > 19 && p.start < at.getHours() * 60 + at.getMinutes() && !/\b(today|tonight)\b/i.test(raw), /* in the evening, a time that has gone is tomorrow's, as on a computer */ n = document.querySelectorAll('.phtoday .phl > li').length;
    if (p) { db.day.push({ ...p, label: p.label.charAt(0).toUpperCase() + p.label.slice(1), date: on ? on.date : next ? tmrwKey() : todayKey() }); db.dayUsed = db.todayOn.day = true; } else { db.tasks.push({ t: raw, done: false }); db.todayOn.plan = true; }
    ui.dayOpen = null; ui.phAll = ui.phAll || n > 2; const when = next ? 'tomorrow' : p && on && on.date !== todayKey() ? on.says : ''; ui.phSaid = p ? `Added ${when ? 'for ' + when + ' ' : ''}at ${hhmm(p.start)}.` : 'Task added.'; save(); render(); if (when) toast(ui.phSaid); ui.phSaid = ''; const b = document.getElementById('phin'); if (b) b.focus({ preventScroll: true });
  },
  phshut: () => phShut(),
  phmore: () => { ui.phAll = !ui.phAll; render(); const b = document.querySelector('[data-a="phmore"]'); if (b) b.focus({ preventScroll: true }); }
});
{ const open = act.dayopen; act.dayopen = (v) => { if (phHome()) PH_FROM = ['dayopen', String(v)]; return open(v); }; }
{ const base = act.fixgo; act.fixgo = () => { const typed = ['fixin', 'fixright'].some(id => { const n = document.getElementById(id); return n && n.value.trim(); }); base(); /* val() empties a box, so only look */ if (PH_SHEET === 'fix' && typed) phShut(false); }; }
// After every draw (boot.js): whether this is a phone's Home, and the sheet if one is open.
function phAfter() { document.body.classList.toggle('phome', phHome() && !ui.tour); document.body.classList.toggle('phpg', PH_ON === 2 && !ui.tour); phDock(); phPaint(); }
// The buddy in the page's own header takes the place of the floating one. A story is long, so once its header has scrolled away the floating one
// is there (25 Dec 2026: it used to float from the start, on the first words of 20 of the 67 stories). It stays out of the way while you read down,
// and comes when you scroll back up a little or reach the end, so it never sits on the words being read (28 Dec 2026).
let PH_UP_AT = 0, PH_DOWN = true;
function phWay() { const y = Math.max(0, scrollY), end = y + innerHeight > document.documentElement.scrollHeight - 60; if (end) PH_DOWN = false; else if (y > PH_UP_AT + 6) PH_DOWN = true; else if (y < PH_UP_AT - 14) PH_DOWN = false; else if (PH_DOWN ? y < PH_UP_AT : y > PH_UP_AT) return; PH_UP_AT = y; } // measured from the furthest point reached, so a slow end to a flick counts
function phDock() {
  if (ui.askOpen) { PH_DOWN = false; PH_UP_AT = scrollY; } // once its chat shuts it is still there, until you read on
  const b = document.querySelector('#app .phask'), on = !!b && !(ui.page === 'Topics' && !PH_ON && b.getBoundingClientRect().bottom < 0 && !PH_DOWN), c = document.body.classList; if (c.contains('phdock') === on) return;
  c.toggle('phdock', on); if (!on && b) { ui.askBack = true; try { askDodge(); } catch (e) { } ui.askBack = false; }
}
addEventListener('scroll', () => { if (ui.page === 'Topics' && isPhone()) { phWay(); phDock(); } }, { passive: true });
let PH_LOAD = null;
function phLoad() {
  if (PH_LOAD || !isPhone()) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/phonerest.css'; const css = new Promise((ok, no) => { l.onload = ok; l.onerror = no; }); document.head.append(l);
  PH_LOAD = css.then(() => loadScript('js/ways.js', () => typeof waySheet === 'function')).then(() => loadScript('js/adapt.js', () => typeof adPaint === 'function')).then(() => loadScript('js/phonerest.js', () => typeof phSheets === 'function')).then(() => { if (!/^(intro|setup)$/.test(ui.page) && !(ui.page === 'Practice' && !ui.prHome) && !(ui.page === 'Topics' && ui.topic)) render(); }).catch(() => { l.remove(); setTimeout(() => { PH_LOAD = null; }, 5000); });
}
document.addEventListener('DOMContentLoaded', phLoad); addEventListener('resize', phLoad);
// The same for a computer: Learn, How it's going and You, each on one screen (js/home/lpages.js).
let LP_LOAD = null;
function lpLoad() {
  if (LP_LOAD || isPhone()) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/home/lpages.css'; const css = new Promise((ok, no) => { l.onload = ok; l.onerror = no; }); document.head.append(l);
  LP_LOAD = css.then(() => loadScript('js/ways.js', () => typeof waySheet === 'function')).then(() => loadScript('js/adapt.js', () => typeof adPaint === 'function')).then(() => loadScript('js/home/lpages.js', () => typeof lpMe === 'function')).then(() => loadScript('js/home/lpstory.js', () => typeof lsLay === 'function')).then(() => loadScript('js/home/lpprac.js', () => typeof lqLay === 'function')).then(() => { if (/^(Gaps|Profile|Topics|Practice|Placement)$/.test(ui.page) && !ui.tnew && !ui.tfedit) render(); }).catch(() => { l.remove(); setTimeout(() => { LP_LOAD = null; }, 5000); });
}
document.addEventListener('DOMContentLoaded', lpLoad); addEventListener('resize', lpLoad);
for (const ev of ['online', 'offline']) addEventListener(ev, () => { const t = document.getElementById('phoff'); if (t) t.hidden = ev === 'online'; });
document.addEventListener('keydown', (e) => {
  const b = document.getElementById('phsheet'); if (!b) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); phShut(); return; }
  if (e.key !== 'Tab') return; const l = [...b.querySelectorAll('button,input,textarea')].filter(x => x.offsetParent), i = l.indexOf(document.activeElement);
  if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);
