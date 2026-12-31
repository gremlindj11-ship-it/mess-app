// Mess · stay.js · Keeps your place: right or wrong said to a screen reader, the keyboard's spot after a redraw, the way past
// the menus, and a question set that a reload brings back. Found by the made-up testers, 30 Dec 2026. Tests: tests/stay.test.js.

// ---------- right or wrong, in words
// Colour and a tick say it to everyone else. The options carry it too, and the answer is spoken first, before the explanation.
const optSay = (o, i, a, pick) => pick === null || pick === undefined ? '' : ` aria-disabled="true"${i === a || i === pick ? ` aria-label="${esc('ABCDE'[i] + '. ' + o + (i === a ? i === pick ? '. Your answer, and it’s right' : '. The right answer' : '. Your answer, not right'))}"` : ''}`;
const ansSay = (id, a, pick, opts) => `<p class="vh" id="${id}" tabindex="-1">${pick === a ? 'Right.' : `Not quite. The answer is ${'ABCDE'[a]}. ${esc(opts[a])}.`}</p>`;
// The reason for the right answer says what it is, and which letter, so a long list of options needs no scrolling back (Sofia, 30 Dec).
const whyOk = (a, why) => String(why || '').trim() ? `<b class="whyok">Why ${'ABCDE'[a] ? 'ABCDE'[a] + ' is' : 'it’s'} right:</b> ` : '';
const sayTo = (id) => { const e = document.getElementById(id); if (e) e.focus({ preventScroll: true }); };

// What changed, for a press that changes the page away from the button (a story part, a subject, a card added). One box that is always on
// the page: a new box that arrives with its words already in it is often not read out.
let SAY_T; const sayNow = (t) => { let e = document.getElementById('saynow'); if (!e) { e = document.createElement('p'); e.id = 'saynow'; e.className = 'vh'; e.setAttribute('role', 'status'); document.body.append(e); } e.textContent = ''; clearTimeout(SAY_T); SAY_T = setTimeout(() => { e.textContent = t; }, 60); };
sayNow('');

