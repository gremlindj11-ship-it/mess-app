// Mess · buildup.js · Practice in "Build-up" order: questions that build on each other, the way a story does.
// Sofia, 19 Dec 2026: yes to all 7 picks in knowledge/claude/practice-order-teardown.md (sections 4-6).
// The rule, for the questions and cards that come from Mess's own stories (app/assets/items.js, through steps.js):
//   1. A ladder per topic. Steps in story order; inside a step, "Work it out" before "Hook it on" before "Just remember".
//      A step with no question uses its card instead (gap fill). A step is done once any item on it was answered right;
//      a topic is built when every step that has items is done.
//   2. A miss comes back. In the same set, one more item on that step 3 questions later; across days, at 3 days, then 7 days
//      after the next right answer, until it has been right twice.
//   3. Built topics join the mix (nextup.js: need first, never the same topic twice, look-alikes side by side).
//   4. New ground grows from what you know: a topic linked to one you've started, except every third new topic, which comes
//      from the biggest area you haven't touched. Ties go to the topic the GMC content map names most often.
//      Before any of that, a new topic whose questions are nearly all five-option (the finals style) goes ahead of one still on the
//      older three-option ones, so a first session never opens on those (22 Dec 2026). They rejoin as BUILD rewrites them.
//   5. Topics with fewer than 3 questions skip the ladder and go straight to the mix.
// Only the ORDER changes. Nothing is hidden, nothing is scored differently. "Story order" walks one topic at a time;
// "Shuffle" is the older mixed order. Picking a topic yourself always wins: the set stays inside it.
// Pure for the same record and day: the same set comes out every time (tests/buildup.test.js).

const BU_N = 10, BU_BACK = 3, BU_GAP = 3, BU_MIN_Q = 3;
const BU_MODES = [['build', 'Build-up'], ['story', 'Story order'], ['shuffle', 'Shuffle']];
const buMode = () => { const m = db.qorder; return BU_MODES.some(([k]) => k === m) ? m : 'build'; };
const buToday = () => (window.MESS_TEST_DAY || new Date().toISOString().slice(0, 10));
const buDays = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const buPlans = () => (db.buPlan && typeof db.buPlan === 'object' && !Array.isArray(db.buPlan)) ? db.buPlan : (db.buPlan = {});
const buWords = (t) => new Set(String(t || '').toLowerCase().match(/[a-z]{4,}/g) || []);
const buRec = (n, id) => (typeof itemRec === 'function' ? itemRec(n, id) || [] : []).filter(r => r && typeof r.ok === 'boolean');
const buRight = (n, x) => buRec(n, x.id).some(r => r.ok);
const buTouched = (n, x) => buRec(n, x.id).length > 0;

