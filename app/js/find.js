// Finding a topic by name, however it is typed. Home's search, the Topics page and the search in the ? all use this.
//  1. What was typed is in the name or another word for it. Accents, hyphens and US spellings don't matter (oedema, edema).
//  2. Nothing there: a name inside what was typed ("sepsis six" finds Sepsis, "mental capacity act" finds Mental capacity).
//  3. Still nothing anywhere: near spellings ("hypertention"), always shown as a question, "Did you mean", never opened for you.
// Fetched when a search box is first tapped (findLoad in topics.js); until then findAll there finds plain matches.
// Nothing clinical is written here: the names and other words come from the topic lists.
const fdNorm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').replace(/[^a-z0-9+]+/g, ' ').replace(/[ao]e/g, 'e').trim();
// How many slips apart two words are (a letter wrong, missing, extra, or two swapped). part: b may carry on, for a word half typed.
function fdSlips(a, b, part) {
  const n = a.length, m = b.length, d = [Array.from({ length: m + 1 }, (_, j) => j)];
  for (let i = 1; i <= n; i++) { d[i] = [i]; for (let j = 1; j <= m; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } }
  return part ? Math.min(...d[n]) : d[n][m];
}
const fdBones = (w) => w.replace(/[aeiouy]/g, ''); // a word without its vowels, the letters most often got wrong
const fdLet = (w) => w.length < 4 ? 0 : w.length < 8 ? 1 : 2; // slips allowed in a word this long
// Words people search by that aren't another name for the topic, so nothing but the search uses them.
const FD_TOPIC_ALSO = { Anaphylaxis: ['EpiPen', 'EpiPens', 'auto-injector', 'autoinjector', 'adrenaline pen', 'allergic reaction', 'severe allergic reaction'] };
const fdWords = (t) => [t.name, ...(t.al || []), ...(t.find || []), ...(Object.hasOwn(FD_TOPIC_ALSO, t.name) ? FD_TOPIC_ALSO[t.name] : [])];
const FD_KEPT = new WeakMap(); // each topic's words, tidied once; done again if its names change
function fdKept(t) { const raw = fdWords(t), key = raw.join('|'), k = FD_KEPT.get(t); if (k && k.key === key) return k.w; const w = raw.map(x => ({ raw: x, n: fdNorm(x) })).filter(x => x.n); FD_KEPT.set(t, { key, w }); return w; }
// Every topic in the list that fits, best first: { t, why } where why is the other word it was found by.
function fdIn(list, q) {
  const n = fdNorm(q); if (!n) return []; const out = [];
  for (const t of list) { let best = null; fdKept(t).forEach((w, i) => { const at = (' ' + w.n).indexOf(' ' + n), r = w.n === n ? 0 : w.n.startsWith(n) ? 1 : at >= 0 ? 2 : n.length > 4 && w.n.includes(n) ? 3 : 9; /* a short one only starts a word: AF is not in schizoAFfective, UTI not in aUTIsm */ if (r < 9 && (!best || r + (i ? .5 : 0) < best.r)) best = { t, r: r + (i ? .5 : 0), why: i ? w.raw : '' }; }); if (best) out.push(best); }
  if (!out.length && n.includes(' ')) for (const t of list) { let best = null; fdKept(t).forEach((w, i) => { const whole = (' ' + n + ' ').includes(' ' + w.n + ' '), ok = w.n.length > 3 ? whole : whole && /^[A-Z0-9]{2,3}$/.test(w.raw) && new RegExp('\\b' + w.raw + '\\b').test(q); if (ok && (!best || w.n.length > -best.r)) best = { t, r: -w.n.length, why: i ? w.raw : '' }; }); if (best) out.push(best); }
  return out.sort((a, b) => a.r - b.r || a.t.name.localeCompare(b.t.name));
}
function fdNear(list, q) {
  const qs = fdNorm(q).split(' ').filter(Boolean); if (!qs.some(w => w.length > 3)) return []; const out = [];
  for (const t of list) { let best = null; fdKept(t).forEach((w, i) => { const ws = w.n.split(' '); let sum = 0; for (const x of qs) { const far = fdLet(x); let s = 9; for (const y of ws) { if (Math.abs(y.length - x.length) <= far) s = Math.min(s, fdSlips(x, y)); if (x.length > 4 && y.length > x.length) s = Math.min(s, fdSlips(x, y, true) + .5); } if (s > far) return; sum += s; } sum += Math.abs(ws.length - qs.length) * .1 + (i ? .05 : 0); if (!best || sum < best.r) best = { t, r: sum, why: i ? w.raw : '', near: true }; }); if (best) out.push(best); }
  for (const x of out) { if (typeof topicReady === 'function' && topicReady(x.t.name)) x.r -= .25; if (fdSlips(qs[0], fdNorm(x.t.name).split(' ')[0]) <= fdLet(qs[0])) x.r -= .15; if (fdBones(qs[0]) === fdBones(fdNorm(x.t.name).split(' ')[0])) x.r -= .15; } // of two about as close, one with a story, one whose name starts that way, and one with only a vowel wrong (diabetis is diabetes before diabetic)
  out.sort((a, b) => a.r - b.r || a.t.name.localeCompare(b.t.name)); return out.filter(x => x.r <= out[0].r + 1).slice(0, 5);
}
// The rest of Mess by name: its pages, each part of You, what is in Help, and every calculator (PLACES in tools.js has the games and ways to practise).
// Same shape: [name, what it is, where it opens, the words that find it, whether it is there today]. The words are phrases with commas between;
// one typed in full ("focus", "font size") puts its place above topics that only share a word (Sofia, 26 Dec 2026: "able to search for almost anything").
// Where it opens: a page, 'do:' and an action, 'act:' and an action with what it is given, 'help:' and a part of help.html, or 'calc:' and a calculator.
// Other names people use for a calculator or a site (words from the search test, 26 Dec 2026).
const FD_CALC_ALSO = { gcs: 'gcs', cg: 'crcl cockcroft gault', chadsvasc: 'chads chadsvasc cha2ds2vasc', curb: 'curb65', news2: 'news early warning', gbs: 'blatchford gbs', hasbled: 'hasbled', phq9: 'phq phq9', gad7: 'gad gad7', adjca: 'corrected calcium', osm: 'osmolarity', aa: 'aa gradient', infusion: 'drip rate', units: 'units of alcohol' };
const FD_LINK_ALSO = { MDCalc: 'md calc', Radiopaedia: 'radiopedia', 'LITFL ECG library': 'life in the fast lane', 'PSA official site': 'prescribing safety assessment', 'Resuscitation Council UK': 'resus', 'GMC MLA': 'ukmla mla licensing assessment', 'Patient.info': 'patient info', Anki: 'ankiweb' };
function fdPlaces(q) {
  const on = (p) => db.pages[p] !== false, web = !inClaude(), you = (k, n, words, there = true) => [n, 'Settings, in You', 'Profile/' + k, words, there], help = (k, n, words) => [n, 'Help guide', 'help:' + k, words, web], n = fdNorm(q).replace(/ /g, '');
  const calcs = on('Tools') && n.length > 2 ? CALCS.filter(c => fdHas(FD_CALC_ALSO[c.id] || '', fdNorm(q).split(' ')) || fdNorm(c.name).split(' ').some((w, i, l) => l.slice(i).join('').startsWith(n))).slice(0, 4).map(c => [c.name, 'Calculator', 'calc:' + c.id, String(q).toLowerCase(), true]) : [];
  return [
    ['Learn', 'Every topic, drug and symptom', 'Topics', 'learn, topics, conditions, drugs, symptoms, stories, browse, a-z', on('Topics')],
    ['Practise', 'Questions, flashcards and more ways', 'Practice', 'practise, practice, revise, revision', on('Practice')],
    ['Key points', 'One line from each question you’ve done', 'Points', 'key points, key point, summary, summaries, one liners, take home, take-home points, night before, high yield', on('Practice') && kpAny()],
    ['Questions with your notes', 'Do them again', 'act:qnset', 'question notes, notes on questions, saved questions, bookmarked, flagged questions', on('Practice') && qnAll().length > 0 && qnSet().length > 0],
    ['Look-ups', 'What you wrote down to look up', 'Look', 'look-ups, look ups, lookups, look-up, look up, to look up', on('Placement')],
    ['Placement', 'Your log and practical skills', 'Placement', 'placement, logbook, logs, my logs, cases, my cases, portfolio, eportfolio, e-portfolio, ward, rotation, patients, folder, folders, sign-off, sign off, reflection, reflections', on('Placement')],
    ['Your notes', 'Everything you have written, in one place', 'act:npall', 'your notes, my notes, note, notes, all my notes, write a note, new note, notebook', typeof npOn === 'function'],
    ['Quick note', 'A blank page for the ward', 'Note', 'quick note, quick notes, ward note, ward notes, jot', on('Placement')],
    ['Practical skills', 'Placement: tick them off', 'act:fdskills', 'practical skills, skills, clinical skills, procedures', on('Placement')],
    ['How it’s going', 'Your scores and weak spots', 'Gaps', 'stats, statistics, scores, my scores, progress, weak spots, weak areas, weak topics, gaps, how am i doing, how im doing, am i doing ok, marks, performance, passmed, pastest, quesmed, results', on('Gaps')],
    ['Ask Mess', 'Type a question, about Mess or a topic', 'act:ask', 'ask, ask a question, ask a doctor, chat', true],
    ['Toolbox', 'Calculators, links, focus candle', 'More', 'toolbox, tools, more, calculators', true],
    ['Links', 'Other sites worth using', 'Links', 'links, websites, resources', on('Links')],
    ['Add notes or cards', 'Anki, Quizlet, slides and lectures', 'do:import', 'import, upload, add notes, add cards, slides, lectures, my lectures, powerpoint, pdf, quizlet, anki, new card, make a card, add a card', true],
    ['Focus candle', 'A timer to work beside', 'do:focus', 'focus candle, candle, focus, timer, pomodoro, study timer, concentrate, wax', petOn()],
    ['Focus candle', 'A timer. It comes with a buddy: turn one on', 'Profile/pet', 'focus candle, candle, focus, timer, pomodoro, study timer, concentrate', !petOn()],
    ['Make it yours', 'Choose what Mess shows', 'act:toolbox:yours', 'make it yours, customise, customize, personalise, ways to practise, turn off', true],
    ['Arrange Home', 'Move, add or hide what is on it', 'act:fdhome', 'arrange home, home, customise home, widgets, layout, rearrange, boxes', true],
    ['What moved', 'Where the old tabs went', 'act:toolbox:moved', 'what moved, moved, old tabs, where is', true],
    ['Home', 'Your day, to-dos and exam date', 'Today', 'today, to-do, to do, todo, to-dos, todos, tasks, calendar, timetable, exam date, countdown, diary, planner, week, reminder, reminders', true],
    ['You', 'Every setting, in one place', 'Profile', 'you, settings, setting, my settings, preferences, options', true], you('look', 'Colours', 'colours, colors, theme, themes, dark mode, light mode, night mode, background, look, appearance, ' + Object.values(THEMES).map(t => t.name.toLowerCase()).join(', ')), you('pet', 'Your buddy', 'buddy, pet, pets, change my pet, change pet, change buddy, change my buddy, new pet, pick a pet, lub, zip, nox, companion, notifications, chatty'),
    you('read', 'Reading and sound', 'reading and sound, reading, read aloud, read to me, sound, sounds, voice, voices, speaker, listen, font, font size, text size, bigger text, larger text, dyslexia, dyslexic, accessibility', typeof rdRow === 'function'),
    you('ai', 'AI', 'ai, ai settings, ai key, key, api key, free ai, own ai, chatbot'), ['Pages', 'Turn a part of Mess off', 'act:toolbox:pages', 'pages, hide, turn off', true], you('save', 'Backup', 'backup, back up, save, export, restore, download my data, delete, delete my data, reset, clear, wipe, erase, transfer, start again, new phone'),
    you('about', 'About you', 'about you, profile, name, year, uni, university, course, curriculum, account'), you('install', 'Install Mess', 'install, app, download, home screen', web), ['Help', web ? 'The guide, a tour, or message us' : 'A short tour', 'act:toolbox:help', 'help, support, stuck', true],
    ['Show me around', 'A short tour', 'act:tourstart', 'tour, show me around, intro, replay, replay the intro, demo, tutorial, how it works', true],
    help('', 'Help guide', 'help guide, guide, manual, instructions, how do i, how to, faq'), ['Message us', 'Something broken, or an idea', 'act:toolbox:help', 'message sofia, report a problem, report, problem, bug, broken, not working, message us, contact, email, feedback, suggest a fix, suggestion, mistake, wrong', web],
    help('sources', 'Where the content comes from', 'sources, source, references, is this checked, checked, accurate, accuracy, trust, gmc, ukmla, mla, who wrote this, medical review'), help('free', 'Why it’s free', 'free, price, cost, pay, subscription, ko-fi, kofi, donate, who made this, sofia'),
    help('privacy', 'Privacy', 'privacy, my data, data, cookies, tracking, gdpr'), help('offline', 'Using Mess offline', 'offline, no signal, no wifi, no internet'),
    ...calcs
  ].filter(p => p[4]);
}
// Just a name typed in the pet's box, "asthma" or "where are my notes": what Mess has by that name, before any AI (Sofia, 30 Dec 2026: "does ask or find anything acc work").
function askLook(text) {
  const all = fdNorm(text), t = all.replace(/^(where (is|are|s|do i find|can i find)|wheres|find|show me|open|go to|take me to) /, '').replace(/^the /, ''); if (!t) return null;
  if (/\bcopy\b.*\b(logs?|cases?|portfolio)\b/.test(all)) return { me: false, text: 'Open the log and tap the copy symbol at the top. Then paste it into your portfolio.', go: [{ to: 'Placement', label: 'Your log' }] };
  if (/^what (should|do|shall|can) i (do|study|revise|learn)( first| now| next)?( today| now)?$/.test(all)) { const d = db.cards.filter(cardIsDue).length; return { me: false, text: d ? `You have ${d} card${d === 1 ? '' : 's'} due. Start there.` : 'Home has your day on it.', go: [...(d ? [{ to: 'Practice/Flashcards', label: 'Flashcards' }] : []), { to: 'Today', label: 'Home' }] }; }
  const hit = [...TOPICS.values()].find(x => [x.name, ...x.al].some(a => fdNorm(a) === t)), n = hit && hit.name, k = n ? fixQs(n).length : 0;
  const at = n ? [] : placeFind(t).filter(p => placeIs(p, t) || placeIs(p, 'my ' + t) || placeIs(p, t.replace(/^my /, ''))).filter((p, i, l) => !p[2].startsWith('calc:') || l.every(x => x[2].startsWith('calc:'))).slice(0, 2);
  const go = [...(n ? [{ to: 'Topic/' + n, label: (topicReady(n) ? 'Read ' : 'Open ') + n }] : []), ...(k ? [{ a: 'fixqs', v: n, label: `${k} question${k === 1 ? '' : 's'} on ${n}` }] : []), ...at.map(p => ({ a: 'askplace', v: p[2], label: p[0] }))];
  return go.length ? { me: false, text: n ? 'What Mess has on this:' : 'Here it is:', go } : null;
}
// A few words that are not quite a name, "angina treatment" or "my acronym": the top of what Find anything shows, above the AI's offer and
// while they type. A whole question goes to the answer alone, and a guess at a misspelling is never offered here.
function askHits(text, max = 4) {
  const t = String(text || '').trim().replace(/^(what ?(is|are|'s)|whats|my|the) (an? |the )?/i, '').replace(/[?.!]+$/, ''), w = t.split(/\s+/);
  if (t.length < 2 || w.length > 5 || /^(why|how|what|when|which|who|where|should|does|do|did|is|are|can|could|would|will|explain|double|test|quiz|make|add|give|tell|compare)$/i.test(w[0]) || w.length === 1 && t !== String(text).trim() && t.length < 3) return '';
  const d = new DOMParser().parseFromString(hfindOut(t), 'text/html'), l = [...d.querySelectorAll('.hfindhit:not([data-near])')].slice(0, max).map(x => x.closest('.fdcard') || x);
  return l.length ? `<div class="askhits" role="group" aria-label="In Mess"><p class="s m">In Mess</p>${l.map(x => x.outerHTML).join('')}</div>` : '';
}
// The page it opens is under the chat, so the chat goes first.
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.askhits [data-a]')) ui.askOpen = false; }, true);
Object.assign(act, { askplace: (v) => { ui.askOpen = false; ui.askLog = []; render(); act.placego(v); } });
// ---- What is yours, by the words in it: flashcards, to-dos, logs, notes and look-ups. Kept on this device like everything else; nothing is sent.
// Each word typed has to start a word in it. A card opens where it is, answer and all; the rest go to where they live.
const fdHas = (text, ws) => { const t = ' ' + fdNorm(text); return ws.every(w => t.includes(' ' + w)); };
const fdBit = (text, ws) => { const t = String(text).replace(/\s+/g, ' ').trim(); if (t.length < 90) return t; const low = t.toLowerCase(), at = Math.max(0, low.indexOf(ws[0]) - 30), a = at ? t.indexOf(' ', at) + 1 : 0; return (a ? '…' : '') + t.slice(a, a + 86).trimEnd() + '…'; };
function fdMine(q) {
  const ws = fdNorm(q).split(' ').filter(Boolean), out = []; if (ws.join('').length < 3) return out; const S = (x) => typeof x === 'string' ? x : '', O = (x) => x && typeof x === 'object' ? x : {};
  const add = (kind, max, l) => l.slice(0, max).forEach(x => out.push({ kind, ...x }));
  add('To-do', 2, L0(db.tasks).filter(t => t && fdHas(S(t.t), ws)).sort((a, b) => !!a.done - !!b.done).map(t => ({ t: S(t.t), s: t.done ? 'Done' : '', a: 'fdtodo', v: S(t.t) })));
  add('Your log', 2, L0(db.cases).filter(c => c && fdHas(caseText(c) + ' ' + S(c.note), ws)).map(c => ({ t: fdHas(S(c.title), ws) ? S(c.title) : fdBit(caseText(c), ws), s: isDay(c.on) ? new Date(c.on + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '', a: 'caseopen', v: S(c.id) })));
  add('Your note', 2, [...Object.entries(O(db.ownNotes)).flatMap(([n, l]) => L0(l).filter(x => x && !x.bin && fdHas(S(x.title) + ' ' + S(x.t) + ' ' + S(x.from), ws)).map(x => ({ t: fdBit([S(x.title), S(x.t)].filter(Boolean).join(': '), ws), s: n || 'Your notes', a: 'ynopen', v: n + '|' + S(x.id) })))]);
  add('Your card', 2, L0(db.cards).filter(c => c && fdHas(S(c.f) + ' ' + S(c.b), ws)).map(c => ({ t: fdBit(S(c.f), ws), s: S(c.topic), back: S(c.b) })));
  add('Your questions', 1, [...new Set(L0(db.myQs).map(x => x && S(x.set)))].filter(n => n && fdHas(n, ws)).map(n => ({ t: fdBit(n, ws), s: 'A set you brought in', a: 'qsets', v: '' })));
  add('Your question', 1, L0(db.myQs).filter(x => x && fdHas(S(x.stem), ws)).map(x => ({ t: fdBit(x.stem, ws), s: S(x.topic), a: 'mineopen', v: S(x.topic) })).filter(x => TOPICS.has(x.v)));
  return out.slice(0, 6);
}
const fdMineRows = (q) => fdMine(q).map(x => { const s = `<span class="s m">${x.kind}${x.s ? ' · ' + esc(x.s) : ''}</span>`; return x.a ? `<button class="hfindhit fdm" data-a="${x.a}" data-v="${esc(x.v)}"><b>${esc(x.t)}</b>${s}</button>` : `<details class="fdcard"><summary class="hfindhit fdm"><b>${esc(x.t)}</b>${s}</summary><p>${esc(x.back)}</p></details>`; }).join('');
// The sites in Links, by name or by what they are for. They open in a new tab, as they do in the Toolbox.
const fdSites = (q) => { const ws = fdNorm(q).split(' ').filter(Boolean); if (ws.join('').length < 3 || db.pages.Links === false) return ''; return LINKS.filter(l => fdHas(l.name + ' ' + (FD_LINK_ALSO[l.name] || ''), ws)).slice(0, 3).map(l => `<a class="hfindhit" href="${esc(l.url)}" target="_blank" rel="noopener" data-open="${esc(l.name)}"><b>${esc(l.name)} <span aria-hidden="true">↗</span></b><span class="s m">Link</span></a>`).join(''); };
// A practical skill by its name goes to its own line on Placement.
const fdSkills = (q) => { const ws = fdNorm(q).split(' ').filter(Boolean); if (ws.join('').length < 3 || db.pages.Placement === false || typeof SKILL_LIST === 'undefined') return ''; return SKILL_LIST.filter(s => fdHas(s.name, ws) || (s.re && (String(q).match(s.re) || [])[0] === String(q).trim())).slice(0, 2).map(s => `<button class="hfindhit" data-a="fdskills" data-v="${esc(s.id)}"><b>${esc(s.name)}</b><span class="s m">Practical skill</span></button>`).join(''); };
const fdFlash = (el) => { if (!el) return; el.scrollIntoView({ block: 'center' }); el.classList.add('fdflash'); setTimeout(() => el.classList.remove('fdflash'), 1800); };
Object.assign(act, {
  fdhome: () => { go('Today'); if (!isPhone() && act.lharr && document.getElementById('lhome')) act.lharr(); else act.todayedit(); },
  fdskills: (v) => { findShut(); ui.tq = ''; ui.skillsOpen = true; ui.curId = null; go('Placement'); setTimeout(() => fdFlash(document.querySelector(v ? `[data-a="skilltick"][data-v="${CSS.escape(v)}"]` : '[data-a="skillsopen"]') || document.querySelector('[data-a="skillsopen"]')), 120); },
  fdtodo: (v) => { findShut(); ui.tq = ''; go('Today'); setTimeout(() => { const b = [...document.querySelectorAll('main li, main .task, #lhome li')].filter(x => x.textContent.includes(v)).pop(); if (b) fdFlash(b); else toast('It’s on your to-do list, which isn’t showing on Home.'); }, 150); },
});
// Topics and Beyond conditions pages. near is true when these are only near spellings; also is the other word it was found by.
findAll = function (q) {
  const T = [...TOPICS.values()], P = typeof PRACTICE === 'object' ? [...PRACTICE.values()] : [], had = P.length && typeof practiceFind === 'function' ? practiceFind(q) : [];
  const also = (l) => l.map(h => ({ ...h, also: h.why && fdNorm(h.why) !== fdNorm(h.t.name) ? h.why : '' }));
  const topics = also(fdIn(T, q)), practice = had.length ? had.map(t => ({ t, why: '' })) : fdNorm(q).length > 2 ? also(fdIn(P, q)) : [];
  if (topics.length || practice.length || placeFind(q).length || fdMine(q).length || fdSites(q) || fdSkills(q) || (typeof symMatch === 'function' && symMatch(q).length)) return { topics, practice, near: false };
  const a = also(fdNear(T, q)), b = also(fdNear(P, q)); return { topics: a, practice: b, near: a.length + b.length > 0 };
};
// The skills' names come with Placement's own code: fetched now, so a skill can be found from any page.
if (db.pages.Placement !== false && typeof SKILL_LIST === 'undefined') { logLoad(); Promise.resolve(LOG_LOAD).then(() => { const o = document.getElementById('hfindout'); if (o && ui.hfindQ) o.innerHTML = hfindOut(ui.hfindQ); }).catch(() => { }); }
