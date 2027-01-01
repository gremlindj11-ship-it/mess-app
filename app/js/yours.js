// Mess · yours.js · The student's own things on top of every topic page (29 Dec 2026): lectures and notes, what they logged on placement, what they
// got wrong, and their cards. Sofia, 28 Dec: "it's a hub main point can't compete on content". Until now all of it sat under the whole story.
// It only reads what is already saved. Up to four tiles, each only when there is something in it; one opens in place.
// It works out for itself how much room to take (Sofia, 29 Dec: "make these choices intelligent so student thinks less if they use .. more show first but
// always j a tap away"): nothing of theirs, or never opened, and it is one slim row above the story; what they open most comes first. All it keeps is
// four counts and how many topics have gone by since (db.yoUse), on this device.
// A topic Mess hasn't written has no tiles: everything of theirs is laid out in full, so the page is theirs. 
// On a wide screen the box is a column of its own beside the story (lsLay, home/lpstory.js). A step they got something wrong in says so and leads back here.
// Loaded just after Mess opens with yours.css (boot.js); topicPage (topics.js) copes without it. Tests: tests/yours.test.js.
const YO_K = ['note', 'lec', 'pat', 'miss', 'card'];
const YO_WIDE = 1240, YO_FEW = 5; // the width a story, its list and this column need · rows before "Show all"
const YO_IC = Object.fromEntries(Object.entries({ note: '<path d="M5 4h14v11l-5 5H5zM14 20v-5h5M8.500 9h7M8.500 12.500h4"/>', edit: '<path d="m5 19 1-4L16.500 4.500l3 3L9 18zM14 7l3 3"/>', bin: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', lec: '<path d="M4 5h16v11H4zM12 16v4M8 20h8M8 9h8M8 12h5"/>', pat: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.6-4 3.3-6 7-6s6.400 2 7 6"/>', miss: '<circle cx="12" cy="12" r="8.500"/><path d="m9 9 6 6M15 9l-6 6"/>', card: '<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v11"/>', add: '<path d="M12 5v14M5 12h14"/>', go: '<path d="m9 5 7 7-7 7"/>', play: '<path d="M8 5v14l11-7z" fill="currentColor"/>' })
  .map(([k, p]) => [k, `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`]));
