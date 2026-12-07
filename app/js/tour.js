// Mess · tour.js · "Show me around": the buddy (or, with no buddy, plain bubbles) points at where things live in the real app, and
// the buddy chat in the ? corner (Show me around, Where is…?, help with this page, Tuck me away).
// Brief: claude/onboarding-teardown.md section 10 (Sofia, 6 Dec 22:08 to 23:03). Six basic stops, then "Want the bonus round?", then six
// more and a map of where everything lives. Skip on every stop. Every line is non-clinical. The factual line is the same for every pet;
// the joke is in the buddy's own voice (TOUR_J).

// One joke per stop, in the buddy's own voice (onboarding brief v10; Sofia 7 Dec 13:32). With no buddy there are no jokes.
const TOUR_J = {
  lub: { home: "Your home base. I'll keep it warm.", study: "157 topics. We'll pace ourselves. Steady rhythm.", topic: "Small steps, regular beats. That's how it sticks.", prac: 'OSCE practice with nobody timing your hand washing.', place: "Your cases, kept close to my heart. It's the only place I keep things.", buddy: "Ask me anything at 2 am. I'm running anyway.", lec: 'Even the 94-slide deck with no slide numbers. I believe in you.', stats: "Honest numbers, delivered gently. That's my love language.", links: "Other websites exist. I'm secure in our relationship.", more: 'Hospital basements, we see you.', me: "Finish things and I find stuff to wear. Yes, it's bribery. Loving bribery.", map: "I tuck away if you ignore me. I'll be fine. Mostly." },
  zip: { home: 'Next thing, last thing, any thing. Moving on.', study: "157 topics. I've read them all. Twice. Fine, once.", topic: 'Short steps, fast feedback. My kind of loop.', prac: 'Pick one and go. Go. Why are you still reading this?', place: 'Case in, linked up, done. Next.', buddy: 'Response time: instant. Obviously.', lec: '94 slides? Warm-up.', stats: "Your weak spots won't know what hit them.", links: 'Other websites. Slower than us. Just saying.', more: "No signal? I don't wait for Wi-Fi anyway.", me: 'Finish things, I find outfits. Fastest wardrobe in medicine.', map: 'Leave me idle for two minutes and I nap. Power saving. Very efficient.' },
  vee: { home: 'Home. Where good habits incubate.', study: "157 topics. We'll get through them like gossip through a year group.", topic: 'Read a step, test yourself, repeat. Repeated exposure. I know how that works.', prac: 'OSCE practice with no examiner breathing down your neck.', place: 'Your cases go here. Contained. Responsibly.', buddy: "Tap me any time. I'm very easy to catch.", lec: "It'll go viral in your brain.", stats: "Honest numbers. I'll be supportive. Mostly.", links: 'Other websites exist. We just quietly outcompete them.', more: 'Works with no signal. Like me, I get everywhere.', me: 'Finish things and I find stuff to wear. Party hats. Plural.', map: 'Ignore me for two minutes and I go dormant. Dramatic, I know.' }
};
const tourJoke = (id) => petOn() && TOUR_J[db.pet.kind] ? TOUR_J[db.pet.kind][id] || '' : '';
const tourName = () => (db.profile.name || '').trim();
const tourFill = (t) => String(t).replace(/\{name\}/g, tourName() || 'you').replace(/, you([.!:])/g, '$1').replace(/^Right, you\. /, 'Right. ');
// A story topic with questions, so the "how a topic works" stop has a real Test me on this to point at.
const tourTopic = () => { const ns = typeof ITEMS === 'object' ? Object.keys(ITEMS) : []; return ns.find(n => typeof STORY === 'object' && STORY[n] && TOPICS.has(n)) || null; };
const TOUR = [
  { id: 'home', part: 1, go: () => go('Today'), sel: ['.bbar [data-a=go][data-v=Today]', '.railb[data-v=Today]'], say: "This is Home, {name}. It picks up where you left off." },
  { id: 'study', part: 1, go: () => act.study(), sel: ['.bbar [data-a=study]', '.railb[data-a=study]'], say: 'Study: every condition and drug is a topic, linked to its drugs, questions and cards.' },
  { id: 'topic', part: 1, go: () => { const n = tourTopic(); if (n) act.topicopen(n); else go('Topics'); }, sel: ['[data-a=sittest]', '.sheet h1'], say: 'Each topic is a story in short steps. Tap Test me on this to be quizzed on just that bit.' },
  { id: 'prac', part: 1, go: () => go('Practice'), sel: ['.studytab[data-v=Practice]', '.sheet h1'], say: 'Practice: questions, OSCEs, prescribing and flashcards. Cards come back just before you would forget them.' },
  { id: 'place', part: 1, go: () => go('Placement'), sel: ['.bbar [data-a=go][data-v=Placement]', '.railb[data-v=Placement]'], say: 'Placement: your ward cases. Each one links to its topic, so it pops up when you study it.' },
  { id: 'buddy', part: 1, go: () => go('Today'), sel: ['.ask'], say: () => petOn() ? 'And me! Tap me to find anything, see this again, or get help with the page.' : 'And the ?. Tap it to find anything, see this again, or get help with the page.', note: 'Help with the page needs an AI. The rest works without one.' },
  { id: 'bonus', part: 1, ask: true, say: "Basics done, {name}! Bonus round? Six more, like where lectures go." },
  { id: 'lec', part: 2, go: () => { ui.topic = null; ui.ptopic = null; ui.citem = null; go('Topics'); }, sel: ['.sheet [data-a=lecopen]'], say: 'Drop in lectures, notes or Anki decks. Mess sorts them into the right topics and makes cards. Automatically.', note: 'Sorting needs an AI: one set up in Me, or any AI you already use.' },
  { id: 'stats', part: 2, go: () => go('Gaps'), sel: ['#addres', '.sheet h1'], say: 'Paste scores from any question bank. Mess spots your weak topics for you.' },
  { id: 'links', part: 2, go: () => go('Links'), sel: ['.studytab[data-v=Links]', '.sheet h1'], say: 'The best free stuff elsewhere. Pin favourites and they come first.' },
  { id: 'more', part: 2, go: () => go('Today'), sel: ['.bbar [data-a=bmore]', '.railtool', '.railend'], say: () => (isPhone() ? 'More: ' : '') + 'Tools has calculators. Install Mess here so it works with no signal.' },
  { id: 'me', part: 2, go: () => go('Profile'), sel: ['.bbar [data-a=go][data-v=Profile]', '.railb[data-v=Profile]'], say: () => 'Me: your picks, colours, AI and backups.' + (petOn() ? ' Swap or turn me off here too.' : '') },
  { id: 'map', part: 2, map: true, say: "That's everything, {name}! Tap a place to go there." }
];
const TOUR_MAP = [['Home', "What's next", 'go', 'Today'], ['Topics', 'Stories, + Add notes or cards', 'go', 'Topics'], ['Practice', 'Questions, OSCE, prescribing, cards', 'go', 'Practice'], ['Stats', 'Your scores, weak spots', 'go', 'Gaps'], ['Links', 'The best of elsewhere', 'go', 'Links'], ['Placement', 'Your cases', 'go', 'Placement'], ['Me', 'Picks, colours, AI, backups', 'go', 'Profile']];
const tourStops = (part) => TOUR.filter(s => s.part === part && !s.ask && !s.map);
const tourVal = (v) => typeof v === 'function' ? v() : v;

