// Mess · tour.js · "Show me around": the buddy (or, with no buddy, plain bubbles) points at where things live in the real app, and
// the buddy chat in the ? corner (Show me around, Where is…?, help with this page, Tuck me away).
// Brief: claude/onboarding-teardown.md section 10 (Sofia, 6 Dec 22:08 to 23:03). Six basic stops, then "Want the bonus round?", then six
// more and a map of where everything lives. Skip on every stop. Every line is non-clinical. The factual line is the same for every pet;
// the joke is in the buddy's own voice (TOUR_J).

// One joke per stop, in the buddy's own voice (onboarding brief v12; Sofia 7 Dec 17:20: nothing cringe, no pun used twice). With no buddy
// there are no jokes. The Me stop has none yet: the brief's joke there is about outfits, which are not built.
const TOUR_J = {
  lub: { home: "Home is where the heart is. Sorry. I had to.", study: "157 topics. Don't panic. I'll set the pace.", topic: "Short steps. Whoever wrote the 40-page handout should take notes.", prac: "OSCE practice. Nobody timing your hand washing.", place: "Your cases are saved on this device. I keep things close to my chest.", buddy: "Ask me at 2 am. I'm up anyway. I literally can't stop.", lec: "Even the 94-slide deck with no slide numbers. Especially that one.", stats: "Your weak spots, delivered gently. I have a soft spot for them.", links: "Other websites exist. I'm secure in our relationship.", more: "Works in hospital basements. Love doesn't need Wi-Fi.", map: "Ignore me for two minutes and I nap. No hard feelings. Few hard feelings." },
  zip: { home: "Start here, forget where you were, come back here. Speaking from experience.", study: "157 topics. I've started all of them. Finished, fewer.", topic: "One step at a time. Roughly my attention span.", prac: "Pick a station before I pick four for you.", place: "Each case links to its topic. Making connections is literally my job.", buddy: "Tap me any time. I react faster than a reflex hammer.", lec: "Bring your slides. I'll get on their nerves so you don't have to.", stats: "Weak spots, found in milliseconds. Fixing them takes longer.", links: "Other good websites. Tab hoarders welcome. I have forty open.", more: "No signal? Still fires. Unlike the hospital Wi-Fi.", map: "Leave me two minutes and I nap. Best thing I do, honestly." },
  nox: { home: "Home. Nice and quiet. Let's keep it that way.", study: "157 topics. I've seen longer nights.", topic: "Short steps. Good. I hate a long story.", prac: "Practise here. Nobody's watching. Except me. I'm always watching.", place: "Your cases are saved on this device. I don't gossip. I barely talk.", buddy: "Stuck? Tap me. I'll sigh, then help.", lec: "Even the 9 am lecture you slept through. No judgement. Some judgement.", stats: "Your weak spots. I won't sugar-coat it. I don't own sugar.", links: "Other websites. Go on. I'll be here, in the dark.", more: "Works with no signal. The basement and I get along.", map: "Leave me alone for two minutes and I sleep. Not a threat. A request." },
  vee: { home: "I've already made myself comfortable. Typical.", study: "157 topics. I plan to get into every one of them.", topic: "Small doses, repeated often. I know a thing or two about that.", prac: "Rehearse here, not in front of an examiner.", place: "Your cases are saved on this device. Contained. For once.", buddy: "Stuck? Tap me. I'm very hard to get rid of.", lec: "Drop your slides in. I'll spread them across your topics.", stats: "Your weak spots, revealed. I'm great at finding a way in.", links: "Other websites. I'm not jealous. I just spread faster.", more: "Works with no signal. I get everywhere.", map: "Leave me alone two minutes and I lie dormant. Very dramatic." }
};
const tourJoke = (id) => petOn() && TOUR_J[db.pet.kind] ? TOUR_J[db.pet.kind][id] || '' : '';
const tourName = () => (db.profile.name || '').trim();
const tourFill = (t) => String(t).replace(/\{name\}/g, tourName() || 'you').replace(/, you([.?!:])/g, '$1').replace(/^Right, you\. /, 'Right. ');
// A story topic with questions, so the "how a topic works" stop has a real Test me on this to point at.
const tourTopic = () => { const ns = typeof ITEMS === 'object' ? Object.keys(ITEMS) : []; return FIRST_STORIES.find(n => ns.includes(n) && topicReady(n)) || ns.find(n => typeof STORY === 'object' && STORY[n] && TOPICS.has(n)) || null; };
const TOUR = [
  { id: 'home', part: 1, go: () => go('Today'), sel: ['.bbar [data-a=go][data-v=Today]', '.railb[data-v=Today]'], say: 'Home. It picks up where you left off.' },
  { id: 'study', part: 1, go: () => act.study(), sel: ['.bbar [data-a=study]', '.railb[data-a=study]'], say: 'Study: Topics, Practice, Stats, Links. Every condition and drug is a topic.' },
  { id: 'topic', part: 1, go: () => { const n = tourTopic(); if (n) act.topicopen(n); else go('Topics'); }, sel: ['[data-a=sittest]', '.lps .tdoqs', '.sheet h1'], say: () => !isPhone() && !db.storyOne ? 'Read a step at a time. Do questions quizzes you on it.' : 'Read a step, tap Test me on this, get quizzed on just that bit.' },
  { id: 'prac', part: 1, go: () => go('Practice'), sel: ['.studytab[data-v=Practice]', '.sheet h1'], say: 'Questions, OSCE stations, prescribing, flashcards. All in here.' },
  { id: 'place', part: 1, go: () => go('Placement'), sel: ['.bbar [data-a=go][data-v=Placement]', '.railb[data-v=Placement]'], say: 'Ward cases go here. Each links to its topic.' },
  { id: 'buddy', part: 1, go: () => go('Today'), sel: ['.ask'], say: () => petOn() ? 'Stuck, {name}? Tap me. I find things and help with the page. Drag me anywhere.' : 'Stuck, {name}? Tap the ?. It finds things and helps with the page.', note: 'Help with the page needs an AI. The rest works without one.' },
  { id: 'bonus', part: 1, ask: true, say: 'Basics done, {name}. Six more stops, including where lecture slides go?' },
  { id: 'lec', part: 2, go: () => { ui.topic = null; ui.ptopic = null; ui.citem = null; go('Topics'); }, sel: ['.sheet [data-a=lecopen]'], say: 'Lectures, notes, Anki decks: in here. Mess files them under your topics and makes cards.', note: 'Sorting needs an AI: one set up in Me, or any AI you already use.' },
  { id: 'stats', part: 2, go: () => go('Gaps'), sel: ['[data-a=phs][data-v=add]', '.lphead summary[aria-label="Add results"]', '#addres', '.sheet h1'], say: 'Question bank scores go here. See which topics keep tripping you up.' },
  { id: 'links', part: 2, go: () => go('Links'), sel: ['.studytab[data-v=Links]', '.sheet h1'], say: 'The best free stuff elsewhere. Pin your favourites.' },
  { id: 'more', part: 2, go: () => go('Today'), sel: ['.bbar [data-v=More]', '.rail [data-v=More]', '.railend'], say: () => (gameList().length ? 'Games, calculators' : 'Calculators') + ', imports and the focus candle live under More. Install from there so it works offline.' },
  { id: 'change', part: 2, go: () => go('Today'), sel: ['.phtop [data-a=todayedit]', '#lhome [data-a=lharr]', '.sheet [data-a=todayedit]'], say: 'Home is yours to change. Add, move or hide things here.' },
  { id: 'me', part: 2, go: () => go('Profile'), sel: ['.bbar [data-a=go][data-v=Profile]', '.railb[data-v=Profile]'], say: () => 'Settings: colours, AI, backups. Pages turns whole sections on or off.' + (petOn() ? ' Swap me or switch me off here.' : '') },
  { id: 'map', part: 2, map: true, say: "That's everything, {name}. Tap a place to go there." }
];
const TOUR_MAP = [['Home', "What's next", 'go', 'Today'], ['Topics', 'Stories, + Add notes or cards', 'go', 'Topics'], ['Practice', 'Questions, OSCE, prescribing, cards', 'go', 'Practice'], ['Stats', 'Your scores, weak spots', 'go', 'Gaps'], ['Links', 'The best of elsewhere', 'go', 'Links'], ['Placement', 'Your cases', 'go', 'Placement'], ['Me', 'Colours, pages, AI, backups', 'go', 'Profile'], ['More', () => gameList().length ? 'Games, calculators, focus' : 'Calculators, focus', 'go', 'More']];
const tourStops = (part) => TOUR.filter(s => s.part === part && !s.ask && !s.map);
const tourVal = (v) => typeof v === 'function' ? v() : v;

