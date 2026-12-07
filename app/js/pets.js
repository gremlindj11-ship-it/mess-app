// Mess · pets.js · The study buddy: six pixel pets (Soft, 32×32), their emotes, the corner buddy that replaces the ?, and tucking away.
// Design: claude/pets-teardown.md section 8 and claude/pets-brief.md (Sofia, 6 Dec). Lines are personality only, never what an organ or
// drug does (that would be a clinical statement). No sad states: the moods are idle, hello, ask, cheer and sleep, and nothing else.

const PET_ORDER = ['lub', 'pip', 'vee', 'cap', 'patch', 'molar'];
const PET_MOODS = ['idle', 'hello', 'ask', 'cheer', 'sleep'];
// Personality blurbs for the pick (drafts until Sofia picks the jokes; non-clinical).
const PETS = {
  lub: { name: 'Lub', what: 'a heart', blurb: 'Emotionally available. Rhythmically reliable. A total catch.' },
  pip: { name: 'Pip', what: 'a red blood cell', blurb: 'Goes round in circles all day and calls it a career.' },
  vee: { name: 'Vee', what: 'a friendly virus', blurb: 'Highly contagious enthusiasm. Zero regrets.' },
  cap: { name: 'Cap', what: 'a capsule', blurb: 'Small, smooth, and somehow always at the bottom of your bag.' },
  patch: { name: 'Patch', what: 'a plaster', blurb: 'Fixes everything except your sleep schedule.' },
  molar: { name: 'Molar', what: 'a tooth', blurb: 'Deeply rooted. Quietly judging your snacks.' }
};
const petOn = () => !!(db.pet && db.pet.on && PETS[db.pet.kind]);
const petName = () => petOn() ? PETS[db.pet.kind].name : '';
const petStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!(db.pet && db.pet.still);

