// Mess · phonerest.js · Me, Stats, Topics, More, Games and Placement on a phone: the one thing you came for, then plain rows.
// Each row opens a sheet with the same controls a computer shows on the page. Nothing is removed. Sofia, 23 Dec 2026: "for a phone,
// everything needs to be simplified a little bit"; 24 Dec, on the mock: "the simpler phone screen miles better".
// Fetched by phLoad (phonehome.js) on a phone only. Each page's own function is wrapped: a wide screen, or a topic, a case or a form
// that is open, gets the usual page. Styles: js/phonerest.css. Brief: knowledge/claude/phone-simple.md (project files).
Object.assign(PH_IC, {
  dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>', star: '<path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5L12 16.600l-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>',
  pet: '<path d="M12 20s-7-4.4-7-9.600A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.400C19 15.6 12 20 12 20z"/>', look: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.500v17M12 8h7.400M12 12h8.500M12 16h7.4"/>',
  read: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', ai: '<path d="M12 4l1.8 5.200L19 11l-5.2 1.800L12 18l-1.8-5.200L5 11l5.2-1.800z"/>',
  pages: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  save: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>', install: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 7v7M9 11l3 3 3-3"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.500a2.5 2.5 0 1 1 3.6 2.200c-.8.4-1.1.9-1.1 1.800M12 16.600v.1"/>',
  door: '<path d="M4 21V8l8-5 8 5v13"/><path d="M10 21v-6h4v6"/>', calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7.500h7M8.5 12h.1M12 12h.1M15.5 12h.1M8.5 16h.1M12 16h.1M15.5 16h.1"/>',
  link: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.700L12 7"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.700L12 17"/>', mine: '<path d="M6 4h12v16l-6-4-6 4z"/>', bars: '<path d="M5 20v-7M12 20V5M19 20v-10"/>',
  none: '<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/>', beat: BEAT_IC, file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'
});
// ---------- the pieces
const phBuddy = () => ui.tour ? '' : !petOn() ? `<button class="phask phi" data-a="ask" aria-label="Ask">${phIc('help')}</button>` : `<button class="phask" data-a="ask" aria-label="${petAskLabel(ui.petTucked || ui.petAway)}">${petImg(db.pet.kind, ui.petTucked || ui.petAway ? 'sleep' : 'idle', 1)}</button>`;
const phOff = () => `<p class="phoff" id="phoff"${navigator.onLine === false ? '' : ' hidden'}><span class="wiptag wipoff">Offline</span> Your work is saved here; online AI and other sites need a signal.</p>`;
const PH_UP = '<button class="phback" data-a="go" data-v="Practice">‹ Practise</button>'; // How it's going, and Games, are inside Practise
const phSay = () => ui.phs ? '' : `<p class="phsay" id="note" role="status">${esc(ui.note)}</p>`; // with a sheet open the note is said there
const phBtn = (ic, label, a, v = '') => `<button class="phi" data-a="${a}" data-v="${v}" aria-label="${label}">${phIc(ic)}</button>`;
const phHead = (t, acts = '') => `${phOff()}<div class="pgh"><h1>${t}</h1>${acts}${t === 'You' ? '' : phBtn('tune', 'Make it yours', 'toolbox', 'yours')}</div>`;
const phLi = (ic, t, val, a, v = '') => `<li><button class="phr" data-a="${a}" data-v="${esc(String(v))}">${phIc(ic)}<span>${esc(t)}</span>${val || val === 0 ? `<em>${esc(String(val))}</em>` : ''}${phIc('go', 'phgoes')}</button></li>`;
const phRow = (ic, t, val, k) => phLi(ic, t, val, 'phs', k);
const phUl = (rows) => { const l = rows.filter(Boolean); return l.length ? `<ul class="phl">${l.join('')}</ul>` : ''; };

