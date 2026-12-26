// Mess · home/lpprac.js · Practice on a computer: the ways to practise in a list on the left, the open one on the right, one screen. A
// question has the whole page: what it asks, and why, on the left; its answers and Next on the right, with keys A to E (or 1 to 5) and
// the right arrow. Sofia, 24 Dec 2026: "thinking how make laptop look better too?"; 25 Dec on the mock: "Laptop much better". Like
// lpstory.js it lays out the page practice.js and buildup.js drew, so every button is the same one. The game rooms keep their own page,
// and a timed paper its full screen (two columns from lpages.css). Fetched with lpages.js. Tests: tests/laptop-practice.test.js.
Object.assign(LP_IC, {
  Questions: '<circle cx="12" cy="12" r="9"/><path d="M9.600 9.500a2.500 2.500 0 1 1 3.600 2.300c-.8.4-1.200.9-1.200 1.700M12 16.800v.2"/>', Flashcards: '<rect x="3" y="8" width="14" height="11" rx="2"/><path d="M7 8V6.500A1.500 1.500 0 0 1 8.500 5h11A1.500 1.500 0 0 1 21 6.500v8a1.500 1.500 0 0 1-1.500 1.500H17"/>',
  Exam: '<path d="M7 3h10M7 21h10M8 3v3.500L12 12l4-5.500V3M8 21v-3.500L12 12l4 5.500V21"/>', OSCE: '<path d="M6 4H4.500v5a4.500 4.500 0 0 0 9 0V4H12M9 13.500V16a4.500 4.500 0 0 0 9 0v-2"/><circle cx="18" cy="12" r="2"/>', Prescribing: '<rect x="2.500" y="8.500" width="19" height="7" rx="3.500" transform="rotate(40 12 12)"/><path d="m9.800 14.700 4.500-5.400"/>',
  Consultant: '<path d="M4 5h16v11H9l-5 4z"/>', Games: '<path d="M5 21V4h11v17M3 21h18M16 8h3v13M12.500 12.500v.2"/>'
});
const LQ = [['Questions', 'Questions', () => qHave('All')], ['Flashcards', 'Flashcards', () => cardsDue().length, ' due'], ['Exam', 'Timed paper', () => examLive() ? 'under way' : 0], ['OSCE', 'OSCE stations', () => allStations().length], ['Prescribing', 'Prescribing sums', () => 0], ['Consultant', 'Consultant', () => aiReady() ? 0 : 'needs the AI']];
const lqGame = () => /^(On call|Pharmacy|Bedside)$/.test(ui.mode);
const lqAsk = () => ui.page === 'Practice' && ui.mode === 'Questions' && ui.q.stage === 'session' && !!pool()[ui.q.i];
// The list of subjects, as practice.js writes it for its own "What topic?" screen.
function lqSubjects() { const was = ui.q.stage; ui.q.stage = 'topic'; const d = document.createElement('div'); try { d.innerHTML = questions(); } finally { ui.q.stage = was; } return d; }
function lqLay() {
  const old = document.querySelector('#app .panes'), pane = old && old.querySelector(':scope>.pane3'); if (!pane || ui.page !== 'Practice' || isPhone() || lqGame()) return;
  const focus = document.activeElement, pg = document.createElement('div'), ask = lqAsk(); pg.className = 'lpg lp-prac' + (ask ? ' lp-q' : ''); pane.classList.add('lppane'); pane.removeAttribute('style');
  pane.dataset.keep = 'lq' + ui.mode + (ui.mode === 'Questions' ? ui.q.stage + ui.q.i : ui.mode === 'OSCE' ? ui.o.stage : '');
  if (ask) lqOne(pg, pane); else {
    if (ui.mode === 'Questions' && ui.q.stage === 'start') lqStart(pane); if (ui.mode === 'Flashcards') lqCards(pane);
    const has = new Set([...old.querySelectorAll('.pane1 [data-a="mode"]')].map(b => b.dataset.v)), games = !!old.querySelector('.pane1 [data-a="go"][data-v="Games"]');
    const items = LQ.filter(m => has.has(m[0])).map(([k, t, n, w]) => { const c = n(); return { k, t, ic: k, on: ui.mode === k, html: c ? typeof c === 'string' ? `<em>${c}</em>` : `<span class="tct">${c}${w || ''}</span>` : '' }; });
    pg.innerHTML = lpHead('Practice', { Questions: 'Exam-style, on what Mess has written', Flashcards: 'Your cards, when they are due', Exam: 'The answers come at the end', OSCE: 'Patients and stations', Prescribing: 'Sums on a made-up label', Consultant: 'Talk something through' }[ui.mode] || '') + `<div class="lptwo">${lpList('Ways to practise', 'mode', items)}</div>`;
    pg.querySelector('.lplist').insertAdjacentHTML('beforeend', games ? `<hr><button class="lpi" data-a="go" data-v="Games">${lpIc('Games')}<span class="lpt">Games</span></button>` : ''); pg.querySelector('.lptwo').append(pane);
    const notes = pane.querySelectorAll('#note'); if (notes.length) pg.querySelector('.lpnote').remove(); // the page's own line is nearer to what was pressed
  }
  { const bar = document.querySelector('#app .panebar'); if (bar) bar.remove(); } old.replaceWith(pg); if (focus && focus !== document.body && focus.isConnected && document.activeElement !== focus) try { focus.focus({ preventScroll: true }); } catch (e) { }
}
// The first screen: one big start, then the subjects, then the order they come in.
function lqStart(pane) {
  const s = lqSubjects(), list = [...s.querySelectorAll('.grid [data-a="qtopic"]')], b = pane.querySelector('.bustart') || pane.firstElementChild; b.removeAttribute('style'); b.classList.add('lqgo');
  const pick = b.querySelector('[data-a="qstage"][data-v="topic"]'), seg = b.querySelector('.buseg'), rest = document.createElement('div'); rest.className = 'lqrest';
  if (list.length) {
    if (pick) pick.remove(); rest.innerHTML = '<h2>Or pick a subject</h2><div class="lqsubs"></div>'; const box = rest.lastElementChild;
    for (const x of list) { if (x.dataset.v === 'All') continue; const c = x.querySelector('small'), n = c ? parseInt(c.textContent, 10) : 0; if (c) c.remove(); x.removeAttribute('style'); x.className = 'lqsub'; if (n) { x.title = qN(n); x.insertAdjacentHTML('beforeend', `<span class="tct">${n}</span>`); } box.append(x); }
  }
  if (seg) { const h = document.createElement('div'); h.className = 'lqorder'; h.innerHTML = '<h2>Order</h2>'; h.append(seg); rest.append(h); }
  { const paper = b.querySelector('.buexam'), own = b.querySelector('.bumine'); if (paper) paper.remove(); /* it is in the list beside this */ if (own) rest.append(own); } const soon = s.querySelector('#qsoon'), off = [...s.querySelectorAll('a')].find(a => /medschools/.test(a.href)); if (off) rest.append(off.closest('p')); if (soon) { const own = soon.querySelector('[data-a="impq"]'); if (own && rest.querySelector('[data-a="impq"]')) own.remove(); soon.removeAttribute('style'); rest.append(soon); }
  b.after(rest);
}
// Flashcards: the card on its own, then making one and Anki beside it.
function lqCards(pane) {
  const s = pane.firstElementChild; if (!s) return; s.removeAttribute('style'); s.classList.add('lqcards'); const side = document.createElement('div'); side.className = 'lqside'; for (const c of [...s.children].filter(e => e.matches('.card'))) side.append(c); const main = document.createElement('div'); main.append(...s.childNodes); s.append(main, side);
}
// One question.
function lqOne(pg, pane) {
  const c = pane.querySelector('.c3'), top = pane.querySelector('.qtop'), back = top && top.querySelector('[data-a="qstage"]'), strip = pane.querySelector('.bustrip'), meta = c.querySelector(':scope>.row.mono'), head = document.createElement('header'); head.className = 'lphead';
  if (back) { back.className = 'lpshut'; back.removeAttribute('style'); back.setAttribute('aria-label', 'Leave these questions'); back.title = 'Leave these questions'; back.innerHTML = lpIc('back'); head.append(back); }
  const mid = document.createElement('div'); mid.className = 'lqmid'; if (strip) mid.append(strip); if (meta) { meta.removeAttribute('style'); mid.append(meta); } const acts = document.createElement('div'); acts.className = 'lpacts'; if (top) { acts.append(...top.querySelector('.row').children); top.remove(); } acts.insertAdjacentHTML('beforeend', '<span class="lhslot" id="lhslot" hidden></span>'); head.append(mid, acts);
  const l = document.createElement('div'), r = document.createElement('div'), abg = pane.querySelector('.cols>:not(.c3)'); l.className = 'lql'; r.className = 'lqr'; c.removeAttribute('style'); const opts = c.querySelector('.rdable>.opt') && c.querySelector('.rdable'); if (opts) r.classList.add('rdable');
  if (abg) l.append(abg); if (opts) r.append(...opts.querySelectorAll(':scope>.opt')); for (const e of [...c.children]) (e.matches('.qnextr,.row,.whybtn') || (!opts && e.matches('p')) ? r : l).append(e); c.append(l, r);
  const box = pane.querySelector('.cols'); box.replaceWith(c); pg.append(head); const one = document.createElement('div'); one.className = 'lpone'; one.append(pane); pg.append(one);
}
{ const base = act.mode; act.mode = function (v) { const f = document.activeElement, was = f && f.closest && f.closest('.lp-prac .lplist'), r = base(v); if (was) lpAt('mode', v); return r; }; } // the list keeps the focus
document.addEventListener('keydown', (e) => {
  if (!document.querySelector('.lp-q') || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || (e.target.closest && e.target.closest('input,textarea,select,[contenteditable],[role=dialog]')) || ui.askOpen || ui.buWhy || document.querySelector('.overlay,#stepbox,[aria-modal="true"]')) return;
  const q = ui.q, Q = pool()[q.i], card = Q && Q.kind === 'CARD', k = e.key.toLowerCase(), i = k.length === 1 ? Math.max('abcde'.indexOf(k), '12345'.indexOf(k)) : -1, next = document.querySelector('.lp-q [data-a="qnext"]');
  if (i >= 0 && !card && q.pick === null && i < Q.opts.length) { e.preventDefault(); act.qpick(String(i)); const n = document.querySelector('.lp-q [data-a="qnext"]'); if (n) n.focus({ preventScroll: true }); } else if (e.key === 'ArrowRight' && next) { e.preventDefault(); act.qnext(); }
});