// ---------- the sprites, drawn once per pet and mood onto a small canvas and kept as an image
const petArt = (() => {
  const INK = '#0E1B33', WHITE = '#FFFFFF', BLUSH = '#FF8FB1', PINK = '#FF7FA3', GOLD = '#FFC93C', TONGUE = '#E4576F';
  const N = 32, M = 1.14, TOP = 12, W = N + 10, H = N + TOP + 3;
  const el = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const rrect = (x, y, cx, cy, hw, hh, r) => { const dx = Math.max(Math.abs(x - cx) - (hw - r), 0), dy = Math.max(Math.abs(y - cy) - (hh - r), 0); return dx * dx + dy * dy <= r * r; };
  // zone palettes: [base, shade, light, outline]
  const Z = { heart: ['#FF7FA3', '#E2557F', '#FFC2D3', '#B23A62'], cell: ['#FF6F6F', '#D94B55', '#FFB3AE', '#A3303D'], cellin: ['#E9555D', '#D94B55', '#FF8C8C', '#A3303D'], virus: ['#C3A8FF', '#9A7BE8', '#E7DCFF', '#6A4BB8'], knob: ['#FFB3D9', '#F08DB4', '#FFE0EF', '#6A4BB8'], cap: ['#8EC5FF', '#5E9EE6', '#CFE6FF', '#3A6FB5'], capw: ['#FFFFFF', '#DCE3EE', '#FFFFFF', '#7E8DAA'], plaster: ['#FFD0A8', '#EDA97A', '#FFE8D4', '#B5713F'], pad: ['#FFF1E3', '#F4D9BF', '#FFFFFF', '#B5713F'], tooth: ['#FFFFFF', '#DCE3EE', '#FFFFFF', '#7E8DAA'] };
  const SHAPE = {
    lub: { fz: 'heart', face: [-0.04, 0.3, 0.14], shape: (x, y) => { y -= 0.02; if (el(x, y, 0, -0.8, 0.1, 0.22)) return null; if (el(x, y, -0.42, -0.34, 0.44, 0.46) || el(x, y, 0.42, -0.34, 0.44, 0.46)) return 'heart'; if (y >= -0.1 && y <= 0.78 && Math.abs(x) <= (0.86 - y) * 0.84) return 'heart'; if (el(x, y, 0, 0.7, 0.2, 0.14)) return 'heart'; return null; } },
    pip: { fz: 'cell', feet: [0.36, 0.82], face: [-0.06, 0.3, 0.14], shape: (x, y) => !el(x, y, 0, 0.02, 0.86, 0.74) ? null : el(x, y, 0, 0.04, 0.5, 0.4) ? 'cellin' : 'cell' },
    vee: { fz: 'virus', face: [0.02, 0.26, 0.2], shape: (x, y) => { if (el(x, y, 0, 0.04, 0.58, 0.58)) return 'virus'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8, c = Math.cos(a), s = Math.sin(a); if (el(x, y, c * 0.8, s * 0.8 + 0.04, 0.14, 0.14)) return 'knob'; const t = x * c + (y - 0.04) * s, d = Math.abs(-x * s + (y - 0.04) * c); if (t > 0.5 && t < 0.72 && d < 0.05) return 'virus'; } return null; } },
    cap: { fz: 'capw', feet: [0.18, 0.9], face: [-0.12, 0.18, 0.04], shape: (x, y) => !rrect(x, y, 0, 0, 0.42, 0.84, 0.42) ? null : y < 0.14 ? 'cap' : 'capw' },
    patch: { fz: 'plaster', feet: [0.42, 0.58], face: [-0.04, 0.18, 0.12], shape: (x, y) => !rrect(x, y, 0, 0.02, 0.92, 0.44, 0.3) ? null : rrect(x, y, 0, 0.02, 0.36, 0.44, 0.08) ? 'pad' : 'plaster' },
    molar: { fz: 'tooth', face: [-0.22, 0.24, 0.06], shape: (x, y) => { if (rrect(x, y, 0, -0.3, 0.74, 0.5, 0.34) && !el(x, y, 0, -0.86, 0.16, 0.12)) return 'tooth'; if (rrect(x, y, -0.38, 0.4, 0.22, 0.48, 0.2) || rrect(x, y, 0.38, 0.4, 0.22, 0.48, 0.2)) return 'tooth'; if (y > 0 && y < 0.3 && Math.abs(x) < 0.5) return 'tooth'; return null; } }
  };
  const SHINE = { lub: [-0.5, -0.42], pip: [-0.5, -0.36], vee: [-0.3, -0.3], cap: [-0.2, -0.6], patch: [-0.7, -0.22], molar: [-0.5, -0.58] };
  const FACE = { idle: {}, hello: { bub: 'heart', mouth: 'open' }, ask: { bub: '?', eyes: 'up', mouth: 'flat' }, cheer: { eyes: 'happy', mouth: 'open', spark: 1 }, sleep: { eyes: 'closed', mouth: 'flat', zz: 1 } };
  const G = { '?': ['##.', '..#', '.#.', '...', '.#.'], heart: ['.#.#.', '#####', '#####', '.###.', '..#..'], z: ['####', '..#.', '.#..', '####'] };
  const toN = (v) => (v / M + 1) / 2 * N - 0.5;
  function raster(k, o) {
    const P = SHAPE[k], g = [];
    for (let y = 0; y < N; y++) { g[y] = []; for (let x = 0; x < N; x++) { const nx = ((x + 0.5) / N * 2 - 1) * M, ny = ((y + 0.5) / N * 2 - 1) * M; let z = P.shape(nx, ny); if (!z && P.feet) { const [fx, fy] = P.feet; if (el(nx, ny, -fx, fy, 0.12, 0.09) || el(nx, ny, fx, fy, 0.12, 0.09)) z = 'feet'; } g[y][x] = z; } }
    const f = (x, y) => y >= 0 && y < N && x >= 0 && x < N ? g[y][x] : null, out = [];
    for (let y = 0; y < N; y++) { out[y] = []; for (let x = 0; x < N; x++) { const z = g[y][x]; let c = null; if (z === 'feet') c = Z[P.fz][1]; else if (z) { const p = Z[z]; c = p[0]; if (!f(x + 1, y + 1) || !f(x, y + 1) || !f(x + 1, y + 2) || !f(x, y + 2)) c = p[1]; if (!f(x - 1, y - 1) && !f(x, y - 1) && y < N * 0.6) c = p[2]; } else { const nz = f(x + 1, y) || f(x - 1, y) || f(x, y + 1) || f(x, y - 1); if (nz) c = Z[nz === 'feet' ? P.fz : nz][3]; } out[y][x] = c; } }
    const put = (x, y, c) => { if (out[y] && x >= 0 && x < N && out[y][x] !== null) out[y][x] = c; };
    if (k === 'patch') { const cx = Math.round(N / 2 - 0.5), cy = Math.round(toN(0.02)); for (const [dx, dy] of [[-3, -4], [2, -4], [-3, 5], [2, 5]]) put(cx + dx, cy + dy, '#F0C29C'); }
    if (k === 'cap') { const sy = Math.round(toN(0.14)); for (let x = 1; x < N - 1; x++) if (g[sy][x] === 'capw' && g[sy][x - 1] && g[sy][x + 1]) out[sy][x] = '#3A6FB5'; }
    const sp = SHINE[k], hx = Math.round(toN(sp[0])), hy = Math.round(toN(sp[1])); put(hx, hy, WHITE); put(hx + 1, hy, WHITE);
    const [ey, edx, my] = P.face, ex1 = Math.round(toN(-edx)), ex2 = Math.round(toN(edx)) - 1, eY = Math.round(toN(ey)), mY = Math.round(toN(my)), eyes = o.eyes || '', mouth = o.mouth || '';
    for (const ex of [ex1, ex2]) {
      if (eyes === 'closed') { put(ex, eY + 1, INK); put(ex + 1, eY + 1, INK); put(ex - 1, eY, INK); }
      else if (eyes === 'happy') { put(ex - 1, eY + 1, INK); put(ex, eY, INK); put(ex + 1, eY, INK); put(ex + 2, eY + 1, INK); }
      else { const u = eyes === 'up' ? -1 : 0; put(ex, eY + u, INK); put(ex + 1, eY + u, INK); put(ex, eY + 1 + u, INK); put(ex + 1, eY + 1 + u, INK); }
    }
    put(ex1 - 2, eY + 3, BLUSH); put(ex1 - 1, eY + 3, BLUSH); put(ex2 + 2, eY + 3, BLUSH); put(ex2 + 3, eY + 3, BLUSH);
    const mx = Math.round((ex1 + ex2 + 1) / 2);
    if (mouth === 'flat') { put(mx - 1, mY + 1, INK); put(mx, mY + 1, INK); }
    else { put(mx - 2, mY, INK); put(mx - 1, mY + 1, INK); put(mx, mY + 1, INK); put(mx + 1, mY, INK); if (mouth === 'open') { put(mx - 1, mY, TONGUE); put(mx, mY, TONGUE); } }
    return out;
  }
  const glyph = (x, ox, oy, map, c) => map.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '#') { x.fillStyle = c; x.fillRect(ox + i, oy + j, 1, 1); } }));
  const cache = {};
  return (k, mood) => {
    const key = k + '|' + mood; if (cache[key]) return cache[key];
    const o = FACE[mood] || {}, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); if (!x) return '';
    const p = raster(k, o); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (p[j][i]) { x.fillStyle = p[j][i]; x.fillRect(i, j + TOP, 1, 1); }
    if (o.bub) { const bx = W - 12, by = 1, bw = 11, bh = 9; x.fillStyle = WHITE; x.fillRect(bx + 1, by + 1, bw - 2, bh - 2); x.fillStyle = INK; x.fillRect(bx + 1, by, bw - 2, 1); x.fillRect(bx + 1, by + bh - 1, bw - 2, 1); x.fillRect(bx, by + 1, 1, bh - 2); x.fillRect(bx + bw - 1, by + 1, 1, bh - 2); x.fillRect(bx + 1, by + bh, 2, 1); x.fillRect(bx, by + bh + 1, 1, 1); if (o.bub === 'heart') glyph(x, bx + 3, by + 2, G.heart, PINK); else glyph(x, bx + 4, by + 2, G[o.bub], INK); }
    if (o.spark) [[1, TOP + 4], [W - 4, TOP + 2], [0, TOP + 20], [W - 3, TOP + 18], [W - 12, 3]].forEach(([sx, sy], i) => { if (i % 2) return; x.fillStyle = GOLD; x.fillRect(sx + 1, sy, 1, 3); x.fillRect(sx, sy + 1, 3, 1); });
    if (o.zz) { glyph(x, W - 10, TOP - 3, G.z, '#6A7A99'); glyph(x, W - 5, TOP - 9, G.z, '#9AA7C0'); }
    return (cache[key] = cv.toDataURL());
  };
})();
// A pet picture. scale is a whole number (pixel art only scales cleanly that way); the picture is 42×47 at 1×.
// The pet is decoration: what it says is always in text beside it, so the image itself is hidden from screen readers.
function petImg(kind, mood, scale, cls) {
  if (!PETS[kind]) return ''; mood = PET_MOODS.includes(mood) ? mood : 'idle'; scale = Math.max(1, Math.round(scale || 1));
  const src = petArt(kind, mood); if (!src) return '';
  return `<img class="pet${cls ? ' ' + cls : ''}${petStill() ? ' still' : ''}" src="${src}" width="${42 * scale}" height="${47 * scale}" alt="" aria-hidden="true" data-pet="${kind}" data-mood="${mood}" draggable="false">`;
}