// ---------- Me
const PH_ME = {
  about: ['About you', () => pfCard().replace(/data-a="pfedit" data-v="(\w+)">Edit</g, (m, k) => `data-a="pfedit" data-v="${k}" aria-label="Edit ${k === 'curriculum' ? 'course' : k}">${phIc('fix')}<`)], pet: ['Your buddy', () => buddyRow()], look: ['Colours', () => lookRow()],
  read: ['Reading and sound', () => rdRow()], ai: ['AI', () => { const B = pfBits(); return B.ai() + B.course() + B.inst(); }], write: ['Case write-ups', () => pfBits().write()],
  pages: ['Pages', () => { const was = ui.pagesOpen; ui.pagesOpen = true; const h = pfBits().pages(); ui.pagesOpen = was; return h.replace(/<h2[^>]*>Your app<\/h2>/, '').replace(/<details[^>]*><summary[\s\S]*?<\/summary>/, '<div>').replace('</details>', '</div>'); }], apps: ['Your apps', () => pfBits().apps()],
  save: ['Backup', () => pfBits().save('').replace('to your computer', 'to your phone') + (typeof lockerRow === 'function' ? lockerRow() : '')], install: ['Install Mess', () => profileInstall() + offlineLine()], help: ['Help', () => pfBits().help()]
};
const phAi = () => ui.sample || aiReady() ? 'On' : PROVIDERS[db.ai] ? 'Needs your key' : db.builtin && db.builtin.ok === false ? (db.ai === 'own' ? 'Your own AI' : 'Off') : 'Free AI on';
function phMe() {
  const p = db.profile, nm = (p.name || '').trim(), kind = typeof rdKind === 'function' ? rdKind() : '';
  const saved = db.lastBackup ? new Date(db.lastBackup).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';
  return `${phHead('You')}${phSay()}${damagedRow()}${spaceRow()}
<button class="mewho mcard" data-a="phs" data-v="about"><i aria-hidden="true">${nm ? esc(nm[0].toUpperCase()) : '?'}</i><span><b>${esc(nm || 'About you')}</b><small>${esc([p.year, p.uni].filter(Boolean).join(' · ') || 'Your name, year and uni')}</small></span>${phIc('go', 'phgoes')}</button>
${phUl([phLi('tune', 'Make it yours', 'Colours, buddy, pages', 'toolbox', 'yours'), typeof rdRow === 'function' && phRow('read', 'Reading and sound', kind === 'rec' ? 'Mess voice' : kind === 'natural' ? 'Natural voice' : 'Device voice', 'read'), phRow('ai', 'AI', phAi(), 'ai'), ui.mcp && phRow('link', 'Your apps', '', 'apps'), phRow('save', 'Backup', saved && 'Saved ' + saved, 'save'), !inClaude() && phRow('install', 'Install Mess', installedApp() ? 'Installed' : '', 'install'), phLi('help', 'Help', '', 'toolbox', 'help')])}${pfBits().tour}`;
}

// ---------- Games
const PH_GAMES = { favs: ['Games on Home', () => gameFavPick('Starred games sit on Home for quick access.')] };
function phGames() {
  const H = hospCorr(), any = gameList().length;
  return `<div class="more gamespage">${phOff()}${PH_UP}<div class="pgh"><h1>Games</h1>${any ? phBtn('star', 'Games on Home', 'phs', 'favs') : ''}</div>${phSay()}
${any ? '' : '<div class="empty">No games are switched on. You can turn them back on in You.</div>'}${H ? `<section class="hosp" aria-label="The hospital"><h2>The hospital${H.total ? ` <small id="hospn">${H.done === H.total ? 'All fixed' : `${H.done} of ${H.total} fixed`}</small>` : ''}</h2>${H.doors}</section>` : ''}
${phUl([petOn() && phLi('beat', 'Beat runner', '', 'petgame', 'more')])}</div>`;
}

