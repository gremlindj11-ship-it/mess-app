// Mess · yours.js · The student's own things on top of every topic page (29 Dec 2026): lectures and notes, what they logged on placement, what they
// got wrong, and their cards. Sofia, 28 Dec: "it's a hub main point can't compete on content". Until now all of it sat under the whole story.
// It only reads what is already saved. Up to four tiles, each only when there is something in it; one opens in place.
// It works out for itself how much room to take (Sofia, 29 Dec: "make these choices intelligent so student thinks less if they use .. more show first but
// always j a tap away"): nothing of theirs, or never opened, and it is one slim row above the story; what they open most comes first. All it keeps is
// four counts and how many topics have gone by since (db.yoUse), on this device.
// A topic Mess hasn't written has no tiles: everything of theirs is laid out in full, so the page is theirs. 
// On a wide screen the box is a column of its own beside the story (lsLay, home/lpstory.js). A step they got something wrong in says so and leads back here.
// Loaded just after Mess opens with yours.css (boot.js); topicPage (topics.js) copes without it. Tests: tests/yours.test.js.
const YO_WIDE = 1240, YO_FEW = 5; // the width a story, its list and this column need · rows before "Show all"
const YO_IC = Object.fromEntries(Object.entries({ lec: '<path d="M4 5h16v11H4zM12 16v4M8 20h8M8 9h8M8 12h5"/>', pat: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.6-4 3.3-6 7-6s6.400 2 7 6"/>', miss: '<circle cx="12" cy="12" r="8.500"/><path d="m9 9 6 6M15 9l-6 6"/>', card: '<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v11"/>', add: '<path d="M12 5v14M5 12h14"/>', go: '<path d="m9 5 7 7-7 7"/>', play: '<path d="M8 5v14l11-7z" fill="currentColor"/>' })
  .map(([k, p]) => [k, `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`]));
const yoS = (x) => typeof x === 'string' ? x : '', yoL = (x) => Array.isArray(x) ? x : [];
// Everything of theirs on one topic. Read defensively: it may come from an old or altered backup.
function yoOf(n, cases = casesFor(n), cards = cardsFor(n)) {
  const t = TOPICS.get(n), heads = t && t.kind === 'd' ? TEACH_D : TEACH_C, m = (db.myNotes || {})[n];
  const lecs = yoL(db.lectures).filter(l => l && yoS(l.title) && yoL(l.topics).includes(n));
  const notes = m && typeof m === 'object' ? Object.keys(m).filter(k => Array.isArray(m[k]) && m[k].length && heads[+k]).map(k => [heads[+k][0], m[k].filter(x => yoS(x))]) : [];
  const steps = typeof storyGet === 'function' && storyHas(n) && storyOn(n) ? storySteps(storyGet(n)) : [], at = new Map();
  if (typeof STORY === 'object' && STORY[n]) steps.forEach((_, k) => stepWrong(n, k).forEach(x => { if (!at.has(x.id)) at.set(x.id, k); }));
  const own = itemsOf(n), miss = [...own.qs, ...own.cards].map(x => ({ id: x.id, q: x.type === 'q', t: x.type === 'q' ? x.task || x.stem : x.front, l: itemLast(n, x.id), k: at.has(x.id) ? at.get(x.id) : -1 })).filter(x => x.l && !x.l.ok).sort((a, b) => a.l.d < b.l.d ? 1 : a.l.d > b.l.d ? -1 : a.k - b.k);
  const past = yoL(db.history).filter(h => h && h.src === 'paste' && !h.ok && yoL(h.ts).includes(n)).map(h => yoS(h.d)).sort().reverse(); // questions from another bank they logged as wrong
  return { n, lecs, notes, lines: notes.reduce((a, x) => a + x[1].length, 0), cases: cases.slice().sort((a, b) => yoS(a.on) < yoS(b.on) ? 1 : -1), looks: lookAny() ? lookEnd(n) : '', miss, past, cards, due: cards.filter(cardIsDue).length };
}
const yoKind = (c) => ({ skill: 'Skill', went: 'Went to', assess: 'Assessment', reflect: 'Reflection', note: 'Note' })[c.kind] || ''; // what a log counts as, when it isn't a patient (KINDS, logs.js, which comes in later)
// The tiles: [name, number, word]. Nothing in it, no tile.
const yoTiles = (y) => [
  y.lecs.length ? ['lec', y.lecs.length, y.lecs.length === 1 ? 'lecture' : 'lectures'] : ['lec', y.lines, y.lines === 1 ? 'note' : 'notes'],
  y.cases.length ? ['pat', y.cases.length, (y.cases.every(c => !yoKind(c)) ? 'patient' : 'log') + (y.cases.length === 1 ? '' : 's')] : ['pat', y.looks ? 1 : 0, 'looked up'],
  ['miss', y.miss.length + y.past.length, 'missed'], y.due ? ['card', y.due, y.due === 1 ? 'card due' : 'cards due'] : ['card', y.cards.length, y.cards.length === 1 ? 'card' : 'cards']
].filter(x => x[1]);
const YO_HEAD = { lec: 'From lectures', pat: 'From placement', miss: 'What you got wrong', card: 'Your cards' };
const yoRow = (ic, b, s, a, v, end = 'go') => a ? `<button class="yorow" data-a="${a}" data-v="${esc(v)}">${ic ? YO_IC[ic] : ''}<span><b>${b}</b>${s ? `<small>${s}</small>` : ''}</span><i class="yo${end}">${YO_IC[end]}</i></button>` : `<div class="yorow">${ic ? YO_IC[ic] : ''}<span><b>${b}</b>${s ? `<small>${s}</small>` : ''}</span></div>`;
const yoFew = (k, l, f) => { const all = ui.yoAll === k, s = all ? l : l.slice(0, YO_FEW); return s.map(f).join('') + (l.length > YO_FEW ? `<button class="tlink yoall" data-a="yoall" data-v="${k}">${all ? 'Show fewer' : 'Show all ' + l.length}</button>` : ''); };
const yoCut = (t, k = 110) => { t = yoS(t).trim(); return esc(t.length > k ? t.slice(0, k).replace(/\s+\S*$/, '') + '…' : t); };
const yoAI = (n) => aiCan() ? IB('tcardsai', '', ui.tbusy === 'c' ? 'Writing...' : 'Have the AI write 5 ' + (tNotesText(n, TOPICS.get(n)) ? 'from your notes' : 'on this topic'), SPARK, ui.tbusy === 'c' ? 'on' : '') : '';
const yoIn = {
  lec: (y, full) => y.lecs.map(l => yoRow('lec', esc(l.title), [yoS(l.date), yoS(l.summary)].filter(Boolean).map(esc).join('. '))).join('') + (full ? '' : y.notes.length ? `<div class="yonotes">${y.notes.map(([h, l]) => `<h3>${esc(h)}</h3><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</div>` : y.lecs.length ? '<p class="s m">No notes from it here. Its cards are with your cards.</p>' : ''),
  pat: (y) => yoFew('pat', y.cases, c => yoRow('pat', yoCut(c.title), [lookDay(c.on), yoKind(c)].filter(Boolean).join(' · '), 'caseopen', c.id)) + (y.looks ? `<div class="yolook">${y.looks}</div>` : ''),
  miss: (y) => { const qs = y.miss.filter(x => x.q).length, a = areaOf(y.n), s = y.past.length && yoL(db.scores).find(x => Array.isArray(x) && x[0] === a);
    return yoFew('miss', y.miss, x => yoRow('miss', yoCut(x.t), [x.k < 0 ? '' : 'Step ' + (x.k + 1), lookDay(x.l.d)].filter(Boolean).join(' · '), x.k < 0 ? '' : 'storyjump', x.k)) + (y.past.length ? yoRow('miss', `${y.past.length} from another question bank`, [lookDay(y.past[0]), s ? `${esc(a)} is at ${Math.round(+s[1]) || 0}%` : ''].filter(Boolean).join('. '), 'goto', 'Gaps') : '')
      + (qs ? `<button class="btn yotry" data-a="yotry">Try ${qs === 1 ? 'it' : 'the ' + qs} again</button>` : ''); },
  card: (y) => { const n = y.n;
    return yoRow('card', y.due ? `${y.due} due today` : `${plural(y.cards.length, 'card', 'cards')}`, y.due ? (y.due < y.cards.length ? `${y.cards.length} in all` : '') : 'None due today', 'topiccards', n, 'play')
      + `<div class="yocards">${yoFew('card', y.cards, c => `<button class="lp" data-a="tcardedit" data-v="${esc(c.id)}">${yoCut(c.f, 80)}${aiUnchecked(c) ? ' <span class="aiflag sm">AI · not checked</span>' : ''}</button>`)}</div>`
      + `<div class="row yoacts"><button class="btn sm" data-a="tcardnew">+ Card</button>${yoAI(n)}${y.cards.some(c => !c.from) ? '<button class="tlink s" data-a="topicanki">Send to Anki</button>' : ''}</div>`; }
};
const yoAdd = (y, full) => `<div class="yoadd">${full ? '' : `<button data-a="lecopen">${YO_IC.lec}Lecture</button>`}<button data-a="yolog">${YO_IC.pat}Patient</button>${full === 2 ? '' : `<button data-a="tcardnew">${YO_IC.card}Card</button>`}${y.cards.length || !aiCan() ? '' : `<span>${yoAI(y.n)}</span>`}</div>`;
// A new or changed card is typed here, beside the cards, instead of under the story.
let yoDraw = false;
{ const base = topicAdd; topicAdd = function (n) { return !yoDraw && ui.tform && ui.tform.k === 'card' && ui.page === 'Topics' && TOPICS.has(n) ? '' : base(n); }; }
const yoForm = (n) => { if (!ui.tform || ui.tform.k !== 'card') return ''; yoDraw = true; try { return topicAdd(n); } finally { yoDraw = false; } };
const yoCol = (n) => !isPhone() && innerWidth >= YO_WIDE && typeof lsOn === 'function' && lsOn() && storyHas(n) && storyOn(n); // a column of its own
// How they use it. Decided once when a topic is opened and kept until they leave it, so nothing moves under a finger.
const YO_SKIP = 8, YO_LEAD = 3; // topics in a row without opening it before it shrinks · opens before a tile takes the lead
const yoUse = () => { const u = db.yoUse && typeof db.yoUse === 'object' ? db.yoUse : {}, n = (x) => Number.isInteger(x) && x > 0 ? Math.min(x, 99) : 0; return { lec: n(u.lec), pat: n(u.pat), miss: n(u.miss), card: n(u.card), skip: n(u.skip) }; };
let yoV = null; // this visit: { n, small, lead, told }
const yoVisit = (n) => { if (yoV && yoV.n === n) return yoV; const u = yoUse(), l = ['lec', 'pat', 'miss', 'card'].sort((a, b) => u[b] - u[a]); return yoV = { n, small: u.skip >= YO_SKIP, lead: u[l[0]] >= YO_LEAD && u[l[0]] >= u[l[1]] + 2 ? l[0] : '' }; };
const yoUsed = (k) => { const u = yoUse(); if (k in u && k !== 'skip') { u[k]++; if (u[k] > 60) for (const x of ['lec', 'pat', 'miss', 'card']) u[x] = u[x] >> 1; } u.skip = 0; db.yoUse = u; if (yoV) { yoV.small = false; yoV.told = true; } save(); };
const yoAt = (n) => ui.yo && ui.yo.n === n ? ui.yo.o : null;
function yoBox(t, cases, cards, notes) {
  const n = t.name; let y; try { y = yoOf(n, cases, cards); } catch (e) { console.warn('yours', e); return notes || ''; }
  const v = yoVisit(n), l = yoTiles(y), has = l.map(x => x[0]), sec = (k, h) => `<section class="yosec"><h2>${YO_IC[k]}${YO_HEAD[k]}</h2>${h}</section>`;
  if (notes) return `<div class="yours yofull" id="yours">${notes}${y.lecs.length ? sec('lec', yoIn.lec(y, true)) : ''}${has.filter(k => k !== 'lec').map(k => sec(k, yoIn[k](y))).join('')}${ui.tform && ui.tform.k === 'card' ? yoForm(n) : yoAdd(y, has.includes('card') ? 2 : 1)}</div>`;
  let o = yoAt(n); const slim = (what, a, on) => `<button class="yoslim" data-a="${a}" data-v="${a === 'yotile' ? 'add' : ''}" aria-expanded="${on}"><b>Yours</b><span>${what}</span>${YO_IC[a === 'yotile' ? 'add' : 'go']}</button>`;
  if (!l.length) return `<section class="yours yonone" id="yours" aria-label="Yours">${slim('Add a lecture, patient or card', 'yotile', o === 'add')}${o === 'add' ? yoAdd(y) : ''}${yoForm(n)}</section>`;
  const col = yoCol(n); if (v.small && !col && !o && !ui.tform) return `<section class="yours yonone" id="yours" data-on="1" aria-label="Yours">${slim(l.map(([, c, w]) => c + ' ' + w).join(', '), 'yogrow', false)}</section>`;
  if (has.includes(v.lead)) l.sort((a, b) => (b[0] === v.lead) - (a[0] === v.lead));
  if (o === null) o = col ? [v.lead, 'miss', 'pat', 'lec', 'card'].find(k => has.includes(k)) : ''; if (o !== 'add' && !has.includes(o)) o = '';
  return `<section class="yours" id="yours" data-on="1" aria-labelledby="yo-h"><div class="yohead"><h2 id="yo-h">Yours</h2><button class="ib" data-a="yotile" data-v="add" aria-expanded="${o === 'add'}" aria-label="Add something of yours" title="Add something of yours">${YO_IC.add}</button></div>${o === 'add' ? yoAdd(y) : ''}
    <div class="yotiles">${l.map(([k, c, w]) => `<button class="yotile" data-a="yotile" data-v="${k}" aria-expanded="${o === k}">${YO_IC[k]}<b>${c}</b><span>${w}</span></button>`).join('')}</div>${o && o !== 'add' ? `<div class="yoopen">${yoIn[o](y)}</div>` : ''}${yoForm(n)}</section>`;
}
// A redraw keeps the story where it was (boot.js), so a list opening above it would push the tile just pressed off the screen: hold this box instead.
const yoHold = () => { const y = () => { const e = document.getElementById('yours'); return e ? e.getBoundingClientRect().top : 0; }, was = y(); render(); const d = y() - was; if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: 'instant' }); };
const yoShow = (o, top) => { ui.yo = { n: ui.topic, o }; ui.yoAll = null; yoHold(); const b = document.querySelector(`#yours [data-a="yotile"][data-v="${o || 'add'}"]`); if (!b) return; if (top) document.getElementById('yours').scrollIntoView({ block: 'start' }); try { b.focus({ preventScroll: true }); } catch (e) { } };
// On the step itself, so a miss is seen where it matters. Counted when the topic is opened and kept until it is left: a mark arriving above the
// question just answered would push it down the page.
let yoMk = null;
{ const g = act.topicopen; act.topicopen = function (v) { yoMk = yoV = ui.yo = null; return g(v); }; }
function yoMarks() {
  const n = ui.topic; if (ui.page !== 'Topics' || !n || !TOPICS.has(n) || typeof STORY !== 'object' || !STORY[n]) { yoMk = null; return; } if (!yoMk || yoMk.n !== n) yoMk = { n, c: sideSteps(n).map((_, k) => stepWrong(n, k).length) };
  document.querySelectorAll('.story .sstep').forEach((e) => { const old = e.querySelector('.yomark'), k = +e.id.slice(5), c = yoMk.c[k]; if (old) old.remove(); const h = c && e.querySelector('h2'); if (h) h.insertAdjacentHTML('afterend', `<button class="yomark" data-a="yomiss">${YO_IC.miss}You missed ${c === 1 ? 'one' : c} here</button>`); });
}
{ const base = render; render = function () { const r = base.apply(this, arguments); try { yoMarks(); if (yoV && !yoV.told && ui.page === 'Topics' && ui.topic === yoV.n && document.querySelector('#yours[data-on]')) { yoV.told = true; const u = yoUse(); u.skip++; db.yoUse = u; save(); } } catch (e) { } return r; }; }
Object.assign(act, {
  yotile: (v) => { const b = document.querySelector(`#yours [data-a="yotile"][data-v="${v}"]`), on = b && b.getAttribute('aria-expanded') === 'true'; if (!on) yoUsed(v); yoShow(on ? '' : v); const f = document.querySelector(`#yours [data-a="yotile"][data-v="${v}"]`); if (f) f.focus({ preventScroll: true }); },
  yoall: (v) => { ui.yoAll = ui.yoAll === v ? null : v; yoHold(); const b = document.querySelector(`#yours [data-a="yoall"][data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); },
  yogrow: () => { yoUsed(''); yoShow(''); const b = document.querySelector('#yours .yotile'); if (b) b.focus({ preventScroll: true }); }, // the slim row, back to the tiles
  yomiss: () => { yoUsed('miss'); yoShow('miss', true); },
  yotry: () => { const n = ui.topic, ids = new Set(yoOf(n).miss.filter(x => x.q).map(x => x.id)); missedStart(qsFor(n).filter(q => q.item && ids.has(q.item.id))); },
  // The placement box, started with the topic's name so the log comes back to this page. A log they had half typed is left as it is.
  yolog: async () => { const n = ui.topic; ui.curId = null; go('Placement'); logLoad(); try { await LOG_LOAD; } catch (e) { } if (!logsOn() || ui.page !== 'Placement') return; if (!LOGD.t.trim()) { LOGD = { ...LOG0(), t: n + ': ' }; logKeep(); render(); } const b = document.getElementById('logt'); if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); b.setSelectionRange(b.value.length, b.value.length); } }
});
// "Your topics" and search go to the student's own things: they are here now.
{ const base = act.mineopen; act.mineopen = function (v) { const k = TOPICS.has(v) && yourTopics().get(v) || {}, o = k.cases ? 'pat' : k.cards ? 'card' : ''; base(v); if (!o || !TOPICS.has(v)) return; ui.yo = { n: v, o }; render(); const e = document.getElementById('yours'), h = e && (e.querySelector(`[data-a="yotile"][data-v="${o}"]`) || e.querySelector('h2')); if (!h) return; if (h.matches('h2')) h.tabIndex = -1; e.scrollIntoView({ block: isPhone() ? 'start' : 'nearest' }); h.focus({ preventScroll: true }); ui.noPlace = { n: v, y: scrollY, phone: isPhone() }; }; }
matchMedia(`(min-width:${YO_WIDE}px)`).addEventListener('change', () => { if (ui.page === 'Topics' && ui.topic && !/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) render(); });
