// Mess · notes.js · A student's own notes as a real page: headings, bold, highlight, lists, tick lists, a table to compare two things. Sofia,
// 30 Dec 2026: "actual note taking ... but good", "Just need to be easy to use not bombard people w features or tutorials". So a blank page
// first, tools once they write, two extras behind +, no tour. Research: knowledge/claude/note-taking-research.md. Fetched the first time a note is opened (npOn).
// A note is one item in db.ownNotes[topic] (yours.js): { id, at, ed, t, title?, from?, doc?, fine?, bin? }. t is always the plain words, so search, a
// backup and an older Mess can read every note; doc is the same page with its shape. '' is a note on no topic. bin: when it was deleted, kept 30 days.
// Cards: tap a word on the note to hide it, and that is a flashcard; hidden side by side is one card, apart one each. They are ordinary cards in db.cards,
// { note: the note's id, nk: the card as the note makes it, na: its answer }, so they come back on Mess's own dates; npSync keeps them in step with the note.
// Nothing here is sent anywhere. Words that look like a patient's details are not saved into the note; they wait as a draft (db.noteDrafts) with the reason shown.
// A drawing or a picture is one block of the page, kept apart from it (notedraw.js). The writing itself is Tiptap (assets/note-editor.min.js, TIP): phone keyboards break home-made editing boxes. It was built once, with
// esbuild --format=iife --global-name=TIP, from @tiptap 3.35.3: Editor, Extension, Mark, StarterKit, TableKit, TaskList, TaskItem, Highlight, Image, and Plugin, PluginKey, Decoration, DecorationSet and Fragment from @tiptap/pm. Styles: notes.css. Tests: tests/note-pages.test.js.
const NP_BIN = 30 * 864e5;
let NP = null; // the page that is open: { v: 'page' | 'list', n, id, ed (the editor), fine, q, more, back }
const npIc = (p) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const NP_IC = {
  draw: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M13 20c2-2 4 1 7-1"/>',
  all: '<path d="M4 6h16M4 12h16M4 18h10"/>', plus: '<path d="M12 5v14M5 12h14"/>', dots: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>', undo: '<path d="M8 5 4 9l4 4M4 9h10a5 5 0 0 1 0 10h-3"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke-width="3"/>', hi: '<path d="m9 15-3-3 9-9 5 5-9 9zM6 12l-2 6 5-3M4 21h16"/>', tick: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8 12 3 3 5-6"/>', vs: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14M3 10h18"/>'
};
// ---- plain words <-> the page
const npInline = (n) => (n.content || []).map(c => c.type === 'text' ? c.text : c.type === 'hardBreak' ? '\n' : npInline(c)).join('');
function npText(doc) {
  const out = [], walk = (n, pre) => {
    if (n.type === 'paragraph' || n.type === 'heading') out.push((pre || '') + npInline(n));
    else if (n.type === 'sketch') out.push(n.attrs && n.attrs.x ? 'Drawing: ' + n.attrs.x : 'Drawing');
    else if (n.type === 'tableRow') out.push((n.content || []).map(c => (c.content || []).map(npInline).join(' ')).join(' | '));
    else (n.content || []).forEach((c, i) => { if (/^(listItem|taskItem)$/.test(c.type)) (c.content || []).forEach((x, k) => walk(x, k ? '  ' : c.type === 'taskItem' ? (c.attrs && c.attrs.checked ? '[x] ' : '[ ] ') : n.type === 'orderedList' ? ((n.attrs && n.attrs.start || 1) + i) + '. ' : '- ')); else walk(c, pre); });
  }; walk(doc || {}); return out.join('\n').replace(/\n+$/, '');
}
function npDoc(t) {
  const out = []; let list = null; const P = (s) => ({ type: 'paragraph', ...(s ? { content: [{ type: 'text', text: s }] } : {}) });
  const md = /^#{2,4}\s/m.test(t || ''); let last = 0; // one # alone is as likely a fracture ("# NOF") as a heading, so it stays as typed
  String(t || '').replace(/\r/g, '').split('\n').forEach(raw => {
    const l = raw.replace(/\s+$/, ''), tick = /^\s*\[([ xX]?)\]\s+(.*)$/.exec(l), b = !tick && /^\s*(?:[-*•◦▪]|(\d+)[.)])\s+(.*)$/.exec(l), h = md ? /^#{1,4}\s+(.*)$/.exec(l) : null;
    if (tick || b) { const k = tick ? 'taskList' : b[1] ? 'orderedList' : 'bulletList'; if (!list || list.type !== k || (b && b[1] && +b[1] !== last + 1)) out.push(list = { type: k, ...(b && b[1] ? { attrs: { start: +b[1] } } : {}), content: [] }); last = b && +b[1] || 0; list.content.push(tick ? { type: 'taskItem', attrs: { checked: /x/i.test(tick[1]) }, content: [P(tick[2])] } : { type: 'listItem', content: [P(b[2])] }); }
    else { list = null; out.push(h ? { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: h[1] }] } : P(l.trim() ? l : '')); }
  });
  return { type: 'doc', content: out.length ? out : [P('')] };
}
// ---- the editor. An acronym keeps the words as typed; two or more lines that start with a letter of their own only look bigger (yoAcr in yours.js).
function npMarks(st) {
  const d = [], ps = []; st.doc.forEach((n, p) => ps.push([n, p])); const ac = yoAcr(ps.map(([n]) => n.type.name === 'paragraph' ? n.textContent : ''));
  ps.forEach(([n, p], i) => { if (ac[i]) d.push(TIP.Decoration.node(p, p + n.nodeSize, { class: 'npac' }), TIP.Decoration.inline(p + 1 + ac[i].at, p + 2 + ac[i].at, { class: 'npal' })); });
  if (NP && NP.cards) {
    st.doc.descendants((n, p) => { if (n.type.name !== 'paragraph' || !(n.attrs.ask || npHid(n))) return; d.push(TIP.Decoration.widget(p + 1 + n.content.size, () => npWid(`<button class="npask" data-a="npask" data-v="${p}" aria-label="${n.attrs.ask ? 'Change your question' : 'Write your own question for this line'}" title="Your own question">${npIc('<path d="M4 20l4-1 11-11-3-3L5 16z"/>')}</button>${n.attrs.ask ? `<span class="npq">${esc(n.attrs.ask)}</span>` : ''}`), { side: 1, key: 'q' + p + n.attrs.ask })); });
    ps.forEach(([n, p], i) => { if (!ac[i] || ac[i + 1]) return; let a = i; while (ac[a - 1]) a--; const on = ps[a][0].attrs.ac; d.push(TIP.Decoration.widget(p + n.nodeSize, () => npWid(`<button class="btn sm npacb" data-a="npac" data-v="${ps[a][1]}" aria-pressed="${!!on}">${on ? 'The letters are a card' : 'Make the letters a card'}</button>`, 'div'), { side: 1, key: 'a' + p + on })); });
  }
  if (!(NP && NP.cards)) ps.forEach(([n, p], i) => { const h = i && ps[i - 1][0], t = h && h.type.name === 'heading' && n.type.name === 'paragraph' && !n.content.size && NT_PH[h.textContent]; if (t) d.push(TIP.Decoration.node(p, p + n.nodeSize, { class: 'npempty', 'data-say': t })); }); // a template's hint, until something is written there
  if (ps.length === 1 && ps[0][0].type.name === 'paragraph' && !ps[0][0].content.size) d.push(TIP.Decoration.node(0, ps[0][0].nodeSize, { class: 'npempty', 'data-say': 'Write or paste anything' }));
  return TIP.DecorationSet.create(st.doc, d);
}
const npHid = (n) => { let h = false; n.forEach(c => { if (c.marks.some(m => m.type.name === 'hide')) h = true; }); return h; }, npWid = (h, t = 'span') => { const e = document.createElement(t); e.contentEditable = 'false'; e.className = 'npwid'; e.innerHTML = h; return e; };
function npMake(el, doc) {
  const T = TIP, look = T.Extension.create({ name: 'npLook', addProseMirrorPlugins: () => [new T.Plugin({ key: new T.PluginKey('npLook'), props: { decorations: npMarks } })],
    addGlobalAttributes: () => [{ types: ['paragraph'], attributes: { ask: { default: null, rendered: false, keepOnSplit: false }, ac: { default: null, rendered: false, keepOnSplit: false } } }], addKeyboardShortcuts: () => ({ 'Mod-Shift-x': () => { npWord('hide'); return true; } }) }), hide = T.Mark.create({ name: 'hide', inclusive: false, parseHTML: () => [{ tag: 'span[data-hide]' }], renderHTML: () => ['span', { 'data-hide': '1' }, 0] });
  const o = { element: el, injectCSS: false, enableContentCheck: true, extensions: [T.StarterKit.configure({ heading: { levels: [2, 3] }, code: false, codeBlock: false, link: false, underline: false, strike: false, blockquote: false, horizontalRule: false, trailingNode: false }), T.TableKit.configure({ table: { resizable: false, renderWrapper: true } }), T.TaskList, T.TaskItem.configure({ nested: true, a11y: { checkboxLabel: (n, on) => (on ? 'Done: ' : 'To do: ') + (n.textContent || 'empty') } }), T.Highlight, SK.node(), hide, look],
    editorProps: { attributes: { 'aria-label': 'Your note', role: 'textbox', 'aria-multiline': 'true', spellcheck: 'true' }, handlePaste: (view, e) => { const c = e.clipboardData, h = c && c.getData('text/html'), t = c && c.getData('text/plain'); if (!t || !t.includes('\n') || (h && /<(li|h\d|table|strong|b|mark|p)\b/i.test(h))) return false; NP.ed.chain().focus().insertContent(npDoc(t).content).run(); return true; } },
    onUpdate: npSoon, onSelectionUpdate: npBar, onTransaction: npBar };
  try { return new T.Editor({ ...o, content: doc }); } catch (e) { return null; }
}
// ---- saving: a moment after they stop, every two seconds while they don't, on leaving, and always into the note the editor opened
let npT = 0, npT0 = 0;
const npSoon = () => { clearTimeout(npT); const t = Date.now(); npT0 = npT0 || t; npT = setTimeout(npSave, Math.max(0, Math.min(500, npT0 + 2000 - t))); };
const npTitle = () => { const t = document.getElementById('nptitle'); return t ? t.value.trim().slice(0, 200) : ''; };
const npAsks = (n) => [n.attrs && n.attrs.ask, ...(n.content || []).map(npAsks)].filter(Boolean).join('\n');
const npFlag = (d) => flagIn(yoSay(d), d.fine), npKey = () => NP.n + (NP.id ? '\u0001' + NP.id : ''); // each saved note keeps a draft of its own, a new one has the topic's
const npJSON = () => JSON.parse(JSON.stringify(NP.ed.getJSON(), (k, v) => { if (k !== 'attrs') return v; const a = Object.entries(v).filter(([, x]) => x !== null); return a.length ? Object.fromEntries(a) : undefined; })); // only the settings that say something
const npSig = (x) => x ? JSON.stringify([x.title || '', x.from || '', x.doc || x.t]) : '';
const npNow = () => JSON.stringify([npTitle(), NP.from || '', npJSON()]);
// The same note open in a second tab. What was saved there comes in first. Nothing new typed here: show that. Both changed: this one carries on and the other is kept beside it.
function npTabs() {
  tabPull(); if (!NP.id) return true; if (!npItem()) { const o = npAll().find(({ x }) => x.id === NP.id); if (o) { NP.n = o.n; const w = document.querySelector('.npwhere'); if (w) w.textContent = o.n; } }
  const x = npItem(), sig = npSig(x), was = NP.sig; NP.sig = sig; if (!x || sig === was || sig === npNow()) return true;
  if (npNow() !== NP.was) { if (!npText(npJSON()).includes(yoS(x.t).trim()) || npSks(x.doc).some(k => !npSks(npJSON()).includes(k))) { const { bin, kept, ...y } = x; yoFreeSet(NP.n, [...yoL(db.ownNotes[NP.n]), { ...y, id: 'n' + Date.now().toString(36) + 'b' }]); toast('This note was changed in another tab too. Both are kept.'); } return true; }
  if (x.bin) return true; NP.from = yoS(x.from); document.getElementById('nptitle').value = yoS(x.title); npGrow(); NP.ed.commands.setContent(x.doc || npDoc(x.t), { emitUpdate: false }); NP.was = npNow(); NP.full = x; npSaid(''); npBar(); return false;
}
const npSks = (d) => yoL(d && d.content).filter(n => n.type === 'sketch' && n.attrs && n.attrs.k).map(n => n.attrs.k);
const npItem = () => NP && yoL(yoO(db.ownNotes)[NP.n]).find(x => x && x.id === NP.id) || null;
function npSave() {
  clearTimeout(npT); npT0 = 0; if (!NP || NP.v !== 'page' || !NP.ed || !npTabs()) return; const doc = npJSON(), d = { title: npTitle(), t: npText(doc), from: NP.from || '', fine: NP.fine, ask: npAsks(doc) }, now = JSON.stringify([d.title, d.from, doc]); if (now === NP.was && !NP.flag) return;
  const x = npItem(), f = npFlag(d), say = document.getElementById('npwarn'); NP.flag = f; const w = f ? `<p>${esc(f.what)} <b>${esc(f.it)}</b>. Take it out and the note saves again.</p><button class="btn sm" data-a="npfine">It isn’t a patient</button>` : ''; if (say && say.innerHTML !== w) say.innerHTML = w;
  if (f) { yoDraftSet(npKey(), { id: NP.id, t: d.t, title: d.title, from: d.from, fine: NP.fine, doc }); npSaid(''); return; }
  if (!d.t.trim() && !d.title) { if (yoDraft(npKey())) yoDraftSet(npKey(), null); return; } // emptied: what was there stays until they leave (npLeave)
  const key = npKey(), l = yoL(yoO(db.ownNotes)[NP.n]).slice(), i = l.indexOf(x), rec = { ...(x || { id: NP.id = noteOnQ(NP.id) ? NP.id : 'n' + Date.now().toString(36), at: Date.now() }), t: d.t, doc }; delete rec.bin; delete rec.kept; if (x) rec.ed = Date.now(); ['title', 'from'].forEach(k => { if (d[k]) rec[k] = d[k]; else delete rec[k]; }); if (NP.fine.length) rec.fine = NP.fine; else delete rec.fine;
  if (i < 0) l.unshift(rec); else l[i] = rec; NP.was = now; const m = { ...yoO(db.noteDrafts) }; delete m[key]; if (Object.keys(m).length) db.noteDrafts = m; else delete db.noteDrafts; npSync(NP.n, rec, x && x.doc); yoFreeSet(NP.n, l); NP.sig = npSig(rec); if (!NP.full || rec.t.length >= yoS(NP.full.t).length) NP.full = rec; if (SAVE_BAD) NP.was = ''; npSaid(SAVE_BAD ? 'Not saved' : 'Saved'); npBar(); if (innerWidth >= 900) document.getElementById('nprows').innerHTML = npRows(); // the list is beside the page there
}
const npSaid = (t) => { const s = document.getElementById('npsaid'); if (s && s.textContent !== t) s.textContent = t; };
// Leaving a note: save it, and one they emptied (or a template nobody wrote in) goes to Deleted with the most it held while it was open, however slowly it was rubbed out.
function npLeave() { if (!NP || NP.v !== 'page' || !NP.ed) return; SK.shut(); const bx = document.getElementById('npdlg'); if (bx) bx.remove(); npSave(); const x = npItem(); if (x && !NP.flag && (!npTitle() || npTitle() === NP.n) && (ntOnly(NP.ed.getJSON()) || !npText(NP.ed.getJSON()).trim())) { const f = NP.full; if (f && yoS(f.t).length > yoS(x.t).length) { const y = { ...x, t: f.t, doc: f.doc, ...(f.title ? { title: f.title } : {}) }; npSync(NP.n, y, x.doc); yoFreeSet(NP.n, yoL(db.ownNotes[NP.n]).map(z => z.id === y.id ? y : z)); } npBin(NP.n, NP.id); } NP.ed.destroy(); NP.ed = null; }
const npBin = (n, id) => yoBin(n, id, true);
// ---- cards
const npMine = (id) => id ? (db.cards || []).filter(c => c.note === id) : [];
const npK = (it) => it.n || it.f; // what a card is known by: its words, or which hidden part of which drawing
function npDeck(x) {
  const o = [], at = yoS(x.title), T = (n) => n.type === 'text' ? n.text : n.type === 'hardBreak' ? ' ' : (n.content || []).map(T).join(/^(paragraph|heading)$/.test(n.type) ? '' : ' '), mk = (c) => (c.marks || []).some(m => m.type === 'hide'); let head = '';
  const line = (n) => { const t = T(n), g = []; let p = 0; for (const c of n.content || []) { const e = p + T(c).length; if (mk(c)) { const l = g[g.length - 1]; if (l && !/\S/.test(t.slice(l[1], p))) l[1] = e; else g.push([p, e]); } p = e; } g.forEach(([a, b]) => o.push({ f: (head && n.type !== 'heading' ? head + ': ' : '') + (t.slice(0, a) + '____' + t.slice(b)).trim(), a: t.slice(a, b).trim() })); if (n.attrs && n.attrs.ask && t.trim()) o.push({ f: n.attrs.ask, a: t.trim() }); };
  const walk = (n) => { if (/^(paragraph|heading)$/.test(n.type)) line(n); else if (n.type === 'tableRow') { const c = n.content || []; c.forEach((y, i) => { const h = head; if (i) head = [head, T(c[0]).trim()].filter(Boolean).join(', '); walk(y); head = h; }); } else (n.content || []).forEach(walk); };
  const l = yoL(x.doc && x.doc.content), ac = yoAcr(l.map(n => n.type === 'paragraph' ? T(n) : ''));
  l.forEach((n, i) => { if (n.type === 'sketch') { const a = n.attrs || {}; yoL(a.c).forEach(c => o.push({ f: 'What’s under the question mark?', a: yoS(c.t) || 'Check it against the picture.', n: 'sk|' + a.u + '|' + c.i, sk: { k: a.k, i: c.i } })); return; } if (n.type === 'heading') head = T(n).trim() || head; if (n.attrs && n.attrs.ac && ac[i] && !ac[i - 1]) { let e = i; while (ac[e + 1]) e++; const s = ac.slice(i, e + 1); o.push({ f: `What does ${s.map(y => y.b).join('')} stand for?${head || at ? ' (' + (head || at) + ')' : ''}`, a: s.map(y => y.b + ': ' + y.s.trim()).join('; ') }); } walk(n); });
  return o.filter((y, i) => y.a && o.findIndex(z => npK(z) === npK(y)) === i);
}
// The cards follow the note: a changed line keeps its card and its dates, a word shown again takes its card away, and one deleted in Flashcards stays deleted.
function npSync(n, x, before) {
  const its = npDeck(x), was = before ? npDeck({ ...x, doc: before }) : [], mine = npMine(x.id), used = new Set(), gone = NP && (NP.gone = NP.gone || {}) || {}; db.cards = db.cards || [];
  its.forEach((it, i) => {
    const k = npK(it); let c = mine.find(c => !used.has(c) && c.nk === k) || !it.sk && mine.find(c => !used.has(c) && !c.sk && c.na === it.a && !its.some(o => npK(o) === c.nk));
    if (!c && gone[k]) { c = gone[k]; delete gone[k]; db.cards.push(c); } else if (!c) { if (was.some(o => npK(o) === k || !it.sk && o.a === it.a && !its.some(z => npK(z) === npK(o)))) return; c = { id: 'k' + Date.now().toString(36) + i, f: it.f, b: it.a, due: 0, added: new Date().toISOString().slice(0, 10), note: x.id, nk: k, na: it.a }; db.cards.push(c); }
    used.add(c); if (c.f === c.nk) c.f = it.f; if (c.b === c.na) c.b = it.a; if (it.sk) c.sk = it.sk; c.nk = k; c.na = it.a; c.src = yoS(x.title) || 'Your note'; c.topic = n;
  });
  const out = mine.filter(c => !used.has(c)); out.forEach(c => { gone[c.nk] = c; }); if (out.length) db.cards = db.cards.filter(c => !out.includes(c));
}
function npCardBar() {
  if (NP.ask != null) { const n = NP.ed.state.doc.nodeAt(NP.ask); return `<div class="npcb npcq"><label for="npasked">Your own question. The line is the answer.</label><textarea class="f" id="npasked" rows="2" maxlength="300">${esc(n && n.attrs.ask || '')}</textarea><div class="row"><button class="btn pri" data-a="npasksave">Save</button><button class="btn" data-a="npask" data-v="${NP.ask}">Cancel</button></div></div>`; }
  const l = npMine(NP.id), due = l.filter(cardIsDue).length, next = Math.min(...l.map(c => c.due || 0));
  return `<div class="npcb">${due ? `<button class="btn pri" data-a="npplay">Practise ${due} card${due > 1 ? 's' : ''}</button>` : `<p>${l.length ? 'Done for now. The next one is due ' + new Date(next).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' }) + '.' : 'Tap a word you’d forget. It hides, and that’s a flashcard.'}</p>`}</div>`;
}
// A tap on a word, in Cards. The letters of an acronym have a button of their own.
function npTap(e) {
  const v = NP.ed.view, r = v.posAtCoords({ left: e.clientX, top: e.clientY }); if (!r) return; const $p = v.state.doc.resolve(r.pos), w = npWordAt($p); if (!w) return; const a = v.coordsAtPos(w.from), b = v.coordsAtPos(w.to); if (a.top === b.top && (e.clientX < a.left - 10 || e.clientX > b.right + 10 || e.clientY < a.top - 12 || e.clientY > b.bottom + 12)) return;
  if ($p.depth === 1 && w.to - w.from === 1 && v.dom.querySelector('.npal') && v.domAtPos(w.from + 1).node.parentElement.closest('.npal')) return;
  const h = v.state.schema.marks.hide, tr = v.state.tr; v.dispatch(v.state.doc.rangeHasMark(w.from, w.to, h) ? tr.removeMark(w.from, w.to, h) : tr.addMark(w.from, w.to, h.create())); npSave(); npBar();
}
function npWordAt($p) { const n = $p.parent; if (!n.isTextblock) return null; const t = n.textBetween(0, n.content.size, null, ' '); let a = $p.parentOffset, b = a; while (a > 0 && /\S/.test(t[a - 1])) a--; while (b < t.length && /\S/.test(t[b])) b++; while (a < b && /[.,;:()“”"?!]/.test(t[a])) a++; while (b > a && /[.,;:()“”"?!]/.test(t[b - 1])) b--; return b > a ? { from: $p.start() + a, to: $p.start() + b } : null; }
// ---- the screens
const npAll = () => Object.entries(yoO(db.ownNotes)).flatMap(([n, l]) => yoL(l).filter(x => x && typeof x === 'object' && yoS(x.id)).map(x => ({ n, x })));
const npLive = () => npAll().filter(({ x }) => !x.bin && (yoS(x.t).trim() || yoS(x.title))).sort((a, b) => (+b.x.ed || +b.x.at || 0) - (+a.x.ed || +a.x.at || 0));
const npOld = () => { const l = npAll().filter(({ x }) => x.bin && Date.now() - x.bin > NP_BIN); l.forEach(({ n, x }) => yoFreeSet(n, yoL(db.ownNotes[n]).filter(y => y !== x))); };
const npDay = (t) => { if (!+t) return ''; const d = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(+t).setHours(0, 0, 0, 0)) / 864e5); return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : new Date(+t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
function npRows() {
  const q = yoS(NP.q).trim().toLowerCase(), has = (t) => yoS(t).toLowerCase().includes(q), cut = (t) => { t = yoS(t).replace(/(^|\n)\s*(- |\[[ x]\] )/g, '$1').replace(/[\s|]+/g, ' ').trim(); const i = q ? t.toLowerCase().indexOf(q) : -1; if (i < 0) return esc(t.slice(0, 110)); const a = Math.max(0, i - 30); return (a ? '…' : '') + esc(t.slice(a, i)) + '<mark>' + esc(t.slice(i, i + q.length)) + '</mark>' + esc(t.slice(i + q.length, i + 90)); };
  const row = (a, v, t, bit, s, on) => `<li><button class="nprow${on ? ' on' : ''}" data-a="${a}" data-v="${esc(v)}"${on ? ' aria-current="true"' : ''}><b>${t}</b>${bit ? `<span>${bit}</span>` : ''}<small>${esc(s)}</small></button></li>`;
  const left = Object.keys(yoO(db.noteDrafts)).filter(k => k !== (NP.v === 'page' ? npKey() : null)).map(k => ({ k, d: yoDraft(k) })).filter(({ d }) => d && (d.t.trim() || d.title) && (!q || has(d.t) || has(d.title))).map(({ k, d }) => { const [n, id] = k.split('\u0001'); return row('npgo', n + '|' + (id || ''), esc((d.title || d.t.trim().split('\n')[0]).slice(0, 80)), '', 'Not saved yet' + (n ? ' · ' + n : '')); });
  const own = npLive().filter(({ n, x }) => !(yoDraft(n + '\u0001' + x.id) && NP.id !== x.id)).filter(({ n, x }) => !q || has(x.t) || has(x.title) || has(x.from) || has(n)).map(({ n, x }) => { const ls = yoS(x.t).trim().split('\n'), t = yoS(x.title) || ls[0], rest = x.title ? x.t : ls.slice(1).join(' '); return row('npgo', n + '|' + x.id, esc(t.slice(0, 80)) || 'Note', q && !has(rest) ? '' : cut(rest), [n, noteOnQ(x.id) && 'On a question', npDay(x.ed || x.at)].filter(Boolean).join(' · '), NP.v === 'page' && NP.id === x.id); });
  return left.length + own.length ? `<ul>${left.join('')}${own.join('')}</ul>` : `<p class="m">${q ? `Nothing with “${esc(NP.q.trim())}” in it.` : 'No notes yet.'}</p>`;
}
function npSide() {
  const bin = npAll().filter(({ x }) => x.bin), n = npLive().length;
  return `<div class="nphead"><h2 id="nph" tabindex="-1">All your notes</h2><button class="ib" data-a="npnew" data-v="" aria-label="New note" title="New note">${npIc(NP_IC.plus)}</button><button class="ib npx" data-a="npshut" aria-label="Close">×</button></div>${n > 2 || NP.q ? `<label class="npfind"><span class="phsr">Find in your notes</span><input id="npq" type="search" placeholder="Find in your notes" value="${esc(NP.q || '')}" autocomplete="off"></label>` : ''}<div id="nprows">${npRows()}</div>${bin.length ? `<details class="npbin"><summary>Deleted</summary><p class="s m">Kept for 30 days.</p><ul>${bin.map(({ n, x }) => `<li><span>${esc(yoS(x.title) || yoS(x.t).trim().slice(0, 50) || 'Note')}</span><button class="btn sm" data-a="npunbin" data-v="${esc(n + '|' + x.id)}">Bring back</button></li>`).join('')}</ul></details>` : ''}`;
}
const npOpt = () => NP.more === 'opt' ? `<div class="npopt"><label>Topic<input class="f" id="npon" list="nptopics" value="${esc(NP.n)}" placeholder="None" autocomplete="off"></label><datalist id="nptopics">${[...TOPICS.keys()].map(n => `<option value="${esc(n)}">`).join('')}</datalist><label>Where it’s from<input class="f" id="npfrom" maxlength="200" value="${esc(NP.from || '')}" placeholder="A lecture, a book, a person’s job" autocomplete="off"></label><div class="row">${NP.back && NP.back[0] === 'qnote' ? '' : qnAsk(NP.id, 1)}<button class="btn sm" data-a="npcopy">Copy it all</button><button class="btn sm" data-a="npdel">Delete</button></div></div>` : '';
function npPaint() {
  let b = document.getElementById('npage'); if (!b) { b = document.createElement('div'); b.id = 'npage'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-modal', 'true'); document.body.append(b); }
  const page = NP.v === 'page'; b.className = page ? 'nppage' : 'nplist'; b.setAttribute('aria-label', page ? 'Your note' : 'All your notes');
  b.innerHTML = `<aside class="npside">${npSide()}</aside>${page ? `<section class="npmain"><div class="nptop"><button class="ib npall" data-a="nplist" aria-label="All your notes" title="All your notes">${npIc(NP_IC.all)}</button><span class="npwhere">${esc(NP.n)}</span><div id="npseg" class="npseg" role="group" aria-label="Write or make cards" hidden><button data-a="npmode" data-v="" aria-pressed="true">Write</button><button data-a="npmode" data-v="1" aria-pressed="false">Cards</button></div><span id="npsaid" role="status"></span><button class="ib" data-a="npopt" aria-expanded="${NP.more === 'opt'}" aria-label="Topic, copy, delete" title="Topic, copy, delete">${npIc(NP_IC.dots)}</button><button class="ib" data-a="npshut" aria-label="Close">×</button></div><div id="npopts">${npOpt()}</div><div id="npbar"></div><div class="nppaper"><div id="npwarn" role="alert"></div>${typeof qnAbout === 'function' ? qnAbout(NP.id) : ''}<textarea id="nptitle" rows="1" maxlength="200" placeholder="Title" aria-label="Title">${esc(NP.title || '')}</textarea><div id="nped"></div><div id="npstart"></div></div></section>` : '<section class="npmain npnone"><p class="m">Pick a note, or start a new one.</p></section>'}`;
  const app = document.getElementById('app'); if (app) app.inert = true; document.documentElement.classList.add('npopen');
}
let NP_BAR = '';
// Under a blank page: the template its title or topic asks for, if Mess is fairly sure, and all of them.
function npStart() {
  const b = document.getElementById('npstart'); if (!b) return; const on = ntBare() && !NP.cards, g = on && ntGuess(npTitle(), NP.n), h = on ? `${g ? `<button class="btn npsug" data-a="ntuse" data-v="${esc(g[0] + (g[2] ? '|' + g[2] : ''))}">${esc(g[1])}</button>` : ''}<button class="btn" data-a="nptpl">${NT_IC}Templates</button><button class="btn" data-a="skdraw">${npIc(NP_IC.draw)}Draw</button>` : '';
  document.getElementById('npage').classList.toggle('npbare', on); if (b.dataset.h !== h) { b.dataset.h = h; b.innerHTML = h; }
}
function npBar() {
  const b = document.getElementById('npbar'), e = NP && NP.ed; if (!b || !e) return; npStart(); const on = (n, a) => e.isActive(n, a), tb = on('table'), k = [on('heading'), on('bold'), on('highlight'), on('bulletList'), tb, e.can().undo(), NP.more === 'plus', NP.cards ? [NP.ask, npMine(NP.id).map(c => c.id + c.due)] : 0].join(), any = !e.isEmpty || e.can().undo(); b.classList.toggle('npwait', !any); const sg = document.getElementById('npseg'); if (sg) sg.hidden = !any; if (k === NP_BAR && b.firstChild) return; NP_BAR = k;
  if (NP.cards) { b.innerHTML = npCardBar(); return; }
  const B = (v, l, i, p, x = '') => `<button class="nptb" data-a="npdo" data-v="${v}" aria-label="${l}" title="${l}"${p == null ? '' : ` aria-pressed="${p}"`}${x}>${i}</button>`, T = (v, l) => `<button class="btn sm" data-a="npdo" data-v="${v}">${l}</button>`;
  b.innerHTML = `<div class="nptools" role="toolbar" aria-label="Writing tools">${B('h', 'Heading', '<b>H</b>', on('heading'))}${B('b', 'Bold', '<b>B</b>', on('bold'))}${B('hl', 'Highlight', npIc(NP_IC.hi), on('highlight'))}${B('ul', 'List', npIc(NP_IC.list), on('bulletList'))}<button class="nptb" data-a="nptpl" aria-label="Templates" title="Templates">${NT_IC}</button><button class="nptb" data-a="skdraw" aria-label="Draw" title="Draw">${npIc(NP_IC.draw)}</button><button class="nptb" data-a="npplus" aria-label="Add something" title="Add something" aria-expanded="${NP.more === 'plus'}">${npIc(NP_IC.plus)}</button>${B('undo', 'Undo', npIc(NP_IC.undo), null, e.can().undo() ? '' : ' disabled')}</div>${NP.more === 'plus' ? `<div class="npsub"><button class="btn sm" data-a="npdo" data-v="tick">${npIc(NP_IC.tick)}Tick list</button><button class="btn sm" data-a="npdo" data-v="vs">${npIc(NP_IC.vs)}Compare two things</button><button class="btn sm" data-a="skpic">${npIc('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="m5 17 5-4 3 2 3-3 4 4"/>')}Picture</button><button class="btn sm" data-a="npdo" data-v="card">${npIc('<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>')}Hide this word for a card</button></div>` : tb ? `<div class="npsub" role="toolbar" aria-label="Table">${T('row', 'Add a row')}${T('col', 'Add a column')}${T('delrow', 'Delete row')}${T('deltab', 'Delete table')}</div>` : ''}`;
}
const npGrow = () => { const t = document.getElementById('nptitle'); if (t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; } };
// Open a note (id), or a new one on a topic. One left with a patient's details in it comes back as it was left.
const npList = () => { NP = NP || { v: 'list', n: '', q: '', fine: [], back: ['toolbox', ''] }; act.nplist(); };
function npOpen(n, id, back, via) {
  npLeave(); npOld(); const keep = NP ? NP.back : back, d0 = yoDraft(n + (id ? '\u0001' + id : '')), dr = d0 && (d0.t.trim() || d0.title) ? d0 : null, x = id && yoL(yoO(db.ownNotes)[n]).find(y => y && y.id === id && !y.bin), s = dr || x || {};
  NP = { v: 'page', n, id: x ? x.id : (dr || noteOnQ(id)) && id || '', // a note on a question has its id from the start (qnote.js)
    sig: npSig(x), full: x, title: yoS(s.title), from: yoS(s.from), fine: yoL(s.fine).filter(yoS), q: NP ? NP.q : '', back: keep, via }; NP_BAR = ''; npPaint();
  const el = document.getElementById('nped'); NP.ed = (s.doc && npMake(el, s.doc)) || (el.replaceChildren(), npMake(el, npDoc(s.t))); npGrow(); NP.was = JSON.stringify([npTitle(), NP.from, npJSON()]); if (dr) { NP.was = ''; npSave(); } npBar();
  if (!x && !dr) NP.ed.commands.focus(); else { const t = document.querySelector('#npage .npmain [data-a="npshut"]'); if (t) t.focus({ preventScroll: true }); }
}
// Words pasted into the bring-in box become a new note, on no topic until they pick one.
function npPaste(t) { npOpen('', ''); if (NP.ed.isEmpty) NP.ed.commands.setContent(npDoc(t)); else NP.ed.chain().focus('end').insertContent(npDoc('\n' + t).content).run(); npSave(); if (!NP.flag) toast('It’s a note now. Pick its topic under ⋯'); }
// Files of notes, each a note of its own (ownread.js). One with a patient's details in it can't save yet, so those go last and stay open, in one page, with the warning.
function npBring(l) {
  const held = (x) => !!npFlag({ title: x.title, t: x.t, from: x.from, fine: [], ask: '' }); l = [...l.filter(x => !held(x)), ...l.filter(held)];
  l.forEach(x => { npOpen('', ''); const had = !NP.ed.isEmpty || npTitle(); if (had) NP.ed.chain().focus('end').insertContent(npDoc('\n' + x.title + '\n' + x.t).content).run(); else { document.getElementById('nptitle').value = x.title; npGrow(); NP.from = x.from; NP.ed.commands.setContent(npDoc(x.t)); } npSave(); });
  NP.ed.commands.focus('start'); npBar(); if (!NP.flag) toast((l.length > 1 ? l.length + ' notes made.' : 'It’s a note now.') + ' Only the words come in, so keep the file for its pictures. Pick a topic under ⋯');
}
function npShut() {
  if (!NP) return; const held = NP.v === 'page' && NP.ed && (npSave(), NP.flag); npLeave(); const k = NP.back; NP = null; const b = document.getElementById('npage'); if (b) b.remove(); const app = document.getElementById('app'); if (app) app.inert = false; document.documentElement.classList.remove('npopen'); render();
  const f = k && [...document.querySelectorAll('#app [data-a="' + k[0] + '"]')].find(e => (e.dataset.v || '') === k[1]) || k && document.querySelector('#yours button'); if (f) f.focus({ preventScroll: true }); if (held) toast('Kept as a draft. It saves once the patient’s details are out.');
}
const npWord = (m) => { // bold and highlight work on the word the cursor is in, so nobody has to drag those little handles
  const e = NP.ed, { empty, $from } = e.state.selection; if (empty) { const w = npWordAt($from); if (w) { const at = e.state.selection.from; e.chain().focus().setTextSelection(w).toggleMark(m).setTextSelection(at).run(); return; } } e.chain().focus().toggleMark(m).run();
};
const NPW = { b: 'bold', hl: 'highlight', card: 'hide' };
const NP_DO = {
  h: (c) => c.toggleHeading({ level: 2 }), ul: (c) => c.toggleBulletList(), undo: (c) => c.undo(), tick: (c) => c.toggleTaskList(), row: (c) => c.addRowAfter(), col: (c) => c.addColumnAfter(), delrow: (c) => c.deleteRow(), deltab: (c) => c.deleteTable(),
  vs: (c) => { const cell = (t, h) => ({ type: h ? 'tableHeader' : 'tableCell', content: [{ type: 'paragraph', ...(t ? { content: [{ type: 'text', text: t }] } : {}) }] }); return c.insertContent([{ type: 'table', content: [{ type: 'tableRow', content: [cell('', 1), cell('This', 1), cell('That', 1)] }, ...['The same', 'Different', 'How to tell'].map(t => ({ type: 'tableRow', content: [cell(t, 1), cell(''), cell('')] }))] }, { type: 'paragraph' }]).command(({ tr, commands }) => { const end = tr.selection.from; let at = 0; tr.doc.descendants((n, p) => { if (n.type.name === 'table' && p < end) at = p; return n.type.name === 'doc'; }); const c = tr.doc.nodeAt(at).child(0).child(0).nodeSize, s = at + 2 + c + 2; return commands.setTextSelection({ from: s, to: s + 4 }); }); } // "This" is picked, so typing names it
};
const npSplit = (v) => { const i = String(v).lastIndexOf('|'); return [String(v).slice(0, i), String(v).slice(i + 1)]; };
Object.assign(act, {
  npshut: () => npShut(), nplist: () => { npLeave(); NP = { ...NP, v: 'list', ed: null, more: '', flag: null }; npPaint(); const h = document.getElementById('nph'); if (h) h.focus({ preventScroll: true }); },
  npgo: (v) => npOpen(...npSplit(v), null, 'list'), npnew: (v) => npOpen(v || '', '', null, 'list'),
  npplus: () => { NP.more = NP.more === 'plus' ? '' : 'plus'; npBar(); }, npopt: () => { npSave(); NP.more = NP.more === 'opt' ? '' : 'opt'; document.getElementById('npopts').innerHTML = npOpt(); document.querySelector('[data-a="npopt"]').setAttribute('aria-expanded', NP.more === 'opt'); npBar(); },
  npdo: (v) => { if (!NP || !NP.ed) return; if (v === 'card') NP.more = ''; if (NPW[v]) { npWord(NPW[v]); npBar(); return; } if (!NP_DO[v]) return; if (NP.more === 'plus') NP.more = ''; NP_DO[v](NP.ed.chain().focus()).run(); npBar(); },
  npmode: (v) => {
    npSave(); NP.cards = !!v; NP.ask = null; NP.more = ''; NP.ed.setEditable(!v, false); NP.ed.view.dispatch(NP.ed.state.tr.setMeta('npLook', 1)); document.getElementById('npage').classList.toggle('npcards', !!v); document.getElementById('nptitle').readOnly = !!v; document.getElementById('npopts').innerHTML = ''; document.querySelectorAll('#npseg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v))); npBar();
  },
  npask: (v) => { NP.ask = NP.ask === +v ? null : +v; npBar(); const t = document.getElementById('npasked'); if (t) t.focus(); },
  npasksave: () => { const t = document.getElementById('npasked').value.trim(); NP.ed.view.dispatch(NP.ed.state.tr.setNodeAttribute(NP.ask, 'ask', t || null)); NP.ask = null; npSave(); npBar(); },
  npac: (v) => { const n = NP.ed.state.doc.nodeAt(+v); if (!n) return; NP.ed.view.dispatch(NP.ed.state.tr.setNodeAttribute(+v, 'ac', n.attrs.ac ? null : true)); npSave(); npBar(); },
  npplay: () => { npSave(); const ids = npMine(NP.id).filter(cardIsDue).map(c => c.id); if (!ids.length) return; NP.back = null; npShut(); cardRun(ids); },
  npfine: () => { const f = NP && NP.flag; if (!f) return; const d = { title: npTitle(), t: npText(NP.ed.getJSON()), from: NP.from, ask: npAsks(npJSON()) }; NP.fine = yoFine({ ...d, fine: NP.fine }, f); npSave(); NP.ed.commands.focus(); },
  npcopy: () => { npSave(); const t = [npTitle(), npText(NP.ed.getJSON())].filter(Boolean).join('\n\n'); copyOut(t, 'Copied'); },
  npdel: () => { npSave(); const n = NP.n, x = npItem(), id = x && x.id, key = npKey(), held = NP.flag && yoDraft(key); if (id) npBin(n, id); if (NP.ed) NP.ed.destroy(); NP.ed = null; NP.flag = null; if (yoDraft(key)) yoDraftSet(key, null); act.nplist(); if (id || held) undoToast(held ? 'Deleted. Words with a patient’s details aren’t kept.' : 'Deleted.', () => { if (id) yoBin(n, id, false); if (held) yoDraftSet(key, held); if (NP) npOpen(...npSplit(key.includes('\u0001') ? key.replace('\u0001', '|') : key + '|')); else render(); }); },
  npunbin: (v) => { const [n, id] = npSplit(v); yoBin(n, id, false); const x = yoFree(n).find(x => x.id === id); if (x && x.doc && !npMine(id).length) { npSync(n, x); save(); } if (NP) npOpen(n, id); }
});
// A step note or one under a heading opens on its story, so this shuts first.
for (const k of ['mineopen']) { const go = act[k]; if (go) act[k] = (v) => { if (NP) { npLeave(); NP.back = null; npShut(); } return go(v); }; }
document.addEventListener('mousedown', (e) => { if (e.target.closest && e.target.closest('#npbar')) e.preventDefault(); }); // the cursor stays in the note while a tool is pressed
document.addEventListener('input', (e) => {
  const i = e.target && e.target.id; if (!NP) return; if (i === 'npq') { NP.q = e.target.value; document.getElementById('nprows').innerHTML = npRows(); } else if (i === 'nptitle') { if (/\n/.test(e.target.value)) e.target.value = e.target.value.replace(/\n/g, ' '); npGrow(); npStart(); npSoon(); } else if (i === 'npfrom') { NP.from = e.target.value.slice(0, 200); npSoon(); }
});
// Moving a note to another topic, or off one. A name Mess doesn't know is left as it was.
document.addEventListener('change', (e) => {
  if (!NP || !e.target || e.target.id !== 'npon') return; const w = e.target.value.trim(), to = w ? [...TOPICS.keys()].find(k => k.toLowerCase() === w.toLowerCase()) : ''; if (to === undefined) { e.target.value = NP.n; toast('Pick a topic from the list.'); return; } if (to === NP.n) return;
  npSave(); const from = NP.n, x = npItem(), k = npKey(), d = NP.flag && yoDraft(k); if (d && !NP.id && yoDraft(to)) { e.target.value = from; toast('There’s a half-written note there already.'); return; } if (x) { const o = yoL(db.ownNotes[from]).filter(y => y !== x); yoFreeSet(to, [x, ...yoL(yoO(db.ownNotes)[to])]); yoFreeSet(from, o); npMine(x.id).forEach(c => { c.topic = to; }); save(); } NP.n = to; if (d) { yoDraftSet(k, null); yoDraftSet(npKey(), d); } document.querySelector('.npwhere').textContent = to;
});
document.addEventListener('keydown', (e) => {
  if (!NP) return; if (SK.on()) { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); SK.esc(); } return; } const box = document.getElementById('npdlg'); if (box) { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); npBoxShut(); } return; } const b = document.getElementById('npage'); if (e.target.id === 'nptitle' && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); NP.ed.commands.focus('start'); return; }
  if (e.key === 'Escape' && !document.querySelector('.overlay')) { e.preventDefault(); e.stopImmediatePropagation(); if (NP.more) { NP.more === 'opt' ? act.npopt() : act.npplus(); } else if (NP.via === 'list' && NP.v === 'page' && innerWidth < 900) act.nplist(); else npShut(); return; }
  if (e.key !== 'Tab' || (e.target.closest && e.target.closest('td,th'))) return; const l = [...b.querySelectorAll('button:not([disabled]),input,textarea,summary,[contenteditable="true"]')].filter(x => x.offsetParent), i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);
document.addEventListener('click', (e) => { if (!NP || !NP.ed || !e.target.closest) return; if (NP.cards) { if (e.target.closest('#nped .tiptap') && !e.target.closest('[data-a],input,label')) npTap(e); } else if (e.target.matches('.nppaper')) NP.ed.commands.focus('end'); });
addEventListener('storage', (e) => { if (e.key === KEY && NP) setTimeout(npSave, 200); });
addEventListener('pagehide', () => npSave()); document.addEventListener('visibilitychange', () => { npSave(); });
// The page is as tall as what the keyboard leaves.
if (window.visualViewport) { const v = () => { const b = document.getElementById('npage'); if (!b) return; b.style.height = visualViewport.height + 'px'; b.style.top = visualViewport.offsetTop + 'px'; }; visualViewport.addEventListener('resize', v); visualViewport.addEventListener('scroll', v); }
