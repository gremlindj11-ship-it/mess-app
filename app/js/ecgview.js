// Mess · ecgview.js · The ECG, full size (loaded by qdata.js on the first tap). Two fingers or the wheel zoom, one finger moves it,
// a tap zooms in there and out again, and every one of those is also a button or a key. On an upright phone it opens turned on its side
// so it fills the screen: hold the phone sideways. It sits outside #app, so a redraw never closes it.
let ECGV = null;
const ECG_IC = { out: SV('<path d="M5 12h14"/>'), turn: SV('<path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6"/>') };
function ecgView(at) {
  if (ECGV) ecgShut(); const box = document.createElement('div'); box.className = 'ecgv'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', '12-lead ECG, full size');
  box.innerHTML = `<div class="ecgs" tabindex="0" role="group" aria-label="The ECG. Plus and minus zoom, arrows move it."><img src="assets/${esc(at.file)}" alt="${esc(at.alt)}" draggable="false"></div><div class="ecgb"><small>${qxCredit(at.credit)}</small><button data-e="out" aria-label="Zoom out" title="Zoom out">${ECG_IC.out}</button><button data-e="in" aria-label="Zoom in" title="Zoom in">${PLUS}</button><button data-e="turn" aria-label="Turn the ECG" title="Turn">${ECG_IC.turn}</button><button data-e="shut" aria-label="Close" title="Close">${CROSS}</button></div>`;
  document.body.append(box); const st = box.querySelector('.ecgs'), im = box.querySelector('img'), v = ECGV = { box, from: at.from, s: 1, x: 0, y: 0, turned: null, pts: new Map(), last: null, moved: 0 };
  const dims = () => { const W = im.naturalWidth || 2112, H = im.naturalHeight || 880, w = st.clientWidth, h = st.clientHeight, side = v.turned === null ? h > w * 1.2 : v.turned; return { W, H, w, h, side, b: side ? Math.min(w / H, h / W) : Math.min(w / W, h / H) }; };
  const draw = () => {
    const d = dims(), hx = (d.side ? d.H : d.W) * d.b * v.s / 2, hy = (d.side ? d.W : d.H) * d.b * v.s / 2, mx = Math.max(0, hx - d.w / 2), my = Math.max(0, hy - d.h / 2);
    v.x = Math.max(-mx, Math.min(mx, v.x)); v.y = Math.max(-my, Math.min(my, v.y)); im.style.width = d.W + 'px'; im.style.transform = `translate(-50%,-50%) translate(${v.x}px,${v.y}px) rotate(${d.side ? 90 : 0}deg) scale(${d.b * v.s})`;
    box.querySelector('[data-e="out"]').disabled = v.s <= 1; box.querySelector('[data-e="in"]').disabled = v.s >= 6;
  };
  // Zoom about a point (from the middle of the stage), so what is under the finger stays there.
  const zoom = (to, px = 0, py = 0) => { const s = Math.max(1, Math.min(6, to)), k = s / v.s; v.x = px - (px - v.x) * k; v.y = py - (py - v.y) * k; v.s = s; draw(); };
  const mid = (e) => { const r = st.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
  const grip = () => { const p = [...v.pts.values()]; return p.length < 2 ? { x: p[0][0], y: p[0][1], d: 0 } : { x: (p[0][0] + p[1][0]) / 2, y: (p[0][1] + p[1][1]) / 2, d: Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) }; };
  st.addEventListener('pointerdown', (e) => { if (e.button) return; if (!v.pts.size) v.moved = 0; v.pts.set(e.pointerId, mid(e)); if (v.pts.size > 1) v.moved = 99; v.last = grip(); try { st.setPointerCapture(e.pointerId); } catch (x) { } });
  st.addEventListener('pointermove', (e) => { if (!v.pts.has(e.pointerId)) return; v.pts.set(e.pointerId, mid(e)); const g = grip(), o = v.last; v.moved += Math.hypot(g.x - o.x, g.y - o.y); v.x += g.x - o.x; v.y += g.y - o.y; if (g.d && o.d) zoom(v.s * g.d / o.d, g.x, g.y); else draw(); v.last = g; });
  const up = (e) => { if (!v.pts.delete(e.pointerId)) return; if (v.pts.size) { v.last = grip(); return; } if (e.type === 'pointerup' && v.moved < 8) { const [x, y] = mid(e); if (v.s > 1) zoom(1); else zoom(2.5, x, y); } };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  st.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = mid(e); zoom(v.s * Math.exp(-e.deltaY / 400), x, y); }, { passive: false });
  const go = { in: () => zoom(v.s * 1.5), out: () => zoom(v.s / 1.5), turn: () => { v.turned = !dims().side; v.s = 1; v.x = v.y = 0; draw(); }, shut: ecgShut };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-e]'); if (b) go[b.dataset.e](); });
  v.key = (e) => {
    const move = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
    if (e.key === 'Tab') { const l = [st, ...box.querySelectorAll('a,button:not(:disabled)')], i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1 || i < 0) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } e.stopImmediatePropagation(); return; }
    if (e.key === 'Escape') ecgShut(); else if (e.key === '+' || e.key === '=') go.in(); else if (e.key === '-') go.out(); else if (move) { v.x += move[0]; v.y += move[1]; draw(); } else { if (e.key !== 'Enter' && e.key !== ' ') e.stopImmediatePropagation(); return; }
    e.preventDefault(); e.stopImmediatePropagation(); // so a key never answers the question underneath
  };
  document.addEventListener('keydown', v.key, true); v.size = draw; addEventListener('resize', draw); v.pop = () => ecgShut(true); history.pushState({ ecg: 1 }, ''); addEventListener('popstate', v.pop);
  if (!im.complete) im.onload = draw; draw(); st.focus({ preventScroll: true });
}
function ecgShut(gone) {
  const v = ECGV; if (!v) return; ECGV = null; document.removeEventListener('keydown', v.key, true); removeEventListener('resize', v.size); removeEventListener('popstate', v.pop); v.box.remove();
  // Closing takes back the step it added to the history, and that redraws the page, so the focus goes back after it.
  const y = scrollY, back = () => { const b = v.from.isConnected ? v.from : document.querySelector('[data-a="ecgopen"]'); if (b) b.focus({ preventScroll: true }); if (Math.abs(scrollY - y) > 2) scrollTo(0, y); };
  if (gone === true) setTimeout(back, 0); else if (history.state && history.state.ecg) { addEventListener('popstate', () => setTimeout(back, 0), { once: true }); history.back(); } else back();
}
