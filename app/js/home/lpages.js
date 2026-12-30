// Mess · home/lpages.js · Topics, Stats and Me on a computer: a list on the left, the thing itself on the right, one screen that does
// not scroll (long lists scroll inside their own side). Same controls as before, only laid out again. Sofia, 24 Dec 2026: "the simpler
// phone screen miles better.. thinking how make laptop look better too?"; 25 Dec, on the mock: "Laptop much better".
// Fetched by lpLoad (phonehome.js) on a computer only; until then, or if it never arrives, each page is drawn the way it used to be.
// Each page's own function is wrapped: a phone, or a topic, a form or a symptom that is open, gets the usual page. Styles: lpages.css.
// Tests: tests/laptop-pages.test.js. Brief: knowledge/claude/laptop-build.md and laptop-look.md (project files).
const LP_IC = {
  tune: PH_IC.tune, bars: '<path d="M5 20v-7M12 20V5M19 20v-10"/>',
  me: '<circle cx="12" cy="8.5" r="4"/><path d="M4.500 20a7.5 7.5 0 0 1 15 0"/>', pet: '<path d="M12 20s-7-4.400-7-9.600A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.400C19 15.600 12 20 12 20z"/>', look: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.500v17M12 8h7.400M12 12h8.500M12 16h7.400"/>',
  read: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', ai: '<path d="M12 4l1.800 5.200L19 11l-5.200 1.800L12 18l-1.800-5.200L5 11l5.200-1.800z"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/>',
  pages: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>', link: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700L12 7"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700L12 17"/>',
  save: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>', inst: '<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M8 20h8M12 7v5M9.500 10l2.500 2.500 2.500-2.500"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.600 2.200c-.8.4-1.100.9-1.100 1.800M12 16.600v.1"/>',
  find: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', go: '<path d="m9 5 7 7-7 7"/>'
};
const lpIc = (k) => `<svg viewBox="0 0 24 24" class="lpic" aria-hidden="true">${LP_IC[k]}</svg>`;
const lpHead = (t, sub, acts = '') => `<header class="lphead"><div><h1>${t}</h1><div class="lpsub">${sub}<span class="wiptag wipoff" id="phoff"${navigator.onLine === false ? '' : ' hidden'}>Offline</span></div></div><div class="lpacts">${acts}${t === 'You' ? '' : `<button class="ib" data-a="toolbox" data-v="yours" aria-label="Make it yours" title="Make it yours: what Mess shows">${lpIc('tune')}</button>`}<span class="lhslot" id="lhslot" hidden></span></div></header><p class="lpnote" id="note" role="status">${esc(ui.note)}</p>`;
const lpWrap = (page, head, body, foot = '') => `<div class="lpg lp-${page}">${head}${body}${foot ? `<footer class="lpfoot">${foot}</footer>` : ''}</div>`;
// The list. items: { k, t, on, html (after the name), dot (its colour), ic }
const lpList = (label, act_, items) => `<nav class="lplist" aria-label="${label}" data-keep="list">${items.map(i => `<button class="lpi${i.on ? ' on' : ''}" data-a="${act_}" data-v="${esc(i.k)}"${i.on ? ' aria-current="true"' : ''}${i.dot ? ` style="${esc(i.dot)}"` : ''}>${i.ic ? lpIc(i.ic) : ''}<span class="lpt" title="${esc(i.t)}">${esc(i.t)}</span>${i.html || ''}</button>`).join('')}</nav>`;
const lpTwo = (list, key, pane) => `<div class="lptwo">${list}<div class="lppane" data-keep="${esc(key)}">${pane}</div></div>`;

