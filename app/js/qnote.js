// Mess · qnote.js · A note on a question (Sofia, 31 Dec 2026: "I wanted notes on q"). Plan: knowledge/claude/question-notes/brief.md. Tests: tests/question-notes.test.js.
// It is one of Your notes (db.ownNotes, yours.js), on the question's topic, written on the same page (notes.js). Nothing else is stored: its id says which
// question it is on, q + a hash of the question + - + a random end. An id comes through every backup, an extra field would be dropped by an older Mess.
// Only offered once a question is answered, because the note page names the topic. A question that is rewritten away leaves an ordinary note behind.
// yours.js, which holds the notes' own code, lands just after Mess opens (boot.js): until then nothing here shows, and it draws the page again.
const qnYet = () => typeof yoBox !== 'function';
const noteOnQ = (id) => typeof id === 'string' && /^q[a-z0-9]{4,16}-[a-z0-9]{1,18}$/.test(id);
const qnHash = (s) => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = (a * 33 ^ c) >>> 0; b = (b * 31 ^ c) >>> 0; } return a.toString(36) + b.toString(36); };
const qnPre = (Q) => 'q' + qnHash(Q.item ? 'm|' + Q.item.id : Q.id && !/^pq-/.test(Q.id) ? 'o|' + Q.id : /* a pack's question is known by its words: its id is only its place in the pack, which a newer version can change */ 't|' + [Q.stem, ...(Q.opts || [])].join('|')) + '-';
const qnTopic = (Q) => { const n = Q.item ? Q.item.n : Q.tp; return TOPICS.has(n) ? n : ''; };
// In every topic: they can move a note, and a topic of theirs that goes leaves its notes on none. Newest first; two tabs can each have started one.
const qnAll = () => qnYet() ? [] : Object.entries(yoO(db.ownNotes)).flatMap(([n, l]) => yoL(l).filter(x => x && !x.bin && noteOnQ(x.id) && (yoS(x.t).trim() || yoS(x.title))).map(x => ({ n, x }))).sort((a, b) => (+b.x.at || 0) - (+a.x.at || 0));
const qnOn = (pre) => qnAll().filter(({ x }) => x.id.startsWith(pre));
const qnFind = (id) => { if (!noteOnQ(id)) return null; const p = id.slice(0, id.indexOf('-') + 1); return allQs().find(Q => Q.kind !== 'CARD' && qnPre(Q) === p) || null; };
const qnSet = () => { const has = new Set(qnAll().map(({ x }) => x.id.slice(0, x.id.indexOf('-') + 1))); return has.size ? allQs().filter(Q => Q.kind !== 'CARD' && has.delete(qnPre(Q))) : []; };
const QN_ASK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M9.800 9.700a2.300 2.300 0 1 1 3.300 2.200c-.8.4-1.100.9-1.100 1.700M12 16.600h.01"/></svg>';
const qnBtn = (Q) => qnYet() ? '' : `<button class="ib qnb${qnAny() ? '' : ' qnw'}" data-a="qnote" data-v="${esc(qnTopic(Q) + '|' + qnPre(Q))}" aria-label="Your note on this question" title="Your note on this question">${YO_IC.note}${qnAny() ? '' : '<span>Your note on this question</span>'}</button>`;
const qnAny = () => qnAll().length > 0; // its words show until the first one is written
const qnSay = (Q) => qnOn(qnPre(Q)).length ? '<span class="qnsay">You have a note</span>' : '';
const qnShow = (Q) => qnOn(qnPre(Q)).map(({ n, x }, i, all) => { // the symbol above opens the first; only when there are more does each need its own
  const D = x.doc && yoL(x.doc.content).length ? x.doc : null, l = yoS(x.t).split('\n'), long = D ? D.content.length > YO_LINES || x.t.length > 900 : l.length > YO_LINES || x.t.length > 900, v = esc(n + '|' + x.id); return `<article class="yonote qnote"><div data-a="qnopen" data-v="${v}">${yoS(x.title) ? `<h3>${esc(x.title)}</h3>` : ''}${D ? yoDocHTML(D, long ? YO_LINES : 1e4) : yoLines(l.slice(0, YO_LINES).join('\n').slice(0, 900)).join('')}</div><footer><span>Your note</span>${all.length < 2 ? '' : `<button class="ib" data-a="qnopen" data-v="${v}" aria-label="Edit your note on this question" title="Edit">${YO_IC.edit}</button>`}</footer></article>`; }).join('');
// On the topic page and in the note's own menu: the way back to the question, only while Mess still has it.
const qnAsk = (id, words) => qnFind(id) ? `<button class="${words ? 'btn sm' : 'ib'}" data-a="qnask" data-v="${esc(id)}"${words ? '' : ' aria-label="Try the question this is on" title="Try the question"'}>${words ? 'Try the question' : QN_ASK}</button>` : '';
const qnLink = () => { const k = qnSet().length; return k ? `<p class="s m buexam"><button class="tlink" data-a="qnset">Questions with your notes</button>, ${k}</p>` : ''; };
// On the note page: which question this is, greyed, above the title (npPaint, notes.js).
const qnAbout = (id) => { const Q = qnFind(id), s = Q ? yoS(Q.stem).replace(/<[^>]*>/g, '').trim() : ''; return s ? `<p class="npabout"><b>On the question:</b> ${esc(s.length > 140 ? s.slice(0, 140).replace(/\s+\S*$/, '') + '…' : s)}</p>` : ''; };
const qnGo = async (n, id, back) => { if (await npOn()) npOpen(n, id, back); else toast('That needs a signal the first time.'); };
Object.assign(act, {
  // The note they saved, or the one they were half way through, or a new one.
  qnote: (v) => { const i = v.lastIndexOf('|'), n = v.slice(0, i), pre = v.slice(i + 1), was = qnOn(pre)[0], d = !was && Object.keys(yoO(db.noteDrafts)).map(k => k.split('\u0001')).find(k => yoS(k[1]).startsWith(pre)), new1 = pre + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return qnGo(was ? was.n : d ? d[0] : n, was ? was.x.id : d ? d[1] : new1, ['qnote', v]); },
  qnopen: (v) => { const i = v.lastIndexOf('|'); return qnGo(v.slice(0, i), v.slice(i + 1), ['qnopen', v]); },
  qnask: (id) => { const Q = qnFind(id); if (!Q) return; if (typeof NP === 'object' && NP) { NP.back = null; npShut(); } missedStart([Q]); },
  qnset: () => missedStart(qnSet())
});
