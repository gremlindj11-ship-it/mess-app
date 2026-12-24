// Mess · phonehome.js · Home on a phone: one thing to do now, then a short list for today, on one screen.
// Sofia, 23 Dec 2026: "phone not as sleek home page ... computer fine but slightly too many features on the phone".
// Loaded after today.js, which still draws Home on a computer and Customise Home everywhere; this file only lays the same
// things out for a phone. The styles are in js/phonehome.css. Brief and research: knowledge/claude/phone-home.md (project files).
const phHome = () => ui.page === 'Today' && isPhone() && !ui.todayEdit;
const PH_IC = {
  tune: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>', plus: '<path d="M12 5v14M5 12h14"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  cards: '<rect x="3" y="6" width="14" height="12" rx="1.5"/><path d="M7 3h14v12"/>', time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', play: '<path d="M8 5v14l11-7z"/>', go: '<path d="m9 5 7 7-7 7"/>', fix: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/>', task: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.5"/>'
};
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
  const on = db.todayOn, carry = carryShown() ? carryList() : [], rows = [], now = new Date(), nm = now.getHours() * 60 + now.getMinutes();
  const row = (ic, t, sub, a, v, end) => `<li><button class="phr" data-a="${a}" data-v="${esc(String(v))}">${phIc(ic)}<span>${esc(t)}${sub ? `<small>${esc(sub)}</small>` : ''}</span>${end || phIc('go', 'phgoes')}</button></li>`;
  carry.slice(1).filter(x => x.v !== 'Practice/Flashcards').forEach(x => rows.push(row('play', x.t, x.sub, x.a, x.v)));
  const due = petDue().length; if (due && !on.cards && !(carry[0] && carry[0].v === 'Practice/Flashcards')) rows.push(row('cards', phCards(due) + ' due', '', 'goto', 'Practice/Flashcards'));
  // Someone who picked the bar or the timeline for their day keeps it, under Today; everyone else gets rows.
  const day = on.day && !db.dayView ? db.day.map((d, i) => normDay(d, i)).filter(d => d.date === todayKey()).sort((a, b) => a.start - b.start) : [], ev = (d) => row('time', d.label, d.where || '', 'dayopen', d.i, `<time>${hhmm(d.start)}</time>`);
  day.filter(d => d.end > nm).forEach(d => rows.push(ev(d)));
  const tasks = on.plan ? db.tasks.map((t, i) => [t, i]) : [];
  tasks.filter(([t]) => !t.done).forEach(([t, i]) => rows.push(`<li>${taskRow(t, i)}</li>`));
  if (on.plan && lowTaskOn(low)) rows.push(`<li>${lowTask(low)}</li>`);
  const left = rows.length;
  day.filter(d => d.end <= nm).forEach(d => rows.push(ev(d).replace('class="phr"', 'class="phr phpast"')));
  tasks.filter(([t]) => t.done).forEach(([t, i]) => rows.push(`<li>${taskRow(t, i)}</li>`));
  return { rows, left, done: tasks.some(([t]) => t.done) };
}
function phFind() {
  if (SAMPLE) return '';
  const lab = gameList().length ? 'Find a topic or a game' : 'Find a topic';
  return `<div class="phfind"><label class="phsr" for="hfind">${lab}</label>${phIc('find')}<input id="hfind" data-hfind type="search" autocomplete="off" placeholder="${lab}" data-enter="hfindfirst" value="${esc(ui.hfindQ || '')}"><div id="hfindout" class="hfindout" aria-live="polite">${hfindOut(ui.hfindQ)}</div></div>`;
}
function phCarry() {
  if (!carryShown()) return '';
  const x = carryList()[0];
  if (!x) return `<section class="phmain mcard" aria-label="Start"><div><span><b>Your first topic</b><small>A story to read, then cards and questions on it</small></span></div><button class="btn pri" data-a="go" data-v="Topics">Pick a topic</button></section>`;
  return `<section class="phmain mcard" aria-label="Carry on"><div>${carryRing(x.frac, x.t + '|' + x.sub)}<span><b>${esc(x.t)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span></div><button class="btn pri" data-a="${x.a}" data-v="${x.v}" aria-label="Carry on: ${esc(x.t)}${x.sub ? ', ' + esc(x.sub) : ''}">Carry on</button></section>`;
}
// low: the weakest area; edays: days to the exam; side: the boxes switched on in Customise Home; games: the starred games.
function phoneHome({ low, edays, side, games }) {
  const on = db.todayOn, nm = (db.profile.name || '').trim(), now = new Date(), hr = now.getHours(), first = dayOne();
  const hi = (hr < 5 ? 'Still up' : hr < 12 ? 'Morning' : hr < 18 ? 'Afternoon' : 'Evening') + (nm ? ', ' + esc(nm) : '') + (hr < 5 ? '?' : '.');
  const pet = petOn(), asleep = pet && (ui.petTucked || ui.petAway), say = petHome(), T = phRows(low), rows = T.rows, all = ui.phAll;
  const lists = on.day || on.plan || rows.length, more = rows.length - 3;
  const list = lists ? `<section class="phtoday" aria-label="Today"><div class="phh"><h2>Today</h2><button class="phi" data-a="phadd" aria-label="Add to today">${phIc('plus')}</button></div>${rows.length ? `<ul class="phl">${(all ? rows : rows.slice(0, 3)).join('')}</ul>` : '<p class="s m phnone">Tap + to add something.</p>'}${more > 0 ? `<button class="phmore" data-a="phmore" aria-expanded="${!!all}">${all ? 'Show less ▴' : `Show ${more} more ▾`}</button>` : ''}${T.done && (all || more < 1) ? '<button class="phmore" data-a="taskclear">Clear done tasks</button>' : ''}</section>` : '';
  const start = first ? startHere(true) : startHere();
  return `<div class="phtop"><p>${now.toLocaleDateString('en-GB', { weekday: 'short' })} ${now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}${edays > 0 ? ` · ${edays} ${edays === 1 ? 'day' : 'days'} to exams` : ''} <span class="wiptag wipoff" id="phoff"${navigator.onLine === false ? '' : ' hidden'}>Offline</span></p><button class="phi" data-a="todayedit" aria-label="Customise Home">${phIc('tune')}</button></div>
<div class="phhi">${pet ? `<button data-a="ask" aria-label="${petAskLabel(asleep)}">${petImg(db.pet.kind, asleep ? 'sleep' : 'hello', 1)}</button>` : ''}<div><h1><span class="hl" id="hhead">${hi}</span></h1>${say || first ? '' : `<p>${phLine(T.left)}</p>`}</div></div>
${say}${first ? `${phFind()}${keepNudge()}${start}<p class="s m dayone">More shows up here as you use Mess: what to carry on with, what's due, your plan.</p>` : `${phFind()}${phCarry()}${keepNudge()}${rows.length ? list + start : start + list}${on.day && db.dayView ? `<section aria-label="Your day" class="tsec phday"><h2>Your day</h2>${dayBar()}</section>` : ''}${games}${side ? `<aside class="phside">${side}</aside>` : ''}`}`;
}

