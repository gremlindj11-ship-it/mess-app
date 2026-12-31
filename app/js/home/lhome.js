// Mess · home/lhome.js · The laptop's Home: boxes the student arranges, on one screen that never scrolls (Sofia, 24 and 25 Dec 2026).
// Brief: knowledge/claude/laptop-build.md. Loaded by lhLoad() in today.js the first time a computer opens Home, with the other lh files:
//   lhgrid.js the grid's rules · lhopts.js settings and what is saved · lhnow.js + lhfacts.js what to do right now · lhline.js typed lines
//   lhday.js Your day, To do, the week, typing · lhbox.js the other boxes · lhome.js (here) the page, drawing, arranging, layouts, sheets
// A box is LHW[key](shape, w, h, width, height) sets b.innerHTML. shape: mini and strip are one row high (strip is long), small and wide two, tall and big more.
// render() leaves an empty grid; lhAfter() fills it. Buttons are the app's own data-a / data-v. A phone never loads any of this.
const LH_IC = { tune: PH_IC.tune, send: '<path d="M5 12h13M12.5 6.5 18 12l-5.5 5.5"/>', ok: '<path d="m5 12.5 4.7 4.7L19 7.5"/>', x: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>', go: '<path d="m9 5 7 7-7 7"/>', play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', plus: '<path d="M12 5v14M5 12h14"/>', rows: '<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.1M4.5 12h.1M4.5 17.5h.1"/>', time: '<path d="M5 4v16"/><rect x="8.5" y="4" width="11" height="5" rx="1.5"/><rect x="8.5" y="12.5" width="11" height="7.5" rx="1.5"/>', next: '<path d="M5 12a7 7 0 0 1 12.3-4.6L19.5 9.5M19.5 5v4.5H15M19 12a7 7 0 0 1-12.3 4.6L4.5 14.5M4.5 19v-4.5H9"/>', cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>', cards: '<rect x="3" y="6" width="14" height="12" rx="1.5"/><path d="M7 3h14v12"/>', hour: '<path d="M7 4h10M7 20h10M8 4c0 4 3 5.5 4 8-1 2.5-4 4-4 8M16 4c0 4-3 5.5-4 8 1 2.5 4 4 4 8"/>', case: '<path d="M4 7h6l2 2h8v10H4z"/>', osce: '<path d="M6 4v5a4 4 0 0 0 8 0V4M10 13v2a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="11" r="1.8"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>', mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>', pill: '<path d="m8 5 11 11a3.9 3.9 0 0 1-5.5 5.5L2.5 10.5A3.9 3.9 0 0 1 8 5zM8 16l5.5-5.5" transform="translate(1.5 -1.5)"/>', page: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>', calc: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 7.5h7M8.5 12h.1M12 12h.1M15.5 12h.1M8.5 16h.1M12 16h.1M15.5 16h.1"/>', book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>', edit: '<path d="M4 20l1-4L16.5 4.5l3 3L8 19z"/>', bin: '<path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', tune: '<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>', turn: '<path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4"/>', undo: '<path d="M8.5 5 4.5 9l4 4M5 9h8.5a5.5 5.5 0 0 1 0 11H9"/>', bulb: '<path d="M9 17h6M10 20h4M8 13.5a5.5 5.5 0 1 1 8 0c-.7.8-1 1.5-1 2.5H9c0-1-.3-1.7-1-2.5z"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.6c-.7.3-1 .8-1 1.6M12 16.6v.1"/>', tk: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.5"/>', star: '<path d="m12 4 2.5 5.1 5.6.800-4 4 .900 5.6-5-2.7-5 2.7.900-5.6-4-4 5.6-.800z"/>' };
LH_IC.tick = LH_IC.tk; LH_IC.grid = '<rect x="4" y="4" width="9.5" height="7" rx="1.6"/><rect x="16.5" y="4" width="3.5" height="7" rx="1.4"/><rect x="4" y="14" width="4.5" height="6" rx="1.4"/><rect x="11.5" y="14" width="8.5" height="6" rx="1.4"/>';
LH_IC.wax = '<path d="M12 3c2 2.2 2.6 3.4 2.6 4.7a2.6 2.6 0 0 1-5.2 0C9.4 6.4 10 5.2 12 3zM9 12.500h6V20H9zM6 20h12"/>';
const lhIc = (k) => LH_IC[k] ? `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${LH_IC[k]}</svg>` : '';
const lhAct = (a, v) => `data-a="${a}"${v === undefined || v === '' ? '' : ` data-v="${esc(String(v))}"`}`;
// A symbol: its name shows on hover, and a screen reader hears it.
const lhSym = (ic, name, a, v, cls = 'lib', more = '') => `<button class="${cls} sym" ${lhAct(a, v)} aria-label="${esc(name)}" title="${esc(name)}" ${more}>${lhIc(ic)}</button>`;
const LHW = {}, LH = { arr: false, panel: '', k: '', cat: 'day', want: null, undo: [], z: 1, cw: 0, rh: 0, f: null };
const LH_GAP = 16, LH_MIN = 84, lhShape = (w, h) => h === 1 ? (w < 4 ? 'mini' : 'strip') : h === 2 ? (w < 3 ? 'small' : 'wide') : w < 3 ? 'tall' : 'big';
const LH_WHY = { next: 'The best thing to do now, and why', stats: 'What your answers say, and what to do', carry: 'The story you left, and others you started', day: 'Events, to-dos and the week in one', todo: 'Type it, tick it, start it', cards: 'Turn one over without leaving Home', weak: 'Answer one from your lowest area', wrong: 'Ones you missed, and add your own', exam: 'How long is left', case: 'Log a case, and what to look up', station: 'One to practise with a friend', week: 'See where the free time is', rem: 'Say it, then check', desk: 'Your focus candle', short: 'The sites you pinned', games: 'Carry on the ones you starred', note: 'Somewhere to write anything down', sum: 'One dose calculation, answered here', paper: 'Start a paper with one tap', areas: 'Every area, lowest first', signs: 'Cases still to get signed', streak: 'The days you studied', calc: 'Find a calculator by name', mail: 'Opens your inbox' };
// The candle beside the buddy. Pointing at it lights it, a preview of what a press does (Sofia, 25 Dec 2026).
const LH_WAX = '<svg class="lhcan" viewBox="0 0 5 15" width="10" height="30" shape-rendering="crispEdges" aria-hidden="true"><path class="fl" fill="#ff8a3a" d="M2 0h1v1h-1zM2 1h1v1h-1zM1 2h1v1h-1zM3 2h1v1h-1zM1 3h1v1h-1zM3 3h1v1h-1zM0 4h1v1h-1zM4 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1z"/><path class="fl" fill="#ffd05a" d="M2 2h1v1h-1zM2 3h1v1h-1zM1 4h1v1h-1zM3 4h1v1h-1zM1 5h1v1h-1zM1 6h1v1h-1zM3 6h1v1h-1z"/><path class="fl" fill="#fff8dc" d="M2 4h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM2 6h1v1h-1z"/><path fill="#6b4a3a" d="M2 7h1v1h-1z"/><path fill="#d3b083" d="M1 8h1v1h-1zM2 8h1v1h-1zM1 9h1v1h-1zM1 10h1v1h-1zM1 11h1v1h-1zM1 12h1v1h-1zM1 13h1v1h-1z"/><path fill="#f7e3bd" d="M3 8h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM2 12h1v1h-1zM3 12h1v1h-1zM2 13h1v1h-1zM3 13h1v1h-1z"/><path fill="#a8742f" d="M0 14h1v1h-1zM4 14h1v1h-1z"/><path fill="#d9a550" d="M1 14h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1z"/></svg>';
const LH_ICON = { next: 'bulb', carry: 'play', day: 'cal', stats: 'page', todo: 'tk', cards: 'cards', weak: 'x', wrong: 'help', exam: 'hour', case: 'case', station: 'osce', week: 'page', rem: 'bulb', desk: 'wax', short: 'link', games: 'star', note: 'edit', sum: 'pill', paper: 'hour', areas: 'rows', signs: 'ok', streak: 'cal', calc: 'calc', mail: 'mail' };
const LH_CATS = [['day', 'Your day', 'next day todo week exam note'], ['study', 'Study', 'carry cards rem areas stats streak'], ['prac', 'Practise', 'weak wrong paper sum station games'], ['place', 'Placement', 'case signs'], ['tools', 'Tools', 'desk short calc mail']];
const LH_PRES = [['day', 'Everyday', 'What to do, how it’s going, your day'], ['exams', 'Exams soon', 'Adds how long is left'], ['placement', 'On placement', 'A place to log, and a station'], ['revise', 'Revise on Home', 'Cards and questions without leaving'], ['rx', 'PSA', 'A prescribing sum, a timed paper, the calculators']];
// A box that needs something switched off elsewhere (the focus candle needs a buddy, games can all be off) is not offered, and not drawn.
const lhCan = (k) => k === 'desk' ? petOn() : k === 'games' ? gameList().length > 0 : k === 'rem' ? reminders().length > 0 || lhDb().lay && lhDb().lay.includes('rem') : true;

// ---------- the layout
// First visit: the ready-made Everyday, plus up to three boxes for what this student had chosen on the old Home.
function lhFirst() {
  let l = lhRead(LH_PRE.day); const on = db.todayOn || {}; if (tpHere()) return lhRead(tpLay()) || l; // never an empty Home, whatever was skipped
  if (dayOne()) return l;
  const was = [['exam', 'exam', !!db.examDate], ['lowest', 'weak', true], ['cards', 'cards', true], ['station', 'station', true], ['missed', 'wrong', true], ['lastcase', 'case', true], ['reminders', 'rem', reminders().length > 0], ['email', 'mail', true]].filter(([k, , ok]) => on[k] === true && ok).slice(0, 3);
  for (const [, k] of was) { const n = lhAdd(l, k); if (n) l = lhFill(n, lhLim, k); } return l;
}
function lhLay() { return lhRead(lhDb().lay) || lhFirst(); }
const lhFilling = () => lhDb().fill !== false, lhOrder = (l) => [...l].sort((a, b) => a.y - b.y || a.x - b.x), lhSame = (a, b) => { const t = (l) => l.map(i => [i.k, i.x, i.y, i.w, i.h].join()).sort().join(' '); return t(a) === t(b); };
const lhUp = (l) => { const done = []; for (const o of lhOrder(lhCopy(l))) { while (o.y > 0 && lhFree({ ...o, y: o.y - 1 }, done)) o.y--; done.push(o); } return done; }; // with stretching off, boxes only slide up
const lhRest = (l) => lhFilling() ? lhFill(lhUp(l), lhLim) : lhUp(l), lhTry = (m) => { const t = lhPlace(lhLay(), m, { fill: lhFilling() }); return t && (lhFilling() ? t : lhUp(t)); };
const lhSnap = () => { const d = lhDb(); LH.undo.push({ lay: lhWrite(lhLay()), opts: d.opts, top: d.top, fill: d.fill }); if (LH.undo.length > 40) LH.undo.shift(); };
const lhPreOf = (l) => LH_PRES.find(([k]) => lhSame(lhRead(LH_PRE[k]), l));
function lhKeepLay(l) { const o = { lay: lhWrite(l) }; if (!lhPreOf(l) && !LH.auto) o.mine = o.lay; lhSet(o); }
const lhSay = (t) => { const e = document.getElementById('lhsay'); if (e) e.textContent = t; };
// Every change to the layout goes through here: undo is kept, and whatever gave way is said out loud.
function lhChange(l, k) {
  if (!l) { toast('No room for that. Take a box off first.'); lhDraw(); return false; } const was = lhLay(); if (lhSame(was, l)) { lhDraw(); return true; }
  lhSnap(); lhKeepLay(l); lhDraw(); if (k) { const s = lhGave(was, l, k); if (s.length) { const t = 'Made room: ' + (s.length > 2 ? s.length + ' boxes are smaller' : s.join(' and ') + (s.length > 1 ? ' are smaller' : ' is smaller')); lhSay(t); toast(t); } } return true;
}
// The size asked for, or the nearest one that fits.
// A game starred on the Games page gets its box on Home, as it always has; with none starred any more the box goes again.
function lhStar(on) {
  const l = lhLay(), has = l.some(i => i.k === 'games'); if (on && !has) { const n = lhAdd(l, 'games'); if (n) lhKeepLay(lhFilling() ? lhFill(n, lhLim, 'games') : lhUp(n)); } else if (!on && has && !gameFavs().length && lhOpt('games', 'which') === 'Starred') lhKeepLay(lhRest(l.filter(i => i.k !== 'games')));
}
function lhSized(i) { for (const [w, h] of lhLim(i.k).z.filter(z => z[0] <= i.w && z[1] <= i.h).reverse()) { const t = lhTry({ ...i, w, h }); if (t) return t; } return null; }

// ---------- the page
function lhHello() { const nm = (db.profile.name || '').trim(), h = new Date().getHours(); return `${h < 5 ? 'Still up' : h < 12 ? 'Morning' : h < 18 ? 'Afternoon' : 'Evening'}${nm ? ', ' + esc(nm.slice(0, 24)) : ''}${h < 5 ? '?' : '.'}`; }
const lhExam = () => { if (!examIso()) return null; const n = lhIsoIn(db.examDate.replace(/-/g, '')); return n >= 0 ? n : null; };
function lhHome() {
  const n = lhExam(), slim = [keepNudge(), typeof petHome === 'function' ? petHome() : ''].filter(Boolean).join(''), pet = petOn();
  return `<div class="lhome${LH.arr ? ' arr' : ''}" id="lhome"><header class="lhead"><div class="lhhi"><p class="ldate">${LH.arr ? 'Drag a box to move it. Click one to change its size, colour and what it shows.' : new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (n !== null && lhTop('days') && !lhLay().some(i => i.k === 'exam') ? ` · ${n ? `${n} ${n === 1 ? 'day' : 'days'} to exams` : 'Exam day'}` : '')}${navigator.onLine === false ? ' <span class="wiptag wipoff">Offline</span>' : ''}</p><h1${lhTop('hi') ? '' : ' class="lsr"'}><span class="hl" id="hhead">${lhHello()}</span></h1></div>
<div class="lacts"${LH.arr ? ' hidden' : ''}>${lhSym('tune', 'Make it yours: arrange Home', 'lharr')}${pet && lhTop('pet') && !PF && !lhLay().some(i => i.k === 'desk') ? `<button class="lhwax" data-a="petfocus" aria-label="Light a candle: the focus timer" title="Light a candle: the focus timer">${LH_WAX}</button>` : ''}<span class="lhslot" id="lhslot"></span></div><div class="wbar" id="lhbar"${LH.arr ? '' : ' hidden'}></div></header>
${!LH.arr && tpHere() ? tpBar() : ''}${LH.arr ? '' : slim ? `<div class="lhslim">${slim}</div>` : typeof adHome === 'function' ? adHome() : ''}<div class="wgrid" id="lhgrid"></div><div id="lhopt"></div><p class="lsr" id="lhsay" role="status"></p></div>`;
}
const lhOn = () => ui.page === 'Today' && !!document.getElementById('lhgrid'), lhInput = () => { const a = document.activeElement; return !!a && a.matches('#lhome input, #lhome textarea, #lhsheet input, #lhsheet textarea') && !!a.value; };
// What must survive a redraw: where the keyboard is, and anything half typed.
function lhKeep() {
  const g = document.getElementById('lhome'); if (!g) return null; const a = document.activeElement, box = a && a.closest && a.closest('#lhgrid .wdg'), k = { v: {} };
  for (const e of g.querySelectorAll('input[id],textarea[id]')) if (e.id !== 'hfind' && e.value) k.v[e.id] = e.value;
  if (a && g.contains(a)) { if (a.id) { k.id = a.id; k.s = a.selectionStart; } else if (a.dataset.a) k.q = `[data-a="${a.dataset.a}"]` + (a.dataset.v === undefined ? '' : `[data-v="${CSS.escape(a.dataset.v)}"]`); else if (a.dataset.w) k.w = a.dataset.w; if (box) k.box = box.dataset.w; }
  return k;
}
function lhBack(k) {
  const g = document.getElementById('lhome'); if (!k || !g) return; for (const id in k.v) { const e = document.getElementById(id); if (e && g.contains(e) && !e.value) e.value = k.v[id]; }
  if (document.activeElement && document.activeElement !== document.body && document.activeElement.isConnected) return; const b = k.box && g.querySelector(`.wdg[data-w="${k.box}"]`);
  const to = k.id ? document.getElementById(k.id) : k.w ? g.querySelector(`.wdg[data-w="${k.w}"]`) : k.q ? (b || g).querySelector(k.q) || LH.next && b && b.querySelector(LH.next) || b && b.querySelector('button,input') : null; LH.next = '';
  if (to) { to.focus({ preventScroll: true }); if (k.id && k.s !== null && k.s !== undefined && to.setSelectionRange) try { to.setSelectionRange(k.s, k.s); } catch (e) { } }
}
const lhRe = (fn) => { const k = lhKeep(); fn(); lhBack(k); };
// On a short window everything gets a little smaller, so five rows always fit.
function lhMeasure(g) {
  document.body.classList.remove('lppage'); // lpages.js takes it off too, but after this if it loaded later: the page would still be a story's, and Home half as wide
  g.style.zoom = ''; const room = innerHeight - g.getBoundingClientRect().top - scrollY - 22, need = LH_R * (LH_MIN + LH_GAP); LH.z = Math.max(.6, Math.min(1, Math.floor(room / need * 100) / 100)); if (LH.z < 1) g.style.zoom = LH.z;
  LH.rh = Math.max(LH_MIN, Math.min(150, Math.floor(room / LH.z / LH_R - LH_GAP))); LH.cw = (g.offsetWidth - LH_GAP * (LH_C - 1)) / LH_C; g.style.height = LH_R * (LH.rh + LH_GAP) - LH_GAP + 'px';
}
const lhRect = (i) => ({ left: i.x * (LH.cw + LH_GAP), top: i.y * (LH.rh + LH_GAP), width: i.w * LH.cw + (i.w - 1) * LH_GAP, height: i.h * LH.rh + (i.h - 1) * LH_GAP }), lhPut = (e, b) => { for (const k in b) e.style[k] = b[k] + 'px'; };
function lhBoxEl(k) {
  const e = document.createElement('section'), n = LH_BOX[k][0]; e.className = 'wdg w-' + k; e.dataset.w = k; e.setAttribute('aria-label', n);
  e.innerHTML = `<div class="wb"></div>${LH.arr ? `<button class="wx" ${lhAct('lhoff', k)} aria-label="Take ${n} off Home" title="Take it off Home">×</button><button class="wset" ${lhAct('lhsetts', k)} aria-label="Change ${n}: size, colour and what it shows">${lhIc('tune')}Change</button><i class="wh" aria-hidden="true"></i>` : ''}`;
  if (LH.arr) { e.tabIndex = 0; e.setAttribute('role', 'group'); e.setAttribute('aria-label', n + '. Enter changes it, arrow keys move it, Shift and arrows change its size, Delete takes it off.'); e.firstElementChild.inert = true; } return e;
}
function lhPaint(i, e, r) { const b = e.querySelector('.wb'), s = lhShape(i.w, i.h); e.dataset.shape = s; e.dataset.tone = lhOpt(i.k, 'tone'); e.dataset.at = [i.w, i.h, Math.round(r.width), Math.round(r.height)].join(); const tip = !LH.arr && tpHere() && tpBox(i.k); e.classList.toggle('tipped', !!tip); if (tip) b.innerHTML = tip; else LHW[i.k](s, i.w, i.h, r.width, r.height, b); lhWhole(b); }
// Words cut short to fit their box show in full when pointed at.
function lhWhole(b) { b.querySelectorAll('b,span,small,h2,p,i,button').forEach(e => { const t = e.textContent.trim(); if (!t || e.classList.contains('lsr') || e.closest('[title]')) return; if (e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(getComputedStyle(e).overflowX) || e.scrollHeight > e.clientHeight + 4 && getComputedStyle(e).webkitLineClamp !== 'none') e.title = t; }); }
// Draws the layout. While a box is dragged only the ones that changed size are painted again.
function lhDraw(o = {}) {
  const g = document.getElementById('lhgrid'); if (!g || !g.offsetWidth) return; if (!o.skip) { LH.f = null; lhMeasure(g); } const lay = o.lay || lhLay().filter(i => lhCan(i.k)), els = {};
  g.querySelectorAll('.wdg').forEach(e => { if (lay.some(i => i.k === e.dataset.w)) els[e.dataset.w] = e; else e.remove(); });
  for (const i of lay) if (!els[i.k]) els[i.k] = g.appendChild(lhBoxEl(i.k)); if (!o.skip) { const want = lhOrder(lay).map(i => els[i.k]); if (want.some((e, n) => g.children[n] !== e)) want.forEach(e => g.append(e)); }
  LH.on = lay.map(i => i.k); for (const i of lay) { const e = els[i.k], r = lhRect(i); if (i.k !== o.skip) lhPut(e, r); if (!o.skip || e.dataset.at !== [i.w, i.h, Math.round(r.width), Math.round(r.height)].join()) lhPaint(i, e, r); }
  g.querySelectorAll('.wfb').forEach(e => e.remove()); if (LH.arr && !o.skip) for (const h of lhGaps(lay)) { const b = document.createElement('button'); b.className = 'wfb'; b.dataset.a = 'lhhole'; b.dataset.v = [h.x, h.y, h.w, h.h].join(); b.setAttribute('aria-label', 'Add a box in this space'); b.textContent = '+'; lhPut(b, lhRect(h)); g.append(b); }
  if (LH.arr && !o.skip) lhBar();
}
const lhAgain = () => lhRe(() => lhDraw());
// The empty spaces, as the biggest rectangles that fit them.
function lhGaps(lay) { const f = Array.from({ length: LH_R }, (_, y) => Array.from({ length: LH_C }, (_, x) => lhFree({ k: '', x, y, w: 1, h: 1 }, lay))), out = []; for (let y = 0; y < LH_R; y++) for (let x = 0; x < LH_C; x++) { if (!f[y][x]) continue; let w = 1, h = 1; while (x + w < LH_C && f[y][x + w]) w++; while (y + h < LH_R && f[y + h].slice(x, x + w).every(Boolean)) h++; for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) f[b][a] = false; out.push({ x, y, w, h }); } return out; }

