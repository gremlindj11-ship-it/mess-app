// Mess · toolbox.js · The Toolbox and two more sheets that open from any page: What moved, and Make it yours. Sofia, 26 Dec 2026: "mess has so
// much but needs to feel expansive but also easy to navigate like a well equipped boat on the sea", and her pick, "The whole simpler map".
// The Toolbox holds what More, Links and the old calculator box held: calculators, links, bringing your work in, the focus candle. Make it
// yours is one place for every choice about what Mess shows; each row opens the settings that were always there.
// ui.tbx is the sheet that is open (act.toolbox in tools.js fetches this file and opens it). It is drawn after the page, outside #app, so a
// redraw keeps its place, what is typed and the control you were on. Styles: toolbox.css. Tests: tests/toolbox.test.js.
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/toolbox.css'; document.head.append(l); }
// Wax: each finished or blown-out candle of a minute or more adds its minutes to db.pet.focus.log (date -> [minutes, candles, longest]).
const waxWeek = () => { const log = ((db.pet || {}).focus || {}).log || {}, days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0'); days.push([d.toLocaleDateString('en-GB', { weekday: 'short' }), log[k] || [0, 0, 0]]); } return days; };
const waxFmt = (m) => m >= 60 ? Math.floor(m / 60) + 'h ' + (m % 60 ? (m % 60) + 'm' : '') : m + ' min';
function waxPile(days) { const mx = Math.max(60, ...days.map(d => d[1][0])), blobs = days.map((d, i) => { if (!d[1][0]) return ''; const x = 14 + i * 20, h = 8 + Math.round(40 * d[1][0] / mx), w = 16 + Math.round(10 * d[1][0] / mx); return `<path d="M${x - w} 58 C${x - w} ${58 - h * 0.6} ${x - w / 3} ${58 - h} ${x} ${58 - h} C${x + w / 3} ${58 - h} ${x + w} ${58 - h * 0.6} ${x + w} 58 Z"/>`; }).join(''); return `<svg class="waxsvg" width="150" height="62" viewBox="0 0 150 62" aria-hidden="true">${blobs}<path class="waxbase" d="M2 59h146"/></svg>`; }
const TB_IC = {
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7.500h7M8.5 12h.100M12 12h.100M15.5 12h.100M8.5 16h.100M12 16h.100M15.5 16h.100"/>', links: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.700l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.700l1-1"/>',
  files: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.500M5 19.500h14"/>', wax: '<path d="M5 20v-7M12 20V5M19 20v-10"/>', candle: '<path d="M12 3c2 2.5 3 4 3 5.500a3 3 0 0 1-6 0C9 7 10 5.5 12 3z"/><path d="M8 13h8v8H8z"/>', pin: '<path d="M9 3h6M10 3v6l-3 4h10l-3-4V3M12 13v8"/>',
  go: '<path d="m9 5 7 7-7 7"/>', back: '<path d="M19 12H6M11.5 6.5 6 12l5.5 5.5"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', book: '<path d="M12 7v14"/><path d="M3 18V4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v14h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  ask: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.500a2.5 2.5 0 1 1 3.6 2.200c-.800.4-1.1.900-1.1 1.800M12 16.600v.100"/>', door: '<path d="M4 21V8l8-5 8 5v13"/><path d="M10 21v-6h4v6"/>', me: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  look: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.500v17M12 8h7.400M12 12h8.500M12 16h7.4"/>', pet: '<path d="M12 20s-7-4.4-7-9.600A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.400C19 15.6 12 20 12 20z"/>', home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/>',
  pages: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'
};
const tbIc = (k) => `<svg viewBox="0 0 24 24" class="tbic" aria-hidden="true">${TB_IC[k]}</svg>`;
const tbRow = (ic, t, s, end, a, v = '') => `<li><button class="tbr" data-a="${a}" data-v="${esc(v)}">${tbIc(ic)}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${end || end === 0 ? `<em>${esc(String(end))}</em>` : ''}${tbIc('go')}</button></li>`;
const tbUl = (rows) => `<ul class="tbl">${rows.filter(Boolean).join('')}</ul>`;
const tbLink = (l) => `href="${esc(l.url)}" target="_blank" rel="noopener" data-open="${esc(l.name)}"`;
function tbCandle() {
  if (!petOn()) return ''; const s = pfSet(), m = PF ? Math.ceil(PF.sec / 60) : 0, week = waxWeek().reduce((a, d) => a + d[1][0], 0);
  return `<section class="tbcandle"><canvas class="mcandle" id="pfmore" aria-hidden="true"></canvas><div><h3>Focus candle</h3><p id="tblit">${PF ? PF.up ? `Lit, ${m} min so far` : `Lit, ${m} min left` : `${esc(petName())} studies with you`}</p><div class="tblens" role="group" aria-label="How long">${PF_LENS.map(l => `<button class="seg${s.len === l ? ' on' : ''}" data-a="morelen" data-v="${l}" aria-pressed="${s.len === l}"${l ? ` aria-label="${l} minutes"` : ''}>${l || 'Open'}</button>`).join('')}</div><div class="tbgo">${PF ? '<button class="btn pri" data-a="petfocus">See the candle</button><button class="btn" data-a="tbblow">Blow it out</button>' : `<button class="btn pri" data-a="tblight">Light it</button>${week ? `<button class="tlink" data-a="toolbox" data-v="wax">${waxFmt(week).trim()} this week</button>` : ''}`}</div></div></section>`;
}
// The parts of Mess that can be turned off (Sofia, 30 Dec 2026: one place for it, in Make it yours).
const TB_PAGES = [['Practice', 'Practise'], ['Gaps', 'How it’s going'], ['Topics', 'Learn'], ['Placement', 'Placement'], ['Links', 'Links'], ['Tools', 'Calculators']];
// Each is [its name, what is in it, the sheet its back arrow goes to].
const TB = {
  home: ['Toolbox', () => {
    const pins = LINKS.filter(l => db.pins[l.name]), links = db.pages.Links !== false;
    return (typeof adTools === 'function' ? adTools() : '') + (pins.length ? `<div class="tbpins" aria-label="Pinned links">${pins.map(l => `<a class="tbpin" ${tbLink(l)}>${esc(l.name)} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : '')
      + tbUl([db.pages.Tools !== false && tbRow('calc', 'Calculators', '', CALCS.length, 'toolbox', 'calc'), links && tbRow('links', 'Links', 'Good sites elsewhere', LINKS.length, 'toolbox', 'links'), typeof npOn === 'function' && tbRow('pen', 'Your notes', 'Write one, or find one', '', 'npall'), tbRow('files', 'Bring your work in', 'Notes, slides, flashcards', '', 'lecopen'), tbRow('ask', 'Help', inClaude() ? 'A short tour' : 'The guide, a tour, or message us', '', 'toolbox', 'help')]) + tbCandle();
  }],
  calc: ['Calculators', () => {
    const q = (ui.calcQ || '').trim().toLowerCase(), open = (db.wins || []).map(w => w.id), cats = [...new Set(CALCS.map(c => c.cat))].map(cat => [cat, CALCS.filter(c => c.cat === cat && (c.name + ' ' + cat).toLowerCase().includes(q))]).filter(x => x[1].length);
    return `<div class="tbfind">${tbIc('find')}<input id="calcq" data-calcq type="search" autocomplete="off" aria-label="Find a calculator" placeholder="Find a calculator" value="${esc(ui.calcQ || '')}"></div>${cats.map(([cat, l]) => `<h3>${esc(cat)}</h3><div class="toolgr">${l.map(c => `<button class="calcchip${open.includes(c.id) ? ' on' : ''}" data-a="winopen" data-v="${esc(c.id)}">${esc(c.name)}</button>`).join('')}</div>`).join('') || '<p>No calculator by that name.</p>'}<p class="tbend">Not here? <a href="https://www.mdcalc.com/" target="_blank" rel="noopener">Search MDCalc ↗</a></p>`;
  }, 'home'],
  links: ['Links', () => {
    const rank = (l) => (l.cat === ui.linkCat ? 1e6 : 0) + (db.pins[l.name] ? 1000 : 0) + (db.opens[l.name] || 0);
    return `<p>Good sites for what Mess doesn’t do. A pinned one sits at the top of the Toolbox.</p><ul class="tbl">${[...LINKS].sort((a, b) => rank(b) - rank(a)).map(l => { const on = !!db.pins[l.name]; return `<li class="tblink"><a class="tbr" ${tbLink(l)}><span><b>${esc(l.name)} <span aria-hidden="true">↗</span></b><small>${esc(l.why)}</small></span></a><button class="ib${on ? ' on' : ''}" data-a="pin" data-v="${esc(l.name)}" aria-pressed="${on}" aria-label="Pin ${esc(l.name)}" title="${on ? 'Unpin' : 'Pin'}">${tbIc('pin')}</button></li>`; }).join('')}</ul>`;
  }, 'home'],
  wax: ['Your wax this week', () => { const d = waxWeek(); return `<div class="waxrow">${waxPile(d)}<ul class="waxst"><li><b>${waxFmt(d.reduce((a, x) => a + x[1][0], 0))}</b><span>lit this week</span></li><li><b>${d.reduce((a, x) => a + x[1][1], 0)}</b><span>candles</span></li><li><b>${waxFmt(Math.max(0, ...d.map(x => x[1][2])))}</b><span>longest</span></li></ul></div>`; }, 'home'],
  // One place for help, opened from the Toolbox, the ? panel, You and Find anything. The message link opens the form in mailpanel.js.
  help: ['Help', () => { const out = (ic, t, s, href, more = '') => `<li><a class="tbr" href="${href}"${more}>${tbIc(ic)}<span><b>${t}</b><small>${s}</small></span>${tbIc('go')}</a></li>`, web = !inClaude(); return tbUl([web && out('book', 'Help guide', 'How every part works', '../help.html', ' target="_blank" rel="noopener"'), tbRow('look', 'Show me around', 'A short tour', '', 'tourstart'), web && out('pen', 'Message us', 'Something broken, or an idea', 'mailto:hello@messmed.co.uk?subject=Mess'), tbRow('pages', 'What moved', 'Where the old tabs went', '', 'toolbox', 'moved')]); }, 'home'],
  // Where the old tabs went. Every line goes there.
  moved: ['What moved', () => `<p>Nothing has gone. Tap a line to go there.</p>${tbUl([
    db.pages.Topics !== false && tbRow('book', 'Topics', 'Now Learn', '', 'go', 'Topics'), db.pages.Practice !== false && tbRow('ask', 'Practice', 'Now Practise', '', 'go', 'Practice'),
    db.pages.Gaps !== false && tbRow('wax', 'Stats', 'In Practise, as How it’s going', '', 'go', 'Gaps'), gameList().length && tbRow('door', 'Games', 'In Practise', '', 'go', 'Games'),
    db.pages.Links !== false && tbRow('links', 'Links', 'In the Toolbox', '', 'toolbox', 'links'), db.pages.Tools !== false && tbRow('calc', 'Calculators', 'In the Toolbox', '', 'toolbox', 'calc'), petOn() && tbRow('candle', 'Focus candle', 'In the Toolbox', '', 'toolbox', 'home'),
    typeof npOn === 'function' && tbRow('pen', 'Your notes', 'Write one, or find one', '', 'npall'), tbRow('files', 'Bring your work in', 'In the Toolbox, or + on Learn', '', 'toolbox', 'home'), tbRow('me', 'Me and Backup', 'Now You, at the top right', '', 'go', 'Profile')])}`],
  pages: ['Turn pages off', () => `<p>Off means out of sight. What you saved there is kept.</p><div class="waylist">${TB_PAGES.map(([k, l]) => { const on = db.pages[k] !== false; return `<button class="wayrow" role="switch" aria-checked="${on}" data-a="togglepage" data-v="${k}"><span><b>${l}</b></span><i class="waysw" aria-hidden="true"></i></button>`; }).join('')}</div>`, 'yours'],
  why: ['Why is this here?', () => typeof adWhy === 'function' ? adWhy() : '', ''], // the small mark on what Mess moved (adapt.js)
  yours: ['Make it yours', () => `${typeof adYours === 'function' ? adYours() : ''}<h3>Ways to practise</h3>${typeof waySheet === 'function' ? waySheet() : ''}<h3>How Mess looks</h3>${tbUl([
    tbRow('home', 'Arrange Home', '', '', 'tbhome'), db.pages.Placement !== false && tbRow('pen', 'Open Mess on a quick note', 'On the days you pick', noteDays().length ? noteDays().length + (noteDays().length === 1 ? ' day' : ' days') : 'Off', 'tbnote'), tbRow('look', 'Colours', '', db.theme === 'custom' ? 'Your own mix' : (THEMES[db.theme] || THEMES.clean).name, 'goto', 'Profile/look'), tbRow('pet', 'Your buddy', '', petOn() ? petName() : 'Off', 'goto', 'Profile/pet'),
    tbRow('pages', 'Turn pages off', '', TB_PAGES.filter(p => db.pages[p[0]] === false).length ? TB_PAGES.filter(p => db.pages[p[0]] === false).length + ' off' : '', 'toolbox', 'pages')])}`]
};
{ const y = TB.yours[1]; TB.yours[1] = () => { const h = y(), a = '<h3>How Mess looks</h3>'; return typeof shfSet === 'function' && db.pages.Topics !== false ? ui.page === 'Topics' ? shfSet() + h : h.replace(a, () => shfSet() + a) : h; }; } // Learn as drawings or a list (shelf.js): first when it was opened from Learn
let TB_UP = false, TB_KEY = '', TB_FROM = ui.tbFrom || ['toolbox', '']; // the press that fetched this file came before it could listen
function tbPaint() {
  let b = document.getElementById('tbx'); const k = ui.page === 'intro' || ui.page === 'setup' ? '' : ui.tbx, d = k && TB[k]; document.documentElement.classList.toggle('tblock', !!d);
  if (!d) { ui.tbx = null; TB_KEY = ''; if (b) b.remove(); return; }
  const same = !!b && TB_KEY === k, a = document.activeElement, on = same && b.contains(a) ? a.id ? '#' + a.id : a.dataset.a ? `[data-a="${a.dataset.a}"][data-v="${CSS.escape(a.dataset.v || '')}"]` : '' : '', at = on && a.id === 'calcq' ? a.selectionStart : null, top = same ? b.firstElementChild.scrollTop : 0;
  if (!same) TB_UP = !!b && TB_KEY !== ''; // the arrow goes back a sheet, so there is one only when a sheet led here (Help opened from You said "Back to the Toolbox")
  if (!b) { b = document.createElement('div'); b.id = 'tbx'; b.className = 'overlay'; document.body.append(b); } TB_KEY = k;
  b.innerHTML = `<div class="mbox tbsheet tb-${k}" role="dialog" aria-modal="true" aria-labelledby="tbh"><div class="ihead">${d[2] && TB_UP ? `<button class="ib" data-a="toolbox" data-v="${d[2]}" aria-label="Back to the ${TB[d[2]][0]}">${tbIc('back')}</button>` : ''}<h2 id="tbh" tabindex="-1">${d[0]}</h2><button class="ib" data-a="tbshut" data-v="" aria-label="Close">×</button></div>${d[1]()}</div>`;
  b.firstElementChild.scrollTop = top; if (k === 'home' && petOn()) pfLoad().then(pfMore); const f = (on && b.querySelector(on)) || b.querySelector('#tbh'); if (!same || on) { f.focus({ preventScroll: true }); if (at !== null) try { f.setSelectionRange(at, at); } catch (e) { } }
}
Object.assign(act, {
  tbshut: () => { ui.tbx = null; tbPaint(); const b = TB_FROM && [...document.querySelectorAll('#app [data-a]')].find(x => x.dataset.a === TB_FROM[0] && (x.dataset.v || '') === TB_FROM[1]); if (b) b.focus({ preventScroll: true }); },
  morelen: (v) => { if (!PF_LENS.includes(+v)) return; act.pflen(v); if (PF) { pfDraw(); toast(ui.pfSay); } render(); },
  tblight: () => { pfStart(pfSet().len, false); render(); toast('Candle lit.'); const h = document.getElementById('tbh'); if (h) h.focus({ preventScroll: true }); },
  tbblow: () => { act.pfstop(); render(); const h = document.getElementById('tbh'); if (h) h.focus({ preventScroll: true }); },
  tbnote: () => { ui.curId = null; ui.curAuto = false; ui.skillsOpen = false; ui.noteSet = true; go('Placement'); }, // the days are picked beside the log box (js/note.js)
  tbhome: () => { go('Today'); if (isPhone()) act.todayedit(); else if (act.lharr && document.getElementById('lhome')) act.lharr(); else act.todayedit(); }
});
{ const draw = render; render = function () { const r = draw.apply(this, arguments); tbPaint(); return r; }; }
// What leads somewhere else takes the sheet with it.
const TB_GO = ['go', 'goto', 'lecopen', 'petfocus', 'winopen', 'tbhome', 'tbnote', 'tourstart'];
document.addEventListener('click', (e) => {
  const s = document.getElementById('tbx'), b = e.target.closest && e.target.closest('[data-a]'); if (!s) { TB_FROM = b ? [b.dataset.a, b.dataset.v || ''] : null; return; }
  if (e.target === s) { e.stopPropagation(); act.tbshut(); return; }
  if (b && s.contains(b) && TB_GO.includes(b.dataset.a)) { ui.tbx = null; setTimeout(() => { if (!ui.tbx) tbPaint(); }, 0); }
}, true);
document.addEventListener('keydown', (e) => {
  const b = document.getElementById('tbx'); if (!b || document.getElementById('mailov')) return; /* the message form has the keys */ if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); act.tbshut(); return; }
  if (e.key !== 'Tab') return; const l = [...b.querySelectorAll('button,input,a[href]')].filter(x => x.offsetParent), i = l.indexOf(document.activeElement);
  if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);
addEventListener('popstate', () => tbPaint());
