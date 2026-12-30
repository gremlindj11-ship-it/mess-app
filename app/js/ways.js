// Mess · ways.js · The ways to practise: what each one is, and which are in Practise. A new student starts with Questions and Flashcards;
// the rest sit behind "More ways to practise" until they are switched on, or opened from a search (wayUse, flow.js). Sofia, 26 Dec 2026:
// "mess has so much but needs to feel expansive but also easy to navigate", "Customisable big thing but yeah just to start off", and her
// pick "The whole simpler map". Kept in db.sections (wayOn, flow.js). Someone who had Mess before that keeps every way they had.
// Fetched before phonerest.js on a phone and lpages.js on a computer (phonehome.js); each lays the page out in its own way. Styles:
// ways.css. Tests: tests/ways.test.js.
// Each is [its name in db.sections, what it is called, what it is, how much is in it, the words after a number].
const WAYS = [
  ['Questions', 'Questions', 'Exam-style, on what Mess has written', () => qHave('All')], ['Flashcards', 'Flashcards', 'Your cards, when they are due', () => cardsDue().length, ' due'],
  ['Exam', 'Timed paper', 'The answers come at the end', () => examLive() ? 'under way' : 0], ['OSCE', 'OSCE stations', 'Patients and stations', () => allStations().length],
  ['Prescribing', 'Prescribing sums', 'Sums on a made-up label', () => 0], ['Consultant', 'Consultant', 'Talk something through', () => aiReady() ? 0 : 'needs the AI'],
  ['Games', 'Games', 'Practise by playing', () => 0]
];
const wayAll = () => WAYS.filter(w => w[0] !== 'Games' || gameList().length), wayNow = () => { const l = wayAll().filter(w => wayOn(w[0])); return typeof adWays === 'function' ? adWays(l) : l; /* in the order they use them (adapt.js) */ }, wayOff = () => wayAll().length - wayNow().length;
const WAY_FIRST = ['Questions', 'Flashcards'], waySmall = () => wayAll().every(w => wayOn(w[0]) === WAY_FIRST.includes(w[0]));
const WAY_IC = {
  Questions: '<circle cx="12" cy="12" r="9"/><path d="M9.600 9.500a2.500 2.500 0 1 1 3.600 2.300c-.8.4-1.200.9-1.200 1.700M12 16.800v.2"/>', Flashcards: '<rect x="3" y="8" width="14" height="11" rx="2"/><path d="M7 8V6.500A1.500 1.500 0 0 1 8.500 5h11A1.500 1.500 0 0 1 21 6.500v8a1.500 1.500 0 0 1-1.500 1.500H17"/>',
  Exam: '<path d="M7 3h10M7 21h10M8 3v3.500L12 12l4-5.500V3M8 21v-3.500L12 12l4 5.500V21"/>', OSCE: '<path d="M6 4H4.500v5a4.500 4.500 0 0 0 9 0V4H12M9 13.500V16a4.500 4.500 0 0 0 9 0v-2"/><circle cx="18" cy="12" r="2"/>', Prescribing: '<rect x="2.500" y="8.500" width="19" height="7" rx="3.500" transform="rotate(40 12 12)"/><path d="m9.800 14.700 4.500-5.400"/>',
  Consultant: '<path d="M4 5h16v11H9l-5 4z"/>', Games: '<path d="M5 21V4h11v17M3 21h18M16 8h3v13M12.500 12.500v.2"/>', ways: '<path d="M12 5v14M5 12h14"/>', waysset: '<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>'
};
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/ways.css'; document.head.append(l); }
// The switches: the same list in a phone's sheet and on a computer's right-hand side.
const WAY_SAY = 'Switch on what you want. Each one then sits on Practise.';
function waySheet() {
  return `${isPhone() ? `<p class="s m wayp">${WAY_SAY}</p>` : '' /* a computer says it under the page's name */}<div class="waylist">${wayAll().map(([k, t, s]) => [k, t, s, typeof adHid === 'function' && wayOn(k) && adHid(k)]).map(([k, t, s, hid]) => `<button class="wayrow" role="switch" aria-checked="${wayOn(k) && !hid}" data-a="wayset" data-v="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${WAY_IC[k]}</svg><span><b>${t}</b><small>${hid ? 'Mess tucked it away: not opened for 3 weeks' : s}</small></span><i class="waysw" aria-hidden="true"></i></button>`).join('')}</div>${waySmall() ? '' : '<p class="wayp"><button class="tlink" data-a="waysmall">Go back to the small start</button></p>'}`;
}
const wayFocus = (v) => { const b = document.querySelector(`[data-a="wayset"][data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); };
Object.assign(act, {
  ways: () => { if (isPhone()) return act.phs('ways'); ui.ways = true; ui.note = ''; render(); const h = document.getElementById('wayh'); if (h) h.focus({ preventScroll: true }); },
  wayset: (v) => { if (!WAYS.some(w => w[0] === v)) return; db.sections[v] = wayOn(v) ? null : true; if (!wayOn(v) && ui.mode === v) ui.mode = (wayNow().find(w => w[0] !== 'Games') || ['Questions'])[0]; save(); render(); wayFocus(v); },
  waysmall: () => { const was = { ...db.sections }; for (const [k] of WAYS) db.sections[k] = WAY_FIRST.includes(k) || null; ui.mode = 'Questions'; save(); render(); wayFocus('Questions'); undoToast('Back to questions and flashcards.', () => { db.sections = was; }); }
});
