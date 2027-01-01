// parts.js: the shared building blocks every page uses for lists, toolbars, empty states, breadcrumbs, the ⋯ menu, the Related sheet and the undo toast (DESIGN.md "Parts"). Each returns HTML; text is always escaped here, so callers pass plain words.

// Lucide icons (ISC) the parts need that the navigation set (ICON in flow.js) doesn't have.
const PICON = {
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  card: '<rect width="18" height="14" x="3" y="5" rx="2"/><path d="M3 10h18"/>',
  question: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  note: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 17H8"/>',
  story: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  case: '<rect width="20" height="14" x="2" y="6" rx="2"/><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  source: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>'
};
const pIcon = (n) => { const own = (o) => Object.prototype.hasOwnProperty.call(o, n) ? o[n] : ''; const d = own(ICON) || own(PICON); return d ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>` : ''; };
const pAttr = (a, v) => `data-a="${esc(a)}"${v === undefined || v === null ? '' : ` data-v="${esc(v)}"`}`;

// The ⋯ menu: extra actions for one thing. items: [{ t: 'Rename', s: 'what it does', a, v }]. name says what the menu is for (read out, and shown on hover).
function pMenu(name, items) {
  const its = (items || []).filter(Boolean); if (!its.length) return '';
  return `<details class="dd pmenu"><summary class="btn sm" aria-label="More for ${esc(name)}" title="More for ${esc(name)}">${pIcon('more')}</summary><div class="ddmenu" role="menu">${its.map(i => `<button role="menuitem" ${pAttr(i.a, i.v)}><b>${esc(i.t)}</b>${i.s ? `<small>${esc(i.s)}</small>` : ''}</button>`).join('')}</div></details>`;
}

// One row in a list: a folder, a card, a question, a case. The whole row opens it; the ⋯ menu (if any) sits on the right, outside the open button.
// o: { icon (or svg, a drawing of the caller's own), name, detail, count, a, v, menu: [items], label }
function pRow(o) {
  const n = o.count === undefined || o.count === null || o.count === '' ? '' : `<span class="pitem-n">${esc(o.count)}</span>`;
  const go = `<button class="pitem-go" ${pAttr(o.a, o.v)}${o.label ? ` aria-label="${esc(o.label)}"` : ''}><span class="pitem-ic">${o.svg || pIcon(o.icon || 'folder')}</span><span class="pitem-t"><b>${esc(o.name)}</b>${o.detail ? `<small>${esc(o.detail)}</small>` : ''}</span>${n}<span class="pitem-ch" aria-hidden="true">›</span></button>`;
  return `<div class="pitem">${go}${o.menu ? pMenu(o.name, o.menu) : ''}</div>`;
}
const pList = (rows, label) => rows.length ? `<div class="plist"${label ? ` role="group" aria-label="${esc(label)}"` : ''}>${rows.join('')}</div>` : '';

// The toolbar above a list: the main action first (Review, Start), then + New, then Select and the ⋯ menu on the right.
// o: { main: {t, a, v}, add: {t, a, v}, select: {t, a, v}, menu: [items], name }
function pBar(o) {
  const b = (x, cls) => x ? `<button class="btn ${cls}" ${pAttr(x.a, x.v)}>${esc(x.t)}</button>` : '';
  const left = b(o.main, 'pri') + b(o.add, '');
  const right = b(o.select, 'sm') + (o.menu ? pMenu(o.name || 'this list', o.menu) : '');
  return left || right ? `<div class="pbar"><div class="pbar-l">${left}</div>${right ? `<div class="pbar-r">${right}</div>` : ''}</div>` : '';
}

// An empty list: one line saying what goes here and one action to start. pri only when the screen has no other main action.
function pEmpty(line, action, pri) {
  return `<div class="pempty"><p>${esc(line)}</p>${action ? `<button class="btn${pri ? ' pri' : ''}" ${pAttr(action.a, action.v)}>${esc(action.t)}</button>` : ''}</div>`;
}

// Breadcrumbs: where you are, one line. trail: [{t, a, v}, …, {t}] (the last is the page you're on). On phones only the way up shows ("‹ Cardiovascular").
function pCrumb(trail) {
  const t = (trail || []).filter(Boolean); if (t.length < 2) return '';
  return `<nav class="pcrumb" aria-label="You are here"><ol>${t.map((x, i) => i === t.length - 1 ? `<li aria-current="page">${esc(x.t)}</li>` : `<li><button class="tlink" ${pAttr(x.a, x.v)}>${esc(x.t)}</button></li>`).join('')}</ol></nav>`;
}

// Related: what links to this thing. A page registers a finder for its kind of thing: REL.card = (id) => ({ title, groups: [{ kind: 'Questions', items: [{ icon, name, detail, a, v }] }] }).
// pRelated(kind, id) draws a small "Related (n)" button only when something links; it opens one sheet, grouped by kind (never a flat list).
const REL = {};
// What pRelated found is kept by its key, so the sheet shows exactly what the button counted (ids stay whatever type the finder uses).
const relSeen = new Map();
const relKey = (kind, id) => kind + ':' + (typeof id === 'number' ? 'n' : 's') + ':' + id; // 5 and '5' stay apart
function relFind(kind, id) { try { const r = REL[kind] && REL[kind](id); return r && (r.groups || []).some(g => g.items && g.items.length) ? r : null; } catch (e) { return null; } }
function pRelated(kind, id) {
  const r = relFind(kind, id); if (!r) return '';
  relSeen.set(relKey(kind, id), r);
  const n = r.groups.reduce((s, g) => s + (g.items || []).length, 0);
  return `<button class="btn sm prel" ${pAttr('relopen', relKey(kind, id))} aria-haspopup="dialog">Related (${n})</button>`;
}
function relPaint() {
  let m = document.getElementById('relbox'); const r = ui.rel;
  if (!r) { if (m) m.remove(); return; }
  if (!m) { m = document.createElement('div'); m.id = 'relbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); document.body.appendChild(m); m.addEventListener('click', (e) => { if (e.target === m) act.relshut(); }); }
  m.setAttribute('aria-label', 'Related to ' + r.title);
  let k = 0; ui.relGo = [];
  const groups = r.groups.filter(g => g.items && g.items.length).map(g => `<h3 class="psec">${esc(g.kind)} (${g.items.length})</h3>` + pList(g.items.map(it => { ui.relGo.push(it); return pRow({ icon: it.icon, name: it.name, detail: it.detail, a: 'relgo', v: k++ }); }), g.kind)).join('');
  m.innerHTML = `<div class="mbox ibox prelbox"><div class="ihead"><h2>Related to ${esc(r.title)}</h2><button class="btn sm" data-a="relshut" aria-label="Close" title="Close">×</button></div>${groups}</div>`;
  const x = m.querySelector('[data-a="relshut"]'); if (x) x.focus();
}
act.relopen = (v) => {
  const k = String(v), m = k.match(/^([^:]*):([ns]):(.*)$/), r = relSeen.get(k) || (m && relFind(m[1], m[2] === 'n' ? Number(m[3]) : m[3])); if (!r) { toast('Nothing links here yet'); return; }
  // focus goes back to the Related button itself (iOS doesn't focus a tapped button, and something else may hold focus)
  const a = document.activeElement; ui.relFrom = a && a.dataset && a.dataset.a === 'relopen' && a.dataset.v === k ? a : [...document.querySelectorAll('[data-a="relopen"]')].find(x => x.dataset.v === k) || null;
  ui.rel = r; relPaint();
};
act.relshut = () => { ui.rel = null; ui.relGo = []; relPaint(); const f = ui.relFrom; ui.relFrom = null; if (f && f.isConnected) f.focus(); };
act.relgo = (v) => { const it = (ui.relGo || [])[+v]; ui.rel = null; ui.relFrom = null; relPaint(); if (it && act[it.a]) act[it.a](it.v); };
document.addEventListener('keydown', (e) => {
  if (!ui.rel) return;
  if (e.key === 'Escape') { e.stopPropagation(); act.relshut(); return; }
  if (e.key === 'Tab') { // keep Tab inside the sheet while it's open
    const m = document.getElementById('relbox'), f = m ? [...m.querySelectorAll('button')] : []; if (!f.length) return;
    const first = f[0], last = f[f.length - 1], inside = m.contains(document.activeElement);
    if (!inside || (e.shiftKey && document.activeElement === first)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
}, true);
// Going Back or Forward closes the sheet (it belongs to the page it was opened on).
addEventListener('popstate', () => { if (!ui.rel) return; const f = ui.relFrom; ui.rel = null; ui.relFrom = null; relPaint(); setTimeout(() => { if (f && f.isConnected) { f.focus(); return; } const h = document.querySelector('#app h1'); if (h) { h.tabIndex = -1; h.focus(); } }, 0); });

// Picking from a ⋯ menu shuts it, also when what was picked redraws the page (a redraw keeps open folds open).
document.addEventListener('click', (e) => { const i = e.target.closest && e.target.closest('.pmenu [role="menuitem"]'), d = i && i.closest('details'); if (d) { if (d.contains(document.activeElement)) d.querySelector('summary').focus({ preventScroll: true }); d.open = false; } }, true);
// Every ⋯ menu (details.dd with role="menu", the shared ones and the older ones) works from the keyboard as a menu should:
// ArrowDown/ArrowUp move between items (from the button too), Home/End jump, Escape closes it and puts focus back on its button.
document.addEventListener('keydown', (e) => {
  const d = e.target.closest && e.target.closest('details.dd[open]:not(.ddinline)'); if (!d) return;
  const items = [...d.querySelectorAll('[role="menuitem"]')].filter(x => !x.disabled && x.offsetParent !== null), sum = d.querySelector('summary');
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); d.open = false; if (sum) sum.focus(); return; }
  if (!items.length || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault(); const i = items.indexOf(document.activeElement);
  const to = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : e.key === 'ArrowDown' ? (i + 1) % items.length : (i <= 0 ? items.length - 1 : i - 1);
  items[to].focus();
}, true);

// Undo: after anything that moves, renames or deletes, say what happened and offer Undo for 8 seconds.
function undoToast(said, undo) {
  let f = document.getElementById('ftoast'); if (!f) { f = document.createElement('div'); f.id = 'ftoast'; f.setAttribute('role', 'status'); document.body.appendChild(f); }
  ui.undoFn = undo; f.innerHTML = `<span>${esc(said)}</span><button class="tlink" data-a="undo">Undo</button>`; f.classList.add('show', 'undo');
  clearTimeout(ui.ftT); ui.ftT = setTimeout(() => { f.classList.remove('show', 'undo'); f.textContent = ''; ui.undoFn = null; }, ui.undoMs || 8000);
}
act.undo = () => { const fn = ui.undoFn; ui.undoFn = null; clearTimeout(ui.ftT); const f = document.getElementById('ftoast'); if (f) { f.classList.remove('show', 'undo'); f.textContent = ''; } if (typeof fn === 'function') { fn(); save(); render(); toast('Undone'); } };

// Menus that don't fit. A menu opened at the very bottom of a phone page would sit behind the bottom bar (Me › More › Delete everything did).
// When a dd menu opens there, make room under the page and bring the whole menu above the bar.
document.addEventListener('toggle', (e) => {
  const d = e.target; if (!d || !d.classList || !d.classList.contains('dd')) return;
  if (!d.open) { const s = d.closest('.sheet'); if (s && d.dataset.grew) { s.style.paddingBottom = ''; delete d.dataset.grew; } return; }
  const m = d.querySelector('.ddmenu'); if (!m) return;
  // A menu that starts part-way across a phone screen ran off the right edge and made the whole page wider than the screen
  // (the phone then zooms the page out). Slide it back inside.
  m.style.transform = ''; const vw = window.visualViewport ? visualViewport.width * visualViewport.scale : document.documentElement.clientWidth, mr = m.getBoundingClientRect();
  if (mr.right > vw - 8) m.style.transform = `translateX(${Math.round(vw - 8 - mr.right)}px)`; else if (mr.left < 8) m.style.transform = `translateX(${Math.round(8 - mr.left)}px)`;
  const bar = document.querySelector('.bbar'), sheet = d.closest('.sheet'); if (!bar || !sheet || !bar.offsetHeight) return;
  const gap = bar.offsetHeight + 12, short = m.getBoundingClientRect().bottom + gap - sheet.getBoundingClientRect().bottom; // the menu hangs out of the page, so the page itself has to grow
  if (short > 0) d.dataset.grew = '1'; if (short > 0) sheet.style.paddingBottom = (parseFloat(getComputedStyle(sheet).paddingBottom) + short) + 'px';
  const over = m.getBoundingClientRect().bottom - (innerHeight - gap); if (over > 0) window.scrollBy(0, over);
}, true);

// Work that is not being kept: a bar on top of every page, above games and boxes too, until a save works. It sits outside #app, so a redraw
// never takes it away. Mess tries again by itself every few seconds, and when the student comes back to it (they may have made room).
let SAVE_T = 0;
const SAVE_CSS = '#savebar{position:sticky;top:0;z-index:2200;display:flex;align-items:center;justify-content:center;gap:14px;padding:calc(8px + env(safe-area-inset-top)) 14px 8px;background:#8f1d2c;color:#fff;font-size:14px;line-height:1.4}#savebar p{margin:0}#savebar .btn{flex:none;background:#fff;color:#5c0f1a;border:0;box-shadow:none}#savebar .btn:focus-visible{outline:3px solid #fff;outline-offset:2px}body.savebad :is(#manual,#ownshowbox,#inbox,.overlay,.pov,.qn,#examfull,.gov,.skcard,.ecgv,.tour,.bpick,.ghcave){top:var(--sbar);height:auto}@media print{#savebar{display:none}}'; // here and not in a stylesheet: when storage is full a late file may not come
function saveBar(was) {
  let b = document.getElementById('savebar'); clearInterval(SAVE_T); document.body.classList.toggle('savebad', !!SAVE_BAD);
  if (!SAVE_BAD) { if (b) b.remove(); document.body.style.removeProperty('--sbar'); if (was) toast('Saving again.'); return; }
  if (!b) { b = document.createElement('div'); b.id = 'savebar'; b.setAttribute('role', 'alert'); document.body.prepend(b); }
  b.innerHTML = `<style>${SAVE_CSS}</style><p><b>${SAVE_BAD === 'off' ? 'This browser won’t let Mess save.' : 'Your work isn’t saving.'}</b> ${SAVE_BAD === 'off' ? 'That’s usual in a private window. Close it and this work is gone.' : 'There’s no room left on this device.'}</p><button class="btn sm" data-a="backup">Save a backup file</button>`;
  const fit = () => document.body.style.setProperty('--sbar', b.offsetHeight + 'px'); fit(); if (!saveBar.on) { saveBar.on = true; addEventListener('resize', () => { const x = document.getElementById('savebar'); if (x) document.body.style.setProperty('--sbar', x.offsetHeight + 'px'); }); document.addEventListener('visibilitychange', () => { if (SAVE_BAD && !document.hidden) save(); }); }
  SAVE_T = setInterval(() => { if (SAVE_BAD) save(); }, 8000);
}
