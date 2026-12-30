// Mess · opening.js · The first opening after "Come in" (Sofia, 29 Dec 2026: "that intro when you first open it and you pick your pet ... needs to be quite good").
// The night bus (buspick.js), through the door of the mess (messintro.js draws the room), then a notice board: pin the one thing you're on, see
// the four places it turns up, and try adding something of yours. Four taps to Home, which starts on that topic. No name, year or exam questions.
// Loaded only for this (opLoad in intro.js), with opening.css. The counts on the board are what Mess really has on that topic; the slides, the
// cards and the patient are pretend, it says so, and nothing about them is saved. What is saved: the buddy, and db.firstPick (firstStory in today.js).
// Reduced motion and "Hold still": no bus and no door, the plain buddy buttons and a still board.
const OP_SAY = { lub: 'Last lecture, last patient, whatever’s next.', zip: 'First one you think of. Don’t overthink it.', nox: 'It can be the one you’ve been avoiding.' };
const OP_START = ['Asthma', 'Hypertension', 'Pulmonary embolism', ...FIRST_STORIES];
const OP_MINE = { slides: 'Slides', anki: 'Anki cards', patient: 'A patient' };
const opSvg = (p) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const OP_IC = { learn: opSvg('<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'), prac: opSvg('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'), place: opSvg('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>'), home: opSvg('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>') };
const OP_SLIDE = opSvg('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>'); // the Make it yours symbol, as it is on every page
const OP = { top: '', mine: [], fresh: null, q: '', door: null }; // fresh: null while the board first appears, then the last thing added
const opKind = () => petOn() ? db.pet.kind : '';
const opBuddy = (mood) => opKind() ? petImg(opKind(), mood, 2) : '';
const opHead = () => { const h = $('main.opboard h1, main.sbsetup h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } };

// ---------- the screens (setup() in intro.js draws these)
function opDraw() { return ui.step === 0 ? opPets() : ui.step === 1 || !TOPICS.has(OP.top) ? opAsk() : opBoard(); }
// The buddies as plain buttons: with reduced motion, or if the bus could not load.
function opPets() {
  const sel = petMine().includes(ui.petPick) ? ui.petPick : 'lub';
  return `<main class="sbsetup" style="max-width:760px"><h1 class="sbh">Who’s coming in with you?</h1><p class="m sbsub">Pick a study buddy. They find things and help when you’re stuck.</p><div class="sbstage" role="group" aria-label="Study buddies">${petMine().map(q => `<button class="sbpet" data-a="sbpick" data-v="${q}" aria-pressed="${sel === q}">${petImg(q, sel === q ? 'hello' : 'idle', 2)}<b>${PETS[q].name}</b></button>`).join('')}</div><p class="sbblurb" aria-live="polite">${petCard(sel)}</p><div class="row"><button class="btn pri big" data-a="sbchoose">Choose ${PETS[sel].name}</button><button class="btn big" data-a="sbnone">No buddy, thanks</button></div></main>`;
}
// Finished topics first, so a new student's first story is a whole one.
const opStart = () => { const l = OP_START.filter(n => TOPICS.has(n) && topicReady(n) && itemsOf(n).qs.length); return [...l.filter(topicDone), ...l.filter(n => !topicDone(n))].slice(0, 3); };
function opList() {
  const q = OP.q.trim(), l = q.length > 1 ? homeFindHits(q).slice(0, 4).map(h => [h.t.name, h.also || '']) : opStart().map(n => [n, '']);
  return l.length ? l.map(([n, also]) => `<button data-a="oppin" data-v="${esc(n)}"><b>${esc(n)}</b>${also ? `<small>${esc(also)}</small>` : ''}</button>`).join('') : '<p>Nothing by that name. Try another word for it.</p>';
}
function opAsk() {
  return `<main class="opboard opq"><div class="opin"><div class="opask">${opBuddy('hello')}<div class="opsay"><h1>What are you on at the moment?</h1><p>${OP_SAY[opKind()] || 'Your last lecture, your last patient, whatever’s next.'}</p></div></div><div class="oppick"><input id="opq" aria-label="A topic" placeholder="Or type one" autocomplete="off" value="${esc(OP.q)}"><div class="opres" id="opres" aria-live="polite">${opList()}</div><button class="opskip" data-a="skipintro">Skip to Home</button></div></div></main>`;
}
// What Mess really has on a topic. Each note says only what is there.
function opNotes() {
  const n = OP.top, st = topicReady(n) ? storySteps(storyGet(n)).length : 0, q = qsFor(n).length, c = itemsOf(n).cards.length, has = (k) => OP.mine.includes(k), many = (x, w) => `${x} ${w}${x === 1 ? '' : 's'}`;
  const tag = (k, t) => has(k) ? `<span class="opnew${k === OP.fresh ? ' in' : ''}">+ ${t}</span>` : '';
  return [['learn', 'Learn', '#C9E6FF', st ? 'Its story' : 'Its page', st ? many(st, 'short step') : 'Your notes go here', tag('slides', 'your slides') + tag('patient', 'your patient')],
    ['prac', 'Practise', '#FFD3E5', q ? many(q, 'question') : c ? many(c, 'flashcard') : 'Your cards', q && c ? 'and ' + many(c, 'flashcard') : q || c ? 'ready when you are' : 'once you add some', tag('slides', 'cards from them') + tag('anki', 'your own cards')],
    ['place', 'Placement', '#C9F0E1', has('patient') ? '1 patient' : 'Your patients', has('patient') ? 'Seen on Tuesday' : 'with it, once you log one', ''],
    ['home', 'Home', '#FFE0C2', 'Next up', st ? 'Step 1 of the story' : 'It’s waiting for you', tag('anki', 'cards when due') + tag('patient', 'your look-up')]]
    .map(([k, l, col, b, x, t], i) => `<div class="opn" style="--c:${col};--r:${[-1.2, 1, .8, -.8][i]}deg;--d:${(.5 + i * .32).toFixed(2)}s"><span class="opk">${OP_IC[k]}${l}</span><b>${b}</b><span class="opx">${x}</span>${t}</div>`).join('');
}
function opBoard() {
  const n = esc(OP.top);
  return `<main class="opboard${OP.fresh === null && !petStill() ? ' opfirst' : ''}"><div class="opin"><div class="opask">${opBuddy('cheer')}<div class="opsay" aria-live="polite"><h1>${OP.mine.length ? 'And yours joins on.' : 'Good. Now it’s everywhere.'}</h1></div></div><div class="opmap"><svg aria-hidden="true"></svg><button class="opn ophub" data-a="opback"><b>${n}</b><small>Change</small></button>${opNotes()}</div><section class="opyours"><h2>Now add something of yours</h2><p>Just pretend.</p><div class="opys">${Object.entries(OP_MINE).map(([k, l]) => `<button data-a="opmine" data-v="${k}" aria-pressed="${OP.mine.includes(k)}">${l}</button>`).join('')}</div><button class="btn pri" data-a="opgo">Start with ${n}</button><p class="oplater">Ready as it is. Change almost anything <span class="opl">later ${OP_SLIDE}</span><span class="twvh"> in Make it yours</span></p></section></div></main>`;
}
// The red strings, from the topic's pin to each note's. Drawn after every redraw, because they need the notes' real places.
function opStrings() {
  const m = $('.opmap'); if (!m) return; const l = [...m.querySelectorAll('.opn')], pin = (e) => [e.offsetLeft + e.offsetWidth / 2, e.offsetTop + 1], [x, y] = pin(l[0]);
  m.querySelector('svg').innerHTML = l.slice(1).map((e, i) => { const [a, c] = pin(e); return `<path pathLength="1" d="M${x} ${y}Q${(x + a) / 2 + (a < x ? -14 : 14)} ${(y + c) / 2 + 24} ${a} ${c}" style="--d:${(.6 + i * .32).toFixed(2)}s"/>`; }).join('');
}
{ const was = render; render = function () { was.apply(this, arguments); if (ui.page === 'setup' && $('.opmap')) { opStrings(); if (OP.fresh === null) OP.fresh = ''; } }; }
addEventListener('resize', opStrings);

// ---------- the way in
function opBegin() {
  Object.assign(OP, { top: '', mine: [], fresh: null, q: '' }); ui.petPick = petOn() ? db.pet.kind : 'lub'; ui.page = 'setup';
  if (petStill() || typeof busPick !== 'function') { ui.step = 0; render(); scrollTo(0, 0); return opHead(); }
  ui.step = 1; render(); scrollTo(0, 0); busPick({ pets: petMine(), none: true, onPick: (k) => { opPet(k); opDoor(); } });
}
function opPet(k) { const on = petMine().includes(k); db.pet = Object.assign({}, db.pet || {}, on ? { found: petFound(), on, kind: k } : { on }); save(); render(); }
// Along the corridor, through the door and up to the notice board, about three seconds. Skip and Escape end it; so does leaving the page.
function opDoor() {
  if (typeof MC_ROOM !== 'function' || petStill()) return opHead();
  const el = document.createElement('div'), sp = Number(window.MESS_CUT_SPEED) || 1; el.className = 'oprm'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Going into the mess');
  el.innerHTML = `<svg class="mcroom" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MC_ROOM()}</svg><button class="oprmskip">Skip</button>`; document.body.append(el);
  const cam = el.querySelector('svg'), S = MC_SHOT, t0 = performance.now(), ease = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, mix = (a, b, k) => b.map((v, i) => (a[i] || 0) + (v - (a[i] || 0)) * k);
  const at = (s) => { const h = Math.max(s[2], (s[3] || 0) * innerHeight / innerWidth), w = h * innerWidth / innerHeight; cam.setAttribute('viewBox', `${s[0] - w / 2} ${s[1] - h / 2} ${w} ${h}`); };
  const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); } else if (e.key === 'Tab') e.preventDefault(); };
  const end = () => { if (!OP.door) return; OP.door = null; removeEventListener('keydown', key, true); el.remove(); if (ui.page === 'setup') opHead(); };
  const f = (t) => { if (!OP.door) return; const s = (t - t0) / 1000 / sp; if (ui.page !== 'setup' || s >= 3) return end(); if (s < .9) at(mix(S.corr, S.door, ease(Math.max(0, s) / .9))); else if (s < 1.7) { el.classList.add('dopen'); at(S.door); } else at(mix(S.wide, S.board, ease((s - 1.7) / 1.3))); requestAnimationFrame(f); };
  OP.door = el; addEventListener('keydown', key, true); el.querySelector('button').addEventListener('click', end); el.querySelector('button').focus({ preventScroll: true }); at(S.corr); requestAnimationFrame(f);
}
document.addEventListener('input', (e) => { if (e.target.id !== 'opq') return; OP.q = e.target.value; const r = $('#opres'); if (r) r.innerHTML = opList(); });
document.addEventListener('keydown', (e) => { if (e.target.id !== 'opq' || e.key !== 'Enter') return; e.preventDefault(); const b = $('#opres button'); if (b && OP.q.trim().length > 1) b.focus(); }); // onto the first match, never a guess
Object.assign(act, {
  sbpick: (v) => { ui.petPick = petMine().includes(v) ? v : 'lub'; render(); const b = $(`.sbpet[data-v="${ui.petPick}"]`); if (b) b.focus(); },
  sbchoose: () => { opPet(petMine().includes(ui.petPick) ? ui.petPick : 'lub'); opNext(1); },
  sbnone: () => { opPet(''); opNext(1); },
  oppin: (n) => { if (!TOPICS.has(n)) return; Object.assign(OP, { top: n, mine: [], fresh: null }); db.firstPick = n; db.setupDone = true; save(); opNext(2); }, // set up from here on: closing Mess now still opens Home on it
  opback: () => { OP.q = ''; opNext(1); },
  opmine: (k) => { const on = OP.mine.includes(k); OP.mine = on ? OP.mine.filter(x => x !== k) : [...OP.mine, k]; OP.fresh = on ? '' : k; const y = scrollY; render(); OP.fresh = ''; scrollTo(0, y); opShow(); const b = $(`.opys [data-v="${k}"]`); if (b) b.focus({ preventScroll: true }); },
  // Someone replaying this already has a Home full of their own things, so it opens the topic itself.
  opgo: () => { const n = OP.top; if (newHere() && !(db.resume && db.resume.n)) { act.skipintro(); return; } act.topicopen(n); }
});
// On a phone the panel sits over the foot of the board: bring the last notes up above it when something is added.
function opShow() { const m = $('.opmap'), p = $('.opyours'); if (!m || innerWidth >= 800) return; const d = m.getBoundingClientRect().bottom - p.getBoundingClientRect().top + 8; if (d > 8) scrollBy({ top: d, behavior: petStill() ? 'auto' : 'smooth' }); }
function opNext(i) { ui.step = i; render(); scrollTo(0, 0); opHead(); }
