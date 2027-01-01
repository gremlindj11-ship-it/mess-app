// Mess · home/lpstory.js · A story on a computer, one step at a time: the big idea, the steps and what goes with them in a list on the
// left; the open one on the right, its table and your note beside it; Back and Next at the bottom. Sofia, 24 Dec 2026: "thinking how make
// laptop look better too?"; 25 Dec, on the mock that has this page: "Laptop much better". Fetched with lpages.js, whose styles it shares.
// The page is drawn as it always was (story.js, topics.js, inpractice.js) and then laid out, so every point, source, test and note is the
// same piece of code. Anything not open is only hidden (.lsoff): whatever scrolls to it (search, read aloud, Carry on, a card's "Open in
// topic") opens it first, in one place below. db.storyOne keeps the usual one-page view, for reading straight down, printing and
// finding on the page. Tests: tests/laptop-story.test.js.
Object.assign(LP_IC, {
  idea: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.600 10.800c.7.6 1.100 1.300 1.100 2.200h5c0-.9.4-1.600 1.100-2.200A6 6 0 0 0 12 3z"/>', end: '<path d="m12 4 2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.700-5 2.700 1.100-5.500L4 9.700 9.600 9z"/>', ask: '<path d="M4 5h16v11H9l-5 4z"/>',
  mine: '<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 7V5a1.500 1.500 0 0 1 1.500-1.500h9A1.500 1.500 0 0 1 20 5v10a1.500 1.500 0 0 1-1.500 1.500H16"/>', links: LP_IC.link, src: '<path d="M6 4h12v16H7.500A1.500 1.500 0 0 1 6 18.500zM6 17h12"/>', one: '<path d="M5 6h14M5 10h14M5 14h14M5 18h9"/>', back: '<path d="m15 5-7 7 7 7"/>'
});
const lsOn = () => !isPhone() && db.storyOne !== true;
const lsAt = () => { const n = pageAt(); return ui.ls && ui.ls.n === n ? ui.ls.p : ui.ls === undefined && db.resume && db.resume.n === n && db.resume.step > 0 ? String(db.resume.step) : 'idea'; }; // reloaded with a story open: the step it was on
const lsParts = () => [...document.querySelectorAll('.lps .lplist .lpi')].map(b => b.dataset.v);
// What a block at the end of the page belongs to: links out of this topic, or the student's own things on it.
const lsKind = (e) => e.matches('.prow') || /^(Goes with|Also|Drugs|Used in|Related|Read more|Official source|Comes up)/.test((e.querySelector('h3,p') || e).textContent.trim()) ? 'links' : 'mine';
function lsLay() {
  const pg = document.querySelector('#app .tpage'), story = pg && pg.querySelector('.sgrid .story'), n = pageAt(); if (!story || isPhone() || !storyGet(n)) return;
  const srd = story.querySelector('.srd'), one = (t, on, ic) => `<button class="ib rdignore" data-a="lsone" aria-label="${t}" title="${t}">${lpIc(ic)}</button>`;
  if (!lsOn()) { if (srd) srd.insertAdjacentHTML('afterbegin', one('Show one step at a time', true, 'go')); return; }
  const focus = document.activeElement, grid = story.closest('.sgrid'), side = grid.querySelector('.sside'), col = story.parentElement, steps = [...story.querySelectorAll('.ssteps>.sstep')], mark = (e, p) => { if (e) e.dataset.lsp = p; };
  // ---- the story's own parts
  for (const e of [...story.children]) if (e !== srd && !e.matches('.ssteps')) mark(e, e.matches('.sfoot') ? 'src' : e.matches('.askcardbox,#aifold') ? 'ask' : e.matches('.sremember,.sitems,.sfelt,.smust,.row') ? 'end' : e.compareDocumentPosition(steps[0]) & 4 ? 'idea' : 'src');
  let k = -1; for (const e of [...story.querySelector('.ssteps').children]) { if (e.matches('.sstep')) k++; mark(e, e.matches('.sbridge') ? k + 1 : k); }
  for (const p of story.querySelectorAll('.sfootp')) p.insertAdjacentHTML('afterbegin', `<h3>${esc(p.getAttribute('aria-label').replace(/ \(\d+\)$/, ''))}</h3>`);
  // ---- what follows it, and what sits above it
  for (const e of [...col.children]) { if (e === story) continue; if (e.matches('.tafter')) { for (const x of [...e.children]) mark(x, lsKind(x)); } else mark(e, ui.tform ? 'mine' : 'links'); }
  const crumb = pg.querySelector(':scope>.pcrumb, :scope>[data-a="practiceback"]'), h1 = pg.querySelector('h1'), sub = (h1.closest('.thead') || h1).nextElementSibling, thead = h1.closest('.thead');
  const qh = col.querySelector('[data-lsp="mine"] [data-a="tqnew"]'), qb = qh && qh.closest('[data-lsp]'); if (qb && qb.children.length === 1 && qsFor(n).length) qb.insertAdjacentHTML('beforeend', `<p style="margin:10px 0 12px">Exam-style, on this topic only.</p><button class="btn pri" data-a="topicqs" data-v="0">Start the questions</button>`); // it was a heading and nothing under it
  const yo = typeof yoCol === 'function' && yoCol(n) && pg.querySelector(':scope>.yours[data-on]'); // their own things: a column where there is room, else above the big idea (yours.js)
  for (const e of [...pg.children].filter(e => ![crumb, h1, thead, sub, grid, yo].includes(e)).reverse()) { mark(e, 'idea'); story.prepend(e); }
  if (srd) srd.insertAdjacentHTML('beforeend', one('Read it as one page', false, 'one'));
  // ---- the header
  const head = document.createElement('header'), left = document.createElement('div'), acts = document.createElement('div'); head.className = 'lphead'; acts.className = 'lpacts';
  for (const e of [crumb, h1, sub]) if (e) left.append(e); if (sub) { sub.classList.add('lpsub'); sub.insertAdjacentHTML('beforeend', `<span class="wiptag wipoff" id="phoff"${navigator.onLine === false ? '' : ' hidden'}>Offline</span>`); }
  if (srd) acts.append(srd); if (thead) { acts.append(...thead.children); thead.remove(); } acts.insertAdjacentHTML('beforeend', '<span class="lhslot" id="lhslot" hidden></span>'); head.append(left, acts);
  // ---- the list
  const s = storySteps(storyGet(n)), num = (p) => [...pg.querySelectorAll(`[data-lsp="${p}"]`)], has = (p) => num(p).some(e => e.childNodes.length), item = (p, t, ic, html = '') => `<button class="lpi" data-a="lspart" data-v="${p}">${ic}<span class="lpt">${esc(t)}</span>${html}</button>`;
  const mine = num('mine').reduce((a, e) => a + [...e.querySelectorAll('h3 .m')].reduce((c, x) => c + (+x.textContent || 0), 0), 0);
  const list = document.createElement('nav'); list.className = 'lplist'; list.setAttribute('aria-label', 'Parts of this topic'); list.dataset.keep = 'lslist';
  list.innerHTML = item('idea', 'The big idea', lpIc('idea')) + s.map((x, i) => item(i, x.h, `<span class="lsn">${i + 1}</span>`, stepMark(n, i))).join('') + (has('end') ? item('end', 'Remember', lpIc('end')) : '') + '<hr>' + [['ask', 'Ask about it', 'ask'], ['mine', typeof yoBox !== 'function' ? 'Cards and questions' : libFor(n).length ? 'Anki and questions' : 'Questions', 'mine'], ['links', 'Goes with it', 'links'], ['src', 'Sources', 'src']].filter(x => has(x[0])).map(([p, t, ic]) => item(p, t, lpIc(ic), p === 'mine' && mine ? `<span class="tct">${mine}</span>` : '')).join('');
  // ---- the open part: a step's table and diagram beside it, then your note on it
  for (const e of steps) { const b = document.createElement('div'); b.className = 'lsb'; const wide = e.querySelector('.stable tr') && e.querySelector('.stable tr').children.length > (innerWidth < 1180 ? 2 : 3); for (const x of e.querySelectorAll(':scope>.sflow,:scope>.stable')) if (!wide || x.matches('.sflow')) b.append(x); e.querySelector('h2').after(b); }
  const pane = document.createElement('div'); pane.className = 'lppane'; pane.append(...col.childNodes);
  const bar = document.createElement('div'); bar.className = 'lsbar'; bar.innerHTML = `<p class="s m">${story.querySelector('#sfp-chk') ? STORY_CHECKED : ''}</p><button class="lpshut" data-a="lsstep" data-v="-1" aria-label="Back one part" title="Back">${lpIc('back')}</button><button class="btn" data-a="lsstep" data-v="1">Next ${lpIc('go')}</button>`;
  const right = document.createElement('div'); right.className = 'lsright'; right.append(pane, bar); const two = document.createElement('div'); two.className = 'lptwo'; two.append(list, right); const note = side && side.querySelector('#ssnote'); if (note) note.remove();
  if (yo) { const c = document.createElement('div'), s = document.createElement('div'); c.className = 'lsyo'; c.dataset.keep = 'lsyo'; s.className = 'lsyon'; c.append(yo, s); two.append(c); } pg.classList.toggle('lsy', !!yo);
  pg.replaceChildren(head, two); pg.classList.add('lpg', 'lps'); if (note) pg.lsNote = note;
  lsPaint(); if (focus && focus !== document.body && focus.isConnected && document.activeElement !== focus) try { focus.focus({ preventScroll: true }); } catch (e) { }
}
// Shows the open part. Nothing is redrawn, so a fold, a half-typed note or a test on another step stays as it was.
function lsPaint() {
  const pg = document.querySelector('.lps'); if (!pg) return; const l = lsParts(), n = pageAt(); let p = String(lsAt()); if (!l.includes(p)) p = 'idea'; const k = /^\d+$/.test(p) ? +p : -1, pane = pg.querySelector('.lppane'), slot = pg.querySelector('.lsyon'); if (slot) slot.hidden = k < 0;
  for (const e of pg.querySelectorAll('[data-lsp]')) e.classList.toggle('lsoff', e.dataset.lsp !== p);
  for (const b of pg.querySelectorAll('.lplist .lpi')) { const on = b.dataset.v === p; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }
  pane.dataset.keep = 'ls' + n + p; const at = l.indexOf(p), nx = pg.querySelector('.lsbar .btn'), bk = pg.querySelector('.lsbar .lpshut'), last = !/^(idea|\d+)$/.test(p) || !/^(end|\d+)$/.test(l[at + 1] || ''); nx.hidden = last; bk.disabled = at < 1;
  if (k >= 0) { const note = pg.lsNote || pg.querySelector('#ssnote'), b = slot || pg.querySelector('#sstep' + k + ' .lsb'); ui.side = { n, k }; if (note && b && (note.parentElement !== b || slot && note.dataset.at !== n + k)) { note.innerHTML = sideNoteHTML(n, k); note.dataset.at = n + k; b.append(note); } pg.lsNote = note; }
}
function lsShow(p, quiet) {
  const pg = document.querySelector('.lps'); if (!pg || !lsParts().includes(String(p))) return; ui.ls = { n: pageAt(), p: String(p) }; lsPaint(); const pane = pg.querySelector('.lppane'); pane.scrollTop = 0;
  const on = pg.querySelector('.lplist .on'); if (on) { const box = on.parentElement; if (on.offsetTop < box.scrollTop || on.offsetTop + on.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = on.offsetTop - box.clientHeight / 2; }
  if (/^\d+$/.test(p) && !SAMPLE && ui.topic && TOPICS.has(ui.topic)) { ui.noPlace = null; ui.resumeHold = false; const n = storySteps(storyGet(ui.topic)).length, was = db.storyAt && db.storyAt[ui.topic]; storyPlace(+p, +p === n - 1 && (n < 2 || was === n - 2)); } // read to the end only when it came from the step before: a jump to the last one isn't reading
  const h = [...pane.querySelectorAll('h2,h3,.sidea')].find(e => e.getClientRects().length); if (quiet) { if (on && on === document.activeElement) sayNow((on.querySelector('.lpt') || on).textContent.trim() + ' is open.'); return; } if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) { } }
}
Object.assign(act, {
  lspart: (v) => { lsShow(v, true); }, lsstep: (v) => { const l = lsParts(), i = l.indexOf(String(lsAt())); lsShow(l[Math.max(0, Math.min(l.length - 1, (i < 0 ? 0 : i) + (+v)))]); },
  lsone: () => { const k = document.querySelector('.lps') ? lsAt() : storyDom(pageAt()) ? storyStepAt(storyDom(pageAt())) : 0; db.storyOne = lsOn(); save(); window.scrollTo(0, 0); if (lsOn()) ui.ls = { n: pageAt(), p: String(k) }; render(); const b = document.querySelector('[data-a="lsone"]'); if (b) b.focus({ preventScroll: true }); if (!lsOn() && +k > 0) { const e = document.getElementById('sstep' + k); if (e) e.scrollIntoView({ block: 'start' }); } }
});
for (const a of ['topicopen', 'practiceopen']) { const base = act[a]; act[a] = function (v) { ui.ls = null; return base(v); }; } // a topic opens at its big idea; "Carry on" is there too
// A test opens where its button was, often at the foot of the box: bring the whole question up, only when it starts.
{ const base = act.sittest; act.sittest = function (v) { const r = base(v), e = document.querySelector('.lps #sitems' + v), pane = e && e.closest('.lppane'); if (pane) { const a = e.getBoundingClientRect(), b = pane.getBoundingClientRect(), over = a.bottom - b.bottom + 12; if (over > 0) pane.scrollTop += Math.min(over, a.top - b.top - 12); } return r; }; }
// One place for every jump into a story, by scrolling or by focus: the part it lands in opens first.
for (const [o, k] of [[Element.prototype, 'scrollIntoView'], [HTMLElement.prototype, 'focus']]) { const base = o[k]; o[k] = function () { const e = this.closest('.lps .lsoff'); if (e) lsShow(e.dataset.lsp, true); return base.apply(this, arguments); }; }