// The tour opens a story to point at. That isn't reading one, so where the student was, and what Home offers next, are put back after.
const TOUR_KEEP = ['openedTopic', 'resume', 'storyAt'];
function tourStart(part) { ui.askOpen = false; ui.bmore = false; ui.toolsOpen = false; ui.tour = { i: TOUR.findIndex(s => s.part === (part || 1)), was: JSON.stringify(TOUR_KEEP.map(k => db[k])) }; tourShow(); }
function tourShow() { const s = TOUR[ui.tour.i]; if (s.go) s.go(); else render(); }
// Leaving the tour early: the first one, started from setup, still ends on the Optional extras.
function tourQuit() { const toX = ui.tour && ui.tour.setup && !db.extrasSeen; tourEnd(); if (toX) sbExtras(); }
function tourEnd(to) {
  if (ui.tour && ui.tour.was) JSON.parse(ui.tour.was).forEach((v, i) => { db[TOUR_KEEP[i]] = v === null ? undefined : v; });
  ui.tour = null; db.toured = true; save(); const el = document.getElementById('tour'); if (el) el.remove();
  if (to) go(to); else render();
  const b = askEl(); if (b) b.focus({ preventScroll: true });
}
Object.assign(act, {
  tourstart: () => tourStart(1),
  askshut: () => { ui.askOpen = false; ui.report = false; ui.askFocus = 'closed'; render(); },
  petme: () => { ui.askOpen = false; ui.askFocus = ''; if (ui.page !== 'Profile') go('Profile'); else render(); const b = document.querySelector('.pfbuddy'); if (b) { b.scrollIntoView({ block: 'start' }); const h = document.getElementById('buddyh'); if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) { } } } },
  tournext: () => { if (!ui.tour) return; if (ui.tour.i >= TOUR.length - 1) return tourEnd('Today'); ui.tour.i++; tourShow(); },
  tourskip: () => tourQuit(),
  tourbonus: () => { ui.tour.i = TOUR.findIndex(s => s.part === 2); tourShow(); },
  tourgo: (v) => tourEnd(v),
  // The first time through, the map's Start studying leads to the optional extras (AI key, install, bring in, exam date); after that, Home.
  tourdone: () => { if (db.extrasSeen) return tourEnd('Today'); tourEnd(); sbExtras(); },
  // "Where is…?": a fixed list of places, and anything typed next is matched by words on this device (no AI needed).
  whereis: () => { ui.whereMode = true; ui.askLog.push({ me: false, text: 'Where to? Tap a place, or type what you\'re after, like "lecture slides" or "backups".', go: [['Topics', 'Topics'], ['Practice', 'Practice'], ['Stats', 'Gaps'], ['Placement', 'Placement'], ['Me', 'Profile']].map(([label, v]) => ({ a: 'go', v, label })).concat([{ a: 'lecopen', label: '+ Add notes or cards' }]) }); render(); const i = $('#askin'); if (i) { i.placeholder = 'Where is…'; i.focus(); } }
});
// The buddy chat's top: who you're talking to, then the three things it does without an AI. Help with the page is the panel below.
// The chat head's menu is icons with one word each (Sofia, 8 Dec: icons over text buttons; the word stays because every
// button has a word). The full name is the button's label for screen readers and its tooltip. Read aloud is not built, so it is not offered.
const BH_ICON = {
  tour: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  find: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  timer: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  hide: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  pet: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
};
const bhIcon = (n, size) => `<svg viewBox="0 0 24 24" width="${size || 22}" height="${size || 22}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BH_ICON[n]}</svg>`;
const bhBtn = (a, ic, word, full) => `<button class="bicon" data-a="${a}" aria-label="${word}: ${full}" title="${full}">${bhIcon(ic)}<span>${word}</span></button>`;
function buddyHead() {
  const pet = petOn(), done = !!db.toured;
  return `<div class="bhead">${pet ? petImg(db.pet.kind, ui.askBusy ? 'ask' : 'hello', 1, 'bheadpet') : ''}<b style="font-weight:600">${pet ? esc(petName()) : 'Ask or search'}</b><button class="bclose" data-a="askshut" aria-label="Close" title="Close">${bhIcon('x', 20)}</button></div><div class="bicons bstart" role="group" aria-label="${pet ? esc(petName()) + ' can' : 'Shortcuts'}">${bhBtn('tourstart', 'tour', 'Tour', 'Show me around' + (done ? ' again' : ''))}${bhBtn('whereis', 'find', 'Find', 'Where is…?')}${pet && typeof pfOpen === 'function' ? bhBtn('petfocus', 'timer', 'Timer', 'Focus timer') : ''}${pet ? bhBtn('pettuck', 'hide', 'Hide', 'Hide me for now') : ''}${pet ? bhBtn('petme', 'pet', 'My pet', 'Change or turn off my buddy') : ''}</div>`;
}
// Answer a "Where is…?" question from the routes list, on this device.
function whereAnswer(text) { const d = routeFor(text); ui.askLog.push({ me: true, text }, d ? { me: false, text: "That's here:", go: [d] } : { me: false, text: "I'm not sure where that is. Try one of the places above, or ask about the page itself." }); render(); }

