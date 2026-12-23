// Mess · steps.js · Story steps and their own cards and questions: "Test me on this", "Needs review", and "Open in topic" from a question.
// Plan: claude/fable-review-4.md (verdict 4, the smallest version) and claude/topics-practice-intertwined.md (words in 3.6).
// The items come from app/assets/items.js (const ITEMS, written by BUILD's tool from content/open/<topic>/questions.json and
// cards.json, agreed items only). Each item names its story step by title (story_step); an item whose step isn't in the
// story is left off the steps but still works in Practice. No items, nothing shown: never "0 cards".
// Options must arrive in the order students see, set by tools/check-questions.mjs (the key is stored first in questions.json):
// the topic says so with order: "students". Without it the topic's questions are left out, so the key never sits at A every time.
// A step is "Needs review" while the latest answer to any of its items is wrong. Answers are kept on this device (db.itemLog).

const ITEM_SRC = () => (typeof ITEMS === 'object' && ITEMS && !Array.isArray(ITEMS)) ? ITEMS : {};
const itStr = (x, n = 600) => typeof x === 'string' ? x.slice(0, n) : '';
const itId = (x) => typeof x === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}$/.test(x) ? x : '';
// Only well-formed items are used. Anything odd is dropped, never repaired.
function itemsOf(n) {
  const raw = ITEM_SRC()[n]; if (!raw || typeof raw !== 'object') return { qs: [], cards: [] };
  const qs = (raw.order === 'students' && Array.isArray(raw.questions) ? raw.questions : []).map(q => {
    if (!q || !itId(q.id) || !itStr(q.stem) || !itStr(q.idea) || !Array.isArray(q.options)) return null;
    const opts = q.options.filter(o => o && itStr(o.t, 300)).slice(0, 5); if (opts.length < 2 || opts.length !== q.options.length) return null;
    const a = opts.findIndex(o => o.role === 'key'); if (a < 0 || opts.filter(o => o.role === 'key').length !== 1) return null;
    const rows = [...new Set((q.options[q.options.findIndex(o => o && o.role === 'key')] || {}).rows || [])].filter(Number.isInteger);
    return { type: 'q', n, id: q.id, rows, step: itStr(q.story_step, 200), stem: itStr(q.stem), task: itStr(q.task, 300), first: q.answer_first === true, opts: opts.map(o => itStr(o.t, 300)), why: opts.map(o => itStr(o.why, 400)), a, idea: itStr(q.idea) };
  }).filter(Boolean);
// A card's record is kept under "card:<id>", so a card and a question that share an id (each file numbers its own) never share a history.
  const cards = (Array.isArray(raw.cards) ? raw.cards : []).map(c => c && itId(c.id) && itStr(c.front) && itStr(c.back) ? { type: 'c', n, id: 'card:' + c.id, step: itStr(c.story_step, 200), front: itStr(c.front), back: itStr(c.back) } : null).filter(Boolean);
  return { qs, cards };
}
// Mess's own story only, never a pack's.
const stepOf = (n, title) => { const s = typeof STORY === 'object' && STORY[n]; return s && title ? storySteps(s).findIndex(st => st.h === title) : -1; };
// A question belongs to a step when it names the step, or when its key rests on a row the step uses (built steps carry "rows").
// The same rule serves "Test me on this", "Needs review" and the step's one optional question. Cards go by the step's name.
function stepRows(n, k) { const s = typeof STORY === 'object' && STORY[n], st = s && storySteps(s)[k]; return new Set(st && Array.isArray(st.rows) ? st.rows : []); }
function stepItems(n, k) { const { qs, cards } = itemsOf(n), rows = stepRows(n, k), on = (x) => stepOf(n, x.step) === k; return { qs: qs.filter(x => on(x) || (x.rows || []).some(r => rows.has(r))), cards: cards.filter(on) }; }