// ---------- arranging: the bar at the top, its two panels, and one box's settings
const lhThumb = (t) => `<svg viewBox="0 0 60 40" aria-hidden="true">${lhRead(t).map(q => `<rect x="${q.x * 10 + .7}" y="${q.y * 8 + .7}" width="${q.w * 10 - 1.4}" height="${q.h * 8 - 1.4}" rx="1.6"/>`).join('')}</svg>`;
const lhSw = (a, v, on, lab) => `<button class="osw" role="switch" aria-checked="${!!on}" ${lhAct(a, v)}><span>${esc(lab)}</span><i></i></button>`;
function lhLaysHTML() {
  const now = lhLay(), sv = lhSaved(), pick = (t, on, n, w) => `<button ${lhAct('lhpre', t)} class="lhpk" aria-pressed="${on}">${lhThumb(t)}<span>${esc(n)}<small>${esc(w)}</small></span></button>`, own = !lhPreOf(now), mine = lhDb().mine, inSv = sv.some(x => lhSame(lhRead(x.l), now));
  return `${LH_PRES.map(([k, n, w]) => pick(LH_PRE[k], lhSame(lhRead(LH_PRE[k]), now), n, w)).join('')}${lhRead(mine) && !sv.some(x => x.l === mine) ? pick(mine, own && lhSame(lhRead(mine), now), 'Yours', 'The last one you arranged') : ''}${sv.map((x, i) => `<span class="wsv">${pick(x.l, lhSame(lhRead(x.l), now), x.n, 'Saved by you')}<button class="wsx" ${lhAct('lhunsave', i)} aria-label="Remove ${esc(x.n)}" title="Remove">×</button></span>`).join('')}${own && !inSv && sv.length < 3 ? `<div class="wsvf"><label class="lsr" for="lhin-lay">Name this layout to keep it</label><input id="lhin-lay" maxlength="18" autocomplete="off" placeholder="Name this layout to keep it" data-enter="lhsavelay">${lhSym('plus', 'Keep this layout', 'lhsavelay')}</div>` : ''}
<div class="wtop2" role="group" aria-label="The page">${lhSw('lhtop', 'hi', lhTop('hi'), 'Greeting')}${now.some(i => i.k === 'exam') ? '' : lhSw('lhtop', 'days', lhTop('days'), 'Days to exams')}${petOn() ? lhSw('lhtop', 'pet', lhTop('pet'), 'Buddy and candle at the top') : ''}${lhSw('lhfill', '', lhFilling(), 'Stretch boxes to fill gaps')}${lhSw('lhauto', '', lhDb().auto === true, 'Switch to On placement while I’m there')}<span class="wzero"><button class="tlink" data-a="lhzero">Start again</button><button class="tlink" data-a="lhold">Use the old Home</button></span></div>`;
}
function lhTrayHTML() {
  const on = lhLay().map(i => i.k), left = (c) => c[2].split(' ').filter(k => !on.includes(k) && lhCan(k)), c = LH_CATS.find(c => c[0] === LH.cat), now = left(c).length ? c : LH_CATS.find(c => left(c).length) || c; LH.cat = now[0]; const l = left(now);
  return `<div class="wcats" role="group" aria-label="Kind of box">${LH_CATS.map(([k, n]) => `<button ${lhAct('lhcat', k)} class="lhpk" aria-pressed="${k === LH.cat}">${n}</button>`).join('')}</div><div class="wcat">${l.map(k => `<button ${lhAct('lhadd', k)}>${lhIc(LH_ICON[k])}<span>${LH_BOX[k][0]}<small>${LH_WHY[k]}</small></span></button>`).join('') || '<p class="wnone">All of these are on Home.</p>'}</div>`;
}
const LH_SAY = (a, b) => a * b < 3 && b === 1 ? 'Small' : b === 1 ? 'Long' : a > 3 && b === 2 ? 'Wide' : b > a ? 'Tall' : a * b > 6 ? 'Big' : 'Medium';
function lhOptHTML(k) {
  const now = lhLay().find(i => i.k === k), size = (z) => { const [a, b] = z.split('x').map(Number), n = `${LH_SAY(a, b)}, ${a} by ${b}`; return `<button ${lhAct('lhsize', z)} class="lhpk" aria-pressed="${now.w === a && now.h === b}" aria-label="${n}" title="${n}"><svg viewBox="0 0 38 32" aria-hidden="true"><rect class="fr" x=".5" y=".5" width="37" height="31" rx="4"/><rect x="2" y="2" width="${(a * 5.8 - 1).toFixed(1)}" height="${(b * 5.7 - 1).toFixed(1)}" rx="2"/></svg></button>`; };
  const pick = ([ty, id, lab, all]) => { const v = all.filter(t => !lhElse(k, t)), x = lhOpt(k, id), one = ty === 'one'; return `<div class="opk${v.length > 3 ? ' two' : ''}" role="${one ? 'radiogroup' : 'group'}" aria-label="${esc(lab)}"><p>${esc(lab)}</p>${v.map(t => `<button role="${one ? 'radio' : 'checkbox'}" ${lhAct('lho', id + ':' + t)} aria-checked="${one ? x === t : x.includes(t)}"><i class="${one ? 'rd' : 'ck'}"></i><span>${esc(t)}</span></button>`).join('')}</div>`; };
  return `<div class="ohd"><h2 id="lhoh">${LH_BOX[k][0]}</h2>${lhSym('x', 'Close', 'lhoshut')}</div><div class="osec"><h3>Size</h3><div class="osz" role="group" aria-label="Size">${LH_SIZES[k].split(' ').map(size).join('')}</div></div>
<div class="osec"><h3>Colour</h3><div class="otn" role="group" aria-label="Colour">${LH_TONES.map(([t, l]) => `<button ${lhAct('lho', 'tone:' + t)} class="lhpk" aria-pressed="${lhOpt(k, 'tone') === t}" aria-label="${l}" title="${l}"><i data-tone="${t}"></i></button>`).join('')}</div></div>
${LH_DEF[k].length ? `<div class="osec"><h3>What it shows</h3>${LH_DEF[k].filter(d => !lhElse(k, d[1])).map(d => d[0] === 'on' ? lhSw('lho', d[1], lhOpt(k, d[1]), d[2]) : pick(d)).join('')}${k === 'next' ? lhLearnHTML() : ''}</div>` : ''}<div class="oft">${lhOptOwn(k) ? '<button class="tlink" data-a="lhreset">Put these back</button>' : '<span></span>'}<button class="tlink" ${lhAct('lhoff', k)}>Take off Home</button></div>`;
}
function lhLearnHTML() {
  const L = lhLearned(lhDb().learn), l = Object.keys(L).filter(k => L[k].go + L[k].no > 0).sort((a, b) => L[b].go + L[b].no - L[a].go - L[a].no).map(k => { const [a, b] = k.split(':'), x = L[k]; return `<li>${a} in the ${b}: ${[x.go && 'started ' + x.go, x.no && 'skipped ' + x.no].filter(Boolean).join(', ')}</li>`; });
  return `<div class="olrn"><p>What it has learned</p>${l.length ? `<ul>${l.slice(0, 3).join('')}${l.length > 3 ? `<li>and ${l.length - 3} more</li>` : ''}</ul><button class="tlink" data-a="lhforget">Forget all of this</button>` : '<small>Nothing yet. It counts what you start and what you skip, and nothing else.</small>'}</div>`;
}
function lhBar() {
  const b = document.getElementById('lhbar'), p = document.getElementById('lhopt'); if (!b || !p) return; if (LH.panel === 'set' && !lhLay().some(i => i.k === LH.k)) LH.panel = '';
  b.innerHTML = `<button class="wlay" data-a="lhlays" aria-expanded="${LH.panel === 'lays'}">${lhIc('grid')}Layouts</button>${lhSym('undo', 'Undo', 'lhundo', '', 'lib', LH.undo.length ? '' : 'disabled')}${lhSym('plus', 'Add a box', 'lhtray', '', 'lib', `aria-expanded="${LH.panel === 'tray'}"`)}${lhSym('ok', 'Done', 'lhdone', '', 'lplay')}${LH.panel === 'lays' ? `<div class="wtray wlays" role="group" aria-label="Layouts">${lhLaysHTML()}</div>` : LH.panel === 'tray' ? `<div class="wtray" role="group" aria-label="Add a box">${lhTrayHTML()}</div>` : ''}`;
  const t = b.querySelector('.wtray'); if (t) { const q = t.getBoundingClientRect(); if (q.bottom > innerHeight - 8) t.style.zoom = Math.max(.6, (innerHeight - 8 - q.top) / q.height).toFixed(3); }
  document.querySelectorAll('#lhgrid .sel').forEach(e => e.classList.remove('sel')); if (LH.panel !== 'set') { p.innerHTML = ''; return; } p.innerHTML = `<div class="wopt" role="dialog" aria-labelledby="lhoh">${lhOptHTML(LH.k)}</div>`; lhOptPlace(p.firstElementChild);
}
// Beside its box, so every change shows straight away. Too tall: two columns, then a little smaller.
function lhOptPlace(o) {
  const e = document.querySelector(`#lhgrid .wdg[data-w="${LH.k}"]`); if (!e) return; e.classList.add('sel'); if (o.scrollHeight > o.clientHeight + 2) o.classList.add('two'); if (o.scrollHeight > o.clientHeight + 2) o.style.zoom = Math.max(.7, (o.clientHeight - 4) / o.scrollHeight).toFixed(3);
  const i = lhLay().find(i => i.k === LH.k), g = document.getElementById('lhgrid').getBoundingClientRect(), r = lhRect(i), z = LH.z, left = g.left + r.left * z, right = left + r.width * z, w = o.offsetWidth, h = o.getBoundingClientRect().height; let x = right + 16 + w < innerWidth - 12 ? right + 14 : left - 14 - w; if (x < g.left - 12) x = Math.max(g.left - 12, Math.min(innerWidth - w - 14, right - w - 20)); // where the box will be, not where it is while it moves
  o.style.left = x + 'px'; o.style.top = Math.max(12, Math.min(g.top + r.top * z, innerHeight - h - 12)) + 'px';
}
const lhFocus = (q) => { const e = document.querySelector(q); if (e) e.focus({ preventScroll: true }); };
function lhPanel(p, k) { LH.panel = p; LH.k = k || LH.k; if (p !== 'tray') LH.want = null; lhRe(lhBar); }
function lhOff(k) { LH.panel = ''; lhChange(lhRest(lhLay().filter(i => i.k !== k))); lhSay(LH_BOX[k][0] + ' taken off'); lhFocus('#lhbar [data-a="lhtray"]'); }
function lhMode(on) { LH.arr = on; LH.panel = ''; LH.want = null; if (on) LH.undo = []; document.querySelectorAll('#lhgrid .wdg').forEach(e => e.remove()); render(); lhFocus(on ? '#lhbar [data-a="lhdone"]' : '#lhome [data-a="lharr"]'); }
Object.assign(act, {
  lharr: () => lhMode(true), lhdone: () => lhMode(false), lhlays: () => { lhPanel(LH.panel === 'lays' ? '' : 'lays'); }, lhcat: (v) => { LH.cat = v; lhRe(lhBar); },
  lhtray: () => { LH.want = null; lhPanel(LH.panel === 'tray' ? '' : 'tray'); if (LH.panel) lhFocus('#lhbar .wcat button'); }, lhhole: (v) => { const [x, y, w, h] = v.split(',').map(Number); LH.panel = 'tray'; LH.want = { x, y, w, h }; lhBar(); lhFocus('#lhbar .wcat button'); },
  lhadd: (k) => {
    const L = lhLim(k), s = LH.want, lay = lhLay(); LH.panel = ''; LH.want = null; // a gap may have closed since the panel opened
    const at = s && lhFree({ k, ...s }, lay) && lhClip(s, L, { k, ...s }), n = at ? [...lay, at] : lhAdd(lay, k); if (!n) { toast('Home is full. Take a box off first.'); lhBar(); lhFocus('#lhbar [data-a="lhtray"]'); return; }
    lhChange(lhFilling() ? lhFill(n, lhLim, k) : lhUp(n), k); lhFocus(`#lhgrid .wdg[data-w="${k}"]`); lhSay(LH_BOX[k][0] + ' added');
  },
  lhundo: () => { const u = LH.undo.pop(); if (!u) return; lhSet(u); LH.panel = ''; lhAgain(); }, lhpre: (t) => { const l = lhRead(t); if (l) lhRe(() => lhChange(l.filter(i => lhCan(i.k)).length === l.length ? l : lhRest(l.filter(i => lhCan(i.k))))); },
  lhsavelay: () => { const n = val('lhin-lay').slice(0, 18); if (!n) return needText('lhin-lay', 'Give it a name first.'); lhSet({ saved: [...lhSaved(), { n, l: lhWrite(lhLay()) }].slice(0, 3) }); if (document.activeElement) document.activeElement.blur(); lhBar(); lhFocus('#lhbar .wsv [aria-pressed="true"]'); toast('Kept as ' + n + '.'); },
  lhunsave: (v) => { const was = lhSaved(); lhSet({ saved: was.filter((_, i) => i !== +v) }); lhBar(); lhFocus('#lhbar .wlays button'); undoToast(was[+v] ? was[+v].n + ' removed.' : 'Removed.', () => lhSet({ saved: was })); },
  lhtop: (v) => { lhSnap(); const t = ['hi', 'days', 'pet'].filter(k => (k === v) === lhTop(k)); lhSet({ top: t }); render(); }, lhfill: () => { lhSnap(); lhSet({ fill: !lhFilling() }); lhKeepLay(lhRest(lhLay())); lhAgain(); },
  lhauto: () => { const on = lhDb().auto !== true; lhSet({ auto: on }); lhRe(lhBar); toast(on ? 'During a ward round, clinic, theatre list or on call in your day, Home shows On placement.' : 'Home stays as you left it.'); },
  lhzero: () => { lhSnap(); LH.panel = ''; lhSet({ opts: {}, top: [], fill: true, lay: LH_PRE.day }); lhAgain(); lhFocus('#lhbar [data-a="lhlays"]'); }, lhold: () => { LH.arr = false; LH.panel = ''; lhSet({ old: true }); render(); undoToast('This is the old Home. The new one is under Customise.', () => lhSet({ old: false })); },
  lhsetts: (k) => { const shut = LH.panel === 'set' && LH.k === k; lhPanel(shut ? '' : 'set', k); if (!shut) lhFocus('#lhopt [data-a="lhoshut"]'); }, lhoshut: () => { const k = LH.k; lhPanel(''); lhFocus(`#lhgrid .wset[data-v="${k}"]`); }, lhoff: (k) => lhOff(k), lhforget: () => { lhSet({ learn: {}, skip: {} }); lhAgain(); lhFocus('#lhopt [data-a="lhoshut"]'); },
  lhsize: (v) => { const [w, h] = v.split('x').map(Number), i = { ...lhLay().find(i => i.k === LH.k), w, h }; i.x = Math.min(i.x, LH_C - w); i.y = Math.min(i.y, LH_R - h); lhRe(() => lhChange(lhSized(i), LH.k)); },
  lho: (v) => {
    const at = v.indexOf(':'), id = at < 0 ? v : v.slice(0, at), x = v.slice(at + 1), k = LH.k, d = LH_DEF[k].find(d => d[1] === id); let n = x; if (d && d[0] === 'on') n = !lhOpt(k, id); if (d && d[0] === 'many') { const now = lhOpt(k, id); n = d[3].filter(t => t === x ? !now.includes(t) : now.includes(t)); if (!n.length) return toast('Keep at least one.'); }
    lhSnap(); if (id === 'len' && k === 'desk') pfSave({ len: lhLen(x) }); lhOptSet(k, id, n); lhAgain();
  },
  lhreset: () => { lhSnap(); const o = { ...lhObj(lhDb().opts) }; delete o[LH.k]; lhSet({ opts: o }); lhAgain(); lhFocus('#lhopt [data-a="lhoshut"]'); }
});
document.addEventListener('pointerdown', (e) => {
  if (!LH.arr || !lhOn()) return; const t = e.target; if (LH.panel && !t.closest('.wopt,.wset,.wtray,#lhbar,.wfb,.wdg')) lhPanel(''); const el = t.closest('#lhgrid .wdg'); if (!el || e.button || t.closest('.wx,.wset')) return;
  e.preventDefault(); if (LH.panel) lhPanel(''); el.focus({ preventScroll: true }); const g = document.getElementById('lhgrid'), k = el.dataset.w, size = !!t.closest('.wh'), base = lhLay(), from = base.find(i => i.k === k), b0 = lhRect(from), s = lhLim(k), x0 = e.clientX, y0 = e.clientY; let next = base, far = false, last = '';
  const ph = document.createElement('i'); ph.className = 'wph'; lhPut(ph, b0); try { el.setPointerCapture(e.pointerId); } catch (x) { }
  const move = (v) => {
    if (v.pointerId !== e.pointerId || !far && Math.hypot(v.clientX - x0, v.clientY - y0) < 6) return; if (!far) { far = true; LH.drag = true; el.classList.add('drag'); g.append(ph); g.querySelectorAll('.wfb').forEach(b => b.remove()); } const dx = (v.clientX - x0) / LH.z, dy = (v.clientY - y0) / LH.z, i = { ...from }, U = LH.cw + LH_GAP, V = LH.rh + LH_GAP;
    if (size) { const w = Math.max(LH.cw * .8, b0.width + dx), h = Math.max(LH.rh * .8, b0.height + dy); lhPut(el, { width: w, height: h }); const z = lhNear({ z: s.z.filter(z => z[0] <= LH_C - i.x && z[1] <= LH_R - i.y) }, (w + LH_GAP) / U, (h + LH_GAP) / V); if (z) [i.w, i.h] = z; }
    else { lhPut(el, { left: b0.left + dx, top: b0.top + dy }); i.x = Math.max(0, Math.min(LH_C - i.w, Math.round((b0.left + dx) / U))); i.y = Math.max(0, Math.min(LH_R - i.h, Math.round((b0.top + dy) / V))); }
    const at = [i.x, i.y, i.w, i.h].join(); if (at === last) return; last = at; next = (lhSame([i], [from]) ? base : lhTry(i)) || next; lhDraw({ lay: next.filter(i => lhCan(i.k)), skip: k }); lhPut(ph, lhRect(next.find(o => o.k === k)));
  };
  const up = (v) => { if (v.pointerId !== e.pointerId) return; el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.classList.remove('drag'); ph.remove(); LH.drag = false; const w = LH.wait; LH.wait = false; if (w) setTimeout(render, 0); if (v.type !== 'pointerup') return lhDraw(); if (far) lhChange(next, k); else act.lhsetts(k); };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
});
document.addEventListener('keydown', (e) => {
  if (!lhOn() || document.getElementById('lhsheet')) return; if (!LH.arr) return; if (e.key === 'Escape') { e.preventDefault(); if (LH.panel === 'set') act.lhoshut(); else if (LH.panel) { const p = LH.panel; lhPanel(''); lhFocus(`#lhbar [data-a="${p === 'lays' ? 'lhlays' : 'lhtray'}"]`); } else lhMode(false); return; }
  const el = e.target; if (!el.matches || !el.matches('#lhgrid .wdg')) return; const lay = lhLay(), k = el.dataset.w, was = lay.find(i => i.k === k), i = { ...was }, s = lhLim(k), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); lhOff(k); return; } if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act.lhsetts(k); return; } if (!d) return; e.preventDefault();
  if (e.shiftKey) { const z = s.z.filter(z => d[0] ? (z[0] - i.w) * d[0] > 0 : (z[1] - i.h) * d[1] > 0).sort((a, b) => Math.abs(a[0] - i.w) + Math.abs(a[1] - i.h) - Math.abs(b[0] - i.w) - Math.abs(b[1] - i.h))[0]; if (!z) return lhSay('No other size that way'); [i.w, i.h] = z; i.x = Math.min(i.x, LH_C - i.w); i.y = Math.min(i.y, LH_R - i.h); }
  else { i.x = Math.max(0, Math.min(LH_C - i.w, i.x + d[0])); if (d[1]) { const n = lhOrder(lay.filter(o => o.k !== k && o.x < i.x + i.w && i.x < o.x + o.w)), t = d[1] > 0 ? n.find(o => o.y >= i.y + i.h) : n.filter(o => o.y + o.h <= i.y).pop(); i.y = Math.max(0, Math.min(LH_R - i.h, t ? (d[1] > 0 ? t.y + t.h : t.y) : i.y + d[1])); } }
  lhRe(() => lhChange(lhTry(i), k)); const n = lhLay().find(o => o.k === k); lhSay(e.shiftKey ? `${n.w} wide, ${n.h} tall` : `Column ${n.x + 1}, row ${n.y + 1}`);
});

