// Mess · home/lpprac.js · Practice on a computer: the ways to practise you have on (js/ways.js) in a list on the left, the open one on the right, one screen. A
// question has the whole page: what it asks, and why, on the left; its answers and Next on the right, with keys A to E (or 1 to 5) and
// the right arrow. Sofia, 24 Dec 2026: "thinking how make laptop look better too?"; 25 Dec on the mock: "Laptop much better". Like
// lpstory.js it lays out the page practice.js and buildup.js drew, so every button is the same one. The game rooms keep their own page,
// and a timed paper its full screen (two columns from lpages.css). Fetched with lpages.js. Tests: tests/laptop-practice.test.js.
Object.assign(LP_IC, WAY_IC);
const lqGame = () => /^(On call|Pharmacy|Bedside)$/.test(ui.mode);
const lqAsk = () => ui.page === 'Practice' && ui.mode === 'Questions' && ui.q.stage === 'session' && !!pool()[ui.q.i];
// The list of subjects, as practice.js writes it for its own "What topic?" screen.
function lqSubjects() { const was = ui.q.stage; ui.q.stage = 'topic'; const d = document.createElement('div'); try { d.innerHTML = questions(); } finally { ui.q.stage = was; } return d; }
function lqLay() {
  const old = document.querySelector('#app .panes'), pane = old && old.querySelector(':scope>.pane3'); if (!pane || ui.page !== 'Practice' || isPhone() || lqGame()) return;
  if (lqAsk()) ui.ways = false; const focus = document.activeElement, pg = document.createElement('div'), ask = lqAsk(); pg.className = 'lpg lp-prac' + (ask ? ' lp-q' : ''); pane.classList.add('lppane'); pane.removeAttribute('style');
  pane.dataset.keep = 'lq' + (ui.ways ? 'ways' : ui.mode) + (ui.mode === 'Questions' ? ui.q.stage + ui.q.i : ui.mode === 'OSCE' ? ui.o.stage : '');
  if (ask) lqOne(pg, pane); else {
    if (ui.mode === 'Questions' && ui.q.stage === 'start') lqStart(pane); if (ui.mode === 'Flashcards') lqCards(pane);
    if (ui.ways) pane.innerHTML = `<h2 id="wayh" tabindex="-1">Ways to practise</h2>${waySheet()}`;
    const on = wayNow(), off = wayOff(), items = on.filter(w => w[0] !== 'Games').map(([k, t, s, n, w]) => { const c = n(); return { k, t, ic: k, on: !ui.ways && ui.mode === k, html: c ? typeof c === 'string' ? `<em>${c}</em>` : `<span class="tct">${c}${w || ''}</span>` : '' }; });
    pg.innerHTML = lpHead('Practise', ui.ways ? WAY_SAY : ([...wayExtra, ...WAYS].find(w => w[0] === ui.mode) || [])[2] || '') + `<div class="lptwo">${lpList('Ways to practise', 'mode', items)}</div>`;
    pg.querySelector('.lplist').insertAdjacentHTML('beforeend', `${on.some(w => w[0] === 'Games') ? `<hr><button class="lpi" data-a="go" data-v="Games">${lpIc('Games')}<span class="lpt">Games</span></button>` : ''}${db.pages.Gaps !== false ? `<hr><button class="lpi" data-a="go" data-v="Gaps">${lpIc('bars')}<span class="lpt">How it’s going</span></button>` : ''}<button class="lpi ${ui.ways ? 'on' : 'wayplus'}" data-a="ways"${ui.ways ? ' aria-current="true"' : ''}>${lpIc(off ? 'ways' : 'waysset')}<span class="lpt">${off ? 'More ways to practise' : 'Ways to practise'}</span><em>${off || 'all on'}</em></button>`); pg.querySelector('.lptwo').append(pane); if (typeof adTucked === 'function') pg.querySelector('.lplist').insertAdjacentHTML('beforeend', adTucked());
    const notes = pane.querySelectorAll('#note'); if (notes.length) pg.querySelector('.lpnote').remove(); // the page's own line is nearer to what was pressed
  }
  { const bar = document.querySelector('#app .panebar'); if (bar) bar.remove(); } old.replaceWith(pg); if (typeof adPaint === 'function') adPaint(); if (focus && focus !== document.body && focus.isConnected && document.activeElement !== focus) try { focus.focus({ preventScroll: true }); } catch (e) { }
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
  const s = pane.firstElementChild; if (!s) return; s.removeAttribute('style'); if (!(db.cards || []).length) { s.classList.add('lqnew'); return; } // none yet: making one is the page
  s.classList.add('lqcards'); const side = document.createElement('div'); side.className = 'lqside'; for (const c of [...s.children].filter(e => e.matches('.card'))) side.append(c); const main = document.createElement('div'); main.append(...s.childNodes); s.append(main, side);
}
// One question.
function lqOne(pg, pane) {
  const c = pane.querySelector('.c3'), top = pane.querySelector('.qtop'), back = top && top.querySelector('[data-a="qstage"]'), strip = pane.querySelector('.bustrip'), meta = c.querySelector(':scope>.row.qmeta'), head = document.createElement('header'); head.className = 'lphead';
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
  if (i >= 0 && !card && q.pick === null && i < Q.opts.length) { e.preventDefault(); act.qpick(String(i)); const n = document.querySelector('.lp-q [data-a="qnext"]'); if (n) { n.setAttribute('aria-describedby', 'qsay'); n.focus({ preventScroll: true }); } } else if (e.key === 'ArrowRight' && next) { e.preventDefault(); act.qnext(); }
});
