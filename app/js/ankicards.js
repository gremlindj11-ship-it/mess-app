// Mess · ankicards.js · Cards brought in from a student's own Anki deck (31 Dec 2026, Sofia: "import your Anki cards and they could be changed into mess flashcards").
// Plan, traps and what others do: knowledge/claude/anki-import.md. The file reader and the box that asks are js/ankideck.js, fetched when a deck is dropped in.
// An imported card is an ordinary card in db.cards plus:
//   ak: Anki's own name for it (note guid/card number)   dk: the deck it came in with (db.ankiDecks)   at: when   r0: how often it had been reviewed in Anki   rev: 1 once graded in Mess
// Its words and pictures are far too big for localStorage, so they live in this browser's store (IndexedDB, key 'akw': Map of ak to [front, back] as cleaned HTML; 'akp:name': a picture).
// On the page the card has f and b like any other, so nothing else has to know. akThin (store.js) leaves them out of whatever is saved, and akTidy puts them back on after a reload, a restore, an undo or another tab.
const AK = { w: new Map(), on: false, load: null, urls: new Map() };
const akMine = () => (Array.isArray(db.cards) ? db.cards : []).filter(c => c && c.ak);
const akText = (h) => { const d = new DOMParser().parseFromString(String(h).replace(/<br>|<\/(?:li|tr|p|div)>/g, ' $&'), 'text/html'), t = (d.body.textContent || '').replace(/\s+/g, ' ').trim(); return t || (/<i data-pic/.test(h) ? 'A picture' : ''); };
// Every imported card gets its words, and forgets them again when it is written out. True when some have none.
function akTidy() {
  let gap = false;
  for (const c of Array.isArray(db.cards) ? db.cards : []) { if (!c || !c.ak) continue; if (!Object.hasOwn(c, 'toJSON')) akHook(c);
    if (!c.f) { const w = AK.w.get(c.ak); if (w) { c.f = w[2] || (w[2] = akText(w[0]) || '(blank)'); c.b = w[3] || (w[3] = akText(w[1]) || '(blank)'); } else { c.f = c.b = ''; gap = true; } } }
  return gap;
}
const akStore = async (mode, fn) => { const d = await idb(); try { const t = d.transaction('kv', mode), s = t.objectStore('kv'), got = fn(s); return await new Promise((ok, no) => { t.oncomplete = () => ok(got && 'result' in got ? got.result : undefined); t.onerror = t.onabort = () => no(t.error || new Error('store')); }); } finally { d.close(); } };
const akRead = () => akStore('readonly', s => s.get('akw')).then(m => { if (m instanceof Map) m.forEach((v, k) => { if (!AK.w.has(k)) AK.w.set(k, v); }); });
// Fetches the words when some card has none. Once there, the page is drawn again.
function akLoad() { return AK.load = AK.load || akRead().catch(() => { }).then(() => { AK.on = true; AK.load = null; AK.gap = akTidy(); render(); }); }
// Called before each redraw. A card whose words are truly gone (the browser cleared them) is looked for once, not for ever.
function akSoon() { if (akTidy() && !AK.load) { const n = akMine().filter(c => !c.f).length; if (n !== AK.sought) { AK.sought = n; akLoad(); } } }
const akLost = () => AK.on && !AK.load ? akMine().filter(c => !c.f).length : 0;
// Reviews done in Anki are not reviews done in Mess: nothing here counts them (pets, days studied).
const akReps = (c) => Math.max(0, ((c && c.fs && +c.fs.reps) || 0) - (c && c.ak ? +c.r0 || 0 : 0));