function tourStart(part) { ui.askOpen = false; ui.bmore = false; ui.toolsOpen = false; ui.tour = { i: TOUR.findIndex(s => s.part === (part || 1)) }; tourShow(); }
function tourShow() { const s = TOUR[ui.tour.i]; if (s.go) s.go(); else render(); }
// Leaving the tour early: the first one, started from setup, still ends on the Optional extras.
function tourQuit() { const toX = ui.tour && ui.tour.setup && !db.extrasSeen; tourEnd(); if (toX) sbExtras(); }
function tourEnd(to) {
  ui.tour = null; db.toured = true; save(); const el = document.getElementById('tour'); if (el) el.remove();
  if (to) go(to); else render();
  const b = $('.ask'); if (b) b.focus({ preventScroll: true });
}
Object.assign(act, {
  tourstart: () => tourStart(1),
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
function buddyHead() {
  const pet = petOn(), done = !!db.toured;
  return `<div class="bhead">${pet ? petImg(db.pet.kind, 'hello', 1, 'bheadpet') : ''}<b style="font-weight:600">${pet ? esc(petName()) : 'Ask or search'}</b></div><div class="bchips"><button class="gobtn" data-a="tourstart">Show me around${done ? ' again' : ''}</button><button class="gobtn" data-a="whereis">Where is…?</button>${pet ? '<button class="gobtn" data-a="pettuck">Tuck me away</button>' : ''}</div>`;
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
    : s.map ? `<div class="tourmap">${TOUR_MAP.map(([l, d, , v]) => `<button data-a="tourgo" data-v="${v}"><b>${l}</b><span>${d}</span></button>`).join('')}</div><button class="btn pri" data-a="tourdone">Start studying</button>`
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
