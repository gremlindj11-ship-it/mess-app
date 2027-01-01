// Mess · remote.js · Your phone as the remote for flashcards (Sofia, 30 Dec 2026: "flashcards can i use my phone as remote idk and full screen?",
// "pill wehen first connect then reduce to symbol", "the qr popped u again for like 1 swcond"). The laptop's half; the phone's is remote.html.
// The laptop is in charge: it says which buttons there are, the phone draws them and says which was pressed, and the press runs the same action a
// click would. Every set of buttons has a number, and a press for an old number is dropped, so a late or repeated tap can never rate the wrong card.
// Nothing about the card crosses: button names, a counter, how far along, and this look's colours. worker/remote.js passes them on and keeps nothing.
// Fetched when "Use my phone" is pressed, or after a reload that had a phone (the code is kept for this tab only, and the QR stays away).
const RM_AT = 'mess-remote', RM = { code: '', ws: null, on: false, seen: false, at: 0, was: '', pad: null, tries: 0, ask: false, note: '', born: 0 };
const rmLive = () => !!RM.code, rmUrl = () => location.origin + location.pathname.replace(/\/app\/.*$/, '/app/') + 'remote#' + RM.code;
// What the phone should show now. Keys are ours and fixed; rmDo knows what each does.
function rmPad() {
  const r = ui.run, left = r ? runLeft() : [], cur = left[0], undo = !!(r && (r.undo || []).length), n = r ? r.done.length : 0;
  if (!r) return (db.cards || []).some(cardIsDue) ? { say: 'Your cards', main: ['start', 'Start'] } : { say: 'No cards waiting. Open some on the laptop.' };
  if (!cur) return { say: 'All done', undo, ...((db.cards || []).some(cardIsDue) ? { pad: [['shut', 'Finish'], ['more', 'More cards']] } : { main: ['shut', 'Finish'] }) };
  const say = `Card ${n + 1} of ${n + left.length}`;
  return ui.flip ? { say, undo, pad: [['1', 'Again'], ['2', 'Hard'], ['3', 'Good'], ['4', 'Easy']] } : { say, undo, main: ['flip', 'Show answer'] };
}
const RM_DO = { flip: () => act.cardflip(), 1: () => act.cardgrade('1'), 2: () => act.cardgrade('2'), 3: () => act.cardgrade('3'), 4: () => act.cardgrade('4'), undo: () => act.crundo(), more: () => act.crmore(), shut: () => act.crshut(), start: () => { const l = cardsOrder((db.cards || []).filter(cardIsDue)).slice(0, cardSet()).map(c => c.id); if (l.length) cardRun(l); } };
// This look's colours as plain #rrggbb. They were sent as written, so a mixed one or a missing one was dropped by the phone, and its button came out
// dark on dark ("cantt see on my phone type backgroynd too dark", 31 Dec 2026). A one-dot canvas turns any colour into numbers. The phone checks them too.
const rmLook = () => {
  const s = getComputedStyle(document.documentElement), c = document.createElement('canvas'), x = (c.width = c.height = 1, c.getContext('2d', { willReadFrequently: true })), i = document.createElement('i'); if (!x) return []; document.body.append(i);
  const paint = (k) => { i.style.color = ''; i.style.color = `var(${k})`; x.fillStyle = getComputedStyle(i).color; x.fillRect(0, 0, 1, 1); }, l = ['--surface', '--text', '--tint2', '--acc', '--on'].map(k => { if (!s.getPropertyValue(k).trim()) return ''; x.clearRect(0, 0, 1, 1); paint('--surface'); paint(k); return '#' + [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join(''); });
  i.remove(); return l;
};
const rmSend = (o) => { if (RM.ws && RM.ws.readyState === 1) RM.ws.send(JSON.stringify(o)); };
// Called after every draw of the cards. A new number only when something really changed, so a redraw doesn't undo a press in flight.
function rmTell(again) {
  if (!RM.code) return; const p = rmPad(), cur = ui.run && runLeft()[0], sig = JSON.stringify([p, cur && cur.id, ui.run && ui.run.done.length]);
  if (sig !== RM.was) { RM.was = sig; RM.at++; RM.born = performance.now(); RM.pad = p; } else if (!again) return;
  if (RM.on) rmSend({ t: 'pad', at: RM.at, look: rmLook(), ...RM.pad });
}
function rmPress(m) {
  if (m.at !== RM.at || !RM.pad || performance.now() - RM.born < 200) return rmTell(true); // for a card that has gone: show the phone where we are
  const ok = [RM.pad.main, ...(RM.pad.pad || []), RM.pad.undo ? ['undo'] : null].some(b => b && b[0] === m.k); if (!ok || !Object.hasOwn(RM_DO, m.k)) return rmTell(true);
  RM_DO[m.k](); if (ui.run && typeof crFocus === 'function') crFocus(); rmTell(true);
}
function rmOpen() {
  if (!RM.code || RM.ws && RM.ws.readyState < 2) return; let ws; try { ws = new WebSocket(location.origin.replace(/^http/, 'ws') + '/api/remote?as=laptop&c=' + RM.code); } catch (e) { return rmFail(); }
  RM.ws = ws; const mine = (f) => (e) => { if (RM.ws === ws) f(e); };
  ws.onmessage = mine((e) => { RM.heard = Date.now(); if (e.data === 'o') return; let m = null; try { m = JSON.parse(e.data); } catch (x) { } if (!m || typeof m !== 'object') return; RM.tries = 0; if (m.t === 'in') rmOn(true); else if (m.t === 'out') rmOn(false); else if (m.t === 'wait') { RM.up = true; rmDraw(); } else if (m.t === 'k' && typeof m.k === 'string') rmPress(m); });
  ws.onclose = mine((e) => { RM.ws = null; if (e.code === 4000 || e.code === 4001) return rmStop(e.code === 4000 ? 'The phone link was let go after half an hour.' : ''); if (RM.on) rmOn(false); if (++RM.tries > (RM.ask && !RM.up ? 1 : RM.seen ? 40 : 6)) return rmFail(); setTimeout(rmOpen, Math.min(15000, 500 * 2 ** RM.tries)); });
}
const rmFail = () => { const asked = RM.ask; rmStop(); if (asked) { RM.note = 'The link didn’t work this time. The keys still do: Space turns a card, 1 to 4 rate it.'; RM.ask = true; rmDraw(); } else if (RM.seen) toast('The phone link has gone. The keys still work.'); };
// A blip of a few seconds (a screen going off, the wifi changing) says nothing: both ends join up again by themselves.
const rmGone = () => RM.seen && !RM.on && Date.now() - (RM.off || 0) > 4000;
function rmOn(on) { const was = RM.on; RM.on = on; if (!on && was) { RM.off = Date.now(); setTimeout(rmDraw, 4100); return; } if (on) { try { localStorage.setItem('mess-remote-used', '1'); } catch (e) { } if (RM.ask) setTimeout(crFocus); RM.seen = true; RM.ask = false; RM.big = Date.now() + 2500; setTimeout(rmDraw, 2600); rmTell(true); } if (on !== was || on) rmDraw(); }
function rmStop(msg) { const w = RM.ws; RM.ws = null; if (w) try { w.close(1000); } catch (e) { } Object.assign(RM, { code: '', on: false, seen: false, was: '', pad: null, tries: 0, ask: false, note: '', up: false }); try { sessionStorage.removeItem(RM_AT); } catch (e) { } rmDraw(); if (msg) toast(msg); }
const RM_IC = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.8" width="10" height="18.4" rx="2.4"/><path d="M11 18h2"/></svg>';
// The sign in the top row: words for a moment on joining, then the symbol; words again, and staying, if the phone drops.
function rmSign() {
  if (!RM.seen) return crPhone().replace('rmload', 'rmask');
  const say = rmGone() ? 'Phone dropped off. Space turns, 1 to 4 rate' : RM.on && Date.now() < (RM.big || 0) ? 'Phone connected' : '', name = RM.on || RM.seen && !rmGone() ? 'Phone connected. Press for the link' : 'Phone dropped off. Press for the link';
  return `<button class="ib rmb${RM.on || RM.seen && !rmGone() ? ' on' : ''}${say ? ' big' : ''}" data-a="rmask" aria-label="${name}" title="${name}">${RM_IC}${say ? `<span role="status">${say}</span>` : ''}</button>`;
}
function rmBox() {
  if (!RM.ask) return ''; const x = `<button class="ib rmx" data-a="rmhide" aria-label="Close" title="Close">${'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'}</button>`;
  if (RM.note) return `<div class="rmbox" role="dialog" aria-label="Use my phone">${x}<p role="alert">${RM.note}</p><button class="btn pri" data-a="rmagain">Try again</button></div>`;
  if (RM.on) return `<div class="rmbox" role="dialog" aria-label="Phone connected">${x}<h2>Phone connected</h2><button class="btn" data-a="rmoff">Disconnect it</button></div>`;
  return `<div class="rmbox" role="dialog" aria-label="Use my phone">${x}<h2>Point your phone’s camera at this</h2><div class="rmqr" role="img" aria-label="A code for your phone’s camera">${RM.up ? qrSvg(rmUrl()) : ''}</div><p class="s m">Only button presses cross over, never your cards.</p></div>`;
}
function rmDraw() { const t = document.querySelector('.crtop .rmb'), m = document.querySelector('.crun'); if (t) t.outerHTML = rmSign(); if (!m) return; const old = m.querySelector('.rmbox'), h = rmBox(); if (old) old.remove(); if (h) { m.insertAdjacentHTML('beforeend', h); if (!old) m.querySelector('.rmx').focus({ preventScroll: true }); } }
const rmNew = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
Object.assign(act, {
  rmask: () => { RM.note = ''; RM.ask = !RM.ask; if (RM.ask && !RM.code) { RM.code = rmNew(); RM.up = false; try { sessionStorage.setItem(RM_AT, RM.code); } catch (e) { } if (crFull() && !document.fullscreenElement) act.crfull(); rmTell(); } if (RM.ask) rmOpen(); rmDraw(); if (!RM.ask) crFocus(); },
  rmhide: () => { RM.ask = false; if (!RM.on && !RM.seen) rmStop(); else rmDraw(); crFocus(); }, rmagain: () => { RM.ask = false; act.rmask(); }, rmoff: () => { rmStop(); crFocus(); }
});
// "Still there?" A line can look open and be dead after a sleep, so one that doesn't answer is dropped and made again.
function rmCheck() { const w = RM.ws; if (!w || w.readyState !== 1) return; const at = Date.now(); w.send('p'); setTimeout(() => { if (RM.ws === w && (RM.heard || 0) < at) { RM.ws = null; try { w.close(); } catch (e) { } if (RM.on) rmOn(false); rmOpen(); } }, 4000); }
setInterval(() => { if (document.visibilityState === 'visible') rmCheck(); }, 25000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { RM.tries = 0; rmOpen(); rmCheck(); } });
addEventListener('online', () => { RM.tries = 0; rmOpen(); rmCheck(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && RM.ask && ui.run) { e.preventDefault(); e.stopImmediatePropagation(); act.rmhide(); } }, true);
// After a reload in the same tab: the same code, quietly.
try { const c = sessionStorage.getItem(RM_AT); if (c && /^[\w-]{22}$/.test(c)) { RM.code = c; rmTell(); rmOpen(); } } catch (e) { }

