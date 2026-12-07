// Mess · pets.js · The study buddy: six pixel pets (Soft, 32×32), their emotes, the corner buddy that replaces the ?, and tucking away.
// Design: claude/pets-teardown.md section 8 and claude/pets-brief.md (Sofia, 6 Dec). Lines are personality only, never what an organ or
// drug does (that would be a clinical statement). No sad states: the moods are idle, hello, ask, cheer and sleep, and nothing else.

const PET_ORDER = ['lub', 'zip', 'vee', 'nox', 'mito', 'pip']; // 7 Dec, pets teardown 8.19/8.20: three starters; Nox, Mito and Rollo are found later and show only as grey ? shapes in Me
const PET_FIRST = 3; // the starters. Finding the other three comes with the pets extras; until then only starters can be picked.
const petMine = () => PET_ORDER.slice(0, PET_FIRST);
const PET_MOODS = ['idle', 'hello', 'ask', 'cheer', 'sleep'];
// Personality only (pets brief round 5): never what an organ or cell does, which would be a clinical statement.
const PETS = {
  lub: { name: 'Lub', what: 'a heart', blurb: 'Sweet. Cheers you on, always.' },
  pip: { name: 'Rollo', what: 'a red blood cell', blurb: 'Daredevil. Zero brakes.' },
  nox: { name: 'Nox', what: 'a sleepy night owl', blurb: 'Moody. Up all night. Judges you, kindly.' },
  vee: { name: 'Vee', what: 'a friendly virus', blurb: 'Cheeky. Good vibes only.' },
  mito: { name: 'Mito', what: 'a mitochondrion', blurb: 'Hype. Every set is a workout.' },
  zip: { name: 'Zip', what: 'a neuron', blurb: 'Fast. Cocky. Thoughts go zip.' }
};
// Each pet's card and voice (pets teardown 8.17 to 8.20; onboarding brief v10). Personality only, never facts. Tone: adult med students.
const PET_CARD = {
  lub: { likes: 'You. Finished sets. Long walks around the body.', dislikes: 'Being called "just a pump".' },
  zip: { likes: 'Speed rounds. Snacks. Doing three things at once.', dislikes: 'Loading bars. Waiting. Waiting is the worst.' },
  vee: { likes: 'Going viral. Group chats.', dislikes: 'Hand gel.' },
  nox: { likes: '2am. Silence. Your company (don’t tell anyone).', dislikes: 'Mornings. Small talk. Mornings again.' },
  mito: { likes: 'Reps. More reps.', dislikes: 'Skipping warm-ups.' },
  pip: { likes: 'Downhills. Tight corners.', dislikes: 'Traffic jams.' }
};
// The light colour of each pet, for the iris and the screen behind its first words.
const PET_TINT = { lub: '#FFC2D3', zip: '#FFF0B0', vee: '#E7DCFF', nox: '#E4E0F7', mito: '#FFD2B0', pip: '#FF8A8A' };
const PET_VOICE = {
  lub: { hello: 'Hi! You make my heart skip a beat. In a healthy way.', intro: "I'll keep this brief. Unlike your last lecture.", picks: 'Lovely to meet you, {name}. Three quick ones so Mess fits you. No wrong answers. Genuinely.', offer: "Want me to show you around, {name}? Six stops. I'd hold your hand, but I don't have hands.", extra: "Last bit, {name}: a few extras. None are needed. I'm just happy you're here.", skip: 'Fine by me. Tap me any time if you get lost.' },
  zip: { hello: 'Zip! Hi! Hello! Hi! Sorry, signals crossed.', intro: "Let's do this fast. I've already done it twice in my head.", picks: '{name}. Great. Three quick ones. Go, go, go.', offer: 'Tour, {name}? Six stops. I can do it in four. Try to keep up.', extra: 'Extras. All optional. Now, later, never. Your call. Fast call, ideally.', skip: 'Fine by me. Tap me any time if you get lost.' },
  vee: { hello: 'Heh. Vee. Relax, I’m only contagious with good vibes.', intro: "Don't worry. The only thing I spread is motivation.", picks: "{name}. Nice. Three quick ones, then I'll stop being nosy. Probably.", offer: 'Fancy a tour, {name}? Six stops. Highly contagious knowledge ahead.', extra: 'Extras, {name}. All optional. No pressure. A bit of peer pressure.', skip: 'Fine by me. Tap me any time if you get lost.' }
};
// The pet's card: who it is, likes and dislikes, in the same words as the pets page.
const petCard = (k) => PETS[k] ? `<b>${PETS[k].name}, ${PETS[k].what}.</b> ${esc(PETS[k].blurb)}${PET_CARD[k] ? `<span class="pcl">Likes: ${esc(PET_CARD[k].likes)}</span><span class="pcl">Dislikes: ${esc(PET_CARD[k].dislikes)}</span>` : ''}` : '';
const petOn = () => !!(db.pet && db.pet.on && petMine().includes(db.pet.kind)); // a saved buddy that left the roster, or one not found yet, is off until picked again
const petName = () => petOn() ? PETS[db.pet.kind].name : '';
const petStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!(db.pet && db.pet.still);