// How each item is learnt: the step point its idea shares most words with (u, l or m). No learn tags: "u" (it sorts first).
function buLearn(st, x) {
  const w = buWords(x.idea || x.back || ''); let best = null, top = 0;
  for (const p of [...st.pts, ...(st.more || [])]) { const l = typeof ptLearn === 'function' ? ptLearn(p) : null; if (!l) continue; const pw = buWords(p.t); let n = 0; pw.forEach(v => { if (w.has(v)) n++; }); if (n > top) { top = n; best = l.k; } }
  return best || 'u';
}
const BU_RANK = { u: 0, l: 1, m: 2 };
// The ladder for one topic: [{ k, h, items: [{ x, kind: 'q'|'c', learn }], done }]. Each item sits on the first step that claims it.
function buLadder(n) {
  const s = typeof STORY === 'object' && STORY[n]; if (!s || typeof storySteps !== 'function' || typeof stepItems !== 'function') return [];
  const used = new Set(), out = [];
  storySteps(s).forEach((st, k) => {
    const { qs, cards } = stepItems(n, k), q = qs.filter(x => !used.has(x.id)), c = cards.filter(x => !used.has(x.id));
    q.forEach(x => used.add(x.id)); c.forEach(x => used.add(x.id));
    const items = [...q.map(x => ({ x, kind: 'q', learn: buLearn(st, x) })).sort((a, b) => BU_RANK[a.learn] - BU_RANK[b.learn]), ...c.map(x => ({ x, kind: 'c', learn: buLearn(st, x) }))];
    if (items.length) out.push({ k, h: st.h, items, done: items.some(i => buRight(n, i.x)) });
  });
  return out;
}
// The topics with Mess items, and what state each is in.
function buTopics(area) {
  const src = typeof ITEM_SRC === 'function' ? ITEM_SRC() : {};
  return Object.keys(src).filter(n => typeof STORY === 'object' && STORY[n] && (!area || area === 'All' || (typeof areaOf === 'function' && areaOf(n) === area))).sort().map(n => {
    const lad = buLadder(n), all = lad.flatMap(st => st.items), nq = all.filter(i => i.kind === 'q').length;
    return { n, lad, nq, started: all.some(i => buTouched(n, i.x)), built: lad.length > 0 && lad.every(st => st.done), short: nq < BU_MIN_Q };
  }).filter(t => t.lad.length);
}
// How often the GMC content map names a topic (pick 2: "high yield" means this, nothing guessed).
function buMla(n) {
  const c = typeof CURRICULA === 'object' && CURRICULA.gmc2026; if (!c || !c.areas) return 0;
  let k = 0; Object.values(c.areas).forEach(items => (items || []).forEach(it => { if (Array.isArray(it) && Array.isArray(it[1]) && it[1].includes(n)) k++; })); return k;
}
// Are a topic's questions finals style? At least 4 in 5 have five options.
const buFive = (i) => i.kind === 'q' && (i.x.opts || []).length >= 5;
const buReady = (t) => { const q = t.lad.flatMap(st => st.items).filter(i => i.kind === 'q'); return q.length > 0 && q.filter(buFive).length / q.length >= .8 ? 1 : 0; };
// A Practice question for an item (the same shape as itemQs), or a card to turn over.
function buQ(n, i) {
  const x = i.x, area = typeof areaOf === 'function' ? areaOf(n) : '';
  if (i.kind === 'c') return { id: 'bc-' + n + '-' + x.id, kind: 'CARD', topic: area, tp: n, stem: x.front, front: x.front, back: x.back, opts: [], a: -1, item: { n, id: x.id, step: x.step } };
  return { id: 'it-' + n + '-' + x.id, kind: 'SBA', topic: area, tp: n, stem: x.stem + (x.task ? ' ' + x.task : ''), opts: x.opts, a: x.a, why: x.idea, optWhy: x.why, ...qxMore(x), item: { n, id: x.id, step: x.step } };
}
// Pick the item to ask on a step: a question not yet met (five options before three), then one missed, then a card, then anything.
function buPick(n, st, not) {
  const ok = st.items.filter(i => !not || !not.has(i.x.id)), q = ok.filter(i => i.kind === 'q');
  return q.find(i => buFive(i) && !buTouched(n, i.x)) || q.find(i => !buTouched(n, i.x)) || q.find(i => { const r = buRec(n, i.x.id); return r.length && !r[r.length - 1].ok; }) || ok.find(i => i.kind === 'c') || q[0] || null;
}
// Misses that are due again today.
function buDue(day) {
  const P = buPlans(); return Object.keys(P).sort().filter(key => { const p = P[key]; if (!p || !p.d) return false; const gap = buDays(p.d, day); return p.r ? gap >= 7 : gap >= 3; });
}
// The next new topic, and why: { t, from } (from = the known topic it grows from, '' for the biggest untouched area or a first topic).
function buNewPick(fresh, known, rel, mla) {
  if (!fresh.length) return { t: null, from: '' };
  if (!known.length) return { t: fresh.slice().sort(mla)[0], from: '' };
  if (((db.buNew || 0) + 1) % 3 !== 0) { for (const t of fresh.slice().sort(mla)) { const k = known.find(x => rel(x.n, t.n)); if (k) return { t, from: k.n }; } }
  const area = (t) => typeof areaOf === 'function' ? areaOf(t.n) : '', touched = new Set(known.map(area)), size = {}; fresh.forEach(t => { const a = area(t); size[a] = (size[a] || 0) + 1; });
  const big = fresh.filter(t => !touched.has(area(t))); return { t: (big.length ? big : fresh).slice().sort((a, b) => buReady(b) - buReady(a) || size[area(b)] - size[area(a)] || mla(a, b))[0], from: '' };
}
// The set. Returns [{ q, why, k, of, h, learn }], why one of 'back' | 'layer' | 'mix' | 'new'.
function buSession(area, mode, cap) {
  mode = mode || buMode(); cap = cap || BU_N; const day = buToday(), ts = buTopics(area); if (!ts.length) return [];
  const out = [], seen = new Set(), add = (t, st, i, why) => { if (!i) return false; const key = t.n + '|' + i.x.id; if (seen.has(key)) return false; seen.add(key); if (why === 'new' && out.some(o => o.n === t.n)) why = 'layer'; out.push({ q: buQ(t.n, i), why, k: st.k, of: t.lad.length, h: st.h, idx: t.lad.indexOf(st), learn: i.learn, n: t.n }); return true; };
  const byN = Object.fromEntries(ts.map(t => [t.n, t]));
  if (mode === 'story') {
    const order = [...ts.filter(t => t.started && !t.built), ...ts.filter(t => !t.started).sort((a, b) => buReady(b) - buReady(a) || a.n.localeCompare(b.n)), ...ts.filter(t => t.built)];
    for (const t of order) { for (const st of t.lad) { if (out.length >= cap) break; if (!st.done || t.built) add(t, st, buPick(t.n, st), 'layer'); } if (out.length >= cap) break; }
    return out;
  }
  // 1. Back: misses due today, one item on the same step (another one where there is one).
  for (const key of buDue(day)) { if (out.filter(o => o.why === 'back').length >= BU_BACK) break; const [n, k] = [key.slice(0, key.lastIndexOf('|')), +key.slice(key.lastIndexOf('|') + 1)], t = byN[n], st = t && t.lad.find(s => s.k === k); if (st) add(t, st, buPick(n, st, new Set([buPlans()[key].id])) || buPick(n, st), 'back'); }
  // 2. Layers: the next undone steps of topics on the go, most recently answered first.
  const lastOn = (t) => t.lad.flatMap(st => st.items).reduce((m, i) => { const r = buRec(t.n, i.x.id); return r.length && r[r.length - 1].d > m ? r[r.length - 1].d : m; }, '');
  const going = ts.filter(t => t.started && !t.built && !t.short).sort((a, b) => lastOn(b).localeCompare(lastOn(a)) || a.n.localeCompare(b.n));
  const L = []; going.forEach(t => t.lad.filter(st => !st.done).slice(0, 3).forEach((st, j) => L.push({ t, st, j })));
  L.sort((a, b) => a.j - b.j);
  // 3. New ground: linked to what you know; every third from the biggest untouched area. Nothing started: the most-named topic with finals-style questions.
  const fresh = ts.filter(t => !t.started && !t.short), known = ts.filter(t => t.started), rel = typeof nextRel === 'function' ? nextRel : () => false;
  const mla = (a, b) => buReady(b) - buReady(a) || buMla(b.n) - buMla(a.n) || a.n.localeCompare(b.n);
  const pickNew = buNewPick(fresh, known, rel, mla).t;
  // 4. Mix: built topics and short ones, need first (nextup.js).
  const pool = ts.filter(t => t.built || (t.short && t.started)).flatMap(t => t.lad.flatMap(st => st.items.filter(i => i.kind === 'q').map(i => ({ t, st, i }))));
  const rate = {}, M = typeof nextUp === 'function' && typeof qNeed === 'function' ? nextUp(pool, { need: (o) => qNeed(buQ(o.t.n, o.i), rate), topic: (o) => o.t.n, rel }).map(r => r.item) : pool;
  // Weave: back first, then layer, layer, mix; the new topic comes in fifth (or at once if there is nothing else).
  let li = 0, mi = 0; const newAt = out.length + (L.length || M.length ? 4 : 0), newT = pickNew, newSteps = newT ? newT.lad.slice(0, known.length ? 1 : 3) : [];
  const pat = ['layer', 'layer', 'mix'];
  for (let g = 0; out.length < cap && g < 4000; g++) {
    if (newT && newSteps.length && out.length >= newAt) { const st = newSteps.shift(); add(newT, st, buPick(newT.n, st), 'new'); continue; }
    const want = pat[g % 3]; let did = false;
    if (want === 'layer' && li < L.length) did = add(L[li].t, L[li].st, buPick(L[li].t.n, L[li].st), 'layer'), li++;
    else if (want === 'mix' && mi < M.length) did = add(M[mi].t, M[mi].st, M[mi].i, 'mix'), mi++;
    else if (li < L.length) did = add(L[li].t, L[li].st, buPick(L[li].t.n, L[li].st), 'layer'), li++;
    else if (mi < M.length) did = add(M[mi].t, M[mi].st, M[mi].i, 'mix'), mi++;
    else if (!(newT && newSteps.length)) break;
  }
  // Still room: carry on up the new topic's ladder, then the next new topic, in the same order of choice.
  const more = newT ? [newT, ...fresh.filter(t => t !== newT).sort(mla)] : fresh.slice().sort(mla);
  for (const t of more) { for (const st of t.lad) { if (out.length >= cap) break; add(t, st, buPick(t.n, st), 'new'); } if (out.length >= cap) break; }
  return out;
}