// The step's one optional question (Sofia, 6 Dec: break steps up, one idea then a check). It comes from the questions whose key rests
// on a row the step uses (built steps carry "rows"), or that name the step. One not yet got right comes first. Once answered,
// the same question stays until the page is left, so the answer doesn't swap under you.
function stepQuick(n, k) {
  const qs = stepItems(n, k).qs; if (!qs.length) return null;
  const t = sqAt(n, k), held = t && qs.find(x => x.id === t.id), last = (x) => itemLast(n, x.id);
  return held || qs.find(x => !last(x)) || qs.find(x => !last(x).ok) || qs[0];
}
// Each step keeps its own question and answer while you're on the topic (ui.sqs, by topic and step), so answering one step's
// question never clears another's.
const sqAt = (n, k) => { const m = ui.sqs && ui.sqs[n + '|' + k]; return m && typeof m === 'object' ? m : null; };
const sqSet = (n, k, v) => { ui.sqs = ui.sqs || {}; ui.sqs[n + '|' + k] = v; };
// Leaving the topic (another topic, another page, or the address changing) drops each step's question and answer, so the next
// visit offers an unanswered one. Whether each fold was open stays.
const sqLeave = () => { const m = ui.sqs || {}; Object.keys(m).forEach(key => { m[key] = m[key] && m[key].open !== undefined ? { open: m[key].open } : null; if (!m[key]) delete m[key]; }); };
{ const g = act.topicopen; act.topicopen = (v) => { if (v !== ui.topic) sqLeave(); return g(v); }; }
{ const g = act.go; act.go = (v) => { if (v !== ui.page) sqLeave(); return g(v); }; }
function stepQuickHTML(n, k) {
  const x = stepQuick(n, k); if (!x) return '';
  const t0 = sqAt(n, k), t = t0 && t0.id === x.id ? t0 : null, ans = !!t && t.pick !== null && t.pick !== undefined, hide = x.first && !(t && t.shown) && !ans;
  const body = `<p class="stfront">${esc(x.stem)}${x.task ? ' <b>' + esc(x.task) + '</b>' : ''}</p>${hide ? `<p class="s m" style="margin:0 0 8px">Answer it in your head first.</p><button class="btn sm" data-a="sqshow" data-v="${k}">Show the options</button>` : x.opts.map((o, i) => `<button class="opt ${ans && i === x.a ? 'ok' : ''} ${ans && i === t.pick && i !== x.a ? 'no' : ''}" data-a="sqpick" data-v="${k}:${i}"${ans ? ' aria-disabled="true"' : ''}>${'ABCDE'[i]}. ${esc(o)}</button>`).join('')}${ans ? `<div class="card sqres" role="status"><b>${t.pick === x.a ? 'Right.' : 'Not quite: it’s ' + 'ABCDE'[x.a] + '.'}</b> ${esc(x.idea)}${t.pick !== x.a && x.why[t.pick] ? `<p class="s" style="margin:8px 0 0"><b>Why not ${'ABCDE'[t.pick]}:</b> ${esc(x.why[t.pick])}</p>` : ''}</div><p class="s m stchk">${STEP_CHECKED}</p>` : ''}`;
  return `<details class="dd ddinline squick" id="squick${k}" data-k="${k}"${t0 && t0.open !== false ? ' open' : ''}><summary class="tlink s">Check yourself: one question ▾</summary><div class="squickin">${body}${typeof sugBtn === 'function' ? sugBtn(n, 'q.' + x.id, 'question') : ''}</div></details>`;
}

// ---------- answers, kept on this device
const itemKey = (n, id) => n + '|' + id;
const itemLog = () => (db.itemLog && typeof db.itemLog === 'object' && !Array.isArray(db.itemLog)) ? db.itemLog : (db.itemLog = {});
// A card's answers were kept under its bare id before 8 Dec 2026 (#377). They still count for the card, unless a question in the topic
// has the same id: then the old record can't be told apart and stays with the question. A newer card: record always wins.
const itemRec = (n, id) => { const L = itemLog(), l = L[itemKey(n, id)]; if (Array.isArray(l) && l.length) return l; if (!String(id).startsWith('card:')) return null;
  const raw = String(id).slice(5), src = ITEM_SRC()[n], qs = src && Array.isArray(src.questions) ? src.questions : [], old = L[itemKey(n, raw)];
  return qs.some(q => q && q.id === raw) || !Array.isArray(old) ? null : old; };