// ---------- the sprites, drawn once per pet and mood onto a small canvas and kept as an image
const petArt = (() => {
  const INK = '#0E1B33', WHITE = '#FFFFFF', BLUSH = '#FF8FB1', PINK = '#FF7FA3', GOLD = '#FFC93C', TONGUE = '#E4576F', LID = '#6E6A9E';
  const N = 32, M = 1.14, TOP = 12, W = N + 10, H = N + TOP + 3;
  const el = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const rrect = (x, y, cx, cy, hw, hh, r) => { const dx = Math.max(Math.abs(x - cx) - (hw - r), 0), dy = Math.max(Math.abs(y - cy) - (hh - r), 0); return dx * dx + dy * dy <= r * r; };
  const tri = (x, y, a, b, c) => { const s = (p, q, r) => (p[0] - r[0]) * (q[1] - r[1]) - (q[0] - r[0]) * (p[1] - r[1]); const P = [x, y], d1 = s(P, a, b), d2 = s(P, b, c), d3 = s(P, c, a); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); };
  // zone palettes: [base, shade, light, outline]
  const Z = { heart: ['#FF7FA3', '#E2557F', '#FFC2D3', '#B23A62'], cell: ['#E8454F', '#C22E3B', '#FF8A8A', '#8E1F2C'], cellin: ['#C93A46', '#B02A36', '#E8656C', '#8E1F2C'], virus: ['#C3A8FF', '#9A7BE8', '#E7DCFF', '#6A4BB8'], knob: ['#FFB3D9', '#F08DB4', '#FFE0EF', '#6A4BB8'], owl: ['#4E4C82', '#3B3970', '#6E6CA6', '#1E1D40'], owlf: ['#ECE8F8', '#D3CDEB', '#FFFFFF', '#1E1D40'], owlb: ['#8E89C2', '#7570AB', '#AFAADA', '#1E1D40'], mito: ['#FFA46B', '#E9804A', '#FFD2B0', '#B5582A'], neuron: ['#FFD65C', '#EDB43A', '#FFF0B0', '#B07E1A'], };
  const DEND = [-165, -125, -90, -55, -15].map(d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)]);
  // Each pet has its own face (pets brief round 5): eye dot|shiny|round|half|heavy, mouth smile|cat|grin|wide|smirk|beak, brow flat|fierce.
  const SHAPE = {
    lub: { fz: 'heart', face: [-0.04, 0.3, 0.14], eye: 'shiny', mouth: 'smile', shape: (x, y) => { y -= 0.02; if (el(x, y, 0, -0.8, 0.1, 0.22)) return null; if (el(x, y, -0.42, -0.34, 0.44, 0.46) || el(x, y, 0.42, -0.34, 0.44, 0.46)) return 'heart'; if (y >= -0.1 && y <= 0.78 && Math.abs(x) <= (0.86 - y) * 0.84) return 'heart'; if (el(x, y, 0, 0.7, 0.2, 0.14)) return 'heart'; return null; } },
    pip: { fz: 'cell', feet: [0.36, 0.82], face: [-0.06, 0.3, 0.14], eye: 'round', mouth: 'smile', shape: (x, y) => !el(x, y, 0, 0.02, 0.86, 0.74) ? null : el(x, y, 0, 0.04, 0.5, 0.4) ? 'cellin' : 'cell' },
    vee: { fz: 'virus', face: [0.02, 0.26, 0.2], eye: 'dot', mouth: 'cat', shape: (x, y) => { if (el(x, y, 0, 0.04, 0.58, 0.58)) return 'virus'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8, c = Math.cos(a), s = Math.sin(a); if (el(x, y, c * 0.8, s * 0.8 + 0.04, 0.14, 0.14)) return 'knob'; const t = x * c + (y - 0.04) * s, d = Math.abs(-x * s + (y - 0.04) * c); if (t > 0.5 && t < 0.72 && d < 0.05) return 'virus'; } return null; } },
    mito: { fz: 'mito', feet: [0.3, 0.72], face: [0.02, 0.24, 0.22], eye: 'round', mouth: 'wide', brow: 'fierce', shape: (x, y) => { if (el(x, y, 0, 0.05, 0.86, 0.62)) return 'mito'; if (el(x, y, -0.9, -0.3, 0.13, 0.2) || el(x, y, 0.9, -0.3, 0.13, 0.2)) return 'mito'; return null; } },
    zip: { fz: 'neuron', feet: [0.24, 0.8], face: [0.2, 0.2, 0.42], eye: 'shiny', mouth: 'smile', shape: (x, y) => { if (el(x, y, 0, 0.28, 0.54, 0.5)) return 'neuron'; for (const [c, s] of DEND) { if (el(x, y, c * 0.9, s * 0.9 + 0.28, 0.13, 0.13)) return 'neuron'; const t = x * c + (y - 0.28) * s, d = Math.abs(-x * s + (y - 0.28) * c); if (t > 0.4 && t < 0.9 && d < 0.06) return 'neuron'; } return null; } },
    nox: { fz: 'owl', feet: [0.24, 0.9], face: [-0.06, 0.3, 0.12], eye: 'heavy', lid: '#B9B2DB', mouth: 'beak', noBlush: 1, shape: (x, y) => { for (const sg of [-1, 1]) if (tri(x * sg, y, [0.2, -0.52], [0.62, -0.4], [0.62, -0.95])) return 'owl'; if (!el(x, y, 0, 0.1, 0.74, 0.8)) return null; if (el(x, y, -0.3, -0.06, 0.3, 0.28) || el(x, y, 0.3, -0.06, 0.3, 0.28)) return 'owlf'; if (el(x, y, 0, 0.5, 0.4, 0.34)) return 'owlb'; return 'owl'; } }
  };
  const SHINE = { lub: [-0.5, -0.42], pip: [-0.5, -0.36], vee: [-0.3, -0.3], mito: [-0.5, -0.3], zip: [-0.25, 0.02], nox: [-0.45, 0.3] };
  const FACE = { idle: {}, hello: { bub: 'heart', mouth: 'open' }, ask: { bub: '?', eyes: 'up', mouth: 'flat' }, cheer: { eyes: 'happy', mouth: 'open', spark: 1 }, sleep: { eyes: 'closed', mouth: 'flat', zz: 1 } };
  const G = { '?': ['##.', '..#', '.#.', '...', '.#.'], heart: ['.#.#.', '#####', '#####', '.###.', '..#..'], z: ['####', '..#.', '.#..', '####'] };
  const toN = (v) => (v / M + 1) / 2 * N - 0.5;
  function raster(k, o) {
    const P = SHAPE[k], g = [];
    for (let y = 0; y < N; y++) { g[y] = []; for (let x = 0; x < N; x++) { const nx = ((x + 0.5) / N * 2 - 1) * M, ny = ((y + 0.5) / N * 2 - 1) * M; let z = P.shape(nx, ny); if (!z && P.feet) { const [fx, fy] = P.feet; if (el(nx, ny, -fx, fy, 0.12, 0.09) || el(nx, ny, fx, fy, 0.12, 0.09)) z = 'feet'; } g[y][x] = z; } }
    const f = (x, y) => y >= 0 && y < N && x >= 0 && x < N ? g[y][x] : null, out = [];
    for (let y = 0; y < N; y++) { out[y] = []; for (let x = 0; x < N; x++) { const z = g[y][x]; let c = null; if (z === 'feet') c = Z[P.fz][1]; else if (z) { const p = Z[z]; c = p[0]; if (!f(x + 1, y + 1) || !f(x, y + 1) || !f(x + 1, y + 2) || !f(x, y + 2)) c = p[1]; if (!f(x - 1, y - 1) && !f(x, y - 1) && y < N * 0.6) c = p[2]; } else { const nz = f(x + 1, y) || f(x - 1, y) || f(x, y + 1) || f(x, y - 1); if (nz) c = Z[nz === 'feet' ? P.fz : nz][3]; } out[y][x] = c; } }
    const put = (x, y, c) => { if (out[y] && x >= 0 && x < N && out[y][x] !== null) out[y][x] = c; };
    if (k === 'mito') { const ry = Math.round(toN(0.5)), a = Math.round(toN(-0.5)), b = Math.round(toN(0.5)); for (let x = a; x <= b; x++) { const yy = ry + ((x >> 1) % 2); if (out[yy][x] === Z.mito[0]) out[yy][x] = Z.mito[1]; } }
    const sp = SHINE[k], hx = Math.round(toN(sp[0])), hy = Math.round(toN(sp[1])); put(hx, hy, WHITE); put(hx + 1, hy, WHITE);
    const [ey, edx, my] = P.face, ex1 = Math.round(toN(-edx)), ex2 = Math.round(toN(edx)) - 1, eY = Math.round(toN(ey)), mY = Math.round(toN(my)), eyes = o.eyes || '', mouth = o.mouth || P.mouth || 'smile';
    for (const [ex, sd] of [[ex1, -1], [ex2, 1]]) {
      if (eyes === 'closed') { put(ex, eY + 1, INK); put(ex + 1, eY + 1, INK); put(sd < 0 ? ex - 1 : ex + 2, eY, INK); }
      else if (eyes === 'happy') { put(ex - 1, eY + 1, INK); put(ex, eY, INK); put(ex + 1, eY, INK); put(ex + 2, eY + 1, INK); }
      else { const u = eyes === 'up' ? -1 : 0, st = P.eye || 'dot';
        if (st === 'half' && eyes !== 'up') { put(ex, eY + u, LID); put(ex + 1, eY + u, LID); put(sd < 0 ? ex - 1 : ex + 2, eY + u, LID); put(ex, eY + 1 + u, INK); put(ex + 1, eY + 1 + u, INK); }
        else if (st === 'heavy') { const c0 = sd < 0 ? ex - 1 : ex; for (let i = 0; i < 3; i++) { put(c0 + i, eY - 1 + u, P.lid || LID); put(c0 + i, eY + u, INK); put(c0 + i, eY + 1 + u, INK); } put(sd < 0 ? c0 + 2 : c0, eY + u, WHITE); }
        else if (st === 'shiny') { for (let j = -1; j <= 1; j++) { put(ex, eY + j + u, INK); put(ex + 1, eY + j + u, INK); } put(ex, eY - 1 + u, WHITE); }
        else if (st === 'round') { const c0 = sd < 0 ? ex - 1 : ex; for (let j = -1; j <= 1; j++) for (let i = 0; i < 3; i++) put(c0 + i, eY + j + u, INK); put(c0, eY - 1 + u, WHITE); }
        else { put(ex, eY + u, INK); put(ex + 1, eY + u, INK); put(ex, eY + 1 + u, INK); put(ex + 1, eY + 1 + u, INK); } }
    }
    if (P.brow && eyes !== 'closed' && eyes !== 'happy') { const top = (P.eye === 'round' || P.eye === 'shiny') ? eY - 3 : eY - 2; if (P.brow === 'flat') { for (const ex of [ex1, ex2]) { put(ex, top, INK); put(ex + 1, top, INK); } } else { put(ex1 - 1, top - 1, INK); put(ex1, top - 1, INK); put(ex1 + 1, top, INK); put(ex2 + 2, top - 1, INK); put(ex2 + 1, top - 1, INK); put(ex2, top, INK); } }
    if (!P.noBlush) { put(ex1 - 2, eY + 3, BLUSH); put(ex1 - 1, eY + 3, BLUSH); put(ex2 + 2, eY + 3, BLUSH); put(ex2 + 3, eY + 3, BLUSH); }
    const mx = Math.round((ex1 + ex2 + 1) / 2);
    if (mouth === 'flat') { put(mx - 1, mY + 1, INK); put(mx, mY + 1, INK); }
    else if (mouth === 'beak') { put(mx - 1, mY, '#FFB347'); put(mx, mY, '#FFB347'); put(mx - 1, mY + 1, '#E58A1F'); put(mx, mY + 1, '#E58A1F'); }
    else if (mouth === 'smirk') { put(mx - 1, mY + 1, INK); put(mx, mY + 1, INK); put(mx + 1, mY, INK); }
    else if (mouth === 'cat') { put(mx - 3, mY, INK); put(mx - 2, mY + 1, INK); put(mx - 1, mY, INK); put(mx, mY, INK); put(mx + 1, mY + 1, INK); put(mx + 2, mY, INK); put(mx + 1, mY + 2, WHITE); }
    else if (mouth === 'grin') { put(mx - 3, mY, INK); put(mx - 2, mY + 1, INK); put(mx - 1, mY + 1, INK); put(mx, mY + 1, INK); put(mx + 1, mY + 1, INK); put(mx + 2, mY, INK); }
    else if (mouth === 'wide') { for (let i = -2; i <= 1; i++) put(mx + i, mY, INK); put(mx - 2, mY + 1, INK); put(mx + 1, mY + 1, INK); put(mx - 1, mY + 1, '#8C2A3A'); put(mx, mY + 1, '#8C2A3A'); put(mx - 1, mY + 2, TONGUE); put(mx, mY + 2, TONGUE); put(mx - 2, mY + 2, INK); put(mx + 1, mY + 2, INK); put(mx - 1, mY + 3, INK); put(mx, mY + 3, INK); }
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
  petpick: (k) => { if (!petMine().includes(k)) return; db.pet = Object.assign({}, db.pet || {}, { on: true, kind: k }); save(); if (ui.page === 'Profile') toast(PETS[k] ? PETS[k].name + ' is your buddy now. Tap ' + PETS[k].name + ' in the corner any time.' : ''); render(); petWake(); },
  petoff: () => { db.pet = Object.assign({}, db.pet || {}, { on: false }); ui.petAway = false; ui.petTucked = false; save(); toast('Buddy turned off. The ? is back in the corner, and does the same things.'); render(); },
  pettuck: () => { ui.petAway = true; ui.askOpen = false; render(); toast(petName() + ' is tucked away. Tap the corner to bring them back.'); },
  petstill: () => { db.pet = Object.assign({}, db.pet || {}, { still: !(db.pet && db.pet.still) }); save(); render(); }
});

