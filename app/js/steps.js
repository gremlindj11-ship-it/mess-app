// Mess · steps.js · Story steps and their own cards and questions: "Test me on this", "Needs review", and "Open in topic" from a question.
// Plan: claude/fable-review-4.md (verdict 4, the smallest version) and claude/topics-practice-intertwined.md (words in 3.6).
// The items come from app/assets/items.js (const ITEMS, written by BUILD's tool from content/open/<topic>/questions.json and
// cards.json, agreed items only). Each item names its story step by title (story_step); an item whose step isn't in the
// story is left off the steps but still works in Practise. No items, nothing shown: never "0 cards".
// Options must arrive in the order students see, set by tools/check-questions.mjs (the key is stored first in questions.json):
// the topic says so with order: "students". Without it the topic's questions are left out, so the key never sits at A every time.
// A step is "Needs review" while the latest answer to any of its items is wrong. Answers are kept on this device (db.itemLog).

const ITEM_SRC = () => (typeof ITEMS === 'object' && ITEMS && !Array.isArray(ITEMS)) ? ITEMS : {};
const itStr = (x, n = 600) => typeof x === 'string' ? x.slice(0, n) : '';
const itId = (x) => typeof x === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}$/.test(x) ? x : '';
// Warm-up (Sofia, 30 Dec 2026): fewer than five options, or one of these, read as too easy for finals. Each has a mark of its
// wording, so a rewritten one leaves by itself.
const WARM_AT = Object.fromEntries('gad-sba-selfhelp:1p0 cell-sba-emergency:nne cell-sba-selfcare:osm t2d-sba-prediabetes:nvn t2d-sba-diet:vh8 ep-sba-status:pen fs-sba-cooling:15l fs-sba-epilepsy:1i7 fs-sba-first:7fn gdm-sba-next:sep gdm-sba-after:xx2 gout-sba-ult:zxd gout-sba-infection:11v hernia-sba-large:iqy hernia-sba-type:1r7 hiv-sba-undetectable:13m hiv-sba-window:1bl hiv-sba-positive:f7e hypo-sba-tft:2tf hypo-sba-calcium:npv ms-sba-type:lyw ms-sba-diagnosis:ifb pid-sba-cause:20p pcos-sba-drilling:1pj ra-sba-bloods:115 ra-sba-mtx-monitor:269 sepsis-sba-definition:mcu scd-sba-999:1su scd-sba-trait:17m scd-sba-chest:30a uti-sba-emergency:vdv uti-sba-warfarin:1gg af-sba-thyroid:1ul htn-sba-af-cuff:16w htn-sba-white-coat:ngh hf-sba-bnp:qf3 sle-sba-severe:1vd dka-sba-ketone-source:1iy dka-data-high-potassium:1h3 append-sba-peritoneum:azb mening-sba-norash:5dq mening-sba-hearing:1p9 burn-sba-firstaid:5zy contderm-sba-sensitised:b8s rubella-sba-vaccine:ttn rubella-sba-why:15g tetanus-sba-mech:1og cord-sba-presentation:oti cord-sba-arm:1v7 endoca-sba-single:1f4 endoca-sba-hrt:msg endoca-sba-obesity:1g1 gh-sba-spread:73c gh-sba-latent:tmu hidsup-sba-antiinflam:1r2 hidsup-sba-acitretin:8p8 hnc-sba-smoke:1p9 crc-sba-tp53:80p crc-sba-fap:1ry crc-sba-positive-fit:g60'.split(' ').map(x => x.split(':')));
const itMark = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36).slice(0, 3); };
const itWarm = (id, stem, n) => n < 5 || (Object.hasOwn(WARM_AT, id) && WARM_AT[id] === itMark(stem));
// Only well-formed items are used. Anything odd is dropped, never repaired.
function itemsOf(n) {
  const raw = ITEM_SRC()[n]; if (!raw || typeof raw !== 'object') return { qs: [], cards: [] };
  const qs = (raw.order === 'students' && Array.isArray(raw.questions) ? raw.questions : []).map(q => {
    if (!q || !itId(q.id) || !itStr(q.stem) || !itStr(q.idea) || !Array.isArray(q.options)) return null;
    const opts = q.options.filter(o => o && itStr(o.t, 300)).slice(0, 5); if (opts.length < 2 || opts.length !== q.options.length) return null;
    const a = opts.findIndex(o => o.role === 'key'); if (a < 0 || opts.filter(o => o.role === 'key').length !== 1) return null;
    const rows = [...new Set((q.options[q.options.findIndex(o => o && o.role === 'key')] || {}).rows || [])].filter(Number.isInteger);
    const data = qxData(q.data), image = qxImage(q.image); if (data === false || image === false) return null; // what it asks you to read can't be drawn
    return { type: 'q', n, id: q.id, rows, step: itStr(q.story_step, 200), stem: itStr(q.stem), task: itStr(q.task, 300), first: q.answer_first === true, opts: opts.map(o => itStr(o.t, 300)), why: opts.map(o => itStr(o.why, 400)), a, warm: itWarm(q.id, itStr(q.stem), opts.length), idea: itStr(q.idea), ...(data ? { data } : {}), ...(image ? { image } : {}) };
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
  return held || qs.find(x => !last(x)) || qs.find(x => !itemSure(last(x))) || qs[0];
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
// The question itself: the scenario, any results or ECG (qdata.js), then what is asked.
const stAsk = (x, ans) => qxHas(x) ? `<p class="stfront">${esc(x.stem)}</p>${qxHTML(x, ans)}${x.task ? `<p class="stfront"><b>${esc(x.task)}</b></p>` : ''}` : `<p class="stfront">${esc(x.stem)}${x.task ? ' <b>' + esc(x.task) + '</b>' : ''}</p>`;
function stepQuickHTML(n, k) {
  const x = stepQuick(n, k); if (!x) return '';
  const t0 = sqAt(n, k), t = t0 && t0.id === x.id ? t0 : null, ans = !!t && t.pick !== null && t.pick !== undefined, hide = x.first && !(t && t.shown) && !ans;
  const body = `${stAsk(x, ans)}${hide ? `<p class="s m" style="margin:0 0 8px">Answer it in your head first.</p><button class="btn sm" data-a="sqshow" data-v="${k}">Show the options</button>` : x.opts.map((o, i) => `<button class="opt ${ans && i === x.a ? 'ok' : ''} ${ans && i === t.pick && i !== x.a ? 'no' : ''}" data-a="sqpick" data-v="${k}:${i}"${optSay(o, i, x.a, ans ? t.pick : null)}>${'ABCDE'[i]}. ${esc(o)}</button>`).join('')}${ans ? `<div class="card sqres" role="status">${qxWords(x)}<b>${t.pick === x.a ? 'Right.' : 'Not quite: it’s ' + 'ABCDE'[x.a] + '.'}</b> ${whyOk(x.a, x.idea)}${esc(x.idea)}${t.pick !== x.a && x.why[t.pick] ? `<p class="s" style="margin:8px 0 0"><b>Why not ${'ABCDE'[t.pick]}:</b> ${esc(x.why[t.pick])}</p>` : ''}</div>${t.pick === x.a ? `<div class="row">${luckyBtn(n, x.id, true)}</div>` : ''}<p class="s m stchk">${STEP_CHECKED}</p>` : ''}`;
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
// A card for "tomorrow" is there when you wake up, not 24 hours later to the minute: one due at any time today counts from the
// morning (days turn over at 4 am, for late nights). One you already turned today keeps its exact time, such as "again in 10 minutes".
const cardDay = (t) => new Date(t - 4 * 36e5).toDateString();
const cardIsDue = (c) => { if (UK_CARDS.has(c.f) || c.ak && !c.f) return false; const now = Date.now(), due = c.due || 0, last = c.fs && c.fs.last_review; return due <= now || cardDay(due) === cardDay(now) && !(last && cardDay(+new Date(last)) === cardDay(now)); };
// More than 25 due (back after a while away): Flashcards hands them over 20 at a time, the likeliest forgotten first, and says so.
// Picking a topic, a short deck from the buddy, or "All of them" leaves the deck whole. ui.kset = the ids in this handful.
const cardSet = () => typeof petPlan === 'function' && petPlan().cards || 20;
function cardDeck() {
  const due = cardsDue(); if (ui.kt || ui.kids || ui.kall) return due; if (!ui.kset && due.length > 25) ui.kset = due.slice(0, cardSet()).map(c => c.id);
  return ui.kset ? due.filter(c => ui.kset.includes(c.id)) : due;
}
const cardNow = () => ui.run ? runLeft()[0] : (ui.page === 'Practice' ? cardDeck() : cardsDue())[0]; // Home's own card box goes through them all
// A card's topics, worked out once: reading them all again on every flip was the slow part with a big deck.
const CARD_TOPICS = new WeakMap();
const cardTopics = (c) => { const k = TOPICS.size + '|' + c.f + '|' + c.b + '|' + (c.topic || ''), had = CARD_TOPICS.get(c); if (had && had[0] === k) return had[1]; const l = topicsIn(c.f + ' ' + c.b + ' ' + (c.topic || '')); CARD_TOPICS.set(c, [k, l]); return l; };
// One line to pick a topic, instead of a button for each.
function cardPick(ts, due) {
  const n = {}; due.forEach(c => new Set(cardTopics(c)).forEach(t => { n[t] = (n[t] || 0) + 1; }));
  return `<label class="row" style="gap:8px;margin:0 0 12px;flex-wrap:nowrap;max-width:360px"><span class="s m">Topic</span><select class="f grow" data-ktpick style="min-width:0"><option value="">Everything due</option>${ts.slice().sort((a, b) => a.localeCompare(b)).map(t => `<option value="${esc(t)}"${ui.kt === t ? ' selected' : ''}>${esc(t)}${n[t] ? ` (${n[t]} due)` : ''}</option>`).join('')}</select></label>`;
}
document.addEventListener('change', (e) => { if (e.target.matches && e.target.matches('[data-ktpick]')) { act.ktset(e.target.value); const s = document.querySelector('[data-ktpick]'); if (s) s.focus({ preventScroll: true }); } });
Object.assign(act, { missopen: (m) => { const q = missQ(m); if (q) missedStart([q]); }, kmore: () => { ui.kset = null; ui.flip = false; render(); }, kall: () => { ui.kall = true; ui.kset = null; ui.flip = false; render(); } });
// Questions whose latest answer was wrong, or right by a lucky guess (lucky.js). Home offers the ones missed before today (missedBack), ten at most and the longest-waiting first;
// one missed again today waits until tomorrow. This only offers them sooner: buildup.js still brings the step back at 3 and 7 days.
const missedQs = () => Object.keys(itemLog()).length ? allQs().filter(q => { const l = q.item && itemLast(q.item.n, q.item.id); return !!l && !itemSure(l); }) : [];
const missedBack = () => { const day = new Date().toISOString().slice(0, 10), at = (q) => String(itemLast(q.item.n, q.item.id).d || ''); return missedQs().filter(q => at(q) < day).sort((a, b) => at(a).localeCompare(at(b))).slice(0, 10); };
// A line in Recently missed opens the question it came from; one typed in by hand opens its topic; one Mess can't place is just the line.
const missQ = (m) => allQs().find(q => String(q.stem || '').slice(0, 110) + '...' === m);
const missRow = (m, c) => { const q = missQ(m), e = !q && missLog().find(x => x.n && fixShort(x.right || x.text || '') === m); return q || e ? `<button class="${c} missgo" data-a="${q ? 'missopen' : 'topicopen'}" data-v="${esc(q ? m : e.n)}">${esc(m)}</button>` : `<p class="${c}">${esc(m)}</p>`; };
function missedStart(l) { if (!l.length) return; Object.assign(ui.q, { only: l, extra: [], topic: 'All', kind: 'All', i: 0, pick: null, score: 0, stage: 'session' }); ui.mode = 'Questions'; go('Practice'); }
Object.assign(act, { missedback: () => missedStart(missedBack()), missnow: () => missedStart(missedQs()) });
function stepWrong(n, k) { const { qs, cards } = stepItems(n, k); return [...cards, ...qs].filter(x => { const l = itemLast(n, x.id); return l && !itemSure(l); }); }

// ---------- on the story: one quiet line per step, and the test in place
const plural = (k, one, many) => k + ' ' + (k === 1 ? one : many);
function stepItemsHTML(n, k) {
  const { qs, cards } = stepItems(n, k); if (!qs.length && !cards.length) return '';
  const t = ui.sit && ui.sit.n === n && ui.sit.k === k ? ui.sit : null, wrong = stepWrong(n, k);
  const count = [cards.length ? plural(cards.length, 'card', 'cards') : '', qs.length ? plural(qs.length, 'question', 'questions') : ''].filter(Boolean).join(' · ');
  const state = wrong.length ? `<span class="sstate">Needs review</span><span class="s m">Your last answer to ${wrong.length === 1 ? '1 item' : wrong.length + ' items'} here was ${wrong.every(x => itemLast(n, x.id).g) ? 'a guess' : wrong.some(x => itemLast(n, x.id).g) ? 'wrong or a guess' : 'wrong'}. Get ${wrong.length === 1 ? 'it' : 'them'} right to clear this.</span>` : '';
  return `<div class="sitems" id="sitems${k}">${state ? `<p class="sstaterow">${state}</p>` : ''}${t ? stepTestHTML(t) : `<div class="row sitemrow"><span class="s m">${count}</span><button class="btn sm" data-a="sittest" data-v="${k}">Test me on this</button></div>`}</div>`;
}
// ---------- after the last step: the whole story's agreed questions as one short set, in the story's order (Sofia, 8 Dec: each topic
// goes live complete). The same test as "Test me on this", with k = 'end'. Mess's own story only; no questions, nothing shown.
function endItems(n) { if (!(typeof STORY === 'object' && STORY[n])) return []; const at = (x) => { const k = stepOf(n, x.step); return k < 0 ? 1e9 : k; }; return itemsOf(n).qs.map((x, i) => [x, i]).sort((a, b) => at(a[0]) - at(b[0]) || a[1] - b[1]).map(a => a[0]); }
function storyEndHTML(n) {
  const qs = endItems(n); if (!qs.length) return '';
  const t = ui.sit && ui.sit.n === n && ui.sit.k === 'end' ? ui.sit : null, got = qs.filter(x => { const l = itemLast(n, x.id); return l && l.ok; }).length;
  return `<div class="sitems send" id="sitemsend">${t ? stepTestHTML(t) : `<h3>Check yourself</h3><div class="row sitemrow"><span class="s m">${plural(qs.length, 'question', 'questions')} on the whole story${got ? ' · ' + (got === qs.length ? 'all' : got) + ' right last time' : ''}</span><button class="icob btn sm" data-a="sittest" data-v="end" aria-label="Start checking yourself" title="Start checking yourself">${PLAY}</button></div>`}</div>`;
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
  return `<div class="stest">${head}${stAsk(x, ans)}${hide ? `<p class="s m" style="margin:0 0 8px">Answer it in your head first.</p><div class="row"><button class="btn sm pri" data-a="sitshow">Show the options</button></div>` : x.opts.map((o, i) => `<button class="opt ${ans && i === x.a ? 'ok' : ''} ${ans && i === t.pick && i !== x.a ? 'no' : ''}" data-a="sitpick" data-v="${i}"${optSay(o, i, x.a, t.pick)}>${'ABCDE'[i]}. ${esc(o)}</button>`).join('')}${ans ? `${ansSay('stsay', x.a, t.pick, x.opts)}<div class="card" style="margin-top:8px">${qxWords(x)}${whyOk(x.a, x.idea)}${esc(x.idea)}${t.pick !== x.a && x.why[t.pick] ? `<p class="s" style="margin:8px 0 0"><b>Why not ${'ABCDE'[t.pick]}:</b> ${esc(x.why[t.pick])}</p>` : ''}</div><p class="s m stchk">${STEP_CHECKED}</p><div class="row">${t.pick === x.a ? luckyBtn(t.n, x.id, true) : ''}${next}</div>` : ''}</div>`;
}
const stFocus = () => { const h = document.getElementById('stsay') || document.getElementById('sttop') || (ui.sit && document.querySelector(`#sitems${ui.sit.k} [data-a="sittest"]`)); if (h) try { h.focus({ preventScroll: true }); } catch (e) { } };
const stStep = (t) => Object.assign(t, { pick: null, shown: false, flip: false, marked: null });
// Opening or closing the fold is remembered for that step too, so a redraw (answering another step) leaves it as it was.
document.addEventListener('toggle', (e) => { const d = e.target; if (!d || !d.classList || !d.classList.contains('squick')) return; const n = pageAt(), k = +d.dataset.k, t = sqAt(n, k), x = stepQuick(n, k); if (!x) return;
  if (d.open) sqSet(n, k, { ...(t || { id: x.id, shown: false, pick: null }), open: true }); else if (t) sqSet(n, k, { ...t, open: false }); }, true);
const sqFocus = (k) => { const b = document.querySelector(`#squick${k} .sqres, #squick${k} .opt`); if (b) { b.tabIndex = -1; try { b.focus({ preventScroll: true }); } catch (e) { } } };
Object.assign(act, {
  sqshow: (v) => { const n = pageAt(), k = +v, x = stepQuick(n, k); if (!x) return; sqSet(n, k, { id: x.id, shown: true, pick: null }); render(); sqFocus(k); },
  sqpick: (v) => { const [k, i] = String(v).split(':').map(Number), n = pageAt(), x = stepQuick(n, k); if (!x || !(i >= 0 && i < x.opts.length)) return; const t = sqAt(n, k); if (t && t.id === x.id && t.pick !== null && t.pick !== undefined) return;
    sqSet(n, k, { id: x.id, shown: true, pick: i }); itemLogged(n, x.id, i === x.a); render(); sqFocus(k); }
});
Object.assign(act, {
  sittest: (v) => { const n = pageAt(), end = v === 'end', k = end ? 'end' : +v, { qs, cards } = end ? { qs: endItems(n), cards: [] } : stepItems(n, k); if (!qs.length && !cards.length) return; ui.sit = stStep({ n, k, list: [...cards, ...qs], i: 0, ok: 0, done: false }); render(); stFocus(); },
  sitclose: () => { const k = ui.sit && ui.sit.k; ui.sit = null; render(); const b = document.querySelector(`#sitems${k} [data-a="sittest"]`); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } },
  sitshow: () => { if (!ui.sit) return; ui.sit.shown = true; render(); stFocus(); },
  sitflip: () => { if (!ui.sit) return; ui.sit.flip = true; render(); stFocus(); },
  sitmark: (v) => { const t = ui.sit, x = t && t.list[t.i]; if (!x || x.type !== 'c' || t.marked !== null) return; t.marked = v === '1'; if (t.marked) t.ok++; itemLogged(t.n, x.id, t.marked); stEnded(t); render(); stFocus(); },
  sitpick: (v) => { const t = ui.sit, x = t && t.list[t.i]; if (!x || x.type !== 'q' || t.pick !== null) return; t.pick = +v; const ok = t.pick === x.a; if (ok) t.ok++; itemLogged(t.n, x.id, ok); stEnded(t); render(); stFocus(); },
  sitnext: () => { const t = ui.sit; if (!t) return; if (t.i >= t.list.length - 1) { t.done = true; if (t.k === 'end' && typeof petDid === 'function') petDid('set'); /* the whole-story set is a question set finished */ } else { t.i++; stStep(t); } render(); stFocus(); }
});

// ---------- in Practise: the same questions, and "Open in topic" over the question
function itemQs() {
  return Object.keys(ITEM_SRC()).flatMap(n => itemsOf(n).qs.map(x => ({ id: 'it-' + n + '-' + x.id, kind: 'SBA', topic: typeof areaOf === 'function' ? areaOf(n) : '', tp: n, stem: x.stem + (x.task ? ' ' + x.task : ''), opts: x.opts, a: x.a, why: x.idea, optWhy: x.why, warm: x.warm, ...qxMore(x), item: { n, id: x.id, step: x.step } })));
}
// Which topic a question is on can be the answer, so it shows once you've answered, or if every question in the set is on that one
// topic, because then you picked it (23 Dec 2026).
const qTopicShows = () => { const q = ui.q; return (q.pick !== null && q.pick !== undefined) || (!!q.flip && (pool()[q.i] || {}).kind === 'CARD') || new Set(pool().map(x => x.item ? x.item.n : x.tp || x.topic)).size === 1; };
// After a miss (29 Dec 2026): the line of the story that answers it, on the same screen, word for word. Picked by how much of the
// question's own explanation the line holds, rarer words counting more. Under MISS_LINE nothing is quoted: a near miss teaches the wrong thing.
const MISS_LINE = .33, MISS_FAR = .55;
function missLine(n, k, want) {
  const s = storyGet(n), top = new Set(fixWords(n)), w = [...new Set(fixWords(want))].filter(x => !top.has(x)); if (!s || !w.length) return null;
  const all = storySteps(s).flatMap((st, i) => [...st.pts, ...(st.more || [])].filter(p => p.uk !== 'open').map(ptT).filter(Boolean).map(t => ({ t, k: i, on: new Set(fixWords(t)) })));
  const best = (l) => { const wt = {}; w.forEach(x => { wt[x] = 1 / Math.sqrt(l.filter(p => p.on.has(x)).length || 1); }); const tot = w.reduce((a, x) => a + wt[x], 0); return l.map(p => ({ t: p.t, k: p.k, sc: w.reduce((a, x) => a + (p.on.has(x) ? wt[x] : 0), 0) / tot })).sort((a, b) => b.sc - a.sc)[0]; };
  const here = best(all.filter(p => p.k === k)); if (here && here.sc >= MISS_LINE) return here; const far = best(all); return far && far.sc >= MISS_FAR ? far : null;
}
const missWant = (Q) => Q.kind === 'CARD' ? Q.front + ' ' + Q.back : Q.why + ' ' + Q.opts[Q.a];
// One box, not three: where it is, the line, when it comes back, and a flashcard if they want one.
function missHTML(Q, e) {
  const q = ui.q, it = Q && Q.item, k = it ? stepOf(it.n, it.step) : -1; if (k < 0) return '';
  const l = missLine(it.n, k, missWant(Q)), at = l ? l.k : k, st = storySteps(storyGet(it.n))[at], bu = typeof buOn === 'function' && buOn(), card = Q.kind === 'CARD';
  const back = [bu && q.bu.back === q.i ? `One more on this in ${BU_GAP} questions.` : '', card ? bu ? 'Back in 3 days.' : '' : bu ? 'This question is back tomorrow, the step in 3 days.' : 'This question is back tomorrow.'].filter(Boolean).join(' '), on = !!db.autoCard;
  return `<div class="autofix miss" role="status"><p class="s m">${esc(it.n)} › ${esc(st.h)}</p>${l ? `<blockquote>${storyText(l.t, it.n, new Set())}</blockquote>` : ''}<div class="row"><button class="btn sm" data-a="stepopen" data-v="${at}" aria-haspopup="dialog">Read the step</button>${!e ? '' : e.card ? '<span class="s m">Flashcard made</span><button class="tlink s" data-a="afundo">Undo the card</button>' : '<button class="btn sm" data-a="afcard">Make the flashcard</button>'}${e ? `<button class="afauto tlink s" data-a="afauto" aria-pressed="${on}">${on ? '✓ Making cards by itself' : 'Do this by itself'}</button>` : ''}</div>${back ? `<p class="s missback">${missIc}${back}</p>` : ''}</div>`;
}
const missIc = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/></svg>';
const missedNow = (Q) => { const p = ui.q.pick; return p !== null && p !== undefined && (Q.kind === 'CARD' ? p === 0 : p !== Q.a); };
function itemWhere(Q) {
  const it = Q && Q.item; if (!it || !qTopicShows()) return ''; const k = stepOf(it.n, it.step), t = typeof TOPICS === 'object' && TOPICS.get ? TOPICS.get(it.n) : null;
  if (k < 0) return `<p class="s m itwhere">${esc(t && t.name || it.n)}</p>`;
  if (missedNow(Q)) return ''; // the box after a miss says it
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
  stepopen: (v) => { const Q = typeof pool === 'function' ? pool()[ui.q.i] : null, it = Q && Q.item, k = it ? stepOf(it.n, it.step) : -1; if (k < 0) return; const a = document.activeElement; ui.stepFrom = a && a.dataset && a.dataset.a === 'stepopen' ? a : null; ui.stepAt = { n: it.n, k: v !== undefined && storySteps(storyGet(it.n))[+v] ? +v : k }; stepPaint(); },
  stepshut: () => { ui.stepAt = null; stepPaint(); const f = (ui.stepFrom && ui.stepFrom.isConnected ? ui.stepFrom : null) || document.querySelector('[data-a="stepopen"]'); ui.stepFrom = null; if (f && f.isConnected) try { f.focus({ preventScroll: true }); } catch (e) { } },
  // Leaves the question where it is: Practice comes back to the same question (ui.q is kept).
  stepgo: () => { const at = ui.stepAt; ui.stepAt = null; ui.stepFrom = null; stepPaint(); if (!at) return; const e = ui.q.fix && ui.q.fix.i === ui.q.i && missLog().find(x => x.id === ui.q.fix.id); if (e && e.n === at.n && e.k === at.k) ui.fixAt = { n: e.n, k: e.k, text: e.text, id: e.id }; act.topicopen(at.n); const el = document.getElementById('sstep' + at.k); if (el) { el.scrollIntoView({ block: 'start' }); const h = el.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } }
});
document.addEventListener('keydown', (e) => {
  if (!ui.stepAt) return;
  if (e.key === 'Escape') { e.stopPropagation(); act.stepshut(); return; }
  if (e.key === 'Tab') { const m = document.getElementById('stepbox'), f = m ? [...m.querySelectorAll('button, summary, a[href]')] : []; if (!f.length) return; const first = f[0], last = f[f.length - 1], inside = f.includes(document.activeElement); // the title takes focus first but isn't in the list
    if (!inside || (e.shiftKey && document.activeElement === first)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
}, true);
addEventListener('popstate', () => { if (ui.stepAt) { ui.stepAt = null; ui.stepFrom = null; stepPaint(); } });

// ---------- beside the story: where you are, how each step went, and your own note on it (Sofia, 23 Dec 2026: "loads of space on the
// right side.. maybe notes or something useful", then "more thought"). On a wide screen it stays in view and follows the step being
// read. On a phone the list folds into one line at the top, and the note opens inside its step.
// What they type here is one of Your notes (db.ownNotes, yours.js) whose title is the step's heading: one kind of note, found in one place. It goes by the
// heading, not the number, because stories get rewritten: a note whose step has gone is still under Yours.
const STEP_NOTE_MAX = 500000, stepNoteIds = {}, stepNoteWas = {}; // Was: the fullest it has been in this sitting, which is what goes to Deleted if the box is emptied
const stepNote = (n, h) => { const l = db.ownNotes && typeof db.ownNotes === 'object' && Array.isArray(db.ownNotes[n]) ? db.ownNotes[n].filter(x => x && !x.bin && typeof x.id === 'string' && !noteOnQ(x.id) && typeof x.t === 'string' && x.title === h) : []; return l.find(x => !x.doc && x.t.trim()) || l.find(x => x.doc) || null; };
function stepNoteSet(n, h, text) {
  const old = stepNote(n, h), all = db.ownNotes && typeof db.ownNotes === 'object' && !Array.isArray(db.ownNotes) ? { ...db.ownNotes } : {}, l = Array.isArray(all[n]) ? all[n] : [], key = n + '|' + h, t = text.slice(0, STEP_NOTE_MAX), now = Date.now();
  if (old && old.doc) return; if (old) { stepNoteIds[key] = old.id; if (!(stepNoteWas[key] && stepNoteWas[key].id === old.id && stepNoteWas[key].t.length >= old.t.length)) stepNoteWas[key] = { id: old.id, t: old.t }; }
  if (!t.trim()) { const w = old && stepNoteWas[key]; all[n] = w && w.t.trim().length > 2 ? l.map(x => x === old ? { ...x, t: w.t, bin: now } : x) : l.filter(x => x !== old); if (w && w.t.trim().length > 2) { delete stepNoteIds[key]; delete stepNoteWas[key]; } } else if (old) all[n] = l.map(x => x === old ? { ...x, t, ed: now } : x); else all[n] = [{ id: stepNoteIds[key] = stepNoteIds[key] || 'n' + now.toString(36) + Math.random().toString(36).slice(2, 6), at: now, title: h, t }, ...l];
  if (!all[n].length) delete all[n]; db.ownNotes = all;
}
const sideSteps = (n) => { const s = storyGet(n); return s ? storySteps(s) : []; };
function stepMark(n, k) {
  const { qs, cards } = stepItems(n, k), all = [...cards, ...qs]; if (!all.length) return ''; const bad = stepWrong(n, k).length;
  return bad ? `<span class="smark redo">${bad} to redo</span>` : all.every(x => { const l = itemLast(n, x.id); return l && l.ok; }) ? '<span class="smark" role="img" aria-label="all right last time">✓</span>' : '';
}
const noteBox = (n, k, where) => { const st = sideSteps(n)[k], x = st && stepNote(n, st.h), v = x ? x.t : ''; if (!st) return '';
  if (x && x.doc) return `<p class="s snoted">${esc(v.trim().length > 220 ? v.trim().slice(0, 220).replace(/\s+\S*$/, '') + '…' : v.trim())}</p><button class="tlink s" data-a="ynopen" data-v="${esc(n + '|' + x.id)}">Open your note</button>`;
  return `<textarea class="f snote" id="snote-${where}${k}" data-k="${k}" rows="3" maxlength="${STEP_NOTE_MAX}" aria-label="Your note on step ${k + 1}" placeholder="Your own way to remember this step">${esc(v)}</textarea><div class="snotefoot"${v ? '' : ' hidden'}><span class="s m">Saved on this device</span><button class="tlink s" data-a="snotecard" data-v="${k}">Make it a card</button></div>`; };
const sideAt = (n) => ui.side && ui.side.n === n ? ui.side.k : 0;
// Beside the step: the topics it touches, each opened to its own big idea, the ones you have answered questions on first (Sofia,
// 23 Dec 2026, on the right side: "maybe thats where we can have the link to.. hook on"). Mess's own checked words, once per story.
const hookMem = {};
function stepHooks(n, k) {
  const st = sideSteps(n); if (!st[k]) return []; const seen = new Set();
  const all = hookMem[n] = hookMem[n] || st.map(s => { const d = document.createElement('div'); d.innerHTML = storyText([...s.pts, ...(s.more || [])].flatMap(p => [ptT(p), ptFull(p)]).concat(s.table && Array.isArray(s.table.rows) ? s.table.rows.flat() : []).filter(Boolean).map(noSrc).join(' '), n, seen); return [...d.querySelectorAll('.slink')].map(a => a.dataset.v).filter(x => STORY[x] && STORY[x].idea); });
  return all[k].map(x => { let ok = 0, of = 0; const ids = new Set(); /* one item can sit under two steps: count it once */ sideSteps(x).forEach((s, i) => { const { qs, cards } = stepItems(x, i); [...cards, ...qs].forEach(q => { if (ids.has(q.id)) return; ids.add(q.id); const l = itemLast(x, q.id); if (l) { of++; if (l.ok) ok++; } }); }); return { n: x, ok, of }; }).sort((a, b) => !!b.of - !!a.of);
}
const hookRow = (h) => `<div class="shook"><button class="tlink" data-a="topicopen" data-v="${esc(h.n)}">${esc(h.n)}</button>${h.of ? `<span class="s m">${h.ok} of ${h.of} right</span>` : ''}<p>${esc(noSrc(STORY[h.n].idea))}</p></div>`;
const stepHooksHTML = (n, k) => { const h = stepHooks(n, k); return h.length ? `<h3>Hook step ${k + 1} onto</h3>${h.slice(0, 2).map(hookRow).join('')}${h.length > 2 ? `<p class="s m">Also ${h.slice(2).map(x => `<button class="tlink s" data-a="topicopen" data-v="${esc(x.n)}">${esc(x.n)}</button>`).join(' ')}</p>` : ''}` : ''; };
function sideNoteHTML(n, k) {
  return `${stepHooksHTML(n, k)}<h3>Your note on step ${k + 1}</h3>${noteBox(n, k, 's')}`;
}
function storySide(n) {
  const st = sideSteps(n), k = Math.min(sideAt(n), st.length - 1); if (st.length < 2) return '<div class="sside"></div>';
  return `<div class="sside" data-n="${esc(n)}"><nav aria-label="Steps in this story" class="${ui.sideOpen ? 'open' : ''}"><h3>On this page</h3><button class="tlink s ssopen" data-a="sideopen" aria-expanded="${!!ui.sideOpen}">${st.length} steps ▾</button><ol class="smap">${st.map((s, i) => `<li><button data-a="storyjump" data-v="${i}"${i === k ? ' aria-current="step"' : ''}><span class="smapn">${i + 1}</span><span>${esc(s.h)}</span>${stepMark(n, i)}</button></li>`).join('')}</ol></nav><div class="ssnote" id="ssnote">${sideNoteHTML(n, k)}</div></div>`;
}
// On a phone: a small Note button in the step, and the box under it.
const stepNoteHTML = (n, k) => { const st = sideSteps(n)[k]; if (!st) return ''; const on = ui.noteK === n + '|' + k || !!stepNote(n, st.h); const h = stepHooks(n, k); return `<div class="stepnote">${h.length ? `<details class="dd ddinline"><summary class="tlink s">Hook it onto ${esc(h[0].n)}${h.length > 1 ? ' and ' + (h.length - 1) + ' more' : ''} ▾</summary>${h.map(hookRow).join('')}</details>` : ''}<div class="stepnb">${on ? noteBox(n, k, 'p') : `<button class="tlink s" data-a="snoteopen" data-v="${k}">Add a note</button>`}</div></div>`; };
// A short screen or a long list of steps: hooks fold to their names, last first, until the note fits on the screen too.
function sideFit() { const b = document.querySelector('.sside[data-n]'); if (!b || getComputedStyle(b).position !== 'sticky') return; const ps = [...b.querySelectorAll('.shook p')]; ps.forEach(p => { p.hidden = false; }); while (ps.length && b.offsetHeight > innerHeight - 40) ps.pop().hidden = true; }
function sideFollow() {
  const box = document.querySelector('.sside[data-n]'); if (!box || ui.page !== 'Topics') return; const n = box.dataset.n, all = [...document.querySelectorAll('.story .sstep')]; if (!all.length) return;
  let k = 0; all.forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && scrollY > 4) k = Math.max(k, sideAt(n));
  if (k === sideAt(n)) return; if (document.activeElement && document.activeElement.classList.contains('snote')) return; // never swap the box being typed in
  ui.side = { n, k }; box.querySelectorAll('.smap button').forEach((b, i) => { if (i === k) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  const nb = document.getElementById('ssnote'); if (nb) { nb.innerHTML = sideNoteHTML(n, k); sideFit(); }
}
{ let f = 0; document.addEventListener('scroll', () => { if (!f) f = requestAnimationFrame(() => { f = 0; sideFollow(); }); }, { passive: true, capture: true }); }
document.addEventListener('focusout', (e) => { if (e.target.classList && e.target.classList.contains('snote')) setTimeout(sideFollow, 0); });
{ let t; document.addEventListener('input', (e) => {
  const a = e.target; if (!a.classList || !a.classList.contains('snote') || !pageAt()) return; const st = sideSteps(pageAt())[+a.dataset.k]; if (!st) return;
  stepNoteSet(pageAt(), st.h, a.value); const ft = a.nextElementSibling; if (ft) ft.hidden = !a.value.trim();
  document.querySelectorAll('.snote').forEach(o => { if (o !== a && o.dataset.k === a.dataset.k) { o.value = a.value; if (o.nextElementSibling) o.nextElementSibling.hidden = !a.value.trim(); } });
  clearTimeout(t); t = setTimeout(save, 300);
}); }
{ const g = act.topicopen; act.topicopen = (v) => { if (v !== ui.topic) { ui.side = null; ui.sideOpen = false; ui.noteK = null; } return g(v); }; }
Object.assign(act, {
  sideopen: () => { ui.sideOpen = !ui.sideOpen; const v = document.querySelector('.sside nav'); if (v) { v.classList.toggle('open', ui.sideOpen); v.querySelector('.ssopen').setAttribute('aria-expanded', String(ui.sideOpen)); } },
  snoteopen: (v) => { ui.noteK = pageAt() + '|' + v; const b = document.querySelector(`#sstep${+v} .stepnb`); if (b) { b.innerHTML = noteBox(pageAt(), +v, 'p'); const a = b.querySelector('textarea'); if (a) a.focus({ preventScroll: true }); } },
  snotecard: (v) => { const n = pageAt(), st = sideSteps(n)[+v], t = st && (stepNote(n, st.h) || {}).t; if (!t) return; toast(addCard(`${n}: ${st.h}`, t, n, n) ? 'Added to your flashcards.' : 'There is already a card for this step.'); }
});