// ---------- Topics. The usual page is drawn first and laid out again from its own parts, so a course's own map, search and every row stay one piece of code.
const lpView = () => ui.tview === 'y' && yourTopics().size ? 'y' : topicView();
function lpTopics(html) {
  const T = document.createElement('template'); T.innerHTML = html; const D = T.content, one = (s) => D.querySelector(s), out = (n) => n ? n.outerHTML : '', q = ui.tq || '', view = lpView(), mine = [...yourTopics().entries()];
  const tabs = one('.tviews'), found = one('.tfound'); if (!tabs && !found) return html;
  const cur0 = curNow(), conds = [...TOPICS.values()].filter(t => t.kind === 'c' && !t.mine), sub = cur0 ? covLine(cur0, curTopics(cur0), true) : `<p class="ccov">${wroteSay(conds.filter(t => topicDone(t.name)).length, conds.filter(t => topicReady(t.name)).length, conds.length) || `Mess has written <b>${conds.filter(t => topicReady(t.name)).length}</b> of ${conds.length} conditions so far.`}</p>`;
  const head = lpHead('Learn', sub, out(one('.ticons2')));
  if (found) return lpWrap('topics', head, `<div class="lpone"><div class="lppane" data-keep="found">${out(found)}</div></div>`);
  if (mine.length) tabs.insertAdjacentHTML('beforeend', `<button class="seg${view === 'y' ? ' on' : ''}" role="tab" id="tv-y" aria-controls="tpanel" aria-selected="${view === 'y'}" tabindex="${view === 'y' ? 0 : -1}" data-a="tpick" data-v="y">Your topics <span class="tct">${mine.length}</span></button>`);
  if (view === 'y') for (const b of tabs.querySelectorAll('.seg:not(#tv-y)')) { b.classList.remove('on'); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1; }
  const panel = (inner, cls = 'lpone') => `<div class="${cls}" id="tpanel" role="tabpanel" aria-labelledby="tv-${view}">${inner}</div>`, wide = (key, inner) => panel(`<div class="lppane" data-keep="${key}">${inner}</div>`), all = one('.curall');
  let body = '';
  if (view === 'y') body = wide('mine', `<p class="s m">Topics with something of yours on them. A card or case counts when it names the topic.</p><div class="lpcards">${mine.sort((a, b) => yourSum(b[1]) - yourSum(a[1]) || a[0].localeCompare(b[0])).map(([n, k]) => `<button data-a="mineopen" data-v="${esc(n)}"><b>${esc(n)}</b><small>${yourWhat(k)}</small></button>`).join('')}</div>`);
  else if (view === 's') { const p = one('#tpanel'); body = wide('sym', p ? p.innerHTML : ''); }
  else if (view === 'd') { const p = one('#tpanel'); body = wide('drugs', out(p && p.firstElementChild ? Object.assign(document.createElement('div'), { className: 'tall tdrugs', innerHTML: p.innerHTML }) : null)); }
  else if (view === 'b') {
    const l = [...D.querySelectorAll('.bgroup')], cur = l.find(g => g.dataset.bf === ui.lpBeyond) || l[0], intro = one('.beyond>p'); if (!cur) return html;
    body = panel(lpTwo(lpList('Groups', 'lpbeyond', l.map(g => ({ k: g.dataset.bf, t: g.dataset.bf, on: g === cur, html: `<span class="tct">${g.querySelectorAll('.tlist>button').length}</span>` }))), 'b' + cur.dataset.bf, `<h2>${esc(cur.dataset.bf)}</h2>${out(cur.querySelector('.tlist'))}<div class="lpintro">${out(intro)}</div>`), 'lpfill');
  } else {
    const l = [...D.querySelectorAll('.tarea')]; if (!l.length) return html; if (typeof shfLap === 'function') body = panel(shfLap(l), 'lpfill'); else { const has = (g) => !!g.querySelector('.tready'), cur = l.find(g => g.dataset.tarea === ui.lpArea) || l.find(has) || l[0], name = (g) => [...g.querySelector('.tah2').childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('').trim();
    const bs = [...cur.querySelectorAll('.tlist2>button')], rdy = bs.filter(b => b.classList.contains('tready')), rest = bs.filter(b => !b.classList.contains('tready')), own = rest.filter(b => b.querySelector('.tmk')), wip = rest.filter(b => !b.querySelector('.tmk')), row = (h, l2, cls, note = '') => l2.length ? `<h3>${h}${note ? ` <small>${note}</small>` : ''}</h3><div class="tlist2 ${cls}">${l2.map(out).join('')}</div>` : '';
    body = panel(lpTwo(lpList('Areas', 'lparea', l.map(g => ({ k: g.dataset.tarea, t: name(g), on: g === cur, dot: g.getAttribute('style'), html: out(g.querySelector('.tct')) }))), 'c' + cur.dataset.tarea, `<section class="tarea" data-tarea="${esc(cur.dataset.tarea)}"><h2>${esc(name(cur))}</h2>${row('Finished', rdy.filter(b => ncOn() && !b.classList.contains('tpart')), 'lpready')}${row('Ready to read', rdy.filter(b => !ncOn() || b.classList.contains('tpart')), 'lpready', ncOn() ? 'not complete yet' : '')}${row('Yours', own, 'lpready')}${row('Being written', wip, 'lprest', 'open one to add your own')}</section>`), 'lpfill'); }
  }
  const lic = [...D.children].filter(n => n.matches('p.s.m') && !n.id && !n.matches('.ccov,.tkey')).pop();
  return lpWrap('topics', head, `${typeof adLately === 'function' ? adLately() : ''}<div class="lptabs">${out(tabs)}</div>${body}`, view === 'c' ? [lic && lic.textContent, out(all)].filter(Boolean).join(' ') : '');
}

// ---------- Stats: where to start and every area on the left; what is open, or the chart and what was missed, on the right
const LP_RANGE = [['7', '7 days'], ['30', '30 days'], ['90', '3 months'], ['all', 'All time']];
const lpBack = (t, a = 'lpstat', v = '') => `<div class="lpbar"><h2>${esc(t)}</h2><button class="lpshut" data-a="${a}" data-v="${v}" aria-label="Close" title="Close">${lpIc('x')}</button></div>`;
function lpStats(usual) {
  const range = ui.sr || '30', cut = range === 'all' ? '' : new Date(Date.now() - (+range - 1) * 864e5).toISOString().slice(0, 10), hr = db.history.filter(x => x.d >= cut), right = hr.filter(x => x.ok).length, has = new Map(areaScores()), l = areas(), play = db.pages.Practice !== false && db.sections.Questions !== false;
  const scored = l.filter(a => has.has(a)).map(a => [a, has.get(a)]).sort((a, b) => a[1] - b[1]), none = l.filter(a => !has.has(a)), top = scored[0], T = document.createElement('template'); T.innerHTML = usual; const part = (s, w) => { const n = [...T.content.querySelectorAll(s)].find(x => !w || x.textContent.includes(w)); return n ? n.outerHTML : ''; };
  const head = lpHead('How it’s going', `<p>${db.pages.Practice !== false ? '<button class="tlink" data-a="go" data-v="Practice">‹ Practise</button> · ' : ''}${hr.length ? `${hr.length} question${hr.length === 1 ? '' : 's'}, ${Math.round(right / hr.length * 100)}% correct.` : db.history.length ? 'No questions in this time.' : 'Questions you do in Mess count by themselves.'}</p>`, addMenu());
  const add = ui.addOpen ? `<section class="lpbox" id="addres">${lpBack((ADD_MODES.find(m => m[0] === (ui.addMode || 'paste')) || [])[1] || '', 'addres')}${addBody()}</section>` : '', other = db.other.length ? part('section.card', 'Where should these go?') : '';
  const fix = typeof fixPattern === 'function' && fixPattern(), pat = fix ? `<p class="s fixpat"><b>Your commonest cause: ${esc(fix.label.toLowerCase())}</b> (${fix.k} of ${fix.of}). ${esc(fix.tip)}</p>` : '', why = pat ? `<section class="lpbox"><h2>What goes wrong</h2>${pat}</section>` : '';
  if (!db.history.length && !top && !ui.statArea) return lpWrap('stats', head, `<div class="lpcols"><div class="lpcol" data-keep="l">${NONE_YET()}</div><div class="lpcol" data-keep="r">${add}${other}${why}${ankiPanel()}</div></div>`);
  const bar = (a, v) => `<li><button data-a="statarea" data-v="${esc(a)}"${ui.statArea === a ? ' class="lparea on" aria-current="true"' : ' class="lparea"'}><span class="lpt" title="${esc(a)}">${esc(a)}</span><i aria-hidden="true"><b style="width:${Math.max(0, Math.min(100, v))}%"></b></i><em>${v}%</em></button></li>`;
  const left = `${top ? `<section class="lpbox lpstart"><div><small>Start here</small><h2>${esc(top[0])}</h2><small>${scored.length > 1 ? 'Your weakest area, ' : ''}${top[1]}%</small></div>${play ? `<button class="btn pri" data-a="qgo2" data-v="${esc(top[0])}">Practise</button>` : ''}</section>` : ''}<section class="lpbox lpareas"><h2>${scored.length ? 'Every area, weakest first' : 'No scores yet'}</h2><div class="lpscroll" data-keep="areas">${scored.length ? `<ul>${scored.map(([a, v]) => bar(a, v)).join('')}</ul>` : '<p class="s m">An area gets one after 5 questions in Practise. Or press + to add results.</p>'}${none.length ? `${scored.length ? `<button class="tlink s" data-a="lpnone" aria-expanded="${!!ui.lpNone}">${none.length} area${none.length === 1 ? '' : 's'} with no scores yet</button>` : ''}${ui.lpNone && scored.length ? `<ul class="lpnone">${none.map(a => `<li><button data-a="statarea" data-v="${esc(a)}"${ui.statArea === a ? ' class="lparea on" aria-current="true"' : ' class="lparea"'}>${esc(a)}</button></li>`).join('')}</ul>` : ''}` : ''}</div></section>`;
  const miss = db.missed, open = ui.statArea ? 'area' : ui.lpStat === 'missed' && miss.length ? 'missed' : ui.lpStat === 'anki' && ankiPanel() ? 'anki' : '', an = Object.entries(db.ankiStats || {}).filter(e => e[1].lapses).sort((a, b) => b[1].lapses - a[1].lapses)[0], go = (k, t) => `<button class="btn" data-a="lpstat" data-v="${k}" aria-label="${t}">See all</button>`;
  const chart = db.history.length ? `<section class="lpbox lpchart"><div class="lpbar"><h2>Questions over time</h2>${part('.skey')}</div><div class="lpseg" role="group" aria-label="Time period">${LP_RANGE.map(([k, t]) => `<button class="seg${range === k ? ' on' : ''}" aria-pressed="${range === k}" data-a="statrange" data-v="${k}">${t}</button>`).join('')}</div>${part('.statbars')}</section>` : '';
  const side = open === 'area' ? `<section class="lpbox dive">${lpBack(ui.statArea, 'statarea')}${areaRows(ui.statArea).replace('Log questions below', 'Log questions with +')}${play ? `<button class="btn pri" data-a="qgo2" data-v="${esc(ui.statArea)}">Practise ${esc(ui.statArea)}</button>` : ''}</section>`
    : open === 'missed' ? `<section class="lpbox">${lpBack('Recently missed')}${pat}${miss.map(m => `<p class="lpmiss">${esc(m)}</p>`).join('')}${play ? '<button class="btn pri" data-a="go" data-v="Practice">Practise</button>' : ''}</section>`
      : open === 'anki' ? `<section class="lpbox">${lpBack('Most forgotten in Anki')}${ankiPanel().replace(/<div class="row"[\s\S]*?<\/div>/, '')}<button class="btn" data-a="ankiopen">Update</button></section>`
        : `${chart}${miss.length ? `<section class="lpbox"><div class="lpbar"><h2>Recently missed</h2>${go('missed', 'See all you missed')}</div>${pat}${miss.slice(0, 3).map(m => `<p class="lpmiss lp1" title="${esc(m)}">${esc(m)}</p>`).join('')}</section>` : why}`;
  return lpWrap('stats', head, `<div class="lpcols"><div class="lpcol" data-keep="l">${left}${open === 'anki' ? '' : an ? `<section class="lpbox lpbar"><div><h2>Most forgotten in Anki</h2><small>${esc(an[0])}: forgot ${an[1].lapses} ${an[1].lapses === 1 ? 'time' : 'times'} in ${an[1].cards} card${an[1].cards === 1 ? '' : 's'}</small></div>${go('anki', 'See all you forget in Anki')}</section>` : ''}</div><div class="lpcol" data-keep="r${open}${esc(ui.statArea || '')}">${add}${other}${side}</div></div>`);
}

// ---------- Me: what can be set on the left, its controls on the right
const lpBits = (k, ...a) => { const b = pfBits()[k]; return typeof b === 'function' ? b(...a) : b; }, lpUnfold = (fn) => { const was = ui.pagesOpen; ui.pagesOpen = true; const h = fn(); ui.pagesOpen = was; return h.replace(/<details[^>]*><summary[\s\S]*?<\/summary>/, '<div>').replace('</details>', '</div>'); };
const LP_ME = {
  about: ['me', 'About you', () => '', () => pfCard()],
  pet: ['pet', 'Your buddy', () => petOn() ? petName() : 'Off', () => buddyRow()],
  look: ['look', 'Colours', () => db.theme === 'custom' ? 'Your own mix' : (THEMES[db.theme] || THEMES.clean).name, () => lookRow()],
  read: ['read', 'Reading and sound', () => { const k = rdKind(); return k === 'rec' ? 'Mess voice' : k === 'natural' ? 'Natural voice' : 'Device voice'; }, () => rdRow(), () => typeof rdRow === 'function'],
  ai: ['ai', 'AI', () => ui.sample || aiReady() ? 'On' : PROVIDERS[db.ai] ? 'Needs your key' : db.builtin && db.builtin.ok === false ? (db.ai === 'own' ? 'Your own AI' : 'Off') : 'Free AI on', () => lpBits('ai') + lpBits('course') + lpBits('inst')],
  write: ['pen', 'Case write-ups', () => db.layout.length + (db.layout.length === 1 ? ' section' : ' sections'), () => lpBits('write')],
  pages: ['pages', 'Pages', () => ['Practice', 'Gaps', 'Topics', 'Placement', 'Links', 'Tools'].filter(x => db.pages[x] !== false).length + 1 + ' on', () => lpUnfold(() => lpBits('pages')).replace(/<h2[^>]*>Your app<\/h2>/, '')],
  apps: ['link', 'Your apps', () => '', () => lpBits('apps'), () => !!ui.mcp],
  save: ['save', 'Backup', () => db.lastBackup ? new Date(db.lastBackup).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '', () => lpBits('save', '') + (typeof lockerRow === 'function' ? lockerRow() : '')],
  install: ['inst', 'Install Mess', () => installedApp() ? 'Installed' : '', () => profileInstall() + offlineLine(), () => !inClaude()],
  help: ['help', 'Help', () => '', () => lpBits('help')]
};
function lpMe() {
  const l = Object.keys(LP_ME).filter(k => !LP_ME[k][4] || LP_ME[k][4]()), k = l.includes(ui.meSec) ? ui.meSec : ui.aiOpen ? 'ai' : l[0], [, t, , body] = LP_ME[k], p = db.profile, who = [p.name, p.year, p.uni].map(x => (x || '').trim()).filter(Boolean).join(', ');
  const h = body().replace(new RegExp('<h2[^>]*>\\s*(' + t + '|Install)\\s*</h2>'), ''); // the pane's own heading already says it
  return lpWrap('me', lpHead('You', `<p>${esc(who || 'Set Mess up your way.')}</p>`), `${damagedRow()}${spaceRow()}${lpTwo(lpList('Settings', 'lpme', l.map(x => ({ k: x, t: LP_ME[x][1], on: x === k, ic: LP_ME[x][0], html: LP_ME[x][2]() ? `<em>${esc(String(LP_ME[x][2]()))}</em>` : '' }))).replace('</nav>', lpBits('tour') + '</nav>'), 'me' + k, `<h2 class="lph"${k === 'pet' ? ' id="buddyh"' : ''} tabindex="-1">${t}</h2>${h}`)}`);
}

// ---------- the pages, each around its usual function
{ const m = topics; topics = function () { const h = m(); return isPhone() || !h.startsWith('<div class="thead"><h1 style="margin:0">Learn') ? h : lpTopics(h); }; }
{ const m = gaps; gaps = function () { return isPhone() ? m() : lpStats(m()); }; }
{ const m = profile; profile = function () { return isPhone() ? m() : lpMe(); }; }
const lpAt = (a, v) => { const b = [...document.querySelectorAll('.lpg [data-a="' + a + '"]')].find(x => x.dataset.v === v); if (b) b.focus({ preventScroll: true }); return b; };
const lpPick = (key) => function (v) { ui[key] = v; ui.note = ''; render(); lpAt(this, v); };
Object.assign(act, {
  lparea: (v) => lpPick('lpArea').call('lparea', v), lpbeyond: (v) => lpPick('lpBeyond').call('lpbeyond', v), lpme: (v) => lpPick('meSec').call('lpme', v),
  lpnone: () => { ui.lpNone = !ui.lpNone; render(); lpAt('lpnone', undefined); },
  lpstat: (v) => { const was = ui.lpStat; ui.lpStat = v; ui.statArea = null; render(); if (v) { const x = document.querySelector('.lpg .lpshut'); if (x) x.focus({ preventScroll: true }); } else lpAt('lpstat', was); }
});
// What used to scroll to a part of a page now opens it.
for (const [a, key, pick, when] of [['aion', 'meSec', () => 'ai'], ['lookgo', 'meSec', () => 'look'], ['petme', 'meSec', () => 'pet'], ['sbx', 'meSec', () => 'ai', (v) => v === 'ai'], ['practiceback', 'lpBeyond', () => (PRACTICE.get(ui.ptopic) || {}).area]]) { const base = act[a]; if (base) act[a] = function (v) { if (!isPhone() && (!when || when(v))) ui[key] = pick(v); return base(v); }; }
{ const base = act.topicsarea; act.topicsarea = function (v) { ui.tareaOpen = null; const before = render; let r; if (!isPhone()) { r = base(v); const k = Object.keys(ui.tareaOpen || {}).pop(); if (k && k !== ui.lpArea) { ui.lpArea = k; before(); } } else r = base(v); return r; }; }
{ const base = act.statarea; act.statarea = function (v) { const was = ui.statArea; ui.lpStat = ''; if (v && !isPhone()) ui.addOpen = false; const r = base(v); if (!isPhone() && !v && was) lpAt('statarea', was); return r; }; }
{ const base = act.addpick; act.addpick = function (v) { if (!isPhone()) { ui.statArea = null; ui.lpStat = ''; } return base(v); }; } // one thing open at a time
// Up and down move through a list, as they do in the ones a computer has everywhere.
document.addEventListener('keydown', (e) => {
  const b = e.target.closest && e.target.closest('.lplist .lpi'); if (!b || !/^(Arrow(Up|Down)|Home|End)$/.test(e.key) || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault();
  const l = [...b.parentElement.querySelectorAll('.lpi')], i = l.indexOf(b), n = l[e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : Math.max(0, Math.min(l.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]; n.focus();
});
// A redraw keeps each side where it was, unless something else is open there now. The buddy sits at the end of the header, as on Home.
{ const draw = render; render = function () {
  const was = {}; for (const e of document.querySelectorAll('.lpg [data-keep]')) was[e.dataset.keep] = e.scrollTop; const r = draw.apply(this, arguments); if (typeof lsLay === 'function') lsLay(); if (typeof lqLay === 'function') lqLay(); if (typeof lcLay === 'function') { lcWrap(); lcLay(); } const lp = document.querySelector('#app .lpg'); document.body.classList.toggle('lppage', !!lp); if (!lp) return r; const wip = document.querySelector('#app .wipline'); if (wip) wip.remove(); // a story and Practice are laid out after the shell is drawn
  for (const e of lp.querySelectorAll('[data-keep]')) if (was[e.dataset.keep]) e.scrollTop = was[e.dataset.keep]; const on = lp.querySelector('.lplist .on'), box = on && on.parentElement; if (on && (on.offsetTop < box.scrollTop || on.offsetTop + on.offsetHeight > box.scrollTop + box.clientHeight)) box.scrollTop = on.offsetTop - box.clientHeight / 2;
  if (typeof lhDock === 'function') lhDock(); return r;
}; }