// Me › Your buddy, for now: who it is, swap it, hold still, or turn it off. (Colours, outfits and jobs are the pets job, later.)
function buddyRow() {
  const on = petOn(), k = on ? db.pet.kind : null;
  return `<section class="pfbuddy" aria-labelledby="buddyh" style="padding:18px 0;border-top:1px solid var(--line)"><h2 id="buddyh" style="margin:0 0 4px">Your buddy</h2><p class="s m" style="margin:0 0 10px">${on ? `${PETS[k].name}, ${PETS[k].what}, sits where the ? was. Tap it to find things, see the tour again, or get help with a page.` : 'No buddy. The ? in the corner does the same things.'}</p><div class="row sbpets" role="group" aria-label="Pick a buddy">${petMine().map(q => `<button class="sbpet sm" data-a="petpick" data-v="${q}" aria-pressed="${k === q}" aria-label="${PETS[q].name}, ${PETS[q].what}">${petImg(q, k === q ? 'hello' : 'idle', 1)}<b>${PETS[q].name}</b></button>`).join('')}${PET_ORDER.slice(PET_FIRST).map(q => `<span class="sbpet sm sbq3" aria-hidden="true">${petImg(q, 'idle', 1, 'shadow')}<b>?</b></span>`).join('')}</div>${on ? `<div class="row" style="margin-top:10px;gap:8px"><button class="btn sm" data-a="petstill" aria-pressed="${!!db.pet.still}">${db.pet.still ? 'Let it move' : 'Hold still'}</button><button class="btn sm" data-a="petoff">Turn off</button></div>` : ''}</section>`;
}