// ---------- What may be shown. Anki cards are web pages: only plain formatting and the deck's own pictures get through, on the way in and again on the way out.
const AK_TAGS = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'SUB', 'SUP', 'UL', 'OL', 'LI', 'TABLE', 'TBODY', 'THEAD', 'TR', 'TD', 'TH', 'MARK', 'PRE', 'CODE']), AK_PIC = /^[^/:\\]{1,200}\.(?:png|jpe?g|jfif|gif|webp|svg|avif|bmp)$|^[\w-]{8,200}$/i, AK_OC = /^[\w.,;%#*~!'()-]{1,60000}$/;
// front: words the card hides (a hint, an answer waiting for a script) stay hidden, so they don't give it away. On the back they show.
function akClean(html, pics, front) {
  const e = (t) => t.replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
  const walk = (n, deep) => { let o = ''; if (deep > 60) return e(n.textContent || ''); n.childNodes.forEach(c => {
    if (c.nodeType === 3) { o += e(c.data); return; } if (c.nodeType !== 1) return; const t = c.tagName.toUpperCase(); if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|SVG|MATH|TEMPLATE|NOSCRIPT|TEXTAREA|SELECT|BUTTON)$/.test(t)) return; if (front && (c.hidden || /display\s*:\s*none|visibility\s*:\s*hidden/i.test(c.getAttribute('style') || ''))) return; if (t === 'BR') { o += '<br>'; return; }
    if (t === 'IMG' || t === 'I' && c.hasAttribute('data-pic')) { let s = c.getAttribute(t === 'IMG' ? 'src' : 'data-pic') || ''; if (t === 'IMG') try { s = decodeURIComponent(s); } catch (x) { } if (!AK_PIC.test(s)) { if (pics && s) (pics.odd = pics.odd || new Set()).add(s); if (s) o += '(A picture Mess can’t show. It’s in Anki.)'; return; }
      const v = t === 'I' && c.getAttribute('data-over') || '', q = t === 'I' && c.getAttribute('data-oc') || ''; if (pics) { pics.add(s); if (AK_PIC.test(v)) pics.add(v); } o += `<i data-pic="${e(s)}"${AK_PIC.test(v) ? ` data-over="${e(v)}"` : ''}${AK_OC.test(q) ? ` data-oc="${q}"` : ''}></i>`; return; }
    // bold, slanted, underlined and highlighted words are often written as a style, not a tag: kept, so a card looks as it does in Anki
    let x = walk(c, deep + 1); const css = (c.getAttribute('style') || '').toLowerCase(), g = (n) => { if (x) x = `<${n}>${x}</${n}>`; }; if (css && !AK_TAGS.has(t)) { if (/font-weight\s*:\s*(bold|[6-9]00)/.test(css)) g('b'); if (/font-style\s*:\s*italic/.test(css)) g('i'); if (/text-decoration[^;]*underline/.test(css)) g('u'); if (/background(-color)?\s*:\s*(?!\s*(transparent|none|inherit|initial|unset|white|#fff(fff)?\b|rgba?\(255,\s*255,\s*255|rgba\([^)]*,\s*0\s*\)))\S/.test(css)) g('mark'); }
    if (t === 'HR') { o += '<br>'; return; } if (/^H[1-6]$/.test(t)) g('b'); if (t === 'P' || t === 'DIV' || /^H[1-6]$/.test(t)) o += (o && !o.endsWith('<br>') ? '<br>' : '') + x + '<br>'; else if (!AK_TAGS.has(t)) o += x; else { const g = t.toLowerCase(); o += `<${g}${t === 'B' && c.className === 'cz' ? ' class="cz"' : ''}>${x}</${g}>`; }
  }); return o; };
  return walk(new DOMParser().parseFromString('<body>' + String(html).replace(/\[(?:sound|anki):[^\]]*\]/g, ''), 'text/html').body, 0).replace(/(<br>\s*){3,}/g, '<br><br>').replace(/^(?:\s|&nbsp;|\u00a0|<br>)+|(?:\s|&nbsp;|\u00a0|<br>)+$/g, '');
}
const akShow = (c, back) => { const w = AK.w.get(c.ak); return w ? akClean(w[back ? 1 : 0]).replace(/<i data-pic="([^"]*)"((?: data-(?:over|oc)="[^"]*")*)><\/i>/g, '<mess-akp n="$1"$2></mess-akp>') : esc(back ? c.b : c.f); };
const akFrom = '<span class="s m">From your Anki · not checked by Mess</span>';
async function akURL(n) {
  let u = AK.urls.get(n); if (u) return u; let b = null; try { b = await akStore('readonly', s => s.get('akp:' + n)); } catch (e) { } if (!(b instanceof Blob)) return ''; u = URL.createObjectURL(b); AK.urls.set(n, u);
  if (AK.urls.size > 40) { const k = AK.urls.keys().next().value; URL.revokeObjectURL(AK.urls.get(k)); AK.urls.delete(k); } return u;
}
// The parts a picture-hiding card covers. data-oc is one shape after another, split by ";": what it is for (a = the one asked, o = the others, h = now shown), its kind, then its numbers as shares of the picture.
function akMask(oc, W, H) {
  const S = (t, a) => { const x = document.createElementNS('http://www.w3.org/2000/svg', t); Object.entries(a).forEach(([k, v]) => x.setAttribute(k, v)); return x; }, svg = S('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' }), line = Math.max(W, H) / 250;
  oc.split(';').slice(0, 400).forEach(s => { const [use, kind, l, t, ang, fill, ...r] = s.split(','), x = +l * W || 0, y = +t * H || 0, how = { fill: use === 'h' ? 'none' : /^#[0-9a-f]{3,8}$/i.test(fill) ? fill : use === 'a' ? '#f2a33a' : '#f7e6a8', stroke: use === 'h' ? '#e0483f' : '#4a3b1c', 'stroke-width': use === 'h' ? line * 1.6 : line * .5, ...(+ang ? { transform: `rotate(${+ang} ${x} ${y})` } : {}) };
    if (kind === 'r') svg.append(S('rect', { x, y, width: Math.abs(+r[0] * W) || 0, height: Math.abs(+r[1] * H) || 0, ...how }));
    else if (kind === 'e') { const a = Math.abs(+r[0] * W) || 0, b = Math.abs(+r[1] * H) || 0; svg.append(S('ellipse', { cx: x + a, cy: y + b, rx: a, ry: b, ...how })); }
    else if (kind === 'p') { const n = r.map(Number), px = n.filter((_, i) => !(i % 2)), py = n.filter((_, i) => i % 2), dx = +l - Math.min(...px), dy = +t - Math.min(...py); if (n.every(Number.isFinite)) svg.append(S('polygon', { points: px.map((q, i) => `${(q + dx) * W},${(py[i] + dy) * H}`).join(' '), ...how })); }
    else if (kind === 't') { let w = ''; try { w = decodeURIComponent(r[2] || ''); } catch (e) { } const z = (+r[1] ? +r[1] * H : 40) * (+r[0] || 1), g = S('text', { x, y: y + z * .85, 'font-size': z, 'font-family': 'Arial, sans-serif', fill: /^#[0-9a-f]{3,8}$/i.test(fill) ? fill : '#000', stroke: '#fff', 'stroke-width': z / 6, 'paint-order': 'stroke', ...(+ang ? { transform: how.transform } : {}) }); w.split('\n').forEach((q, i) => { const sp = S('tspan', { x, dy: i ? z * 1.1 : 0 }); sp.textContent = q; g.append(sp); }); svg.append(g); } });
  return svg;
}
// A picture from the deck, put in when its card is on the page.
customElements.define('mess-akp', class extends HTMLElement {
  async connectedCallback() {
    if (this.firstChild) return; const over = this.getAttribute('data-over'), oc = this.getAttribute('data-oc'), [u, v] = await Promise.all([akURL(this.getAttribute('n') || ''), over ? akURL(over) : '']);
    if (this.firstChild) return; if (!u || over && !v) { this.className = 's m'; this.textContent = '(This picture didn’t come across. It’s in Anki.)'; return; }
    const i = new Image(), box = document.createElement('span'); i.alt = oc || over ? 'Picture from your card, with parts hidden' : 'Picture from your card'; box.className = 'akpic'; box.append(i); if (v) { const m = new Image(); m.src = v; m.alt = ''; m.className = 'akover'; box.append(m); }
    if (oc) i.onload = () => { if (!box.querySelector('svg')) box.append(akMask(oc, i.naturalWidth || i.clientWidth || 100, i.naturalHeight || i.clientHeight || 100)); }; i.src = u; this.append(box);
  }
});

// A drawing file (SVG) can hold a script. It never runs inside an <img>, and it is taken out all the same.
function akBlob(n, u) {
  const k = n.split('.').pop().toLowerCase(), type = 'image/' + ({ jpg: 'jpeg', jfif: 'jpeg', svg: 'svg+xml' }[k] || k); if (!n.includes('.')) { const h = String.fromCharCode(...u.subarray(0, 12)), t = h.startsWith('\x89PNG') ? 'png' : h.startsWith('\xff\xd8') ? 'jpeg' : h.startsWith('GIF8') ? 'gif' : h.startsWith('RIFF') && h.endsWith('WEBP') ? 'webp' : h.startsWith('BM') ? 'bmp' : ''; return new Blob([u], { type: t ? 'image/' + t : 'application/octet-stream' }); } // no ending on its name: the file itself says what it is
  if (k !== 'svg') return new Blob([u], { type });
  const d = new DOMParser().parseFromString(new TextDecoder().decode(u), 'image/svg+xml'); if (d.querySelector('parsererror')) return new Blob([''], { type }); d.querySelectorAll('script,foreignObject,iframe').forEach(x => x.remove()); d.querySelectorAll('*').forEach(x => [...x.attributes].forEach(a => { if (/^on/i.test(a.name) || /href$/i.test(a.name) && !/^(#|data:image\/)/i.test(a.value.trim())) x.removeAttribute(a.name); }));
  return new Blob([new XMLSerializer().serializeToString(d)], { type });
}

// ---------- the backup file: the words and pictures travel with it, as drawings do (skAll, store.js). Nothing in it is trusted on the way back in.
const akPicsIn = (v) => [...(v[0] + v[1]).matchAll(/ data-(?:pic|over)="([^"]*)"/g)].map(m => m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
const akSaveWords = () => akStore('readwrite', s => s.put(new Map([...AK.w].map(([k, v]) => [k, [v[0], v[1]]])), 'akw'));
async function akOut() {
  const l = akMine(); if (!l.length) return null; await akRead().catch(() => { }); const w = {}, pics = {}, names = new Set();
  l.forEach(c => { const v = AK.w.get(c.ak); if (v) { w[c.ak] = [v[0], v[1]]; akPicsIn(v).forEach(n => names.add(n)); } });
  let size = 0, left = 0; for (const n of names) try { const b = await akStore('readonly', s => s.get('akp:' + n)); if (b instanceof Blob && (size += b.size) > 70e6) { size -= b.size; left++; } else if (b instanceof Blob) pics[n] = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); }); } catch (e) { }
  if (left) toast(`${left.toLocaleString('en-GB')} Anki pictures are too big for one backup file. Keep your deck file too: it brings them back.`); return { w, pics };
}
async function akIn(o) {
  if (!tabObj(o) || !tabObj(o.w)) return; await akRead().catch(() => { });
  for (const [k, v] of Object.entries(o.w)) if (k.length < 80 && Array.isArray(v) && typeof v[0] === 'string' && typeof v[1] === 'string') AK.w.set(k, [akClean(v[0].slice(0, 2e5)), akClean(v[1].slice(0, 2e5))]);
  await akSaveWords(); for (const [n, d] of Object.entries(tabObj(o.pics) ? o.pics : {})) { const m = AK_PIC.test(n) && typeof d === 'string' && d.length < 95e6 && d.match(/^data:(image\/(?:png|jpeg|gif|webp|svg\+xml|avif|bmp));base64,([A-Za-z0-9+/=]+)$/); if (m) try { const b = akBlob(n, Uint8Array.from(atob(m[2]), c => c.charCodeAt(0))); await akStore('readwrite', s => s.put(b, 'akp:' + n)); AK.urls.delete(n); } catch (e) { } }
}
// ---------- in the Anki box on Flashcards: the decks that are in, and taking one out
function akBox() {
  const l = akMine(), n = {}; l.forEach(c => { n[c.dk] = (n[c.dk] || 0) + 1; }); const lost = akLost(), names = new Map((Array.isArray(db.ankiDecks) ? db.ankiDecks : []).map(d => [d.id, d.name])); if (!l.length) return '';
  return `${lost ? `<p class="s" role="note" style="margin:0 0 10px"><b>${lost.toLocaleString('en-GB')} Anki ${lost === 1 ? 'card has' : 'cards have'} lost ${lost === 1 ? 'its' : 'their'} words on this device.</b> Drop the deck file in again and they come back, with your dates.</p>` : ''}<ul class="akdecks" style="list-style:none;margin:0 0 10px;padding:0">${Object.keys(n).map(k => `<li class="row" style="justify-content:space-between;gap:8px;min-height:44px"><span>${esc(names.get(k) || 'Your Anki deck')} <span class="s m">${n[k].toLocaleString('en-GB')} ${n[k] === 1 ? 'card' : 'cards'}</span></span>${ui.akGo === k ? `<span class="row" style="gap:6px"><button class="btn sm" data-a="akgone" data-v="${esc(k)}">Remove its cards</button><button class="tlink s" data-a="akkeep">Keep</button></span>` : `<button class="tlink s" data-a="akask" data-v="${esc(k)}" aria-label="Remove ${esc(names.get(k) || 'your Anki deck')}">Remove</button>`}</li>`).join('')}</ul>`;
}
Object.assign(act, {
  akask: (v) => { ui.akGo = v; ui.ankiO = true; render(); const b = document.querySelector('[data-a="akgone"]'); if (b) b.focus({ preventScroll: true }); }, akkeep: () => { ui.akGo = ''; render(); },
  akgone: (v) => { const out = akMine().filter(c => c.dk === v), d = (db.ankiDecks || []).filter(x => x.id === v); ui.akGo = ''; if (!out.length) return render(); const S = new Set(out); db.cards = db.cards.filter(c => !S.has(c)); db.ankiDecks = (db.ankiDecks || []).filter(x => x.id !== v); save(); render(); undoToast(`${out.length.toLocaleString('en-GB')} Anki ${out.length === 1 ? 'card' : 'cards'} removed.`, () => { db.cards.push(...out); db.ankiDecks = [...db.ankiDecks, ...d]; }); }
});