// ---------- Stats
const PH_RANGE = [['7', 'Last 7 days'], ['30', 'Last 30 days'], ['90', 'Last 3 months'], ['all', 'All time']];
const phScores = () => { const has = new Map(areaScores()), l = areas(); return { scored: l.filter(a => has.has(a)).map(a => [a, has.get(a)]).sort((a, b) => a[1] - b[1]), none: l.filter(a => !has.has(a)) }; };
const phPart = (sel, has) => { const t = document.createElement('template'); t.innerHTML = statsPage(); const n = [...t.content.querySelectorAll(sel)].find(x => !has || x.textContent.includes(has)); return n ? n.outerHTML : ''; }; // a block of the computer's page, as it is drawn there
const PH_STATS = {
  add: [() => ui.addOpen ? (ADD_MODES.find(m => m[0] === (ui.addMode || 'paste')) || [])[1] : 'Add results', () => ui.addOpen ? `<div id="addres">${addBody()}</div><p class="phsay" id="note" role="status">${esc(ui.note)}</p><button class="phback" data-a="phaddback">‹ Other ways to add</button>` : `<ul class="phl">${ADD_MODES.map(([k, l, d], i) => `<li><button class="phr" data-a="addpick" data-v="${k}">${phIc(['task', 'file', 'fix', 'cards'][i])}<span>${l}<small>${d}</small></span>${phIc('go', 'phgoes')}</button></li>`).join('')}</ul><p class="s m">Questions you do in Mess count by themselves.</p>`],
  range: ['Show', () => `<div class="phlens phrange" role="group" aria-label="Time period">${PH_RANGE.map(([k, l]) => `<button class="seg${(ui.sr || '30') === k ? ' on' : ''}" data-a="statrange" data-v="${k}" aria-pressed="${(ui.sr || '30') === k}">${l}</button>`).join('')}</div>`],
  area: [() => ui.statArea || '', () => ui.statArea ? `${areaRows(ui.statArea).replace('Log questions below', 'Log questions with +')}<button class="btn pri phwide" data-a="qgo2" data-v="${esc(ui.statArea)}">Practise ${esc(ui.statArea)}</button>` : ''],
  chart: ['Questions over time', () => phPart('.skey') + phPart('.statbars')],
  missed: ['Recently missed', () => { const f = typeof fixPattern === 'function' && fixPattern(); return `${f ? `<p class="s fixpat"><b>Your commonest cause: ${esc(f.label.toLowerCase())}</b> (${f.k} of ${f.of}). ${esc(f.tip)}</p>` : ''}${db.missed.map(m => `<p class="phmiss">${esc(m)}</p>`).join('')}<button class="btn pri phwide" data-a="go" data-v="Practice">Practise</button>`; }],
  anki: ['Most forgotten in Anki', () => ankiPanel()],
  none: ['No scores yet', () => `<ul class="phl">${phScores().none.map(a => `<li><button class="phr" data-a="statarea" data-v="${esc(a)}"><span>${esc(a)}</span>${phIc('go', 'phgoes')}</button></li>`).join('')}</ul>`]
};
function phStats() {
  const range = ui.sr || '30', cut = range === 'all' ? '' : new Date(Date.now() - (+range - 1) * 864e5).toISOString().slice(0, 10), hr = db.history.filter(x => x.d >= cut), right = hr.filter(x => x.ok).length;
  const { scored, none } = phScores(), top = scored[0], rest = scored.slice(1), all = ui.phStatAll, an = Object.entries(db.ankiStats || {}).filter(e => e[1].lapses).sort((a, b) => b[1].lapses - a[1].lapses)[0], play = db.pages.Practice !== false && db.sections.Questions !== false;
  const other = db.other.length ? phPart('section.card', 'Where should these go?') : '';
  return `${db.pages.Practice !== false ? PH_UP : ''}${phHead('How it’s going', phBtn('plus', 'Add results', 'phs', 'add'))}${phSay()}
${db.history.length ? `<p class="pgsub">${hr.length ? `${hr.length} question${hr.length === 1 ? '' : 's'}, ${Math.round(right / hr.length * 100)}% correct.` : 'No questions.'} <button class="tlink" data-a="phs" data-v="range">${PH_RANGE.find(r => r[0] === range)[1]}</button></p>` : top ? '' : '<p class="pgsub">Nothing here yet. Questions you do in Mess count by themselves.</p>'}${other}
${top ? `<section class="phmain phgo1 mcard" aria-label="Start with"><button class="phtop1" data-a="statarea" data-v="${esc(top[0])}"><span><b>${esc(top[0])}</b><small>${rest.length ? 'Your weakest area, ' : ''}${top[1]}%</small></span></button>${phPlay('qgo2', top[0], 'Practise ' + top[0])}</section>` : `<section class="phmain mcard" aria-label="Start"><div><span><b>${db.history.length ? 'No scores yet' : 'See your weak spots'}</b><small>${db.history.length ? 'An area gets one after 5 questions. Or add results from a question bank' : 'Do a few questions, or add results from a question bank'}</small></span></div>${play ? '<button class="btn pri" data-a="goto" data-v="Practice/Questions">Do some questions</button>' : '<button class="btn pri" data-a="phs" data-v="add">Add results</button>'}</section>`}
${rest.length ? `<div class="phh"><h2>Next weakest</h2></div><ul class="phl">${(all ? rest : rest.slice(0, 3)).map(([a, v]) => `<li><button class="pharea" data-a="statarea" data-v="${esc(a)}"><span>${esc(a)}</span><i aria-hidden="true"><b style="width:${Math.max(0, Math.min(100, v))}%"></b></i><em>${v}%</em></button></li>`).join('')}</ul>${rest.length > 3 ? `<button class="phmore" data-a="phstatall" aria-expanded="${!!all}">${all ? 'Show less ▴' : `Show ${rest.length - 3} more ▾`}</button>` : ''}` : ''}
<div class="phrest">${phUl([db.history.length && phRow('bars', 'Questions over time', '', 'chart'), db.missed.length && phRow('miss', 'Recently missed', db.missed.length, 'missed'), Object.keys(db.ankiStats || {}).length && phRow('cards', 'Most forgotten in Anki', an ? an[0] : '', 'anki'), scored.length && none.length && phRow('none', 'No scores yet', none.length + (none.length === 1 ? ' area' : ' areas'), 'none')])}</div>`;
}

