// Mess · safety.js · Security and stability: escaping, cleaning SVGs and imports, checking backups, catching errors.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// The app's security policy (which scripts may run, where data may go) comes from Cloudflare as a header, "/app/*" in _headers. As a tag in the
// page it made Chrome fetch the 60-odd scripts one at a time (29 Dec 2026). If the header is ever lost, this same rule still holds: it is put
// in here, before any of a student's own words are drawn. With both in place they are one rule twice. Kept the same by tests/app-policy.test.js.
const APP_POLICY = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob: https:; connect-src 'self' https: http://localhost:* http://127.0.0.1:*; worker-src 'self' blob:; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'none'; form-action 'self' mailto:";
if (/^https?:$/.test(location.protocol) && !window.claude) { const m = document.createElement('meta'); m.httpEquiv = 'Content-Security-Policy'; m.content = APP_POLICY; document.head.append(m); }

// Sites Mess never links to (Sofia, 30 Nov): guideline bodies whose text can't be used (NICE incl. CKS and BNF, BTS, SIGN, GOLD) and revision sites.
const OUT_HOST = /(^|\.)(nice\.org\.uk|brit-thoracic\.org\.uk|sign\.ac\.uk|goldcopd\.org|geekymedics\.com|passmedicine\.com|quesmed\.(com|co\.uk)|pastest\.(com|co\.uk)|medicinescomplete\.com|iatrox\.com|zerotofinals\.com|teachme[a-z]*\.(com|info)|amboss\.com|osmosis\.org|medicstudyguide\.com|onexamination\.com|pulsenotes\.com|uworld\.com)$/i;
const outSite = (u) => { try { return OUT_HOST.test(new URL(String(u)).hostname.replace(/\.+$/, '')); } catch (e) { return false; } };
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SAFE_RE = (re) => { re = String(re || ''); if (re.length > 300 || /\([^)]*[+*][^)]*\)[+*{]/.test(re)) return /$^/; try { return new RegExp(re, 'i'); } catch (e) { return /$^/; } };
const cleanField = (h) => { const x = new DOMParser().parseFromString(String(h).replace(/<br\s*\/?>|<\/div>|<\/li>/gi, ' '), 'text/html'); return (x.body.textContent || '').replace(/\[sound:[^\]]*\]/g, '').replace(/\s+/g, ' ').trim(); };
const IMG_OK = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const SVG_EL = new Set(['svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs', 'lineargradient', 'radialgradient', 'stop']), SVG_AT = new Set(['viewBox', 'd', 'fill', 'stroke', 'stroke-width', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'fx', 'fy', 'dx', 'dy', 'width', 'height', 'points', 'transform', 'opacity', 'fill-opacity', 'stroke-opacity', 'stop-opacity', 'stop-color', 'offset', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'text-anchor', 'font-size', 'font-weight', 'id', 'gradientUnits', 'font-family', 'font-style', 'fill-rule', 'clip-rule', 'stroke-miterlimit', 'dominant-baseline', 'alignment-baseline', 'xmlns']);
function cleanSVG(str) { const doc = new DOMParser().parseFromString(str, 'image/svg+xml'), root = doc.documentElement; if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) return ''; const walk = (el) => { [...el.children].forEach(c => { if (!SVG_EL.has(c.nodeName.toLowerCase())) c.remove(); else walk(c); }); [...el.attributes].forEach(a => { if (!SVG_AT.has(a.name) || /javascript:|url\((?!['"]?#)/i.test(a.value)) el.removeAttribute(a.name); }); }; walk(root); if (!root.getAttribute('viewBox')) { const w = parseFloat(root.getAttribute('width')), h = parseFloat(root.getAttribute('height')); root.setAttribute('viewBox', w > 0 && h > 0 ? '0 0 ' + w + ' ' + h : '0 0 640 400'); } root.removeAttribute('width'); root.removeAttribute('height'); return root.children.length ? new XMLSerializer().serializeToString(root) : ''; }
// The shape of a note (notes.js): only the kinds of block and mark it makes, and only plain settings on them. One that isn't right goes, and the note's words stay.
const NOTE_T = /^(doc|paragraph|heading|bulletList|orderedList|listItem|taskList|taskItem|table|tableRow|tableCell|tableHeader|hardBreak|text|sketch)$/, NOTE_M = /^(bold|italic|highlight|hide)$/;
const NOTE_CAP = 5e6; // more than this browser can keep, so a real note is never cut on the way back from a backup
const noteDoc = (n, deep = 0) => { if (!n || typeof n !== 'object' || !NOTE_T.test(n.type) || deep > 14 || (n.type === 'doc') !== !deep) return null; if (n.type === 'sketch') { const a = n.attrs || {}, I = (x) => typeof x === 'string' && /^[a-z0-9]{1,40}$/i.test(x); return I(a.u) ? { type: 'sketch', attrs: { k: I(a.k) ? a.k : '', u: a.u, x: typeof a.x === 'string' ? a.x.slice(0, 4000) : '', c: (Array.isArray(a.c) ? a.c : []).filter(c => c && I(c.i)).slice(0, 100).map(c => ({ i: c.i, t: typeof c.t === 'string' ? c.t.slice(0, 300) : '' })) } } : null; } if (n.type === 'text') return typeof n.text === 'string' && n.text ? { type: 'text', text: n.text, ...(Array.isArray(n.marks) ? { marks: n.marks.filter(m => m && NOTE_M.test(m.type)).map(m => ({ type: m.type })) } : {}) } : null; const a = Object.entries(n.attrs && typeof n.attrs === 'object' ? n.attrs : {}).filter(([k, v]) => /^(level|start|checked|colspan|rowspan|ac)$/.test(k) && (typeof v === 'boolean' || Number.isInteger(v)) || k === 'ask' && typeof v === 'string' && v.length < 400), c = Array.isArray(n.content) ? n.content.map(x => noteDoc(x, deep + 1)).filter(Boolean) : []; return { type: n.type, ...(a.length ? { attrs: Object.fromEntries(a) } : {}), ...(c.length ? { content: c } : {}) }; };
const noteExtra = (x) => { let doc = null; try { doc = JSON.stringify(x.doc || '').length < NOTE_CAP ? noteDoc(x.doc) : null; } catch (e) { } const f = (Array.isArray(x.fine) ? x.fine : []).filter(y => typeof y === 'string').slice(0, 40).map(y => y.slice(0, 200)); return { ...(doc && doc.content ? { doc } : {}), ...(f.length ? { fine: f } : {}) }; };
// A backup can come from anywhere, so check it before trusting it.
function cleanBackup(data) {
  data = allWays(upToDate(data));
  const d = { ...FRESH() }, hex = /^#[0-9a-f]{6}$/i, fresh = FRESH();
  Object.keys(data).forEach(k => { if (/^(__proto__|constructor|prototype)$/.test(k)) return; const v = data[k]; if (k in fresh && v !== null && typeof v !== typeof fresh[k]) return; if (Array.isArray(fresh[k]) && !Array.isArray(v)) return; d[k] = v; });
  ['customColour', 'customHi', 'pCol'].forEach(k => { if (d[k] && !hex.test(d[k])) d[k] = ''; });
  if (d.theme !== 'custom' && !THEMES[d.theme]) d.theme = 'clean';
  d.profile = { ...fresh.profile, ...(d.profile && typeof d.profile === 'object' ? d.profile : {}) };
  Object.keys(d.profile).forEach(k => { if (typeof d.profile[k] !== 'string') d.profile[k] = ''; else d.profile[k] = d.profile[k].slice(0, 200); });
  d.packs = (Array.isArray(data.packs) ? data.packs : []).map(p => packCheck({ ...p, mess: 'pack' }).pack).filter(p => p && p.id);
  return cleanItems(d);
}

// Check every saved list item by item, so one damaged entry (from an old or edited backup, or a browser glitch)
// can't break a page. Damaged entries are dropped; missing fields get safe defaults.
function cleanItems(d) {
  const O = (x) => !!x && typeof x === 'object' && !Array.isArray(x), S = (x) => typeof x === 'string', N = (x) => typeof x === 'number' && isFinite(x);
  const strs = (a) => Array.isArray(a) ? a.filter(S) : [];
  const objs = (k, fix) => { d[k] = Array.isArray(d[k]) ? d[k].filter(O).map(x => fix ? fix(x) : x).filter(Boolean) : (k in FRESH() ? [] : d[k]); };
  delete d.tabn; // whose save it was (tabs.js), nothing of the student's
  ['missed', 'folders'].forEach(k => { if (k in d) d[k] = strs(d[k]); });
  if (!Array.isArray(d.layout) || !d.layout.every(r => Array.isArray(r) && r.length >= 2 && r.every(S))) d.layout = FRESH().layout;
  objs('tasks', x => S(x.t) || S(x.text) ? x : null);
  objs('day'); objs('other'); objs('memory', x => S(x.text) ? x : null); objs('reports');
  if (Array.isArray(d.scores)) d.scores = d.scores.filter(x => Array.isArray(x) && S(x[0]) && N(x[1])); else d.scores = [];
  objs('history', x => !(S(x.d) && !isNaN(new Date(x.d))) ? null : ({ ...x, topic: S(x.topic) ? x.topic : '', ts: strs(x.ts) }));
  objs('cases', x => !Object.keys(x).some(k => S(x[k]) && x[k].trim()) ? null : ({ ...x, id: S(x.id) ? x.id : 'c' + Date.now() + Math.random().toString(36).slice(2, 6), title: S(x.title) ? x.title : 'Untitled case', folder: S(x.folder) ? x.folder : '', ...('note' in x ? { note: S(x.note) ? x.note : '' } : {}), ...(x.tags ? { tags: strs(x.tags) } : {}), ...('fine' in x ? { fine: strs(x.fine) } : {}) }));
  // Look-ups (looks.js): the answers kept in a log, the ones left, and which log a card came from.
  d.cases.forEach(c => {
    if ('looked' in c) { c.looked = (Array.isArray(c.looked) ? c.looked : []).filter(e => O(e) && S(e.was) && e.was && S(e.q) && e.q.trim()).slice(0, 50).map(e => ({ was: e.was.slice(0, 300), q: e.q.slice(0, 300), a: S(e.a) ? e.a.slice(0, 2000) : '', topic: S(e.topic) ? e.topic.slice(0, 120) : '', step: S(e.step) ? e.step.slice(0, 200) : '', on: S(e.on) && /^\d{4}-\d\d-\d\d$/.test(e.on) ? e.on : '' })); if (!c.looked.length) delete c.looked; }
    if ('lookSkip' in c) { c.lookSkip = strs(c.lookSkip).slice(0, 50).map(x => x.slice(0, 300)); if (!c.lookSkip.length) delete c.lookSkip; }
  });
  if ('cards' in d) objs('cards', x => { if (typeof x.ak === 'string') { if (!x.ak || x.ak.length > 80) return null; x = { ...x, f: S(x.f) ? x.f : '', b: S(x.b) ? x.b : '', dk: S(x.dk) ? x.dk.slice(0, 40) : '', r0: N(x.r0) ? x.r0 : 0 }; } else if ('ak' in x) { x = { ...x }; delete x.ak; } return x.ak || S(x.f) && S(x.b) ? { ...x, id: S(x.id) ? x.id : 'k' + Date.now() + Math.random().toString(36).slice(2, 6), due: N(x.due) ? x.due : 0, topic: S(x.topic) ? x.topic : '', src: S(x.src) ? x.src : '', ai: x.ai === true, checked: S(x.checked) ? x.checked.slice(0, 10) : '' } : null; }); /* an Anki card's words are kept apart (ankicards.js) */
  if ('ankiDecks' in d) objs('ankiDecks', x => S(x.id) && S(x.name) ? { id: x.id.slice(0, 40), name: x.name.slice(0, 80), at: S(x.at) ? x.at.slice(0, 10) : '' } : null);
  if ('myQs' in d) objs('myQs', x => { const opts = strs(x.opts); return S(x.stem) && opts.length >= 2 && Number.isInteger(x.a) && x.a >= 0 && x.a < opts.length ? { ...x, opts, why: S(x.why) ? x.why : '', topic: S(x.topic) ? x.topic : '' } : null; });
  if ('myTopics' in d) objs('myTopics', x => S(x.name) && x.name.trim() ? { ...x, area: S(x.area) ? x.area : '', al: strs(x.al), rel: strs(x.rel), drugs: strs(x.drugs) } : null);
  if ('lectures' in d) objs('lectures', x => ({ ...x, name: S(x.name) ? x.name : 'Lecture', ...(x.title !== undefined && !S(x.title) ? { title: 'Lecture' } : {}), ...(x.topics ? { topics: strs(x.topics) } : {}) }));
  if ('myNotes' in d) { const m = O(d.myNotes) ? d.myNotes : {}; d.myNotes = {}; Object.entries(m).forEach(([n, secs]) => { if (!O(secs)) return; Object.entries(secs).forEach(([i, pts]) => { const l = strs(pts); if (l.length) (d.myNotes[n] = d.myNotes[n] || {})[i] = l; }); }); }
  if ('stepNotes' in d) { const m = O(d.stepNotes) ? d.stepNotes : {}; d.stepNotes = {}; Object.entries(m).forEach(([n, hs]) => { if (!O(hs)) return; Object.entries(hs).forEach(([h, t]) => { if (S(t) && t.trim()) (d.stepNotes[n] = d.stepNotes[n] || {})[h.slice(0, 200)] = t.slice(0, 2000); }); }); }
  if ('ownNotes' in d) { const m = O(d.ownNotes) ? d.ownNotes : {}; d.ownNotes = {}; Object.entries(m).forEach(([n, l]) => { const k = (Array.isArray(l) ? l : []).filter(x => O(x) && S(x.t) && (x.t.trim() || S(x.title))).map((x, i) => ({ id: S(x.id) && /^[\w-]{1,40}$/.test(x.id) ? x.id : 'n' + Date.now().toString(36) + i, at: N(x.at) ? x.at : 0, t: x.t.slice(0, NOTE_CAP), ...(N(x.ed) ? { ed: x.ed } : {}), ...(S(x.title) && x.title.trim() ? { title: x.title.slice(0, 200) } : {}), ...(S(x.from) && x.from.trim() ? { from: x.from.slice(0, 200) } : {}), ...(N(x.bin) ? { bin: x.bin } : {}), ...(N(x.bin) && Array.isArray(x.kept) ? { kept: cleanItems({ cards: x.kept.slice(0, 200) }).cards } : {}), ...noteExtra(x) })); if (k.length) d.ownNotes[n.slice(0, 200)] = k; }); }
  if ('noteTpls' in d) d.noteTpls = (Array.isArray(d.noteTpls) ? d.noteTpls : []).slice(0, 60).map((x, i) => { const c = O(x) && S(x.n) && Array.isArray(x.c) ? noteDoc({ type: 'doc', content: x.c }) : null; return c && c.content ? { id: S(x.id) && /^[\w-]{1,40}$/.test(x.id) ? x.id : 't' + i, n: x.n.slice(0, 30), c: c.content } : null; }).filter(Boolean);
  if ('noteDrafts' in d) { const m = O(d.noteDrafts) ? d.noteDrafts : {}; d.noteDrafts = {}; Object.entries(m).forEach(([n, x]) => { if (O(x) && S(x.t)) d.noteDrafts[n.slice(0, 200)] = { id: S(x.id) ? x.id.slice(0, 40) : '', t: x.t.slice(0, NOTE_CAP), from: S(x.from) ? x.from.slice(0, 200) : '', ...(S(x.title) ? { title: x.title.slice(0, 200) } : {}), ...noteExtra(x) }; }); }
  if ('myDiagrams' in d) { const m = O(d.myDiagrams) ? d.myDiagrams : {}; d.myDiagrams = {}; Object.entries(m).forEach(([n, secs]) => { if (!O(secs)) return; Object.entries(secs).forEach(([i, list]) => { const l = (Array.isArray(list) ? list : [list]).filter(x => O(x) && S(x.kind)); if (l.length) (d.myDiagrams[n] = d.myDiagrams[n] || {})[i] = l; }); }); }
  if ('predSeen' in d) d.predSeen = (Array.isArray(d.predSeen) ? d.predSeen : []).filter(x => typeof x === 'string').slice(0, 3).map(x => x.slice(0, 120));
  if ('predict' in d) { const m = O(d.predict) ? d.predict : {}; d.predict = {}; Object.entries(m).slice(0, 2000).forEach(([n, v]) => { if (!O(v)) return; d.predict[String(n).slice(0, 120)] = v.skip === true ? { skip: true, d: S(v.d) ? v.d.slice(0, 10) : '' } : Number.isInteger(v.pick) ? { pick: v.pick, d: S(v.d) ? v.d.slice(0, 10) : '' } : null; if (!d.predict[String(n).slice(0, 120)]) delete d.predict[String(n).slice(0, 120)]; }); }
  if ('cardsOff' in d) objs('cardsOff', x => S(x.f) && S(x.b) && S(x.id) ? x : null);
  [...(d.cards || []), ...(d.cardsOff || [])].forEach(c => { if ('sk' in c) { const I = (x) => S(x) && /^[a-z0-9]{1,40}$/i.test(x); if (O(c.sk) && I(c.sk.k) && I(c.sk.i)) c.sk = { k: c.sk.k, i: c.sk.i }; else delete c.sk; } if ('from' in c) { if (O(c.from) && S(c.from.id) && S(c.from.was)) c.from = { id: c.from.id.slice(0, 80), was: c.from.was.slice(0, 300) }; else delete c.from; } if ('xc' in c && !(O(c.xc) && S(c.xc.n) && S(c.xc.f) && S(c.xc.b) && (c.xc.k === 1 || c.xc.k === 2))) delete c.xc; if (c.kind !== undefined && c.kind !== 'explain') delete c.kind; if (c.kind === 'explain') { c.check = strs(c.check).map(x => x.slice(0, 300)).slice(0, 6); if (!c.check.length) delete c.kind; } });
  if ('missLog' in d) d.missLog = Array.isArray(d.missLog) ? d.missLog.filter(x => O(x) && S(x.text) && S(x.n)).map(x => ({ id: S(x.id) ? x.id : 'm' + Math.random().toString(36).slice(2, 8), d: S(x.d) && !isNaN(new Date(x.d)) ? x.d : new Date().toISOString(), text: x.text.slice(0, 3000), right: S(x.right) ? x.right.slice(0, 400) : '', from: ['q', 'ward', 'teach'].includes(x.from) ? x.from : 'q', n: x.n, k: Number.isInteger(x.k) ? x.k : -1, alts: Array.isArray(x.alts) ? x.alts.filter(Number.isInteger).slice(0, 2) : [], pts: (Array.isArray(x.pts) ? x.pts : []).map(p => S(p) ? { t: p, why: '' } : O(p) && S(p.t) ? { t: p.t, why: S(p.why) ? p.why : '' } : null).filter(Boolean).slice(0, 4), gap: x.gap === true, reason: S(x.reason) ? x.reason : '', card: S(x.card) ? x.card : '' })).slice(0, 200) : [];
  if (!O(d.profile)) d.profile = FRESH().profile;
  if ('lh' in d) { if (!O(d.lh) || JSON.stringify(d.lh).length > 30000) delete d.lh; } // the laptop's Home: home/lhopts.js reads every part of it strictly
  if (!S(d.examDate)) d.examDate = ''; else d.examDate = d.examDate.slice(0, 80);
  return d;
}

// ---------- Safety net
// If something breaks, say so kindly, keep the student's work, and keep a note of it so it can be reported
// (Profile, More, Export reports). Nothing is sent anywhere.
const SAFETY = { last: 0 };
function oops(err, where) {
  const m = String((err && (err.message || err.reason && err.reason.message)) || err || 'Unknown problem').slice(0, 300);
  if (/ResizeObserver|Script error\.?$|cancel/.test(m)) return;
  try { db.reports = db.reports || []; db.reports.push({ d: new Date().toISOString(), kind: 'error', where: where || ui.page || '', text: m }); db.reports = db.reports.slice(-40); tabWrite(); } catch (e) {}
  if (Date.now() - SAFETY.last > 8000) { SAFETY.last = Date.now(); try { toast('Something went wrong there. Your work is saved. If it keeps happening, report it from the ?.'); } catch (e) {} }
}
addEventListener('error', (e) => oops(e.error || e.message, 'page'));
addEventListener('unhandledrejection', (e) => oops(e.reason, 'background'));
