// Mess · onenote.js · One kind of note on a topic (Sofia, 30 Dec 2026: "ok" to one kind of note, and to taking out the old fixed-heading pages).
// Until then a topic could hold lines under fixed headings (db.myNotes), a note on each step (db.stepNotes), lines an AI wrote (db.aiNotes, db.deepNotes)
// and diagrams (db.myDiagrams). This moves all of it into Your notes (db.ownNotes), each named after the heading or step it came from.
// Fetched only when something is in one of those places (omWant, yours.js), looked at after every save: an old backup, an old "my edits" file or a tab still
// on the old Mess can put words there at any time.
// Losing nothing: a note's id is made from where it was and what it says, so two tabs moving the same save make the same note; db.merged remembers what was
// moved, so one they delete stays deleted; the words and the emptied place are saved in one go; a drawing's old place is emptied only once the drawing is kept.
const OM_AI = 'Written by AI, not checked', OM_DRAWN = 'Drawn by AI, not checked';
const omId = (s) => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = (a * 33 ^ c) >>> 0; b = (b * 31 ^ c) >>> 0; } return a.toString(36) + b.toString(36); };
const omHead = (n, i) => ((((TOPICS.get(n) || {}).kind === 'd' ? TEACH_D : TEACH_C)[+i] || ['A note'])[0]);
const omKnown = (id) => Object.hasOwn(yoO(db.merged), id) || Object.values(yoO(db.ownNotes)).some(l => yoL(l).some(x => x && x.id === id));
function omAdd(n, id, note) { db.merged = { ...yoO(db.merged), [id]: 1 }; db.ownNotes = { ...yoO(db.ownNotes) }; db.ownNotes[n] = [...yoL(db.ownNotes[n]), { id, at: 0, ...note }]; }
// Colours and bold they put on a line come along: any colour or underline becomes the note's one highlighter.
function omDoc(lines, mk) {
  if (!lines.some(t => yoL(mk[t]).length)) return null;
  return { type: 'doc', content: lines.map(t => { const at = [...t].length ? Array.from({ length: t.length }, (_, k) => yoL(mk[t]).reduce((o, m) => m && k >= m.s && k < m.e ? { h: o.h || m.k !== 'b', b: o.b || m.k === 'b' } : o, { h: false, b: false })) : [], c = []; let from = 0;
    for (let k = 1; k <= t.length; k++) if (k === t.length || at[k].h !== at[from].h || at[k].b !== at[from].b) { const marks = [at[from].b && { type: 'bold' }, at[from].h && { type: 'highlight' }].filter(Boolean); c.push({ type: 'text', text: t.slice(from, k), ...(marks.length ? { marks } : {}) }); from = k; }
    return { type: 'paragraph', content: c }; }) };
}
function omWords() {
  let k = 0; const add = (n, where, title, t, more = {}) => { title = title.slice(0, 200); if (!t.trim()) return; const id = 'mg' + omId([where, n, title, t].join('|')); if (omKnown(id)) return; omAdd(n, id, { t, title, ...more }); k++; };
  for (const [f, ai] of [['myNotes', 0], ['aiNotes', 1], ['deepNotes', 1]]) {
    for (const [n, m] of Object.entries(yoO(db[f]))) for (const [i, l] of Object.entries(yoO(m))) { const lines = yoL(l).filter(x => yoS(x).trim()), mk = ai ? {} : yoO(yoO(yoO(db.noteMarks)[n])[i]), doc = lines.every(x => !x.includes('\n')) ? omDoc(lines, mk) : null; add(n, f + i, omHead(n, i), lines.join('\n'), { ...(ai ? { from: OM_AI } : {}), ...(doc ? { doc } : {}) }); }
    delete db[f];
  }
  for (const [n, m] of Object.entries(yoO(db.stepNotes))) for (const [h, t] of Object.entries(yoO(m))) add(n, 'step', h, yoS(t));
  delete db.stepNotes; return k;
}
// ---- drawings: a photo or picture becomes the note's own drawing (notedraw.js), so it can be drawn on; a table becomes a table.
const omPic = (src) => new Promise((ok, no) => { const im = new Image(), t = setTimeout(no, 8000); im.onload = () => { clearTimeout(t); ok(im); }; im.onerror = () => { clearTimeout(t); no(new Error('picture')); }; im.src = src; });
function omSvg(svg, own) { // to a picture: the page only shows drawings it can check
  const c = own ? svg : cleanSVG(svg); /* own: Mermaid's, drawn here a moment ago, whose colours are in a style sheet the cleaner takes out. It is only ever shown as a picture, where nothing in it can run */ if (!c) throw new Error('svg'); const r = new DOMParser().parseFromString(c, 'image/svg+xml').documentElement, v = String(r.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number), w = v.length === 4 && v[2] > 0 && v[3] > 0 ? v[2] : parseFloat(r.getAttribute('width')) || 600, h = v.length === 4 && v[2] > 0 && v[3] > 0 ? v[3] : parseFloat(r.getAttribute('height')) || 400, k = Math.min(1400 / w, 3000 / h);
  r.setAttribute('width', Math.round(w * k)); r.setAttribute('height', Math.round(h * k)); r.removeAttribute('style'); if (v.length !== 4) r.setAttribute('viewBox', `0 0 ${w} ${h}`); return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(r));
}
async function omShot(src) { const im = await omPic(src), k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas'); if (!im.width || !im.height) throw new Error('empty'); c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); return { bg: c.toDataURL('image/png').length > 400000 ? c.toDataURL('image/jpeg', .85) : c.toDataURL('image/png'), h: Math.round(1000 * c.height / c.width) }; }
const omQ = (t) => '"' + String(t || ' ').replace(/"/g, "'").replace(/[<>{}|#;`]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90) + '"';
function omFlow(d) { // a diagram an AI described: its boxes and arrows
  const L = ['flowchart ' + (d.kind === 'tree' ? 'LR' : 'TD')];
  if (d.kind === 'tree') { L.push('  r[' + omQ(d.root) + ']'); yoL(d.branches).forEach((b, j) => { L.push(`  b${j}[${omQ(b.label)}]`, `  r --> b${j}`); yoL(b.items).forEach((it, k) => L.push(`  i${j}_${k}[${omQ(it)}]`, `  b${j} --- i${j}_${k}`)); }); return L.join('\n'); }
  const ids = {}; yoL(d.nodes).forEach((x, k) => { ids[x.id] = 'n' + k; const q = omQ(x.label); L.push('  n' + k + (x.type === 'decision' ? '{' + q + '}' : x.type === 'start' || x.type === 'end' ? '([' + q + '])' : '[' + q + ']')); });
  yoL(d.edges).forEach(e => { if (ids[e.from] && ids[e.to] && e.from !== e.to) L.push('  ' + ids[e.from] + ' -->' + (e.label ? '|' + omQ(e.label) + '|' : '') + ' ' + ids[e.to]); }); return L.join('\n');
}
async function omDraw(src) { await loadScript('assets/mermaid.min.js', () => window.mermaid); mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', flowchart: { htmlLabels: false, useMaxWidth: false }, themeVariables: { fontFamily: 'system-ui, sans-serif', fontSize: '15px', primaryColor: '#ffffff', primaryTextColor: '#0E1B33', primaryBorderColor: '#4C586E', lineColor: '#4C586E', edgeLabelBackground: '#ffffff' } }); return (await mermaid.render('om' + Math.random().toString(36).slice(2, 9), src)).svg; }
const omLabels = (d) => d.kind === 'tree' ? [d.root, ...yoL(d.branches).flatMap(b => [b && b.label, ...yoL(b && b.items)])] : yoL(d.nodes).map(x => x && x.label);
const omTable = (d) => { const P = (t) => ({ type: 'paragraph', ...(yoS(t) ? { content: [{ type: 'text', text: t }] } : {}) }), R = (l, type) => ({ type: 'tableRow', content: yoL(l).map(t => ({ type, content: [P(String(t == null ? '' : t))] })) }); return { type: 'doc', content: [{ type: 'table', content: [R(d.cols, 'tableHeader'), ...yoL(d.rows).map(r => R(r, 'tableCell'))] }] }; };
async function omPicture(d, id) {
  const title = (yoS(d.title).trim() || 'Drawing').slice(0, 200), from = d.mine ? {} : { from: OM_DRAWN };
  if (d.kind === 'compare') return { t: [d.cols, ...yoL(d.rows)].map(r => yoL(r).join(' | ')).join('\n'), title, ...from, doc: omTable(d) };
  let src; if (d.kind === 'image') { if (!IMG_OK.test(d.img || '')) throw new Error('picture'); src = d.img; } else src = d.kind === 'picture' ? omSvg(yoS(d.svg)) : omSvg(await omDraw(d.kind === 'mermaid' ? mmdClean(yoS(d.src).slice(0, 6000)) : omFlow(d)), true);
  const s = await omShot(src); await skOn(); const k = 'd' + omId(id); await SK.put(k, SK.clean({ h: s.h, bg: s.bg })); if (!await SK.get(k)) throw new Error('not kept');
  const x = omLabels(d).filter(yoS).join(', ').slice(0, 4000); return { t: x, title, ...from, doc: { type: 'doc', content: [{ type: 'sketch', attrs: { k, u: k + 'u', x, c: [] } }] } };
}
let omBusy = false; const omSkip = new Set(); // a picture that can't be opened stays where it was, and is tried again next time Mess opens
async function omPictures() {
  const l = Object.entries(yoO(db.myDiagrams)).flatMap(([n, m]) => Object.entries(yoO(m)).flatMap(([i, a]) => (Array.isArray(a) ? a : [a]).filter(d => d && typeof d === 'object').map(d => ({ n, i, d, id: 'mp' + omId([n, i, JSON.stringify(d)].join('|')) })))); let k = 0; const D = db;
  for (const { n, i, d, id } of l) {
    if (omSkip.has(id)) continue; let note = null; try { if (!omKnown(id)) note = await omPicture(d, id); } catch (e) { omSkip.add(id); continue; }
    if (db !== D) return k; // a backup was put back meanwhile: start again on that
    if (note && !omKnown(id)) { omAdd(n, id, note); k++; }
    const m = yoO(yoO(db.myDiagrams)[n]), same = JSON.stringify(d), left = (Array.isArray(m[i]) ? m[i] : m[i] ? [m[i]] : []).filter(x => JSON.stringify(x) !== same); // by what it is: another tab may have changed the list meanwhile
    if (left.length) m[i] = left; else delete m[i]; if (db.myDiagrams && !Object.keys(m).length) delete db.myDiagrams[n]; if (db.myDiagrams && !Object.keys(db.myDiagrams).length) delete db.myDiagrams;
  }
  return k;
}
async function omMove() {
  if (omBusy || SAMPLE) return; omBusy = true;
  try { const w = ['myNotes', 'aiNotes', 'deepNotes', 'stepNotes'].some(f => f in db), a = omWords(); if (w) save(); const b = await omPictures(); if (b) save(); if ((a || b) && !tabBusy()) render(); } finally { omBusy = false; }
}