const yoS = (x) => typeof x === 'string' ? x : '', yoL = (x) => Array.isArray(x) ? x : [];
// Everything of theirs on one topic. Read defensively: it may come from an old or altered backup.
function yoOf(n, cases = casesFor(n), cards = cardsFor(n)) {
  const lecs = yoL(db.lectures).filter(l => l && yoS(l.title) && yoL(l.topics).includes(n));
  const steps = typeof storyGet === 'function' && storyHas(n) ? storySteps(storyGet(n)) : [], at = new Map();
  if (typeof STORY === 'object' && STORY[n]) steps.forEach((_, k) => stepWrong(n, k).forEach(x => { if (!at.has(x.id)) at.set(x.id, k); }));
  const own = itemsOf(n), miss = [...own.qs, ...own.cards].map(x => ({ id: x.id, q: x.type === 'q', t: x.type === 'q' ? x.task || x.stem : x.front, l: itemLast(n, x.id), k: at.has(x.id) ? at.get(x.id) : -1 })).filter(x => x.l && !x.l.ok).sort((a, b) => a.l.d < b.l.d ? 1 : a.l.d > b.l.d ? -1 : a.k - b.k);
  const past = yoL(db.history).filter(h => h && h.src === 'paste' && !h.ok && yoL(h.ts).includes(n)).map(h => yoS(h.d)).sort().reverse(); // questions from another bank they logged as wrong
  return { n, lecs, free: yoFree(n), cases: cases.slice().sort((a, b) => yoS(a.on) < yoS(b.on) ? 1 : -1), looks: lookAny() ? lookEnd(n) : '', miss, past, cards, due: cards.filter(cardIsDue).length };
}
const yoKind = (c) => ({ skill: 'Skill', went: 'Went to', assess: 'Assessment', reflect: 'Reflection', note: 'Note' })[c.kind] || ''; // what a log counts as, when it isn't a patient (KINDS, logs.js, which comes in later)
// The tiles: [name, number, word]. Nothing in it, no tile.
const yoTiles = (y) => [
  ['note', y.free.length, y.free.length === 1 ? 'note' : 'notes'], ['lec', y.lecs.length, y.lecs.length === 1 ? 'lecture' : 'lectures'],
  y.cases.length ? ['pat', y.cases.length, (y.cases.every(c => !yoKind(c)) ? 'patient' : 'log') + (y.cases.length === 1 ? '' : 's')] : ['pat', y.looks ? 1 : 0, 'looked up'],
  ['miss', y.miss.length + y.past.length, 'missed'], y.due ? ['card', y.due, y.due === 1 ? 'card due' : 'cards due'] : ['card', y.cards.length, y.cards.length === 1 ? 'card' : 'cards']
].filter(x => x[1]);
const YO_HEAD = { note: 'Your notes', lec: 'From lectures', pat: 'From placement', miss: 'What you got wrong', card: 'Your cards' };
const yoRow = (ic, b, s, a, v, end = 'go') => a ? `<button class="yorow" data-a="${a}" data-v="${esc(v)}">${ic ? YO_IC[ic] : ''}<span><b>${b}</b>${s ? `<small>${s}</small>` : ''}</span><i class="yo${end}">${YO_IC[end]}</i></button>` : `<div class="yorow">${ic ? YO_IC[ic] : ''}<span><b>${b}</b>${s ? `<small>${s}</small>` : ''}</span></div>`;
const yoFew = (k, l, f) => { const all = ui.yoAll === k, s = all ? l : l.slice(0, YO_FEW); return s.map(f).join('') + (l.length > YO_FEW ? `<button class="tlink yoall" data-a="yoall" data-v="${k}">${all ? 'Show fewer' : 'Show all ' + l.length}</button>` : ''); };
const yoCut = (t, k = 110) => { t = yoS(t).trim(); return esc(t.length > k ? t.slice(0, k).replace(/\s+\S*$/, '') + '…' : t); };
const yoAI = (n) => aiCan() ? IB('tcardsai', '', ui.tbusy === 'c' ? 'Writing...' : 'Have the AI write 5 on this topic', SPARK, ui.tbusy === 'c' ? 'on' : '') : '';
const yoIn = {
  note: (y) => yoFreeHTML(y.n),
  lec: (y) => y.lecs.map(l => yoRow('lec', esc(l.title), [yoS(l.date), yoS(l.summary)].filter(Boolean).map(esc).join('. '))).join(''),
  pat: (y) => yoFew('pat', y.cases, c => yoRow('pat', yoCut(c.title), [lookDay(c.on), yoKind(c)].filter(Boolean).join(' · '), 'caseopen', c.id)) + (y.looks ? `<div class="yolook">${y.looks}</div>` : ''),
  miss: (y) => { const qs = y.miss.filter(x => x.q).length, a = areaOf(y.n), s = y.past.length && yoL(db.scores).find(x => Array.isArray(x) && x[0] === a);
    return yoFew('miss', y.miss, x => yoRow('miss', yoCut(x.t), [x.k < 0 ? '' : 'Step ' + (x.k + 1), lookDay(x.l.d)].filter(Boolean).join(' · '), x.k < 0 ? '' : 'storyjump', x.k)) + (y.past.length ? yoRow('miss', `${y.past.length} from another question bank`, [lookDay(y.past[0]), s ? `${esc(a)} is at ${Math.round(+s[1]) || 0}%` : ''].filter(Boolean).join('. '), 'goto', 'Gaps') : '')
      + (qs ? `<button class="btn yotry" data-a="yotry">Try ${qs === 1 ? 'it' : 'the ' + qs} again</button>` : ''); },
  card: (y) => { const n = y.n;
    return yoRow('card', y.due ? `${y.due} due today` : `${plural(y.cards.length, 'card', 'cards')}`, y.due ? (y.due < y.cards.length ? `${y.cards.length} in all` : '') : 'None due today', 'topiccards', n, 'play')
      + `<div class="yocards">${yoFew('card', y.cards, c => `<button class="lp" data-a="tcardedit" data-v="${esc(c.id)}">${yoCut(c.f, 80)}${aiUnchecked(c) ? ' <span class="aiflag sm">AI · not checked</span>' : ''}</button>`)}</div>`
      + `<div class="row yoacts"><button class="btn sm" data-a="tcardnew">+ Card</button>${yoAI(n)}${y.cards.some(c => !c.from) ? '<button class="tlink s" data-a="topicanki">Send to Anki</button>' : ''}</div>`; }
};
const yoAdd = (y, full) => `<div class="yoadd">${full ? '' : `<button data-a="ynew">${YO_IC.note}Note</button><button data-a="lecopen">${YO_IC.lec}Lecture</button>`}<button data-a="yolog">${YO_IC.pat}Patient</button>${full === 2 ? '' : `<button data-a="tcardnew">${YO_IC.card}Card</button>`}${y.cards.length || !aiCan() ? '' : `<span>${yoAI(y.n)}</span>`}</div>`;
// Their own notes on a topic, on any topic, with no heading to choose (Sofia, 30 Dec 2026: "I can't just add my own notes so own section"). Kept as typed in
// db.ownNotes = { topic: [{ id, at, t, ed?, title?, from? }] }; at and ed are when it was written and last changed, doc is the same note with its shape (notes.js), fine the names they said aren't a patient's, bin when it was deleted; half-typed ones in db.noteDrafts, so closing Mess loses nothing. On this device, never sent to an AI, never shown to others.
const YO_NOTE_MAX = 500000, YO_LINES = 8, yoO = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const yoFree = (n) => yoL(yoO(db.ownNotes)[n]).filter(x => x && !x.bin && yoS(x.id) && (yoS(x.t).trim() || yoS(x.title)));
const yoDraft = (n) => { const d = yoO(db.noteDrafts)[n]; return d && typeof d === 'object' ? { id: yoS(d.id), t: yoS(d.t), from: yoS(d.from), fine: yoL(d.fine).filter(yoS), ...(yoS(d.title) ? { title: d.title } : {}), ...(d.doc ? { doc: d.doc } : {}) } : null; };
const yoSay = (d) => [d.title, d.t, d.from, d.ask].filter(Boolean).join('\n'), yoFine = (d, f) => { let k = d.fine; for (let h = f; h && f.it.includes(h.it) && !k.includes(h.it); h = flagIn(yoSay(d), k)) k = [...k, h.it]; return k; }; // "Mr John Smith" said once covers the "John Smith" in it
const yoDraftSet = (n, d) => { const m = { ...yoO(db.noteDrafts) }; if (d) m[n] = d; else delete m[n]; if (Object.keys(m).length) db.noteDrafts = m; else delete db.noteDrafts; save(); };
const yoFreeSet = (n, l) => { const m = { ...yoO(db.ownNotes) }; if (l.length) m[n] = l; else delete m[n]; db.ownNotes = m; save(); };
const yoFrom = (f) => /^(Written|Drawn) by AI/.test(f) ? f : 'From ' + f;
// A note put there for them (the chat, a lecture they brought in): in one place, so every note has the same shape.
const yoAddNote = (n, x) => { const l = yoL(yoO(db.ownNotes)[n]), id = 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); yoFreeSet(n, [{ id, at: Date.now(), ...x }, ...l]); return id; };
// Their own topic is going: its notes, and any half-typed ones, stay in All your notes with no topic.
const yoLoose = (n) => {
  const m = { ...yoO(db.ownNotes) }, l = yoL(m[n]), r = { ...yoO(db.noteDrafts) }; if (l.length) { m[''] = [...l, ...yoL(m[''])]; delete m[n]; db.ownNotes = m; }
  Object.keys(r).forEach((k, i) => { if (k !== n && !k.startsWith(n + '\u0001')) return; const d = r[k]; delete r[k]; const to = k === n ? '' : k.slice(n.length); r[to in r ? '\u0001n' + Date.now().toString(36) + i : to] = d; }); if (db.noteDrafts) db.noteDrafts = r;
};
// Deleted, and back again: the flashcards made from a note go and come with it.
const yoBin = (n, id, on) => { const mine = (c) => c.note === id; let kept = on ? (db.cards || []).filter(mine) : []; yoFreeSet(n, yoL(yoO(db.ownNotes)[n]).map(x => { if (!x || x.id !== id) return x; const { bin, kept: k, ...y } = x; if (on) return { ...y, bin: Date.now(), ...(kept.length ? { kept } : {}) }; kept = yoL(k); return y; })); const l = (db.cards || []).filter(c => !mine(c)); if (on || kept.length) db.cards = on ? l : [...l, ...kept]; save(); };
// Under the answer of a card made from a note: the way back to it.
const noteBack = (c) => { const e = c.note && Object.entries(yoO(db.ownNotes)).find(([, l]) => yoL(l).some(x => x && x.id === c.note && !x.bin)); return e ? `<p class="s"><button class="tlink" data-a="ynopen" data-v="${esc(e[0] + '|' + c.note)}">Open your note</button></p>` : ''; };
// The words as they typed them, line by line. Two or more lines in a row that start with a letter of their own ("S: Subjective") are an acronym: the letters stand out.
const yoAcr = (l) => { // for each line: where its letter is, or null
  const ac = l.map((x) => /^\s*([A-Za-z])\s*(?:[:=.)–-]\s*|\s)(\S.*)$/.exec(x)).map((m, i) => m && /[A-Z]/.test(m[1]) && !/^[AI]\s+[a-z]/.test(m[0].trim()) && !(i === 0 && /^\s*[A-Z]\s+[A-Z]{2}/.test(m[0])) ? { at: m[0].search(/\S/), b: m[1], s: m[2] } : null);
  return ac.map((x, i) => x && (ac[i - 1] || ac[i + 1]) ? x : null);
};
function yoLines(t) {
  const l = t.split('\n'), ac = yoAcr(l);
  return l.map((x, i) => ac[i] ? `<p class="yoac"><b>${ac[i].b}</b><span>${esc(ac[i].s)}</span></p>` : x.trim() ? `<p>${esc(x)}</p>` : i && l[i - 1].trim() ? '<p class="yogap"></p>' : '');
}
// A note with a shape of its own (notes.js), drawn to read. Plain lines go through yoLines, so an acronym looks the same here.
function yoDocHTML(doc, most) {
  const K = (n) => yoL(n && n.content), IN = (n) => K(n).map(c => c.type === 'hardBreak' ? '<br>' : yoL(c.marks).reduce((s, m) => m.type === 'bold' ? `<b>${s}</b>` : m.type === 'italic' ? `<i>${s}</i>` : m.type === 'highlight' ? `<mark>${s}</mark>` : s, esc(yoS(c.text)))).join(''), L = (n) => K(n).map(x => `<li>${n.type === 'taskList' ? `<span class="yotk">${x.attrs && x.attrs.checked ? '☑' : '☐'}<span class="phsr">${x.attrs && x.attrs.checked ? ' done' : ' to do'}</span></span> ` : ''}${K(x).map(B).join('')}</li>`).join('');
  const B = (n) => n.type === 'sketch' ? cardPic({ k: yoS(n.attrs && n.attrs.k) }) : n.type === 'heading' ? `<h4>${IN(n)}</h4>` : n.type === 'orderedList' ? `<ol start="${+(n.attrs && n.attrs.start) || 1}">${L(n)}</ol>` : /List$/.test(n.type) ? `<ul${n.type === 'taskList' ? ' class="yotl"' : ''}>${L(n)}</ul>` : n.type === 'table' ? `<div class="yotab" tabindex="0" role="group" aria-label="Table"><table>${K(n).map(r => `<tr>${K(r).map(c => { const t = c.type === 'tableHeader' ? 'th' : 'td'; return `<${t}>${K(c).map(IN).join('<br>')}</${t}>`; }).join('')}</tr>`).join('')}</table></div>` : `<p>${IN(n)}</p>`;
  const l = K(doc).slice(0, most), ac = yoAcr(l.map(n => n.type === 'paragraph' && K(n).every(c => c.type === 'text' && yoL(c.marks).every(m => m.type === 'hide')) ? K(n).map(c => c.text).join('') : '')); return l.map((n, i) => ac[i] ? `<p class="yoac"><b>${ac[i].b}</b><span>${esc(ac[i].s)}</span></p>` : B(n)).join('');
}
function yoFreeHTML(n) {
  const open = yoDraft(n);
  return yoFree(n).filter(x => !open || open.id !== x.id).map(x => {
    let t = yoS(x.t), all = ui.ynAll === x.id; const D = x.doc && yoL(x.doc.content).length ? x.doc : null, long = D ? D.content.length > YO_LINES + 2 || t.length > 1500 : t.split('\n').length > YO_LINES + 2 || t.length > 900; if (long && !all) t = t.split('\n').slice(0, YO_LINES).join('\n').slice(0, 800);
    const day = new Date(+x.at || 0), sub = [noteOnQ(x.id) && 'On a question', yoS(x.from) && esc(yoFrom(x.from)), +x.at ? day.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''].filter(Boolean).join(' · ');
    return `<article class="yonote"><div data-a="ynedit" data-v="${esc(x.id)}">${yoS(x.title) ? `<h3>${esc(x.title)}</h3>` : ''}${D ? yoDocHTML(D, long && !all ? YO_LINES : 1e4) : yoLines(t).join('')}</div>${long ? `<button class="tlink yoall" data-a="ynall" data-v="${esc(x.id)}">${all ? 'Show less' : 'Show all'}</button>` : ''}<footer><span>${sub}</span>${qnAsk(x.id)}<button class="ib" data-a="ynedit" data-v="${esc(x.id)}" aria-label="Edit this note" title="Edit">${YO_IC.edit}</button><button class="ib" data-a="yndel" data-v="${esc(x.id)}" aria-label="Delete this note" title="Delete">${YO_IC.bin}</button></footer></article>`;
  }).join('');
}
const yoWarn = (d) => { const f = d && whoOn() && flagIn(yoSay(d), d.fine); return f ? `<p>${esc(f.what)} <b>${esc(f.it)}</b></p><button class="btn sm" data-a="ynfine">It isn’t a patient</button>` : ''; };
function yoWrite(n) {
  const left = (k, d) => yoRow('note', 'Not saved yet', yoCut(d.title || d.t, 60), 'ynopen', k), more = Object.keys(yoO(db.noteDrafts)).filter(k => k.startsWith(n + '\u0001')).map(k => left(k.replace('\u0001', '|'), yoDraft(k))).join(''), d = yoDraft(n); if (!d) return more; if (d.doc) return left(n + '|', d) + more; // those two were left in the page itself (notes.js), so they open there
  return `<div class="yowrite" role="group" aria-label="${d.id ? 'Change your note' : 'A new note'}"><textarea class="f" id="yntext" rows="6" maxlength="${YO_NOTE_MAX}" aria-label="Your note" placeholder="Type or paste anything: your own words, an acronym, a line from a lecture">${esc(d.t)}</textarea><input class="f" id="ynfrom" maxlength="200" aria-label="Where it’s from, if you like" placeholder="Where it’s from, if you like" value="${esc(d.from)}"><div class="yowarn" id="ynwarn" role="alert"></div><div class="row"><button class="btn pri" data-a="ynsave">Save</button><button class="btn" data-a="yncancel">Cancel</button></div></div>`;
}
let SK_LOAD = null; const skOn = () => SK_LOAD = SK_LOAD || loadScript('js/notedraw.js', () => typeof SK === 'object').catch(e => { SK_LOAD = null; throw e; }); // drawings: on a note, a topic and a flashcard
let NP_LOAD = null; const npOn = () => { // the page they write on, fetched the first time a note is opened
  if (typeof npOpen === 'function') return Promise.resolve(true); if (NP_LOAD) return NP_LOAD; const slow = setTimeout(() => toast('Opening…'), 600), l = document.createElement('link'), css = new Promise((ok, no) => { l.onload = ok; l.onerror = no; }); l.rel = 'stylesheet'; l.href = 'js/notes.css'; document.head.append(l);
  return NP_LOAD = Promise.all([css, whoLoad(), loadScript('assets/note-editor.min.js', () => typeof TIP === 'object')]).then(() => loadScript('js/notes.js', () => typeof npOpen === 'function')).then(() => loadScript('js/notetpl.js', () => typeof ntGuess === 'function')).then(skOn).then(() => { SK.tidy(); return true; }, () => { NP_LOAD = null; l.remove(); return false; }).finally(() => clearTimeout(slow));
};
// Notes from before there was one kind (under headings, on steps, by an AI, diagrams) move into Your notes: onenote.js, fetched only when some are there.
let omT = 0, omStuck = 0, omWait = 250; const omDrawn = () => Object.values(yoO(db.myDiagrams)).reduce((k, m) => k + Object.values(yoO(m)).reduce((a, l) => a + (Array.isArray(l) ? l.length : 1), 0), 0);
const omText = () => ['myNotes', 'aiNotes', 'deepNotes', 'stepNotes'].some(f => Object.keys(yoO(db[f])).length), omWant = () => !SAMPLE && (omText() || omDrawn() > omStuck);
const omSoon = () => { if (omT || !omWant()) return; omT = setTimeout(() => { loadScript('js/onenote.js', () => typeof omMove === 'function').then(() => omMove()).then(() => { omStuck = omDrawn(); }, () => { }).then(() => { omT = 0; if (omWant()) setTimeout(omSoon, omText() ? omWait = Math.min(omWait * 2, 60000) /* no signal, or it could not: ask less and less often */ : 5000); else omWait = 250; }); }, 0); };
omSoon();
let yoDraftT = 0;
const yoDraftRead = () => { const e = document.getElementById('yntext'), n = ui.topic, d = e && yoDraft(n); if (!d) return null; d.t = e.value.slice(0, YO_NOTE_MAX); d.from = document.getElementById('ynfrom').value.slice(0, 200); return d; };
document.addEventListener('input', (e) => { if (!e.target || !/^yn(text|from)$/.test(e.target.id)) return; clearTimeout(yoDraftT); const n = ui.topic, keep = () => { const d = ui.topic === n && yoDraftRead(); if (d) yoDraftSet(n, d); }; yoDraftT = setTimeout(keep, 300); const w = document.getElementById('ynwarn'); if (w && w.innerHTML && !yoWarn(yoDraftRead())) w.innerHTML = ''; });
addEventListener('pagehide', () => { const d = yoDraftRead(); if (d) yoDraftSet(ui.topic, d); });
// A new or changed card is typed here, beside the cards, instead of under the story.
let yoDraw = false;
{ const base = topicAdd; topicAdd = function (n) { return !yoDraw && ui.tform && ui.tform.k === 'card' && ui.page === 'Topics' && TOPICS.has(n) ? '' : base(n); }; }
const yoForm = (n) => { if (!ui.tform || ui.tform.k !== 'card') return ''; yoDraw = true; try { return topicAdd(n); } finally { yoDraw = false; } };
const yoCol = (n) => !isPhone() && innerWidth >= YO_WIDE && typeof lsOn === 'function' && lsOn() && storyHas(n); // a column of its own
// How they use it. Decided once when a topic is opened and kept until they leave it, so nothing moves under a finger.
const YO_SKIP = 8, YO_LEAD = 3; // topics in a row without opening it before it shrinks · opens before a tile takes the lead
const yoUse = () => { const u = db.yoUse && typeof db.yoUse === 'object' ? db.yoUse : {}, n = (x) => Number.isInteger(x) && x > 0 ? Math.min(x, 99) : 0; return { note: n(u.note), lec: n(u.lec), pat: n(u.pat), miss: n(u.miss), card: n(u.card), skip: n(u.skip) }; };
let yoV = null; // this visit: { n, small, lead, told }
const yoVisit = (n) => { if (yoV && yoV.n === n) return yoV; const u = yoUse(), l = YO_K.slice().sort((a, b) => u[b] - u[a]); return yoV = { n, small: u.skip >= YO_SKIP, lead: u[l[0]] >= YO_LEAD && u[l[0]] >= u[l[1]] + 2 ? l[0] : '' }; };
const yoUsed = (k) => { const u = yoUse(); if (k in u && k !== 'skip') { u[k]++; if (u[k] > 60) for (const x of YO_K) u[x] = u[x] >> 1; } u.skip = 0; db.yoUse = u; if (yoV) { yoV.small = false; yoV.told = true; } save(); };
const yoAt = (n) => ui.yo && ui.yo.n === n ? ui.yo.o : null;
function yoBox(t, cases, cards, notes) {
  const n = t.name; let y; try { y = yoOf(n, cases, cards); } catch (e) { console.warn('yours', e); return notes || ''; }
  const v = yoVisit(n), l = yoTiles(y), has = l.map(x => x[0]), sec = (k, h) => `<section class="yosec"><h2>${YO_IC[k]}${YO_HEAD[k]}</h2>${h}</section>`;
  if (notes) return `<div class="yours yofull" id="yours">${notes}${y.lecs.length ? sec('lec', yoIn.lec(y)) : ''}${has.filter(k => k !== 'lec' && k !== 'note').map(k => sec(k, yoIn[k](y))).join('')}${ui.tform && ui.tform.k === 'card' ? yoForm(n) : yoAdd(y, has.includes('card') ? 2 : 1)}</div>`;
  let o = yoAt(n); const slim = (what, a, on) => `<button class="yoslim" data-a="${a}" data-v="${a === 'yotile' ? 'add' : ''}" aria-expanded="${on}"><b>Yours</b><span>${what}</span>${YO_IC[a === 'yotile' ? 'add' : 'go']}</button>`;
  if (!l.length) return `<section class="yours yonone" id="yours" aria-label="Yours">${slim('Add a note, lecture, patient or card', 'yotile', o === 'add')}${o === 'add' ? yoAdd(y) : ''}${yoWrite(n)}${yoForm(n)}</section>`;
  const col = yoCol(n); if (v.small && !col && !o && !ui.tform && !yoDraft(n)) return `<section class="yours yonone" id="yours" data-on="1" aria-label="Yours">${slim(l.map(([, c, w]) => c + ' ' + w).join(', '), 'yogrow', false)}</section>`;
  if (has.includes(v.lead)) l.sort((a, b) => (b[0] === v.lead) - (a[0] === v.lead));
  if (o === null) o = col ? [v.lead, 'miss', 'pat', 'note', 'lec', 'card'].find(k => has.includes(k)) : ''; if (o !== 'add' && !has.includes(o)) o = '';
  return `<section class="yours" id="yours" data-on="1" aria-labelledby="yo-h"><div class="yohead"><h2 id="yo-h">Yours</h2><button class="ib" data-a="yotile" data-v="add" aria-expanded="${o === 'add'}" aria-label="Add something of yours" title="Add something of yours">${YO_IC.add}</button></div>${o === 'add' ? yoAdd(y) : ''}${yoWrite(n)}
    <div class="yotiles">${l.map(([k, c, w]) => `<button class="yotile" data-a="yotile" data-v="${k}" aria-expanded="${o === k}">${YO_IC[k]}<b>${c}</b><span>${w}</span></button>`).join('')}</div>${o && o !== 'add' ? `<div class="yoopen">${yoIn[o](y)}</div>` : ''}${yoForm(n)}</section>`;
}
// A redraw keeps the story where it was (boot.js), so a list opening above it would push the tile just pressed off the screen: hold this box instead.
const yoHold = () => { const y = () => { const e = document.getElementById('yours'); return e ? e.getBoundingClientRect().top : 0; }, was = y(); render(); const d = y() - was; if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: 'instant' }); };
const yoShow = (o, top) => { ui.yo = { n: ui.topic, o }; ui.yoAll = null; yoHold(); const b = document.querySelector(`#yours [data-a="yotile"][data-v="${o || 'add'}"]`); if (!b) return; if (top) document.getElementById('yours').scrollIntoView({ block: 'start' }); try { b.focus({ preventScroll: true }); } catch (e) { } };
// On the step itself, so a miss is seen where it matters. Counted when the topic is opened and kept until it is left: a mark arriving above the
// question just answered would push it down the page.
let yoMk = null;
{ const g = act.topicopen; act.topicopen = function (v) { yoMk = yoV = ui.yo = null; return g(v); }; }
function yoMarks() {
  const n = ui.topic; if (ui.page !== 'Topics' || !n || !TOPICS.has(n) || typeof STORY !== 'object' || !STORY[n]) { yoMk = null; return; } if (!yoMk || yoMk.n !== n) yoMk = { n, c: sideSteps(n).map((_, k) => stepWrong(n, k).length) };
  document.querySelectorAll('.story .sstep').forEach((e) => { const old = e.querySelector('.yomark'), k = +e.id.slice(5), c = yoMk.c[k]; if (old) old.remove(); const h = c && e.querySelector('h2'); if (h) h.insertAdjacentHTML('afterend', `<button class="yomark" data-a="yomiss">${YO_IC.miss}You missed ${c === 1 ? 'one' : c} here</button>`); });
}
{ const base = render; render = function () { const r = base.apply(this, arguments); try { yoMarks(); if (yoV && !yoV.told && ui.page === 'Topics' && ui.topic === yoV.n && document.querySelector('#yours[data-on]')) { yoV.told = true; const u = yoUse(); u.skip++; db.yoUse = u; save(); } } catch (e) { } return r; }; }
Object.assign(act, {
  yotile: (v) => { const b = document.querySelector(`#yours [data-a="yotile"][data-v="${v}"]`), on = b && b.getAttribute('aria-expanded') === 'true'; if (!on) yoUsed(v); yoShow(on ? '' : v); const f = document.querySelector(`#yours [data-a="yotile"][data-v="${v}"]`); if (f) f.focus({ preventScroll: true }); },
  yoall: (v) => { ui.yoAll = ui.yoAll === v ? null : v; yoHold(); const b = document.querySelector(`#yours [data-a="yoall"][data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); },
  yogrow: () => { yoUsed(''); yoShow(''); const b = document.querySelector('#yours .yotile'); if (b) b.focus({ preventScroll: true }); }, // the slim row, back to the tiles
  yomiss: () => { yoUsed('miss'); yoShow('miss', true); },
  yotry: () => { const n = ui.topic, ids = new Set(yoOf(n).miss.filter(x => x.q).map(x => x.id)); missedStart(qsFor(n).filter(q => q.item && ids.has(q.item.id))); },
  // ---- their own notes
  // They open as a page of their own. With no signal the first time, the plain box on the topic does it instead.
  ynew: async () => { const n = ui.topic; if (!TOPICS.has(n)) return; if (await npOn()) { if (ui.topic !== n) return; yoUsed('note'); ui.yo = { n, o: 'note' }; npOpen(n, '', ['ynew', '']); return; } if (ui.topic !== n) return; if (!yoDraft(n)) yoDraftSet(n, { id: '', t: '', from: '' }); yoUsed('note'); ui.yo = { n, o: ui.yo && ui.yo.o === 'add' ? '' : yoAt(n) }; yoHold(); const t = document.getElementById('yntext'); if (t) { t.scrollIntoView({ block: 'nearest' }); t.focus({ preventScroll: true }); } },
  ynedit: async (v) => { const n = ui.topic, x = yoFree(n).find(x => x.id === v); if (!x) return; if (await npOn()) { if (ui.topic === n) npOpen(n, v, ['ynedit', v]); return; } if (ui.topic !== n) return; if (x.doc) { toast('Changing this one needs a signal the first time.'); return; } const was = yoDraftRead() || yoDraft(n); if (was && was.t.trim() && was.id !== v) { toast('Save or cancel the note you’re writing first.'); return; } yoDraftSet(n, { id: v, t: x.t, from: yoS(x.from) }); yoHold(); const t = document.getElementById('yntext'); if (t) { t.scrollIntoView({ block: 'nearest' }); t.focus({ preventScroll: true }); } },
  ynsave: async () => {
    const n = ui.topic, d = yoDraftRead(); if (!d) return; clearTimeout(yoDraftT); if (!d.t.trim()) { needText('yntext', 'Type something first.'); return; }
    yoDraftSet(n, d); if (!whoOn()) { try { await whoLoad(); } catch (e) { toast('The check for patient details didn’t load, so read it over yourself.'); } if (ui.topic !== n || !yoDraft(n)) return; } const warn = yoWarn(d); if (warn) { const w = document.getElementById('ynwarn'); w.innerHTML = warn; w.querySelector('button').focus({ preventScroll: true }); w.scrollIntoView({ block: 'nearest' }); return; }
    const l = yoL(yoO(db.ownNotes)[n]).slice(), i = l.findIndex(x => x && x.id === d.id), rec = { ...(i < 0 ? { id: 'n' + Date.now().toString(36), at: Date.now() } : l[i]), t: d.t }; if (i >= 0) rec.ed = Date.now(); delete rec.from; if (d.from.trim()) rec.from = d.from.trim(); if (d.fine.length) rec.fine = d.fine;
    if (i < 0) l.unshift(rec); else l[i] = rec; yoDraftSet(n, null); yoFreeSet(n, l); ui.yo = { n, o: 'note' }; yoHold(); toast('Saved'); const b = document.querySelector('#yours [data-a="ynedit"][data-v="' + rec.id + '"]'); if (b) b.focus({ preventScroll: true });
  },
  ynfine: () => { const n = ui.topic, d = yoDraftRead(), f = d && whoOn() && flagIn(yoSay(d), d.fine); if (!f) return; d.fine = yoFine(d, f); yoDraftSet(n, d); return act.ynsave(); },
  yncancel: () => { const n = ui.topic, d = yoDraftRead(); clearTimeout(yoDraftT); yoDraftSet(n, null); yoHold(); const old = d && d.id && yoFree(n).find(x => x.id === d.id); if (d && d.t.trim() && !(old && old.t === d.t)) undoToast('Not saved.', () => { yoDraftSet(n, d); render(); }); },
  yndel: (v) => { const n = ui.topic; if (!yoFree(n).some(x => x.id === v)) return; yoBin(n, v, true); yoHold(); undoToast('Note deleted.', () => { yoBin(n, v, false); render(); }); }, // kept for 30 days under Deleted in All your notes
  ynopen: async (v) => { const i = v.lastIndexOf('|'), n = v.slice(0, i); if (await npOn()) npOpen(n, v.slice(i + 1), null); else if (n) act.ynfind(n); else toast('That needs a signal the first time.'); },
  npall: async () => { ui.tbx = null; if (!await npOn()) { toast('That needs a signal the first time.'); return; } render(); npList(); },
  ynall: (v) => { ui.ynAll = ui.ynAll === v ? null : v; yoHold(); const b = document.querySelector(`#yours [data-a="ynall"][data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); },
  ynfind: (v) => { act.mineopen(v); if (!TOPICS.has(v)) return; ui.yo = { n: v, o: 'note' }; render(); const e = document.getElementById('yours'); if (e) e.scrollIntoView({ block: 'start' }); },
  // The placement box, blank, with the topic as a tag so the note comes back to this page. A log they had half typed is left as it is.
  yolog: async () => { const n = ui.topic; ui.curId = null; go('Placement'); logLoad(); try { await LOG_LOAD; } catch (e) { } if (!logsOn() || ui.page !== 'Placement') return; if (!LOGD.t.trim()) { LOGD = { ...LOG0(), tags: [n] }; render(); } const b = document.getElementById('logt'); if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); b.setSelectionRange(b.value.length, b.value.length); } }
});
// "Your topics" and search go to the student's own things: they are here now.
{ const base = act.mineopen; act.mineopen = function (v) { const k = TOPICS.has(v) && yourTopics().get(v) || {}, o = k.cases ? 'pat' : k.cards ? 'card' : k.notes ? 'note' : ''; base(v); if (!o || !TOPICS.has(v)) return; ui.yo = { n: v, o }; render(); const e = document.getElementById('yours'), h = e && (e.querySelector(`[data-a="yotile"][data-v="${o}"]`) || e.querySelector('h2')); if (!h) return; if (h.matches('h2')) h.tabIndex = -1; e.scrollIntoView({ block: isPhone() ? 'start' : 'nearest' }); h.focus({ preventScroll: true }); ui.noPlace = { n: v, y: scrollY, phone: isPhone() }; }; }
matchMedia(`(min-width:${YO_WIDE}px)`).addEventListener('change', () => { if (ui.page === 'Topics' && ui.topic && !/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) render(); });