// ---------- a sheet over the page, for anything that needs more room than its box
function lhSheet(title, html, from) {
  lhShut(false); const b = document.createElement('div'); b.id = 'lhsheet'; b.className = 'overlay'; LH.from = from || lhKeep(); b.innerHTML = `<div class="mbox lhsheet" role="dialog" aria-modal="true" aria-labelledby="lhsh"><div class="ihead"><h2 id="lhsh" tabindex="-1">${esc(title)}</h2>${lhSym('x', 'Close', 'lhshut')}</div><div class="lhbody">${html}</div></div>`;
  b.addEventListener('click', (e) => { if (e.target === b) lhShut(); }); document.body.append(b); (b.querySelector('.lhbody input:not([type=time]):not([type=date])') || b.querySelector('#lhsh')).focus({ preventScroll: true });
}
function lhShut(back) { const b = document.getElementById('lhsheet'); if (!b) return; b.remove(); LH.sheet = null; if (back !== false && lhOn()) lhBack(LH.from); }
act.lhshut = () => lhShut();
document.addEventListener('keydown', (e) => {
  const b = document.getElementById('lhsheet'); if (!b) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); lhShut(); return; }
  if (e.key !== 'Tab') return; const l = [...b.querySelectorAll('button,input,textarea,select,a[href]')].filter(x => x.offsetParent && !x.disabled), i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);

