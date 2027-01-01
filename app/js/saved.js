// Mess · saved.js · "Explain it" cards that came from a story, and keeping them true to it. Loaded just after Mess opens (boot.js).
// Rules F9 and F10 (Sofia, 30 Dec 2026: "RULES hardcoded"): a saved card follows its story. Reworded there, it changes here and keeps its
// dates. Held or taken off there, it is set aside (db.cardsOff), never deleted, and comes back if the story does. A card the student has
// edited is theirs and is never touched. A card saved before 30 Dec doesn't say where it came from (`xc`), so it is left alone too, bar three.
const xcGet = (x) => { const s = x && Object.hasOwn(STORY, x.n) && STORY[x.n], e = s && s[x.k === 2 ? 'explain2' : 'explain']; return e && typeof e.q === 'string' && e.q && Array.isArray(e.check) && e.check.length && e.check.every(c => typeof c === 'string') ? e : null; };
const xcBack = (e) => e.check.slice(0, 4).map(c => '• ' + c).join('\n');
const xcTheirs = (c) => c.f !== c.xc.f || c.b !== c.xc.b;
const xcFill = (c, e) => { c.f = c.xc.f = e.q; c.b = c.xc.b = xcBack(e); c.kind = 'explain'; c.check = e.check.slice(0, 4); };
// The story's explain cards: due in a week, said or typed, then checked against a short list.
function explainSave(n, s, due) {
  const own = STORY[n] === s; let did = 0;
  [1, 2].forEach(k => {
    const e = own ? xcGet({ n, k }) : k === 1 && s.explain; if (!e || !e.q || !Array.isArray(e.check) || !e.check.length) return;
    if ((db.cards || []).concat(db.cardsOff || []).some(c => c.xc && c.xc.n === n && c.xc.k === k)) return;
    if (!addCard(e.q, xcBack(e), 'Explain', n)) return;
    const c = db.cards[db.cards.length - 1]; if (own) c.xc = { n, k, f: '', b: '' }; else c.xc = { f: '', b: '' }; xcFill(c, e); if (!own) delete c.xc; c.due = due || Date.now() + 7 * 864e5; did++;
  });
  if (did) save();
}
// Three cards from stories taken off on 26 Nov 2026. Sofia, 30 Dec: "Swap for the new cards": the old one goes, the story's own take its place, reviews start again.
// Known by a mark of the question, not its words: those are kept out of the public copy (tests/export-clean.test.js).
const xcMark = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const XC_OLD = [
  ['COPD', 'unbnmu', 2], // 2: only once the story has both
  ['Asthma', '1ozlae3', 1],
  ['Respiratory failure', '1mgpc7e', 1]
];
function savedFollow() {
  if (!Array.isArray(db.cards) || Object.keys(STORY).length < 20) return false; // no stories in hand: change nothing
  let did = 0; const off = Array.isArray(db.cardsOff) ? db.cardsOff : [], aside = (c) => { off.push(c); db.cards = db.cards.filter(x => x !== c); did++; };
  for (const [n, q, need] of XC_OLD) {
    const was = db.cards.find(c => c.kind === 'explain' && xcMark(String(c.f)) === q && c.src === 'Explain'); if (!was || !xcGet({ n, k: need }) || !xcGet({ n, k: 1 })) continue;
    aside(was); explainSave(n, STORY[n], Math.min(Math.max(was.due || 0, Date.now()), Date.now() + 7 * 864e5));
  }
  for (const c of [...db.cards]) {
    if (!c.xc) continue; if (xcTheirs(c)) { delete c.xc; did++; continue; }
    const e = xcGet(c.xc); if (!e) aside(c); else if (c.f !== e.q || c.b !== xcBack(e)) { xcFill(c, e); did++; }
  }
  for (const c of [...off]) { const e = c.xc && xcGet(c.xc); if (!e) continue; xcFill(c, e); off.splice(off.indexOf(c), 1); if (!db.cards.some(x => x.f === c.f)) db.cards.push(c); did++; }
  if (did) { if (off.length) db.cardsOff = off; else delete db.cardsOff; save(); }
  return !!did;
}
// After ticking: the whole answer in joined-up sentences, and the step that teaches it (F9). Both come from the story, when it has them.
function explainWhole(c) {
  const e = c.xc && xcGet(c.xc); if (!e) return ''; const st = Number.isInteger(e.step) && storySteps(STORY[c.xc.n])[e.step];
  const full = typeof e.full === 'string' && e.full ? `<p style="margin:0">${esc(e.full)}</p>` : ''; if (!full && !st) return '';
  return `<div class="expall">${full ? '<p class="s" style="margin:0 0 4px"><b>The whole answer</b></p>' + full : ''}${st ? `<p class="s" style="margin:6px 0 0"><button class="tlink" data-a="explainstep" data-v="${esc(c.xc.n)}|${e.step}">Read it in the story: ${esc(st.h)}</button></p>` : ''}</div>`;
}
Object.assign(act, { explainstep: (v) => { const i = v.lastIndexOf('|'); ui.stepFrom = document.activeElement; ui.stepAt = { n: v.slice(0, i), k: +v.slice(i + 1) }; stepPaint(); } });
