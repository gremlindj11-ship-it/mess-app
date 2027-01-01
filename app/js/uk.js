// Mess · uk.js · Lines whose only source isn't about UK practice wait behind a tap: "UK practice not checked yet" (Sofia, 29 Dec 2026: "Hide behind a
// warning"). The content build marks them "uk": 0. This runs straight after the stories and questions load and before anything reads them: it LIFTS
// every marked line out of STORIES into UK_KEPT, so search, the pets, reading aloud, Ask, symptoms, the last page and anything added later never
// see one. Only the story page can show them (ukStep and ukIdea below, called by story.js), and the warning stays while they are open.
// Marks: a point { t, uk: 0 } in pts, more, remember or explain.check · a whole table, flow, predict or explain · bridge_uk, idea_uk · a learn
// reason or hook. A chart with one box missing could mislead, so tables and charts wait whole. Questions and cards marked uk: 0 are held back, as is a copy
// of such a card in the student's own deck: nothing is deleted, and it is due again once the mark comes off. Facts for Ask: ukFacts (grounding.js).
// A step keeps its place and heading, so what they have read still counts. Tests: tests/uk-check.test.js.
const UK_KEPT = new Map(), UK_CARDS = new Set(); // name -> { idea, steps: [{ pts, more, table, flow }], n } · the fronts of the cards held back
const ukNo = (x) => !!x && typeof x === 'object' && x.uk === 0;
const ukKey = (t) => String(typeof t === 'string' ? t : t && t.t || '').replace(/\s*\[[^\]]{2,120}\]\s*$/, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function ukLift(S) {
  const rows = new Set(), list = Object.entries(S || {}).filter(([, s]) => s && typeof s === 'object' && Array.isArray(s.steps));
  for (const [n, s] of list) {
    const said = new Set(), out = { idea: '', steps: [], n: 0 }, note = (p) => { for (const t of [p, p && p.full]) { const k = ukKey(t); if (k) said.add(k); } if (p && p.r != null) rows.add(n + '#' + p.r); };
    for (const st of s.steps) if (st) for (const p of [...(st.pts || []), ...(st.more || [])]) if (ukNo(p)) note(p);
    for (const p of [...(s.remember || []), ...(s.explain && s.explain.check || [])]) if (ukNo(p)) note(p);
    // The same words said again without a mark (a last-page line, say) are the same line, so they wait too.
    const bad = (p) => ukNo(p) || said.has(ukKey(p)), take = (o, k) => { if (!Array.isArray(o[k])) return []; const l = o[k].filter(bad); if (l.length) o[k] = o[k].filter(p => !bad(p)); return l; };
    for (const st of s.steps) {
      const w = { pts: [], more: [], table: null, flow: null }; out.steps.push(w); if (!st) continue; w.pts = take(st, 'pts'); w.more = take(st, 'more');
      for (const k of ['table', 'flow']) if (ukNo(st[k])) { w[k] = st[k]; delete st[k]; }
      if (st.bridge && (st.bridge_uk === 0 || said.has(ukKey(st.bridge)))) delete st.bridge;
      out.n += w.pts.length + w.more.length + (w.table ? 1 : 0) + (w.flow ? 1 : 0);
    }
    if (s.idea && (s.idea_uk === 0 || said.has(ukKey(s.idea)))) { out.idea = s.idea; s.idea = ''; out.n++; }
    out.n += take(s, 'remember').length;
    if (ukNo(s.predict)) delete s.predict;
    if (s.explain && (ukNo(s.explain) || (s.explain.check || []).some(bad))) delete s.explain; // an answer list with one part missing would mark them wrong
    if (out.n) UK_KEPT.set(n, out);
  }
  // A reason or a hook that quotes a waiting line, from any story
  for (const [, s] of list) for (const st of s.steps) if (st) for (const p of [...(st.pts || []), ...(st.more || [])]) if (p && p.learn && (ukNo(p.learn) || ukNo(p.learn.trick) || (Array.isArray(p.learn.at) ? p.learn.at : []).some(a => a && rows.has(a.n + '#' + a.row)))) delete p.learn;
}
function ukItems(I) {
  for (const x of Object.values(I || {})) { if (!x || typeof x !== 'object') continue;
    if (Array.isArray(x.cards)) { x.cards.filter(ukNo).forEach(c => UK_CARDS.add(c.front)); x.cards = x.cards.filter(c => !ukNo(c)); }
    if (Array.isArray(x.questions)) x.questions = x.questions.filter(q => !ukNo(q)); }
}
const ukFacts = () => { if (typeof EVIDENCE === 'object' && EVIDENCE) for (const k of Object.keys(EVIDENCE)) if (Array.isArray(EVIDENCE[k]) && EVIDENCE[k].some(ukNo)) EVIDENCE[k] = EVIDENCE[k].filter(x => !ukNo(x)); };
if (typeof STORIES === 'object') ukLift(STORIES);
if (typeof ITEMS === 'object') ukItems(ITEMS);
// ---------- the story page. One quiet row at the end of a step, however many lines wait there.
const UK_SAY = 'UK practice not checked yet';
const UK_OPEN = new Set(); // the rows opened on this visit, so a redraw leaves them open
if (typeof document === 'object') document.addEventListener('toggle', (e) => { const d = e.target; if (d.dataset && d.dataset.uk) UK_OPEN[d.open ? 'add' : 'delete'](d.dataset.uk); }, true);
// A story's only emergency wording stays on the page even with no UK source ({ t, uk: 'open' } on the point), with the same words beside it. The same line
// on the last page gets it too, without a mark of its own.
const ukSoft = (p, n) => { const k = ukKey(p); return !!k && STORY[n] && ((p && p.uk === 'open') || (STORY[n].steps || []).some(st => st && [...(st.pts || []), ...(st.more || [])].some(x => x && x.uk === 'open' && (ukKey(x) === k || ukKey(x.full) === k)))) ? ` <small class="uksoft">${UK_SAY}</small>` : ''; };
const ukFold = (topic, id, n, html) => `<details class="ukw" id="${id}" data-uk="${esc(topic + '#' + id)}"${UK_OPEN.has(topic + '#' + id) ? ' open' : ''}><summary><span>${n} ${n === 1 ? 'line' : 'lines'}: ${UK_SAY}</span></summary><div class="ukin"><p class="ukwarn" role="note"><b>${UK_SAY}.</b> The source isn't about the UK, so what is done here may differ.</p>${html}</div></details>`;
function ukStep(n, k) {
  const w = typeof STORY === 'object' && STORY[n] && (UK_KEPT.get(n) || { steps: [] }).steps[k]; if (!w) return ''; const l = [...w.pts, ...w.more], c = l.length + (w.table ? 1 : 0) + (w.flow ? 1 : 0); if (!c) return '';
  const seen = new Set(); return ukFold(n, 'uk' + k, c, `${l.length ? `<ul class="nlist">${l.map(p => `<li>${storyText(ptFull(p) || ptT(p), n, seen)}</li>`).join('')}</ul>` : ''}${w.flow ? storyFlow(w.flow, n, seen) : ''}${w.table ? storyTable(w.table, n, seen) : ''}`);
}
const ukIdea = (n) => { const w = typeof STORY === 'object' && STORY[n] && UK_KEPT.get(n); return w && w.idea ? ukFold(n, 'ukidea', 1, `<p>${storyText(w.idea, n, new Set())}</p>`) : ''; };