// ---------- drawing the tour over the real app: a spotlight on the thing, and a bubble that says what it is
function tourPaint() {
  let el = document.getElementById('tour');
  if (!ui.tour) { if (el) el.remove(); return; }
  const s = TOUR[ui.tour.i], pet = petOn(), name = tourName();
  if (!el) { el = document.createElement('div'); el.id = 'tour'; document.body.appendChild(el); }
  const basics = tourStops(1), bonus = tourStops(2), n1 = basics.indexOf(s), n2 = bonus.indexOf(s);
  const count = n1 >= 0 ? `Basics · ${n1 + 1} of ${basics.length}` : n2 >= 0 ? `Bonus · ${n2 + 1} of ${bonus.length}` : '';
  const mood = s.ask ? 'cheer' : s.map ? 'cheer' : s.id === 'buddy' ? 'hello' : 'idle';
  const say = tourFill(tourVal(s.say)), joke = tourJoke(s.id) ? `<span class="tourjoke">${esc(tourFill(tourJoke(s.id)))}</span>` : '', note = s.note ? `<span class="tournote">${esc(s.note)}</span>` : '';
  const acts = s.ask ? `<button class="btn pri" data-a="tourbonus">Go on then</button><button class="btn" data-a="tourskip">I'm good</button>`
    : s.map ? `<div class="tourmap">${TOUR_MAP.map(([l, d, , v]) => `<button data-a="tourgo" data-v="${v}"><b>${l}</b><span>${tourVal(d)}</span></button>`).join('')}</div><button class="btn pri" data-a="tourdone">Start studying</button>`
    : `<button class="btn pri" data-a="tournext">Next</button><button class="btn" data-a="tourskip">Skip the tour</button>`;
  el.className = 'tour' + (s.sel ? '' : ' tourmid');
  el.innerHTML = `<div class="tourspot" aria-hidden="true"></div><div class="tourbub" role="dialog" aria-modal="true" aria-labelledby="tourline">${count ? `<div class="mono s m tourcount">${count}</div>` : ''}<div class="tourrow">${pet ? petImg(db.pet.kind, mood, 2, 'tourpet hop') : ''}<p id="tourline">${esc(say)}${joke}${note}</p></div><div class="row tourbtns">${acts}</div></div>`;
  tourPlace(); requestAnimationFrame(tourPlace); setTimeout(tourPlace, 260); // again once the ? has moved out of the way (askDodge) and settled
  const f = el.querySelector('.tourbub .btn.pri, .tourbub button'); if (f && !el.contains(document.activeElement)) f.focus({ preventScroll: true });
}
// The thing the stop is about: the first of the stop's selectors that is on screen.
const tourTarget = (s) => { for (const q of s.sel || []) { const t = [...document.querySelectorAll(q)].find(x => { const r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(x).visibility !== 'hidden'; }); if (t) return t; } return null; };
function tourPlace() {
  const el = document.getElementById('tour'); if (!el || !ui.tour) return;
  const s = TOUR[ui.tour.i], spot = el.querySelector('.tourspot'), bub = el.querySelector('.tourbub'), t = s.sel ? tourTarget(s) : null, vw = innerWidth, vh = innerHeight;
  if (t) { const r0 = t.getBoundingClientRect(); if (r0.top < 0 || r0.bottom > vh) t.scrollIntoView({ block: 'center' }); }
  const r = t ? t.getBoundingClientRect() : null, pad = 6;
  if (r) Object.assign(spot.style, { display: 'block', left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
  else spot.style.display = 'none';
  el.classList.toggle('tourmid', !r);
  const bw = Math.min(380, vw - 24), bh = bub.offsetHeight; bub.style.width = bw + 'px';
  if (!r) { bub.style.left = (vw - bw) / 2 + 'px'; bub.style.top = Math.max(12, (vh - bh) / 2) + 'px'; return; }
  const below = r.bottom + pad + 12, above = r.top - pad - 12 - bh;
  const top = below + bh <= vh - 8 ? below : above >= 8 ? above : Math.max(8, vh - bh - 8);
  bub.style.top = top + 'px'; bub.style.left = Math.min(Math.max(12, r.left + r.width / 2 - bw / 2), vw - bw - 12) + 'px';
}
if (typeof addEventListener === 'function') { addEventListener('resize', () => tourPlace()); addEventListener('scroll', () => { if (ui.tour) tourPlace(); }, { passive: true }); }
// Escape skips the tour, like the Skip button; Tab stays inside the bubble.
if (typeof document !== 'undefined') document.addEventListener('keydown', (e) => {
  if (!ui.tour) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); tourQuit(); return; }
  if (e.key === 'Tab') { const bs = [...document.querySelectorAll('#tour .tourbub button')]; if (!bs.length) return; const i = bs.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); bs[bs.length - 1].focus(); } else if (!e.shiftKey && i === bs.length - 1) { e.preventDefault(); bs[0].focus(); } else if (i < 0) { e.preventDefault(); bs[0].focus(); } }
}, true);