function itemLogged(n, id, ok) { const L = itemLog(), k = itemKey(n, id); L[k] = [...(itemRec(n, id) || []), { d: new Date().toISOString().slice(0, 10), ok: !!ok }].slice(-5); save(); }
const itemLast = (n, id) => { const l = itemRec(n, id); return Array.isArray(l) && l.length ? l[l.length - 1] : null; };
function stepWrong(n, k) { const { qs, cards } = stepItems(n, k); return [...cards, ...qs].filter(x => { const l = itemLast(n, x.id); return l && !l.ok; }); }

// ---------- on the story: one quiet line per step, and the test in place
const plural = (k, one, many) => k + ' ' + (k === 1 ? one : many);
function stepItemsHTML(n, k) {
  const { qs, cards } = stepItems(n, k); if (!qs.length && !cards.length) return '';
  const t = ui.sit && ui.sit.n === n && ui.sit.k === k ? ui.sit : null, wrong = stepWrong(n, k);
  const count = [cards.length ? plural(cards.length, 'card', 'cards') : '', qs.length ? plural(qs.length, 'question', 'questions') : ''].filter(Boolean).join(' · ');
  const state = wrong.length ? `<span class="sstate">Needs review</span><span class="s m">Your last answer to ${wrong.length === 1 ? '1 item' : wrong.length + ' items'} here was wrong. Get ${wrong.length === 1 ? 'it' : 'them'} right to clear this.</span>` : '';
  return `<div class="sitems" id="sitems${k}">${state ? `<p class="sstaterow">${state}</p>` : ''}${t ? stepTestHTML(t) : `<div class="row sitemrow"><span class="s m">${count}</span><button class="btn sm" data-a="sittest" data-v="${k}">Test me on this</button></div>`}</div>`;
}
// ---------- after the last step: the whole story's agreed questions as one short set, in the story's order (Sofia, 8 Dec: each topic
// goes live complete). The same test as "Test me on this", with k = 'end'. Mess's own story only; no questions, nothing shown.
function endItems(n) { if (!(typeof STORY === 'object' && STORY[n])) return []; const at = (x) => { const k = stepOf(n, x.step); return k < 0 ? 1e9 : k; }; return itemsOf(n).qs.map((x, i) => [x, i]).sort((a, b) => at(a[0]) - at(b[0]) || a[1] - b[1]).map(a => a[0]); }
function storyEndHTML(n) {
  const qs = endItems(n); if (!qs.length) return '';
  const t = ui.sit && ui.sit.n === n && ui.sit.k === 'end' ? ui.sit : null, got = qs.filter(x => { const l = itemLast(n, x.id); return l && l.ok; }).length;
  return `<div class="sitems send" id="sitemsend">${t ? stepTestHTML(t) : `<h3>Check yourself</h3><div class="row sitemrow"><span class="s m">${plural(qs.length, 'question', 'questions')} on the whole story${got ? ' · ' + (got === qs.length ? 'all' : got) + ' right last time' : ''}</span><button class="btn sm" data-a="sittest" data-v="end" aria-label="Start checking yourself">Start</button></div>`}</div>`;
}
const STEP_CHECKED = 'Written from statements that two AI models checked against their sources. Not checked by a doctor.';
// The last item has been answered (every answer is saved as it is given, so there is nothing left to do).
const stOver = (t) => !t.done && t.i >= t.list.length - 1 && (t.list[t.i].type === 'c' ? t.marked !== null : t.pick !== null);
const stEndHTML = (t) => { const n = t.list.length, all = t.ok === n; return `<p class="stover" role="status"><b>${n === 1 ? all ? 'That’s the only one here.' : 'Not this time.' : all ? `All ${n} right.` : `${t.ok} of ${n} right.`}</b>${all ? '' : ` ${n === 1 ? 'It stays' : 'The ones you missed stay'} marked until you get ${n === 1 ? 'it' : 'them'} right.`}</p><button class="btn sm" data-a="sittest" data-v="${t.k}">Again</button>`; };
// Finishing the whole-story set counts as a question set done.
const stEnded = (t) => { if (stOver(t) && t.k === 'end' && typeof petDid === 'function') petDid('set'); };
function stepTestHTML(t) {
  const x = t.list[t.i], end = t.k === 'end', head = `<div class="row stesthead"><h3 class="s" tabindex="-1" id="sttop">${end ? 'Check yourself' : 'Test me on this'} · ${t.done ? 'done' : (t.i + 1) + ' of ' + t.list.length}</h3>${x && !t.done ? typeof sugBtn === 'function' ? sugBtn(t.n, (x.type === 'c' ? 'card.' : 'q.') + x.id, x.type === 'c' ? 'card' : 'question') : '' : ''}<button class="btn sm" data-a="sitclose" aria-label="${t.done || stOver(t) ? 'Close these questions' : end ? 'Stop checking yourself' : 'Stop testing this step'}">${t.done || stOver(t) ? 'Close' : 'Stop'}</button></div>`;
  if (t.done) return `<div class="stest">${head}<p style="margin:0 0 10px">You got ${t.ok} of ${t.list.length}.${t.ok < t.list.length ? ' The ones you missed stay marked until you get them right.' : ''}</p><div class="row"><button class="btn sm" data-a="sittest" data-v="${t.k}">Again</button></div></div>`;
  // The last answer ends it: the score comes in under the explanation, nothing to press (Sofia, 23 Dec 2026: "should taht not be automatic").
  const next = stOver(t) ? stEndHTML(t) : `<button class="btn sm pri" data-a="sitnext">Next</button>`;
  if (x.type === 'c') return `<div class="stest">${head}<p class="stfront">${esc(x.front)}</p>${t.flip ? `<div class="card stback">${esc(x.back)}</div>${t.marked === null ? `<div class="row"><button class="btn sm" data-a="sitmark" data-v="0">I didn't know it</button><button class="btn sm" data-a="sitmark" data-v="1">I knew it</button></div>` : `<div class="row">${next}</div>`}<p class="s m stchk">${STEP_CHECKED}</p>` : `<div class="row"><button class="btn sm pri" data-a="sitflip">Show answer</button></div>`}</div>`;
  const ans = t.pick !== null, hide = x.first && !t.shown && !ans;
  return `<div class="stest">${head}<p class="stfront">${esc(x.stem)}${x.task ? ' <b>' + esc(x.task) + '</b>' : ''}</p>${hide ? `<p class="s m" style="margin:0 0 8px">Answer it in your head first.</p><div class="row"><button class="btn sm pri" data-a="sitshow">Show the options</button></div>` : x.opts.map((o, i) => `<button class="opt ${ans && i === x.a ? 'ok' : ''} ${ans && i === t.pick && i !== x.a ? 'no' : ''}" data-a="sitpick" data-v="${i}"${ans ? ' aria-disabled="true"' : ''}>${'ABCDE'[i]}. ${esc(o)}</button>`).join('')}${ans ? `<div class="card" style="margin-top:8px">${esc(x.idea)}${t.pick !== x.a && x.why[t.pick] ? `<p class="s" style="margin:8px 0 0"><b>Why not ${'ABCDE'[t.pick]}:</b> ${esc(x.why[t.pick])}</p>` : ''}</div><p class="s m stchk">${STEP_CHECKED}</p><div class="row">${next}</div>` : ''}</div>`;
}
const stFocus = () => { const h = document.getElementById('sttop') || (ui.sit && document.querySelector(`#sitems${ui.sit.k} [data-a="sittest"]`)); if (h) try { h.focus({ preventScroll: true }); } catch (e) { } };
const stStep = (t) => Object.assign(t, { pick: null, shown: false, flip: false, marked: null });
// Opening or closing the fold is remembered for that step too, so a redraw (answering another step) leaves it as it was.
document.addEventListener('toggle', (e) => { const d = e.target; if (!d || !d.classList || !d.classList.contains('squick')) return; const n = ui.topic, k = +d.dataset.k, t = sqAt(n, k), x = stepQuick(n, k); if (!x) return;
  if (d.open) sqSet(n, k, { ...(t || { id: x.id, shown: false, pick: null }), open: true }); else if (t) sqSet(n, k, { ...t, open: false }); }, true);