// ---------- after every draw
// On placement by itself: while a ward round, clinic, theatre list or on call is on, Home shows the On placement layout, then goes back.
function lhAuto() {
  if (LH.arr || SAMPLE) return; const d = lhDb(), back = lhRead(d.back), now = lhNowMins(), c = d.auto === true && lhEvents(0).find(e => e.s <= now && now < e.e && LH_CLIN.test(e.t)); LH.auto = true;
  if (c && !d.back) { lhSet({ back: lhWrite(lhLay()), lay: LH_PRE.placement }); toast('On placement layout until ' + lhAt(c.e) + '.'); } else if (!c && d.back) lhSet({ back: '', ...(back ? { lay: d.back } : {}) }); LH.auto = false;
}
// The buddy (or the ?) sits at the end of the header until the student drags it somewhere, then it stays where they put it.
const lhSlots = () => lhOn() || !!document.querySelector('#app .lpg'); // Home, and the pages in lpages.js
const lhDocks = () => lhSlots() && !LH.arr && lhTop('pet') && !ui.tour && !ui.xpThis && !(petOn() && petSpot()) && !(typeof pfDesk === 'function' && pfDesk());
function lhDock() { const s = document.getElementById('lhslot'), a = document.querySelector('#app .ask'); if (!s || !a) return; const on = lhDocks(); s.hidden = !on; document.body.classList.toggle('lhtopask', on && !!ui.askOpen); if (on) { const f = document.activeElement, had = a.contains(f); a.classList.add('lhask'); a.style.transform = ''; s.append(a); if (had) f.focus({ preventScroll: true }); /* moving it in the page drops the focus */ } else if (!ui.askOpen) try { askDodge(); } catch (e) { } /* the boxes are drawn after the page, so it looks again at what is under it */ lhWax(); }
// The candle stays beside the buddy: when the buddy has been put somewhere else on the page the candle goes with it, on the side
// with nothing to press or read under it, and is left out where neither side is free (Sofia, 30 Dec 2026: it "looks ut of place" alone).
function lhWax() {
  const c = document.querySelector('.lhwax'); if (!c) return; const a = document.querySelector('#app .ask'), on = lhDocks(); c.classList.toggle('by', !on); c.hidden = false; c.style.left = c.style.top = ''; if (on) { const s = lhSlotEl(); if (s && c.nextElementSibling !== s) s.before(c); return; }
  if (!a || ui.askOpen || LH.arr || !a.classList.contains('askpet')) { c.hidden = true; return; } if (a.nextElementSibling !== c) a.after(c);
  const m = a.style.transform.match(/-?[\d.]+/g) || [0, 0], t = a.style.transition, f = a.style.transform; a.style.transition = 'none'; a.style.transform = ''; const r = a.getBoundingClientRect(); a.style.transform = f; a.offsetWidth; a.style.transition = t;
  const L = r.left + +m[0], T = r.bottom + +(m[1] || 0) - 56, free = (x) => x > 0 && x + 40 < innerWidth && [6, 20, 34].every(i => [4, 28, 52].every(j => { const e = document.elementsFromPoint(x + i, T + j).find(e => !e.closest('.ask,.lhwax')); if (!e || e.closest('button,a[href],input,summary,[data-a],.rail')) return false; return ![...e.childNodes].some(n => { if (n.nodeType !== 3 || !n.data.trim()) return false; const g = document.createRange(); g.selectNode(n); return [...g.getClientRects()].some(q => x + i > q.left - 3 && x + i < q.right + 3 && T + j > q.top && T + j < q.bottom); }); }));
  const x = [L - 38, L + r.width - 2].find(free); if (x === undefined) { c.hidden = true; return; } c.style.left = x + 'px'; c.style.top = T + 'px';
}
const lhSlotEl = () => document.getElementById('lhslot');
function lhUndock(b) { const s = lhSlots() && lhSlotEl(); if (b.classList.contains('lhask')) { b.classList.remove('lhask'); document.querySelector('#app .frame').after(b); } if (s && !LH.arr && lhTop('pet')) { s.hidden = false; s.classList.add('lhdrop'); } } // its place shows while it is in the air
// Put down: on its place at the top it stays there, anywhere else it stays where it was put. True when it is back at the top.
function lhRedock(b, keep) {
  const s = lhSlots() && lhSlotEl(); if (!s) return false; const q = s.getBoundingClientRect(), r = b.getBoundingClientRect(), near = !s.hidden && s.classList.contains('lhdrop') && Math.hypot(q.left + q.width / 2 - r.left - r.width / 2, q.top + q.height / 2 - r.top - r.height / 2) < 70; s.classList.remove('lhdrop'); s.hidden = true;
  if (!keep || !near) return false; db.pet = Object.assign({}, db.pet); delete db.pet.pos; ui.askD = null; ui.eatClick = Date.now(); save(); lhDock(); return true;
}
function lhAfter() {
  const on = lhOn(); document.body.classList.toggle('lhpage', on); document.body.classList.toggle('lharr', on && LH.arr); if (!on) { document.body.classList.remove('lhtopask'); lhShut(false); LH.arr = false; LH.panel = ''; return; }
  const s = getComputedStyle(document.documentElement).getPropertyValue('--surface').trim(), m = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(s.length === 4 ? '#' + [...s.slice(1)].map(c => c + c).join('') : s); document.body.classList.toggle('lhdark', !!m && (parseInt(m[1], 16) * 299 + parseInt(m[2], 16) * 587 + parseInt(m[3], 16) * 114) / 1000 < 120);
  lhAuto(); lhDraw(); if (LH.arr) lhBar(); lhDock(); if (LH.sheet) LH.sheet();
}
{ const draw = render; render = function () { if (LH.drag && lhOn()) { LH.wait = true; return; } /* a redraw from something finishing in the background waits until the box is put down */ const k = lhKeep(), r = draw.apply(this, arguments); try { lhAfter(); lhBack(k); } catch (e) { oops(e, 'drawing Home'); } return r; }; }
{ let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { if (isPhone() ? document.getElementById('lhome') : ui.page === 'Today' && !ui.todayEdit && !lhDb().old && !document.getElementById('lhome')) render(); else if (lhOn()) { lhAgain(); } }, 80); }); }
// The clock moves on: what to do right now, the line on the timescale, the days. Not while the student is typing, arranging or in a sheet.
setInterval(() => { if (!document.hidden && lhOn() && !LH.arr && !lhInput() && !document.getElementById('lhsheet')) { lhAuto(); lhAgain(); } }, 60000);