// ---------- tucking away: after a while with no input the corner buddy sinks so only its sleepy head shows, and stops moving.
// A tap, a key or a reminder brings it back. MESS_PET_IDLE (ms) is a test hook, like MESS_MAIL_WAIT.
let petIdleT = 0;
const petIdleMs = () => Number(window.MESS_PET_IDLE) || 120000;
function petWake() {
  clearTimeout(petIdleT); if (!petOn()) return;
  if (ui.petTucked && !ui.petAway) { ui.petTucked = false; petCorner(); }
  petIdleT = setTimeout(() => { if (!petOn() || ui.askOpen || ui.tour) return petWake(); ui.petTucked = true; petCorner(); }, petIdleMs());
}
// Redraw only the corner button's picture, so tucking never re-renders the page under the student.
function petCorner() { const b = document.querySelector('.ask.askpet'); if (!b) return; const tuck = ui.petTucked || ui.petAway; b.classList.toggle('tucked', !!tuck); const i = b.querySelector('img.pet'); if (i) { const m = tuck ? 'sleep' : 'idle'; if (i.dataset.mood !== m) i.outerHTML = petImg(db.pet.kind, m, 1); } }
if (typeof addEventListener === 'function') ['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { if (!ui.petAway) petWake(); }, { passive: true, capture: true }));

// ---------- picking and turning off (Me › Your buddy is a later job; these are the parts the first run and Me need now)
Object.assign(act, {
  petpick: (k) => { db.pet = Object.assign({}, db.pet || {}, { on: !!PETS[k], kind: PETS[k] ? k : (db.pet && db.pet.kind) || 'lub' }); save(); if (ui.page === 'Profile') toast(PETS[k] ? PETS[k].name + ' is your buddy now. Tap ' + PETS[k].name + ' in the corner any time.' : ''); render(); petWake(); },
  petoff: () => { db.pet = Object.assign({}, db.pet || {}, { on: false }); ui.petAway = false; ui.petTucked = false; save(); toast('Buddy turned off. The ? is back in the corner, and does the same things.'); render(); },
  pettuck: () => { ui.petAway = true; ui.askOpen = false; render(); toast(petName() + ' is tucked away. Tap the corner to bring them back.'); },
  petstill: () => { db.pet = Object.assign({}, db.pet || {}, { still: !(db.pet && db.pet.still) }); save(); render(); }
});

// Me › Your buddy, for now: who it is, swap it, hold still, or turn it off. (Colours, outfits and jobs are the pets job, later.)
function buddyRow() {
  const on = petOn(), k = on ? db.pet.kind : null;
  return `<section class="pfbuddy" aria-labelledby="buddyh" style="padding:18px 0;border-top:1px solid var(--line)"><h2 id="buddyh" style="margin:0 0 4px">Your buddy</h2><p class="s m" style="margin:0 0 10px">${on ? `${PETS[k].name}, ${PETS[k].what}, sits where the ? was. Tap it to find things, see the tour again, or get help with a page.` : 'No buddy. The ? in the corner does the same things.'}</p><div class="row sbpets" role="group" aria-label="Pick a buddy">${PET_ORDER.map(q => `<button class="sbpet sm" data-a="petpick" data-v="${q}" aria-pressed="${k === q}" aria-label="${PETS[q].name}, ${PETS[q].what}">${petImg(q, k === q ? 'hello' : 'idle', 1)}<b>${PETS[q].name}</b></button>`).join('')}</div>${on ? `<div class="row" style="margin-top:10px;gap:8px"><button class="btn sm" data-a="petstill" aria-pressed="${!!db.pet.still}">${db.pet.still ? 'Let it move' : 'Hold still'}</button><button class="btn sm" data-a="petoff">Turn off</button></div>` : ''}</section>`;
}