// ---------- in Practise
// The set is fixed when it starts (like qOrder), so "question 3 of 10" never moves; a miss only adds one item 3 places on.
// The whole Mess set for "All" is 10 long. An area you pick is all of it, in build-up order. Questions that aren't from a Mess story
// (your own, a pack's, the older built-in ones) still come: all of them for an area, the two most in need for "All".
function buBuild(area, mode) {
  mode = mode || buMode(); if (mode === 'shuffle') return [];
  const all = !area || area === 'All', rate = {}, other = allQs().filter(x => !x.item && (all || x.topic === area));
  const ord = typeof nextUp === 'function' ? nextUp(other, { need: (x) => qNeed(x, rate), topic: (x) => x.topic || '' }).map(r => r.item) : other, keep = all ? ord.slice(0, 2) : ord;
  const s = buSession(area, mode, all ? BU_N - keep.length : 1e4); if (!s.length) return [];
  return [...s, ...keep.map(x => ({ q: x, why: 'mix', n: x.tp || '', k: -1, idx: -1, of: 0, h: '', learn: 'u' }))];
}
function buStart(area) {
  const q = ui.q; q.bu = null; const mode = buMode(); if ((q.extra || []).length) return false;
  const list = buBuild(area, mode); if (!list.length) return false;
  q.only = list.map(o => o.q); q.bu = { mode, at: {}, list: q.only }; list.forEach(o => { q.bu.at[qKey(o.q)] = o; });
  if (list.some(o => o.why === 'new')) db.buNew = (db.buNew || 0) + 1;
  return true;
}
// After an answer: keep the plan for that step, and in the set, one more on the step 3 questions on.
function buAnswered(Q, ok) {
  const it = Q && Q.item, q = ui.q; if (!it || typeof stepOf !== 'function') return; const k = stepOf(it.n, it.step); if (k < 0) return;
  const P = buPlans(), key = it.n + '|' + k, day = buToday();
  if (!ok) { P[key] = { d: day, r: 0, id: Q.kind === 'CARD' ? 'card:' + it.id.replace(/^card:/, '') : it.id }; }
  else if (P[key] && buDays(P[key].d, day) > 0) { P[key].r = (P[key].r || 0) + 1; P[key].d = day; if (P[key].r >= 2) delete P[key]; }
  if (ok || !buOn()) return;
  const t = buTopics('All').find(x => x.n === it.n), st = t && t.lad.find(s => s.k === k); if (!st) return;
  const inSet = new Set(q.only.map(x => x.item && x.item.n === it.n ? x.item.id : null)), i = buPick(it.n, st, new Set([...inSet, it.id].filter(Boolean)));
  if (!i) return; const B = buQ(it.n, i), at = Math.min(q.only.length, q.i + 1 + BU_GAP); q.only.splice(at, 0, B); (q.bu.extra = q.bu.extra || new Set()).add(B);
  q.bu.at[qKey(B)] = { q: B, why: 'back', k, of: t.lad.length, h: st.h, idx: t.lad.indexOf(st), learn: i.learn, n: it.n }; q.bu.back = q.i;
}
// A set started elsewhere (Test me on this, a topic's questions) is not a build-up set, even if q.bu is left over.
// "Question 3 of 10" stays out of 10: a question added because one was missed (buildup.js) is called extra and never moves the count.
const qExtra = () => buOn() && ui.q.bu.extra || new Set();
const qPlace = (l, w) => { const x = qExtra(), i = ui.q.i, before = l.slice(0, i).filter(q => x.has(q)).length, n = l.length - x.size; return x.has(l[i]) ? `EXTRA · ${i - before} OF ${n} DONE` : `${w}${i + 1 - before} OF ${n}`; };
// The same count for Home and the bar that waits for you: "5 of 10", as the question itself says it.
const qAt = (l) => qPlace(l, '').replace(/^EXTRA · /, '').replace(' OF ', ' of ').replace(' DONE', ' done');
const buOn = () => !!(ui.q.bu && ui.q.only && ui.q.bu.list === ui.q.only);
const BU_IC = { back: 'M3 5h6v1h-6zM2 4h1v3h-1zM3 3h1v1h-1zM3 7h1v1h-1zM4 2h1v1h-1zM4 8h1v1h-1z', mix: 'M1 3h3v1h1v1h1v1h1v1h1v1h1v1h-2v-1h-1v-1h-1v-1h-1v-1h-1v-1h-2zM1 8h3v-1h1v-1h1v1h-1v1h-1v1h-3zM7 4h1v-1h2v1h-2v1h-1zM9 2h1v1h-1zM9 9h1v1h-1zM10 3h1v1h-1zM10 8h1v1h-1z', new: 'M3 1h1v10h-1zM4 1h5v1h1v2h-1v1h-5z' };
const buIco = (o) => o.why === 'layer' && typeof learnIco === 'function' && LEARN[o.learn] ? learnIco(o.learn, 14) : `<svg class="lpx" viewBox="0 0 12 12" width="14" height="14" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${BU_IC[o.why] || BU_IC.mix}"/></svg>`;
const buName = (n) => { const t = typeof TOPICS === 'object' && TOPICS.get ? TOPICS.get(n) : null; return t && t.name || n; };
function buChip(o) {
  // The same words before and after answering, so nothing above the question moves; its topic is under the answers (itemWhere).
  if (!o) return ''; const t = BU_WHY[o.why] || BU_WHY.mix;
  if (o.idx < 0) return `<span class="buchip bu-mix k-u" title="Why this one is next">${buIco(o)}<span>${esc(t)}</span></span>`;
  return `<button class="buchip bu-${o.why} k-${o.learn || 'u'}" data-a="buwhy" aria-haspopup="dialog" title="Why this one is next">${buIco(o)}<span>${esc(t)}</span></button>`;
}
const BU_OFFICIAL = '<p class="s m">Official practice papers: <a href="https://www.medschools.ac.uk/for-students/medical-licensing-assessment/practice-exam-for-the-ms-akt/" target="_blank" rel="noopener">the MS AKT practice exam, from the Medical Schools Council ↗</a></p>';
const BU_WHY = { layer: 'Next layer', back: 'Coming back', mix: 'Mixed in', new: 'New ground' };
function buStrip() {
  const q = ui.q, list = pool(); if (!buOn()) return '';
  const cells = list.slice(q.i, q.i + 10).map((Q, j) => { const o = q.bu.at[qKey(Q)] || { why: 'mix' }; return `<i class="bu-${o.why} k-${o.learn || 'u'}${j === 0 ? ' now' : ''}" title="${BU_WHY[o.why] || ''}">${buIco(o)}</i>`; }).join('');
  return `<div class="bustrip" role="img" aria-label="What's coming: ${esc([...new Set(list.slice(q.i, q.i + 10).map(Q => (BU_WHY[(q.bu.at[qKey(Q)] || {}).why] || 'Mixed in').toLowerCase()))].join(', '))}">${cells}</div>`;
}
function buMissBox(Q) {
  const q = ui.q, it = Q && Q.item, o = buOn() && q.bu.at[qKey(Q)]; if (!it || !o || typeof stepOf !== 'function' || stepOf(it.n, it.step) < 0) return '';
  const later = q.bu.back === q.i, found = Q.kind !== 'CARD' && typeof autoFixHTML === 'function' && !!autoFixHTML(q);
  return `<div class="bumiss" role="status"><b>Not this time. Here's the plan:</b><ol><li><span>Now</span>${found ? 'Read the step below' : `Read step ${o.idx + 1}, ${esc(o.h)}`}</li>${later ? `<li><span>In ${BU_GAP} questions</span>One more on this step</li>` : ''}<li><span>Then</span>Back in 3 days, and again 7 days after you get it right</li></ol>${found ? '' : `<button class="btn sm" data-a="stepopen" aria-haspopup="dialog">Read step ${o.idx + 1}</button>`}</div>`;
}
function buCardHTML(Q) {
  const q = ui.q, list = pool(), o = buOn() && q.bu.at[qKey(Q)], shown = q.pick !== null && q.pick !== undefined, flip = shown || q.flip === q.i;
  return `${qTop(typeof sugBtn === 'function' ? sugBtn(Q.item.n, 'card.' + String(Q.item.id).replace(/^card:/, ''), 'card') : '')}${buStrip()}<div class="cols"><section class="c3" data-rd="b${esc(Q.id)}${flip ? '|b' : ''}" style="max-width:760px"><div class="row mono s m" style="justify-content:space-between"><span>${qPlace(list, '')} · CARD · SCORE ${q.score}</span>${buChip(o)}</div><div class="card bucard rdable"><p class="bufront"${flip ? '' : ' data-rdl=""'}>${esc(Q.front)}</p>${flip ? `<p class="buback" data-rdl="">${esc(Q.back)}</p>` : ''}</div>${typeof itemWhere === 'function' ? itemWhere(Q) : ''}${!flip ? `<p class="s m">Say it in your head first.</p><div class="row" style="gap:8px"><button class="btn pri" data-a="buflip">Show the answer</button></div>` : !shown ? `<div class="row" style="gap:8px;margin-top:12px"><button class="btn" data-a="bucard" data-v="0">Not yet</button><button class="btn pri" data-a="bucard" data-v="1">Got it</button></div>` : `${q.pick ? '' : buMissBox(Q)}<div class="row qnextr"><button class="btn pri" data-a="qnext">${q.i >= list.length - 1 ? 'Finish' : 'Next question'}</button></div>`}</section></div>`;
}
// "On Asthma, then COPD and 2 more": the topics in the set, in the order they come.
function buOnLine(s) { const ns = [...new Set(s.map(o => o.n).filter(Boolean))].map(buName); return ns.length ? 'On ' + ns[0] + (ns.length === 2 ? ' and ' + ns[1] : ns.length === 3 ? ', ' + ns[1] + ' and ' + ns[2] : ns.length > 3 ? ', ' + ns[1] + ' and ' + (ns.length - 2) + ' more' : '') : ''; }
function buStartHTML(base) {
  const mode = buMode(), s = buBuild('All', mode);
  const seg0 = `<div class="seg2 buseg" role="radiogroup" aria-label="Order of questions">${BU_MODES.map(([k, l]) => `<button role="radio" aria-checked="${k === mode}" class="seg${k === mode ? ' on' : ''}" data-a="buorder" data-v="${k}">${l}</button>`).join('')}</div>`;
  const say = { build: 'Each question builds on the last. Misses come back.', story: 'One topic at a time, in story order.', shuffle: 'A mix of everything, weakest first.' }[mode], segSay = `<p class="s m busay">${say}</p>`;
  const seg = seg0 + segSay;
  if (!s.length) return base.replace('<div style="max-width:720px">', `<div style="max-width:720px">${seg}`);
  const mins = Math.max(1, Math.round(s.length * 1.2)), cnt = (w) => s.filter(o => o.why === w).length, parts = [['layer', 'next layers'], ['back', 'coming back'], ['mix', 'mixed in'], ['new', 'new ground']].filter(([w]) => cnt(w)).map(([w, l]) => `<span class="bu-${w} k-u">${buIco({ why: w, learn: 'u' })}${cnt(w)} ${l}</span>`).join('');
  const strip = `<div class="bustrip bubig" aria-hidden="true">${s.map((o, j) => `<i class="bu-${o.why} k-${o.learn || 'u'}${j === 0 ? ' now' : ''}">${buIco(o)}</i>`).join('')}</div>`;
  return `<div style="max-width:720px" class="bustart">${seg0}<h1>Up next: ${s.length} ${s.length === 1 ? 'question' : 'questions'}</h1><p class="m buabout">About ${mins} minute${mins === 1 ? '' : 's'}. ${esc(buOnLine(s))}. <button class="tlink" data-a="buwhy" aria-haspopup="dialog">Why this order</button></p>${strip}<p class="row s m bukey">${parts}</p><div class="row"><button class="btn pri big" data-a="qgo" data-v="All">Start</button><button class="btn big" data-a="qstage" data-v="topic">Pick a topic instead</button></div><p class="s m buexam"><button class="tlink" data-a="mode" data-v="Exam">Sit a timed paper</button> with the answers at the end</p><p class="s m bumine">${qN(qHave('All'))} so far. <button class="tlink" data-a="impq">+ Add your own</button> from ChatGPT, NotebookLM or a spreadsheet</p></div>`;
}
{
  const base = questions;
  // eslint-disable-next-line no-global-assign
  questions = function () {
    const q = ui.q;
    if (q.stage === 'start' && !(q.extra || []).length) return buStartHTML(base());
    // The official papers line moves to the topic list in Build-up, so the start screen fits a phone without scrolling.
    if (q.stage === 'topic' && buMode() !== 'shuffle' && !(q.extra || []).length) return base() + BU_OFFICIAL.replace('class="s m"', 'class="s m" style="margin-top:22px"');
    if (q.stage !== 'session' || !buOn()) return base();
    const Q = pool()[q.i]; if (Q && Q.kind === 'CARD') return buCardHTML(Q);
    let h = base(); const o = Q && q.bu.at[qKey(Q)];
    h = h.replace('<div class="cols">', buStrip() + '<div class="cols">');
    if (o) h = h.replace(/(<div class="row mono s m" style="justify-content:space-between"><span>QUESTION [^<]*<\/span>)/, '$1' + buChip(o));
    const ans = q.pick !== null && q.pick !== undefined;
    if (ans && Q && q.pick !== Q.a) { const m = buMissBox(Q); h = h.includes('<div class="autofix"') ? h.replace('<div class="autofix"', m + '<div class="autofix"') : h.replace('<div class="row qnextr">', m + '<div class="row qnextr">'); }
    return h;
  };
}
Object.assign(act, {
  buorder: (v) => { if (!BU_MODES.some(([k]) => k === v)) return; db.qorder = v; save(); render(); },
  buflip: () => { ui.q.flip = ui.q.i; render(); },
  bucard: (v) => { const q = ui.q, Q = pool()[q.i]; if (!Q || Q.kind !== 'CARD' || (q.pick !== null && q.pick !== undefined)) return; const ok = v === '1'; q.pick = ok ? 1 : 0; if (ok) q.score++; if (typeof itemLogged === 'function') itemLogged(Q.item.n, 'card:' + Q.item.id.replace(/^card:/, ''), ok); buAnswered(Q, ok); save(); render(); }
});
{
  const g = act.qgo; act.qgo = (v) => { ui.q.only = null; ui.q.bu = null; ui.q.flip = null; if (!(ui.q.extra || []).length) buStart(v); return g(v); };
  const p = act.qpick; act.qpick = (v) => { const q = ui.q, was = q.pick, C = pool()[q.i]; if (C && C.kind === 'CARD') return; p(v); const Q = pool()[q.i]; if (was === null && q.pick !== null && Q && buOn()) { buAnswered(Q, q.pick === Q.a); save(); render(); } };
}

