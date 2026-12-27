// Finding a topic by name, however it is typed. Home's search, the Topics page and the search in the ? all use this.
//  1. What was typed is in the name or another word for it. Accents, hyphens and US spellings don't matter (oedema, edema).
//  2. Nothing there: a name inside what was typed ("sepsis six" finds Sepsis, "mental capacity act" finds Mental capacity).
//  3. Still nothing anywhere: near spellings ("hypertention"), always shown as a question, "Did you mean", never opened for you.
// Fetched when a search box is first tapped (findLoad in topics.js); until then findAll there finds plain matches.
// Nothing clinical is written here: the names and other words come from the topic lists.
const fdNorm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').replace(/[^a-z0-9+]+/g, ' ').replace(/[ao]e/g, 'e').trim();
// How many slips apart two words are (a letter wrong, missing, extra, or two swapped). part: b may carry on, for a word half typed.
function fdSlips(a, b, part) {
  const n = a.length, m = b.length, d = [Array.from({ length: m + 1 }, (_, j) => j)];
  for (let i = 1; i <= n; i++) { d[i] = [i]; for (let j = 1; j <= m; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } }
  return part ? Math.min(...d[n]) : d[n][m];
}
const fdLet = (w) => w.length < 4 ? 0 : w.length < 8 ? 1 : 2; // slips allowed in a word this long
const fdWords = (t) => [t.name, ...(t.al || []), ...(t.find || [])];
const FD_KEPT = new WeakMap(); // each topic's words, tidied once; done again if its names change
function fdKept(t) { const raw = fdWords(t), key = raw.join('|'), k = FD_KEPT.get(t); if (k && k.key === key) return k.w; const w = raw.map(x => ({ raw: x, n: fdNorm(x) })).filter(x => x.n); FD_KEPT.set(t, { key, w }); return w; }
// Every topic in the list that fits, best first: { t, why } where why is the other word it was found by.
function fdIn(list, q) {
  const n = fdNorm(q); if (!n) return []; const out = [];
  for (const t of list) { let best = null; fdKept(t).forEach((w, i) => { const at = (' ' + w.n).indexOf(' ' + n), r = w.n === n ? 0 : w.n.startsWith(n) ? 1 : at >= 0 ? 2 : n.length > 4 && w.n.includes(n) ? 3 : 9; /* a short one only starts a word: AF is not in schizoAFfective, UTI not in aUTIsm */ if (r < 9 && (!best || r + (i ? .5 : 0) < best.r)) best = { t, r: r + (i ? .5 : 0), why: i ? w.raw : '' }; }); if (best) out.push(best); }
  if (!out.length && n.includes(' ')) for (const t of list) { let best = null; fdKept(t).forEach((w, i) => { const whole = (' ' + n + ' ').includes(' ' + w.n + ' '), ok = w.n.length > 3 ? whole : whole && /^[A-Z0-9]{2,3}$/.test(w.raw) && new RegExp('\\b' + w.raw + '\\b').test(q); if (ok && (!best || w.n.length > -best.r)) best = { t, r: -w.n.length, why: i ? w.raw : '' }; }); if (best) out.push(best); }
  return out.sort((a, b) => a.r - b.r || a.t.name.localeCompare(b.t.name));
}
function fdNear(list, q) {
  const qs = fdNorm(q).split(' ').filter(Boolean); if (!qs.some(w => w.length > 3)) return []; const out = [];
  for (const t of list) { let best = null; fdKept(t).forEach((w, i) => { const ws = w.n.split(' '); let sum = 0; for (const x of qs) { const far = fdLet(x); let s = 9; for (const y of ws) { if (Math.abs(y.length - x.length) <= far) s = Math.min(s, fdSlips(x, y)); if (x.length > 4 && y.length > x.length) s = Math.min(s, fdSlips(x, y, true) + .5); } if (s > far) return; sum += s; } sum += Math.abs(ws.length - qs.length) * .1 + (i ? .05 : 0); if (!best || sum < best.r) best = { t, r: sum, why: i ? w.raw : '', near: true }; }); if (best) out.push(best); }
  for (const x of out) { if (typeof topicReady === 'function' && topicReady(x.t.name)) x.r -= .25; if (fdSlips(qs[0], fdNorm(x.t.name).split(' ')[0]) <= fdLet(qs[0])) x.r -= .15; } // of two about as close, one with a story, and one whose name starts that way
  out.sort((a, b) => a.r - b.r || a.t.name.localeCompare(b.t.name)); return out.filter(x => x.r <= out[0].r + 1).slice(0, 5);
}
// The rest of Mess by name: its pages, each part of You, and every calculator (PLACES in tools.js has the games and ways to practise).
// Same shape: [name, what it is, where it opens, the words that find it, whether it is there today].
function fdPlaces(q) {
  const on = (p) => db.pages[p] !== false, you = (k, n, words, there = true) => [n, 'Settings, in You', 'Profile/' + k, words, there], n = fdNorm(q).replace(/ /g, '');
  const calcs = on('Tools') && n.length > 2 ? CALCS.filter(c => fdNorm(c.name).split(' ').some((w, i, l) => l.slice(i).join('').startsWith(n))).slice(0, 4).map(c => [c.name, 'Calculator', 'calc:' + c.id, String(q).toLowerCase(), true]) : [];
  return [
    ['Placement', 'Your log and practical skills', 'Placement', 'placement logbook logs practical skills portfolio', on('Placement')],
    ['Quick note', 'A blank page for the ward', 'Note', 'quick note notes', on('Placement')],
    ['How it’s going', 'Your scores and weak spots', 'Gaps', 'stats statistics scores progress', on('Gaps')],
    ['Toolbox', 'Calculators, links, focus candle', 'More', 'toolbox tools more calculators', true],
    ['Links', 'Other sites worth using', 'Links', 'links websites resources', on('Links')],
    ['Add notes or cards', 'Anki, Quizlet, slides and lectures', 'do:import', 'import upload add notes cards slides lectures quizlet anki', true],
    ['Focus candle', 'A timer to work beside', 'do:focus', 'focus candle timer pomodoro', petOn()],
    you('look', 'Colours', 'colours colors theme dark mode light mode'), you('pet', 'Your buddy', 'buddy pet'), you('read', 'Reading and sound', 'reading read aloud sound voice speaker', typeof rdRow === 'function'),
    you('ai', 'AI', 'ai settings key'), you('write', 'Case write-ups', 'case write-ups write ups'), you('pages', 'Pages', 'pages hide turn off settings'), you('save', 'Backup', 'backup back up save export restore'),
    you('about', 'About you', 'about you profile name year uni settings'), you('install', 'Install Mess', 'install app offline', !inClaude()), you('help', 'Help', 'help tour intro replay show me around'),
    ...calcs
  ].filter(p => p[4]);
}
// Topics and Beyond conditions pages. near is true when these are only near spellings; also is the other word it was found by.
findAll = function (q) {
  const T = [...TOPICS.values()], P = typeof PRACTICE === 'object' ? [...PRACTICE.values()] : [], had = P.length && typeof practiceFind === 'function' ? practiceFind(q) : [];
  const also = (l) => l.map(h => ({ ...h, also: h.why && fdNorm(h.why) !== fdNorm(h.t.name) ? h.why : '' }));
  const topics = also(fdIn(T, q)), practice = had.length ? had.map(t => ({ t, why: '' })) : fdNorm(q).length > 2 ? also(fdIn(P, q)) : [];
  if (topics.length || practice.length || placeFind(q).length || (typeof symMatch === 'function' && symMatch(q).length)) return { topics, practice, near: false };
  const a = also(fdNear(T, q)), b = also(fdNear(P, q)); return { topics: a, practice: b, near: a.length + b.length > 0 };
};
