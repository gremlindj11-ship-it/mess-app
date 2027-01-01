// Mess · tools.js · Tools: calculators and pull-out boxes. (Reference ranges were removed on 30 Nov: they came from a revision site. Rebuild only from an open source.)
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

const calcOutHTML = (c, r) => r ? `<b class="mono">${esc(r.text)}</b>${r.note ? `<span>${esc(r.note)}</span>` : ''}${r.extra ? `<span class="s">${esc(r.extra)}</span>` : ''}` : '<span class="m">Fill these in to see the answer.</span>';
function calcBody(id) { const cur = CALCS.find(c => c.id === id); if (!cur) return ''; const st = (ui.cv = ui.cv || {})[id] = (ui.cv[id] || {}); if (cur.basic) return `<div class="mono calcdisp">${esc(ui.basic.disp)}</div><div class="keys">${['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'].map(k => `<button class="key ${/[÷×−+=]/.test(k) ? 'op' : ''}" data-a="key" data-v="${k}">${k}</button>`).join('')}<button class="key clr" data-a="key" data-v="C">Clear</button></div>${calcWork()}`; const r = calcResult(cur, st); return `${cur.sex ? `<div class="row" style="gap:6px;margin-bottom:10px">${[['M', 'Male'], ['F', 'Female']].map(([k, l]) => `<button class="seg ${(st.sex || 'M') === k ? 'on' : ''}" data-a="calcsex" data-v="${k}">${l}</button>`).join('')}</div>` : ''}${(cur.fields || []).length ? `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:9px">${cur.fields.map(([k, l, u]) => `<div><label class="l" for="cv-${id}-${k}">${esc(l)}${u ? ` <span class="m">(${esc(u)})</span>` : ''}</label><input class="f" id="cv-${id}-${k}" type="number" inputmode="decimal" value="${esc(st[k] ?? '')}" data-cv="${k}"></div>`).join('')}</div>` : ''}${(cur.selects || []).map(([l, o], i) => `<label class="l" for="cs-${id}-${i}" style="margin-top:8px">${esc(l)}</label><select class="f" id="cs-${id}-${i}" data-cvs="${i}">${o.map(([t], n) => `<option value="${n}" ${String(st['s' + i] ?? Math.max(0, o.findIndex(x => x[1] === 0))) === String(n) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`).join('')}${(cur.items || []).map(([l, p], i) => `<button class="calcitem ${st['i' + i] ? 'on' : ''}" data-a="calcitem" data-v="${i}" aria-pressed="${!!st['i' + i]}"><span class="box">${st['i' + i] ? '✓' : ''}</span><span>${esc(l)}</span><span class="m mono">${p > 0 ? '+' : ''}${p}</span></button>`).join('')}<div class="calcres" id="out-${id}">${calcOutHTML(cur, r)}</div>${cur.src ? `<p class="s m" style="margin:8px 0 0">${esc(cur.src)}</p>` : ''}`; }
const winTitle = (id) => id === 'pins' ? 'Pinned links' : (CALCS.find(c => c.id === id) || {}).name || '';
const winBody = (id) => id === 'pins' ? (LINKS.filter(l => db.pins[l.name]).map(l => `<a class="btn" style="display:inline-flex;align-items:center;text-decoration:none;margin:0 6px 6px 0" href="${l.url}" target="_blank" rel="noopener">${esc(l.name)} ↗</a>`).join('') || '<p class="m">Pin links in the Toolbox and they show up here.</p>') : calcBody(id);
// A box Mess no longer has (e.g. reference ranges, from an old backup or undo) is skipped, not drawn empty.
function winsHTML() { return (db.wins || []).map((w, i) => !winTitle(w.id) ? '' : `<aside class="twin ${w.full ? 'full' : ''}" data-calc="${w.id}" data-win="${w.id}" aria-label="${esc(winTitle(w.id))}" style="${w.full ? '' : `left:${w.x}px;top:${w.y}px;width:${w.w || 330}px;${w.h ? `height:${w.h}px;` : ''}`}z-index:${50 + i}"><div class="twhead" data-drag title="Drag to move"><span class="dragpill" aria-hidden="true"></span><b>${esc(winTitle(w.id))}</b><span class="grow"></span><button class="toolx" data-a="winfull" data-v="${w.id}" title="${w.full ? 'Back to a small box' : 'Full screen'}" aria-label="${w.full ? 'Back to a small box' : 'Full screen'}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${w.full ? '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>' : '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'}</svg></button><button class="toolx" data-a="winclose" data-v="${w.id}" aria-label="Close">×</button></div><div class="twbody">${winBody(w.id)}</div><span class="toolgrip" data-grip aria-hidden="true"></span></aside>`).join(''); }
function fitWins() { document.querySelectorAll('.twin:not(.full)').forEach(el => { const r = el.getBoundingClientRect(), vw = innerWidth, vh = innerHeight; const x = Math.max(6, Math.min(r.left, vw - r.width - 6)), top = isPhone() ? 60 : 6 /* never over Find anything */, y = Math.max(top, Math.min(r.top, vh - Math.min(r.height, vh - 12) - 6)); el.style.left = x + 'px'; el.style.top = y + 'px'; }); }
function openWin(id) { db.wins = db.wins || []; const had = db.wins.findIndex(w => w.id === id); if (had >= 0) { db.wins.push(db.wins.splice(had, 1)[0]); } else { const n = db.wins.length, rail = isPhone() ? 60 : 110; const cols = Math.max(1, Math.floor((innerWidth - rail) / 342)), col = n % cols, row = Math.floor(n / cols); db.wins.push({ id, x: isPhone() ? rail : innerWidth - 342 * (col + 1), y: (isPhone() ? 64 : 24) + row * 40, w: isPhone() ? innerWidth - 72 : 330 }); } ui.tbx = null; save(); render(); }
// The calculator's optional "Working": a tape of every sum done (tap an answer to use it again, give it a unit), a line for
// the givens, and the unit steps. Kept for the visit only (ui.basic), never saved. Sofia, 14 Dec: notes "specific for maths".
const CALC_UNITS = ['mg', 'micrograms', 'g', 'kg', 'mL', 'L', 'mL/h', 'mg/kg', 'mg/mL', 'tablets', '%', 'drops/min'];
function calcWork() {
  const b = ui.basic, tape = b.tape || [], on = !!b.work;
  const head = `<button class="calcworkb${on ? ' on' : ''}" data-a="calcwork" aria-expanded="${on}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2 14l1-4 8-8 3 3-8 8z M9.5 3.5l3 3" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg><span>Working</span>${tape.length ? `<span class="calcn">${tape.length}</span>` : ''}</button>`;
  if (!on) return head;
  return `${head}<div class="calcwork" id="calcwork">
<input class="f calcnote" data-calcnote aria-label="The givens" placeholder="The givens: 70 kg, every 8 hours, 250 mg in 5 mL" value="${esc(b.note || '')}">
${tape.length ? `<ol class="calctape">${tape.map((t, i) => `<li><span class="mono">${esc(t.a)} ${esc(t.o)} ${esc(t.b)} =</span><button class="mono calcuse" data-a="calcuse" data-v="${i}" aria-label="Use ${esc(t.r)} again">${esc(t.r)}</button><select class="calcunit" data-tapeunit="${i}" aria-label="Unit for ${esc(t.r)}"><option value="">unit</option>${CALC_UNITS.map(u => `<option${t.u === u ? ' selected' : ''}>${u}</option>`).join('')}</select></li>`).join('')}</ol>` : '<p class="s m calcnone">Each sum you do lands here as a line. Tap an answer to use it again, and give it a unit so a step never loses one.</p>'}
<p class="s m calcsteps mono">kg → g → mg → micrograms: ×1,000 each step<br>L → mL: ×1,000</p>
${tape.length || b.note ? '<button class="btn sm" data-a="calcwipe">Clear working</button>' : ''}</div>`;
}
if (typeof document !== 'undefined') {
  document.addEventListener('input', (e) => { const t = e.target; if (t && t.dataset && 'calcnote' in t.dataset) ui.basic.note = t.value; });
  document.addEventListener('change', (e) => { const t = e.target; if (t && t.dataset && 'tapeunit' in t.dataset) { const l = (ui.basic.tape || [])[+t.dataset.tapeunit]; if (l) l.u = t.value; } });
}
Object.assign(act, {
  calcwork: () => { ui.basic.work = !ui.basic.work; render(); },
  calcuse: (v) => { const l = (ui.basic.tape || [])[+v]; if (!l) return; ui.basic = { ...ui.basic, disp: l.r, fresh: true }; render(); },
  calcwipe: () => { ui.basic.tape = []; ui.basic.note = ''; render(); },
  // The Toolbox (js/toolbox.js, fetched the first time): calculators, links, the candle, bringing work in. k: which part.
  toolbox: (k) => { findShut(); ui.tbx = k || 'home'; ui.tbFrom = ['toolbox', k || '']; ui.askOpen = false; ui.calcQ = ''; loadScript('js/toolbox.js', () => typeof tbPaint === 'function').then(() => { if (ui.tbx) render(); }).catch(() => { ui.tbx = null; toast('That needs a signal the first time. Try again when you have one.'); }); },
  winopen: (v) => openWin(v),
  winclose: (v) => { db.wins = db.wins.filter(w => w.id !== v); save(); render(); },
  winfull: (v) => { const w = db.wins.find(x => x.id === v); w.full = !w.full; save(); render(); },
  calcitem: (v) => { const st = ui.cv[ui.calcId]; st['i' + v] = !st['i' + v]; render(); },
  calcsex: (v) => { ui.cv[ui.calcId].sex = v; render(); }
});
// The hospital corridor (rooms-and-story.md): one door for each game room that works, and how far each is restored.
// Only working doors are shown. The counts are finished rounds (db.game), capped at what the room has to fix
// (the same lists as js/game/restore.js: tests/corridor.test.js checks the totals match).
const HOSP_ROOMS = [
  { id: 'ward', sign: 'WARD', to: 'Practice/On call', name: 'On call', total: 6, on: () => typeof ocOn === 'function' && ocOn() && db.sections['On call'] !== false },
  { id: 'pharm', sign: 'GOLDEN HOUR', to: 'Practice/Pharmacy', name: 'Golden Hour', total: 6, on: () => db.sections.Pharmacy !== false },
  { id: 'bside', sign: 'BEDSIDE', to: 'Practice/Bedside', name: 'Bedside', total: 0, on: () => typeof bsOn === 'function' && bsOn() && db.sections.Bedside !== false },
  { id: 'skills', sign: 'SKILLS', to: 'Practice/OSCE', name: 'OSCE', total: 0, on: () => db.sections.OSCE !== false }];
const hospDone = (r) => { const g = db.game && typeof db.game === 'object' ? db.game[r.id] : null; return Math.max(0, Math.min(r.total, Math.floor(Number(g && g.shifts)) || 0)); };
function hospCorr(only) {
  const rooms = HOSP_ROOMS.filter(r => r.on() && (!only || only.includes(r.id))); if (!rooms.length) return null;
  const done = rooms.reduce((a, r) => a + hospDone(r), 0), total = rooms.reduce((a, r) => a + r.total, 0);
  const door = (r) => { const n = hospDone(r), full = r.total > 0 && n === r.total; return `<button class="door d-${r.id}${full ? ' full' : ''}" data-a="goto" data-v="${r.to}"><span class="dlamp" aria-hidden="true"></span><span class="dsign">${r.sign}</span><span class="dleaf" aria-hidden="true"><i></i></span>${r.total ? `<span class="dpips" aria-hidden="true">${Array.from({ length: r.total }, (x, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>` : '<span class="dpips" aria-hidden="true"></span>'}<span class="dname">${r.name}</span>${r.total ? `<span class="twvh">, ${n} of ${r.total} fixed</span>` : ''}</button>`; };
  return { done, total, doors: `<div class="corr" data-n="${rooms.length}">${rooms.map(door).join('')}${typeof petOn === 'function' && petOn() ? `<span class="corrpet" aria-hidden="true">${petImg(db.pet.kind, 'idle', 2)}</span>` : ''}</div>` };
}
// 22 Dec 2026 (Sofia, on seeing every door on Home: "maybe a games area.. quick access to ur favs in the customise bit"):
// the games have a page of their own, Games (every working door, and Beat runner), and Home's Games band shows only the
// games you marked as favourites (db.favGames: room ids from HOSP_ROOMS, and 'beat'). With none marked Home shows nothing
// about games (Sofia, same evening: "not at all in ur face if u dont want to use them"); Games is one of the ways to practise.
// Favourites are picked on the Games page or in Customise Home. Anything in db.favGames that is not a working game is ignored.
const BEAT_IC = '<path d="M2 12h4l2-5 3 10 3-8 2 3h6"/>';
const gameList = () => [...HOSP_ROOMS.filter(r => r.on()).map(r => [r.id, r.name]), ...(typeof petOn === 'function' && petOn() ? [['beat', 'Beat runner']] : [])];
const gameFavs = () => { const ok = gameList().map(g => g[0]); return (Array.isArray(db.favGames) ? db.favGames : []).filter((k, i, a) => typeof k === 'string' && ok.includes(k) && a.indexOf(k) === i); };
const beatTile = () => `<button class="mtile" data-a="petgame" data-v="more"><span class="hic"><svg viewBox="0 0 24 24" aria-hidden="true">${BEAT_IC}</svg></span><span class="hl2">Beat runner</span></button>`;
function gameFavPick(label) {
  const all = gameList(), favs = gameFavs(); if (!all.length) return '';
  return `<div class="gfavs" role="group" aria-label="Favourite games"><span class="s m">${label}</span><div class="pills">${all.map(([id, nm]) => { const on = favs.includes(id); return `<button class="pill gfav${on ? ' on' : ''}" data-a="gamefav" data-v="${id}" aria-pressed="${on}"><span aria-hidden="true">${on ? '★' : '☆'}</span> ${esc(nm)}</button>`; }).join('')}</div></div>`;
}
function homeHosp(close) {
  const favs = gameFavs(); if (!favs.length) return ''; const H = hospCorr(favs);
  return `<section class="hosp tsec homehosp" aria-label="Games">${close || ''}<h2>Games</h2>${H ? H.doors : ''}${favs.includes('beat') ? `<div class="mtiles"${H ? ' style="margin-top:10px"' : ''}>${beatTile()}</div>` : ''}<div class="row gmore" style="margin-top:10px"><button class="btn sm" data-a="go" data-v="Games">All games</button></div></section>`;
}
function games() {
  const H = hospCorr(), pet = typeof petOn === 'function' && petOn();
  if (!H && !pet) return `<div class="more gamespage"><h1>Games</h1><div class="empty">No games are switched on. You can turn them back on in You.</div></div>`;
  return `<div class="more gamespage"><h1>Games</h1><p class="s m" style="margin:0 0 16px">Pick a door. Every finished round fixes one thing in its room.</p>${H ? `<section class="hosp" aria-label="The hospital"><h2>The hospital${H.total ? ` <small id="hospn">${H.done === H.total ? 'All fixed' : `${H.done} of ${H.total} fixed`}</small>` : ''}</h2>${H.doors}</section>` : ''}${pet ? `<section class="mcard" style="margin-top:14px"><h2>Arcade</h2><div class="mtiles">${beatTile()}</div></section>` : ''}<section class="mcard" style="margin-top:14px"><h2>Your favourites</h2>${gameFavPick('Starred games sit on Home for quick access.')}</section></div>`;
}
// Mess's own places, found by the search boxes on Home and Topics (Sofia, 23 Dec 2026, looking for the PSA game: "its hard to
// find where games are"). Each is [name, what it is, where it opens, the words that find it, whether it is there today].
const PLACES = () => { const has = (id) => gameList().some(g => g[0] === id), sec = db.pages.Practice !== false; return [ // a way that is tucked away is still found, and opening it puts it in Practise (wayUse)
  ['Golden Hour', 'Game: sums and drug charts for the PSA', 'Practice/Pharmacy', 'golden hour games psa prescribing pharmacy sums rush chart scan drug calculations dose doses', has('pharm')],
  ['On call', 'Game: a short shift on a ward', 'Practice/On call', 'on call games ward shift', has('ward')],
  ['Bedside', 'Game: a patient you clerk yourself', 'Practice/Bedside', 'bedside games clerking patient', has('bside')],
  ['Beat runner', 'Game: a quick one in Games', 'Games', 'beat runner, games, arcade, rhythm game', has('beat')],
  ['All games', 'Every game in one place', 'Games', 'all games arcade hospital play', gameList().length > 0],
  ['OSCE', 'Practise: patients and stations', 'Practice/OSCE', 'osce, osces, osce stations, stations, history taking, partner mode, with a friend, examination, communication skills', sec],
  ['Questions', 'Practise: exam-style', 'Practice/Questions', 'questions, sba, sbas, quiz, mcq, mcqs, question bank, qbank, build-up, shuffle, exam style', sec],
  ['Questions you missed', 'Practise: try them again', 'act:missnow', 'missed questions, missed, my missed questions, wrong, wrong answers, got wrong, questions i got wrong, what i got wrong, mistakes, my mistakes, incorrect, try again, redo', sec && missedQs().length > 0],
  ['Questions you missed', 'None yet. They turn up on Home to try again', 'Today', 'missed questions, missed, my missed questions, wrong, wrong answers, got wrong, questions i got wrong, what i got wrong, mistakes, my mistakes, incorrect, try again, redo', sec && !missedQs().length],
  ['Exam', 'Practise: timed, answers at the end', 'Practice/Exam', 'exam, exam mode, mock, mock exam, paper, timed, timed paper, timed exam', sec],
  ['Flashcards', 'Practise: review and Anki', 'Practice/Flashcards', 'flashcards, flash cards, cards, my cards, cards due, due cards, due, what is due, whats due, anki, spaced repetition, review', sec],
  ['ECGs', 'Toolbox, Links: the best places to read them', 'Links/Imaging and ECGs', 'ecg ecgs ekg electrocardiogram heart tracing', db.pages.Links !== false],
  ['X-rays and scans', 'Toolbox, Links: cases and tutorials', 'Links/Imaging and ECGs', 'chest x-ray chest xray chest x ray cxr xrays xray x-ray x-rays x ray radiology imaging ct scan mri scans abdominal xray', db.pages.Links !== false],
  ['Calculators', 'Toolbox: every calculator', 'Tools', 'calculators scores', db.pages.Tools !== false]
].filter(p => p[4]); };
// Each word typed has to start a word in its list (the rest of the app's pages, settings and calculators are fdPlaces in find.js): "psa", "game", "golden h".
// placeIs: a place's own name or one of its phrases, typed in full. Two letters only count that way ("AI").
const placeIs = (p, q) => { q = String(q || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/’/g, "'"); return p[0].toLowerCase().replace(/’/g, "'") === q || p[3].split(', ').includes(q); };
const placeFind = (q) => { q = String(q || '').trim().toLowerCase().replace(/\s+/g, ' '); if (q.length < 2) return []; const all = q.replace(/’/g, "'").split(' '), kept = all.filter(x => !/^(a|an|the|my|to|of|i|do|is|in|on|for|me|this|it)$/.test(x)), w = kept.length ? kept : all /* "my cards" is cards */, named = (p) => placeIs(p, q) ? 0 : p[0].toLowerCase().startsWith(q) ? 1 : 2, two = q.length < 3; return [...PLACES(), ...(typeof fdPlaces === 'function' ? fdPlaces(q) : [])].filter(p => two ? placeIs(p, q) : placeIs(p, q) || w.every(x => (' ' + p[3]).includes(' ' + x))).sort((a, b) => named(a) - named(b)).slice(0, 6); };
const placeRow = (p) => `<button class="hfindhit" data-a="placego" data-v="${p[2]}"><b style="white-space:nowrap">${p[0]}</b><span class="s m">${p[1]}</span></button>`;
const placeRows = (q, is) => placeFind(q).filter(p => is === undefined || placeIs(p, q) === is).map(placeRow).join('') + (is === true || typeof fdMineRows !== 'function' ? '' : fdSkills(q) + fdSites(q) + fdMineRows(q)); // then what is the student's own (find.js)
Object.assign(act, { placego: (v) => { ui.hfindQ = ''; ui.tq = ''; if (v.startsWith('calc:')) act.winopen(v.slice(5)); else if (v === 'do:import') act.lecopen(); else if (v === 'do:focus') act.petfocus(); else if (v.startsWith('act:')) { const [, a, x] = v.split(':'); act[a](x || ''); } else if (v.startsWith('help:')) window.open('../help.html' + (v.length > 5 ? '#' + v.slice(5) : ''), '_blank', 'noopener'); else goTo(v); } });
Object.assign(act, { gamefav: (id) => { if (!gameList().some(g => g[0] === id)) return; const f = gameFavs(); db.favGames = f.includes(id) ? f.filter(k => k !== id) : [...f, id]; if (!f.includes(id)) db.todayOn.play = true; /* a new star always shows, even if the band was closed with its x */ if (typeof lhStar === 'function' && !isPhone() && !lhDb().old) lhStar(!f.includes(id)); /* the laptop's own Home */ save(); render(); const b = document.querySelector(`[data-a="gamefav"][data-v="${id}"]`); if (b) b.focus(); } });