const sqFocus = (k) => { const b = document.querySelector(`#squick${k} .sqres, #squick${k} .opt`); if (b) { b.tabIndex = -1; try { b.focus({ preventScroll: true }); } catch (e) { } } };
Object.assign(act, {
  sqshow: (v) => { const n = ui.topic, k = +v, x = stepQuick(n, k); if (!x) return; sqSet(n, k, { id: x.id, shown: true, pick: null }); render(); sqFocus(k); },
  sqpick: (v) => { const [k, i] = String(v).split(':').map(Number), n = ui.topic, x = stepQuick(n, k); if (!x || !(i >= 0 && i < x.opts.length)) return; const t = sqAt(n, k); if (t && t.id === x.id && t.pick !== null && t.pick !== undefined) return;
    sqSet(n, k, { id: x.id, shown: true, pick: i }); itemLogged(n, x.id, i === x.a); render(); sqFocus(k); }
});
Object.assign(act, {
  sittest: (v) => { const n = ui.topic, end = v === 'end', k = end ? 'end' : +v, { qs, cards } = end ? { qs: endItems(n), cards: [] } : stepItems(n, k); if (!qs.length && !cards.length) return; ui.sit = stStep({ n, k, list: [...cards, ...qs], i: 0, ok: 0, done: false }); render(); stFocus(); },
  sitclose: () => { const k = ui.sit && ui.sit.k; ui.sit = null; render(); const b = document.querySelector(`#sitems${k} [data-a="sittest"]`); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } },
  sitshow: () => { if (!ui.sit) return; ui.sit.shown = true; render(); stFocus(); },
  sitflip: () => { if (!ui.sit) return; ui.sit.flip = true; render(); stFocus(); },
  sitmark: (v) => { const t = ui.sit, x = t && t.list[t.i]; if (!x || x.type !== 'c' || t.marked !== null) return; t.marked = v === '1'; if (t.marked) t.ok++; itemLogged(t.n, x.id, t.marked); stEnded(t); render(); stFocus(); },
  sitpick: (v) => { const t = ui.sit, x = t && t.list[t.i]; if (!x || x.type !== 'q' || t.pick !== null) return; t.pick = +v; const ok = t.pick === x.a; if (ok) t.ok++; itemLogged(t.n, x.id, ok); stEnded(t); render(); stFocus(); },
  sitnext: () => { const t = ui.sit; if (!t) return; if (t.i >= t.list.length - 1) { t.done = true; if (t.k === 'end' && typeof petDid === 'function') petDid('set'); /* the whole-story set is a question set finished */ } else { t.i++; stStep(t); } render(); stFocus(); }
});