// ---------- Topics: the list only; a topic, a form or a symptom page is the usual one. The lists under the search are the usual ones too.
const PH_TOPICS = {
  mine: ['Your topics', () => { const l = [...yourTopics().entries()].sort((a, b) => yourSum(b[1]) - yourSum(a[1]) || a[0].localeCompare(b[0])); return `<ul class="phl">${l.map(([n, k]) => `<li><button class="phr" data-a="mineopen" data-v="${esc(n)}"><span>${esc(n)} <small>${yourWhat(k)}</small></span>${phIc('go', 'phgoes')}</button></li>`).join('')}</ul><p class="s m">Topics with something of yours on them. A card or case counts when it names the topic.</p>`; }],
  more: ['More for topics', (html) => { const m = html.match(/<div class="ddmenu" role="menu">([\s\S]*?)<\/div><\/details>/); return m ? `<div class="phmenu">${m[1].replace(/ role="menuitem"/g, '')}</div>` : ''; }]
};
let PH_BASE = ''; // the usual page as last drawn, which the ⋯ sheet takes its menu from
function phTopics(html) {
  const at = html.search(/<div class="t(views|found)/); if (at < 0) return html; PH_BASE = html;
  const q = ui.tq || '', cur = typeof curNow === 'function' && curNow(), conds = cur ? 0 : [...TOPICS.values()].filter(t => t.kind === 'c' && !t.mine), v = cur && curTopics(cur), n = v ? v.wrote : conds.filter(t => topicReady(t.name)).length, dn = v ? v.ready : conds.filter(t => topicDone(t.name)).length, of = v ? v.st.all : conds.length, mine = q ? 0 : yourTopics().size;
  const end = html.indexOf('</div>', at) + 6, tabs = html.startsWith('<div class="tviews', at);
  return `${phHead('Learn', phBtn('plus', 'Add notes or cards', 'lecopen') + phBtn('dots', 'More for topics', 'phs', 'more'))}${phSay()}
<p class="pgsub">${wroteSay(dn, n, of) || `${n} of ${of} conditions written so far.`}</p>
${!q && typeof adLately === 'function' ? adLately() : ''}${tabs ? html.slice(at, end).replace('Beyond conditions <', 'Beyond<span class="phsr"> conditions</span> <') + phUl([mine && phRow('mine', 'Your topics', mine, 'mine')]) + html.slice(end) : html.slice(at)}`;
}

// ---------- Practice: what is up next, then a row for each way you have on, and the rest one tap away (ways.js). A way is the usual page with a way back.
const PH_PRAC = { ways: ['Ways to practise', () => waySheet()] };
for (const k in WAY_IC) PH_IC[k] = WAY_IC[k];
const phLead = () => typeof adLead === 'function' && !(ui.q.stage === 'session' && pool()[ui.q.i]) && !(ui.o.stage === 'live' && ui.o.st) && !examLive() ? adLead() : ''; // the way they use most takes the top, unless something is left part-way (adapt.js)
function phNext() {
  const q = ui.q, card = (small, t, s, a, v) => `<section class="phmain phgo1 mcard" aria-label="${small}"><div><span><small>${small}</small><b>${esc(t)}</b><small>${esc(s)}</small></span></div>${phPlay(a, v, small + ': ' + t)}</section>`;
  if (q.stage === 'session' && pool()[q.i]) return card('Carry on', 'Your questions', `${q.i + 1} of ${pool().length}`, 'sessgo', 'Questions'); if (ui.o.stage === 'live' && ui.o.st) return card('Carry on', 'Your OSCE station', ui.o.st.label || '', 'sessgo', 'OSCE');
  if (examLive()) return card('Carry on', 'Your timed paper', '', 'examback', '');
  { const k = phLead(), w = k && WAYS.find(w => w[0] === k), c = w && w[3](); if (w) return card('You usually start here', w[1], c ? c + (w[4] || '') : w[2], k === 'Games' ? 'go' : 'goto', k === 'Games' ? k : 'Practice/' + k).replace('</div><button', `</div>${adMk('order')}<button`); }
  if (!wayOn('Questions')) return ''; const s = buBuild('All', buMode()); if (!s.length) return '';
  const m = Math.max(1, Math.round(s.length * 1.2)); return card('Up next', `${s.length} question${s.length === 1 ? '' : 's'}`, `About ${m} minute${m === 1 ? '' : 's'}. ${buOnLine(s)}`, 'waynext', '');
}
function phPrac() {
  const off = wayOff(), lead = phLead(), ways = wayNow().filter(w => w[0] !== lead), how = db.pages.Gaps !== false ? phUl([phLi('bars', 'How it’s going', '', 'go', 'Gaps')]) : ''; // with many ways on it goes first, or it falls off the screen
  return `${phHead('Practise')}${phSay()}${phNext()}
${ways.length > 4 ? how : ''}${phUl(ways.map(([k, t, s, n, w]) => { const c = n(); return phLi(k, t, c ? c + (w || '') : '', k === 'Games' ? 'go' : 'goto', k === 'Games' ? k : 'Practice/' + k); }))}
${ways.length > 4 ? '' : how}${typeof adTucked === 'function' ? adTucked() : ''}
<button class="phr wayplus" data-a="phs" data-v="ways">${phIc(off ? 'ways' : 'waysset')}<span>${off ? 'More ways to practise' : 'Ways to practise'}</span><em>${off ? off + ' tucked away' : 'all on'}</em></button>`;
}
act.waynext = () => { ui.prHome = false; ui.mode = 'Questions'; act.qgo('All'); window.scrollTo(0, 0); };

// ---------- the pages, each around its usual function
const PH_SHEETS = { Practice: PH_PRAC, Profile: PH_ME, Games: PH_GAMES, Gaps: PH_STATS, Topics: PH_TOPICS };
const statsPage = gaps;
{ const m = practice; practice = function () {
  if (!isPhone()) return m(); if (ui.prHome) { PH_ON = 2; return phPrac(); } const h = m(), room = /^(On call|Pharmacy|Bedside)$/.test(ui.mode), asking = ui.mode === 'Questions' && ui.q.stage === 'session';
  return h.replace(/^<div class="panebar">[\s\S]*?<\/div>/, asking ? '' : `<div class="phprac"><button class="phback" data-a="go" data-v="${room ? 'Games' : 'Practice'}">‹ ${room ? 'Games' : 'Practise'}</button></div>`);
}; }
{ const m = profile; profile = function () { if (!isPhone()) return m(); PH_ON = 2; return phMe(); }; }
{ const m = games; games = function () { if (!isPhone()) return m(); PH_ON = 2; return phGames(); }; }
{ const m = gaps; gaps = function () { if (!isPhone()) return m(); PH_ON = 2; return phStats(); }; }
{ const m = topics; topics = function () { const h = m(); if (!isPhone() || !h.startsWith('<div class="thead"><h1 style="margin:0">Learn')) return h; PH_ON = 2; const t = phTopics(h); return typeof shfPhone === 'function' ? shfPhone(t) : t; }; }
// Placement: the strip goes, and the list has the page's name over it.
{ const m = placement; placement = function () { const h = m(); if (!isPhone()) return h; const one = db.cases.some(c => c.id === ui.curId); PH_ON = one ? 1 : 2; return (one ? phOff() : phHead('Placement')) + h; }; }
// ---------- the sheet. It is drawn with the page (flow.js, shell), so every control in it works and redraws as it does on a computer.
// ui.phs: { p: the page it belongs to, k: which one }.
const phTidy = (t, h) => h.replace(new RegExp('<h2[^>]*>\\s*' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*</h2>'), ''); // the sheet's own bar already says it
function phSheets() {
  const s = ui.phs, d = s && s.p === ui.page && PH_ON === 2 && (PH_SHEETS[s.p] || {})[s.k]; if (!d) { ui.phs = null; return ''; }
  const t = typeof d[0] === 'function' ? d[0]() : d[0], body = phTidy(t, d[1](PH_BASE)); if (!t || !body) { ui.phs = null; return ''; }
  return `<div class="overlay" id="phs"><div class="mbox phsheet phs-${s.k}" role="dialog" aria-modal="true" aria-labelledby="phsh2"><div class="ihead"><h2 id="phsh2" tabindex="-1">${esc(t)}</h2><button class="ib" data-a="phsclose" aria-label="Close">×</button></div>${/id="note"/.test(body) ? '' : `<p class="phsay" id="note" role="status">${esc(ui.note)}</p>`}${body}</div></div>`;
}
const phsShut = () => { const s = ui.phs; ui.phs = null; if (s && s.k === 'add') ui.addOpen = false; if (s && s.k === 'area') ui.statArea = null; ui.note = ''; return s; };
Object.assign(act, {
  phs: (k) => { ui.note = ''; if (k === 'add') ui.addOpen = false; ui.phs = { p: ui.page, k }; render(); },
  phsclose: () => { const from = PHS_FROM; phsShut(); render(); const b = from && [...document.querySelectorAll('#app [data-a]')].find(x => x.dataset.a === from[0] && (x.dataset.v || '') === from[1]); if (b) b.focus({ preventScroll: true }); },
  phaddback: () => { ui.addOpen = false; ui.note = ''; render(); },
  phstatall: () => { ui.phStatAll = !ui.phStatAll; render(); const b = document.querySelector('[data-a="phstatall"]'); if (b) b.focus({ preventScroll: true }); }
});
// What used to open or scroll to a part of a page opens its sheet.
for (const [a, page, k, when] of [['aion', 'Profile', 'ai'], ['lookgo', 'Profile', 'look'], ['petme', 'Profile', 'pet'], ['sbx', 'Profile', 'ai', (v) => v === 'ai'], ['addpick', 'Gaps', 'add'], ['ankiopen', 'Gaps', 'add'], ['statarea', 'Gaps', 'area', (v) => !!v]]) {
  const base = act[a]; if (base) act[a] = function (v) { if (!when || when(v)) phOpen(page, k); return base(v); };
}
// These leave for somewhere else, or are a pick with nothing more to do, so the sheet goes with them.
const PHS_GO = ['go', 'goto', 'winopen', 'statrange', 'lecopen', 'packopen', 'tnew', 'topicopen', 'mineopen', 'qgo2', 'tourstart', 'seeintro', 'startsetup', 'aiback', 'sampleon'];
let PHS_FROM = null;
document.addEventListener('click', (e) => {
  const s = document.getElementById('phs'), b = e.target.closest('[data-a]');
  if (!s) { PHS_FROM = b ? [b.dataset.a, b.dataset.v || ''] : null; return; }
  if (e.target === s) { e.stopPropagation(); act.phsclose(); return; }
  if (!b || !s.contains(b) || !PHS_GO.includes(b.dataset.a)) return;
  phsShut(); setTimeout(() => { if (!ui.phs && document.getElementById('phs')) render(); }, 0);
}, true);
// A fold opened near the bottom of a sheet comes into view.
document.addEventListener('click', (e) => { const m = e.target.closest('#phs summary'), d = m && m.parentElement; if (d && !d.open) setTimeout(() => { if (d.open) d.scrollIntoView({ block: d.offsetHeight > innerHeight * .6 ? 'start' : 'end' }); }, 0); });
// A redraw keeps the sheet where it was: how far down, which folds are open, and the control you were on.
{ const draw = render; render = function () {
  const s0 = document.getElementById('phs'), key = ui.phs && ui.phs.p + ui.phs.k, box = s0 && s0.firstElementChild, a = document.activeElement, on = s0 && s0.contains(a) && a.dataset.a ? [a.dataset.a, a.dataset.v || ''] : null, top = box ? box.scrollTop : 0, folds = box ? [...box.querySelectorAll('details')].map(d => d.className + d.open) : [], same = s0 && s0.dataset.k === key;
  const r = draw.apply(this, arguments), s1 = document.getElementById('phs'); document.documentElement.classList.toggle('phslock', !!s1); if (!s1) return r;
  s1.dataset.k = ui.phs.p + ui.phs.k; const b1 = s1.firstElementChild;
  if (!same || s1.dataset.k !== key) { if (s1.contains(document.activeElement) && document.activeElement.matches('input,textarea')) return r; b1.querySelector('#phsh2').focus({ preventScroll: true }); return r; }
  const d1 = [...b1.querySelectorAll('details')]; if (d1.length === folds.length) d1.forEach((d, i) => { if (folds[i] === d.className + 'true') d.open = true; else if (folds[i] === d.className + 'false') d.open = false; });
  b1.scrollTop = top; if (document.activeElement === document.body || !document.activeElement) { const f = on && [...b1.querySelectorAll('[data-a]')].find(x => x.dataset.a === on[0] && (x.dataset.v || '') === on[1]); (f || b1.querySelector('#phsh2')).focus({ preventScroll: true }); }
  return r;
}; }
document.addEventListener('keydown', (e) => {
  const s = document.getElementById('phs'); if (!s || document.querySelector('body > .overlay')) return; // something opened over it has the keys
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); act.phsclose(); return; }
  if (e.key !== 'Tab') return; const l = [...s.querySelectorAll('button,input,textarea,select,summary,a[href]')].filter(x => x.offsetParent && !x.disabled), i = l.indexOf(document.activeElement);
  if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);