// ---------- the sheet: what + opens, and the details of something with a time.
let PH_SHEET = '', PH_KEY = '', PH_FROM = null;
const PH_ADD = [['fix', 'Something I got wrong', 'Mess opens the step that explains it'], ['time', 'Something on today', 'Like 3pm teaching for 2 hours'], ['task', 'A task', 'Tick it off when it is done']];
const PH_FORM = {
  time: ['What is on, and when?', () => '<input class="f" id="dayin" aria-label="What is on, and when?" placeholder="Like 3pm teaching for 2 hours" autocomplete="off" data-enter="dayadd"><p class="s" id="daynote" role="status"></p><button class="btn pri" data-a="dayadd">Add to today</button>'],
  task: ['What needs doing?', () => '<input class="f" id="taskin" aria-label="Add a task" placeholder="Like read heart failure" autocomplete="off" data-enter="taskadd"><button class="btn pri" data-a="taskadd">Add task</button>'],
  fix: ['Got something wrong?', () => fixForm()],
  add: ['Add', () => `<ul class="phl">${PH_ADD.map(([k, t, s]) => `<li><button class="phr" data-a="phadd" data-v="${k}">${phIc(k)}<span>${t}<small>${s}</small></span>${phIc('go', 'phgoes')}</button></li>`).join('')}</ul>`],
  day: ['On today', () => dayBox()]
};
function phShut(back) { const b = document.getElementById('phsheet'); PH_SHEET = PH_KEY = ''; ui.dayOpen = null; if (!b) return; b.remove(); const t = back !== false && PH_FROM && [...document.querySelectorAll(`#app [data-a="${PH_FROM[0]}"]`)].find(x => (x.dataset.v || '') === PH_FROM[1]); if (t) t.focus({ preventScroll: true }); }
function phPaint() {
  if (!phHome()) { if (document.getElementById('phsheet')) phShut(false); PH_SHEET = ''; return; }
  if (ui.dayOpen !== undefined && ui.dayOpen !== null && db.day[ui.dayOpen]) PH_SHEET = 'day'; else if (PH_SHEET === 'day') return phShut();
  if (!PH_SHEET) return;
  let b = document.getElementById('phsheet'); const key = PH_SHEET + '|' + (PH_SHEET === 'fix' ? ui.fixFrom || 'q' : ui.dayOpen), [h, body] = PH_FORM[PH_SHEET];
  if (b && key === PH_KEY) { // the same form after a redraw: nothing typed is touched, but an end time Mess moved is shown
    if (PH_SHEET === 'day') { const t = document.createElement('template'); t.innerHTML = body(); t.content.querySelectorAll('[data-dayf]').forEach(n => { const m = document.getElementById(n.id); if (m && m !== document.activeElement) m.value = n.value; }); } return;
  }
  const kept = b ? [...b.querySelectorAll('input[id]')].map(n => [n.id, n.value]) : []; PH_KEY = key;
  if (!b) { b = document.createElement('div'); b.id = 'phsheet'; b.className = 'overlay'; b.addEventListener('click', (e) => { if (e.target === b) phShut(); }); document.body.append(b); }
  b.innerHTML = `<div class="mbox phsheet" role="dialog" aria-modal="true" aria-labelledby="phsh"><div class="ihead"><h2 id="phsh" tabindex="-1">${h}</h2><button class="ib" data-a="phshut" aria-label="Close">×</button></div>${body()}</div>`;
  kept.forEach(([id, v]) => { const n = document.getElementById(id); if (n) n.value = v; });
  (/^(add|day)$/.test(PH_SHEET) ? b.querySelector('#phsh') : b.querySelector('input')).focus({ preventScroll: true });
}
Object.assign(act, {
  phadd: (k) => { if (!k) PH_FROM = ['phadd', '']; PH_SHEET = PH_FORM[k] ? k : 'add'; phPaint(); },
  phshut: () => phShut(),
  phmore: () => { ui.phAll = !ui.phAll; render(); const b = document.querySelector('[data-a="phmore"]'); if (b) b.focus({ preventScroll: true }); }
});
{ const open = act.dayopen; act.dayopen = (v) => { if (phHome()) PH_FROM = ['dayopen', String(v)]; return open(v); }; }
// Added from the sheet: it closes, the list it went to is on, and the whole list is open so the new row is there to see.
for (const [a, n, k] of [['dayadd', () => db.day.length, 'day'], ['taskadd', () => db.tasks.length, 'plan']]) {
  const base = act[a]; act[a] = () => { const was = n(), sheet = PH_SHEET, box = sheet && document.querySelector('#phsheet input'), typed = box && box.value; if (sheet) db.todayOn[k] = true; base(); if (box && n() === was) { box.value = typed; box.focus(); } if (sheet && n() > was) { ui.phAll = true; phShut(false); render(); const b = document.querySelector('.phh .phi'); if (b) b.focus({ preventScroll: true }); } };
}
{ const base = act.fixgo; act.fixgo = () => { const typed = ['fixin', 'fixright'].some(id => { const n = document.getElementById(id); return n && n.value.trim(); }); base(); /* val() empties a box, so only look */ if (PH_SHEET === 'fix' && typed) phShut(false); }; }
// After every draw (boot.js): whether this is a phone's Home, and the sheet if one is open.
function phAfter() { document.body.classList.toggle('phome', phHome() && !ui.tour); phPaint(); }
for (const ev of ['online', 'offline']) addEventListener(ev, () => { const t = document.getElementById('phoff'); if (t) t.hidden = ev === 'online'; });
document.addEventListener('keydown', (e) => {
  const b = document.getElementById('phsheet'); if (!b) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); phShut(); return; }
  if (e.key !== 'Tab') return; const l = [...b.querySelectorAll('button,input,textarea')].filter(x => x.offsetParent), i = l.indexOf(document.activeElement);
  if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);