// ---------- in Practice: the same questions, and "Open in topic" over the question
function itemQs() {
  return Object.keys(ITEM_SRC()).flatMap(n => itemsOf(n).qs.map(x => ({ id: 'it-' + n + '-' + x.id, kind: 'SBA', topic: typeof areaOf === 'function' ? areaOf(n) : '', tp: n, stem: x.stem + (x.task ? ' ' + x.task : ''), opts: x.opts, a: x.a, why: x.idea, optWhy: x.why, item: { n, id: x.id, step: x.step } })));
}
function itemWhere(Q) {
  const it = Q && Q.item; if (!it) return ''; const k = stepOf(it.n, it.step), t = typeof TOPICS === 'object' && TOPICS.get ? TOPICS.get(it.n) : null;
  if (k < 0) return '';
  return `<p class="row s m itwhere"><span>${esc(t && t.name || it.n)} › ${esc(it.step)}</span><button class="btn sm" data-a="stepopen" aria-haspopup="dialog">Open in topic</button></p>`;
}
function stepBodyHTML(n, k) {
  const s = storyGet(n), st = s && storySteps(s)[k]; if (!st) return ''; const seen = new Set(), pts = st.pts.filter(ptT), more = (st.more || []).filter(ptT), src = storySources(n, s); // storySources gives { n, html, own }, not text
  return `<ul class="nlist">${pts.map(p => ptHTML(p, n, seen)).join('')}</ul>${storyFlow(st.flow, n, seen)}${storyTable(st.table, n, seen)}${more.length ? `<details class="dd ddinline smore">${plusSum('Go deeper')}<ul class="nlist">${more.map(p => ptHTML(p, n, seen)).join('')}</ul></details>` : ''}${readMoreHTML(st)}${src ? `<details class="dd ddinline"><summary class="tlink s">Sources (${src.n}) ▾</summary><div class="ssources">${src.html}</div></details>` : ''}`;
}
function stepPaint() {
  let m = document.getElementById('stepbox'); const at = ui.stepAt;
  if (!at) { if (m) m.remove(); return; }
  if (!m) {
    m = document.createElement('div'); m.id = 'stepbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'stephd'); document.body.appendChild(m);
    m.addEventListener('click', (e) => { if (e.target === m) { act.stepshut(); return; } const b = e.target.closest('[data-a]'); if (b && !/^step(shut|go)$/.test(b.dataset.a)) { ui.stepAt = null; ui.stepFrom = null; stepPaint(); } }, true); // any other link in the step leaves the sheet first
  }
  const s = storyGet(at.n), st = s && storySteps(s)[at.k];
  m.innerHTML = `<div class="mbox ibox stepbox"><div class="ihead"><h2 id="stephd" tabindex="-1">${esc(at.n)} › ${esc(st ? st.h : '')}</h2></div><div class="story">${stepBodyHTML(at.n, at.k)}</div><div class="row stepfoot"><button class="btn pri" data-a="stepshut">Back to the question</button><button class="btn" data-a="stepgo">Go to the topic</button></div></div>`;
  const h = m.querySelector('#stephd'), box = m.querySelector('.stepbox'); if (box) box.scrollTop = 0; if (h) h.focus({ preventScroll: true });
}
Object.assign(act, {
  stepopen: () => { const Q = typeof pool === 'function' ? pool()[ui.q.i] : null, it = Q && Q.item, k = it ? stepOf(it.n, it.step) : -1; if (k < 0) return; const a = document.activeElement; ui.stepFrom = a && a.dataset && a.dataset.a === 'stepopen' ? a : null; ui.stepAt = { n: it.n, k }; stepPaint(); },
  stepshut: () => { ui.stepAt = null; stepPaint(); const f = (ui.stepFrom && ui.stepFrom.isConnected ? ui.stepFrom : null) || document.querySelector('[data-a="stepopen"]'); ui.stepFrom = null; if (f && f.isConnected) try { f.focus({ preventScroll: true }); } catch (e) { } },
  // Leaves the question where it is: Practice comes back to the same question (ui.q is kept).
  stepgo: () => { const at = ui.stepAt; ui.stepAt = null; ui.stepFrom = null; stepPaint(); if (!at) return; if (db.topicView === 'ref') { db.topicView = 'story'; save(); } go('Topics'); act.topicopen(at.n); const el = document.getElementById('sstep' + at.k); if (el) { el.scrollIntoView({ block: 'start' }); const h = el.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } }
});
document.addEventListener('keydown', (e) => {
  if (!ui.stepAt) return;
  if (e.key === 'Escape') { e.stopPropagation(); act.stepshut(); return; }
  if (e.key === 'Tab') { const m = document.getElementById('stepbox'), f = m ? [...m.querySelectorAll('button, summary, a[href]')] : []; if (!f.length) return; const first = f[0], last = f[f.length - 1], inside = f.includes(document.activeElement); // the title takes focus first but isn't in the list
    if (!inside || (e.shiftKey && document.activeElement === first)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
}, true);
addEventListener('popstate', () => { if (ui.stepAt) { ui.stepAt = null; ui.stepFrom = null; stepPaint(); } });
