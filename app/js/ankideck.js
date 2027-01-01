// Mess · ankideck.js · Reads an Anki deck file (.apkg, .colpkg) and asks before adding it. Fetched when one is dropped in. How the cards are kept: js/ankicards.js. Plan: knowledge/claude/anki-import.md.
// One way only: nothing goes back to Anki, nothing leaves the device. Only the bytes that are needed are read, so a deck of 3 GB with its pictures opens.
const DK_MOST = 20000, DK_CAP = { db: 400e6, pic: 60e6, list: 60e6 }; // Anki cards held at once · bytes, unpacked
const dkErr = (m) => Object.assign(new Error(m), { dk: true });
const DK_SAY = { not: 'That isn’t an Anki deck file. In Anki: the cog beside your deck, Export, Anki Deck Package.', big: 'That deck is too big to open here. Export one smaller deck at a time.', none: 'There are no cards in that file.', reader: 'The part that reads Anki files couldn’t load. Check your connection and try again.' };
// ---------- the file: a zip, read from its own index so the pictures are only fetched when wanted
async function dkZip(file) {
  const view = async (a, b) => new DataView(await file.slice(a, b).arrayBuffer()), size = file.size, tl = Math.min(size, 65557), t = await view(size - tl, size); let e = -1;
  for (let i = tl - 22; i >= 0; i--) if (t.getUint32(i, true) === 0x06054b50) { e = i; break; } if (e < 0) throw dkErr('not');
  let n = t.getUint16(e + 10, true), len = t.getUint32(e + 12, true), off = t.getUint32(e + 16, true);
  if ((off === 0xffffffff || n === 0xffff) && e >= 20 && t.getUint32(e - 20, true) === 0x07064b50) { const at = Number(t.getBigUint64(e - 12, true)), z = await view(at, at + 56); n = Number(z.getBigUint64(32, true)); len = Number(z.getBigUint64(40, true)); off = Number(z.getBigUint64(48, true)); }
  if (len > DK_CAP.list || off + len > size) throw dkErr('not'); const c = await view(off, off + len), m = new Map(), td = new TextDecoder();
  for (let p = 0, i = 0; i < n && p + 46 <= len; i++) {
    const nl = c.getUint16(p + 28, true), xl = c.getUint16(p + 30, true), cl = c.getUint16(p + 32, true), end = p + 46 + nl + xl; if (end > len) throw dkErr('not'); let us = c.getUint32(p + 24, true), cs = c.getUint32(p + 20, true), o = c.getUint32(p + 42, true);
    for (let q = p + 46 + nl; q + 4 <= end;) { const id = c.getUint16(q, true), l = c.getUint16(q + 2, true); let r = q + 4; if (id === 1) { if (us === 0xffffffff) { us = Number(c.getBigUint64(r, true)); r += 8; } if (cs === 0xffffffff) { cs = Number(c.getBigUint64(r, true)); r += 8; } if (o === 0xffffffff) o = Number(c.getBigUint64(r, true)); } q += 4 + l; }
    m.set(td.decode(new Uint8Array(c.buffer, p + 46, nl)), { how: c.getUint16(p + 10, true), cs, o }); p = end + cl;
  }
  const get = async (k, cap) => { const f = m.get(k); if (!f) return null; if (f.how !== 0 && f.how !== 8 || f.cs > cap) throw dkErr('big'); const h = await view(f.o, f.o + 30), s = f.o + 30 + h.getUint16(26, true) + h.getUint16(28, true), b = file.slice(s, s + f.cs); if (f.how === 0) return new Uint8Array(await b.arrayBuffer());
    const r = b.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), out = []; let got = 0; for (;;) { const { done, value } = await r.read(); if (done) break; got += value.length; if (got > cap) { r.cancel(); throw dkErr('big'); } out.push(value); } return dkJoin(out, got); };
  return { has: (k) => m.has(k), size: (k) => (m.get(k) || { cs: 0 }).cs, get };
}
const dkJoin = (l, n) => { const u = new Uint8Array(n); let p = 0; for (const x of l) { u.set(x, p); p += x.length; } return u; };
function dkUnzst(u, cap) { const out = []; let n = 0; const d = new fzstd.Decompress((c) => { n += c.length; if (n > cap) throw dkErr('big'); out.push(c.slice()); }); for (let i = 0; i < u.length; i += 1 << 20) d.push(u.subarray(i, i + (1 << 20)), i + (1 << 20) >= u.length); return dkJoin(out, n); }
// Protocol buffers, the little of them Anki uses: field number to its values.
function dkPb(u) { const o = {}; let p = 0; const v = () => { let r = 0, m = 1, b; do { if (p >= u.length) throw dkErr('not'); b = u[p++]; r += (b & 127) * m; m *= 128; } while (b & 128); return r; }; while (p < u.length) { const k = v(), f = Math.floor(k / 8), w = k & 7; let x = 0; if (w === 0) x = v(); else if (w === 2) { const l = v(); x = u.subarray(p, p += l); } else if (w === 5) p += 4; else if (w === 1) p += 8; else throw dkErr('not'); (o[f] = o[f] || []).push(x); } return o; }
const dkStr = (b) => b instanceof Uint8Array ? new TextDecoder().decode(b) : '';
// ---------- a card's two sides, from Anki's own template language
function dkCloze(s, n, back) {
  let out = '', i = 0, m; const st = [], re = /\{\{?c([\d,]+)::|\{\{c([\d,]+):|\}\}/g, put = (x) => { if (st.length) st[st.length - 1].t += x; else out += x; };
  while ((m = re.exec(s))) { put(s.slice(i, m.index)); i = re.lastIndex; if (m[1] || m[2]) st.push({ c: (m[1] || m[2]).split(',').map(Number), t: '' }); else if (st.length) { const c = st.pop(), [txt, hint] = c.t.split('::'); put(c.c.includes(n) ? `<b class="cz">${back ? txt : '[' + (hint || '...') + ']'}</b>` : txt); } else put('}}'); }
  put(s.slice(i)); while (st.length) { const c = st.pop(), k = c.t.indexOf('}'), t = k < 0 ? c.t : c.t.slice(0, k), [txt, hint] = t.split('::'); put((c.c.includes(n) ? `<b class="cz">${back ? txt : '[' + (hint || '...') + ']'}</b>` : txt) + (k < 0 ? '' : c.t.slice(k + 1))); } return out; // a gap whose brackets were mistyped in the deck still never gives its answer away on the front
}
function dkFill(t, F, ord, back) {
  const full = (s) => String(s || '').replace(/<(?!img)[^>]*>|&nbsp;|\s/gi, '') !== '', all = Object.values(F).join(' '), is = (k) => { const m = k.match(/^c(\d+)$/); return m && !Object.hasOwn(F, k) ? +m[1] === ord + 1 && all.includes('{{c' + m[1] + '::') : full(Object.hasOwn(F, k) ? F[k] : ''); };
  for (let i = 0; i < 40; i++) { const was = t; t = t.replace(/\{\{([#^])\s*([^}]+?)\s*\}\}((?:(?!\{\{[#^])[\s\S])*?)\{\{\/\s*\2\s*\}\}/g, (_, s, k, x) => (s === '#') === is(k) ? x : ''); if (t === was) break; }
  return t.replace(/\{\{([^}#^/][^}]*)\}\}/g, (_, k) => {
    const p = k.trim().split(':').map(x => x.trim()), n = p.pop(); if (n === 'FrontSide') return '\u0001'; if (!Object.hasOwn(F, n) || p.some(x => x.startsWith('tts'))) return ''; let v = F[n];
    if (p.includes('type') && !p.includes('cloze')) return back ? v : ''; if (p.includes('cloze')) v = dkCloze(v, ord + 1, back); if (p.includes('text')) v = v.replace(/<[^>]*>/g, ''); return p.includes('hint') && !back ? '' : v;
  });
}
// A deck's own design. A template's fixed buttons and links ("AMBOSS", "Feedback") and icons that aren't in the file do nothing here, so they go, and are never counted as lost.
function dkTpl(s, has) {
  return String(s).replace(/<(a|button)\b[^>]*>((?:(?!<\/\1>)[\s\S])*)<\/\1>/gi, (m, _, x) => x.includes('{{') ? m : '').replace(/<(div|span|p|label)\b[^>]*\bonclick\b[^>]*>[^<{]*<\/\1>/gi, '')
    .replace(/<img\b[^>]*>/gi, (m) => { if (m.includes('{{')) return m; const q = m.match(/\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i), p = q ? q[1] || q[2] || q[3] || '' : ''; return AK_PIC.test(p) && has(p) ? m : ''; });
}
// What the deck's own stylesheet hides, as Anki would: the last and most exact rule wins. Only what shows or hides is read from it.
function dkCssOf(css) {
  const l = [], num = (s) => (s.match(/#/g) || []).length * 1e4 + (s.match(/[.\[]/g) || []).length * 100 + (s.match(/(^|[\s>+~])[a-z]/gi) || []).length; try { const S = new CSSStyleSheet(); S.replaceSync(String(css || '').replace(/@import[^;]*;/gi, ''));
    for (const r of S.cssRules) { if (!r.selectorText || !r.style) continue; const d = r.style.display, v = r.style.visibility; if (!d && !v) continue; for (const s of r.selectorText.split(',').map(x => x.trim())) if (!s.includes(':')) l.push({ s, d: d ? d === 'none' : null, v: v ? v !== 'visible' : null, n: num(s) + (r.style.getPropertyPriority(d ? 'display' : 'visibility') ? 1e6 : 0) }); }
  } catch (e) { } return l.some(x => x.d || x.v) ? l.map((x, i) => [x, i]).sort((a, b) => a[0].n - b[0].n || a[1] - b[1]).map(x => x[0]) : null;
}
// On the front, hidden words go: they may be the answer. On the back they go only if the same words show elsewhere, so nothing a script would have opened is lost.
function dkUnseen(html, rules, ord, back) {
  if (!rules) return html; const d = new DOMParser().parseFromString(`<body class="card card${ord + 1}">${html}</body>`, 'text/html'), H = new Map(), V = new Map(); for (const r of rules) { let q = []; try { q = d.querySelectorAll(r.s); } catch (e) { } q.forEach(x => { if (r.d !== null) H.set(x, r.d); if (r.v !== null) V.set(x, r.v); }); }
  const off = [...d.body.querySelectorAll('*')].filter(x => { const s = (x.getAttribute('style') || '').toLowerCase(), m = s.match(/display\s*:\s*([a-z-]+)/); return (m ? m[1] === 'none' : H.get(x)) || V.get(x) && !/visibility\s*:\s*visible/.test(s); }); if (!off.length) return html;
  if (!back) { off.forEach(x => x.remove()); return d.body.innerHTML; }
  const w = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), top = off.filter(x => !off.some(y => y !== x && y.contains(x))), rest = d.body.cloneNode(true), mine = new Set(top.map(x => { const p = []; for (let n = x; n !== d.body; n = n.parentNode) p.unshift([...n.parentNode.childNodes].indexOf(n)); return p.join(); }));
  [...mine].map(p => p.split(',').reduce((n, i) => n.childNodes[+i], rest)).forEach(x => x.remove()); const words = (x) => { const l = [], t = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); while (t.nextNode()) l.push(t.currentNode.data, /^(DIV|P|LI|TD|TH|H\d|SECTION)$/.test(t.currentNode.parentNode.tagName) || (t.currentNode.nextSibling || {}).nodeType === 1 ? ' ' : ''); return w(l.join('')); }, seen = ' ' + words(rest) + ' ', tight = seen.replace(/ /g, ''), pic = (x) => [...x.querySelectorAll('img')].map(i => i.getAttribute('src')), has = new Set(pic(rest)); top.forEach(x => { const t = words(x), j = t.replace(/ /g, ''); if ((!t || seen.includes(' ' + t + ' ') || j.length > 11 && tight.includes(j)) && pic(x).every(s => has.has(s))) x.remove(); else if (/display\s*:\s*none/i.test(x.getAttribute('style') || '')) x.removeAttribute('style'); }); return d.body.innerHTML;
}
// A picture-hiding card. Anki's own kind keeps its shapes in the first field and the picture in the second, whatever the fields are called; the older add-on keeps two pictures, one laid over the other.
function dkHide(v, F, ord) {
  const img = (h) => { const m = String(h || '').match(/<img[^>]*?\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i); let s = m ? m[1] || m[2] || m[3] || '' : ''; s = s.replace(/&amp;/g, '&'); try { return decodeURIComponent(s); } catch (e) { return s; } }, q = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  if (F['Question Mask'] && F['Answer Mask'] && img(F.Image)) { const p = q(img(F.Image)), on = (m) => `<i data-pic="${p}" data-over="${q(img(m))}"></i>`, head = F.Header ? F.Header + '<br>' : ''; return [head + on(F['Question Mask']), on(F['Answer Mask']) + ['Footer', 'Remarks', 'Sources', 'Extra 1', 'Extra 2'].map(k => F[k] ? '<br>' + F[k] : '').join('')]; }
  const p = img(v[1]); if (!p) return null; const sh = [[], []], num = (x) => Number.isFinite(+x) ? +(+x).toFixed(5) : 0;
  for (const m of v[0].matchAll(/\{\{c([\d,]+)::image-occlusion:([\s\S]*?)\}\}/g)) {
    const on = m[1].split(',').map(Number), [kind, ...ps] = m[2].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').split(/(?<!\\):/), P = {}; ps.forEach(x => { const i = x.indexOf('='); if (i > 0) P[x.slice(0, i)] = x.slice(i + 1).replace(/\\([\\:])/g, '$1'); });
    const k = { rect: 'r', ellipse: 'e', polygon: 'p', text: 't' }[kind]; if (!k) return null; const ask = on.includes(ord + 1), always = on.includes(0); if (!ask && !always && P.oi !== '1') continue;
    const body = [k, num(P.left), num(P.top), num((+P.angle || 0) % 10000 * .036), /^#[0-9a-f]{3,8}$/i.test(P.fill || '') ? P.fill : '', ...(k === 'r' ? [num(P.width), num(P.height)] : k === 'e' ? [num(P.rx), num(P.ry)] : k === 'p' ? String(P.points || '').trim().split(/[\s,]+/).map(num) : [num(P.scale) || 1, num(P.fs), encodeURIComponent(P.text || '')])].join(',');
    sh[0].push((ask || always ? 'a,' : 'o,') + body); sh[1].push((always ? 'a,' : ask ? 'h,' : 'o,') + body);
  }
  if (!sh[0].some(x => x.startsWith('a'))) return null; const on = (l) => `<i data-pic="${q(p)}" data-oc="${l.join(';')}"></i>`; return [(v[2] ? v[2] + '<br>' : '') + on(sh[0]), on(sh[1]) + (v[3] ? '<br>' + v[3] : '')];
}
// ---------- reading it. fresh: also the cards never studied. cards: { k, f, b, topic text, due, fs }
async function dkRead(file, fresh, step = () => { }) {
  const z = await dkZip(file), nm = ['collection.anki21b', 'collection.anki21', 'collection.anki2'].find(z.has); if (!nm) throw dkErr('not'); let D = null;
  try { await loadScript('assets/fzstd.js', () => window.fzstd); await loadScript('assets/sql-asm.js', () => window.initSqlJs); } catch (e) { throw dkErr('reader'); }
  const nu = nm.endsWith('b'); let raw = await z.get(nm, DK_CAP.db); if (nu) raw = dkUnzst(raw, DK_CAP.db); await step('Reading the cards');
  try {
    D = new (await initSqlJs()).Database(raw); const all = (s) => { const r = D.exec(s)[0]; return r ? r.values : []; }, T = {}, decks = {}, map = await dkMedia(z, nu), has = (p) => { try { p = decodeURIComponent(p.replace(/&amp;/g, '&')); } catch (e) { } return Object.hasOwn(map, p) && z.has(String(map[p])); };
    if (nu) {
      all('select id, config from notetypes').forEach(([i, c]) => { const p = dkPb(c); T[i] = { cloze: (p[1] || [0])[0] === 1, css: dkCssOf(dkStr((p[3] || [])[0])), f: [], t: [] }; });
      all('select ntid, ord, name from fields order by ntid, ord').forEach(([i, o, n]) => { if (T[i]) T[i].f[o] = n; }); // rows for note types that aren't in the file do turn up: skipped
      all('select ntid, ord, config from templates').forEach(([i, o, c]) => { if (T[i]) { const p = dkPb(c); T[i].t[o] = { q: dkTpl(dkStr((p[1] || [])[0]), has), a: dkTpl(dkStr((p[2] || [])[0]), has) }; } }); all('select id, name from decks').forEach(([i, n]) => { decks[i] = String(n).split('\x1f'); });
    } else { const [m, d] = all('select models, decks from col')[0]; Object.values(JSON.parse(m)).forEach(x => { T[x.id] = { cloze: x.type === 1, css: dkCssOf(x.css), f: x.flds.map(f => f.name), t: x.tmpls.map(t => ({ q: dkTpl(t.qfmt, has), a: dkTpl(t.afmt, has) })) }; }); Object.entries(JSON.parse(d)).forEach(([i, x]) => { decks[i] = String(x.name).split('::'); }); }
    const conf = (k) => { try { return nu ? JSON.parse(dkStr((all(`select val from config where key = '${k}'`)[0] || [])[0])) : JSON.parse(all('select conf from col')[0][0])[k]; } catch (e) { return undefined; } }, crt = all('select crt from col')[0][0] * 1000, west = conf('creationOffset'), roll = Number.isInteger(conf('rollover')) ? conf('rollover') : 4, old = dkOld().length > 0, last = {},
      born = Number.isFinite(west) ? new Date(crt - west * 6e4) : null, day = (n) => born ? +new Date(born.getUTCFullYear(), born.getUTCMonth(), born.getUTCDate() + n, roll) : crt + n * DAY, // Anki counts days from the date the collection was started, where it was started
      n = { all: 0, susp: 0, fresh: 0, started: 0, io: 0, empty: 0, due: 0, snd: 0, math: 0 }, cards = [], DAY = 864e5, now = Date.now(), pics = new Set(), more = new Set(), moreOdd = new Set(), keys = []; let path = null; all('select cid, max(id) from revlog where ease > 0 group by cid').forEach(([c, t]) => { last[c] = t; });
    const st = D.prepare('select c.id, c.ord, c.type, c.queue, c.due, c.ivl, c.factor, c.reps, c.lapses, c.data, n.guid, n.mid, n.flds, n.tags, c.odue, c.did, c.odid, c.mod from cards c join notes n on n.id = c.nid');
    for (let i = 0; st.step(); i++) {
      const [id, ord, type, queue, due, ivl, fac, reps, laps, data, guid, mid, flds, tags, odue, did, odid, mod] = st.get(), M = T[mid]; if (i % 400 === 399) await step(`Reading the cards: ${(i + 1).toLocaleString('en-GB')}`); if (!M) continue; n.all++; const at = decks[odid || did] || []; path = path ? path.slice(0, path.findIndex((x, j) => x !== at[j]) < 0 ? path.length : path.findIndex((x, j) => x !== at[j])) : at;
      if (queue === -1) { n.susp++; continue; } if (/\[sound:/.test(flds)) n.snd++; if (/\\\(|\\\[|\[latex\]|\[\$/i.test(flds)) n.math++; if (!type) { n.fresh++; if (!fresh) { keys.push(String(guid).slice(0, 60) + '/' + ord); for (const m of String(flds).matchAll(/<img[^>]*?\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) { let s = (m[1] || m[2] || m[3] || '').replace(/&amp;/g, '&'); try { s = decodeURIComponent(s); } catch (e) { } if (AK_PIC.test(s)) more.add(s); else if (s) moreOdd.add(s); } continue; } } else n.started++;
      const v = String(flds).split('\x1f'), F = {}, tp = M.cloze ? M.t[0] : M.t[ord]; M.f.forEach((k, j) => { F[k] = v[j] || ''; }); const skip = (w) => { n[w]++; type ? n.started-- : n.fresh--; }; let hid = null; if (M.cloze && /::image-occlusion:/.test(v[0]) || F['Question Mask'] && F['Answer Mask']) { hid = dkHide(v, F, ord); if (!hid) { skip('io'); continue; } } else if (!tp) { skip('empty'); continue; }
      const f = akClean(hid ? hid[0] : dkUnseen(dkFill(tp.q, F, ord, false), M.css, ord), pics, true), b = akClean(hid ? hid[1] : dkUnseen(dkFill(tp.a, F, ord, true).replace(/^[\s\S]*\u0001(?:\s*<hr[^>]*>)?/, ''), M.css, ord, true), pics); if (!f) { n.empty++; type ? n.started-- : n.fresh--; continue; }
      const c = { k: String(guid).slice(0, 60) + '/' + ord, f, b, ...(old && !hid && (M.cloze || !ord) ? { tx: dkAsText(v) } : {}), tags: String(tags).replace(/[#_:]+/g, ' ').slice(0, 300), due: 0 };
      if (type) { // the date is Anki's own; how firmly it is known is too, or worked out from the gap when the deck used the old way of spacing (an estimate)
        let d = {}; try { d = JSON.parse(data || '{}') || {}; } catch (e) { } const at = odue || due, when = at > 1e9 ? at * 1000 : day(at), gap = ivl > 0 ? ivl : 0, N = (x, lo, hi) => Math.min(hi, Math.max(lo, x)), known = last[id] || (d.lrt ? d.lrt * 1000 : 0), seen = N(known || Math.min(when - gap * DAY, mod * 1000), 0, now); c.sure = !!known; // no review log: worked out from the file alone, so the same file always says the same
        c.due = Number.isFinite(when) ? N(when, 0, now + 36500 * DAY) : now;
        c.fs = { due: new Date(c.due).toISOString(), stability: N(+d.s || gap || .5, .1, 36500), difficulty: N(+d.d || 11 - (fac || 2500) / 1000 * 2.4, 1, 10), elapsed_days: 0, scheduled_days: gap, reps: reps || 0, lapses: laps || 0, learning_steps: 0, state: [1, 2, 3].includes(type) ? type : 2, last_review: new Date(seen).toISOString() };
        if (cardIsDue({ f: 'x', due: c.due, fs: c.fs })) n.due++;
      }
      cards.push(c);
    }
    st.free(); const deck = (path || []).filter(x => x && x !== 'Default').pop() || '';
    const gone = (s) => [...s].filter(p => !Object.hasOwn(map, p) || !z.has(String(map[p]))).length;
    return { z, nu, n, cards, pics, keys, map, odd: (pics.odd || new Set()).size, oddNew: moreOdd.size, want: pics.size, gone: gone(pics), wantNew: more.size, goneNew: gone(more), name: (deck.replace(/^[^\p{L}\p{N}]+/u, '') || file.name.replace(/\.[^.]+$/, '')).slice(0, 80) };
  } catch (e) { throw e.dk ? e : dkErr('not'); } finally { if (D) D.close(); }
}
// Which file in the zip is which picture.
async function dkMedia(z, nu) {
  const map = {}; try { const m = await z.get('media', DK_CAP.list); if (m && m.length) { if (nu) (dkPb(dkUnzst(m, DK_CAP.list))[1] || []).forEach((e, i) => { map[dkStr((dkPb(e)[1] || [])[0])] = i; }); else Object.entries(JSON.parse(dkStr(m))).forEach(([i, x]) => { map[x] = i; }); } } catch (e) { } return map;
}
// The pictures the chosen cards use, one at a time. Checked against the room on the device first, so it's all or nothing. One that isn't in the file is counted.
async function dkPics(r, want, put, step) {
  const l = [...want].filter(p => Object.hasOwn(r.map, p) && r.z.has(String(r.map[p]))), need = l.reduce((a, p) => a + r.z.size(String(r.map[p])), 0); let left = want.size - l.length, room = Infinity, i = 0;
  try { const q = await navigator.storage.estimate(); if (q && q.quota) room = q.quota - q.usage; } catch (e) { } if (need * 1.1 > room) throw Object.assign(dkErr('room'), { need, room });
  for (const p of l) { if (i++ % 25 === 0) await step(`Adding pictures: ${i.toLocaleString('en-GB')} of ${l.length.toLocaleString('en-GB')}`); let u = null; try { u = await r.z.get(String(r.map[p]), DK_CAP.pic); if (u && r.nu) u = dkUnzst(u, DK_CAP.pic); } catch (e) { u = null; } if (!u) left++; else await put(p, akBlob(p, u)); }
  return left;
}
// ---------- the box
const dkN = (n, w = 'card') => `${n.toLocaleString('en-GB')} ${w}${n === 1 ? '' : 's'}`;
async function dkOpen(f) {
  const step = async (t) => { ui.lec.step = t; lecPaint(); await new Promise(r => setTimeout(r, 0)); }; ui.lec = { stage: 'thinking', name: f.name, step: 'Opening ' + f.name }; lecPaint();
  try { const r = await dkRead(f, false, step), have = new Set(akMine().map(c => c.ak)); if (!r.n.started && !r.n.fresh) throw dkErr(r.n.all ? 'left' : 'none'); const oldS = r.cards.filter(c => have.has(c.k)).length, oldN = r.keys.filter(k => have.has(k)).length; ui.lec = { stage: 'anki', name: f.name, file: f, r, oldS, oldN, old: oldS + oldN, also: !r.n.started }; }
  catch (e) { if (!e.dk) oops(e, 'an Anki deck'); ui.lec = { err: e.message === 'left' ? 'Every card in that deck is suspended, so they stay in Anki.' : DK_SAY[e.message] || DK_SAY.not }; }
  lecPaint();
}
function dkHTML(L) {
  const { n, name } = L.r, r = L.r, neu = n.fresh - L.oldN, add = n.started - L.oldS + (L.also ? neu : 0), room = Math.max(0, DK_MOST - akMine().length), over = Math.max(0, add - room), G = (x) => x.toLocaleString('en-GB');
  const want = r.want + (L.also ? r.wantNew : 0), gone = Math.min(want, r.gone + (L.also ? r.goneNew : 0)), noPics = want > 0 && gone === want, noDates = !n.started, odd = r.odd + (L.also ? r.oddNew : 0);
  const stay = [n.susp && `${dkN(n.susp, 'suspended card')} ${n.susp === 1 ? 'stays' : 'stay'} in Anki.`, n.io && `${dkN(n.io, 'picture-hiding card')} ${n.io === 1 ? 'uses' : 'use'} shapes Mess can’t draw, so ${n.io === 1 ? 'it stays' : 'they stay'} in Anki.`, n.empty && `${dkN(n.empty)} ${n.empty === 1 ? 'has' : 'have'} an empty front and ${n.empty === 1 ? 'stays' : 'stay'} in Anki.`, gone && !noPics && `${dkN(gone, 'picture')} ${gone === 1 ? 'isn’t' : 'aren’t'} in the file.`, odd && `${dkN(odd, 'picture')} ${odd === 1 ? 'is a web link or a kind' : 'are web links or kinds'} Mess can’t show, so ${odd === 1 ? 'it stays' : 'they stay'} in Anki.`, n.snd && `${dkN(n.snd)} ${n.snd === 1 ? 'has' : 'have'} sound, which Mess doesn’t play.`, n.math && `${dkN(n.math)} ${n.math === 1 ? 'has' : 'have'} maths code, shown as it was typed.`].filter(Boolean).join(' ');
  const top = `<div class="mbox ibox lbox"><div class="ihead"><h2>${esc(L.done ? 'Your cards are in' : name)}</h2><button class="ib" data-a="lecclose" aria-label="Close">×</button></div>`;
  if (L.done) { const d = akMine().filter(cardIsDue).length; return `${top}<p role="status" style="margin:14px 0 6px">${esc(L.done)}</p><p class="s m" style="margin:0 0 16px">From now on, review these in Mess or in Anki, not both: they don’t tell each other.</p><div class="row" style="gap:8px">${d ? `<button class="btn pri" data-a="akstart">Start, ${d.toLocaleString('en-GB')} due today</button>` : '<button class="btn pri" data-a="lecclose">Done</button>'}${L.canUndo && intakeLast() ? '<button class="btn" data-a="intakeundo">Undo</button>' : ''}</div></div>`; }
  const ask = noDates && !noPics && !L.oldN, tick = [noDates && '<b>Include scheduling information</b>', noPics && '<b>Include media</b>'].filter(Boolean).join(' and '), warn = noPics ? `<div class="card" role="note" style="margin:12px 0;background:var(--tint)"><p style="margin:0 0 8px"><b>The pictures aren’t in this file</b></p><p class="s" style="margin:0">${dkN(want, 'picture')} ${want === 1 ? 'is' : 'are'} missing. ${noDates ? 'If you’ve studied this deck, your dates are missing too. ' : ''}In Anki, export it again with ${tick} ticked, then choose the new file.</p></div>` : ask ? `<p class="s" role="note" style="margin:0 0 10px">Never studied this deck? Carry on. If you have, your dates aren’t in this file: in Anki, export it again with ${tick} ticked.</p>` : '';
  const go = add - over > 0 ? `Add ${dkN(add - over)}${noPics ? ' without pictures' : ''}` : L.old ? 'Update them' : '';
  return `${top}<p style="margin:14px 0 10px">${n.started ? `<b>${dkN(n.started)} you’ve started</b>, with their Anki dates. ${n.due ? `${G(n.due)} ${n.due === 1 ? 'is' : 'are'} due today.` : 'None are due today.'}` : `<b>${dkN(n.fresh, 'card')}</b>${L.oldN ? '' : ', all new'}.`}${want && !noPics && !over ? ` ${dkN(want - gone, 'picture')} ${want - gone === 1 ? 'comes' : 'come'} too.` : ''}</p>${warn}
  ${n.started && neu > 0 ? `<label class="lrow"><input type="checkbox" data-aknew${L.also ? ' checked' : ''}><span>Also add ${dkN(neu, 'new one')}</span></label>` : ''}${L.old ? `<p class="s m" style="margin:8px 0">${dkN(L.old)} ${L.old === 1 ? 'is' : 'are'} in Mess already. ${L.old === 1 ? 'It keeps' : 'They keep'} whichever review came last.</p>` : ''}
  ${over ? `<p class="s" style="margin:8px 0"><b>Mess holds ${G(DK_MOST)} Anki cards.</b> ${room > 0 ? n.started ? 'The ones due soonest go in' : 'The first ones go in' : 'It is full'}, and ${dkN(over)} ${over === 1 ? 'stays' : 'stay'} in Anki. To choose which, export one part of the deck: in Anki, the cog beside it, then Export.</p>` : ''}<p class="s m" style="margin:8px 0 16px">${stay ? stay + ' ' : ''}These are your cards, so Mess hasn’t checked them. They stay on this device.</p>
  <div class="row" style="gap:8px">${noPics ? '<button class="btn pri" data-a="akagain">Choose the new file</button>' : ''}${go ? `<button class="btn${noPics ? '' : ' pri'}" data-a="akadd">${go}</button>` : ''}${ask ? '<button class="btn" data-a="akagain">Choose another file</button>' : noPics ? '' : '<button class="btn" data-a="lecclose">Cancel</button>'}</div></div>`;
}
// Cards already here from a text file of the same deck (marked "Imported" or "Anki", no name of Anki's own) become the deck's cards, with the dates they have, instead of a second copy. Only when both sides say the same: the same words, or the same front and an answer that starts with what the gap hides (a text file writes "answer. extra", the deck the whole sentence).
const dkOld = () => (db.cards || []).filter(c => c && !c.ak && !c.from && !c.note && !c.sk && /^(Imported|Anki)$/.test(c.src || ''));
// What parseAnki (import.js) made of a note: its first field with every gap blank, then the answers and the next field.
function dkAsText(v) { const l = v.map(akText).filter(Boolean); let f = l[0] || '', b = l[1] || ''; const re = /\{\{c\d+::(.*?)(?:::[^}]*)?\}\}/g, cl = [...f.matchAll(re)].map(m => m[1]); if (cl.length) { b = cl.join(', ') + (b ? '. ' + b : ''); f = f.replace(re, '[...]'); } return [f, b].map(lecKey); }
function dkAdopt(cards) {
  const by = new Map(); dkOld().forEach(c => { const k = lecKey(c.f); if (k) by.set(k, [...(by.get(k) || []), c]); }); if (!by.size) return; const have = new Set(akMine().map(c => c.ak));
  const done = new Set(), pass = (same) => { for (const c of cards) { if (have.has(c.k) || done.has(c.k)) continue; const gaps = [...c.b.matchAll(/<b class="cz">([\s\S]*?)<\/b>/g)].map(m => lecKey(akText(m[1]))).filter(Boolean);
    for (const [f, b] of [[lecKey(akText(c.f)), lecKey(akText(c.b))], ...(c.tx ? [c.tx] : [])]) { const l = by.get(f) || [], x = l.find(x => { const a = lecKey(x.b); return a && same(a, b, gaps); }); if (!x) continue; l.splice(l.indexOf(x), 1); done.add(c.k); x.ak = c.k; x.dk = DK_ID; x.src = 'Anki'; x.r0 = 0; break; } } };
  pass((a, b) => b && (a === b || b.includes(a) || a.includes(b))); pass((a, b, gaps) => gaps.some(g => (a + ' ').startsWith(g + ' ')) || gaps.length > 1 && (() => { const j = gaps.join('').replace(/ /g, ''); let k = ''; return j.length > 2 && a.split(' ').some(w => (k += w) === j); })()); // one word can be split over two gaps
}
let DK_ID = '';
// Words and pictures first, then the cards. If anything fails, what was there before is still there, whole.
async function dkAdd() {
  const L = ui.lec, was = JSON.stringify(db); DK_ID = 'dk' + Date.now().toString(36); let r = L.r; const step = async (t) => { ui.lec.step = t; lecPaint(); await new Promise(x => setTimeout(x, 0)); }; ui.lec = { stage: 'thinking', name: L.name, step: 'Adding your cards' }; lecPaint();
  const fail = (m) => { ui.lec = { err: m }; lecPaint(); render(); };
  try {
    if (r.n.fresh && (L.also || L.oldN)) { r = await dkRead(L.file, true, step); if (!L.also) { const k = new Set(akMine().map(c => c.ak)); r.cards = r.cards.filter(c => c.fs || k.has(c.k)); } } await dkSweep(); akTidy(); dkAdopt(r.cards);
    const have = new Map(akMine().map(c => [c.ak, c])), known = r.cards.filter(c => have.has(c.k)), room = Math.max(0, DK_MOST - have.size), fresh = r.cards.filter(c => !have.has(c.k)).sort((a, b) => !a.fs - !b.fs || a.due - b.due).slice(0, room), take = [...known, ...fresh], pics = new Set(); take.forEach(c => { akPicsIn([c.f, c.b]).forEach(n => pics.add(n)); });
    const now = new Date().toISOString(), old = new Map(); take.forEach(c => { old.set(c.k, AK.w.get(c.k) || null); AK.w.set(c.k, [c.f, c.b]); });
    let left = 0; try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); await akSaveWords(); left = await dkPics(r, pics, (n, b) => { if (AK.urls.has(n)) { URL.revokeObjectURL(AK.urls.get(n)); AK.urls.delete(n); } return akStore('readwrite', s => s.put(b, 'akp:' + n)); }, step); }
    catch (e) { old.forEach((v, k) => { if (v) AK.w.set(k, v); else AK.w.delete(k); }); await akSaveWords().catch(() => { }); const mb = (x) => Math.max(1, Math.round(x / 1e6)).toLocaleString('en-GB') + ' MB'; return fail(e.need ? `The pictures in that deck need ${mb(e.need)} and this browser has ${mb(Math.max(0, e.room))} free, so nothing was added. Your work is as it was. Try one smaller deck.` : 'There isn’t room on this device for that deck, so nothing was added. Your work is as it was.'); }
    let undo = false; try { localStorage.setItem(KEY + '.beforeIntake', JSON.stringify({ d: now, label: r.name.slice(0, 120), db: JSON.parse(was) })); undo = true; } catch (e) { try { localStorage.removeItem(KEY + '.beforeIntake'); } catch (e2) { } } // as it was before any card was matched up
    const full = SAVE_BAD, dk = DK_ID; db.cards = db.cards || []; let fresher = 0;
    known.forEach(c => { const x = have.get(c.k); x.f = x.b = ''; if (c.fs && (!x.fs || !x.fs.last_review || (c.sure || c.fs.reps > (+x.fs.reps || 0)) && new Date(c.fs.last_review) > new Date(x.fs.last_review))) { const mine = akReps(x); x.fs = c.fs; x.due = c.due; x.r0 = c.fs.reps - mine; fresher++; } });
    fresh.forEach((c, i) => { const t = topicsIn(akText(c.f + ' ' + c.b) + ' ' + c.tags)[0] || ''; db.cards.push({ id: 'ak' + Date.now().toString(36) + i, ak: c.k, dk, src: 'Anki', due: c.due, topic: t, added: now.slice(0, 10), ...(c.fs ? { fs: c.fs, r0: c.fs.reps } : {}) }); });
    if (db.cards.some(c => c.dk === dk)) db.ankiDecks = [...(Array.isArray(db.ankiDecks) ? db.ankiDecks : []), { id: dk, name: r.name, at: now.slice(0, 10) }]; akTidy(); save();
    if (!full && SAVE_BAD === 'full') { try { localStorage.removeItem(KEY + '.beforeIntake'); } catch (e) { } save(); if (SAVE_BAD === 'full') { db = cleanBackup(JSON.parse(was)); syncMyTopics(db.myTopics); old.forEach((v, k) => { if (v) AK.w.set(k, v); else AK.w.delete(k); }); akTidy(); save(); return fail('There isn’t room on this device for all of those, so nothing was added. Your work is as it was. Try without the new ones, or one smaller deck.'); } }
    AK.back = old; ui.lec = { stage: 'anki', name: L.name, r, canUndo: undo, done: [fresh.length ? dkN(fresh.length) + ' added.' : '', known.length ? `${dkN(known.length)} ${known.length === 1 ? 'was' : 'were'} here already, so ${known.length === 1 ? 'its words are' : 'their words are'} up to date${fresher ? ` and ${fresher.toLocaleString('en-GB')} took newer dates from Anki` : ''}.` : '', left ? `${dkN(left, 'picture')} didn’t come across.` : ''].filter(Boolean).join(' ') }; lecPaint(); render();
  } catch (e) { if (!e.dk) oops(e, 'adding an Anki deck'); db = cleanBackup(JSON.parse(was)); syncMyTopics(db.myTopics); akTidy(); save(); fail('That didn’t work, so nothing was added. Your work is as it was.'); }
}
// Words and pictures no card uses any more. Run before a deck goes in, not when one is taken out, so Undo still has them.
async function dkSweep() {
  await akRead().catch(() => { }); try { tabPull(); } catch (e) { } const use = new Set(akMine().map(c => c.ak)); if (Array.isArray(db.cardsOff)) db.cardsOff.forEach(c => c && c.ak && use.add(c.ak)); for (const k of [...AK.w.keys()]) if (!use.has(k)) AK.w.delete(k); const pics = new Set(); AK.w.forEach(v => akPicsIn(v).forEach(n => pics.add('akp:' + n)));
  await akStore('readwrite', s => { s.put(new Map([...AK.w].map(([k, v]) => [k, [v[0], v[1]]])), 'akw'); const q = s.getAllKeys(IDBKeyRange.bound('akp:', 'akp;')); q.onsuccess = () => q.result.forEach(k => { if (!pics.has(k)) s.delete(k); }); }).catch(() => { });
}
Object.assign(act, {
  akagain: () => { ui.lec = null; act.lecopen(); }, akadd: () => { if (ui.lec && ui.lec.stage === 'anki' && !ui.lec.done) return dkAdd(); },
  akstart: () => { const l = cardsOrder((db.cards || []).filter(c => c.ak && cardIsDue(c))).slice(0, cardSet()).map(c => c.id); ui.lec = null; lecPaint(); if (l.length) cardRun(l); }
});
{ const f = act.intakeundo; act.intakeundo = (v) => { const b = AK.back; AK.back = null; if (b) b.forEach((o, k) => { if (o) AK.w.set(k, o); }); const r = f(v); if (b) { akTidy(); akSaveWords().catch(() => { }); render(); } return r; }; }
document.addEventListener('change', (e) => { const t = e.target; if (t && t.dataset && 'aknew' in t.dataset && ui.lec) { ui.lec.also = t.checked; lecPaint(); const b = document.querySelector('[data-aknew]'); if (b) b.focus(); } });