// ---------- the keyboard keeps its spot
// Every redraw replaces the page, so the button just pressed is gone and focus fell to the very top. Only for someone using keys or a
// screen reader (a press with no pointer behind it): a finger or a mouse never sees a ring appear.
let KEYED = false;
addEventListener('keydown', () => { KEYED = true; }, true);
addEventListener('pointerdown', () => { KEYED = false; }, true);
addEventListener('click', (e) => { if (e.isTrusted && e.detail === 0) KEYED = true; }, true);
const stayAt = () => [ui.page, ui.topic || '', ui.ptopic || '', ui.page === 'Practice' ? ui.mode + ui.q.stage + !!ui.prHome : ''].join('|');
let stayWas = '';
const stayHead = (same) => { const m = document.querySelector('#app main'); if (!m) return null; for (const s of same ? ['.fb', '.buback', '.flash .ff', '.bufront', 'h1', 'h2'] : ['h1', '.bufront', 'h2']) { const e = [...m.querySelectorAll(s)].find(x => x.getClientRects().length); if (e) return e; } return m; };
const stayOn = (e) => { if (!e) return; if (!e.matches('button,a[href],input,select,textarea,summary,[tabindex]')) e.tabIndex = -1; e.focus({ preventScroll: true }); };
const stayDraw = (draw) => function () { // boot.js wraps the finished render in this
  const a = document.activeElement, mine = !!(a && a !== document.body && a.closest && a.closest('#app') && !a.closest('.panel') && !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)), id = mine ? a.id : '', da = mine ? a.dataset.a || '' : '', dv = mine ? a.dataset.v || '' : '', was = stayWas;
  const r = draw.apply(this, arguments); stayWas = stayAt(); setKeep();
  const now = document.activeElement; if (!mine || (now && now !== document.body) || document.querySelector('.overlay,[aria-modal="true"]')) return r;
  const same = was === stayWas, by = id && document.getElementById(id); if (same && by && (KEYED || by.classList.contains('vh'))) { stayOn(by); return r; }
  if (!KEYED) return r;
  const it = same && da ? [...document.querySelectorAll('#app [data-a]')].find(x => x.dataset.a === da && (x.dataset.v || '') === dv && !x.disabled && x.getClientRects().length) : null;
  stayOn(it || stayHead(same)); return r;
};
Object.assign(act, { skipm: () => { const e = stayHead(false); stayOn(e); if (e) e.scrollIntoView({ block: 'nearest' }); } });
// Space turns the card on the Flashcards page too, and 1 to 4 say how it went (cardrun.js has the same keys for the cards on their own).
document.addEventListener('keydown', (e) => {
  if (ui.run || ui.page !== 'Practice' || ui.mode !== 'Flashcards' || ui.askOpen || e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('.overlay')) return;
  if (!document.querySelector('main .flash') || e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
  const turn = !ui.flip && e.key === ' ' && !e.target.closest('button,a,summary'), rate = ui.flip && /^[1-4]$/.test(e.key); if (!turn && !rate) return;
  e.preventDefault(); if (turn) act.cardflip(); else act.cardgrade(e.key); stayOn(stayHead(true));
});

// ---------- a question set survives a reload
// Kept in this tab only (sessionStorage), like an On call shift. Questions are kept by topic and id, so the words always come from the
// checked bank; one that is no longer there and the set is let go. Every answer is already saved in db the moment it is given.
const SET_AT = 'mess-qset'; let setSig = '';
function setKeep() {
  const q = ui.q; try {
    if (q.stage !== 'session') { if (setSig) { setSig = ''; sessionStorage.removeItem(SET_AT); } return; }
    const sig = [KEY, q.topic, q.kind, q.warm, q.i, q.pick, q.score, q.flip, (q.only || []).length, (q.extra || []).length, Object.keys(q.order || {}).length].join('|'); if (sig === setSig) return; setSig = sig;
    const l = pool(), on = typeof buOn === 'function' && buOn(), b = q.bu;
    sessionStorage.setItem(SET_AT, JSON.stringify({ key: KEY, topic: q.topic, kind: q.kind, warm: !!q.warm, i: q.i, pick: q.pick, score: q.score, flip: q.flip, why: q.why, seen: q.seen, list: l.map(x => x.kind === 'CARD' ? { n: x.item.n, id: x.item.id } : x.ai ? { ai: x } : qKey(x)),
      bu: on ? { mode: b.mode, back: b.back, extra: l.map((x, i) => b.extra && b.extra.has(x) ? i : -1).filter(i => i >= 0), at: Object.fromEntries(Object.entries(b.at).map(([k, o]) => [k, { ...o, q: undefined }])) } : null }));
  } catch (e) { }
}
function setBack() {
  let s; try { s = JSON.parse(sessionStorage.getItem(SET_AT)); } catch (e) { } if (!s || s.key !== KEY || !Array.isArray(s.list) || !s.list.length) return;
  const by = new Map(allQs().map(x => [qKey(x), x])), list = s.list.map(r => {
    if (typeof r === 'string') return by.get(r); if (!r) return null; if (r.ai) return typeof r.ai.stem === 'string' && Array.isArray(r.ai.opts) && r.ai.opts[r.ai.a] ? r.ai : null;
    const x = itemsOf(String(r.n)).cards.find(c => c.id === r.id); return x ? buQ(r.n, { kind: 'c', x }) : null;
  });
  if (!list.every(Boolean) || !(s.i >= 0 && s.i < list.length)) return;
  Object.assign(ui.q, { stage: 'session', topic: s.topic, kind: s.kind, warm: s.warm, i: s.i, pick: s.pick === undefined ? null : s.pick, score: +s.score || 0, flip: s.flip, why: s.why || {}, seen: s.seen, extra: [], only: list });
  if (s.bu) { const at = {}; list.forEach(x => { const o = (s.bu.at || {})[qKey(x)]; if (o) at[qKey(x)] = { ...o, q: x }; }); ui.q.bu = { mode: s.bu.mode, back: s.bu.back, at, list, extra: new Set((s.bu.extra || []).map(i => list[i])) }; }
}
try { setBack(); } catch (e) { }
if (ui.q.stage === 'session') setSig = 'back'; else try { sessionStorage.removeItem(SET_AT); } catch (e) { }
