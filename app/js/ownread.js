// Mess · ownread.js · Reads the questions and cards a student already has, as people and AIs really write them (Sofia, 31 Dec 2026: people "need to be able to
// actually import their own stuff on"). Plan: knowledge/claude/own-stuff-import.md. Fetched when the "Bring something in" box needs it (ownOn, import.js).
// Nothing here uses an AI or the network, and an answer is never guessed: a question whose answer can't be read goes in `left` and the student taps it.
// Tests: tests/own-read.test.js.
const OWN_ABC = 'ABCDEFGHIJ', OWN_AT = (l) => OWN_ABC.indexOf(String(l).toUpperCase());
// Bold marks, ticks and quote bars go; a tick or a star in front of an option is kept as ✓, because it can be the answer.
const ownTidy = (t) => String(t).replace(/\r\n?/g, '\n').replace(/[\u00a0\u2007\u202f]/g, ' ').replace(/[\u200b\ufeff]/g, '').replace(/\*\*|__/g, '').replace(/[✅✔☑]\ufe0f?[ \t]*/g, '✓ ').replace(/[❌✗✘]\ufe0f?[ \t]*/g, '').replace(/^[ \t]*>[ \t]?/gm, '');
const OWN_OPT = /^(?:[-•]\s+)?(\*\s*|✓\s*)?\(?([A-Ja-j])[).:](?:\s+|(?=[A-Z][a-z]))(.+)$/;
const OWN_ANS = /^(?:✓\s*)?(?:the\s+)?(?:correct|best|right|model)?\s*(?:answer|ans|option|key)(?:\s+is)?\s*[:=\-–]\s*(.+)$/i, OWN_ANS2 = /^(?:✓\s*)?(?:the\s+)?(?:(?:correct|best|right)\s+)?(?:answer|ans)(?:\s+is)?\s+\(?([A-Ja-j])\)?\.?$|^correct\s*[:=\-–]\s*(.+)$/i;
const OWN_WHY = /^(?:why|explanation|rationale|reason(?:ing)?|feedback|teaching point|learning point)\s*[:=\-–]\s*(.*)$/i, OWN_KEY = /^(?:#{1,4}\s*)?(?:answers|answer key|answer|mark scheme|key)\s*:?\s*(.*)$/i;
const OWN_START = /^(?:#{1,4}\s*)?(?:question|q)\s*\.?\s*(?:(\d{1,3})\s*[:.)\-–]?|[:.)])\s*(.*)$/i, OWN_NUM = /^(?:#{1,4}\s*)?(\d{1,3})\s*[.)]\s*(?=\S)(.*)$/;
// "1. B", "1) B", "1B, 2C": every answer on a line that holds nothing else.
function ownPairs(x) { const l = []; const rest = x.replace(/(\d{1,3})\s*[.):\-–]?\s*\(?([A-Ja-j])\b\)?[,;.]?/g, (m, n, k) => { l.push([+n, OWN_AT(k)]); return ''; }); return l.length && !rest.trim() ? l : null; }
// "A. Liver B. Pancreas C. Spleen" on one line, from the option wanted next. Needs three in a row, or two when that is where the option belongs.
function ownInline(x, k) {
  const at = []; let from = 0; for (let j = k; j < 10; j++) { const re = new RegExp('(?:^|\\s)\\(?' + OWN_ABC[j] + '[).:]\\s*(?=\\S)', 'g'); re.lastIndex = from; const m = re.exec(x); if (!m) break; at.push([m.index, re.lastIndex]); from = re.lastIndex; }
  return at.length < (at.length && at[0][0] === 0 ? 2 : 3) ? null : { pre: x.slice(0, at[0][0]).trim(), opts: at.map((a, i) => x.slice(a[1], i + 1 < at.length ? at[i + 1][0] : undefined).trim()) };
}
// Which option an answer line names, or -1: the option's own words first, then its letter. Two answers, or a letter that disagrees with the words after it, is not read.
function ownAnswer(v, opts, numbered) {
  const same = (s) => String(s).toLowerCase().replace(/[\s.]+$/, '').replace(/\s+/g, ' ').trim(), word = opts.findIndex(o => same(o) === same(v)); if (word >= 0) return { a: word, more: '' };
  if (/^\(?[A-Ja-j]\)?\s*(?:,|and|&|\/|or)\s*\(?[A-Ja-j]\b\)?(?![a-z])/i.test(v)) return { a: -1, more: '' };
  const m = v.match(numbered ? /^\(?(\d{1,2})\)?\s*(?:[).:\-–,]\s*(.*))?$/ : /^(?:option\s+)?\(?([A-Ja-j])\)?\s*(?:[).:\-–,]\s*(.*)|\s+((?:because|since|as)\b.*|\(.*))?$/i), w = !m && v.match(/^\(?([A-Ja-j])\)?\s+(.+)$/);
  if (m) { const a = numbered ? +m[1] - 1 : OWN_AT(m[1]), rest = (m[2] || m[3] || '').trim(), says = rest ? opts.findIndex(o => same(o) === same(rest)) : -1; return { a: says >= 0 && says !== a ? -1 : a, more: says >= 0 ? '' : rest }; }
  if (w) { const a = OWN_AT(w[1]); if (opts[a] && same(w[2]).startsWith(same(opts[a]))) return { a, more: '' }; }
  return { a: -1, more: '' };
}
function ownQs(text) {
  const T = ownTidy(text).split('\n').map(x => x.replace(/\s+/g, ' ').trim()), done = []; let cur = null, topic = '', para = [], gap = false, inKey = false, batch = 0;
  const optAhead = (i) => { for (let j = i + 1, n = 0; j < T.length && n < 14; j++) { if (!T[j]) continue; n++; const m = T[j].match(OWN_OPT); if (m && OWN_AT(m[2]) === 0) return true; if (ownInline(T[j], 0)) return true; if (OWN_START.test(T[j])) return false; } return false; };
  const push = () => { if (cur && cur.opts.length > 1) done.push(cur); cur = null; para = []; };
  const start = (n, s) => { push(); cur = { n, stem: s ? [s] : [], opts: [], marks: [], a: -1, why: [], mode: 'stem', topic, batch }; };
  const opt = (t, mark) => { t = t.replace(/\s*(?:\((?:correct|right)(?: answer)?\)|\[(?:correct|x)\]|\*|✓)\s*$/i, () => { mark = true; return ''; }); cur.opts.push(t.trim()); cur.marks.push(!!mark); cur.mode = 'opts'; };
  // answers listed after the questions: to the ones above them that are still waiting, by number, or by place when they have none
  // (only when there are as many answers as questions, or every answer after a missed question would be the wrong one). The same number twice is not read either.
  let keys = []; const key = () => { const w = done.filter(q => q.batch === batch), by = w.some(q => q.n), once = (l, n) => l.filter(v => v === n).length === 1; if (keys.length) { keys.forEach(([n, a, why]) => { const q = by ? once(w.map(q => q.n), n) && once(keys.map(k => k[0]), n) ? w.find(q => q.n === n) : null : keys.length === w.length ? w[n - 1] : null; if (q && q.a < 0 && !q.multi) { q.a = a; if (why) q.why.push(why); } }); batch++; } keys = []; inKey = false; };
  for (let i = 0; i < T.length; i++) {
    const x = T[i]; let m; if (!x) { gap = true; if (cur && cur.mode === 'why' && cur.why.length) cur.why.push(''); if (!cur && para.length) para.push(''); continue; } const g = gap; gap = false;
    if ((m = x.match(OWN_KEY)) && (done.length || cur && cur.opts.length)) {
      const l = m[1] && ownPairs(m[1]); if (l && (l.length > 1 || !cur) || !m[1] && (T.slice(i + 1).find(Boolean) || '').match(/^\d{1,3}\s*[.):\-–]?\s*\(?[A-Ja-j]\b/)) { push(); if (l) { keys = l; key(); } else inKey = true; continue; }
    }
    if (inKey) { const l = ownPairs(x), one = !l && x.match(/^(\d{1,3})\s*[.):\-–]?\s*\(?([A-Ja-j])\)?\s*[.):\-–]\s*(.+)$/); if (l || one) { keys.push(...(l || [[+one[1], OWN_AT(one[2]), one[3]]])); continue; } key(); }
    if ((m = x.match(OWN_START)) && (m[1] || m[2] || optAhead(i))) { const il = m[2] && ownInline(m[2], 0); start(+m[1] || 0, il ? il.pre : m[2]); if (il) il.opts.forEach(o => opt(o)); continue; }
    if ((m = x.match(/^#{1,4}\s+(.+)/)) && !OWN_NUM.test(x)) { push(); topic = m[1].trim(); continue; }
    if ((m = x.match(/^topic\s*[:=]\s*(.+)/i))) { if (cur && cur.opts.length) push(); topic = m[1].trim(); if (cur) cur.topic = topic; continue; }
    if (cur && cur.mode !== 'stem' || cur && cur.opts.length) {
      if ((m = x.match(OWN_WHY))) { cur.mode = 'why'; if (m[1]) cur.why.push(m[1]); continue; }
      if (cur.mode === 'opts' && ((m = x.match(OWN_ANS)) || (m = x.match(OWN_ANS2)))) { const v = (m[1] || m[2]).trim(), r = ownAnswer(v, cur.opts, cur.numbered); cur.a = r.a; cur.multi = r.a < 0; cur.mode = 'why'; if (r.more) cur.why.push(r.more); continue; }
    }
    // a new numbered question: the next number, or options coming; a numbered list in a stem or an explanation is neither
    if ((m = x.match(OWN_NUM)) && cur && cur.mode === 'stem' && +m[1] === (cur.list || 0) + 1) cur.list = +m[1];
    else if (m) {
      const il = ownInline(m[2], 0); if ((il || optAhead(i)) && (!cur || cur.mode === 'opts' || !cur.n || +m[1] === cur.n + 1)) { start(+m[1], il ? il.pre : m[2]); if (il) il.opts.forEach(o => opt(o)); continue; }
    }
    // options that are numbers, 1 to 5: only under a stem, and only when the answer is a number too
    if (cur && cur.mode === 'stem' && cur.stem.length && (m = x.match(/^\(?1[).:]\s+(.+)$/))) {
      const l = [m[1]]; let j = i + 1; for (; j < T.length; j++) { if (!T[j]) continue; const k = T[j].match(/^\(?(\d{1,2})[).:]\s+(.+)$/); if (!k || +k[1] !== l.length + 1) break; l.push(k[2]); } const a = (T[j] || '').match(OWN_ANS);
      if (l.length > 1 && a && /^\(?\d{1,2}\b/.test(a[1])) { cur.numbered = true; l.forEach(o => opt(o)); i = j - 1; continue; }
    }
    m = x.match(OWN_OPT); const k = m ? OWN_AT(m[2]) : -1;
    if (m && k === 0 && (!cur || cur.opts.length)) { // no number on it: the lines just above are the question
      let s = []; const from = cur ? cur.mode === 'why' ? cur.why : para : para; if (from.length) { let e = from.length; while (e && !from[e - 1]) e--; let b = e; while (b && from[b - 1]) b--; s = from.slice(b, e); if (cur && cur.mode === 'why' && (b === 0 || !/[?:]$/.test(s.join(' ')))) s = []; else { if (s.join(' ').length < 130 && b > 1) { let e2 = b - 1; while (e2 && !from[e2 - 1]) e2--; let b2 = e2; while (b2 && from[b2 - 1]) b2--; const v = from.slice(b2, e2).join(' '); if ((b2 > 0 || !cur) && /\b(year|month|week|day)s?[- ]old\b/i.test(v)) { s = [v, ...s]; b = b2; } } from.length = b; } }
      if (s.length) start(0, s.join(' ')); else if (!cur) { para.push(x); continue; }
    }
    if (cur && cur.mode !== 'why' && m && k === cur.opts.length && (cur.stem.length || cur.opts.length)) {
      const next = T.slice(i + 1).find(Boolean) || '', nm = next.match(OWN_OPT), il = nm && OWN_AT(nm[2]) === k + 1 ? null : ownInline(x, k); if (il && !il.pre) il.opts.forEach(o => opt(o)); else opt(m[3], !!m[1]); continue;
    }
    if (cur && cur.mode === 'stem' && !cur.opts.length) { const il = ownInline(x, 0); if (il && (cur.stem.length || il.pre)) { if (il.pre) cur.stem.push(il.pre); il.opts.forEach(o => opt(o)); continue; } cur.stem.push(x); continue; }
    if (!cur) { const il = ownInline(x, 0); if (il && (il.pre || para.length)) { start(0, il.pre || para.filter(Boolean).slice(-1)[0]); il.opts.forEach(o => opt(o)); continue; } para.push(x); continue; }
    if (cur.mode === 'opts') { if (!g && !para.length) cur.opts[cur.opts.length - 1] += ' ' + x; else { if (g && para.length) para.push(''); para.push(x); } continue; }
    cur.why.push(x);
  }
  push(); key(); const qs = [], left = [];
  done.forEach(q => { const marked = q.marks.filter(Boolean).length; if (q.a < 0 && !q.multi && marked === 1) q.a = q.marks.indexOf(true); const r = { stem: q.stem.join(' ').trim(), opts: q.opts, a: q.a, why: q.why.join('\n').trim().replace(/\n{2,}/g, '\n').replace(/\n/g, ' '), topic: q.topic }; if (!r.stem) return; (r.a >= 0 && r.a < r.opts.length ? qs : left).push(r); });
  // lettered lists in ordinary notes are not questions: with no answer anywhere, at least half must ask something
  if (!qs.length && left.filter(q => /\?|\b(which|what|most likely)\b/i.test(q.stem)).length * 2 < left.length) left.length = 0;
  const all = qs.concat(left), size = all.reduce((n, q) => n + q.stem.length + q.opts.join('').length + q.why.length, 0), of = T.join('').length || 1; return { qs, left, share: size / of };
}
// Moodle's GIFT: the question { =right ~wrong ~wrong#why }.
function ownGift(t) { const out = []; for (const m of String(t).matchAll(/([^{}]+?)\{([^{}]*)\}/g)) { const l = m[2].split(/(?<!\\)(?=[=~])/).map(x => x.trim()).filter(x => /^[=~]/.test(x)), a = l.findIndex(x => x[0] === '='), stem = m[1].split('\n').filter(x => !/^\s*\/\//.test(x)).join(' ').replace(/::[^:]*::/, '').replace(/\s+/g, ' ').trim(); if (stem && l.length > 1 && l.filter(x => x[0] === '=').length === 1) out.push({ stem, opts: l.map(x => x.slice(1).split('#')[0].trim()), a, why: (l[a].split('#')[1] || '').trim(), topic: '' }); } return out; }
// Cards in text: a table, Q: and A: lines, or two sides with a tab, a double colon or a dash between them. Commas are never split on: answers are full of them.
function ownCards(t) {
  const L = ownTidy(t).split('\n'), full = L.filter(x => x.trim()), tb = full.filter(x => /^\s*\|.*\|\s*$/.test(x)), ok = (l) => l.filter(c => c.f && c.b);
  if (tb.length >= 3 && tb.length >= full.length * .6) { const r = tb.filter(x => !/^\s*\|[\s:|-]+\|\s*$/.test(x)).map(x => x.trim().slice(1, -1).split('|').map(y => y.trim())); if (r[0].length === 2) return ok(r.map(([f, b]) => ({ f, b }))).filter((c, i) => i || !/^(front|question|term|q|side 1|prompt)$/i.test(c.f)); }
  const qa = []; let c = null; L.forEach(x => { let m; if ((m = x.match(/^\s*Q(?:uestion)?\s*\d*\s*[:.]\s*(.+)/i))) { c = { f: m[1].trim(), b: '' }; qa.push(c); } else if (c && !c.b && (m = x.match(/^\s*A(?:nswer)?\s*[:.]\s*(.+)/i))) c.b = m[1].trim(); else if (c && c.b && x.trim()) c.b += '\n' + x.trim(); }); if (qa.length > 1 && qa.every(x => x.b)) return qa;
  for (const [s, min] of [['\t', .3], [' :: ', .6], [' – ', .95], [' - ', .95]]) { const has = full.filter(x => x.includes(s)); if (has.length < 3 || has.length < full.length * min || !full[0].includes(s) || s !== '\t' && full.some(x => /^\s*[-*•#]/.test(x))) continue; const out = []; full.forEach(x => { const i = x.indexOf(s); if (i > 0) out.push({ f: x.slice(0, i).trim(), b: x.slice(i + s.length).split('\t')[0].trim() }); else if (out.length) out[out.length - 1].b += '\n' + x.trim(); }); return ok(out); }
  return [];
}
// The first sheet of an Excel file, as the text Mess already reads (tabs between columns).
async function ownXlsx(f) {
  const z = await intakeZip(await f.arrayBuffer()), P = async (n) => { const x = z.file(n); return x ? new DOMParser().parseFromString(await x.async('string'), 'application/xml') : null; }, S = await P('xl/sharedStrings.xml'), txt = (e) => [...e.getElementsByTagName('t')].filter(t => t.parentNode.nodeName !== 'rPh').map(t => t.textContent).join(''), ss = S ? [...S.getElementsByTagName('si')].map(txt) : [];
  const num = (n) => +n.match(/(\d+)\.xml$/)[1], n = Object.keys(z.files).filter(x => /^xl\/worksheets\/sheet\d+\.xml$/.test(x)).sort((a, b) => num(a) - num(b))[0], D = n && await P(n); if (!D) return '';
  return [...D.getElementsByTagName('row')].slice(0, 5001).map(r => { const o = []; [...r.getElementsByTagName('c')].forEach((c, j) => { const l = (c.getAttribute('r') || '').replace(/\d/g, ''); let i = 0; for (const k of l) i = i * 26 + k.charCodeAt(0) - 64; i = i || j + 1; if (i > 60) return; const v = c.getElementsByTagName('v')[0], t = c.getAttribute('t'); o[i - 1] = t === 's' ? ss[+(v || {}).textContent] || '' : t === 'inlineStr' ? txt(c) : v ? v.textContent : ''; }); return Array.from(o, x => '"' + String(x || '').replace(/"/g, '""') + '"').join('\t'); }).join('\n');
}
// A Word file's lines, with the numbers and letters Word draws by itself in a list: they are not in its text, and without them the options look like loose lines.
async function ownDocx(f, asNote) {
  const z = await intakeZip(await f.arrayBuffer()), P = async (n) => { const x = z.file(n); return x ? new DOMParser().parseFromString(await x.async('string'), 'application/xml') : null; }, D = await P('word/document.xml'), N = await P('word/numbering.xml'), Y = N && await P('word/styles.xml'); if (!D) return '';
  const val = (e, t) => { const x = e && e.getElementsByTagName(t)[0]; return x ? x.getAttribute('w:val') : null; }, abs = {}, nums = {}, at = {}, byStyle = {}; // a list can be numbered by its style ("List Bullet") as well as line by line
  if (Y) [...Y.getElementsByTagName('w:style')].forEach(y => { const id = val(y, 'w:numId'); if (id) byStyle[y.getAttribute('w:styleId')] = [id, +val(y, 'w:ilvl') || 0]; });
  if (N) { [...N.getElementsByTagName('w:abstractNum')].forEach(a => { abs[a.getAttribute('w:abstractNumId')] = [...a.getElementsByTagName('w:lvl')].map(l => ({ f: val(l, 'w:numFmt'), s: +val(l, 'w:start') || 1 })); }); [...N.getElementsByTagName('w:num')].forEach(n => { nums[n.getAttribute('w:numId')] = abs[val(n, 'w:abstractNumId')] || []; }); }
  const line = (p) => {
    let t = ''; const walk = (n) => { for (const c of n.childNodes) { if (c.nodeName === 'w:t') t += c.textContent; else if (c.nodeName === 'w:tab') t += '\t'; else if (c.nodeName === 'w:br') t += '\n'; else if (c.nodeName !== 'w:pPr' && c.nodeName !== 'w:del') walk(c); } }; walk(p);
    const np = p.getElementsByTagName('w:numPr')[0], st = val(p, 'w:pStyle') || '', of = byStyle[st] || [], id = val(np, 'w:numId') || of[0], lv = np ? +val(np, 'w:ilvl') || 0 : of[1] || 0, d = id && nums[id] && nums[id][lv]; if (asNote && t.trim() && /^(heading[1-4]|title)$/i.test(st)) return '## ' + t.replace(/\s+/g, ' ').trim(); if (!d || !t.trim()) return t;
    const c = at[id] = at[id] || []; c[lv] = c[lv] === undefined ? d.s : c[lv] + 1; c.length = lv + 1; const k = c[lv]; return (/Letter/.test(d.f || '') ? OWN_ABC[k - 1] ? OWN_ABC[k - 1] + '. ' : '' : d.f === 'decimal' ? k + '. ' : d.f === 'bullet' ? '- ' : '') + t;
  };
  const inRow = (p) => { for (let e = p.parentNode; e; e = e.parentNode) if (e.nodeName === 'w:tr') return e; return null; }, rows = new Set(), kids = (e) => [...e.getElementsByTagName('w:p')].map(line).filter(x => x.trim()).join(' ').replace(/\s+/g, ' ');
  return [...D.getElementsByTagName('w:p')].flatMap(p => { const r = asNote && inRow(p); if (!r) return [line(p)]; if (rows.has(r)) return []; rows.add(r); return [[...r.childNodes].filter(c => c.nodeName === 'w:tc').map(kids).join(' | ')]; }).join('\n');
}

// ---------- from a file or a paste to the box that asks (import.js)
// Questions whose answer isn't in the file: never guessed. The student taps the right one, or leaves them out (they are only added once they have an answer).
const lecNoAns = (l) => `<section class="lnoans" aria-label="No answer found"><p><b>${l.length === 1 ? '1 question has no answer Mess can read.' : l.length + ' questions have no answer Mess can read.'}</b> Tap the right one, or leave ${l.length === 1 ? 'it' : 'them'} out.</p>${l.slice(0, 5).map((q, k) => `<div class="lnoq"><b>${esc(q.stem)}</b>${q.opts.map((o, j) => `<button class="opt" data-a="lecans1" data-v="${k}|${j}">${OPT_L(j)}. ${esc(o)}</button>`).join('')}</div>`).join('')}${l.length > 5 ? `<p class="s m">${l.length - 5} more after these.</p>` : ''}</section>`;
const OWN_AIFMT = (t) => /^##\s/m.test(t) && /^Q:/m.test(t) && /^Why:/m.test(t); // the format Copy the prompt asks an AI for
// Questions in running text? In the questions box, any at all. Anywhere else they must be most of it, so a lecture with two in it stays a lecture.
function ownTake(text, name) {
  const g = ownGift(text), r = g.length ? { qs: g, left: [], share: 1 } : ownQs(text), n = r.qs.length + r.left.length; if (!n || (ui.lec || {}).mode !== 'q' && r.share < .5) return false;
  impShow(name, impQsRes(name, OWN_AIFMT(text) ? 'Your AI' : 'Imported', r.qs, r.left)); return true;
}
function ownTakeCards(text, name) { const l = (ui.lec || {}).mode === 'q' ? [] : ownCards(text); if (!l.length) return false; impShow(name, impRes(name, 'Imported', {}, l.slice(0, 5000))); return true; }
async function ownText(f) { const nm = f.name.toLowerCase(); if (/\.docx$/.test(nm)) return ownDocx(f); if (/\.(pdf|pptx)$/.test(nm)) return (await lecPagesOf(f)).map(p => p.text).join('\n'); const t = await f.text(); return /\.html?$/.test(nm) ? new DOMParser().parseFromString(t.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').replace(/<\/(p|div|li|h\d|tr)>|<br\s*\/?>/gi, '\n$&'), 'text/html').body.textContent : t; }
async function ownRead(f) {
  const nm = f.name.toLowerCase();
  try {
    if (/\.xlsx$/.test(nm)) { const t = intakeIn(await ownXlsx(f), 10e6); if (!t.trim()) return false; const qs = impQsCsv(t); if (qs.length) impShow(f.name, impQsRes(f.name, 'Spreadsheet', qs)); else impTable(f.name, 'Spreadsheet', t); return true; }
    const t = intakeIn(await ownText(f), 10e6); if (/\.(txt|md)$/.test(nm) && (impIsStations(t) || impIsMess(t) && !impIsQs(t) || impLooksCards(t) || /^#(separator|notetype|html):/m.test(t))) return false; return ownTake(t, f.name) || ownTakeCards(t, f.name);
  } catch (e) { return false; } // a file it can't open goes on to the reader that says why
}

// ---------- a file of notes becomes a note of theirs (Sofia, 31 Dec 2026). No AI, and nothing is sent: the file's own words, with its headings and lists.
const OWN_NOTE_MAX = 150000, OWN_BUL = /^\s*[●■‣▸➢·–*•◦▪-]\s+(?=\S)/, OWN_NAME = (f) => f.name.replace(/\.[^.]+$/, '').replace(/_+/g, ' ').trim().slice(0, 200);
// A PDF is lines on a page: a sentence that ran on to the next line is one line again, and page numbers and words printed on every page go.
function ownPages(pages) {
  const P = pages.map(t => t.split('\n').map(x => x.replace(/\s+/g, ' ').trim())), seen = {}; P.forEach(l => new Set([...l.slice(0, 2), ...l.slice(-2)]).forEach(x => { seen[x] = (seen[x] || 0) + 1; })); const every = new Set(Object.keys(seen).filter(x => x && P.length > 2 && seen[x] > P.length * .6)), out = [];
  P.forEach((l, i) => { l = l.filter((x, k) => !(k > 1 && k < l.length - 2) ? !(every.has(x) && i) && !/^(page\s*)?\d{1,4}(\s*(\/|of)\s*\d{1,4})?$/i.test(x) : true); const long = Math.max(0, ...l.map(x => x.length));
    l.forEach((x, k) => { if (OWN_BUL.test(x)) { out.push('- ' + x.replace(OWN_BUL, '')); return; } const was = out[out.length - 1]; if (was && x && (k || /^[a-z]/.test(x)) && !/[.:?!;]$/.test(was) && !/^\(?\w{1,2}[.)]\s/.test(x) && (/^[a-z(]/.test(x) ? k === 0 || l[k - 1].length > long * .5 : k && l[k - 1].length > long * .85 && long > 60)) out[out.length - 1] += ' ' + x; else out.push(x); }); });
  return out.join('\n');
}
const ownSlides = (l) => l.map(t => { const [said, ...more] = t.split('\nSpeaker notes: '), x = said.split('\n').map(y => y.replace(/\s+/g, ' ').trim()).filter(Boolean); return [x[0] && '## ' + x[0], ...x.slice(1).map(y => '- ' + y.replace(OWN_BUL, '')), more.length && 'Speaker notes: ' + more.join(' ').trim()].filter(Boolean).join('\n'); }).filter(Boolean).join('\n');
const ownHtml = (t) => new DOMParser().parseFromString(t.replace(/<(script|style|head)\b[\s\S]*?<\/\1>/gi, '').replace(/\s+/g, ' ').replace(/<h[1-6]\b[^>]*>/gi, '\n## ').replace(/<li\b[^>]*>/gi, '\n- ').replace(/<\/t[dh]>\s*(?=<t[dh]\b)/gi, ' | ').replace(/<\/(p|div|li|h\d|tr|ul|ol|table)>|<br\s*\/?>/gi, '\n'), 'text/html').body.textContent.split('\n').map(x => x.trim()).filter(x => x && !/^(##|-)$/.test(x)).join('\n');
async function ownNoteText(f) {
  const nm = f.name.toLowerCase(), t = /\.docx$/.test(nm) ? await ownDocx(f, 1) : /\.pptx$/.test(nm) ? ownSlides((await lecPagesOf(f)).map(p => p.text)) : /\.pdf$/.test(nm) ? ownPages((await lecPagesOf(f)).map(p => p.text)) : /\.html?$/.test(nm) ? ownHtml(await f.text()) : (await f.text()).replace(/\*\*([^*\n]+)\*\*/g, '$1');
  return intakeIn(t, 10e6).replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
// What to do with a file that isn't questions or cards. With no AI set there is only one answer, so it isn't asked. With one, its words go nowhere until that button is pressed.
const ownWhat = (L) => { const one = L.notes.length === 1, ai = aiCan() && (aiProf() === AI_PROF.none ? 'the AI' : aiProf().n); return `<div class="mbox ibox lbox"><div class="ihead"><h2>${L.mode === 'q' ? 'No questions found in that' : 'What should this be?'}</h2><button class="ib" data-a="lecclose" aria-label="Close">×</button></div><p class="s m" style="margin:6px 0 12px">${esc(L.name)}</p><button class="btn pri" data-a="ownkeep">${one ? 'Keep it as a note' : 'Keep them as notes'}</button>${ai ? `<button class="btn" style="margin-top:8px" data-a="ownai">Make cards and points with ${esc(ai)}</button><p class="s m" style="margin:10px 0 0">A note stays on this device. The second one sends the words to ${esc(ai)}.</p>` : ''}</div>`; };
async function ownNotes(files) {
  const L = ui.lec || {}, name = files.map(f => f.name).join(', '), no = (err) => { ui.lec = { err, mode: L.mode }; lecPaint(); return true; }, notes = [];
  if (files.some(f => !/\.(docx|pptx|pdf|html?|txt|md)$/i.test(f.name))) return files.length > 1 && no('Bring spreadsheets and decks in one at a time.');
  ui.lec = { stage: 'reading', name, mode: L.mode }; lecPaint();
  for (const f of files) {
    let t; try { t = await ownNoteText(f); } catch (e) { return no(e.message === 'noload' ? INTAKE_NOLOAD : e.message === 'zipbomb' ? INTAKE_SAY.zip(f.name) : `Couldn’t read ${f.name}. If it’s a scan or pictures only, there are no words in it to use.`); }
    if (t.length < 20) return no(`There are almost no words in ${f.name}. If it’s a scan or pictures only, Mess can’t read it yet.`);
    if (t.length > OWN_NOTE_MAX) return no(`${f.name} is too long for one note. Split it into parts, such as a chapter each.`);
    if (files.length > 1 && ownQs(t).share >= .5) return no(`${f.name} is questions. Bring that one in by itself.`);
    notes.push({ t, title: OWN_NAME(f), from: f.name.slice(0, 200) });
  }
  ui.lec = { stage: 'what', name, notes, files, mode: L.mode }; if (L.mode === 'q' || aiCan()) lecPaint(); else await act.ownkeep(); return true;
}
// ---------- a sheet whose headings Mess can't name: the student says which column is what. Nothing is picked for them.
const OC = [['', 'Leave out'], ['q', 'Question or front'], ['o', 'An option'], ['a', 'Answer or back'], ['w', 'Explanation'], ['t', 'Topic']];
function ownCols(name, from, text) { const rows = impSheet(text).filter(r => r.some(x => x.trim())), n = Math.min(20, Math.max(...rows.map(r => r.length))), at = Array.from({ length: n }, (_, i) => i).filter(i => rows.some(r => (r[i] || '').trim())); Object.assign(ui.lec, { stage: 'cols', name, src: from, rows, at, is: {}, head: false, err: '' }); }
const ownColsHTML = (L) => `<div class="mbox ibox lbox"><div class="ihead"><h2>Which column is which?</h2><button class="ib" data-a="lecclose" aria-label="Close">×</button></div><p class="s m" style="margin:6px 0 4px">${esc(L.name)}. Mess can’t tell from the headings, so nothing is added yet.</p><div class="ilist">${L.at.map((c, k) => { const l = L.rows.map(r => (r[c] || '').trim()).filter(Boolean).slice(0, 3); return `<div class="lrow occ" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px"><label for="occ${c}"><b style="display:block">Column ${k + 1}</b><small>${l.map(x => esc(x.length > 60 ? x.slice(0, 60) + '…' : x)).join('<br>')}</small></label><select class="f" id="occ${c}">${OC.map(([v, t]) => `<option value="${v}"${(L.is[c] || '') === v ? ' selected' : ''}>${t}</option>`).join('')}</select></div>`; }).join('')}<label class="lrow"><input type="checkbox" id="ochead"${L.head ? ' checked' : ''}><span>The first row is headings, not a question or card</span></label></div>${L.err ? `<p class="s" role="alert" style="color:var(--mark);margin:10px 0 0">${esc(L.err)}</p>` : ''}<button class="btn pri" style="margin-top:12px" data-a="ocgo">Read it</button></div>`;
// Their answer becomes a row of headings, and the sheet goes through the same reader as any other.
function ownColsGo(L) {
  const of = (k) => L.at.filter(c => L.is[c] === k), q = of('q'), a = of('a'), o = of('o'); if (q.length !== 1 || a.length !== 1) return 'Pick one column for the question and one for the answer.'; if (o.length === 1) return 'One option isn’t enough. Mark every column that holds an option, or leave it out to make cards.'; if (o.length > 8) return 'Mess reads up to eight options.'; if (of('w').length > 1 || of('t').length > 1) return 'Pick one column at most for the explanation and the topic.';
  const cols = [...q, ...o, ...a, ...of('w'), ...of('t')], hd = [o.length ? 'Question' : 'Front', ...o.map((_, i) => 'ABCDEFGH'[i]), o.length ? 'Answer' : 'Back', ...of('w').map(() => 'Explanation'), ...of('t').map(() => 'Topic')], T = [hd, ...L.rows.slice(L.head ? 1 : 0).map(r => cols.map(c => r[c] || ''))].map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join('\t')).join('\n');
  if (o.length) { const qs = impQsCsv(T); if (!qs.length) return 'The answer column needs a letter, a number, or the words of the right option. Check the columns.'; impShow(L.name, impQsRes(L.name, 'Spreadsheet', qs)); return ''; }
  const cards = ownColCards(T); if (!cards.length) return 'No row has both a front and a back. Check the columns.'; impShow(L.name, impRes(L.name, L.src === 'Imported' ? 'Spreadsheet' : L.src, {}, cards, L.rows.length - (L.head ? 1 : 0) > cards.length ? [L.rows.length - (L.head ? 1 : 0) - cards.length + ' without a front or a back left out.'] : [])); return '';
}
const ownColCards = (T) => { const R = impSheet(T), wi = R[0].indexOf('Explanation'), ti = R[0].indexOf('Topic'); return R.slice(1).map(r => ({ f: r[0].trim(), b: (r[1] || '').trim() + (wi > 0 && (r[wi] || '').trim() ? '\n' + r[wi].trim() : ''), topic: ti > 0 ? (r[ti] || '').trim() : '' })).filter(c => c.f && c.b).slice(0, 5000); };
// ---------- the sets they brought in: start one, name it, take it out again (Undo puts it back where it was)
// A set is the file it came from. What was pasted goes by its day, and what they wrote by hand is one set of its own.
const osKey = (q) => !q.src && !q.set ? '' : q.set === 'Pasted text' ? 'Pasted text|' + (q.added || '') : q.set || '|', osDay = (d) => { const t = new Date(d + 'T12:00'); return isNaN(t) ? '' : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
const osName = (k) => k === '' ? 'Written by you' : k === '|' ? 'Brought in earlier' : k.startsWith('Pasted text|') ? ('Pasted ' + osDay(k.slice(12))).trim() : k.replace(/\.(docx|pdf|pptx|xlsx|html?|txt|md|csv|tsv)$/i, '').replace(/_+/g, ' ');
const osAll = () => { const m = new Map(); (db.myQs || []).forEach(q => { const k = osKey(q); m.set(k, [...(m.get(k) || []), q]); }); return [...m].reverse(); };
function ownSets(L) {
  const all = osAll(), n = (db.myQs || []).length, no = (l) => l.filter(q => !q.did).length, say = (l) => `${l.length} question${l.length === 1 ? '' : 's'}${!no(l) ? ', all done once' : no(l) < l.length ? ', ' + no(l) + ' not done yet' : ''}`;
  return `<div class="mbox ibox lbox"><div class="ihead"><h2>Your own questions</h2><button class="ib" data-a="lecclose" aria-label="Close">×</button></div><p style="margin:4px 0 12px">${MINE}</p>${all.length > 1 ? `<button class="btn pri" style="margin:0 0 12px" data-a="qminego">Start all ${n}</button>` : ''}${pList(all.map(([k, l], i) => L.ren === k ? `<div class="osren" style="display:flex;align-items:center;gap:8px;padding:8px;border:0 solid var(--line);border-width:${i ? 1 : 0}px 0 ${i < all.length - 1 ? 1 : 0}px"><label class="vh" for="osname">New name</label><input class="f" id="osname" maxlength="80" value="${esc(osName(k))}"><button class="btn" data-a="osname" data-v="${i}">Save</button></div>` : pRow({ icon: 'question', name: osName(k), detail: say(l), a: 'osgo', v: i, label: 'Start ' + osName(k) + ', ' + say(l), menu: [k && { t: 'Rename', a: 'osren', v: i }, { t: 'Remove', a: 'osdel', v: i }] })), 'Your sets')}<button class="btn" style="margin-top:12px" data-a="impq">+ Add more</button></div>`;
}
const osAt = (v) => osAll()[+v];
Object.assign(act, {
  ocgo: () => { const L = ui.lec; if (!L || !L.at) return; L.at.forEach(c => { const e = document.getElementById('occ' + c); L.is[c] = e ? e.value : ''; }); const h = document.getElementById('ochead'); L.head = !!h && h.checked; L.err = ownColsGo(L); if (L.err) lecPaint(); },
  osgo: (v) => { const s = osAt(v); if (s) act.qminego(s[1].map(q => q.id).join(' ')); },
  osren: (v) => { const s = osAt(v); if (!s || !ui.lec) return; ui.lec.ren = s[0]; lecPaint(); const e = document.getElementById('osname'); if (e) { e.focus(); e.select(); } },
  osname: (v) => { const s = osAt(v), e = document.getElementById('osname'), t = e ? e.value.trim().slice(0, 80) : ''; if (!s) return; if (!t) { e.focus(); return toast('Give it a name.'); } if (t !== osName(s[0])) { if (osAll().some(x => x !== s && x[0] !== s[0] && osName(x[0]).toLowerCase() === t.toLowerCase())) { e.focus(); return toast('Another set has that name already.'); } s[1].forEach(q => { q.set = t; }); save(); } delete ui.lec.ren; lecPaint(); render(); sayNow('Saved as ' + t); },
  osdel: (v) => { const s = osAt(v); if (!s) return; const was = db.myQs, gone = new Set(s[1]); db.myQs = was.filter(q => !gone.has(q)); save(); if (!db.myQs.length) ui.lec = null; lecPaint(); render(); undoToast(`${osName(s[0])} removed.`, () => { db.myQs = [...was, ...(db.myQs || []).filter(q => !was.includes(q))]; save(); if (ui.lec && ui.lec.stage === 'sets') lecPaint(); render(); }); },
  lecans1: (v) => { const r = ui.lec && ui.lec.res; if (!r || !r.noAns) return; const [k, j] = v.split('|').map(Number), q = r.noAns[k]; if (!q || !q.opts[j]) return; r.noAns.splice(k, 1); r.questions.push({ ...q, a: j }); lecPaint(); sayNow('Set. ' + (r.noAns.length ? r.noAns.length + ' left.' : 'All of them have an answer.')); const n = document.querySelector('.lnoans .opt') || document.querySelector('[data-a="lecapply"]'); if (n && KEYED) n.focus(); },
  ownkeep: async () => { const L = ui.lec; if (!L || !L.notes) return; if (!await npOn()) { ui.lec = { err: 'Your notes need a signal the first time. Try again when you’re online.', mode: L.mode }; lecPaint(); return; } ui.lec = null; lecPaint(); npBring(L.notes); },
  ownai: () => { const L = ui.lec; if (L && L.files) lecImport(L.files, true); }
});
const OPT_L = (i) => String.fromCharCode(65 + i);
