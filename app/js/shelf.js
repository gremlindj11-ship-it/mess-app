// Mess · shelf.js · Learn's conditions as a shelf of subjects: one small pixel drawing each that colours in from the bottom as the student reads
// (Sofia, 29 Dec 2026, on the mock: "yes build it but also option for list in settings?"). Real reading only: a story read to its end counts whole
// (db.storyRead), one part way counts the steps before the one they are on (db.storyAt). Drawings or List is db.learnView, in Make it yours.
// It lays out the usual page's own groups and rows (topics.js, curricula.js), called by phonerest.js and home/lpages.js; until it is loaded they draw
// the page as before. The exam map's areas have drawings too (SHF_AS; until 30 Dec it was always the list, so Drawings did nothing with UKMLA picked). The drawings are decoration and a way
// round, never a clinical claim: hidden from screen readers, and the button says the name, what is read and what is due. Tests: tests/shelf.test.js.
const SHF_PX = { // # a pixel that fills, o a dark line, . nothing; the outline and the shading are worked out
  'Cardiovascular': '..###....###/.#####..#####/##############/##############/#####o########/####o#o####o##/ooooo##o##oooo/.#######oo###/..######o###/...########/....######/.....####/......##',
  'Respiratory': '......##/......##/......##/...##.##.##/..####oo####/.####o##o####/.####.##.####/#####....#####/###o#....#o###/##o##....##o##/#####....#####/####......####/###........###',
  'Neurosciences': '.....#####/...####o####/..##o##o##o##/.###o##o##o###/.#o###o####o##/###oo##oo#####/##o#####o##oo#/####oo####o###/.#######oo###/..####o#####/....##oo####/.......####/........##/........##',
  'Renal and urology': '.###......###/#####....#####/#####....#####/####......####/###...##...###/####.####.####/#####.##.#####/.###..##..###/......##/......##/....######/...########/...########/....######',
  'Gastrointestinal (GI)': '...##/...##/...##...###/...##.#######/...###########/...######o####/....####o#####/....##########/....##########/...##########/##.##########/############/.##########/..#######',
  'Musculoskeletal': '..###....###/.#####..#####/.############/..##########/....######/.....####/.....####/.....####/....######/..##########/.############/.#####..#####/..###....###',
  'Ophthalmology': '....######/..##########/.####oooo####/####o####o####/###o##oo##o###/###o##oo##o###/####o####o####/.####oooo####/..##########/....######',
  'Ear, nose and throat': '....######/..##########/.####oooo####/.##oo####oo##/.##o##oo##o##/.##o#o##o#o##/.#####.##o###/......##o###/.....##o###/....##o###/...##o###/...######/....###',
  'Clinical haematology': '......##/......##/.....####/.....####/....######/...########/..##########/..##########/.############/.##o#########/.##oo########/..##ooo#####/...########/.....####',
  'Acute and emergency': '......##/......##/....######/...########/..##########/..##o#######/..#oo#######/..#o########/..##########/..##########/.############/oooooooooooooo/##############/##############',
  'Cancer': '.....####/....######/...###..###/...##....##/...##....##/...###..###/....##oo##/.....#oo#/.....o###/....o#####/...###.o###/..###...o###/.###.....###/.##.......##',
  'Child health': '.###......###/#####....#####/#####o##o#####/.###o####o###/..##########/..##o####o##/..##o####o##/..##########/..###oooo###/..####oo####/..##########/...########/....######',
  'Dermatology': '......##/...##.##.##/...##.##.##/...##.##.##.##/...##.##.##.##/...##o##o##o##/...###########/##.###########/###o##########/.#############/..###########/...#########/....#######/....#######',
  'Endocrine, diabetes and metabolic': '...########/...########/....oooooo/....######/..##########/..##########/..oooooooooo/..####oo####/..###oooo###/..####oo####/..oooooooooo/..##########/..##########/...########',
  'Infection': '......##/......##/.##.######.##/.############/..###o######/..##ooo##o##/#####o##ooo###/#########o####/..###o######/..##ooo##o##/.####o######/.##.######.##/......##/......##',
  'Medicine of the older adult': '....#####/...#######/..###...###/..##.....##/.........##/.........##/.........##/.........##/.........##/.........##/.........##/.........##/........oooo/........oooo',
  'Mental health': '....######/..##########/.############/.###oooo#####/.##o####o#####/.##o#oo#o#####/####o##o#####/#####oo######/.############/.###########/.##########/.#######/..######/..######',
  'Obstetrics and gynaecology': '....####/..######/.#######/########....##/########...##/########..##/oooooooooooo/############/.##########/..########/...o....o/..####.####/..#oo#.#oo#/..####.####',
  'Sexual health': '......##/...########/.############/##############/###oo####oo###/##o##o##o##o##/##o###oo###o##/##o########o##/.##o######o##/.###o####o###/..###o##o###/...###oo###/....######/......##',
  'Surgery': '.##........##/.###......###/..##......##/..###....###/...##....##/...###..###/....######/.....#oo#/....######/..####..####/.##oo#..#oo##/.#o.o#..#o.o#/.#oo##..##oo#/..###....###',
  'liver': '...########/.############/##############/########o####/########o###/########o##/#######o##/######.##/####',
  'womb': '###........###/###.######.###/.############/...########/...###oo###/...###oo###/....######/.....####/.....####/.....####',
  'male': '........######/..........####/.........##.##/..#####.##..##/.#######/###ooo###/##ooooo##/##ooooo##/###ooo###/.#######/..#####',
  'nerve': '......####/.....####/....####/...####/..########/.....####/....####/...###/..##/.#',
  'pill': '.......####/......######/.....#######/....o#######/...#oo#####/..###oo###/.#####oo#/#######o/#######/######/.####',
  'genes': '.############/##oo######oo##/###oooooooo###/####oo##oo####/#####oooo#####/######oo######/#####oooo#####/####oo##oo####/###oooooooo###/####oo##oo####/#####oooo#####/######oo######/#####oooo#####/.############',
  'person': '.....####/....######/....######/.....####/..##########/.############/.##.######.##/.##.######.##/.##.######.##/....######/....##..##/....##..##/....##..##/...###..###',
  'book': '.#####..#####/######oo######/#oooo#oo#oooo#/######oo######/#oooo#oo#oooo#/######oo######/#ooo##oo#ooo##/######oo######/.#####oo#####/......##'
};
// The exam map (assets/curricula.js) names its areas its own way: which drawing goes with each. Anything not here, or an area the student named, gets the book.
const SHF_AS = {
  'Blood and lymph': 'Clinical haematology', 'Infections': 'Infection', 'Kidneys and urinary tract': 'Renal and urology', 'Skin and soft tissue': 'Dermatology', 'Endocrine and metabolic': 'Endocrine, diabetes and metabolic',
  'Lungs, pleura and airways': 'Respiratory', 'Liver, pancreas, biliary system': 'liver', 'Heart and vasculature': 'Cardiovascular', 'Eye': 'Ophthalmology', 'Drugs and drug effects': 'pill', 'Multi-system diseases': 'person',
  'Gastrointestinal tract': 'Gastrointestinal (GI)', 'Pregnancy and the puerperium': 'Obstetrics and gynaecology', 'Peripheral nervous system and neuromuscular junction': 'nerve', 'Gynaecological tract': 'womb', 'Male genitourinary tract': 'male',
  'Brain and spinal cord': 'Neurosciences', 'Breast': 'Cancer', 'Genetic and congenital': 'genes'
};
const shfKey = (n) => SHF_PX[n] ? n : SHF_AS[n] || 'book';
// How far they are in one story: steps done, and how many there are.
function shfAt(n) { const of = storySteps(storyGet(n)).length, at = db.storyAt && typeof db.storyAt === 'object' && Number.isInteger(db.storyAt[n]) ? db.storyAt[n] : 0; return { of, k: db.storyRead && typeof db.storyRead === 'object' && db.storyRead[n] ? of : Math.max(0, Math.min(at, of - 1)) }; }
function shfPic(name, f) {
  const R = SHF_PX[shfKey(name)].split('/'), H = R.length, W = Math.max(...R.map(r => r.length)), ox = (16 - W) >> 1, oy = (16 - H) >> 1, at = (x, y) => { const c = R[y] && R[y][x]; return c && c !== '.' ? c : ''; }, P = { out: '', em: '', f: '', s: '', h: '', d: '' }, put = (k, x, y) => { P[k] += `M${x + ox} ${y + oy}h1v1h-1z`; };
  let all = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y)) all++; const n = f > 0 ? f >= 1 ? all : Math.min(all - 1, Math.max(6, Math.round(all * f))) : 0; let done = 0;
  for (let y = H; y >= -1; y--) for (let x = -1; x <= W; x++) {
    const c = at(x, y); if (!c) { if (at(x + 1, y) || at(x - 1, y) || at(x, y + 1) || at(x, y - 1)) put('out', x, y); continue; }
    const on = done++ < n; put(c === 'o' ? 'd' : !on ? 'em' : !at(x + 1, y) || !at(x, y + 1) ? 's' : !at(x - 1, y - 1) && (!!at(x - 1, y) === !!at(x, y - 1)) ? 'h' : 'f', x, y);
  }
  return `<svg class="shpx${n ? '' : ' shno'}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${Object.entries(P).map(([k, d]) => d ? `<path class="${k}" d="${d}"/>` : '').join('')}</svg>`;
}
const shfPips = (n) => { const { k, of } = shfAt(n); if (!shfDrawn()) return `<small>${k >= of ? 'Read' : k ? `${k} of ${of} steps` : ''}</small>`; return `<span class="shpips" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<i${i < k ? ' class="on"' : ''}></i>`).join('')}</span><span class="twvh">${k >= of ? 'read' : k ? `${k} of ${of} steps read` : 'not started'}</span>`; };
const shfDrawn = () => db.learnView !== 'list';
// Which colours fill: usually the soft one. On a dark look the main colour, and where the soft one is nearly the page's own (pale looks), a lighter main colour.
function shfLook() {
  const c = document.createElement('i'), m = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); c.hidden = true; document.body.append(c);
  const lum = (v) => { c.style.color = `var(${v})`; m.fillStyle = getComputedStyle(c).color; m.fillRect(0, 0, 1, 1); const d = [...m.getImageData(0, 0, 1, 1).data].slice(0, 3).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * d[0] + .7152 * d[1] + .0722 * d[2]; };
  const page = lum('--surface'), soft = lum('--soft'); c.remove(); return page < .16 ? ' shdk' : (page + .05) / (soft + .05) < 1.2 ? ' shpale' : '';
}
// The usual page's groups, read for what the shelf needs. stories: the ones Mess has written, each once.
function shfRead(groups) {
  const due = new Map(); for (const c of cardsDue()) for (const n of cardTopics(c)) { if (!due.has(n)) due.set(n, new Set()); due.get(n).add(c); }
  return groups.map(g => {
    const h = g.querySelector('.tah2, summary'), name = [...h.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('').trim(), bs = [...g.querySelectorAll('.tlist2>button')], rdy = bs.filter(b => b.classList.contains('tready')), own = bs.filter(b => b.querySelector('.tmk')), stories = [...new Set(rdy.map(b => b.dataset.v))], at = stories.map(shfAt), cards = new Set(stories.concat(own.map(b => b.dataset.v)).flatMap(n => [...(due.get(n) || [])]));
    return { key: g.dataset.tarea, name, rdy, own, wip: bs.filter(b => !rdy.includes(b) && !own.includes(b)), read: at.filter(x => x.k >= x.of).length, of: stories.length, f: at.length ? at.reduce((t, x) => t + x.k, 0) / at.reduce((t, x) => t + x.of, 0) : 0, any: at.some(x => x.k), due: cards.size, dueOf: (n) => (due.get(n) || new Set()).size };
  });
}
const shfSay = (a) => a.of ? `${a.read} of ${a.of}` : 'Soon', shfDue = (k) => k ? `<span class="shdue">${k}<span class="twvh"> ${k === 1 ? 'card' : 'cards'} due</span></span>` : '', shfRest = (a) => a.of ? '<span class="twvh"> read</span>' : '<span class="twvh">: no stories yet</span>';
// The story they are part way through: the last one opened if it is one, or else the first on the shelf.
function shfHalf(l) { const ok = (n) => { if (!TOPICS.has(n) || !topicReady(n)) return false; const x = shfAt(n); return x.k > 0 && x.k < x.of; }, r = db.resume && db.resume.n, n = ok(r) ? r : l.flatMap(a => a.rdy.map(b => b.dataset.v)).find(ok); return n ? { n, a: l.find(a => a.rdy.some(b => b.dataset.v === n)) } : null; }
const shfGo = (l) => { const h = shfHalf(l); if (!h) return ''; const x = shfAt(h.n); return `<button class="shgo${shfLook()}" data-a="shfgo" data-v="${esc(h.n)}">${shfDrawn() && h.a ? shfPic(h.a.name, h.a.f) : ''}<span><b>${esc(h.n)}</b><small>${shfPips(h.n)}<span>Step ${x.k + 1}</span></small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></i></button>`; };
const shfShelf = (l, cur) => `<div class="shelf${shfLook()}">${l.map(a => `<button class="sho" data-a="shfopen" data-v="${esc(a.key)}"${a === cur ? ' aria-current="true"' : ''}>${shfPic(a.name, a.f)}<b>${esc(a.name.replace(' (GI)', ''))}</b><small>${shfSay(a)}${shfRest(a)}</small>${shfDue(a.due)}</button>`).join('')}</div>`;
// One subject: its stories with a small square for each step, their own topics, then what is being written, which still opens so they can add their own.
function shfPane(a, head = true) {
  const pic = shfDrawn(), row = (b) => { const n = b.dataset.v, own = !b.classList.contains('tready'), d = a.dueOf(n), t = b.cloneNode(true); t.querySelectorAll('.trdy').forEach(x => x.remove()); return `<button class="${esc(b.className)} shst" data-a="${b.dataset.a === 'practiceopen' ? 'practiceopen' : 'topicopen'}" data-v="${esc(n)}"><span>${t.innerHTML}${d ? ` <em>${d} due</em>` : ''}</span>${own ? '' : `<span>${shfPips(n)}</span>`}</button>`; }, key = 'wip-' + a.key, open = !a.of || (ui.tareaOpen || {})[key];
  return `<section class="tarea shpane${shfLook()}" data-tarea="${esc(a.key)}">${head || pic ? `<div class="shhd">${pic ? shfPic(a.name, a.f) : ''}<div>${head ? `<h2 tabindex="-1">${esc(a.name)}</h2>` : ''}<p class="s m">${a.of ? a.read === a.of ? 'All read. New stories will show up here' : `${a.read} of ${a.of} read` : 'No stories yet'}</p></div></div>` : ''}${a.rdy.length ? `<div class="tlist2 lpready">${a.rdy.map(row).join('')}</div>` : ''}${a.own.length ? `<div class="tlist2 lpready">${a.own.map(row).join('')}</div>` : ''}${a.wip.length ? `<details class="shwip" data-tarea="${esc(key)}"${open ? ' open' : ''}><summary>${a.wip.length} being written<span class="twvh">. Open one to add your own</span></summary><div class="tlist2 lprest">${a.wip.map(b => b.outerHTML).join('')}</div></details>` : ''}</section>`;
}
const shfHint = (l) => shfDrawn() && !l.some(a => a.any) ? '<p class="pgsub">Pick one. It colours in as you read</p>' : ''; // said once: after the first story the drawings say it
const shfPick = (l, v) => v ? l.find(a => a.key === v || a.name === v || slug(a.name) === v) : null;
// A computer: the shelf (or the list) on the left, the open subject on the right (home/lpages.js).
function shfLap(groups) {
  const l = shfRead(groups), cur = shfPick(l, ui.lpArea) || (shfHalf(l) || {}).a || l.find(a => a.of) || l[0], left = shfDrawn() ? `<div class="shleft" data-keep="shelf">${shfHint(l)}${shfGo(l)}${shfShelf(l, cur)}</div>` : lpList('Areas', 'lparea', l.map(a => ({ k: a.key, t: a.name, on: a === cur, html: `<span class="tct">${shfSay(a)}${shfRest(a)}</span>${shfDue(a.due)}` })));
  return `<div class="lptwo${shfDrawn() ? ' shtwo' : ''}">${left}<div class="lppane" data-keep="c${esc(cur.key)}">${shfPane(cur)}</div></div>`;
}
// A phone: the shelf or the list, and a subject is a page of its own, so Back works.
function shfPhone(html) {
  if (topicView() !== 'c' || ui.tq) return html; const T = document.createElement('template'); T.innerHTML = html; const D = T.content, tall = D.querySelector('#tpanel.tall'), g = tall && [...tall.querySelectorAll('.tarea')]; if (!g || !g.length) return html;
  const l = shfRead(g), cur = shfPick(l, ui.shfAt), all = D.querySelector('.curall'); // the course's topics with no page yet: asked for inside a subject, where they show
  if (cur) return `${phHead(esc(cur.name))}<p class="pgsub"><button class="tlink" data-a="shfall">‹ Learn</button></p>${phSay()}${shfPane(cur, false)}${all ? `<p>${all.outerHTML}</p>` : ''}`;
  if (all) all.remove();
  tall.classList.remove('tphone'); tall.classList.add('shall'); const key = D.querySelector('.tkey'); if (key) key.remove();
  tall.innerHTML = shfGo(l) + (shfDrawn() ? shfShelf(l) : `<ul class="phl shlist">${l.map(a => `<li><button class="phr" data-a="shfopen" data-v="${esc(a.key)}"><span>${esc(a.name)}</span>${shfDue(a.due)}<em>${shfSay(a)}${shfRest(a)}</em>${phIc('go', 'phgoes')}</button></li>`).join('')}</ul>`);
  const say = D.querySelector('.pgsub'); if (say && shfDrawn() && !ncOn()) { const h = shfHint(l); if (h) say.outerHTML = h; } return [...D.childNodes].map(n => n.outerHTML || n.data || '').join('');
}
// Only Mess's own subject names go in an address; an area the student named shows as "subject-yours".
const shfRoute = () => { if (!isPhone() || !ui.shfAt || topicView() !== 'c' || ui.tq) return ''; const n = String(ui.shfAt).replace(/^cur-/, ''), cur = typeof curNow === 'function' && curNow(); return 'subject-' + ([...TOPICS.values()].some(t => !t.mine && (t.area === n || slug(t.area) === n)) || cur && Object.keys(cur.areas).some(a => a === n || slug(a) === n) ? slug(n) : 'yours'); };
{ const base = routeNow; routeNow = function () { const r = base(); return r === 'topics' && shfRoute() || r; }; }
{ const base = act.go; act.go = function (v) { ui.shfAt = null; return base(v); }; }
{ const base = act.topicsall; act.topicsall = function (v) { ui.shfAt = null; return base(v); }; }
{ const base = act.topicsarea; act.topicsarea = function (v) { const n = ui.topic, r = base(v); if (v !== 'Drugs') { const k = Object.keys(ui.tareaOpen || {}).filter(x => x === v || x.startsWith('cur-')).pop(); ui.shfAt = n && typeof curNow === 'function' && curNow() && k ? k : v; render(); if (isPhone()) window.scrollTo(0, 0); } return r; }; }
// Drawings or List, in Make it yours (toolbox.js).
const shfSet = () => `<h3 id="shfh">Learn</h3><div class="shset" role="group" aria-labelledby="shfh">${[['', 'Drawings', `<span class="shpair${shfLook()}">${shfPic('Cardiovascular', .6)}${shfPic('Respiratory', .3)}</span>`], ['list', 'List', '<span class="shlines" aria-hidden="true"><i></i><i></i><i></i></span>']].map(([k, t, pic]) => `<button class="seg${(db.learnView === 'list' ? 'list' : '') === k ? ' on' : ''}" data-a="shfview" data-v="${k}" aria-pressed="${(db.learnView === 'list' ? 'list' : '') === k}">${pic}${t}</button>`).join('')}</div>`;
Object.assign(act, {
  shfopen: (v) => { ui.note = ''; if (!isPhone()) { ui.lpArea = v; render(); const b = [...document.querySelectorAll('.sho')].find(x => x.dataset.v === v); if (b) { b.focus({ preventScroll: true }); sayNow((b.getAttribute('aria-label') || b.innerText).trim().replace(/\s+/g, ' ') + '. Open.'); } return; } ui.shfAt = v; render(); window.scrollTo(0, 0); const h = document.querySelector('.pgh h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } },
  shfall: () => { const v = ui.shfAt; ui.shfAt = null; render(); const b = [...document.querySelectorAll('[data-a=shfopen]')].find(x => x.dataset.v === v || slug(x.textContent) === v); if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); } },
  shfgo: (v) => { const k = shfAt(v).k; act.topicopen(v); if (k) setTimeout(() => act.storyjump(k), 80); },
  shfview: (v) => { if (v === 'list') db.learnView = 'list'; else delete db.learnView; save(); render(); const b = document.querySelector(`.shset [data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); }
});
