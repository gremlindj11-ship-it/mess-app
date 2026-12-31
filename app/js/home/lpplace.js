// Mess · home/lpplace.js · Placement on a computer, one screen: folders along the top, the line to log with and the logs on the left, the
// open log on the right with its parts side by side. The newest log is open until another is picked. Practical skills open on the right too,
// so the list stays put. Sofia, 24 Dec 2026: "thinking how make laptop look better too?"; 25 Dec on the mock: "Laptop much better". Like
// lpprac.js it lays out the page placement.js, logs.js and skills.js drew, so every button is the same one. Tests: tests/laptop-placement.test.js.
LP_IC.sort = '<path d="M4 7h16M7 12h10M10 17h4"/>';
// ui.curAuto: the open log was Mess's guess, not a pick. Until the student touches it, a question to the AI doesn't carry its words (flow.js).
{ const m = placement; placement = function () {
  const has = () => db.cases.some(c => c.id === ui.curId);
  if (isPhone()) { if (ui.curAuto) { ui.curId = null; ui.curAuto = false; } return m(); }
  if (ui.curAuto || !has()) { ui.curId = null; ui.curAuto = false; } if (!db.cases.length && ui.skillsOpen === undefined) ui.skillsOpen = true; // nothing to open yet, so the space is used
  let h = m(); if (!has()) { const d = document.createElement('template'); d.innerHTML = h; const l = [...d.content.querySelectorAll('.pane2 [data-a="casepick"]')].map(b => b.dataset.v), id = l.includes(ui.logDone) ? ui.logDone : l[0]; if (id) { ui.curId = id; ui.curAuto = true; h = m(); } }
  return h;
}; }
let LC_AT = '';
const LC_THIN = matchMedia('(max-width:1000px)'); LC_THIN.addEventListener('change', () => { if (ui.page === 'Placement') render(); });
function lcLay() {
  const old = document.querySelector('#app .panes'); if (!old || ui.page !== 'Placement' || isPhone()) return;
  const [p1, p2, p3] = ['.pane1', '.pane2', '.pane3'].map(s => old.querySelector(':scope>' + s)); if (!p1 || !p2 || !p3) return;
  const f = document.activeElement, el = (t, c) => { const x = document.createElement(t); x.className = c; return x; }, pg = el('div', 'lpg lp-place'), $1 = (s) => p2.querySelector(s);
  pg.innerHTML = lpHead('Placement', '<div class="lchead"></div>', '<div class="lpfind" hidden></div>') + '<nav class="lctabs" aria-label="Folders"></nav><div class="lptwo"></div>';
  // the header: how many, then search, filter and sort, and taking the list out
  const top = $1('.lsaved:not(.logbox *):not(.lgoals *)'), menu = p2.querySelector('.pmenu'), find = $1('#casesearch'), acts = pg.querySelector('.lpacts'), slot = acts.querySelector('.lhslot'), sort = find && find.parentElement.querySelector('details'), bar = top ? top.parentElement : $1('[data-a="casenew"]') && $1('[data-a="casenew"]').parentElement;
  if (top) pg.querySelector('.lchead').append(...top.childNodes);
  if (find) { const box = pg.querySelector('.lpfind'), wrap = find.parentElement; box.hidden = false; box.innerHTML = lpIc('find'); find.className = ''; find.removeAttribute('style'); find.placeholder = 'Search your logs'; box.append(find);
    if (sort) { const m = el('div', 'ddmenu'), s = sort.querySelector('summary'), on = !!ui.logK || (db.caseSort || 'new') !== 'new'; s.remove(); m.append(...sort.childNodes); s.className = 'btn sm' + (on ? ' lcon' : ''); s.setAttribute('aria-label', 'Filter and sort'); s.title = 'Filter and sort'; s.innerHTML = lpIc('sort'); sort.className = 'dd ddinline lcsort'; sort.removeAttribute('style'); sort.append(s, m); sort.addEventListener('toggle', () => { ui.sortO = sort.open; }); slot.before(sort); } wrap.remove(); }
  if (menu) slot.before(menu); if (bar) { const w = bar.querySelector(':scope>[data-a="casenew"]'); if (w) slot.before(w); bar.remove(); }
  // the folders, with making one at the end
  const tabs = pg.querySelector('.lctabs'), add = p1.querySelector('details'), items = [...p1.querySelectorAll('[data-a="folderpick"]')], fixed = (v) => v === 'Portfolio' || v.startsWith('hl:');
  for (const b of [...items.filter(b => !fixed(b.dataset.v)), ...items.filter(b => fixed(b.dataset.v))]) { if (b.classList.contains('on')) b.setAttribute('aria-current', 'true'); b.title = b.firstElementChild.textContent.trim(); tabs.append(b); }
  if (add) { const s = add.querySelector('summary'), m = el('div', 'ddmenu'); m.append(...[...add.childNodes].filter(x => x !== s)); add.open = false; add.className = 'dd lcnew'; add.removeAttribute('style'); s.className = 'btn sm'; s.innerHTML = PLUS; s.title = 'New folder'; s.setAttribute('aria-label', 'New folder'); add.append(m); add.addEventListener('toggle', () => { if (add.open) { const i = add.querySelector('input'); if (i) i.focus(); } }); tabs.append(add); }
  // the two sides
  const side = el('section', 'lcside'), sk = p2.querySelector('.sklist'), row = p2.querySelector('.skrow'), c = p3.querySelector('.casedoc'); side.setAttribute('aria-label', 'Your logs'); side.dataset.keep = 'logs' + (ui.folder || '');
  if (row) { row.className = 'skrow lpi' + (sk ? ' on' : ''); const v = row.querySelector('svg'); if (v) v.remove(); }
  side.append(...p2.childNodes); p3.removeAttribute('style'); p3.classList.add('lppane'); p3.dataset.keep = sk ? 'skills' : 'log' + ui.curId;
  if (sk) { const n = side.querySelector('.case.on'); if (n) n.classList.remove('on'); const h = document.createElement('h2'); h.textContent = 'Practical skills'; p3.replaceChildren(h, sk); } else if (c) lcOne(p3); else { const e = p3.querySelector('.empty'); if (e) e.textContent = db.cases.length ? 'Nothing here to open yet.' : 'Your first log opens here.'; }
  pg.querySelector('.lptwo').append(side, p3); if (LC_THIN.matches) { const b = side.querySelector('.logbox'); if (b) pg.querySelector('.lptwo').before(b); } // an iPad held upright: writing gets the whole width
  if (p3.querySelector('#note')) pg.querySelector('.lpnote').remove();
  { const b = document.querySelector('#app .panebar'); if (b) b.remove(); } old.replaceWith(pg);
  if (f && f !== document.body && f.isConnected && document.activeElement !== f) try { f.focus({ preventScroll: true }); } catch (e) { }
  if (f && !f.isConnected && KEYED) stayOn(pg.querySelector('h1')); // the heading the keyboard was put on went with the old layout
  if (LC_AT !== ui.curId) { LC_AT = ui.curId; const on = side.querySelector('.case.on'); if (on && !ui.curAuto) requestAnimationFrame(() => { if (on.isConnected) on.scrollIntoView({ block: 'nearest' }); }); }
}
// One log: its name and what can be done with it on one line, what it is on the next, then its parts.
function lcOne(p) {
  const t = p.querySelector('#casetitle'), bar = p.querySelector('.casebar'), meta = p.querySelector('.logmeta'), head = document.createElement('div'), ic = document.createElement('div'), tags = bar.querySelector('#casetags'), grow = bar.querySelector('.grow');
  head.className = 'lctitle'; ic.className = 'lcacts'; t.removeAttribute('style'); ic.append(...bar.querySelectorAll(':scope>.ib,:scope>.delask')); if (grow) grow.remove(); p.prepend(head); head.append(t, ic); if (meta) tags.before(meta);
}
{ const base = act.casepick; act.casepick = function (v) { ui.curAuto = false; const f = document.activeElement, was = f && f.closest && f.closest('.lcside'); if (!isPhone()) ui.skillsOpen = false; const r = base(v); if (was) { const b = document.querySelector('.lcside .case.on'); if (b) b.focus({ preventScroll: true }); } return r; }; } // the list keeps the focus
{ const base = act.caseopen; act.caseopen = function (v) { ui.curAuto = false; if (!isPhone()) ui.skillsOpen = false; return base(v); }; }
{ const base = act.casenew; act.casenew = function (v) { ui.curAuto = false; if (!isPhone()) ui.skillsOpen = false; return base(v); }; }
// Another folder opens its own newest log, and a log just saved is the one shown.
let LC_WRAP = false;
function lcWrap() {
  if (LC_WRAP || !logsOn()) return; LC_WRAP = true;
  for (const k of ['folderpick', 'folderadd', 'logsave']) { const base = act[k]; act[k] = function (v) { if (!isPhone() && (k === 'folderpick' ? v !== ui.folder : k !== 'logsave' || (typeof LOGD === 'object' && LOGD.t.trim()))) { ui.curAuto = true; if (k === 'logsave' && !logKinds().includes('skill')) ui.skillsOpen = false; /* a skill logged from the open list ticks itself there */ } return base(v); }; }
}
// Filter and sort stays open while its choices are tried (each one redraws the page), and shuts on a press outside it or Escape.
const lcSortShut = () => { const d = document.querySelector('.lcsort[open]'); if (d) { d.open = false; ui.sortO = false; } return d; };
document.addEventListener('pointerdown', (e) => { if (e.target.closest && !e.target.closest('.lcsort')) lcSortShut(); });
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const d = lcSortShut(); if (d) d.querySelector('summary').focus({ preventScroll: true }); });
// Touching the open log makes it the student's pick.
for (const ev of ['pointerdown', 'focusin']) document.addEventListener(ev, (e) => { if (ui.curAuto && e.target.closest && e.target.closest('.lp-place .lppane')) ui.curAuto = false; });
document.addEventListener('keydown', (e) => {
  const b = e.target.closest && e.target.closest('.lcside .case'); if (!b || !/^(Arrow(Up|Down)|Home|End)$/.test(e.key) || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault();
  const l = [...document.querySelectorAll('.lcside .case')], i = l.indexOf(b); l[e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : Math.max(0, Math.min(l.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
});