// ---------- the QR code: one size (version 4, 33 by 33, medium correction), which holds a 62-letter address. Mess's is 55.
function qrMake(text) {
  const d = [...new TextEncoder().encode(text)], N = 33; if (d.length > 62) return null; const bits = []; const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >> i & 1); };
  put(4, 4); put(d.length, 8); d.forEach(b => put(b, 8)); put(0, Math.min(4, 512 - bits.length)); while (bits.length % 8) bits.push(0); const w = []; for (let i = 0; i < bits.length; i += 8) w.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 0xEC; w.length < 64; p ^= 0xEC ^ 0x11) w.push(p);
  const EX = [], LG = []; for (let i = 0, x = 1; i < 255; i++) { EX[i] = x; LG[x] = i; x = x << 1 ^ (x & 128 ? 285 : 0); } const mul = (a, b) => a && b ? EX[(LG[a] + LG[b]) % 255] : 0;
  let g = [1]; for (let i = 0; i < 18; i++) { const n = [...g, 0]; g.forEach((c, j) => { n[j + 1] ^= mul(c, EX[i]); }); g = n; }
  const ecc = (b) => { const r = [...b, ...Array(18).fill(0)]; for (let i = 0; i < b.length; i++) { const f = r[i]; if (f) g.forEach((c, j) => { r[i + j] ^= mul(c, f); }); } return r.slice(b.length); };
  const A = w.slice(0, 32), B = w.slice(32), Ea = ecc(A), Eb = ecc(B), all = []; for (let i = 0; i < 32; i++) all.push(A[i], B[i]); for (let i = 0; i < 18; i++) all.push(Ea[i], Eb[i]);
  const M = Array.from({ length: N }, () => Array(N).fill(null)), set = (y, x, v) => { if (y >= 0 && x >= 0 && y < N && x < N) M[y][x] = v ? 1 : 0; };
  for (const [cy, cx] of [[3, 3], [3, N - 4], [N - 4, 3]]) for (let y = -4; y < 5; y++) for (let x = -4; x < 5; x++) { const r = Math.max(Math.abs(x), Math.abs(y)); set(cy + y, cx + x, r !== 2 && r !== 4); }
  for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) set(26 + y, 26 + x, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  for (let i = 8; i < N - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  const F = 0b101010000010010, f = (i) => F >> i & 1; for (let i = 0; i < 15; i++) { set(i < 6 ? i : i < 8 ? i + 1 : N - 15 + i, 8, f(i)); set(8, i < 8 ? N - 1 - i : i < 9 ? 7 : 14 - i, f(i)); } set(N - 8, 8, 1); // medium, mask 0
  let k = 0; for (let x = N - 1, up = true; x > 0; x -= 2, up = !up) { if (x === 6) x--; for (let i = 0; i < N; i++) { const y = up ? N - 1 - i : i; for (const c of [x, x - 1]) if (M[y][c] === null) { const b = k < all.length * 8 ? all[k >> 3] >> 7 - k % 8 & 1 : 0; k++; M[y][c] = b ^ ((y + c) % 2 === 0 ? 1 : 0); } } }
  return M;
}
function qrSvg(text) { const M = qrMake(text); if (!M) return ''; let p = ''; M.forEach((r, y) => r.forEach((v, x) => { if (v) p += `M${x + 4} ${y + 4}h1v1h-1z`; })); return `<svg viewBox="0 0 41 41" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff" d="M0 0h41v41H0z"/><path fill="#000" d="${p}"/></svg>`; }
