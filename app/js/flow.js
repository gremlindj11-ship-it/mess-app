// Mess · flow.js · Moving around: the shell, page switching, the ? panel, shared helpers and global listeners.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

const $ = (sel) => document.querySelector(sel);
// How long a small message stays: long enough to read it, and no longer (Sofia, 30 Dec 2026, on the candle's: "does go away just lingers").
const toastMs = (t) => Math.min(6000, Math.max(2500, 1500 + 45 * String(t || '').length));
// A button pressed with its box empty: say so, and put the cursor in the box.
// Always the floating message, never a page's own #note line: that can be off the screen, and it would stay after the next redraw.
function needText(id, said) {
  let f = $('#ftoast'); if (!f) { f = document.createElement('div'); f.id = 'ftoast'; f.setAttribute('role', 'status'); document.body.appendChild(f); }
  f.classList.remove('undo'); ui.undoFn = null; f.textContent = said; f.classList.add('show'); clearTimeout(ui.ftT); ui.ftT = setTimeout(() => f.classList.remove('show'), toastMs(f.textContent));
  const el = document.getElementById(id); if (el) try { el.focus({ preventScroll: true }); } catch (e) { }
}
// What's in a box, without emptying it (val() empties it).
const peek = (id) => { const e = $('#' + id); return e ? e.value.trim() : ''; };
function toast(t) { ui.note = t; const u = $('#ftoast'); if (u && u.classList.contains('undo')) { u.classList.remove('show', 'undo'); u.textContent = ''; } ui.undoFn = null; const el = $('#note'); if (el && el.offsetParent && !el.closest('[inert]')) { el.textContent = t; return; } let f = $('#ftoast'); if (!f) { f = document.createElement('div'); f.id = 'ftoast'; f.setAttribute('role', 'status'); document.body.appendChild(f); } f.textContent = t; f.classList.remove('undo'); ui.undoFn = null; f.classList.add('show'); clearTimeout(ui.ftT); ui.ftT = setTimeout(() => f.classList.remove('show'), toastMs(f.textContent)); }
function theme() { const c = db.theme === 'custom' && db.customColour ? genTheme(db.customColour, db.customHi) : (THEMES[db.theme] || THEMES.clean).c; VARS.forEach((v, i) => document.documentElement.style.setProperty(v, c[i])); document.documentElement.style.setProperty('--mark', db.theme === 'custom' && db.customColour ? markOf(c) : c[5]); const sf = getComputedStyle(document.documentElement).getPropertyValue('--surface').trim(), m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(sf), dark = m && (parseInt(m[1], 16) * .3 + parseInt(m[2], 16) * .59 + parseInt(m[3], 16) * .11) < 100; document.documentElement.style.colorScheme = dark ? 'dark' : 'light'; document.documentElement.dataset.rail = db.railPlain ? 'plain' : 'colour'; /* which look is on, for the few rules that belong to one look only (styles.css, Royal Mess look) */ document.documentElement.dataset.look = db.theme === 'custom' && db.customColour ? 'custom' : THEMES[db.theme] ? db.theme : 'clean'; }
const tabs = () => ['Today', 'Practice', 'Gaps', 'Topics', 'Placement', 'Links', 'Profile'].filter(t => db.pages[t] !== false);
// Four places and three things that never move (Sofia, 26 Dec 2026, "The whole simpler map"): Home, Learn, Practise and Placement; and at the top of
// every page Find anything, the Toolbox (js/toolbox.js) and You. The pages keep their old names and addresses underneath: Learn is Topics,
// Practise is Practice (with Stats, "How it's going", and Games inside it), You is Profile.
const navTabs = () => [['Today', 'Home'], ['Topics', 'Learn'], ['Practice', 'Practise'], ['Placement', 'Placement']].filter(([t]) => db.pages[t] !== false);
const navOn = (t) => ui.page === t || (t === 'Practice' && (ui.page === 'Gaps' || ui.page === 'Games' || ui.page === 'Points')) || (t === 'Placement' && ui.page === 'Look');
const navBtn = (t, l, cls) => `<button class="${cls}${navOn(t) ? ' on' : ''}" data-a="go" data-v="${t}" ${navOn(t) ? `aria-current="${ui.page === t ? 'page' : 'true'}"` : ''}>${icon(t)}<span>${l}</span></button>`;
const PAGE_LAB = { Today: 'Home', Topics: 'Learn', Practice: 'Practise', Gaps: 'How it’s going', Profile: 'You' };
// One search on every page. On Learn's own list it filters the list; anywhere else what it finds drops down under it (hfindOut, today.js).
function topBar(body) {
  const list = ui.page === 'Topics' && /class="t(views|found)/.test(body), nm = [...(db.profile.name || '').trim()][0], you = ui.page === 'Profile';
  return `<div class="topbar"><div class="topfind">${icon('Search')}<input ${list ? 'id="tq" data-tq' : 'id="hfind" data-hfind data-enter="hfindfirst"'} type="search" autocomplete="off" aria-label="Find anything" placeholder="Find anything" value="${esc((list ? ui.tq : ui.hfindQ) || '')}">${list ? '' : `<div id="hfindout" class="hfindout" aria-live="polite">${hfindOut(ui.hfindQ)}</div>`}</div>${isPhone() && !phHome() && typeof phBuddy === 'function' ? phBuddy() : '' /* on a phone the buddy sits up here, not over a button or the opening words; further down a story it floats, to ask about what you are reading (phDock, phonehome.js) */}<button class="topi" data-a="toolbox" aria-label="Toolbox" title="Toolbox: calculators, links, focus candle">${icon('Tools')}</button><button class="topi topyou" data-a="go" data-v="Profile" aria-label="You" title="You: settings, backup, help"${you ? ' aria-current="page"' : ''}>${nm ? esc(nm.toUpperCase()) : icon('Profile')}</button></div>`;
}
// What was found goes away with a tap anywhere else, or Escape.
const findShut = () => { ui.hfindQ = ''; ui.adFind = false; /* what they often open, shown before a word is typed (adapt.js) */ const o = document.getElementById('hfindout'), i = document.getElementById('hfind'); if (o) o.innerHTML = ''; if (i) i.value = ''; };
document.addEventListener('click', (e) => { if ((ui.hfindQ || ui.adFind) && !(e.target.closest && e.target.closest('.topfind'))) findShut(); }, true);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && e.target.closest && e.target.closest('.topfind') && (ui.hfindQ || ui.adFind)) { e.preventDefault(); e.stopPropagation(); findShut(); const i = document.getElementById('hfind'); if (i) i.focus({ preventScroll: true }); /* from a result, back to the box */ } }, true);
// While a question set or an OSCE station is under way, a slim bar on every other page leads back to it.
function sessBar() {
  if (ui.page === 'Practice' || ui.page === 'intro' || ui.page === 'setup') return '';
  if (ui.page === 'Today' && typeof carryShown === 'function' && carryShown()) return ''; // Home's Carry on already leads back to it
  const q = ui.q || {}; let kind = '', at = '', mode = '', frac = -1;
  if (q.stage === 'session' && typeof pool === 'function') { const n = pool().length; if (n && q.i < n) { kind = 'Questions'; at = qAt(pool()); mode = 'Questions'; frac = q.i / n; } }
  if (!kind && ui.o && ui.o.stage === 'live' && ui.o.st) { kind = 'OSCE station'; at = ''; mode = 'OSCE'; }
  if (!kind) return '';
  // The ring never closes while a question is left (capped short of the full circle, since round ends add length).
  // A small ring shows how far through the set you are (r = 8, so the full circle is about 50.3 long); a station has no count, so it gets a dot.
  const mark = frac < 0 ? '<span class="sessdot" aria-hidden="true"></span>' : `<svg class="sessring" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><circle class="on" cx="10" cy="10" r="8" stroke-dasharray="${Math.min(46.5, Math.max(.04, frac) * 50.27).toFixed(1)} 50.27" transform="rotate(-90 10 10)"/></svg>`;
  return `<div class="sessbar" role="region" aria-label="Unfinished practice"><div class="sesspill">${mark}<span class="sesswhat"><b${frac < 0 ? '' : ' class="sesskind"'}>${kind}</b>${at ? `<span>${at}</span>` : ''}</span><button class="sessend" data-a="sessend" data-v="${mode}" aria-label="End this ${mode === 'OSCE' ? 'station' : 'question set'}">End</button><button class="sessgo" data-a="sessgo" data-v="${mode}">Resume<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></button></div></div>`;
}
Object.assign(act, {
  sessgo: (v) => { ui.mode = v === 'OSCE' ? 'OSCE' : 'Questions'; go('Practice'); },
  sessend: (v) => { if (v !== 'OSCE' && ui.q && ui.q.stage === 'session') ui.q.stage = 'start'; else if (v === 'OSCE' && ui.o && ui.o.stage === 'live') { if (window.speechSynthesis) speechSynthesis.cancel(); ui.o.stage = 'mode'; } render(); }
});
// Sidebar icons from Lucide (ISC licence): https://lucide.dev
const ICON = { Tools: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8.500 8V5.500A1.500 1.500 0 0 1 10 4h4a1.500 1.500 0 0 1 1.500 1.500V8M3 13.500h18M12 12v3"/>', Today: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', Practice: '<circle cx="12" cy="12" r="10"/><path d="M9.090 9a3 3 0 0 1 5.830 1c0 2-3 3-3 3"/><path d="M12 17h.010"/>', Topics: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>', Placement: '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>', Profile: '<path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/>', Search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>' };
const icon = (n) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;
const isWide = () => innerWidth >= 1100, isPhone = () => innerWidth < 760;
const noAnkiHere = () => isPhone() && matchMedia('(hover: none)').matches; // Anki's link (AnkiConnect) only runs on a computer, so a phone is not offered buttons that can't work
const paneOpen = () => ui.p1 === undefined ? isWide() : ui.p1;
function panesTop(label, what) { const open = paneOpen(); return `${!open || !isWide() ? `<div class="panebar"><button class="btn pri panetoggle" data-a="p1toggle" aria-expanded="${open}" aria-label="${esc(what)}: ${esc(label)}. Change"><small>${esc(what)}</small> ${esc(label)} ▾</button></div>` : ''}<div class="panes ${open ? 'p1open' : 'p1closed'}">`; }
const hideP1 = () => isWide() ? '<button class="hidep1" data-a="p1toggle" aria-label="Hide this panel">‹ Hide</button>' : '';
// Shown on every page, always (not a popup), like a phase banner: Mess is unfinished and says so plainly.
// help.html carries the same words; tests/wip-line.test.js keeps them the same.
const WIP_LINE = 'Mess is being built. Content is being rewritten from open sources and checked; some topics are empty for now.';
// With no signal, the same line says so: what still works is in Profile and help.html (offline.js).
// On a phone it steps aside where it isn't true: a finished story, and Practise (28 Dec 2026; a computer's own pages have done the same since 25 Dec).
const wipQuiet = () => isPhone() && (ui.page === 'Practice' || ui.page === 'Topics' && !!STORY[ui.topic]);
const wipLine = () => `<p class="wipline" role="note"${wipQuiet() && navigator.onLine !== false ? ' hidden' : ''}>${wipQuiet() ? '' : `<span class="wiptag">Being built</span> <span class="wipfull">${esc(WIP_LINE)}</span><span class="wipshort">Some topics are empty for now.</span>`}${navigator.onLine === false ? ' <span class="wiptag wipoff">Offline</span> Your work is saved here; online AI and other sites need a signal.' : ''}</p>`;
function shell(body) {
  return `<button class="skipm" data-a="skipm">Skip to the page</button><div class="frame"><nav class="rail" aria-label="Main"><button class="mark" data-a="go" data-v="Today" aria-label="Mess, go to Home"><span class="full">Mess</span><span class="short">M</span></button><div class="railmain">${navTabs().map(([t, l]) => navBtn(t, l, 'railb')).join('')}</div>${(i => i ? `<div class="railend">${i}</div>` : '')(installRail())}</nav><div class="work">${topBar(body)}${phHome() || PH_ON || body.startsWith('<div class="lpg ') || (ui.page === 'Today' && lhWant()) ? '' : wipLine() /* a phone's own pages (phonehome.js, phonerest.js) have no room for it (Sofia, 23 Dec 2026); every other page keeps it */}${sessBar()}${winsHTML()}<main class="sheet ${['Placement', 'Practice'].includes(ui.page) && !(ui.page === 'Practice' && PH_ON === 2) ? 'split' : ''}">${body}</main></div></div>${askUI()}${isPhone() ? bbarHTML() : ''}${PH_ON ? phSheets() : ''}`;
}
// On a phone the side rail becomes a bottom bar with the same four places.
// Where the keyboard shrinks the page (some Android browsers and apps), the bottom bar would ride up on top of it: it steps aside
// while you type. Where the keyboard slides over the page nothing changes, as the bar is behind it.
let tallest = [0, 0];
addEventListener('resize', () => { if (tallest[0] !== innerWidth) tallest = [innerWidth, 0]; tallest[1] = Math.max(tallest[1], innerHeight); const a = document.activeElement; document.documentElement.classList.toggle('kb', innerHeight < tallest[1] - 150 && !!a && a.matches('input, textarea, [contenteditable]')); });
tallest = [innerWidth, innerHeight];
function bbarHTML() {
  return `<nav class="bbar" aria-label="Main">${navTabs().map(([t, l]) => navBtn(t, l, '')).join('')}</nav>`;
}
// The prompt in the chat, kept small: three AIs, the rest and the prompt itself behind a fold (it used to be nine buttons and a box).
const ownBoxSmall = (m) => { const b = (n) => `<button class="gobtn" data-a="ownsend" data-v="${n}|${m.pid}">${n} ↗</button>`, top = ['ChatGPT', 'Claude', 'Gemini'], rest = OWN_AI.map(a => a[0]).filter(n => !top.includes(n)); return `<div class="bchips">${top.map(b).join('')}<details class="dd ddinline askmoreai"><summary class="icob gobtn" title="More" aria-label="More">${DOTS}</summary><div class="bchips">${rest.map(b).join('')}<button class="icob gobtn" data-a="owncopy" data-v="${m.pid}" title="Copy only" aria-label="Copy only">${COPY}</button></div></details></div><details class="dd ddinline"><summary class="tlink s">See or change the prompt</summary><textarea class="f ownp" id="${m.pid}" rows="6" aria-label="Your prompt">${esc(typeof guideText === 'function' ? guideText(m.prompt) : m.prompt)}</textarea></details>`; };
function msg(m, who) { return `<div class="msg ${m.me ? 'me' : 'them'}"><span class="who">${m.me ? 'You' : who}</span>${m.built ? '<span class="aiflag sm" style="margin:0 0 6px">AI answer · not checked · ' + esc(m.built) + '</span><br>' : ''}${esc(m.text)}${m.sent ? sentFold(m.sent) : ''}${m.prompt ? ownBoxSmall(m) + '<button class="gobtn" data-a="askback">Save the answer to Mess</button>' : ''}${(m.go || []).map(g => g.url && /^mailto:/i.test(g.url) ? `<a class="gobtn" href="${g.url}">${esc(g.label)}</a>` /* opens the message form, not a new tab */ : g.url ? `<a class="gobtn" href="${g.url}" target="_blank" rel="noopener">${esc(g.label)} ↗</a>` : g.a ? `<button class="gobtn" data-a="${g.a}" data-v="${esc(g.v || '')}">${esc(g.label)}</button>` : `<button class="gobtn" data-a="goto" data-v="${esc(g.to)}">${esc(g.label)} →</button>`).join('')}</div>`; }
// Where the ? has moved to so it doesn't cover something (askDodge, boot.js). The panel moves with it, so the × stays
// under your finger, and it gets shorter by the same amount so it still fits on the screen.
// The panel never leaves the screen: when the ? has gone to the left, the panel follows only as far as its own left edge allows (on a phone, not at all).
// tall: the panel holds an answer card or the AI links, so it may use more of the screen.
// On a phone an answer (tall) gets the whole screen height: the ? and the panel go back down to the corner while it shows.
function askPos(panel, tall) { const [dx0, dy0] = ui.askD || [0, 0], vw = document.documentElement.clientWidth || innerWidth, dy = ui.askFlat ? 0 : ui.askOpen ? Math.min(dy0, Math.max(260, Math.min(540, innerHeight - 140) - 340)) : dy0, /* open: a buddy dragged high comes down far enough for its chat to fit */ rail = panel && dx0 ? document.querySelector('.rail') : null, rr = rail && rail.offsetParent ? rail.getBoundingClientRect().right - 4 : 0, /* on the left, the chat stops at the side rail, not over it */ dx = panel ? Math.min(dx0, Math.max(0, vw - Math.min(390, vw - 32) - 32 - rr)) : dx0; if (!dx && !dy) return ''; return ` style="transform:translate(-${dx}px, -${dy}px)${panel ? `;max-height:calc(min(${tall ? 720 : 540}px, 100dvh - 140px) - ${dy}px)` : ''}"`; }
function askUI() {
  // The buddy (or ?) stays out of the way during setup and the tour, except on the tour's own "tap me" stop (onboarding brief v9).
  if (ui.page === 'setup' || (ui.tour && typeof TOUR !== 'undefined' && TOUR[ui.tour.i] && TOUR[ui.tour.i].id !== 'buddy')) return '';
  // Open, the panel needs room for its question box: a ? that had moved far up the screen comes back down far enough to leave it 400px.
  if (ui.askOpen && ui.askD && ui.askD[1]) { const room = Math.min(540, innerHeight - 140); if (room - ui.askD[1] < 400) ui.askD = [ui.askD[0], Math.max(0, room - 400)]; }
  const tall = ui.askOpen && ui.askLog.some(m => m.ans || m.links);
  ui.askFlat = tall && typeof isPhone === 'function' && isPhone();
  const xt = ui.xpThis && !getSelection().isCollapsed, pet = !xt && typeof petOn === 'function' && petOn(), desk = pet && !ui.askOpen && typeof pfDesk === 'function' && pfDesk(), tuck = pet && !desk && (ui.petTucked || ui.petAway);
  // With a buddy picked, the buddy sits where the ? is and does the same things (Sofia, 6 Dec 23:03); with no buddy the ? stays.
  const lab = xt ? 'Ask about this (the selected text)' : ui.askOpen ? 'Close' : desk ? pfDeskLabel() : pet ? petAskLabel(tuck) : 'Ask a question';
  return `<button class="ask${xt ? ' askthis' : ''}${pet ? ' askpet' : ''}${tuck ? ' tucked' : ''}${desk ? ' askdesk' : ''}"${askPos()} data-a="ask"${xt ? ' data-xp="1"' : ''} aria-expanded="${ui.askOpen}" aria-label="${lab}" title="${lab}">${xt ? 'Ask about this' : ui.askOpen ? '×' : desk ? pfMini() : pet ? petImg(db.pet.kind, tuck ? 'sleep' : 'idle', 1, ui.tour ? 'dim' : '') : '?'}</button>${ui.askOpen ? `<aside class="panel${tall ? ' tall' : ''}" role="dialog" aria-label="Ask a question" tabindex="-1"${askPos(true, tall)}><div class="panelhd">${typeof buddyHead === 'function' ? buddyHead() : '<b style="font-weight:600">Ask or search</b>'}<div class="s m" id="askon">You're on: ${esc(ui.page === 'Topics' && ui.topic ? ui.topic : ui.page === 'Topics' && practiceOpen() ? ui.ptopic : PAGE_LAB[ui.page] || ui.page)}<span id="askwhere"></span></div></div><div class="msgs" id="asklog">${typeof askTop === 'function' ? askTop() : ''}${ui.askLog.map((m, i, l) => (typeof askMsg === 'function' ? askMsg(m, i) : msg(m, 'Answer')) + (m.me && i === l.length - 2 && typeof askHits === 'function' && !(l[i + 1].go || []).some(g => g.to !== 'Profile/ai') ? askHits(m.text) : '')).join('')}</div><div id="gresults"></div><div class="row asktools" style="padding:9px 12px 0"><button class="btn s" style="min-height:36px" data-a="askcheck">Double check this</button><button class="btn s" style="min-height:36px" data-a="askreport">Report a problem</button></div><div class="row" style="padding:11px 12px;flex-wrap:nowrap"><input class="f grow" id="askin" aria-label="Your question" placeholder="${ui.report ? "What's wrong?" : typeof askTopicNow === 'function' && askTopicNow() ? 'Ask anything about ' + esc(askTopicNow()) : 'Ask or search anything'}" autocomplete="off" data-gsearch data-enter="asksend"><button class="icob btn pri" data-a="asksend" title="Ask" aria-label="Ask">${SEND}</button></div>${typeof builtinOk === 'function' && builtinOk() && !ui.report ? `<p class="s m askpd">Don't type patient details.</p>` : ''}</aside>` : ''}`;
}
function context(quiet) {
  if (ui.page === 'Practice') {
    if (ui.mode === 'Questions' && ui.q.stage === 'session') { const q = pool()[ui.q.i]; if (q) { const s = 'Question: ' + q.stem + (ui.q.pick !== null ? ' Answer: ' + q.opts[q.a] + '. ' + q.why : ''); return QUESTIONS.includes(q) ? s : aiOut(s, !quiet); } }
    if (ui.mode === 'OSCE' && ui.o.st) return 'OSCE: ' + ui.o.st.label;
    return 'Practice, ' + ui.mode;
  }
  if (ui.page === 'Placement') { const c = db.cases.find(x => x.id === ui.curId); return c ? aiOut('Case: ' + c.title + '. ' + secsOf(c).map(([k, l]) => c[k] ? l + ': ' + c[k] : '').filter(Boolean).join(' '), !quiet) : 'Placement'; }
  if (ui.page === 'Topics' && ui.topic) return 'the topic ' + ui.topic;
  if (ui.page === 'Topics' && practiceOpen()) { const p = practiceOpen(); return p.name + ', under ' + p.area + ' (not a condition or a drug)' + (p.src ? '. Its official source is: ' + p.src : '') + (p.where && p.where !== 'UK' ? ', which covers ' + p.where : '') + '. Mess has not written this yet'; }
  if (ui.page === 'Gaps') { const low = areaScores().sort((a, b) => a[1] - b[1]).slice(0, 3); return 'my study stats' + (low.length ? '. Weakest: ' + low.map(([a, v]) => a + ' ' + v + '%').join(', ') : ''); }
  return ui.page === 'Topics' ? 'my list of topics' : ui.page === 'Today' ? 'my plan for today' : ui.page;
}
// A topic page where nothing on the page goes to an AI (no bundle):
// "Double check this" must not sound as if the page was checked.
const askBlind = () => ui.page === 'Topics' && !!ui.topic && TOPICS.has(ui.topic) && !(typeof pageBundle === 'function' && pageBundle());
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { } a.remove(); return ok; } }
async function saveFile(name, text) { if (window.claude) { try { const dl = await claude.use('downloads'); if (dl) { await dl.save({ filename: name, data: text }); toast('Saved. In your downloads.'); return; } } catch (e) { if (!e || e.code !== 'declined') toast("Couldn't save that here. Try again."); return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; a.click(); toast('Downloaded.'); }
// The ? or the buddy that opens the chat, wherever this page shows it: the corner, or at the top of a phone's own pages.
const askEl = () => [...document.querySelectorAll('.ask, .tpask, .phhi [data-a="ask"], .phask')].find(e => e.getClientRects().length);
const LOADING = {}, loadScript = (src, test) => test() ? Promise.resolve() : LOADING[src] ||= /* asked for twice at once: one copy */ new Promise((ok, no) => { const sc = document.createElement('script'), end = (f) => { delete LOADING[src]; f(); }; sc.src = src; sc.onload = () => end(ok); sc.onerror = () => { sc.remove(); end(() => no(new Error('noload'))); }; document.head.appendChild(sc); });
// ---------- render
function render() { akSoon(); if (ui.freshCase) caseTidy(ui.page !== 'Placement');
  PH_ON = 0;
  const pages = { Today: today, Practice: practice, Gaps: gaps, Topics: topics, Placement: placement, Profile: profile, Games: games, Look: lookPlace, Points: keyPoints };
  document.body.classList.toggle('editpage', ui.page === 'Profile');
  const sx = window.scrollY, fa = document.activeElement, fid = fa && fa.id && /^(INPUT|TEXTAREA)$/.test(fa.tagName) ? fa.id : null, fv = fid ? fa.value : '', fp = fid && fa.type !== 'number' && fa.type !== 'time' ? fa.selectionStart : null;
  // The chat keeps its place through a redraw that adds nothing to it (Save, a fold opening); a new message scrolls it.
  const al0 = $('#asklog'), lastM = ui.askLog[ui.askLog.length - 1], aSig = ui.askLog.length + (lastM ? (lastM.wait ? 'w' : lastM.ans ? 'a' : lastM.links ? 'l' : 'm') : ''), aKeep = al0 && ui.askOpen && ui.askSig === aSig ? al0.scrollTop : null; ui.askSig = aSig;
  $('#app').classList.toggle('fresh', ui.fresh !== false); ui.fresh = false;
  $('#app').innerHTML = ui.page === 'intro' ? wipLine() + intro() : ui.page === 'setup' ? wipLine() + setup() : ui.page === 'Note' ? notePlace() : ui.run && typeof runPage === 'function' ? runPage() : shell((SAMPLE ? '<div class="samplebar" role="status"><span><b>Sample data.</b> A made-up student, so you can see everything working. Nothing here is yours.</span><button class="btn sm" data-a="sampleoff">Back to my Mess</button></div>' : '') + pages[ui.page]());
  window.scrollTo(0, sx);
  fitWins();
  drawSketches();
  if (!ui.blinked && $('.mark')) { ui.blinked = true; if (!matchMedia('(prefers-reduced-motion:reduce)').matches) $('.mark').animate([{ color: '#FFF' }, { color: '#FFE94A', offset: .12 }, { color: '#FFF', offset: .3 }, { color: '#FFE94A', offset: .42 }, { color: '#FFF', offset: .6 }, { color: '#FFF' }], { duration: 1100, delay: 150, easing: 'steps(1)' }); }
  if (fid) { const n = $('#' + fid); if (n) { if (n.type !== 'file') n.value = fv; n.focus({ preventScroll: true }); if (fp !== null && n.setSelectionRange) n.setSelectionRange(fp, fp); } }
  ['#asklog', '#olog'].forEach(s => { const e = $(s); if (e) e.scrollTop = e.scrollHeight; });
  if (ui.o.stage === 'live') tick();
  if (ui.askOpen && typeof askWhere === 'function') askWhere();
  if (typeof pharmShow === 'function') pharmShow(); if (typeof bsShow === 'function') bsShow(); if (typeof examShow === 'function') examShow(); if (window.scrollY !== sx && ($('#pharm') || $('#bside'))) window.scrollTo(0, sx); // these rooms are filled only now, so the page was too short to go back to its place above
  // after askWhere, which changes the height of the chat's top and so of the messages below it
  { const al = $('#asklog'); if (al && aKeep !== null) al.scrollTop = aKeep; else if (al) { al.scrollTop = al.scrollHeight; if (typeof askScroll === 'function') askScroll(al); } }
  if (typeof tourPaint === 'function') tourPaint();
}
// home: Practice opened by its own name, not at one way to practise. On a phone that is its list (phonerest.js).
// More, Links and Tools were pages until 26 Dec 2026: every link to them opens that part of the Toolbox.
const TOOLBOX = { More: 'home', Links: 'links', Tools: 'calc' };
const go = (page, home) => { if (typeof HEAR === 'object' && HEAR.now && !HEAR.now.over && page !== ui.page) micLeave(); /* a mic never stays on behind another page */ if (page !== ui.page && typeof SCN !== 'undefined' && SCN) { SCN.done = null; sceneEnd(); } /* nor a game's scene on top of one */ if (TOOLBOX[page]) return act.toolbox(TOOLBOX[page]); ui.tbx = null; ui.run = null; ui.todayEdit = false; if (page !== 'Placement') ui.prFor = null; findShut(); ui.prHome = !!home; ui.ways = false; if (ui.page !== page) { ui.cameIn = true; setTimeout(() => { ui.cameIn = false; }, 0); } /* a topic opened in the same step comes from this page change, not from the topic left open before */ ui.page = page; ui.fresh = true; ui.askOpen = false; ui.askLog = []; ui.report = false; ui.note = ''; window.scrollTo(0, 0); render(); if (page === 'Placement') placeFocus(); if (typeof rdWatch === 'function') rdWatch(); /* leaving a story stops read-aloud at once, not on the next 250 ms check */ };
function tick() { const e = $('#clock'); if (e) { const left = Math.max(0, 480 - Math.floor((Date.now() - ui.o.started) / 1000)); e.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); } }
const val = (id) => { const e = $('#' + id); const v = e ? e.value.trim() : ''; if (e) e.value = ''; return v; };
const ROUTES = [
  [/calculat/, 'Tools/Calculators', 'Calculators'],
  [/x-?ray|radiolog|\bct\b|imaging|\becgs?\b.*(more|practi|library)|free resource|\blinks?\b|guideline/, 'Links', 'Links, in the Toolbox'],
  [/osce|station|history taking|patient simulator/, 'Practice/OSCE', 'OSCE practice'], [/prescri|\bpsa\b|drug chart/, 'Practice/Pharmacy', 'Golden Hour'], [/\bmock\b|\btimed\b|exam mode|sit a paper|exam conditions/, 'Practice/Exam', 'Exam: a timed paper'], [/question|quiz|\bsba\b|\babg\b/, 'Practice/Questions', 'Questions'],
  [/score|result|gap|weak|stats|passmed|quesmed/, 'Gaps', 'How it’s going'], [/case|portfolio|folder|block|placement|reflection|clerk/, 'Placement', 'Your cases'],
  [/lecture|slides?\b|powerpoint|pptx|\bpdf\b|notebooklm|quizlet|anki deck|bring (it |them |stuff )?in|\bimports?\b/, 'act:lecopen', '+ Add notes or cards'], [/install|offline|no signal|home screen/, 'Profile/install', 'Install Mess'],
  [/plan|task|my day|timetable|today|exam date/, 'Today', 'Today'], [/colou?r|theme|look|\bkey\b|\bai\b|groq|claude|backup|restore|memory|mnemonic|lecture|slides|past paper|profile|instruction|layout|turn off|hide (a )?page/, 'Profile', 'Profile']
];
const routeFor = (t) => { const l = t.toLowerCase(), r = ROUTES.find(([re]) => re.test(l)); if (!r) return null; if (r[1].startsWith('act:')) return { a: r[1].slice(4), label: r[2] }; return r[1].startsWith('url:') ? { url: r[1].slice(4), label: r[2] } : { to: r[1], label: 'Go to ' + r[2] }; };
// Questions about Mess itself ("how to use the calender", Sofia 9 Dec 2026): answered here, on this device, in a line
// or two with a button to the place. No AI, no key, and never a prompt to paste somewhere. Checked before anything else,
// on every page, so a topic page does not turn it into a medical question. Each line says only what Mess really does.
// The calendar answer is for Mess's own calendar only. "Explain the menstrual calendar and ovulation" is medicine, so
// the question must not be about a body or a treatment. However it is asked ("where is calender", "how does the
// calendar work"), a plain calendar question is still answered here.
const HOWTO_MED = /menstrua|ovulat|\bperiods?\b|\bcycles?\b|vaccin|immuni[sz]|pregnan|gestation|contracepti|fertil|rhythm method|\bdos(?:e|es|ing)\b|\bpatients?\b|\bdrugs?\b|medic(?:ine|ation)|treatment|screening|antenatal|\bbab(?:y|ies)\b|\bchild/;
const HOWTO = [
  [(l) => !HOWTO_MED.test(l) && /\bcalend[ae]rs?\b|\btimetable\b|\.ics\b/.test(l), () => ({ text: "On Home, tap the sliders at the top right and switch on Calendar. Add a calendar file from Google, Outlook, Apple or your uni timetable, and today's events go on your day bar. For a one-off, use + Add to your day.", go: [{ to: 'Today', label: 'Go to Home' }] })],
  // Sofia, 15 Dec 2026: "where are the games" went to the AI. Mess's own places and the chat itself are answered here.
  [/\bgames?\b|\bpsa (practice|revision|prep|exam|questions?|levels?)\b|(for|my|the) psa$|\barcade\b|beat runner|sums rush|chart scan|golden hour|(where|what)\b.*\bpharmacy\b/, () => { const rooms = typeof HOSP_ROOMS !== 'undefined' ? HOSP_ROOMS.filter(r => r.id !== 'skills' && r.on()) : [], pet = typeof petOn === 'function' && petOn(),  names = [...rooms.map(r => r.id === 'ward' ? 'On call on the ward' : r.id === 'bside' ? 'Bedside, a patient you clerk yourself' : 'Sums rush and Chart scan in Golden Hour'), ...(pet ? ['Beat runner'] : [])]; if (!names.length) return null; return { text: rooms.length ? 'The games are in Practise: tap More ways to practise and switch Games on, or go straight there. Pick a door: ' + rooms.map(r => r.id === 'ward' ? 'On call on the ward' : r.id === 'bside' ? 'Bedside, a patient you clerk yourself' : 'Sums rush and Chart scan in Golden Hour').join(', ') + '.' + (pet ? ' Beat runner is there too.' : '') : 'Beat runner is in Games.', go: [...(rooms.length ? [{ to: 'Games', label: 'Go to Games' }] : [{ to: 'Games', label: 'Go to Games' }]), ...rooms.map(r => ({ to: r.to, label: r.id === 'ward' ? 'Open On call' : r.id === 'bside' ? 'Open Bedside' : 'Open Golden Hour' }))] }; }],
  [/(what|where|how)\b.*\bon[- ]call\b/, () => typeof ocOn === 'function' && ocOn() && db.sections['On call'] !== false ? ({ text: 'On call is a short shift on a ward, in Practise. Pick your topics, then visit each bed and answer its question.', go: [{ to: 'Practice/On call', label: 'Open On call' }] }) : null],
  [/\b(change|switch|swap|pick|choose|rename|turn off|get rid of|different|another|new)\b.*\b(pet|buddy|lub|zip|nox)\b|\b(pet|buddy)\b.*\b(change|switch|swap|settings|outfit|off)\b/, () => typeof petOn === 'function' && petOn() && act.petme ? ({ text: 'Tap My pet at the top of this chat. You can change your buddy there, or turn it off.', go: [{ a: 'petme', label: 'Open My pet' }] }) : null],
  [/how (do|does|to)\b.*\b(flash)?cards?\b.*\b(work|use)|what are (the )?flashcards|how (do|does) (the )?flashcards?\b/, () => ({ text: 'Flip a card, then say how well you knew it. Mess brings it back just before you would forget it, so the ones you find hard come round sooner.', go: [{ to: 'Practice/Flashcards', label: 'Go to Flashcards' }] })],
  [/^(hi+|hey+|hello+|hiya|yo|help|help me)[\s!.?]*$|what (can|do) (you|i|mess)\b.*\b(do|ask)|how (do|does) (this|mess|it|the app|the chat) work|how (do i|to) use (mess|this|the app|you)\b|what is (this|mess)\b/, () => ({ text: 'Ask where something is or how a part of Mess works and you get the answer here. On a topic page, ask about the medicine. Type a name, like asthma or flashcards, and it takes you there.', go: [{ a: 'tourstart', label: 'Show me around' }] })],
  [/\b(focus )?timer\b|\bcandle\b|pomodoro/, () => typeof petOn === 'function' && petOn() && act.petfocus ? ({ text: 'Open the Focus candle, pick how long, and light the candle. It burns down as the time goes.', go: [{ a: 'petfocus', label: 'Open the timer' }] }) : null]
];
const howTo = (t) => { const l = String(t).toLowerCase(); if (/\b(patient|drug|dose|treat|diagnos|symptom)/.test(l)) return null; for (const [re, f] of HOWTO) if (typeof re === 'function' ? re(l) : re.test(l)) { const r = f(); if (r) return r; } return null; };
const isPlaceName = (t) => /^\W*(my |the |your )?(calculators?|x-?rays?|imaging|links?|osces?|osce (practice|stations?)|stations?|prescribing|consultant|mock( exam)?|exam mode|timed paper|questions?|quiz|scores?|results|stats|weak spots|how it.?s going|cases?|portfolio|folders?|placement|lectures?|slides|imports?|install( mess)?|offline|plan|tasks|timetable|today|colou?rs?|themes?|backup|profile|settings)\W*$/i.test(t); // "heart block" is a question, not a folder
const isNav = (t) => /\bwhere\b|\bhow (do|can) i\b|(^|\b(i|to|can|help me|can’t|can't) )find\b|\bgo to\b|\btake me\b|\bget to\b|^\W*(please )?(open|add|change|upload|show me)\b|\b(can|could) you (open|add|change|show me)\b|\b(want|need) (to (open|add|change|upload|see|get)|my|the) /i.test(t); // "why does this case need oxygen" is not one
// Open one way to practise. One that was tucked away (js/ways.js) is in Practise from then on: you have just used it.
const wayOn = (k) => k === 'Games' && db.sections.Games === null && db.sections.Prescribing === true || db.sections[k] !== false && db.sections[k] !== null; // null is tucked away: not on the list, but every link to it works. false is off, from before 26 Dec 2026
const wayUse = (m) => { ui.mode = m; const k = /^(On call|Pharmacy|Bedside)$/.test(m) ? 'Games' : m; if (!wayOn(k)) { db.sections[k] = true; save(); } };
// A link to the page you are on does nothing when tapped, so an answer never offers one (Sofia, 30 Dec 2026: the light bulb on a case said
// "That's here: Your cases", which was the page it was on). tests/ask-links.test.js taps every one from every page.
const atPage = (to) => { const [p, sub] = String(to).split('/'); return p === ui.page && (p === 'Placement' ? !ui.curId || !isPhone() /* a computer shows the list and the case side by side */ : p === 'Topics' ? !ui.topic && !ui.ptopic : p === 'Practice' ? !sub || ui.mode === sub : !sub) && !TOOLBOX[p]; };
const placeSay = (d) => d.to && atPage(d.to) ? { me: false, text: 'You’re on it: this is ' + d.label.replace(/^Go to /, '') + '.' } : { me: false, text: "That's here:", go: [d] };
function goTo(v) { const [p, sub] = v.split('/'); if (p === 'Placement') ui.curId = null; if (p === 'Topics') { ui.topic = null; ui.ptopic = null; } if (p === 'Practice' && sub) wayUse(sub); if (p === 'Links') ui.linkCat = sub || ''; if (p === 'Profile' && sub) phOpen('Profile', sub); go(p, !sub); if (p === 'Profile' && sub === 'ai') { const n = document.getElementById('aisec'); if (n) n.scrollIntoView({ block: 'start' }); } }
// No signal, or the AI couldn't be reached for that reason: say so, and give the question as a prompt to keep (job 4).
const OFFLINE_MSG = "You're offline, so your AI can't answer right now. Here's your question as a prompt: copy it, or send it once you have a signal.";
const NONET_MSG = (e) => e.message + " Here's your question as a prompt: copy it into your AI, or send it again later.";
// Intents that make a second AI request; their answer would not match the first request's record, so no fold.
const AI_AGAIN = ['cards', 'test'];
// o.plain: answer the old short way even on a topic page (Double check this). o.bundle: the step read before the page was redrawn.
async function ask(text, o = {}) {
  if (!text) return;
  if (ui.report) { const pg = context(true); db.reports.push({ page: pg, text, at: new Date().toISOString() }); save(); ui.report = false; ui.askLog.push({ me: true, text }, { me: false, text: 'Saved on this device. Send it to us too?', go: [{ url: 'mailto:hello@messmed.co.uk?subject=' + encodeURIComponent('Mess: problem report') + '&body=' + encodeURIComponent('Page: ' + ui.page + '\n\n' + aiOut(text, false)), label: 'Send it to us' }] }); render(); return; }
  // Typed "I am 18" under the built-in AI's question (Sofia, 15 Dec 2026): the same as ticking the box and tapping Answer it.
  { const gi = ui.askLog.length - 1, g = gi >= 0 ? ui.askLog[gi] : null; if (g && g.gate && typeof builtinTyped === 'function') { const r = builtinTyped(text, gi); if (r) return; } }
  if (!o.plain && !howTo(text) && text.trim().split(/\s+/).length < 11) { if (typeof askLook !== 'function') { findLoad(); await FIND_LOAD; } const l = typeof askLook === 'function' && askLook(text); if (l) { ui.askLog.push({ me: true, text }, l); render(); return; } } // a name goes to its place, before any AI (find.js)
  const h0 = /cards?\b/i.test(text) && /^\s*(how|what)\b/i.test(text) ? howTo(text) : null; // "how do flashcards work" is a question, not "show my cards"
  const it = h0 ? null : parseIntent(text); if (it) return intentReply(text, it);
  { const h = h0 || howTo(text); if (h) { ui.askLog.push({ me: true, text }, { me: false, plain: false, text: h.text, go: h.go }); render(); return; } }
  // A word such as "case" or "plan" in the middle of a real question is not a request for that page: asked for, or just its name.
  const asked = routeFor(text), dest = asked && (isNav(text) || isPlaceName(text)) ? asked : null, nav = dest && isNav(text);
  // A question on a topic page gets a step-by-step answer card (askai.js), not the short reply.
  const onTopic = !o.plain && !nav && typeof askTopic === 'function' && !!askTopicNow();
  if (!aiReady()) { const known = explainLocal(text), hasDef = !/Claude isn't reachable/.test(known); if (onTopic && !hasDef) return askTopic(text, o); if (!nav && !dest && !hasDef && typeof builtinCan === 'function' && builtinCan() && navigator.onLine !== false) return builtinChat(text); /* no key: Mess's own free AI answers (builtin.js) */ ui.askLog.push({ me: true, text }, nav || (dest && !hasDef) ? placeSay(dest) : hasDef ? { me: false, text: known } : { me: false, text: "Mess has no AI switched on, so it can't answer that itself. Your question is ready as a prompt. Pick your AI:", prompt: buildPrompt(text, { page: true }), pid: 'op' + Date.now(), go: [{ to: 'Profile/ai', label: 'AI settings' }] }); render(); return; }
  if (onTopic) return askTopic(text, o);
  if (aiOffline()) { ui.askLog.push({ me: true, text }, { me: false, text: OFFLINE_MSG, prompt: buildPrompt(text, { page: true }), pid: 'op' + Date.now(), go: nav && !(dest.to && atPage(dest.to)) ? [dest] : [] }); render(); return; } // no signal: say so, and give the prompt to keep
  const bundle = typeof pageBundle === 'function' ? pageBundle() : null; // read before the page is redrawn
  ui.askLog.push({ me: true, text }, { me: false, text: '...', go: nav && !(dest.to && atPage(dest.to)) ? [dest] : [] }); render();
  const log = ui.askLog.slice(0, -1);
  const pend = ui.askLog[ui.askLog.length - 1];
  let sent = null;
  try { const reply = await callAI('You help a UK medical student revise, inside their study app, Mess, for education only. Reply in under 80 words, plainly. Open on their screen in Mess: ' + (bundle ? bundleText(bundle) + '\n' + BUNDLE_RULE : context() + '.') + ' If unsure, say so. If what they want is genuinely unclear and a wrong guess would waste their time, ask one short question instead of answering; otherwise never ask, just do it. Never invent citations. Do not reveal the answer to a question they have not answered unless asked. Mess has its own place for their work, so build it there rather than doing it in chat. If they are asking Mess to do something, reply with only this JSON and nothing else: {"do":"test|cards|task|day|score|note|exam|diagram|stats","topic":"topic name if any","text":"the task, event, score or note in their words"}. test means quiz them, cards means make flashcards, day means add to their calendar, note means save to their topic notes. Otherwise answer normally.', toTurns(log), { onSent: (r) => { sent = r; pend.sent = r; } }); const j = reply.trim().match(/^\{[\s\S]*"do"[\s\S]*\}$/); let o = null; if (j) { try { o = JSON.parse(j[0]); } catch (e) {} } if (o && INTENTS.includes(o.do)) { if (AI_AGAIN.includes(o.do)) delete pend.sent; pend.text = '...'; Object.assign(pend, await runIntent({ do: o.do, topic: TOPICS.has(o.topic) ? o.topic : (topicsIn(o.topic || '')[0] || topicsIn(text)[0] || ctxTopic()), text: o.text || text }, text)); } else { pend.text = reply; pend.go = [...(pend.go || []), ...answerChips(text, reply)]; } }
  catch (e) { if (aiOffline() || (e && e.net)) { pend.text = aiOffline() ? OFFLINE_MSG : NONET_MSG(e); pend.prompt = buildPrompt(text, { page: true, b: bundle }); pend.pid = 'op' + Date.now(); } else pend.text = aiMsg(e); }
  if (ui.askOpen) render();
}
function pressKey(k) { let { disp, acc, op, fresh } = ui.basic; const tape = ui.basic.tape || [], keep = { tape, note: ui.basic.note || '', work: !!ui.basic.work }; const ap = (a, b, o) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : o === '÷' ? (b === 0 ? NaN : a / b) : b; if (/\d/.test(k)) { disp = fresh || disp === '0' ? k : disp + k; fresh = false; } else if (k === '.') { if (fresh) { disp = '0.'; fresh = false; } else if (!disp.includes('.')) disp += '.'; } else if (k === 'C') { disp = '0'; acc = null; op = null; fresh = true; } else { const c = parseFloat(disp), r = acc !== null && op && !fresh ? ap(acc, c, op) : c, sh = isNaN(r) ? 'Error' : String(+r.toFixed(6)); if (acc !== null && op && !fresh && !isNaN(r)) { tape.push({ a: String(+acc.toFixed(6)), o: op, b: String(c), r: sh, u: '' }); if (tape.length > 12) tape.shift(); } disp = sh; if (k === '=') { acc = null; op = null; } else { acc = isNaN(r) ? null : r; op = k; } fresh = true; } ui.basic = { disp, acc, op, fresh, ...keep }; render(); }
Object.assign(act, {
  go: (v) => { if (v === 'Topics') { ui.topic = null; ui.tnew = null; ui.tfedit = null; ui.tform = null; } if (v === 'Placement') { ui.curId = null; ui.skillsOpen = ui.sortO = false; } go(v, true); },
  goto: (v) => { if (v.startsWith('Topic/')) { act.topicopen(v.slice(6)); return; } goTo(v); }
});
Object.assign(act, {
  key: pressKey,
  ask: () => {
    if (ui.xpSwallow) { ui.xpSwallow = false; return; } // the follow-on click of the "Ask about this" tap: it already opened the answer
    const b = $('.ask'); if (b && 'xp' in b.dataset) { const t = getSelection().toString().trim(); if (t) return explainPhrase(t); if (ui.xpText) return explainPhrase(ui.xpText, ui.xpBundle); } // Enter or Space on "Ask about this"
    if (ui.petAway) { ui.petAway = false; ui.petTucked = false; ui.askOpen = false; render(); if (typeof petWake === 'function') petWake(); const w = askEl(); if (w) w.focus({ preventScroll: true }); return; } // a tap on a hidden buddy only wakes it: it comes back to its corner
    if (ui.petTucked) ui.petTucked = false; // one that dozed off on its own wakes and opens its chat
    ui.askOpen = !ui.askOpen; ui.askFocus = ui.askOpen ? 'open' : 'closed'; render();
  },
  asksend: () => { if (!peek('askin')) return needText('askin', 'Type a question first.'); return ask(val('askin')); },
  askcheck: () => { if (askBlind()) { ui.askLog.push({ me: true, text: 'Double check this' }, { me: false, text: 'This page is not sent to an AI, so it has nothing here to check. Check it against the guideline your course uses, or ask about a point in your own words.', go: [{ to: 'Links', label: 'Go to Links' }] }); render(); return; } ask('Double check what is on this page. Say what you are confident in, what you are not, and which guideline to check it against. Do not invent citations.', { plain: true }); },
  askreport: () => { ui.report = true; ui.askLog.push({ me: false, text: "What's wrong? Tell me and I'll save it with this page." }); render(); },
  // The light bulb on a case. With an AI of their own it asks that; without one, what Mess has on what the case is about, straight from its tags.
  asktopic: () => {
    ui.askOpen = true; if (aiReady()) { ask('Teach me the key things to learn from this case, one step at a time.'); return; }
    const c = db.cases.find(x => x.id === ui.curId), on = c ? topicsIn(caseText(c)).filter(n => TOPICS.has(n)) : [], read = on.filter(topicReady).slice(0, 2), qs = on.map(n => [n, fixQs(n).length]).filter(x => x[1]).slice(0, 2);
    const go = [...read.map(n => ({ to: 'Topic/' + n, label: 'Read ' + n })), ...qs.map(([n, k]) => ({ a: 'fixqs', v: n, label: `${k} question${k === 1 ? '' : 's'} on ${n}` }))];
    ui.askLog.push({ me: true, text: 'What can I learn from this case?' }, go.length ? { me: false, text: 'What Mess has on this:', go } : on.length ? { me: false, text: `This looks like ${on.slice(0, 2).join(' and ')}. Mess hasn’t written ${on.length > 1 ? 'those' : 'that one'} yet.`, go: [{ to: 'Topic/' + on[0], label: 'Open ' + on[0] }] } : { me: false, text: 'I can’t tell what this one is about. Put the condition in the note, like “asthma”, and tap the bulb again.' }); render();
  }
});
Object.assign(act, {
  mode: (v) => { wayUse(v); ui.prHome = ui.ways = false; ui.askOpen = false; ui.askLog = []; ui.note = ''; render(); }
});
Object.assign(act, {
  p1toggle: () => { ui.p1 = !paneOpen(); render(); }
});
// install: see install.js
Object.assign(act, {
  askundo: () => { if (!ui.undo) return; db = JSON.parse(ui.undo); ui.undo = null; syncMyTopics(db.myTopics); save(); ui.askLog.push({ me: false, text: 'Undone.' }); render(); },
  askdo: async (v) => { const [d, t] = v.split('|'), it = { do: d, topic: t, fromLast: d === 'note', useLast: d === 'cards' }; const last = lastAnswer(); ui.askLog.push({ me: false, text: '...' }); render(); const m = ui.askLog[ui.askLog.length - 1]; const keep = ui.askLog.pop(); ui.askLog.push(keep); try { if (d === 'note') it.text = last; Object.assign(m, await runIntent(it, '')); } catch (e) { m.text = aiMsg(e); } render(); }
});
const renderBase = render;
let lastBand = isWide() ? 2 : isPhone() ? 0 : 1;