// ---------- "Why this order": the rules, the order switch, the ladder of the topic you're on, and where you've been (slice 2)
// One sheet, opened from the start screen and from the why chip in a set, so the start screen still fits a phone.
const buMla2 = (a, b) => buReady(b) - buReady(a) || buMla(b.n) - buMla(a.n) || a.n.localeCompare(b.n);
// The topic whose ladder is shown: the one the next set climbs, else the one last answered, else the next new one.
function buFocus(ts) {
  const set = buBuild('All', 'build'), on = set.find(o => o.why === 'layer' || o.why === 'back') || set.find(o => o.why === 'new');
  if (on && ts.some(t => t.n === on.n)) return on.n;
  const go = ts.filter(t => t.started).sort((a, b) => buLastOn(b).localeCompare(buLastOn(a)))[0]; return go ? go.n : (ts.filter(t => !t.short).sort(buMla2)[0] || ts[0] || {}).n || '';
}
const buLastOn = (t) => t.lad.flatMap(st => st.items).reduce((m, i) => { const r = buRec(t.n, i.x.id); return r.length && r[r.length - 1].d > m ? r[r.length - 1].d : m; }, '');
function buLadderHTML(t) {
  if (!t) return ''; const done = t.lad.filter(st => st.done).length, next = t.lad.find(st => !st.done);
  const row = (st, i) => { const c = { u: 0, l: 0, m: 0 }; st.items.forEach(x => c[x.learn]++); const nq = !st.items.some(x => x.kind === 'q');
    return `<li class="${st.done ? 'bok' : ''}${st === next ? ' bnow' : ''}${nq ? ' bnq' : ''}"><span class="bun">${i + 1}</span><span class="buh">${st === next ? `<b>${esc(st.h)}</b> · next` : esc(st.h)}</span><span class="s m bukind">${{ u: 'work it out', l: 'hook it on', m: 'just remember' }[['u', 'l', 'm'].reduce((a, k) => c[k] > c[a] ? k : a)]}</span></li>`; };
  const rows = t.lad.map(row), cut = 8;
  return `<section class="busec"><div class="row bush"><h3>${esc(buName(t.n))}, step by step</h3><span class="s m">${done} of ${t.lad.length} built</span></div><p class="s m bunote">The words on the right say how each step is best learned. A dashed number has no question yet, so the step's card is used.</p><ol class="buladder">${rows.slice(0, cut).join('')}</ol>${rows.length > cut ? `<details class="dd ddinline"><summary class="tlink s">${rows.length - cut} more step${rows.length - cut === 1 ? '' : 's'} ▾</summary><ol class="buladder" start="${cut + 1}">${rows.slice(cut).join('')}</ol></details>` : ''}</section>`;
}
function buAreasHTML(ts) {
  const known = ts.filter(t => t.started), fresh = ts.filter(t => !t.started && !t.short), np = buNewPick(fresh, known, typeof nextRel === 'function' ? nextRel : () => false, buMla2);
  const area = (t) => (typeof areaOf === 'function' && areaOf(t.n)) || 'Other', by = {}; ts.forEach(t => { (by[area(t)] = by[area(t)] || []).push(t); });
  const nextA = np.t ? area(np.t) : '';
  const cells = Object.keys(by).sort((a, b) => (b === nextA) - (a === nextA) || by[b].filter(t => t.started).length - by[a].filter(t => t.started).length || a.localeCompare(b)).map(a => {
    const L = by[a], bt = L.filter(t => t.built).length, on = L.filter(t => t.started && !t.built).length, nx = a === nextA;
    return `<div class="buarea${nx ? ' next' : ''}"><span class="buat"><b>${esc(a)}</b><span class="s m">${bt + on} of ${L.length}</span></span>${nx ? `<span class="s bunext">Next new ground: ${esc(buName(np.t.n))}${np.from ? ', grows from ' + esc(buName(np.from)) : ''}</span>` : ''}<span class="bubar" aria-hidden="true">${bt ? `<i class="bt" style="width:${bt / L.length * 100}%"></i>` : ''}${on ? `<i class="on" style="width:${on / L.length * 100}%"></i>` : ''}</span></div>`; }).join('');
  return `<section class="busec"><div class="row bush"><h3>Where you've been</h3><span class="s m">by area</span></div><p class="row s m bulegend"><span><i class="bt"></i>Built, now mixed in</span><span><i class="on"></i>On the way up</span><span><i></i>Not met yet</span></p><div class="buareas">${cells}</div><p class="s m bunote">Counts topics that have Mess questions. Worked out from your answers, on this device.</p></section>`;
}
function buWhyHTML() {
  const ts = buTopics('All'), mode = buMode(), f = ts.find(t => t.n === buFocus(ts));
  const rule = (w, h, p) => `<div class="burule"><span class="buic bu-${w} k-u">${buIco({ why: w, learn: 'u' })}</span><div><h3>${h}</h3><p>${p}</p></div></div>`;
  return `<div class="mbox ibox buwhy"><div class="ihead"><h2 id="buwhyhd" tabindex="-1">Why this order</h2><button class="btn sm" data-a="buwhyshut" aria-label="Close" title="Close">×</button></div>
<p class="s m" style="margin:0 0 8px">Mess picks each question from your own answers, on this device. You can always pick a topic yourself instead.</p>
${rule('layer', 'Next layer', 'A topic goes in story order, one step further each time you get one right. Inside a step, working it out comes before the facts to learn by heart.')}
${rule('back', 'Coming back', 'Miss one and you get the step to read, one more on it a few questions later, then it comes back after 3 days and 7 days.')}
${rule('mix', 'Mixed in', 'Once every step of a topic has had a right answer, it gets mixed with the others, look-alikes side by side, so you learn to tell them apart.')}
${rule('new', 'New ground', 'The next new topic grows from one you know. Every third comes from the biggest area you haven’t touched. Topics with five-option, finals-style questions come first, then the ones the GMC content map names most.')}
<div class="burule"><span></span><div><h3>Order</h3><div class="seg2" role="radiogroup" aria-label="Order of questions">${BU_MODES.map(([k, l]) => `<button role="radio" aria-checked="${k === mode}" class="seg${k === mode ? ' on' : ''}" data-a="buorder" data-v="${k}">${l}</button>`).join('')}</div></div></div>
${f ? buLadderHTML(f) : ''}${ts.length ? buAreasHTML(ts) : ''}
<div class="row stepfoot"><button class="btn pri" data-a="buwhyshut">Done</button></div></div>`;
}
function buPaint() {
  let m = document.getElementById('buwhybox');
  if (!ui.buWhy) { if (m) m.remove(); return; }
  if (!m) {
    m = document.createElement('div'); m.id = 'buwhybox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'buwhyhd'); document.body.appendChild(m);
    m.addEventListener('click', (e) => { if (e.target === m) act.buwhyshut(); });
  }
  const top = (m.querySelector('.buwhy') || {}).scrollTop || 0; m.innerHTML = buWhyHTML(); const box = m.querySelector('.buwhy'); if (box) box.scrollTop = top;
}
Object.assign(act, {
  buwhy: () => { const a = document.activeElement; ui.buWhyFrom = a && a.dataset && a.dataset.a === 'buwhy' ? a : null; ui.buWhy = true; buPaint(); const h = document.getElementById('buwhyhd'); if (h) h.focus({ preventScroll: true }); },
  buwhyshut: () => { ui.buWhy = false; buPaint(); const f = ui.buWhyFrom && ui.buWhyFrom.isConnected ? ui.buWhyFrom : document.querySelector('[data-a="buwhy"]'); ui.buWhyFrom = null; if (f) try { f.focus({ preventScroll: true }); } catch (e) { } }
});
// The order switch inside the sheet redraws the sheet too; leaving Practice closes it.
{ const g = act.buorder; act.buorder = (v) => { g(v); if (ui.buWhy) buPaint(); }; }
{ const g = act.go; act.go = (v) => { if (ui.buWhy) { ui.buWhy = false; buPaint(); } return g(v); }; }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ui.buWhy) act.buwhyshut(); });
